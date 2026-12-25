(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const SERVICE = '0000180f-0000-1000-8000-00805f9b34fb';
  const CHARACTERISTIC = '00002a19-0000-1000-8000-00805f9b34fb';
  const PPG_SERVICE = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
  const PPG_SIGNAL = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';
  const PERIOD = 2500; // microseconds

  function decodeMond1(view) {
    if (view.byteLength !== 4) throw new RangeError();
    return view.getUint32(0, true) / 1000;
  }

  // MOND2A uses the optical overflow epoch for channel flags.
  function decodeMond2(view, analog = true) {
    const count = (view.byteLength - 14) / 6;
    if (!Number.isInteger(count) || count < 1 || count > 20) throw new RangeError();
    const seq = view.getUint32(0, true);
    const stamp = Number(view.getBigUint64(4, true));
    const flags = view.getUint16(12, true);
    if (!Number.isSafeInteger(stamp + count * PERIOD) ||
        (analog && ![0, 1, 3].includes(flags))) throw new RangeError();
    const word = i => view.getUint16(i, true);
    const triple = i => word(i) + view.getUint8(i + 2) * 65536;
    return Array.from({length: count}, (_, i) => {
      const p = 14 + i * 6;
      const channels = !analog ? [triple(p), triple(p + 3)] :
        flags === 3 ? [word(p), word(p + 2), word(p + 4)] :
        [triple(p), flags ? triple(p + 3) : null, null];
      return [(seq + i) >>> 0, stamp + i * PERIOD, analog ? 0 : flags, ...channels];
    });
  }

  const sorted = x => Float64Array.from(x).sort();
  function percentile(x, fraction) {
    const p = (x.length - 1) * fraction, i = Math.floor(p);
    return x[i] + (x[Math.ceil(p)] - x[i]) * (p - i);
  }
  const medianOf = x => percentile(sorted(x), .5);
  const range = x => Math.max(...x) - Math.min(...x);
  const mean = x => x.reduce((a, b) => a + b, 0) / x.length;
  const hann = (i, n) => .5 - .5 * Math.cos(2 * Math.PI * i / (n - 1));
  function periodicity(y, minLag) {
    const samples = y.filter((_, i) => i % 8 === 0);
    const center = mean(samples), z = samples.map(v => v - center);
    const corr = Array.from({length: 101}, (_, lag) => {
      let sum = 0;
      for (let i = lag; i < z.length; i++) sum += z[i] * z[i - lag];
      return sum;
    });
    let lag = minLag;
    for (let i = minLag + 1; i <= 100; i++) if (corr[i] > corr[lag]) lag = i;
    return {z, corr, lag, score: corr[lag] / corr[0] || 0};
  }

  // mond2_signal.py. At 50 Hz the quality window has at most 250 points.
  // Compute real DFT power by recurrence, with one trig pair per bin.
  function minimumRise(y) {
    const x = sorted(y), span = percentile(x, .95) - percentile(x, .05);
    if (span < 1.6 || range(y.slice(-400)) < 1 || range(y) > 5 * span) return 0;
    const {z, corr, lag, score} = periodicity(y, 17);
    if (score < (span < 3 ? .40 : .32)) return null;
    const w = z.map((v, i) => v * hann(i, z.length));
    const power = [];
    for (let i = 0; i <= w.length / 2; i++) {
      const c = 2 * Math.cos(2 * Math.PI * i / w.length);
      let a = 0, b = 0;
      for (const v of w) [a, b] = [v + c * a - b, a];
      power.push(a * a + b * b - c * a * b);
    }
    const peak = power.indexOf(Math.max(...power)), freq = peak * 50 / z.length;
    const concentration = (power[peak - 1] + power[peak] + power[peak + 1]) /
      power.reduce((a, b) => a + b);
    if (freq < .5 || freq > 3 || concentration < .55) return null;
    const cycles = freq * lag / 50;
    const double = score > .55 && cycles > 1.8 && cycles < 2.2 &&
      corr[lag >> 1] < .45 * corr[lag];
    return Math.max(1.3, (double ? .55 : .30) * span);
  }

  const kernel = new Float64Array(561);
  for (let i = 0; i < 121; i++) {
    const weight = hann(i, 121) / 60;
    kernel[i + 220] += weight;
    for (let j = 0; j < 441; j++) kernel[i + j] -= weight / 441;
  }

  class Analog {
    constructor(emit, gap) {
      this.emit = emit;
      this.gap = gap;
      this.reset();
    }
    clearBeats() {
      if (this.previous != null) this.gap();
      this.previous = this.stable = this.poor = null;
      this.recent = [];
      this.pending = [];
    }
    reset() {
      this.raw = [];
      this.block = [];
      this.filtered = [];
      this.clearBeats();
    }
    push(time, value) {
      const block = this.block;
      block.push(value);
      if (block.length < 40) return;
      this.block = [];
      const raw = this.raw;
      if (medianOf(block) < 150 || block.filter(v => v >= 4095).length > 14 ||
          range(block) > 250 || Math.abs(block[0] - raw.at(-1)) > 250) return this.reset();
      raw.push(...block);
      if (raw.length < 600) return;
      const y = this.filtered;
      for (let i = 0; i < 40; i++) {
        let v = 0;
        for (let j = 0; j < kernel.length; j++) v += raw[i + j] * kernel[j];
        y.push(v);
      }
      raw.splice(0, 40);
      if (y.length < 1600) return;
      if (y.length > 2000) y.splice(0, 40);
      const rise = minimumRise(y);
      if (!rise) {
        this.stable = null;
        this.poor ??= time;
        if (rise === 0 || time - this.poor >= 1000) this.clearBeats();
        return;
      }
      this.poor = null;
      this.stable ??= time;
      if (this.previous == null && time - this.stable < 800) return;
      const end = time - 700; // 280 samples of centered filter delay
      for (let i = y.length - 140; i < y.length - 100; i++) {
        if (y[i - 1] > 0 || y[i] <= 0) continue;
        let lo = i - 100, hi = i;
        for (let j = lo; j < i; j++) if (y[j] < y[lo]) lo = j;
        for (let j = i; j < i + 100; j++) if (y[j] > y[hi]) hi = j;
        if (y[hi] - y[lo] < rise) continue;
        const mid = (y[lo] + y[hi]) / 2;
        let slope = 0, pos;
        for (let j = lo; j < hi; j++) {
          if (y[j] <= mid && y[j + 1] > mid && y[j + 1] - y[j] > slope) {
            slope = y[j + 1] - y[j];
            pos = j + (mid - y[j]) / slope;
          }
        }
        this.beat(end - (y.length - 1 - pos) * 2.5);
      }
      if (this.previous != null && end - this.previous > 2500) this.clearBeats();
    }
    beat(time) {
      if (this.previous != null) {
        const ms = time - this.previous;
        const ref = this.recent.length ? medianOf(this.recent) : null;
        if (ms < 333 || (this.recent.length >= 3 && ms < .6 * ref)) return;
        if (ms > 2000 || (ref && Math.abs(ms - ref) > .3 * ref)) this.clearBeats();
        else {
          this.recent.push(ms);
          if (this.recent.length > 5) this.recent.shift();
          this.pending.push([ms, time]);
          if (this.recent.length >= 3) {
            for (const pair of this.pending) this.emit(...pair);
            this.pending = [];
          }
        }
      }
      this.previous = time;
    }
  }

  // Optical MOND2 uses falling edges and independent red/IR agreement.
  function smooth(x, radius) {
    const at = i => x[Math.max(0, Math.min(i, x.length - 1))];
    let sum = 0;
    for (let i = -radius; i <= radius; i++) sum += at(i);
    return x.map((_, i) => {
      if (i) sum += at(i + radius) - at(i - radius - 1);
      return sum / (2 * radius + 1);
    });
  }
  function opticalChannel(x) {
    const low = smooth(x, 16), baseline = smooth(low, 160);
    const y = low.map((v, i) => v - baseline[i]);
    const avg = mean(y), scale = Math.sqrt(mean(y.map(v => (v - avg) ** 2)));
    const candidates = [];
    for (let i = 1; i < y.length - 1; i++) {
      if (y[i] < y[i - 1] && y[i] <= y[i + 1] && -y[i] > Math.max(2, .15 * scale))
        candidates.push(i);
    }
    const selected = [], edges = [];
    for (const i of candidates.sort((a, b) => y[a] - y[b])) {
      if (selected.some(j => Math.abs(i - j) < 133)) continue;
      selected.push(i);
      let crest = Math.max(0, i - 200);
      for (let j = crest; j < i - 20; j++) if (y[j] > y[crest]) crest = j;
      const amp = y[crest] - y[i];
      if (crest <= 20 || amp < Math.max(4, .6 * scale)) continue;
      const mid = y[i] + amp / 2;
      for (let j = i - 2; j >= crest; j--) {
        if (y[j] >= mid && y[j + 1] < mid) {
          edges.push({amp, time: (j + (y[j] - mid) / (y[j] - y[j + 1])) * 2.5});
          break;
        }
      }
    }
    const beats = [];
    for (const {time} of edges.sort((a, b) => b.amp - a.amp)) {
      if (beats.every(t => Math.abs(t - time) >= 333)) beats.push(time);
    }
    return {y, scale, beats: beats.sort((a, b) => a - b)};
  }

  function opticalWindow(rows) {
    // Resample within a continuous window to absorb FIFO clock corrections.
    const red = [], ir = [];
    let i = 1;
    for (let t = rows[0][0]; t < rows.at(-1)[0]; t += 2.5) {
      while (rows[i][0] < t) i++;
      const a = rows[i - 1], b = rows[i], f = (t - a[0]) / (b[0] - a[0]);
      red.push(a[1] + f * (b[1] - a[1]));
      ir.push(a[2] + f * (b[2] - a[2]));
    }
    const x = sorted(ir), center = percentile(x, .5);
    if (center < 5000 || medianOf(red) < 5000 ||
        percentile(x, .95) - percentile(x, .05) > .02 * center) return;
    const r = opticalChannel(red), {y, scale, beats} = opticalChannel(ir);
    const dot = (a, b) => a.reduce((s, v, j) => s + v * b[j], 0);
    if (scale < 5 || beats.length < 4 || periodicity(y, 16).score < .7 ||
        dot(y, r.y) < .5 * Math.sqrt(dot(y, y) * dot(r.y, r.y))) return;
    const intervals = beats.slice(1).map((t, j) => t - beats[j]);
    const ref = medianOf(intervals);
    if (ref < 333 || ref > 2000 || medianOf(intervals.map(v => Math.abs(v - ref))) > .1 * ref) return;
    const matches = [], used = new Set(), agreed = new Set();
    for (const t of beats) for (const u of r.beats) {
      if (Math.abs(t - u) <= 100) matches.push([Math.abs(t - u), t, u]);
    }
    for (const [, t, u] of matches.sort((a, b) => a[0] - b[0])) {
      if (!used.has(u) && !agreed.has(t)) {
        used.add(u);
        agreed.add(t);
      }
    }
    if (agreed.size >= .6 * beats.length)
      return beats.map(t => ({time: rows[0][0] + t, good: agreed.has(t)}));
  }

  class Optical {
    constructor(emit, gap) {
      this.emit = emit;
      this.gap = gap;
      this.reset();
    }
    reset() {
      if (this.rows) this.gap();
      this.rows = [];
      this.previous = null;
      this.recent = [];
    }
    push(time, red, ir) {
      if (this.rows.length && time - this.rows[0][0] >= 10000) {
        const beats = opticalWindow(this.rows);
        this.rows = [];
        if (!beats) this.reset();
        else for (const beat of beats) {
          const prev = this.previous;
          this.previous = beat;
          if (!prev) continue;
          const ms = beat.time - prev.time;
          const ref = this.recent.length >= 3 ? medianOf(this.recent) : null;
          if (!prev.good || !beat.good || ms < 333 || ms > 2000 ||
              (ref && Math.abs(ms - ref) > .25 * ref)) {
            this.gap();
            continue;
          }
          this.recent.push(ms);
          if (this.recent.length > 5) this.recent.shift();
          this.emit(ms, beat.time);
        }
      }
      this.rows.push([time, red, ir]);
    }
  }

  function ppgStream(analog, emit, gap) {
    const detector = analog ? new Analog(emit, gap) : new Optical(emit, gap);
    let last;
    return view => {
      for (const row of decodeMond2(view, analog)) {
        const [seq, stamp, epoch, signal, ir] = row;
        if (last) {
          const dt = stamp - last[1];
          if (seq !== ((last[0] + 1) >>> 0) || epoch !== last[2] ||
              (analog ? dt !== PERIOD : dt <= 0 || dt > 10000)) detector.reset();
        }
        last = row;
        detector.push(stamp / 1000, signal, ir);
      }
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {decodeMond1, decodeMond2, ppgStream, ingest, measure};
    return;
  }

  const t = window.mondText;
  const source = mode => t(mode === 'demo' ? 'sample' : 'device');
  const locale = () => document.documentElement.lang;
  const format = value => value == null ? '—' : value.toLocaleString(locale(), {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  let statusKey, feedbackKey, feedbackMode;
  function feedback(key, mode) {
    feedbackKey = key;
    feedbackMode = mode;
    $('feedback').textContent = key ? t(key) + (mode ? ' · ' + source(mode) : '') : '';
  }
  let session = null;

  // mond-causal-1.1 uses raw history, including rejected beats.
  function ingest(s, raw, time, distinct = false) {
    if (!Number.isFinite(raw) || raw <= 0 ||
        (!distinct && Math.abs(raw - s.history.at(-1)) <= 0.5)) return false;
    const sorted = [...s.history].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length < 3 ? null : sorted.length % 2
      ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    let value = raw;
    if (median && raw > 1.5 * median) {
      value = Math.abs(raw / 2 - median) <= Math.abs(raw / 3 - median) ? raw / 2 : raw / 3;
      if (Math.abs(value - median) > 0.15 * median) value = null;
    } else if (median && raw < 2 / 3 * median) {
      value = null;
    }
    if (value < 300 || value > 2000) value = null;
    s.history.push(raw);
    if (s.history.length > 5) s.history.shift();
    s.events.push({time, value});
    return true;
  }

  function measure(s, now) {
    const events = s.events;
    while (events.length && events[0].time < now - 300000) events.shift();
    let sum = 0, count = 0, squares = 0, pairs = 0, previous = null;
    for (const {value} of events) {
      if (value !== null) {
        sum += value;
        count++;
        if (previous !== null) {
          squares += (value - previous) ** 2;
          pairs++;
        }
      }
      previous = value; // A rejected event breaks adjacency.
    }
    return {
      pulse: count ? 60000 * count / sum : null,
      rmssd: now - s.start >= 60000 && pairs >= 8 ? Math.sqrt(squares / pairs) : null,
      stale: s.interrupted || now - (s.lastPacket ?? now) > 6000 ||
        now - (s.lastReading ?? events.at(-1)?.time ?? s.start) >
          (s.optical ? 12000 : s.ppg && !s.lastReading ? 13000 : 6000)
    };
  }

  function draw(events) {
    const recent = events.slice(-48);
    const values = recent.map(e => e.value).filter(v => v !== null);
    $('trend').hidden = values.length < 2;
    if ($('trend').hidden) {
      $('interval').textContent = '';
      return;
    }
    const low = Math.min(...values), span = Math.max(1, Math.max(...values) - low);
    let path = '', move = true;
    recent.forEach(({value}, i) => {
      if (value !== null) {
        const x = 3 + 594 * i / (recent.length - 1);
        const y = 104 - 96 * (value - low) / span;
        path += (move ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      move = value === null;
    });
    $('curve').setAttribute('d', path);
    $('interval').textContent = [t('interval'), Math.round(values.at(-1)), t('ms')].join(' ');
  }

  function compare(mode, rmssd) {
    const base = data[mode];
    if (!base) return t('sit');
    const label = source(mode) + ' · ' + [t('base'), format(base.rmssd), t('ms')].join(' ');
    if (rmssd === null) return label;
    const diff = (Math.round(rmssd * 100) - Math.round(base.rmssd * 100)) / 100;
    const relation = t(Math.abs(diff) < 1 ? 'close' : diff > 0 ? 'higher' : 'lower');
    const delta = diff ? ' (' + (diff > 0 ? '+' : '−') + format(Math.abs(diff)) + ' ' + t('ms') + ')' : '';
    return label + ' · ' + relation + delta;
  }

  function render(message) {
    statusKey = message;
    const s = session;
    const active = s && s.start != null;
    const demo = s?.mode === 'demo';
    const stats = active ? measure(s, performance.now()) : null;
    const current = stats && !stats.stale ? stats : null;
    const rmssd = current?.rmssd ?? null;
    $('connect').disabled = !navigator.bluetooth || demo || (!!s && !active);
    $('connect').textContent = t(active && !demo ? 'disconnect' : 'connect');
    $('demo').disabled = !!s && !demo;
    $('demo').textContent = t(demo ? 'stop' : 'demo');
    $('baseline').disabled = $('save').disabled = rmssd === null;
    $('pulse').textContent = format(current?.pulse);
    $('rmssd').textContent = format(rmssd);
    const status = active
      ? (s.model || source(s.mode)) + ' · ' + t(stats.stale ? 'stale' : rmssd === null ? 'collecting' : 'updating')
      : t(message || (navigator.bluetooth ? 'ready' : 'unsupported'));
    if ($('status').textContent !== status) $('status').textContent = status;
    $('comparison').textContent = active ? compare(s.mode, rmssd) : '';
    draw(current ? s.events : []);
    return current;
  }

  function stop(message) {
    const s = session;
    session = null;
    clearTimeout(s?.timer);
    clearInterval(s?.watch);
    if (s?.characteristic) s.characteristic.removeEventListener('characteristicvaluechanged', s.receive);
    if (s?.device) {
      s.device.removeEventListener('gattserverdisconnected', lost);
      s.device.gatt.disconnect();
    }
    feedback();
    render(message);
  }
  function lost() {
    stop('lost');
  }

  $('demo').onclick = () => {
    if (session) return stop();
    feedback();
    const s = session = {mode: 'demo', start: performance.now() - 210000, events: [], history: []};
    const sample = i => 850 + 44 * Math.sin(i * .43) + 19 * Math.cos(i * 1.7);
    let i = 0;
    for (; i < 247; i++) ingest(s, sample(i), s.start + i * 850);
    function tick() {
      ingest(s, sample(i++), performance.now());
      render();
      s.timer = setTimeout(tick, 850);
    }
    tick();
  };

  $('connect').onclick = async () => {
    if (session) return stop();
    feedback();
    const s = session = {mode: 'sensor', events: [], history: []};
    render('select');
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{namePrefix: 'MOND1'}, {namePrefix: 'MOND2'},
          {services: [SERVICE], namePrefix: 'HeartRateMonitor'}],
        optionalServices: [SERVICE, PPG_SERVICE]
      });
      if (session !== s) return;
      s.device = device;
      device.addEventListener('gattserverdisconnected', lost);
      render('connecting');
      const server = await device.gatt.connect();
      if (session !== s) return server.disconnect();
      const name = device.name || '';
      s.ppg = name.startsWith('MOND2');
      s.optical = s.ppg && !/^MOND2A[0-9]+$/.test(name);
      s.model = s.ppg ? 'MOND 2' : 'MOND 1';
      const service = await server.getPrimaryService(s.ppg ? PPG_SERVICE : SERVICE);
      const characteristic = await service.getCharacteristic(s.ppg ? PPG_SIGNAL : CHARACTERISTIC);
      if (session !== s) return;
      let dirty = false, offset;
      function accept(ms, time) {
        if (ingest(s, ms, time + offset, true)) {
          s.lastReading = s.lastPacket;
          s.interrupted = false;
          dirty = true;
        }
      }
      function gap() {
        s.history = [];
        if (s.events.at(-1)?.value != null) s.events.push({time: s.lastPacket, value: null});
        s.interrupted = dirty = true;
      }
      const feed = s.ppg && ppgStream(!s.optical, accept, gap);
      s.receive = event => {
        if (session !== s) return;
        const view = event.target.value;
        const now = s.lastPacket = performance.now();
        try {
          if (feed) {
            // Map buffered beats to the browser clock only for window expiry.
            offset = now - Number(view.getBigUint64(4, true)) / 1000 -
              ((view.byteLength - 14) / 6 - 1) * 2.5;
            feed(view);
          } else dirty = ingest(s, decodeMond1(view), now, true);
        } catch {
          return stop('invalid');
        }
        if (dirty) render();
        dirty = false;
      };
      // Old HeartRateMonitor units may continuously repeat the last value.
      const props = characteristic.properties;
      let notify = s.ppg || (!name.startsWith('HeartRateMonitor') && (props.notify || props.indicate));
      if (notify) {
        s.characteristic = characteristic;
        characteristic.addEventListener('characteristicvaluechanged', s.receive);
        try {
          await characteristic.startNotifications();
        } catch (error) {
          characteristic.removeEventListener('characteristicvaluechanged', s.receive);
          if (s.ppg || !props.read) throw error;
          notify = false;
        }
      }
      if (session !== s) return;
      s.start = performance.now();
      render();
      s.watch = setInterval(() => render(), 1000);
      async function poll() {
        const before = performance.now();
        try {
          const view = await characteristic.readValue();
          if (session !== s) return;
          if (view.byteLength !== 4) return stop('invalid');
          if (ingest(s, decodeMond1(view), performance.now())) render();
          s.timer = setTimeout(poll, Math.max(0, 100 - (performance.now() - before)));
        } catch {
          if (session === s) lost();
        }
      }
      if (!notify) poll();
    } catch (error) {
      if (session === s) stop(!s.device && error.name === 'NotFoundError'
        ? 'cancelled' : 'failed');
    }
  };
  window.addEventListener('pagehide', () => stop());

  const key = 'mond.hrv.v3';
  let data = {records: []};
  function showRecords() {
    $('entries').replaceChildren();
    $('clear').hidden = !data.records.length;
    if (!data.records.length) $('entries').textContent = t('empty');
    for (const item of data.records.slice(0, 10)) {
      const row = document.createElement('p');
      row.append(new Date(item.date).toLocaleString(locale()) + ' · ' + source(item.mode),
        document.createElement('br'), [t('pulse'), format(item.pulse), t('bpm'), '· HRV', format(item.rmssd), t('ms')].join(' '));
      $('entries').append(row);
    }
  }
  function persist(next, message, mode) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      data = next;
      showRecords();
      feedback(message, mode);
    } catch {
      feedback('writeError');
    }
  }
  function save(baseline) {
    if (!session) return;
    const stats = render();
    if (stats?.rmssd == null) return;
    const mode = session.mode;
    const item = {mode, date: Date.now(), pulse: stats.pulse, rmssd: stats.rmssd};
    if (baseline) {
      persist({...data, [mode]: item}, 'baseSaved', mode);
      render();
    } else {
      persist({...data, records: [item, ...data.records]}, 'saved');
      $('records').open = true;
    }
  }
  $('baseline').onclick = () => save(true);
  $('save').onclick = () => save(false);
  $('clear').onclick = () => {
    if (confirm(t('confirm'))) persist({...data, records: []}, 'cleared');
  };
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored?.records)) data = stored;
  } catch {
    feedback('readError');
  }
  window.addEventListener('mondlanguage', () => {
    showRecords();
    feedback(feedbackKey, feedbackMode);
    render(statusKey);
  });
  showRecords();
  render();
})();

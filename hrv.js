(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const SERVICE = '0000180f-0000-1000-8000-00805f9b34fb';
  const CHARACTERISTIC = '00002a19-0000-1000-8000-00805f9b34fb';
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
  function ingest(s, raw, time) {
    if (!Number.isFinite(raw) || raw <= 0 || Math.abs(raw - s.history.at(-1)) <= 0.5) return false;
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
      stale: now - (events.at(-1)?.time ?? s.start) > 6000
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
      ? source(s.mode) + ' · ' + t(stats.stale ? 'stale' : rmssd === null ? 'collecting' : 'updating')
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
        filters: [{services: [SERVICE], namePrefix: 'HeartRateMonitor'}]
      });
      if (session !== s) return;
      s.device = device;
      device.addEventListener('gattserverdisconnected', lost);
      render('connecting');
      const server = await device.gatt.connect();
      if (session !== s) return server.disconnect();
      const service = await server.getPrimaryService(SERVICE);
      const characteristic = await service.getCharacteristic(CHARACTERISTIC);
      if (session !== s) return;
      s.start = performance.now();
      render();
      s.watch = setInterval(() => {
        if (performance.now() - (s.events.at(-1)?.time ?? s.start) > 6000) render();
      }, 1000);
      async function poll() {
        const before = performance.now();
        try {
          const view = await characteristic.readValue();
          if (session !== s) return;
          if (!(view instanceof DataView) || view.byteLength !== 4) {
            return stop('invalid');
          }
          const now = performance.now();
          if (ingest(s, view.getUint32(0, true) / 1000, now) ||
              now - (s.events.at(-1)?.time ?? s.start) > 6000) render();
          s.timer = setTimeout(poll, Math.max(0, 100 - (performance.now() - before)));
        } catch {
          if (session === s) lost();
        }
      }
      poll();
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

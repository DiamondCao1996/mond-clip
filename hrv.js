(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const SERVICE = '0000180f-0000-1000-8000-00805f9b34fb';
  const CHARACTERISTIC = '00002a19-0000-1000-8000-00805f9b34fb';
  const unsupported = '这个浏览器不能连接蓝牙。可以用 Chrome 或 Edge 打开，或先点「体验示例数据」。';
  const source = mode => mode === 'demo' ? '示例数据' : '设备数据';
  const format = value => value == null ? '—' : value.toFixed(2);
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
    if ($('trend').hidden) return;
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
    $('interval').textContent = '近期脉搏间期 · 最近一次有效间期 ' + Math.round(values.at(-1)) + ' 毫秒';
  }

  function compare(mode, rmssd) {
    const base = data[mode];
    if (!base) return '安静坐一会儿，再保存静坐基线，方便以后比较。';
    const label = source(mode) + '静坐基线 ' + format(base.rmssd) + ' 毫秒';
    if (rmssd === null) return label;
    const diff = (Math.round(rmssd * 100) - Math.round(base.rmssd * 100)) / 100;
    const direction = diff > 0 ? '高' : '低';
    const delta = direction + ' ' + format(Math.abs(diff)) + ' 毫秒';
    if (Math.abs(diff) < 1) {
      return label + '，当前 HRV 与基线接近' + (Math.abs(diff) < .005 ? '。' : '（' + delta + '）。');
    }
    return label + '，当前 HRV 比基线' + delta + '。';
  }

  function render(message) {
    const s = session;
    const active = s && s.start != null;
    const demo = s?.mode === 'demo';
    const stats = active ? measure(s, performance.now()) : null;
    const current = stats && !stats.stale ? stats : null;
    const rmssd = current?.rmssd ?? null;
    $('connect').disabled = !navigator.bluetooth || demo || (!!s && !active);
    $('connect').textContent = active && !demo ? '断开连接' : '连接设备';
    $('demo').disabled = !!s && !demo;
    $('demo').textContent = demo ? '停止体验' : '体验示例数据';
    $('baseline').disabled = $('save').disabled = rmssd === null;
    $('pulse').textContent = format(current?.pulse);
    $('rmssd').textContent = format(rmssd);
    if (active) {
      const state = stats.stale ? '暂时没有新信号，请检查设备。'
        : rmssd === null ? '正在收集，至少需要 1 分钟。' : '实时更新中';
      message = source(s.mode) + ' · ' + state;
    }
    const status = message || (navigator.bluetooth ? '连接耳夹，或先体验示例数据。' : unsupported);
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
    $('feedback').textContent = '';
    render(message);
  }
  function lost() {
    stop('设备已断开，可以重新连接。');
  }

  $('demo').onclick = () => {
    if (session) return stop();
    $('feedback').textContent = '';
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
    $('feedback').textContent = '';
    const s = session = {mode: 'sensor', events: [], history: []};
    render('请选择 HeartRateMonitor 设备。');
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{services: [SERVICE], namePrefix: 'HeartRateMonitor'}]
      });
      if (session !== s) return;
      s.device = device;
      device.addEventListener('gattserverdisconnected', lost);
      render('正在连接设备…');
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
            return stop('设备数据格式不符，请连接 MOND 耳夹。');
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
        ? '已取消选择，可以随时再试。' : '未能连接，请检查蓝牙和设备后重试。');
    }
  };
  window.addEventListener('pagehide', () => stop());

  const key = 'mond.hrv.v3';
  let data = {records: []};
  function showRecords() {
    $('entries').replaceChildren();
    $('clear').hidden = !data.records.length;
    if (!data.records.length) $('entries').textContent = '还没有保存的记录。';
    for (const item of data.records.slice(0, 10)) {
      const row = document.createElement('p');
      row.append(new Date(item.date).toLocaleString('zh-CN') + ' · ' + source(item.mode),
        document.createElement('br'), '脉搏 ' + format(item.pulse) + ' 次/分 · HRV ' + format(item.rmssd) + ' 毫秒');
      $('entries').append(row);
    }
  }
  function persist(next, message) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      data = next;
      showRecords();
      $('feedback').textContent = message;
    } catch {
      $('feedback').textContent = '无法保存更改，请检查浏览器的存储权限和空间。';
    }
  }
  function save(baseline) {
    if (!session) return;
    const stats = render();
    if (stats?.rmssd == null) return;
    const mode = session.mode;
    const item = {mode, date: Date.now(), pulse: stats.pulse, rmssd: stats.rmssd};
    if (baseline) {
      persist({...data, [mode]: item}, '已保存静坐基线（' + source(mode) + '）。');
      render();
    } else {
      persist({...data, records: [item, ...data.records]}, '本次记录已保存在浏览器里。');
      $('records').open = true;
    }
  }
  $('baseline').onclick = () => save(true);
  $('save').onclick = () => save(false);
  $('clear').onclick = () => {
    if (confirm('清空所有本地记录？静坐基线会保留。')) persist({...data, records: []}, '本地记录已清空。');
  };
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored?.records)) data = stored;
  } catch {
    $('feedback').textContent = '暂时无法读取本地记录，仍可实时查看。';
  }
  showRecords();
  render();
})();

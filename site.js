(() => {
  const selector = document.querySelector('#language');
  const storageKey = 'mond.lang.v4';
  const query = new URLSearchParams(location.search);
  const supported = code => Object.hasOwn(translations, code);
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  let language;
  const t = key => translations[language][key];
  window.mondText = t;

  // Source coordinates on the 1280 × 720 drawing, in reading order.
  const positions = [[260,512],[548,157],[668,146],[638,555],[1016,278],[1028,417],[1020,557]];
  let selected = 0;
  const diagram = document.querySelector('#structure .diagram');
  const pills = document.querySelector('#structure .pills');
  const controls = (diagram && pills ? positions : []).map(([x,y], index) => {
    const pin = document.createElement('button');
    pin.className = 'pin';
    pin.style.left = x / 1280 * 100 + '%';
    pin.style.top = y / 720 * 100 + '%';
    const pill = document.createElement('button');
    for (const button of [pin,pill]) {
      button.setAttribute('aria-controls','detail');
      button.onclick = () => {
        selected = index;
        showPart();
      };
    }
    diagram.append(pin);
    pills.append(pill);
    return [pin,pill];
  });
  function showPart() {
    if (!controls.length || !document.querySelector('#detail')) return;
    controls.forEach(([pin,pill], i) => {
      const [short,title] = t('parts')[i];
      pin.setAttribute('aria-label',title);
      pill.textContent = short;
      for (const button of [pin,pill]) button.setAttribute('aria-expanded',String(selected === i));
    });
    const [,title,highlight,body] = t('parts')[selected];
    document.querySelector('#detail h3').textContent = title;
    document.querySelector('#detail strong').textContent = highlight;
    document.querySelector('#detail p').textContent = body;
  }
  const exercises = translations.zh.exercises.map(() => {
    const item = document.createElement('details');
    item.append(document.createElement('summary'),document.createElement('p'));
    document.querySelector('.exercises').append(item);
    return item;
  });
  function apply(code) {
    language = selector.value = code;
    document.documentElement.lang = code;
    document.title = 'MOND · ' + t('hero');
    document.querySelectorAll('[data-t]').forEach(node => node.textContent = t(node.dataset.t));
    // Keep 心跳 together without changing the translated title or its accessible text.
    if (code === 'zh') {
      const [before, after] = t('hero').split('心跳');
      const word = document.createElement('span');
      word.textContent = '心跳';
      document.querySelector('#intro').replaceChildren(before, word, after);
    }
    document.querySelectorAll('[data-alt]').forEach(node => node.alt = t(node.dataset.alt));
    selector.setAttribute('aria-label',t('language'));
    exercises.forEach((item,i) => {
      const [title,body] = t('exercises')[i];
      item.firstElementChild.textContent = title;
      item.lastElementChild.textContent = body;
    });
    showPart();
    try { localStorage.setItem(storageKey,code); } catch {}
    window.dispatchEvent(new Event('mondlanguage'));
  }
  selector.onchange = () => {
    apply(selector.value);
    if (query.has('lang')) {
      query.set('lang',language);
      try { history.replaceState(null,'','?' + query + location.hash); } catch {}
    }
  };
  const initial = query.get('lang');
  apply(supported(initial) ? initial : supported(saved) ? saved : 'zh');
})();

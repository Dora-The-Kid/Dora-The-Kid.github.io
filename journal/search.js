(() => {
  const search = document.querySelector('[data-search]');
  if (!search) return;

  const input = search.querySelector('input[type="search"]');
  const clear = search.querySelector('[data-clear]');
  const status = search.querySelector('.search-status');
  const topics = [...search.querySelectorAll('.topic[data-query]')];
  const types = [...search.querySelectorAll('button[data-type]')];
  let selectedType = 'all';
  const switchLink = document.querySelector('a.language-switch');
  const alternate = switchLink && new URL(switchLink.href);
  const english = document.documentElement.lang.startsWith('en');

  function normalize(text) {
    return text.normalize('NFKC').toLowerCase().trim();
  }

  const sections = [...document.querySelectorAll('#essays, #notes')].map(section => {
    const entries = [...section.querySelectorAll('article.essay-entry, article.note-entry')].map(article => {
      const copy = [...article.querySelectorAll('h3, p')].map(node => node.textContent);
      const text = normalize([article.dataset.keywords || '', ...copy].join(' '));
      return { article, text };
    });
    return { section, entries };
  });

  function setQuery(url, query) {
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (types.length) {
      if (selectedType === 'all') url.searchParams.delete('type');
      else url.searchParams.set('type', selectedType);
    }
  }

  function pointsToHiddenSection(hash) {
    return sections.some(({ section }) =>
      hash === '#' + section.id && section.classList.contains('search-empty')
    );
  }

  function updateSwitchLink() {
    if (!alternate) return;
    const url = new URL(alternate);
    url.search = location.search;
    url.hash = pointsToHiddenSection(location.hash) || (!location.hash && input.value.trim())
      ? search.id : location.hash;
    setQuery(url, input.value.trim());
    switchLink.href = url.href;
  }

  function renderSearch(writeURL = true, push = false) {
    const query = input.value.trim();
    const normalized = normalize(query);
    const tokens = normalized.split(/\s+/).filter(Boolean);
    let matches = 0;

    for (const { section, entries } of sections) {
      let count = 0;
      const inType = selectedType === 'all' || selectedType === section.id;
      for (const { article, text } of entries) {
        article.hidden = !inType || !tokens.every(token => text.includes(token));
        if (!article.hidden) count++;
      }
      const isEmpty = (!inType || tokens.length > 0) && count === 0;
      section.classList.toggle('search-empty', isEmpty);
      matches += count;
    }

    clear.hidden = !input.value;
    for (const topic of topics) {
      topic.setAttribute('aria-pressed', String(normalized === normalize(topic.dataset.query)));
    }
    for (const type of types) {
      type.setAttribute('aria-pressed', String(type.dataset.type === selectedType));
    }

    if (!tokens.length && selectedType === 'all') status.textContent = '';
    else if (matches === 0) status.textContent = english
      ? 'No matches. Try another keyword.'
      : '没有找到相关内容，试试其他关键词。';
    else status.textContent = english
      ? `${matches} ${matches === 1 ? 'result' : 'results'}`
      : `找到 ${matches} 条结果`;

    const hiddenAnchor = pointsToHiddenSection(location.hash);
    if ((writeURL || hiddenAnchor) && /^https?:$/.test(location.protocol)) {
      const url = new URL(location.href);
      setQuery(url, query);
      if (hiddenAnchor) url.hash = search.id;
      if (url.href !== location.href) {
        if (push) history.pushState(null, '', url);
        else history.replaceState(history.state, '', url);
      }
    }
    if (hiddenAnchor && !writeURL) search.scrollIntoView();
    updateSwitchLink();
  }

  function restoreSearch() {
    const params = new URL(location.href).searchParams;
    input.value = params.get('q') || '';
    const type = params.get('type');
    selectedType = types.some(button => button.dataset.type === type) ? type : 'all';
    renderSearch(false);
  }

  function clearSearch() {
    input.value = '';
    renderSearch();
    input.focus();
  }

  input.addEventListener('input', event => {
    if (!event.isComposing) renderSearch();
  });
  input.addEventListener('compositionend', () => renderSearch());
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault();
      clearSearch();
    }
  });
  clear.addEventListener('click', clearSearch);
  for (const link of document.querySelectorAll('a[href="#essays"], a[href="#notes"]')) {
    link.addEventListener('click', () => {
      if (!pointsToHiddenSection(link.hash)) return;
      input.value = '';
      selectedType = 'all';
      renderSearch();
    });
  }
  search.addEventListener('submit', event => {
    event.preventDefault();
    renderSearch();
  });
  for (const topic of topics) {
    topic.addEventListener('click', () => {
      input.value = topic.getAttribute('aria-pressed') === 'true' ? '' : topic.dataset.query;
      renderSearch();
    });
  }
  for (const type of types) {
    type.addEventListener('click', () => {
      selectedType = type.dataset.type;
      renderSearch(true, true);
    });
  }
  window.addEventListener('popstate', restoreSearch);
  window.addEventListener('hashchange', updateSwitchLink);
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreSearch();
  });

  search.hidden = false;
  restoreSearch();
})();

(function () {
  const form = document.getElementById('searchPageForm');
  const input = document.getElementById('searchPageInput');
  const select = document.getElementById('searchCategory');
  const results = document.getElementById('searchResults');
  const meta = document.getElementById('searchResultsMeta');
  const params = new URLSearchParams(window.location.search);

  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.title;
    select.append(option);
  });

  input.value = params.get('q') || '';
  select.value = params.get('category') || 'all';

  function updateAddress() {
    if (!['http:', 'https:'].includes(window.location.protocol)) return;
    const nextParams = new URLSearchParams();
    if (input.value.trim()) nextParams.set('q', input.value.trim());
    if (select.value !== 'all') nextParams.set('category', select.value);
    const query = nextParams.toString();
    window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
  }

  function render() {
    const query = input.value.trim().toLowerCase();
    const categoryId = select.value;
    const filtered = guides.filter(guide => {
      const categoryMatch = categoryId === 'all' || guide.category === categoryId;
      return categoryMatch && (!query || JLN.guideSearchText(guide).includes(query));
    });

    meta.textContent = `${query || categoryId !== 'all' ? '共找到' : '当前提供'} ${filtered.length} 篇指南${categoryId !== 'all' ? ` · ${JLN.categoryName(categoryId)}` : ''}${query ? ` · “${input.value.trim()}”` : ''}`;
    results.innerHTML = filtered.length ? filtered.map(guide => {
      const warn = guide.status.includes('高风险') || guide.status.includes('待');
      return `<a class="guide-card" href="${JLN.guideUrl(guide.id)}">
        <div class="guide-top"><span class="badge ${warn ? 'warn' : ''}">${JLN.escapeHTML(JLN.publicStatus(guide.status))}</span><span class="badge">${JLN.escapeHTML(JLN.categoryName(guide.category))}</span></div>
        <h3>${JLN.escapeHTML(guide.title)}</h3><p>${JLN.escapeHTML(guide.steps)}</p>
        <div class="tags">${guide.tags.map(tag => `<span>${JLN.escapeHTML(tag)}</span>`).join('')}</div><span class="card-link">查看指南 →</span>
      </a>`;
    }).join('') : '<div class="empty">暂未找到相关指南，请更换关键词或选择其他分类。</div>';
    updateAddress();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
    document.getElementById('searchResultsSection').scrollIntoView({ behavior: 'smooth' });
  });
  input.addEventListener('input', render);
  select.addEventListener('change', render);
  document.getElementById('resetSearch').addEventListener('click', () => {
    input.value = '';
    select.value = 'all';
    render();
    input.focus();
  });

  render();
  JLN.setupMenu();
})();

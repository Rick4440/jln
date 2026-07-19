(function () {
  const categoryId = document.body.dataset.categoryId;
  const category = categories.find(item => item.id === categoryId);
  const categoryGuides = guides.filter(item => item.category === categoryId);

  if (!category) {
    document.getElementById('categoryPage').innerHTML = '<section class="section"><div class="container empty">未找到该办事分类。</div></section>';
    JLN.setupMenu();
    return;
  }

  const guideCards = categoryGuides.map(guide => {
    const warn = guide.status.includes('高风险') || guide.status.includes('待');
    return `<a class="guide-card" href="${JLN.guideUrl(guide.id)}">
      <div class="guide-top">
        <span class="badge ${warn ? 'warn' : ''}">${JLN.escapeHTML(JLN.publicStatus(guide.status))}</span>
        <span class="badge">${JLN.escapeHTML(JLN.publicSourceLevel(guide.level))}</span>
      </div>
      <h3>${JLN.escapeHTML(guide.title)}</h3>
      <p>${JLN.escapeHTML(guide.steps)}</p>
      <div class="tags">${guide.tags.map(tag => `<span>${JLN.escapeHTML(tag)}</span>`).join('')}</div>
      <span class="card-link">查看办理指南 →</span>
    </a>`;
  }).join('');

  const officialCards = JLN.officialForCategory(categoryId).map(link => `
    <a class="official-card" href="${JLN.escapeHTML(link.url)}" target="_blank" rel="noopener">
      <small>${JLN.escapeHTML(link.type)}</small>
      <strong>${JLN.escapeHTML(link.name)}</strong>
      <p>${JLN.escapeHTML(link.desc)}</p>
    </a>`).join('');

  const categoryNav = categories.map(item => `
    <a class="category-nav-link ${item.id === categoryId ? 'active' : ''}" href="${JLN.categoryUrl(item.id)}">
      <span>${JLN.escapeHTML(item.title)}</span>
      <small>${guides.filter(guide => guide.category === item.id).length} 篇</small>
    </a>`).join('');

  document.getElementById('categoryPage').innerHTML = `
    <nav class="container breadcrumbs" aria-label="面包屑导航">
      <a href="./index.html">首页</a><span>›</span><span>办事分类</span><span>›</span><strong>${JLN.escapeHTML(category.title)}</strong>
    </nav>
    <section class="page-hero category-hero">
      <div class="container page-hero-grid">
        <div>
          <p class="eyebrow">办事分类</p>
          <h1>${JLN.escapeHTML(category.title)}</h1>
          <p class="lead">${JLN.escapeHTML(category.desc)}</p>
          <div class="page-actions">
            <a class="btn primary" href="#categoryGuides">查看本类指南</a>
            <a class="btn" href="./search.html?category=${encodeURIComponent(categoryId)}">在本分类中搜索</a>
          </div>
        </div>
        <aside class="summary-panel" aria-label="分类摘要">
          <div class="summary-row"><span>指南数量</span><strong>${categoryGuides.length} 篇</strong></div>
          <div class="summary-row"><span>查找方式</span><strong>按办理事项逐篇查看</strong></div>
          <div class="summary-row"><span>信息使用</span><strong>办理前核对官方最新说明</strong></div>
        </aside>
      </div>
    </section>
    <section class="section" id="categoryGuides">
      <div class="container">
        <div class="section-head split">
          <div><p class="eyebrow">本分类指南</p><h2>${JLN.escapeHTML(category.title)}办理事项</h2></div>
          <p class="section-desc">建议根据当前需要办理的事项进入详情页，确认适用人群、材料、期限、流程和官方入口。</p>
        </div>
        <div class="guide-grid">${guideCards || '<div class="empty">本分类指南正在补充。</div>'}</div>
      </div>
    </section>
    <section class="section tinted">
      <div class="container">
        <div class="section-head"><p class="eyebrow">官方机构</p><h2>本分类常用官方入口</h2></div>
        <div class="official-grid">${officialCards || '<div class="empty">请从具体指南进入对应官方页面。</div>'}</div>
      </div>
    </section>
    <section class="section compact-section">
      <div class="container">
        <div class="section-head"><p class="eyebrow">其他分类</p><h2>继续查看其他办事事项</h2></div>
        <div class="category-nav-grid">${categoryNav}</div>
      </div>
    </section>`;

  JLN.setupMenu();
})();

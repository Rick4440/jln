(function () {
  const mount = document.querySelector('[data-related-guides]');
  if (!mount) {
    JLN.setupMenu();
    return;
  }

  const categoryId = mount.dataset.category;
  const currentId = mount.dataset.currentGuide || '';
  const categoryGuides = guides.filter(guide => guide.category === categoryId);
  const currentIndex = categoryGuides.findIndex(guide => guide.id === currentId);
  const previous = currentIndex > 0 ? categoryGuides[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < categoryGuides.length - 1 ? categoryGuides[currentIndex + 1] : null;
  const related = categoryGuides.filter(guide => guide.id !== currentId).slice(0, 3);
  const pageTitle = document.querySelector('h1')?.textContent || document.title;
  const pageName = window.location.pathname.split('/').pop() || 'index.html';

  mount.innerHTML = `<div class="container">
    <div class="section-head split"><div><p class="eyebrow">相关指南</p><h2>继续办理相关事项</h2></div><a class="btn" href="${JLN.categoryUrl(categoryId)}">查看本分类全部指南</a></div>
    <div class="guide-grid">${related.map(guide => `<a class="guide-card" href="${JLN.guideUrl(guide.id)}"><div class="guide-top"><span class="badge">${JLN.escapeHTML(JLN.categoryName(guide.category))}</span></div><h3>${JLN.escapeHTML(guide.title)}</h3><p>${JLN.escapeHTML(guide.steps)}</p><span class="card-link">查看指南 →</span></a>`).join('')}</div>
    <div class="prev-next-nav">
      ${previous ? `<a href="${JLN.guideUrl(previous.id)}"><small>上一篇</small><strong>${JLN.escapeHTML(previous.title)}</strong></a>` : '<span></span>'}
      ${next ? `<a class="next" href="${JLN.guideUrl(next.id)}"><small>下一篇</small><strong>${JLN.escapeHTML(next.title)}</strong></a>` : '<span></span>'}
    </div>
    <div class="feedback-inline"><span>发现内容过期、表述不准确或链接失效？</span><a href="./feedback.html?page=${encodeURIComponent(pageName)}&title=${encodeURIComponent(pageTitle)}">提交纠错反馈</a></div>
  </div>`;

  JLN.setupMenu();
})();

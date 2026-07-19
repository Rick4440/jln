(function () {
  const guideId = document.body.dataset.guideId;
  const guide = guides.find(item => item.id === guideId);
  const mount = document.getElementById('guidePage');

  if (!guide) {
    mount.innerHTML = '<section class="section"><div class="container empty">未找到该办事指南，请返回指南库重新选择。</div></section>';
    JLN.setupMenu();
    return;
  }

  const categoryGuides = guides.filter(item => item.category === guide.category);
  const currentIndex = categoryGuides.findIndex(item => item.id === guide.id);
  const previous = currentIndex > 0 ? categoryGuides[currentIndex - 1] : null;
  const next = currentIndex < categoryGuides.length - 1 ? categoryGuides[currentIndex + 1] : null;
  const related = categoryGuides.filter(item => item.id !== guide.id).slice(0, 3);
  const warn = guide.status.includes('高风险') || guide.status.includes('待');
  const processSteps = guide.steps.split('→').map(item => item.trim()).filter(Boolean);
  const fullPageUrl = guide.page ? `../${guide.page.replace(/^\.\//, '')}` : '';

  const processMarkup = processSteps.map((step, index) => `
    <article><span>${String(index + 1).padStart(2, '0')}</span><h3>${JLN.escapeHTML(step)}</h3><p>请结合个人情况和官方要求完成本步骤，并保存提交记录或办理结果。</p></article>`).join('');

  const relatedMarkup = related.map(item => `
    <a class="guide-card" href="./${item.id}.html">
      <div class="guide-top"><span class="badge">${JLN.escapeHTML(JLN.categoryName(item.category))}</span></div>
      <h3>${JLN.escapeHTML(item.title)}</h3>
      <p>${JLN.escapeHTML(item.steps)}</p>
      <span class="card-link">查看指南 →</span>
    </a>`).join('');

  const feedbackUrl = `../feedback.html?page=${encodeURIComponent(`guides/${guide.id}.html`)}&title=${encodeURIComponent(guide.title)}`;

  mount.innerHTML = `
    <nav class="container breadcrumbs" aria-label="面包屑导航">
      <a href="../index.html">首页</a><span>›</span><a href="${JLN.categoryUrl(guide.category, '../')}">${JLN.escapeHTML(JLN.categoryName(guide.category))}</a><span>›</span><strong>${JLN.escapeHTML(guide.title)}</strong>
    </nav>
    <section class="page-hero guide-template-hero">
      <div class="container page-hero-grid">
        <div>
          <p class="eyebrow">${JLN.escapeHTML(JLN.categoryName(guide.category))}</p>
          <h1>${JLN.escapeHTML(guide.title)}</h1>
          <p class="lead">本页整理适用人群、常见材料、办理流程、注意事项和官方入口。具体要求可能因地区和个人情况而异。</p>
          <div class="page-actions">
            <a class="btn primary" href="#process">查看办理流程</a>
            <a class="btn" href="#official">查看官方入口</a>
            <a class="btn" href="${feedbackUrl}">反馈问题</a>
          </div>
        </div>
        <aside class="summary-panel" aria-label="指南摘要">
          <div class="guide-top"><span class="badge ${warn ? 'warn' : ''}">${JLN.escapeHTML(JLN.publicStatus(guide.status))}</span><span class="badge">${JLN.escapeHTML(JLN.publicSourceLevel(guide.level))}</span></div>
          <div class="summary-row summary-area"><span>适用地区</span><strong>${JLN.escapeHTML(guide.area)}</strong></div>
          <div class="summary-row summary-updated"><span>最后更新</span><strong>${JLN.escapeHTML(guide.updated)}</strong></div>
          <div class="summary-row summary-review"><span>复查建议</span><strong>办理前核对官方最新说明</strong></div>
        </aside>
      </div>
    </section>
    ${fullPageUrl ? `<section class="compact-banner"><div class="container compact-banner-inner"><div><strong>本主题已有完整专题页</strong><span>可查看更详细的步骤、入口和常见问题。</span></div><a class="btn primary" href="${JLN.escapeHTML(fullPageUrl)}">打开完整专题 →</a></div></section>` : ''}
    <section class="section compact-section">
      <div class="container detail-layout">
        <div class="detail-main">
          <div class="section-head"><p class="eyebrow">办理信息</p><h2>办理前需要确认</h2></div>
          <dl class="detail-facts">
            <div><dt>适合人群</dt><dd>${JLN.escapeHTML(guide.users)}</dd></div>
            <div><dt>办理期限</dt><dd>${JLN.escapeHTML(guide.deadline)}</dd></div>
            <div><dt>常见材料</dt><dd>${JLN.escapeHTML(guide.docs)}</dd></div>
            <div><dt>适用范围</dt><dd>${JLN.escapeHTML(guide.area)}</dd></div>
            <div><dt>费用与时间</dt><dd>请以官方说明、受理窗口或服务机构的最新信息为准。</dd></div>
            <div><dt>信息更新</dt><dd>${JLN.escapeHTML(guide.updated)} · ${JLN.escapeHTML(JLN.publicSourceLevel(guide.level))}</dd></div>
          </dl>
        </div>
        <aside class="detail-aside">
          <strong>重要提醒</strong>
          <p>${JLN.escapeHTML(guide.caution)}</p>
        </aside>
      </div>
    </section>
    <section class="section tinted" id="process">
      <div class="container">
        <div class="section-head split"><div><p class="eyebrow">办理流程</p><h2>建议按以下顺序办理</h2></div><p class="section-desc">窗口名称、预约方式和材料要求可能变化，请在出发前或办理前再次确认。</p></div>
        <div class="timeline-list">${processMarkup}</div>
      </div>
    </section>
    <section class="section" id="official">
      <div class="container official-callout">
        <div><p class="eyebrow">官方入口</p><h2>办理前核对官方信息</h2><p>${JLN.escapeHTML(guide.caution)}</p></div>
        <a class="btn primary" href="${JLN.escapeHTML(guide.link)}" target="_blank" rel="noopener">打开官方页面 ↗</a>
      </div>
    </section>
    <section class="section tinted">
      <div class="container">
        <div class="section-head"><p class="eyebrow">相关指南</p><h2>继续办理相关事项</h2></div>
        <div class="guide-grid">${relatedMarkup || '<div class="empty">暂无其他相关指南。</div>'}</div>
        <div class="prev-next-nav">
          ${previous ? `<a href="./${previous.id}.html"><small>上一篇</small><strong>${JLN.escapeHTML(previous.title)}</strong></a>` : '<span></span>'}
          ${next ? `<a class="next" href="./${next.id}.html"><small>下一篇</small><strong>${JLN.escapeHTML(next.title)}</strong></a>` : '<span></span>'}
        </div>
      </div>
    </section>
    <section class="section feedback-cta-section"><div class="container feedback-cta"><div><p class="eyebrow">内容纠错</p><h2>发现信息过期或链接失效？</h2><p>请提供页面名称、问题位置和可供核对的官方来源。</p></div><a class="btn primary" href="${feedbackUrl}">提交纠错反馈</a></div></section>`;

  JLN.setupMenu();
})();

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
  const content = typeof guideContents !== 'undefined' ? guideContents[guideId] : null;
  const currentIndex = categoryGuides.findIndex(item => item.id === guide.id);
  const previous = currentIndex > 0 ? categoryGuides[currentIndex - 1] : null;
  const next = currentIndex < categoryGuides.length - 1 ? categoryGuides[currentIndex + 1] : null;
  const related = categoryGuides.filter(item => item.id !== guide.id).slice(0, 3);
  const warn = guide.status.includes('高风险') || guide.status.includes('待');
  const processSteps = content?.stepsDetailed || guide.steps.split('→').map(item => item.trim()).filter(Boolean).map(title => ({ title, body: '请结合个人情况和官方要求完成本步骤，并保存提交记录或办理结果。' }));
  const fullPageUrl = guide.page ? `../${guide.page.replace(/^\.\//, '')}` : '';

  const processMarkup = processSteps.map((step, index) => `
    <article><span>${String(index + 1).padStart(2, '0')}</span><h3>${JLN.escapeHTML(step.title)}</h3><p>${JLN.escapeHTML(step.body)}</p></article>`).join('');

  const highlightsMarkup = content?.highlights?.length ? `<section class="section guide-highlights-section"><div class="container"><div class="guide-highlights"><div><p class="eyebrow">先看重点</p><h2>办理前先确认这几项</h2></div><ul>${content.highlights.map(item => `<li>${JLN.escapeHTML(item)}</li>`).join('')}</ul></div></div></section>` : '';

  const mediaMarkup = content?.media ? `<section class="section compact-section guide-media-section"><div class="container guide-media-grid">
    ${content.media.image ? `<figure class="guide-figure"><img src="${JLN.escapeHTML(content.media.image.src)}" alt="${JLN.escapeHTML(content.media.image.alt)}" loading="lazy" width="1600" height="1066" /><figcaption>${JLN.escapeHTML(content.media.image.caption)}</figcaption></figure>` : ''}
    ${content.media.video ? `<figure class="guide-video"><div class="video-frame"><iframe src="${JLN.escapeHTML(content.media.video.embedUrl)}" title="${JLN.escapeHTML(content.media.video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><figcaption>${JLN.escapeHTML(content.media.video.caption)} <a href="${JLN.escapeHTML(content.media.video.sourceUrl)}" target="_blank" rel="noopener">查看官方视频页面 ↗</a></figcaption></figure>` : ''}
  </div></section>` : '';

  const materialsMarkup = content?.materials?.length ? `<section class="section tinted" id="materials"><div class="container"><div class="section-head split"><div><p class="eyebrow">材料准备</p><h2>按办理情况准备材料</h2></div><p class="section-desc">自治体或受理机构可能根据家庭、代理和个人情况追加材料，请携带原件并提前确认。</p></div><div class="material-groups">${content.materials.map(group => `<article><h3>${JLN.escapeHTML(group.title)}</h3><ul>${group.items.map(item => `<li>${JLN.escapeHTML(item)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>` : '';

  const pitfallsMarkup = content?.pitfalls?.length ? `<section class="section"><div class="container"><div class="section-head"><p class="eyebrow">常见问题</p><h2>容易出错的地方</h2></div><div class="pitfall-grid">${content.pitfalls.map(item => `<article><strong>${JLN.escapeHTML(item.title)}</strong><p>${JLN.escapeHTML(item.body)}</p></article>`).join('')}</div></div></section>` : '';

  const officialItems = content?.officialLinks?.length ? content.officialLinks : [{ name: '办理事项官方页面', url: guide.link, desc: guide.caution }];
  const officialMarkup = officialItems.map(item => `<a class="official-card" href="${JLN.escapeHTML(item.url)}" target="_blank" rel="noopener"><small>官方来源</small><strong>${JLN.escapeHTML(item.name)}</strong><p>${JLN.escapeHTML(item.desc)}</p><span class="card-link">打开官方页面 ↗</span></a>`).join('');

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
          <p class="lead">${JLN.escapeHTML(content?.summary || '本页整理适用人群、常见材料、办理流程、注意事项和官方入口。具体要求可能因地区和个人情况而异。')}</p>
          <div class="page-actions">
            <a class="btn primary" href="#process">查看办理流程</a>
            <a class="btn" href="${content?.materials?.length ? '#materials' : '#official'}">${content?.materials?.length ? '查看材料清单' : '查看官方入口'}</a>
            <a class="btn" href="${feedbackUrl}">反馈问题</a>
          </div>
        </div>
        <aside class="summary-panel" aria-label="指南摘要">
          <div class="guide-top"><span class="badge ${warn ? 'warn' : ''}">${JLN.escapeHTML(JLN.publicStatus(guide.status))}</span><span class="badge">${JLN.escapeHTML(JLN.publicSourceLevel(guide.level))}</span></div>
          <div class="summary-row summary-area"><span>适用地区</span><strong>${JLN.escapeHTML(guide.area)}</strong></div>
          <div class="summary-row summary-updated"><span>最后更新</span><strong>${JLN.escapeHTML(content?.reviewedAt || guide.updated)}</strong></div>
          <div class="summary-row summary-review"><span>下次复查</span><strong>${JLN.escapeHTML(content?.nextReview || '办理前核对官方最新说明')}</strong></div>
        </aside>
      </div>
    </section>
    ${fullPageUrl ? `<section class="compact-banner"><div class="container compact-banner-inner"><div><strong>本主题已有完整专题页</strong><span>可查看更详细的步骤、入口和常见问题。</span></div><a class="btn primary" href="${JLN.escapeHTML(fullPageUrl)}">打开完整专题 →</a></div></section>` : ''}
    ${highlightsMarkup}
    ${mediaMarkup}
    <section class="section compact-section">
      <div class="container detail-layout">
        <div class="detail-main">
          <div class="section-head"><p class="eyebrow">办理信息</p><h2>办理前需要确认</h2></div>
          <dl class="detail-facts">
            <div><dt>适合人群</dt><dd>${JLN.escapeHTML(guide.users)}</dd></div>
            <div><dt>办理期限</dt><dd>${JLN.escapeHTML(guide.deadline)}</dd></div>
            <div><dt>常见材料</dt><dd>${JLN.escapeHTML(guide.docs)}</dd></div>
            <div><dt>办理地点</dt><dd>${JLN.escapeHTML(content?.place || '请按官方页面确认对应受理窗口或线上入口。')}</dd></div>
            <div><dt>适用范围</dt><dd>${JLN.escapeHTML(guide.area)}</dd></div>
            <div><dt>费用</dt><dd>${JLN.escapeHTML(content?.fee || '请以官方说明、受理窗口或服务机构的最新信息为准。')}</dd></div>
            <div><dt>预计时间</dt><dd>${JLN.escapeHTML(content?.duration || '受理和处理时间按机构、地区及个人情况不同。')}</dd></div>
            <div><dt>信息更新</dt><dd>${JLN.escapeHTML(content?.reviewedAt || guide.updated)} · ${JLN.escapeHTML(JLN.publicSourceLevel(guide.level))}</dd></div>
          </dl>
        </div>
        <aside class="detail-aside">
          <strong>重要提醒</strong>
          <p>${JLN.escapeHTML(guide.caution)}</p>
        </aside>
      </div>
    </section>
    ${materialsMarkup}
    <section class="section tinted" id="process">
      <div class="container">
        <div class="section-head split"><div><p class="eyebrow">办理流程</p><h2>建议按以下顺序办理</h2></div><p class="section-desc">窗口名称、预约方式和材料要求可能变化，请在出发前或办理前再次确认。</p></div>
        <div class="timeline-list">${processMarkup}</div>
      </div>
    </section>
    ${pitfallsMarkup}
    <section class="section" id="official">
      <div class="container"><div class="section-head split"><div><p class="eyebrow">官方来源</p><h2>办理前核对最新说明</h2></div><p class="section-desc">本页以政府部门、公共机构和自治体页面为主要依据。地方窗口要求可能不同。</p></div><div class="official-grid guide-official-grid">${officialMarkup}</div></div>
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

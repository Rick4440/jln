const categoryGrid = document.getElementById('categoryGrid');
const guideGrid = document.getElementById('guideGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const searchFeedback = document.getElementById('searchFeedback');
const resultsMeta = document.getElementById('resultsMeta');
const officialGrid = document.getElementById('officialGrid');
const dialog = document.getElementById('guideDialog');
const closeDialog = document.getElementById('closeDialog');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

let activeCategory = 'all';

function categoryName(id) {
  return categories.find(c => c.id === id)?.title || id;
}

function publicStatus(status) {
  const labels = {
    '已核验框架': '官方信息整理',
    '高风险需复查': '办理前请确认',
    '待地区补充': '地区要求有差异'
  };
  return labels[status] || status;
}

function publicSourceLevel(level) {
  const labels = {
    '官方入口 + 编辑整理': '官方信息 · 中文整理',
    '官方入口 + 专业复核建议': '官方信息 · 建议专业确认',
    '编辑整理 + 用户经验': '编辑整理 · 经验参考',
    '编辑整理 + 官方入口': '官方信息 · 编辑整理',
    '官方入口 + 用户经验': '官方信息 · 经验参考'
  };
  return labels[level] || level;
}

function publicDeadline(deadline) {
  if (deadline.includes('第一版只做流程导航')) {
    return '不同事项的期限要求不同，请在办理前查看对应官方说明。';
  }
  return deadline;
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map((cat, index) => {
    const count = guides.filter(g => g.category === cat.id).length;
    return `<button class="category-card" type="button" data-category="${cat.id}">
      <span class="category-index">${String(index + 1).padStart(2, '0')}</span>
      <h3>${cat.title}</h3>
      <p>${cat.desc}</p>
      <span class="category-count">${count} 篇指南</span>
    </button>`;
  }).join('');

  categoryGrid.querySelectorAll('[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      activeCategory = card.dataset.category;
      renderFilters();
      renderGuides();
      document.getElementById('guides').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function renderFilters() {
  const items = [{ id: 'all', title: '全部' }, ...categories];
  filters.innerHTML = items.map(item => `
    <button class="filter-chip ${activeCategory === item.id ? 'active' : ''}" data-filter="${item.id}">${item.title}</button>
  `).join('');
  filters.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter;
      renderFilters();
      renderGuides();
    });
  });
}

function renderGuides() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = guides.filter(g => {
    const matchCategory = activeCategory === 'all' || g.category === activeCategory;
    const haystack = `${g.title} ${categoryName(g.category)} ${g.users} ${g.tags.join(' ')} ${g.steps}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchCategory && matchQuery;
  });

  resultsMeta.textContent = `当前显示 ${filtered.length} 篇指南${activeCategory !== 'all' ? ` · ${categoryName(activeCategory)}` : ''}${q ? ` · 搜索“${searchInput.value.trim()}”` : ''}`;
  searchFeedback.textContent = q
    ? `找到 ${filtered.length} 篇相关指南 · 按 Enter 查看结果`
    : `当前收录 ${guides.length} 篇办事指南，输入关键词即时筛选`;
  guideGrid.innerHTML = filtered.length ? filtered.map(g => {
    const warn = g.status.includes('高风险') || g.status.includes('价格') || g.status.includes('待');
    return `<button class="guide-card" type="button" data-guide="${g.id}">
      <div class="guide-top">
        <span class="badge ${warn ? 'warn' : ''}">${publicStatus(g.status)}</span>
        <span class="badge">${publicSourceLevel(g.level)}</span>
      </div>
      <h3>${g.title}</h3>
      <p>${g.steps}</p>
      <div class="tags">${g.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </button>`;
  }).join('') : `<div class="empty">没有找到相关内容。可以换个关键词，例如“签证”“租房”“孩子”“驾照”。</div>`;

  guideGrid.querySelectorAll('[data-guide]').forEach(card => {
    card.addEventListener('click', () => openGuide(card.dataset.guide));
  });
}

function openGuide(id) {
  const g = guides.find(item => item.id === id);
  if (!g) return;
  modalCategory.textContent = categoryName(g.category);
  modalTitle.textContent = g.title;
  const pageLink = g.page
    ? `<dt>完整指南</dt><dd><a href="${g.page}">查看完整页面 →</a></dd>`
    : '';
  modalBody.innerHTML = `<dl>
    <dt>适合人群</dt><dd>${g.users}</dd>
    <dt>适用地区</dt><dd>${g.area}</dd>
    <dt>办理期限</dt><dd>${publicDeadline(g.deadline)}</dd>
    <dt>常见材料</dt><dd>${g.docs}</dd>
    <dt>办理流程</dt><dd>${g.steps}</dd>
    <dt>注意事项</dt><dd>${g.caution}</dd>
    <dt>信息来源</dt><dd>${publicSourceLevel(g.level)}</dd>
    <dt>信息状态</dt><dd>${publicStatus(g.status)}</dd>
    <dt>最后更新</dt><dd>${g.updated}</dd>
    ${pageLink}
    <dt>官方入口</dt><dd><a href="${g.link}" target="_blank" rel="noopener">打开官方页面 ↗</a></dd>
  </dl>`;
  dialog.showModal();
}

function renderOfficialLinks() {
  officialGrid.innerHTML = officialLinks.map(link => `
    <a class="official-card" href="${link.url}" target="_blank" rel="noopener">
      <small>${link.type}</small>
      <strong>${link.name}</strong>
      <p>${link.desc}</p>
    </a>
  `).join('');
}

searchInput.addEventListener('input', renderGuides);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter' && searchInput.value.trim()) {
    event.preventDefault();
    document.getElementById('guides').scrollIntoView({ behavior: 'smooth' });
  }
});
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  renderGuides();
  searchInput.focus();
});
document.querySelectorAll('[data-search]').forEach(card => {
  card.addEventListener('click', event => {
    event.preventDefault();
    activeCategory = 'all';
    searchInput.value = card.dataset.search;
    renderFilters();
    renderGuides();
    document.getElementById('guides').scrollIntoView({ behavior: 'smooth' });
  });
});
closeDialog.addEventListener('click', () => dialog.close());
menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

renderCategories();
renderFilters();
renderGuides();
renderOfficialLinks();

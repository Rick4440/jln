const categoryGrid = document.getElementById('categoryGrid');
const guideGrid = document.getElementById('guideGrid');
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const searchFeedback = document.getElementById('searchFeedback');
const resultsMeta = document.getElementById('resultsMeta');
const officialGrid = document.getElementById('officialGrid');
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
    '待地区补充': '地区要求有差异',
    '重点精编': '重点内容 · 已核验'
  };
  return labels[status] || status;
}

function publicSourceLevel(level) {
  const labels = {
    '官方入口 + 编辑整理': '官方信息 · 中文整理',
    '官方入口 + 专业复核建议': '官方信息 · 建议专业确认',
    '编辑整理 + 用户经验': '编辑整理 · 经验参考',
    '编辑整理 + 官方入口': '官方信息 · 编辑整理',
    '官方入口 + 用户经验': '官方信息 · 经验参考',
    '官方信息 + 编辑精编': '官方信息 · 重点精编'
  };
  return labels[level] || level;
}

function publicDeadline(deadline) {
  return deadline;
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map((cat, index) => {
    const count = guides.filter(g => g.category === cat.id).length;
    return `<a class="category-card" href="${JLN.categoryUrl(cat.id)}">
      <span class="category-index">${String(index + 1).padStart(2, '0')}</span>
      <h3>${cat.title}</h3>
      <p>${cat.desc}</p>
      <span class="category-count">${count} 篇指南 · 查看分类 →</span>
    </a>`;
  }).join('');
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

  resultsMeta.textContent = `${q ? '共' : '当前显示'} ${filtered.length} 篇${q ? '相关' : ''}指南${activeCategory !== 'all' ? ` · ${categoryName(activeCategory)}` : ''}${q ? ` · 搜索“${searchInput.value.trim()}”` : ''}`;
  searchFeedback.textContent = q
    ? `已匹配 ${filtered.length} 篇指南，按回车键查看结果列表`
    : `提供 ${guides.length} 篇办事指南，可按关键词搜索`;
  guideGrid.innerHTML = filtered.length ? filtered.map(g => {
    const warn = g.status.includes('高风险') || g.status.includes('价格') || g.status.includes('待');
    return `<a class="guide-card" href="${JLN.guideUrl(g.id)}">
      <div class="guide-top">
        <span class="badge ${warn ? 'warn' : ''}">${publicStatus(g.status)}</span>
        <span class="badge">${publicSourceLevel(g.level)}</span>
      </div>
      <h3>${g.title}</h3>
      <p>${g.steps}</p>
      <div class="tags">${g.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <span class="card-link">查看办理指南 →</span>
    </a>`;
  }).join('') : `<div class="empty">暂未找到相关指南，请更换关键词或查看全部分类。可尝试“签证”“租房”“孩子”“驾照”等关键词。</div>`;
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
    window.location.href = `./search.html?q=${encodeURIComponent(searchInput.value.trim())}`;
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
    window.location.href = `./search.html?q=${encodeURIComponent(card.dataset.search)}`;
  });
});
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

(function () {
  const BASE_URL = 'https://rick4440.github.io/jln/';

  const statusLabels = {
    '已核验框架': '官方信息整理',
    '高风险需复查': '办理前请确认',
    '待地区补充': '地区要求有差异',
    '重点精编': '重点内容 · 已核验'
  };

  const sourceLabels = {
    '官方入口 + 编辑整理': '官方信息 · 中文整理',
    '官方入口 + 专业复核建议': '官方信息 · 建议专业确认',
    '编辑整理 + 用户经验': '编辑整理 · 经验参考',
    '编辑整理 + 官方入口': '官方信息 · 编辑整理',
    '官方入口 + 用户经验': '官方信息 · 经验参考',
    '官方信息 + 编辑精编': '官方信息 · 重点精编'
  };

  const officialNamesByCategory = {
    arrival: ['外国人生活支援门户', '东京都外国人生活指南', '总务省外国人住民制度'],
    visa: ['出入国在留管理厅', '外国人生活支援门户'],
    'city-office': ['总务省外国人住民制度', '东京都外国人生活指南', '日本年金机构'],
    housing: ['UR 都市机构', '东京都外国人生活指南'],
    'bank-mobile': ['日本邮政银行', '外国人生活支援门户'],
    medical: ['厚生劳动省', '日本年金机构', '儿童家庭厅'],
    education: ['文部科学省', '儿童家庭厅', '东京都外国人生活指南'],
    'car-license': ['警视厅驾照页面', 'JR East Suica']
  };

  function escapeHTML(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function categoryName(id) {
    return categories.find(category => category.id === id)?.title || id;
  }

  function categoryUrl(id, prefix = './') {
    return `${prefix}category-${id}.html`;
  }

  function guideUrl(id, prefix = './') {
    return `${prefix}guides/${id}.html`;
  }

  function publicStatus(status) {
    return statusLabels[status] || status;
  }

  function publicSourceLevel(level) {
    return sourceLabels[level] || level;
  }

  function guideSearchText(guide) {
    return `${guide.title} ${categoryName(guide.category)} ${guide.users} ${guide.area} ${guide.tags.join(' ')} ${guide.steps}`.toLowerCase();
  }

  function officialForCategory(categoryId) {
    const names = officialNamesByCategory[categoryId] || [];
    return officialLinks.filter(link => names.includes(link.name));
  }

  function setupMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    if (!menuBtn || !navLinks) return;
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  window.JLN = {
    BASE_URL,
    escapeHTML,
    categoryName,
    categoryUrl,
    guideUrl,
    publicStatus,
    publicSourceLevel,
    guideSearchText,
    officialForCategory,
    setupMenu
  };
})();

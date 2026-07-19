(function () {
  const params = new URLSearchParams(window.location.search);
  const form = document.getElementById('feedbackForm');
  const pageField = document.getElementById('feedbackPage');
  const titleField = document.getElementById('feedbackTitle');
  const typeField = document.getElementById('feedbackType');
  const detailField = document.getElementById('feedbackDetail');
  const sourceField = document.getElementById('feedbackSource');
  const output = document.getElementById('feedbackOutput');
  const issueLink = document.getElementById('issueLink');
  const copyButton = document.getElementById('copyFeedback');
  const copyStatus = document.getElementById('copyStatus');

  pageField.value = params.get('page') || '';
  titleField.value = params.get('title') || '';

  function buildText() {
    return `页面：${pageField.value || '未填写'}\n页面标题：${titleField.value || '未填写'}\n问题类型：${typeField.value}\n问题说明：${detailField.value || '未填写'}\n参考来源：${sourceField.value || '未提供'}\n提交日期：${new Date().toISOString().slice(0, 10)}`;
  }

  function updateOutput() {
    const text = buildText();
    output.value = text;
    const issueTitle = `[内容纠错] ${titleField.value || pageField.value || '网站内容问题'}`;
    issueLink.href = `https://github.com/Rick4440/jln/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(text)}`;
  }

  form.addEventListener('input', updateOutput);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateOutput();
    issueLink.click();
  });
  copyButton.addEventListener('click', async () => {
    updateOutput();
    try {
      await navigator.clipboard.writeText(output.value);
      copyStatus.textContent = '反馈内容已复制。';
    } catch {
      output.focus();
      output.select();
      document.execCommand('copy');
      copyStatus.textContent = '反馈内容已复制。';
    }
  });

  updateOutput();
  JLN.setupMenu();
})();

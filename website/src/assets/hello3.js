(function () {
  if (typeof document === 'undefined') return;

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  onReady(function () {
    var container = document.createElement('div');
    container.id = 'hello3-banner';
    container.textContent = 'Hello World';
    container.style.cssText = [
      'position:fixed',
      'right:16px',
      'bottom:16px',
      'padding:10px 12px',
      'background:#111827',
      'color:#ffffff',
      'font:14px/1.2 system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
      'border-radius:8px',
      'box-shadow:0 8px 20px rgba(0,0,0,0.25)',
      'z-index:99999'
    ].join(';');

    document.body.appendChild(container);
  });
})();

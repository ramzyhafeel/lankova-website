// Native links in the rendered document work immediately. Preserve a button
// activation if it lands while the interactive client is still downloading.
function start() {
  const root = document.getElementById('root');
  let loading;
  const pending = [];
  function ready() {
    root.removeEventListener('click', capture, true);
    root.removeEventListener('pointerdown', load, true);
    root.removeEventListener('focusin', load, true);
    const buttons = pending.splice(0);
    queueMicrotask(() => {
      for (const button of buttons) {
        if (button.isConnected && !button.disabled) button.click();
      }
    });
  }
  function load() {
    loading ??= import('./mount-app.jsx').then(({ mountApp }) => mountApp(ready));
  }
  function capture(event) {
    const button = event.target.closest?.('button:enabled');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    pending.push(button);
    load();
  }
  if (!root.hasAttribute('data-prerendered')) {
    load();
    return;
  }
  root.addEventListener('click', capture, true);
  root.addEventListener('pointerdown', load, { capture: true, once: true });
  root.addEventListener('focusin', load, { capture: true, once: true });
  if (document.visibilityState === 'visible') {
    requestAnimationFrame(() => requestAnimationFrame(load));
  } else {
    load();
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}

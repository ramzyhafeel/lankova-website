import { createElement, lazy, useLayoutEffect } from 'react';

// Keep the server-rendered section visible while its interactive code loads.
export function lazyWhenVisible(importer, selector) {
  return lazy(() => {
    if (typeof document === 'undefined' || !('IntersectionObserver' in globalThis)) return importer();
    const element = document.querySelector(selector);
    if (!element) return importer();

    return new Promise((resolve, reject) => {
      let started = false;
      const pendingClicks = [];

      function stopCapturing() {
        document.removeEventListener('click', captureClick, true);
        window.removeEventListener('popstate', onNavigate);
      }

      function captureClick(event) {
        const target = event.target;
        if (!(target instanceof Element)) return;
        // Native links already work before hydration.
        if (target.closest('a[href^="/"]')) {
          onNavigate();
          return;
        }
        const button = target.closest('button:enabled');
        if (button && element.contains(button)) {
          event.preventDefault();
          event.stopPropagation();
          pendingClicks.push(button);
          load();
        }
      }

      function onNavigate() {
        pendingClicks.length = 0;
        stopCapturing();
        load();
      }

      function load() {
        if (started) return;
        started = true;
        observer.disconnect();
        element.removeEventListener('pointerdown', load, true);
        element.removeEventListener('focusin', load, true);
        importer().then(({ default: Component }) => {
          function InteractiveSection(props) {
            useLayoutEffect(() => {
              stopCapturing();
              // Dispatch after React has committed the event handlers.
              const clicks = pendingClicks.splice(0);
              if (clicks.length) queueMicrotask(() => {
                for (const button of clicks) {
                  if (button.isConnected && !button.disabled) button.click();
                }
              });
            }, []);
            return createElement(Component, props);
          }
          resolve({ default: InteractiveSection });
        }, error => {
          stopCapturing();
          reject(error);
        });
      }

      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) load();
      }, { rootMargin: '200px' });
      observer.observe(element);
      window.addEventListener('popstate', onNavigate);
      document.addEventListener('click', captureClick, true);
      element.addEventListener('pointerdown', load, true);
      element.addEventListener('focusin', load, true);
    });
  });
}

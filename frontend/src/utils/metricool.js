export function initMetricool(hash) {
  return new Promise((resolve) => {
    try {
      const head = document.head || document.getElementsByTagName('head')[0];
      const s = document.createElement('script');
      s.type = 'text/javascript';
      s.src = 'https://tracker.metricool.com/resources/be.js';
      s.async = true;
      s.onload = function () {
        try {
          if (window.beTracker && typeof window.beTracker.t === 'function') {
            window.beTracker.t({ hash });
            resolve(true);
          } else {
            console.warn('Metricool not available after load.');
            resolve(false);
          }
        } catch (e) {
          console.warn('Metricool init error:', e);
          resolve(false);
        }
      };
      s.onerror = function () {
        console.warn('Metricool script blocked or failed to load.');
        resolve(false);
      };
      head.appendChild(s);
    } catch (e) {
      console.warn('Metricool loader error:', e);
      resolve(false);
    }
  });
}
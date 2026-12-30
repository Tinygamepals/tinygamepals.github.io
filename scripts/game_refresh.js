// Inlined before game startup so even a cached launch can find a newer build.
(() => {
  const current = document.currentScript.dataset.build;
  let idle = true, checking = false;
  // A slow response must never interrupt play or discard an edit.
  for (const type of ['pointerdown', 'keydown', 'input', 'click']) {
    document.addEventListener(type, () => { idle = false; }, true);
  }

  async function check() {
    if (!idle || checking || document.hidden) return;
    checking = true;
    try {
      const response = await fetch('version.json?_=' + Date.now(), {cache: 'no-store'});
      if (!response.ok) return;
      const {version} = await response.json();
      if (!idle || document.hidden || version === current || !/^[a-f0-9]{16}$/.test(version)) return;
      const url = new URL(location.href);
      if (url.searchParams.get('build') === version) return; // Avoid stale CDN loops.
      url.searchParams.set('build', version);
      location.replace(url.href);
    } catch {
      // Offline launches keep the cached game.
    } finally {
      checking = false;
    }
  }

  document.addEventListener('game-menu-ready', () => { idle = true; check(); });
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pageshow', event => { if (event.persisted) check(); });
  check();
})();

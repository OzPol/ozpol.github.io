(() => {
  const main = document.getElementById('main');
  const skip = document.querySelector('.skip-link');
  const archive = document.createDocumentFragment();
  const archiveTitle = document.title;
  const pages = new Map([...document.querySelectorAll('template[data-route]')].map(page => [page.dataset.route, page]));
  let currentPath = '';
  let scrollFrame;
  let unmount;

  function render() {
    const [fragment, query] = location.hash.slice(1).split('?', 2);
    const page = pages.get(fragment);
    const pagePath = page?.dataset.route ?? '';
    const anchor = page ? new URLSearchParams(query).get('section') : fragment;
    const changedPage = pagePath !== currentPath;
    if (changedPage) {
      unmount?.();
      if (!currentPath) archive.append(...main.childNodes);
      main.replaceChildren(page ? page.content.cloneNode(true) : archive);
      currentPath = pagePath;
      document.title = page?.dataset.title ?? archiveTitle;
      skip.href = page ? `#${pagePath}?section=main` : '#main';
      unmount = window.atlasPageScripts[pagePath]?.();
    }
    if (page) {
      for (const link of document.querySelectorAll('.topnav a')) {
        if (link.hash === `#${page.dataset.active}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }

    const target = anchor ? document.getElementById(anchor) : null;
    const disclosure = target?.closest('details');
    if (disclosure) disclosure.open = true;
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView();
        if (target === main) main.focus({ preventScroll: true });
      } else if (changedPage) {
        window.scrollTo(0, 0);
        main.focus({ preventScroll: true });
      }
    });
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('click', event => {
    if (location.hash && event.target.closest('a[href^="#"]')?.hash === location.hash) render();
  });
  window.atlasStandalone = { start: render };
})();

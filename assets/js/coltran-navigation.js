(() => {
  const nav = document.querySelector('.ctr-global');
  if (!nav) return;
  const toggle = nav.querySelector('.ctr-mobile-toggle');
  const panels = [...nav.querySelectorAll('.ctr-menu')];
  const mobile = matchMedia('(max-width: 780px)');
  const closeMenus = (except) => panels.forEach(menu => { if (menu !== except) menu.open = false; });
  const setExpanded = (expanded) => {
    nav.dataset.drawer = String(expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    if (!expanded) closeMenus();
  };
  nav.dataset.enhanced = 'true';
  toggle.hidden = false;
  setExpanded(false);
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  panels.forEach(menu => menu.addEventListener('toggle', () => { if (menu.open) closeMenus(menu); }));
  document.addEventListener('pointerdown', (event) => { if (!nav.contains(event.target)) setExpanded(false); });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey) setExpanded(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const open = panels.find(menu => menu.open);
    if (open) {
      open.open = false;
      if (nav.contains(document.activeElement)) open.querySelector('summary').focus();
    } else if (mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => setExpanded(false));
})();

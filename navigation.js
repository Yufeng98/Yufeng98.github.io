(() => {
  const menuButton = document.querySelector('.nav-toggle');
  const menu = document.getElementById('home-nav');
  const narrowScreen = window.matchMedia('(max-width: 700px)');

  function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function updateNavigation() {
    menuButton.hidden = !narrowScreen.matches;
    closeMenu();
  }

  updateNavigation();
  narrowScreen.addEventListener('change', updateNavigation);

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
  });

  document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) closeMenu();
  });

  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && event.target !== menuButton) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
})();

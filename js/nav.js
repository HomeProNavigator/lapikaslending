/* Event delegation so the mobile menu works after navbar.html is injected.
   insertAdjacentHTML does not run <script> tags inside the include. */
(function () {
  function setMenuOpen(menu, btn, open) {
    if (!menu || !btn) return;
    menu.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
    var icon = btn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars', !open);
      icon.classList.toggle('fa-times', open);
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('#mobile-menu-btn');
    if (!btn) {
      // Close when tapping a mobile nav link
      var link = e.target.closest('#mobile-menu a');
      if (link) {
        var menu = document.getElementById('mobile-menu');
        var menuBtn = document.getElementById('mobile-menu-btn');
        setMenuOpen(menu, menuBtn, false);
      }
      return;
    }
    var nav = btn.closest('nav');
    var menu = (nav && nav.querySelector('#mobile-menu')) || document.getElementById('mobile-menu');
    if (!menu) return;
    e.preventDefault();
    setMenuOpen(menu, btn, menu.classList.contains('hidden'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setMenuOpen(document.getElementById('mobile-menu'), document.getElementById('mobile-menu-btn'), false);
  });

  window.addEventListener(
    'resize',
    function () {
      if (window.matchMedia('(min-width: 768px)').matches) {
        setMenuOpen(document.getElementById('mobile-menu'), document.getElementById('mobile-menu-btn'), false);
      }
    },
    { passive: true }
  );
})();

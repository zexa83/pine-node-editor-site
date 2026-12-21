// Shared by every page: the phone menu and the Chrome Web Store links.
(function () {
  var CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/pine-node-editor/olemagaijdihojihbolpjdfgeneikojc';

  document.querySelectorAll('.js-install').forEach(function (a) {
    a.href = CHROME_STORE_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // On a phone the extension can't be installed, so the install buttons
  // send the site to the visitor's computer instead (share sheet, or copy).
  var phone = window.matchMedia && matchMedia('(max-width: 760px) and (pointer: coarse)').matches;
  if (phone) {
    var SITE = 'https://pinenodeeditor.com/';
    var toast = document.createElement('div');
    toast.className = 'pne-toast'; toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
    var hide;
    function say(t) {
      toast.textContent = t; toast.classList.add('on');
      clearTimeout(hide); hide = setTimeout(function () { toast.classList.remove('on'); }, 3200);
    }
    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE).then(function () { say('Link copied. Open it on your computer to install.'); },
          function () { say('Open pinenodeeditor.com on your computer to install.'); });
      } else say('Open pinenodeeditor.com on your computer to install.');
    }
    document.querySelectorAll('.js-install').forEach(function (a) {
      a.removeAttribute('target');
      a.href = SITE;
      a.textContent = 'Send to my computer';
      a.title = 'Pine Node Editor runs in desktop Chrome, Edge, Brave and other Chromium browsers';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (navigator.share) {
          navigator.share({ title: 'Pine Node Editor', text: 'Install on my computer: Pine Node Editor for Chrome', url: SITE })
            .catch(function (err) { if (!err || err.name !== 'AbortError') copy(); });
        } else copy();
      });
    });
  }

  // A link to the page you are already on (Home on the home page, the logo,
  // How it works on How it works) scrolls back to the top instead of
  // reloading, which some browsers do without moving the page.
  function page(path) { return (path.split('/').pop() || 'index.html'); }
  document.querySelectorAll('.site-header a[href]:not(.js-install)').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href.indexOf('#') !== -1 || /^[a-z]+:/i.test(href)) return;
    if (page(href) !== page(location.pathname)) return;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }
  toggle.addEventListener('click', function () { setOpen(menu.hidden); });
  // A tap on a link (also one to a section of the same page) closes the menu.
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 760) setOpen(false); });
})();

// Code, key names and the brand stay as they are when a visitor lets the
// browser translate the page (the rest of the text may be translated).
document.querySelectorAll('code, pre, kbd, .logo').forEach(function (el) { el.setAttribute('translate', 'no'); });

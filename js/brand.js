// Mobile menu button for the site header. Standalone so the loader sync can't remove it.
(function () {
  var header = document.querySelector('.site-header');
  var nav = header && header.querySelector('.nav');
  var links = nav && nav.querySelector('.nav-links');
  if (!links) return;
  var btn = document.createElement('button');
  btn.className = 'nav-toggle';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span><span></span><span></span>';
  nav.appendChild(btn);
  function set(open) {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { set(!header.classList.contains('nav-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
})();

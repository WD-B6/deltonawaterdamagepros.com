(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.burger');
  var overlay = document.querySelector('.mob-overlay');
  var close = document.querySelector('.mob-close');
  var mq = window.matchMedia('(max-width:960px)');
  function setOpen(open) {
    root.classList.toggle('nav-open', open);
    root.style.overflow = open ? 'hidden' : '';
    if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  }
  if (btn) { btn.addEventListener('click', function () { setOpen(!root.classList.contains('nav-open')); }); }
  if (overlay) { overlay.addEventListener('click', function () { setOpen(false); }); }
  if (close) { close.addEventListener('click', function () { setOpen(false); }); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); } });
  var onChange = function () { if (!mq.matches) { setOpen(false); } };
  if (mq.addEventListener) { mq.addEventListener('change', onChange); } else if (mq.addListener) { mq.addListener(onChange); }
})();

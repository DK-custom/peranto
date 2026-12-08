// English or Russian: the saved choice, then #ru / #en in the link, then the browser's language
(function () {
  var root = document.documentElement;
  var hash = location.hash.slice(1);
  var lang = hash === 'ru' || hash === 'en' ? hash : localStorage.getItem('lang') ||
    ((navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  function set(l) {
    root.dataset.lang = l; root.lang = l; localStorage.setItem('lang', l);
    document.querySelectorAll('.langs button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === l); });
  }
  set(lang);
  document.addEventListener('DOMContentLoaded', function () {
    set(root.dataset.lang);
    document.querySelectorAll('.langs button').forEach(function (b) { b.onclick = function () { set(b.dataset.l); }; });
  });
})();

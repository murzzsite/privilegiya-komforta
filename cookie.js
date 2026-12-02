(function () {
  var KEY = 'pk_cookie';
  var seen = null;
  try { seen = localStorage.getItem(KEY); } catch (_) {}
  if (seen) return;
  var bar = document.createElement('div');
  bar.className = 'cookie';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Использование cookie');
  bar.innerHTML = '<p>Сайт использует файлы cookie, чтобы работать корректно и учитывать статистику посещений. Подробнее в <a href="privacy.html">политике конфиденциальности</a>.</p><button type="button">Понятно</button>';
  bar.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();

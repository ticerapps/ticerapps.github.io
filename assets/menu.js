// Apps menu keyboard and pointer polish. The menu works without this script (a <details> element);
// this adds Escape to close it, closes it when focus or a click moves elsewhere, and lets Escape
// dismiss the hover-opened panel until the pointer leaves.
(function () {
  var menu = document.querySelector('.apps-menu');
  if (!menu) return;
  var toggle = menu.querySelector('.apps-toggle');
  var summary = toggle.querySelector('summary');
  function close() { toggle.open = false; }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (toggle.open || menu.matches(':hover')) {
      var inside = menu.contains(document.activeElement);
      close();
      menu.classList.add('dismissed');
      if (inside) summary.focus();
    }
  });
  menu.addEventListener('mouseleave', function () { menu.classList.remove('dismissed'); });
  summary.addEventListener('click', function () { menu.classList.remove('dismissed'); });
  menu.addEventListener('focusout', function (e) {
    if (!menu.contains(e.relatedTarget)) close();
  });
  document.addEventListener('click', function (e) {
    if (toggle.open && !menu.contains(e.target)) close();
  });
})();

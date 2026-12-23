// Turns a manager's card over: hover with a mouse, tap on a touch screen, Enter or Space on a keyboard.
document.querySelectorAll('[data-turn]').forEach(function (card) {
  var touch = false;
  function set(back) {
    card.setAttribute('aria-pressed', back ? 'true' : 'false');
  }
  function toggle() {
    set(card.getAttribute('aria-pressed') !== 'true');
  }
  card.addEventListener('pointerenter', function (e) {
    touch = e.pointerType !== 'mouse';
    if (!touch) set(true);
  });
  card.addEventListener('pointerleave', function (e) {
    if (e.pointerType === 'mouse') set(false);
  });
  card.addEventListener('click', function () {
    if (touch) toggle();
  });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});

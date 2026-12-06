document.querySelectorAll('button[aria-controls]').forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
    button.innerHTML = open ? '경험 더 보기 <span aria-hidden="true">＋</span>' : '경험 접기 <span aria-hidden="true">−</span>';
  });
});

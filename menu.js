// menu.js — control del menú accesible
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  // abrir / cerrar
  menuBtn.addEventListener('click', () => {
    const opened = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(opened));
    menu.setAttribute('aria-hidden', String(!opened));
  });

  // cerrar al hacer click en links
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a && menu.classList.contains('open')) {
      menu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    }
  });

  // cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      menuBtn.focus();
    }
  });
}

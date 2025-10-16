/* ======= Menú lateral accesible ======= */
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  const toggleMenu = () => menu.classList.toggle('open');
  menuBtn.addEventListener('click', toggleMenu);
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) menu.classList.remove('open');
    // cierra si se toca fuera de la columna
    if (!e.target.closest('ul')) menu.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') menu.classList.remove('open');
  });
}

/* ======= Acordeón suave y accesible ======= */
const accordions = document.querySelectorAll('.accordion');
accordions.forEach((btn) => {
  const panel = btn.nextElementSibling;
  if (!panel) return;

  // estructura interna para animación
  if (!panel.querySelector('.panel__inner')) {
    const inner = document.createElement('div');
    inner.className = 'panel__inner';
    inner.innerHTML = panel.innerHTML;
    panel.replaceChildren(inner);
  }

  // estado inicial
  btn.setAttribute('aria-expanded', 'false');
  panel.hidden = true;

  function open() {
    panel.hidden = false;
    const inner = panel.querySelector('.panel__inner');
    panel.style.height = inner.scrollHeight + 'px';
    btn.setAttribute('aria-expanded', 'true');
  }

  function close() {
    const inner = panel.querySelector('.panel__inner');
    panel.style.height = inner.scrollHeight + 'px';
    requestAnimationFrame(() => { panel.style.height = '0px'; });
    btn.setAttribute('aria-expanded', 'false');
    panel.addEventListener('transitionend', () => {
      if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true;
    }, { once: true });
  }

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    expanded ? close() : open();
  });

  // teclado
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
  });
});

/* ======= Lightbox para imágenes de panel ======= */
const lb = document.getElementById('lb');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');

document.addEventListener('click', (e) => {
  const img = e.target.closest('.img-panel');
  if (!img) return;

  lbImg.src = img.getAttribute('src');
  lbImg.alt = img.alt || '';
  lbCap.textContent = img.alt || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeLb(){
  lb.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.removeAttribute('src');
}
lb.addEventListener('click', (e) => {
  if (e.target === lb || e.target === lbCap || e.target === lbClose) closeLb();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lb.classList.contains('open')) closeLb();
});

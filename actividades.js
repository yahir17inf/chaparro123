// --- Menú accesible ---
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  const toggleMenu = () => {
    const open = menu.getAttribute('aria-hidden') === 'true';
    menu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn.addEventListener('click', toggleMenu);

  // Cerrar al hacer click en un enlace
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a) {
      menu.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.getAttribute('aria-hidden') === 'false') {
      menu.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    }
  });
} else {
  // Estado inicial si no hay botón (layout desktop)
  if (menu) menu.setAttribute('aria-hidden', 'false');
}

// --- Flip cards táctiles (funciona en móvil y desktop) ---
const cards = document.querySelectorAll('.card');
cards.forEach((card) => {
  // click/tap
  card.addEventListener('click', (e) => {
    // Evita que el enlace del menú, etc. interfiera
    if (e.target.closest('a')) return;
    card.classList.toggle('is-flipped');
  });

  // teclado (enter/espacio)
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('is-flipped');
    }
  });
});

// ---------- Lightbox: abrir imagen en grande ----------
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbCap = document.getElementById('lightboxCap');
const lbClose = document.getElementById('lightboxClose');

// delegación: cualquier img dentro de la cara trasera de la tarjeta
document.addEventListener('click', (e) => {
  const img = e.target.closest('.card__face--back img');
  if (!img) return;

  // Evita que el clic gire la tarjeta otra vez
  e.stopPropagation();
  e.preventDefault();

  lbImg.src = img.getAttribute('src');
  lbImg.alt = img.getAttribute('alt') || '';
  lbCap.textContent = img.getAttribute('alt') || '';

  lb.classList.add('is-open');
  document.body.classList.add('lb-lock');
  lb.setAttribute('aria-hidden', 'false');
});

// cerrar: botón, fondo o tecla Esc
function closeLightbox() {
  lb.classList.remove('is-open');
  document.body.classList.remove('lb-lock');
  lb.setAttribute('aria-hidden', 'true');
  // Opcional: limpiar para ahorrar memoria en móviles
  lbImg.removeAttribute('src');
}

lb.addEventListener('click', (e) => {
  // Si haces clic fuera de la imagen, cierra
  if (e.target === lb || e.target === lbCap) closeLightbox();
});
lbClose.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLightbox();
});

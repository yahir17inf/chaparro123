/* ---------------- Menú accesible ---------------- */
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  const toggleMenu = () => {
    const isHidden = menu.getAttribute('aria-hidden') !== 'false';
    menu.setAttribute('aria-hidden', String(!isHidden ? true : false)); // mantiene consistencia
    menu.setAttribute('aria-hidden', isHidden ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  };

  menuBtn.addEventListener('click', toggleMenu);

  // Cierra al tocar un enlace
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link) {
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
  if (menu) menu.setAttribute('aria-hidden', 'false'); // fallback desktop
}

/* ---------------- Hero slideshow ---------------- */
// Imágenes del hero (usa tus archivos reales en la raíz o ajusta rutas)
const fondos = ["fondo1.jpg", "fondo2.jpg", "fondo3.jpg", "fondo4.jpg"];
const hero = document.getElementById('hero');
let idx = 0;

// Pre-carga para transiciones suaves
const preload = (arr) => arr.forEach(src => { const i = new Image(); i.src = src; });
preload(fondos);

// Respeta usuarios con “reducir movimiento”
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cambia con desvanecido
let timer;
function startSlideshow() {
  if (reduceMotion || !hero) return;

  const setBg = (url) => {
    hero.style.transition = 'opacity 500ms ease';
    hero.style.opacity = '0.0';
    setTimeout(() => {
      hero.style.backgroundImage = `url("${url}")`;
      hero.style.opacity = '1';
    }, 220);
  };

  timer = setInterval(() => {
    idx = (idx + 1) % fondos.length;
    setBg(fondos[idx]);
  }, 8000); // cada 8s
}

// Pausar si la pestaña no está visible (ahorra batería en móvil)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearInterval(timer);
  else startSlideshow();
});

startSlideshow();

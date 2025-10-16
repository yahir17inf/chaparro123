/* ============ Menú accesible (abre/cierra) ============ */
const menuBtn = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  const toggle = () => {
    const opened = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
  };
  menuBtn.addEventListener('click', toggle);

  // cerrar al elegir un enlace
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a && menu.classList.contains('open')) {
      menu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // cerrar con ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    }
  });
}

/* ============ Carrusel suave de #dionisio-imagenes ============ */
const track = document.getElementById('dionisio-imagenes');
if (track) {
  const imgs = Array.from(track.querySelectorAll('img'));
  let idx = Math.max(0, imgs.findIndex(img => img.classList.contains('active')));
  if (idx === -1) idx = 0;
  let timer = null;
  let paused = false;

  // Crear dots
  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  imgs.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Ir a imagen ${i + 1}`);
    if (i === idx) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', () => goTo(i));
    dots.appendChild(b);
  });
  track.appendChild(dots);

  function goTo(i){
    imgs[idx].classList.remove('active');
    imgs[i].classList.add('active');
    dots.children[idx].removeAttribute('aria-current');
    dots.children[i].setAttribute('aria-current', 'true');
    idx = i;
  }

  function next(){ goTo((idx + 1) % imgs.length); }
  function prev(){ goTo((idx - 1 + imgs.length) % imgs.length); }

  // Auto-play (pausa al ocultar pestaña o hover)
  function start(){ if (!timer) timer = setInterval(next, 5000); }
  function stop(){ clearInterval(timer); timer = null; }

  start();

  // Pausa cuando no estás en la pestaña (ahorra batería)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else if (!paused) start();
  });

  // Pausa al pasar el mouse (solo desktop)
  track.addEventListener('mouseenter', () => { paused = true; stop(); });
  track.addEventListener('mouseleave', () => { paused = false; start(); });

  // Controles por teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Gestos táctiles (swipe)
  let x0 = null;
  track.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) (dx < 0 ? next() : prev());
    x0 = null;
  }, {passive:true});
}
 

 const track = document.getElementById('dionisio-imagenes');
if (track) {
  const imgs = Array.from(track.querySelectorAll('img'));
  let idx = Math.max(0, imgs.findIndex(i => i.classList.contains('active')));
  if (idx === -1) idx = 0;

  // Dots
  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  imgs.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Ir a imagen ${i+1}`);
    if (i === idx) b.setAttribute('aria-current','true');
    b.addEventListener('click', () => goTo(i));
    dots.appendChild(b);
  });
  track.appendChild(dots);

  function goTo(i){
    imgs[idx].classList.remove('active');
    imgs[i].classList.add('active');
    dots.children[idx].removeAttribute('aria-current');
    dots.children[i].setAttribute('aria-current','true');
    idx = i;
  }
  function next(){ goTo((idx + 1) % imgs.length); }
  function prev(){ goTo((idx - 1 + imgs.length) % imgs.length); }

  // autoplay + pausas
  let timer = setInterval(next, 5000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { clearInterval(timer); timer = null; }
    else if (!timer) { timer = setInterval(next, 5000); }
  });

  // teclado y swipe
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  let x0 = null;
  track.addEventListener('touchstart', e => x0 = e.touches[0].clientX, {passive:true});
  track.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) (dx < 0 ? next() : prev());
    x0 = null;
  }, {passive:true});
}


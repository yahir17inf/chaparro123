<script>
  // Lista de imágenes de fondo
  const imagenes = [
    "fondo1.jpg",
    "fondo2.jpg",
    "fondo3.jpg"
  ];

  let indice = 0;
  const hero = document.querySelector(".hero");

  function cambiarFondo() {
    hero.style.backgroundImage = `url('${imagenes[indice]}')`;
    indice = (indice + 1) % imagenes.length; // vuelve a 0 cuando llega al final
  }

  // Cambia cada 5 segundos
  setInterval(cambiarFondo, 5000);

  // Para que empiece de inmediato
  cambiarFondo();
</script>
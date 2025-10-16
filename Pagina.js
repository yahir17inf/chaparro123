// Seleccionamos todos los enlaces dentro del menú desplegable
const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".menu");
    const menuButton = document.querySelector(".menu-button"); // botón de menú
    if(menu.classList.contains("open")){
      menu.classList.remove("open");  // cerramos el menú
      menuButton.classList.remove("active"); // cambiamos estado del botón
    }
  });
});

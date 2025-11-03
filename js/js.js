let frases = [
    'hola', 'buenos', 'diaas', 'que', 'tal','muy', 'bien', 'po', 'barbaro',"que", "displicente", "stop inventing", "max verstappen"
];

const contenedor = document.getElementById('sub');
let arreglo = [];
function cambiarFrase(){
    arreglo = [];
    for(let i = 0; i<3; i++){
        const azar = frases[Math.floor(Math.random()*frases.length)];
        arreglo.push(azar);
    }
    contenedor.textContent = arreglo.join(' ');
}

cambiarFrase();

setInterval(cambiarFrase, 2000);
/*
const toggleBtn = document.getElementById("menu-toggle");
const menuMobile = document.getElementById("menu-mobile");

toggleBtn.addEventListener("click", () => {
  const visible = menuMobile.style.display === "block";
  menuMobile.style.display = visible ? "none" : "block";
});
*/
const toggleBtn = document.getElementById("menu-toggle");
const menuMobile = document.getElementById("menu-mobile");
const opcionesToggle = document.getElementById("opciones-toggle");
const submenu = document.getElementById("opciones-submenu");


// Mostrar/ocultar el menú hamburguesa
toggleBtn.addEventListener("click", () => {

  const visible = menuMobile.style.display === "block";
  menuMobile.style.display = visible ? "none" : "block";
});

// Mostrar/ocultar las opciones
opcionesToggle.addEventListener("click", () => {
  const visible = submenu.style.display === "block";
  submenu.style.display = visible ? "none" : "block";
});
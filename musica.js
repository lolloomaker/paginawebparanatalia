const audio = document.getElementById("musica");
const botonMusica = document.getElementById("boton-musica");

const INICIO = 68;
// Segundo del estribillo. Ajústalo a tu versión.

audio.volume = 0.5;
audio.currentTime = 68;

function actualizarBoton(sonando) {
  botonMusica.textContent = sonando ? "⏸" : "🎵";
  botonMusica.classList.toggle("sonando", sonando);
  // Cambia el icono y el latido según si suena o no
}

function guardarEstado() {
  localStorage.setItem("musicaTiempo", audio.currentTime);
  localStorage.setItem("musicaSonando", !audio.paused);
  // Guarda en qué segundo va y si estaba sonando
}

function reproducir() {
  audio.play()
    .then(() => actualizarBoton(true))
    .catch(() => {
      // Si el navegador la bloquea, esperamos al primer toque en la página
      document.addEventListener("click", reproducir, { once: true });
    });
}

// --- Al cargar la página: recuperar lo guardado ---
const tiempoGuardado = localStorage.getItem("musicaTiempo");
const estabaSonando = localStorage.getItem("musicaSonando") === "true";

if (tiempoGuardado !== null) {
  audio.currentTime = parseFloat(tiempoGuardado);
  // Continúa en el segundo donde se quedó
}

if (estabaSonando) {
  reproducir();
  // Si sonaba en la página anterior, sigue sonando
}

// --- Botón ---
botonMusica.addEventListener("click", (e) => {
  e.stopPropagation();
  // Evita que este mismo clic active el plan B de arriba

  if (audio.paused) {
    if (tiempoGuardado === null && audio.currentTime === 0) {
      audio.currentTime = INICIO;
      // Solo la primera vez de todas salta al estribillo
    }
    reproducir();
  } else {
    audio.pause();
    actualizarBoton(false);
    guardarEstado();
  }
});

// --- Guardar el progreso constantemente ---
setInterval(guardarEstado, 1000);
// Cada segundo apunta en qué punto va

window.addEventListener("pagehide", guardarEstado);
// Y justo antes de salir de la página, por si acaso
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const aviso = document.getElementById("aviso");

sobre.addEventListener("click", () => {
  sobre.classList.add("abierto");

  setTimeout(() => {
    sobre.classList.add("oculto");
    aviso.classList.add("oculto");
    carta.classList.add("visible");
  }, 800);
});
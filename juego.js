const simbolos = ["💗", "🌙", "⭐", "🎵", "🌹", "✈️", "📱", "🍮"];

const RECORD = 14;

const tablero = document.getElementById("tablero");
const textoIntentos = document.getElementById("intentos");
const textoRecord = document.getElementById("record");
const mensaje = document.getElementById("mensaje");
const botonReiniciar = document.getElementById("reiniciar");

let primera = null;
let bloqueo = false;
let intentos = 0;
let aciertos = 0;

textoRecord.textContent = RECORD;

function mezclar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function iniciar() {
  tablero.innerHTML = "";
  intentos = 0;
  aciertos = 0;
  primera = null;
  bloqueo = false;
  textoIntentos.textContent = 0;
  mensaje.textContent = "";
  mensaje.classList.remove("ganado", "perdido");

  const baraja = mezclar([...simbolos, ...simbolos]);

  baraja.forEach((simbolo) => {
    const carta = document.createElement("button");
    carta.className = "carta-juego";
    carta.dataset.simbolo = simbolo;
    carta.textContent = "?";
    carta.addEventListener("click", () => voltear(carta));
    tablero.appendChild(carta);
  });
}

function voltear(carta) {
  if (bloqueo) return;
  if (carta.classList.contains("volteada")) return;
  if (carta.classList.contains("acertada")) return;

  carta.classList.add("volteada");
  carta.textContent = carta.dataset.simbolo;

  if (primera === null) {
    primera = carta;
    return;
  }

  intentos++;
  textoIntentos.textContent = intentos;

  if (primera.dataset.simbolo === carta.dataset.simbolo) {
    primera.classList.add("acertada");
    carta.classList.add("acertada");
    aciertos++;
    primera = null;
    if (aciertos === simbolos.length) terminar();
  } else {
    bloqueo = true;
    const anterior = primera;
    primera = null;
    setTimeout(() => {
      anterior.classList.remove("volteada");
      carta.classList.remove("volteada");
      anterior.textContent = "?";
      carta.textContent = "?";
      bloqueo = false;
    }, 800);
  }
}

function terminar() {
  if (intentos < RECORD) {
    mensaje.textContent = "¡Lo has conseguido en " + intentos + " intentos! Me has ganado, como siempre 💗";
    mensaje.classList.add("ganado");
  } else {
    mensaje.textContent = "Has hecho " + intentos + " intentos y mi marca es " + RECORD + ". ¡Casi! Inténtalo otra vez 😏";
    mensaje.classList.add("perdido");
  }
}

botonReiniciar.addEventListener("click", iniciar);

iniciar();

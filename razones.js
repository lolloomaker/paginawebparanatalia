const razones = [
    "Porque me haces reír incluso en los días malos",
    "Porque eres la persona con la que quiero compartirlo todo",
    "Por tu asombroso gusto musical",
    "Por tus chistes malos (malos, muy malos)",
    "Por tu exageradaaaaaaaaa belleza",
    "Por tu risa pegadiza",
    "Porque sería tu bufón delante en una corte real",
    "Por lo que me haces sentir",
    "Por tu cabello (casi nulo)",
    "Por tu mal perder en todos los juegos :p",
    "Porque eres la mujer más inteligente del universo",
    "Porque te gusta defender a tu país aún teniendo pájaros voladores humanos (y ahora se vé que dinosaurios)",
    "Por tu ilusión cuando hablas de algo que te gusta y las disculpas que vienen después",
    "Por tu amor hacía los manhwas de romances en donde la segunda opción pierde",
    "Porque haces que los días empiecen con una banda sonora en mi cabeza",
    "Porque me haces sentir mejor que escuchar a mis Arctic Monkeys",
    "Por esos ojos que me absorben (aunque solo te ví uno :p",
    "Por tu preocupación para hacer todo bien, ser una torpe, y aún así lograr que te salga bien",
    "Por tu amor a la comida, y por compartirlo conmigo",
    "Por tu estilazo",
    "Because you make me nervous to speak",
    "Por esta y mil razones más,te amo."
]

let actual = 0;

const textoRazon = document.getElementById("razon");
const textoContador = document.getElementById("contador");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente")

function mostrar() {
    textoRazon.classList.remove("Visible");
    setTimeout(() => {
        textoRazon.textContent = razones[actual];
        textoContador.textContent = (actual + 1) + " de " + razones.length;
         textoRazon.classList.add("visible"); 
       }, 200);

    botonAnterior.disabled = actual === 0;
    botonSiguiente.disabled = actual === razones.length - 1;
}

botonSiguiente.addEventListener("click", () => {
  if (actual < razones.length - 1) {
    actual++;
    mostrar();
  }
});

botonAnterior.addEventListener("click", () => {
  if (actual > 0) {
    actual--;
    mostrar(); }
});

mostrar();
/*
  INSTRUCCIONES RÁPIDAS, porque sufrir no hace falta:

  1. Mete tus fotos dentro de: assets/fotos/
  2. Nómbralas así:
     foto-1.jpg
     foto-2.jpg
     foto-3.jpg
     foto-4.jpg
     etc.
  3. Abajo, en imageFiles, añade los nombres de tus fotos.
     Si tienes 10 fotos, deja 10 nombres.
*/

const imageFiles = [
  "foto-1.jpeg",
  "foto-2.jpeg",
  "foto-3.jpeg",
  "foto-4.jpeg",
  "foto-5.jpeg",
  "foto-6.jpeg",
  "foto-7.jpeg",
  "foto-8.jpeg",
  "foto-9.jpeg"
];

const phrases = [
  "No es solo una foto. Es otro motivo para volver a sonreír.",
  "Hay recuerdos que me arreglan el día sin pedir permiso.",
  "A veces estás lejos, pero nunca fuera de mi cabeza.",
  "Esta foto también sabe cuánto te echo de menos.",
  "Gracias por ser mi lugar favorito, incluso a distancia.",
  "Ojalá pudiéramos volver un segundo a este momento.",
  "Lo nuestro vive en detalles pequeños como este.",
  "Cuando te extraño, vuelvo aquí. Bastante cursi, bastante verdad."
];

const imageElement = document.getElementById("memoryImage");
const photoButton = document.getElementById("photoButton");
const memoryText = document.getElementById("memoryText");

let currentImageIndex = 0;
let currentPhraseIndex = 0;

function getRandomIndex(max, currentIndex) {
  if (max <= 1) return 0;

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * max);
  } while (randomIndex === currentIndex);

  return randomIndex;
}

function changeMemory() {
  const nextImageIndex = getRandomIndex(imageFiles.length, currentImageIndex);
  const nextPhraseIndex = getRandomIndex(phrases.length, currentPhraseIndex);

  currentImageIndex = nextImageIndex;
  currentPhraseIndex = nextPhraseIndex;

  photoButton.classList.add("is-changing");
  memoryText.classList.add("is-changing");

  setTimeout(() => {
    imageElement.src = `assets/fotos/${imageFiles[currentImageIndex]}`;
    memoryText.textContent = phrases[currentPhraseIndex];
  }, 230);

  setTimeout(() => {
    photoButton.classList.remove("is-changing");
    memoryText.classList.remove("is-changing");
  }, 430);
}

photoButton.addEventListener("click", changeMemory);

// También permite cambiar con la tecla Enter o espacio al estar sobre el botón.
photoButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    changeMemory();
  }
});

// Lógica del juego Detective de Resúmenes

// Lista de historias con resumen, título y opciones de respuesta.
const questions = [
  {
    resumen: 'Una niña viaja por el bosque para visitar a su abuela enferma, sin saber que un depredador acecha y ha tomado la identidad de su abuela.',
    titulo: 'Caperucita Roja',
    opciones: ['Caperucita Roja', 'Blancanieves', 'La Bella Durmiente', 'Hansel y Gretel']
  },
  {
    resumen: 'Dos jóvenes amantes de familias enemistadas trágicamente sellan su destino cuando sus intentos de escapar juntos culminan en un final fatal.',
    titulo: 'Romeo y Julieta',
    opciones: ['Romeo y Julieta', 'Hamlet', 'La Cenicienta', 'El Rey León']
  },
  {
    resumen: 'Un huérfano descubre que es un mago y asiste a una escuela de magia, donde debe enfrentarse a un villano oscuro que mató a sus padres.',
    titulo: 'Harry Potter',
    opciones: ['Harry Potter', 'El Señor de los Anillos', 'Narnia', 'La Historia Interminable']
  },
  {
    resumen: 'Un joven granjero se une a un caballero y a un piloto para rescatar a una princesa capturada y enfrentar a un imperio tiránico en el espacio.',
    titulo: 'Star Wars',
    opciones: ['Star Wars', 'Star Trek', 'Guardianes de la Galaxia', 'Matrix']
  },
  {
    resumen: 'Dos hermanos son abandonados en el bosque, encuentran una casa hecha de dulces donde una bruja intenta engordarlos para comérselos.',
    titulo: 'Hansel y Gretel',
    opciones: ['Hansel y Gretel', 'Jack y las Habichuelas Mágicas', 'Rapunzel', 'La Sirenita']
  }
];

let currentQuestion = 0;
let score = 0;
const totalQuestions = questions.length;

// Elementos del DOM
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('game');
const resultScreen = document.getElementById('resultScreen');
const summaryElem = document.getElementById('summary');
const optionsElem = document.getElementById('options');
const feedbackElem = document.getElementById('feedback');
const nextButton = document.getElementById('nextButton');
const resultMessage = document.getElementById('resultMessage');
const questionCounter = document.getElementById('questionCounter');

// Inicia el juego
document.getElementById('startButton').addEventListener('click', () => {
  startScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  currentQuestion = 0;
  score = 0;
  showQuestion();
});

// Carga la pregunta actual
function showQuestion() {
  // Actualiza contador de preguntas
  questionCounter.textContent = `Pregunta ${currentQuestion + 1} de ${totalQuestions}`;
  // Limpia feedback y opciones anteriores
  feedbackElem.textContent = '';
  nextButton.classList.add('hidden');
  optionsElem.innerHTML = '';
  // Obtiene la pregunta actual
  const q = questions[currentQuestion];
  summaryElem.textContent = q.resumen;
  // Genera botones de opciones
  q.opciones.forEach(op => {
    const btn = document.createElement('button');
    btn.textContent = op;
    btn.classList.add('option-button');
    btn.addEventListener('click', () => handleAnswer(btn, op, q.titulo));
    optionsElem.appendChild(btn);
  });
}

// Maneja la respuesta seleccionada
function handleAnswer(button, selectedOption, correctTitle) {
  // Deshabilita todos los botones para evitar múltiples selecciones
  const buttons = optionsElem.querySelectorAll('button');
  buttons.forEach(b => b.disabled = true);
  // Verifica si la respuesta es correcta
  if (selectedOption === correctTitle) {
    score++;
    button.classList.add('correct');
    feedbackElem.textContent = '¡Correcto!';
    feedbackElem.style.color = '#27ae60';
  } else {
    button.classList.add('incorrect');
    feedbackElem.textContent = `Incorrecto. Era "${correctTitle}".`;
    feedbackElem.style.color = '#c0392b';
    // Marca la opción correcta en verde para feedback visual
    buttons.forEach(btn => {
      if (btn.textContent === correctTitle) {
        btn.classList.add('correct');
      }
    });
  }
  // Muestra el botón siguiente
  nextButton.classList.remove('hidden');
}

// Avanza a la siguiente pregunta o muestra resultados
nextButton.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < totalQuestions) {
    showQuestion();
  } else {
    showResults();
  }
});

// Muestra los resultados finales
function showResults() {
  gameScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  resultMessage.textContent = `¡Juego terminado! Has acertado ${score} de ${totalQuestions} historias.`;
}

// Reinicia el juego desde los resultados
document.getElementById('restartButton').addEventListener('click', () => {
  resultScreen.classList.add('hidden');
  startScreen.classList.remove('hidden');
});
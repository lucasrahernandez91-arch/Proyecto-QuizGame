// elementos DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "¿A cuánto equivale el valor de PI?",
    answers: [
      { text: "3", correct: false },
      { text: "3.14", correct: true },
      { text: "2.14", correct: false },
      { text: "4.15", correct: false },
    ],
  },
  {
    question: "¿A cuanto equivale aproximadamente la velocidad de la luz?",
    answers: [
      { text: "400.000 m/s", correct: false },
      { text: "500.000 m/s", correct: true },
      { text: "150.000 km/h", correct: false },
      { text: "300.000 m/s", correct: true },
    ],
  },
  {
    question: "¿Cuantos continentes existen?",
    answers: [
      { text: "6", correct: false },
      { text: "4", correct: false },
      { text: "7 ", correct: false },
      { text: "5", correct: true },
    ],
  },
  {
    question: "¿Cuál es el lugar más frío de la tierra?",
    answers: [
      { text: "Siberia", correct: false },
      { text: "La Antártida", correct: true },
      { text: "Groenlandia", correct: false },
      { text: "Alaska", correct: false },
    ],
  },
  {
    question: "¿Quién escribió 'Don Quijote de la Mancha'?",
    answers: [
      { text: "Gabriel García Márquez", correct: false },
      { text: "Federico García Lorca", correct: false },
      { text: "Miguel de Cervantes", correct: true },
      { text: "Jorge Luis Borges", correct: false },
    ],
  },
  {
    question: "¿En qué año llegó el hombre a la Luna?",
    answers: [
      { text: "1965", correct: false },
      { text: "1969", correct: true },
      { text: "1972", correct: false },
      { text: "1959", correct: false },
    ],
  },
  {
    question: "¿Qué cantidad de huesos tiene el cuerpo humano adulto?",
    answers: [
      { text: "186", correct: false },
      { text: "210", correct: false },
      { text: "206", correct: true },
      { text: "300", correct: false },
    ],
  },
  {
    question: "¿Cuál es el río más largo del mundo?",
    answers: [
      { text: "Nilo", correct: false },
      { text: "Amazonas", correct: true },
      { text: "Misisipi", correct: false },
      { text: "Paraná", correct: false },
    ],
  },
  {
    question: "¿En qué provincia argentina se encuentra el Glaciar Perito Moreno?",
    answers: [
      { text: "Chubut", correct: false },
      { text: "Neuquén", correct: false },
      { text: "Santa Cruz", correct: true },
      { text: "Río Negro", correct: false },
    ],
  },
  {
    question: "¿Cuál es el país más grande del mundo?",
    answers: [
      { text: "China", correct: false },
      { text: "Canadá", correct: false },
      { text: "Rusia", correct: true },
      { text: "Estados Unidos", correct: false },
    ],
  },
  {
    question: "¿Qué elemento de la tabla periódica tiene el símbolo 'H'?",
    answers: [
      { text: "Helio", correct: false },
      { text: "Hierro", correct: false },
      { text: "Hidrógeno", correct: true },
      { text: "Hormigón", correct: false },
    ],
  }
];

// Quiz stats vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false; // funciona solo cuando le haces clic en la opcion correcta y esta bien

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//Event listeners

startButton.addEventListener("click", startQuiz); // metood starquiz
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    //reset vars
    currentQuestionIndex=0;
    score=0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("screen-active");
    quizScreen.classList.add("screen-active"); 

    showQuestion()
}

function showQuestion(){
    //reset state
    answersDisabled = false;

    answersContainer.innerHTML = "";
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) *100;
    progressBar.style.width = progressPercent + "%";
       
    questionText.textContent = currentQuestion.question;

    
currentQuestion.answers.forEach(answers => {
    const button = document.createElement("button");
    button.textContent = answers.text;
    button.classList.add("answer-btn");

    //Que es im dataset, es una propiedad propia del elemento boton, que te permite guardar cierta info en el mismo.
    button.dataset.correct = answers.correct

    button.addEventListener("click", selectAnswer)

    answersContainer.appendChild(button);

});
}
function selectAnswer(event){
    //Comprobacion de optimizacion.
    if(answersDisabled) return
    answersDisabled = true

    
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";


    Array.from(answersContainer.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        } else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        scoreSpan.textContent = score
    }
    setTimeout(()=> {
        currentQuestionIndex++;
        // Verificar si hay mas preguntas o si el juego termino
       if(currentQuestionIndex < quizQuestions.length){
          showQuestion()
       } else{
        showResults()
       }
    }, 1000)
}
    
    function showResults(){
        quizScreen.classList.add("screen-active")
        resultScreen.classList.add("screen-active")

        finalScoreSpan.textContent = score;

        const percentage = (score/quizQuestions.length)*100

        if(percentage === 100){
            resultMessage.textContent = "¡Perfecto!, ¡Sos un genio/a!";
        }else if(percentage >= 80){
            resultMessage.textContent = "¡Buen trabajo!, ¡Sabes lo que haces!";
        }else if (percentage >= 60){
            resultMessage.textContent = "¡Gran esfuerzo!, ¡Segui estudiando!"
        }else if(percentage >= 40){
            resultMessage.textContent = "¡Nada mal, pero podes mejorar!, probá nuevamente!"  
        }else{
            resultMessage.textContent = "¡Segui participando!, ¡estudia para mejorar!"
        }
    }    

function restartQuiz(){
    resultScreen.classList.remove("screen-active");

    startQuiz();
};

//const { children } = require("react");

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
    question: "¿Cual es la capital de Francia?",
    answers: [
      { text: "Londres", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "¿Cual planeta es conocido como el planeta rojo?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Marte", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturno", correct: false },
    ],
  },
  {
    question: "¿ cual es el oceano más largo del planeta?",
    answers: [
      { text: "Ocenano Atlantico", correct: false },
      { text: "Oceano Indico", correct: false },
      { text: "Oceano Artico ", correct: false },
      { text: "Oceano Pacifico", correct: true },
    ],
  },
  {
    question: "¿Cual de estos No es un lenguaje de programación?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "Cuál es el simbolo quimico para el oro?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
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
    //progressBar.StylePropertyMap.width = progressPercent + "%";
    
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

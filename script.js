const flashcards = [
{
question: "What is HTML?",
answer: "HyperText Markup Language"
},
{
question: "What is CSS?",
answer: "Cascading Style Sheets"
},
{
question: "What is JavaScript?",
answer: "A programming language used for web development"
},
{
question: "What is Python?",
answer: "A high-level programming language"
}
];

let current = 0;

function loadCard(){
document.getElementById("question").innerText =
flashcards[current].question;

document.getElementById("answer").innerText =
flashcards[current].answer;

document.getElementById("answer").style.display = "none";
}

function showAnswer(){
document.getElementById("answer").style.display = "block";
}

function nextCard(){
current++;

if(current >= flashcards.length){
current = 0;
}

loadCard();
}

function prevCard(){
current--;

if(current < 0){
current = flashcards.length - 1;
}

loadCard();
}

loadCard();
const questions = [
  {
    category: "Science",
    question: "What is the largest planet in our solar system?",
    choices: ["Earth", "Jupiter", "Mars"],
    answer: "Jupiter"
  },
  {
    category: "Geography",
    question: "What is the capital of France?",
    choices: ["London", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    category: "Math",
    question: "What is 5 + 7?",
    choices: ["10", "12", "14"],
    answer: "12"
  },
  {
    category: "History",
    question: "Who was the first president of the United States?",
    choices: ["George Washington", "Abraham Lincoln", "Thomas Jefferson"],
    answer: "George Washington"
  },
  {
    category: "Programming",
    question: "Which language is used to make web pages interactive?",
    choices: ["HTML", "JavaScript", "CSS"],
    answer: "JavaScript"
  }
];

function getRandomQuestion(questions) {
  let index = Math.floor(Math.random() * questions.length);
  return questions[index];

}

function getRandomComputerChoice(choices) {
  let index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

let random = getRandomQuestion(questions);
let computerChoice= getRandomComputerChoice(random.choices);

function getResults(question,computerChoice){
  if(computerChoice === question.answer) {
    return `The computer's choice is correct!`
  }
  return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}
console.log(getResults(random,computerChoice));
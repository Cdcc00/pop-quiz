let score = 0;
const validAnswers = ["A", "a", "B", "b", "C", "c"];

const answerA =
  prompt(`Here are 3 short, fun trivia questions — nothing to do with coding:

1. Which of these animals can sleep while standing up?
A) Dolphin
B) Horse
C) Octopus`);

if (!validAnswers.includes(answerA)) {
  alert(`Invalid answer`);
} else if (answerA === "B" || answerA === "b") {
  alert(`Correct`);
  score++;
} else {
  alert(`Incorrect`);
}

const answerB = prompt(`2. What's the only food that never spoils?
A) Honey
B) White rice
C) Dried pasta`);

if (!validAnswers.includes(answerB)) {
  alert(`Invalid answer`);
} else if (answerB === "A" || answerB === "a") {
  alert(`Correct`);
  score++;
} else {
  alert(`Incorrect`);
}

const answerC =
  prompt(`3. Which planet has the shortest day in our solar system?
A) Mercury
B) Jupiter
C) Mars`);

if (!validAnswers.includes(answerC)) {
  alert(`Invalid answer`);
} else if (answerC === "B" || answerC === "b") {
  alert(`Correct`);
  score++;
} else {
  alert(`Incorrect`);
}

if (score === 0) {
  alert(`You answered 0 questions correctly`);
} else if (score === 3) {
  alert(`You answered all questions correctly`);
} else {
  alert(`You answered some questions correctly`);
}


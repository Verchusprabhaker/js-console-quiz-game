# JavaScript Console Quiz Game

**Name:** Verchus Prabhaker
**Roll No:** 2601730064
**Course:** B.Tech CSE (AI & ML) – Section D
**Assignment:** 4th Assignment – JavaScript Quiz Game

## About the Project

A simple quiz game written in JavaScript that runs entirely in the browser console. It asks the user questions one by one using `prompt()`, gives instant feedback using `alert()`, keeps track of the score, and shows the final score at the end. No HTML or DOM manipulation is used.

## Features

- Questions and answers stored in an array called `quizQuestions` (each item is an object with `question` and `answer`)
- All logic is inside a function called `runQuiz()`
- A `for` loop goes through every question
- User input is cleaned with `trim()` and `toLowerCase()` so that capital letters and extra spaces do not matter
- Immediate feedback after each answer (correct message, or the correct answer if wrong)
- Score tracking with a `score` variable
- Final score displayed at the end (for example, 5 out of 6)
- 6 questions in total

## Concepts Used

- Arrays and objects
- `for` loops
- `if-else` conditionals
- Functions
- `prompt()` and `alert()`
- String methods: `toLowerCase()` and `trim()`

## How to Run

1. Open any browser (Chrome, Edge, Firefox, etc.).
2. Right-click on the page and choose **Inspect**, then open the **Console** tab (or press `F12` / `Cmd + Option + J` on Mac).
3. Copy the full code from `quiz.js`.
4. Paste it into the console and press **Enter**.
5. Answer each question in the prompt box and check the feedback and final score.

Note: If the console blocks pasting, type `allow pasting` and press Enter first.

## Sample Output

```
Question 1 of 6: What is the capital of India?
> New Delhi   ->  Correct! Well done.

Question 2 of 6: Which planet is known as the Red Planet?
> venus       ->  Wrong! The correct answer is: mars

...

Quiz finished!
Your final score is 5 out of 6.
```

## Files in this Repository

- `quiz.js` – the quiz game code
- `README.md` – project description

## Possible Improvements

- Add more questions
- Add multiple-choice options
- Add a timer for each question
- Show hints for wrong answers
- Save high scores using local storage
- Add a restart option


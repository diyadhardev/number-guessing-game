const prompt = require("prompt-sync")({ sigint: true });

const chances = new Map();
chances.set(1, 10);
chances.set(2, 6);
chances.set(3, 3);

let highscore = 0;

function generateNumber() {
  return Math.floor(Math.random() * 100);
}

function startGame() {
  console.log("Welcome to the Number Guessing Game!");
  console.log("I'm thinking of a number between 1 and 100.");
  let level;
  do {
    console.log("\nSelect the difficulty level, answer either 1, 2 or 3 :");
    console.log("1 - Easy");
    console.log("2 - Medium");
    console.log("3 - Hard");
    level = Number(prompt("Your choice: "));
    if (![1, 2, 3].includes(level)) {
      console.log("Wrong input given");
    }
  } while (![1, 2, 3].includes(level));
  let levelType = "";
  switch (level) {
    case 1:
      levelType = "Easy";
      break;
    case 2:
      levelType = "Medium";
      break;
    case 3:
      levelType = "Hard";
  }
  console.log(
    `Great! You have selected the ${levelType} difficulty level.\nLet's start the game!\n`,
  );
  let correctNumber = generateNumber();
  playGame(correctNumber, chances.get(level));
}

function playGame(correctNumber, chances) {
  const startTime = new Date();
  let guessedNumber,
    found = false;
  for (let i = 1; i <= chances; i++) {
    guessedNumber = prompt("Guess number:");
    if (guessedNumber == correctNumber) {
      found = true;
      highscore = i > highscore ? highscore : i;
      console.log(
        `Congratulations! You guessed the correct number in ${i} attempts`,
      );
      console.log(`Your highscore is ${highscore}`);
      break;
    } else if (i != chances) {
      console.log(
        `Incorrect! The number is ${guessedNumber > correctNumber ? "less than" : "greater than"} ${guessedNumber}`,
      );
    }
  }
  if (!found) {
    console.log("Alas!!, you lost it....");
  }

  const endTime = new Date();
  const totalTime = endTime - startTime;

  console.log(
    "Total time spent guessing the number in this round is ",
    totalTime.toString(),
  );
  let playNextRound = prompt(
    "Would you like to play another round ? Given answer in Y or N: ",
  );
  if (playNextRound == "Y") {
    startGame();
  } else {
    console.log("Well played!!");
  }
}

startGame();

function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3) + 1;

  if (choice === 1) {
    return 'rock';
  } else if (choice === 2) {
    return 'paper';
  }
  return 'scissors';
}

function getHumanChoice() {
  return prompt(
    'Whats your choice?\nRock, Paper or Scissors',
    ' ',
  ).toLowerCase();
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice == computerChoice) {
    console.log(`It's a tie!`);
  } else if (humanChoice == 'rock' && computerChoice == 'paper') {
    console.log('You lose! Paper beats rock');
    return -1;
  } else if (humanChoice == 'rock' && computerChoice == 'scissors') {
    console.log('You win! Rock beats paper');
    return 1;
  } else if (humanChoice == 'paper' && computerChoice == 'rock') {
    console.log('You win! Paper beats rock');
    return 1;
  } else if (humanChoice == 'paper' && computerChoice == 'scissors') {
    console.log('You lose! Scissors beats paper');
    return -1;
  } else if (humanChoice == 'scissors' && computerChoice == 'paper') {
    console.log('You win! Scissors beats rock');
    return 1;
  } else if (humanChoice == 'scissors' && computerChoice == 'rock') {
    console.log('You lose! Rock beats scissors');
    return -1;
  }
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    const checkWinner = playRound(humanSelection, computerSelection);
    if (checkWinner === 1) {
      humanScore++;
    } else if (checkWinner === -1) {
      computerScore++;
    }
  }

  if (humanScore > computerScore) {
    console.log(
      `You Win! You got ${humanScore} points and the computer got ${computerScore} points`,
    );
  } else if (humanScore < computerScore) {
    console.log(
      `You Lose! The computer got ${computerScoreScore} points and you got ${humanScore} points`,
    );
  } else {
    console.log(`It's a Tie. You and the computer got ${humanScore}`);
  }
}

playGame();

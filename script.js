const buttons = document.querySelector('.buttons-choice');
const gameResults = document.querySelector('.game-results');
let humanScore = 0;
let computerScore = 0;
let rounds = 1;

const roundsText = document.createElement('p');
const runningScore = document.createElement('p');
const resultText = document.createElement('p');
function updateRunningScore() {
	roundsText.textContent = 'Rounds: ' + rounds;
	runningScore.textContent =
		'You: ' + humanScore + ' - ' + 'Computer: ' + computerScore;
}

updateRunningScore();
gameResults.append(roundsText, runningScore, resultText);

buttons.addEventListener('click', (event) => {
	let target = event.target;

	switch (target.className) {
		case 'button-rock':
			if (checkOverFiveRounds()) return;
			playRound('rock', getComputerChoice());
			break;

		case 'button-paper':
			if (checkOverFiveRounds()) return;
			playRound('paper', getComputerChoice());
			break;

		case 'button-scissors':
			if (checkOverFiveRounds()) return;
			playRound('scissors', getComputerChoice());
			break;

		case 'button-reset':
			resetGame();
			break;
	}
});

function getComputerChoice() {
	let choice = Math.floor(Math.random() * 3) + 1;

	if (choice === 1) {
		return 'rock';
	} else if (choice === 2) {
		return 'paper';
	}
	return 'scissors';
}

function checkOverFiveRounds() {
	return rounds > 5;
}

function getGameResultsChildren() {
	return gameResults.childNodes.length;
}

const winMap = {
	rock: 'scissors',
	paper: 'rock',
	scissors: 'paper',
};
const textMap = {
	'rock-scissors': 'Rock beats Scissors',
	'scissors-paper': 'Scissors beats Paper',
	'paper-rock': 'Paper beats Rock',
};

function updateResultMessage(message) {
	resultText.textContent = message;
}

function playRound(human, computer) {
	let result, message;

	if (human === computer) {
		result = 'tie';
		message = "It's a tie!";
	} else if (winMap[human] === computer) {
		result = 'human';
		message = `You win! ${textMap[`${human}-${computer}`]}`;
	} else {
		result = 'computer';
		message = `You lose! ${textMap[`${computer}-${human}`]}`;
	}

	if (result === 'human') humanScore++;
	if (result === 'computer') computerScore++;
	rounds++;
	updateRunningScore();
	updateResultMessage(message);
	if (checkOverFiveRounds()) gameOver();
}

function gameOver() {
	roundsText.textContent = 'Rounds: ' + 5;
	const resetButton = document.createElement('button');
	resetButton.textContent = 'Reset';
	resetButton.classList.add('button-reset');
	buttons.appendChild(resetButton);
	if (humanScore > computerScore) {
		const finalResult = document.createElement('p');
		gameResults.appendChild(finalResult);
	} else if (humanScore < computerScore) {
		const finalResult = document.createElement('p');
		finalResult.textContent = `You Lose! The computer got ${computerScore} points and you got ${humanScore} points`;
		gameResults.appendChild(finalResult);
	} else {
		const finalResult = document.createElement('p');
		finalResult.textContent = `It's a Tie. You and the computer got ${humanScore}`;
		gameResults.appendChild(finalResult);
	}
}

function resetGame() {
	humanScore = 0;
	computerScore = 0;
	rounds = 1;
	const buttonReset = buttons.lastChild;
	buttons.removeChild(buttonReset);

	// Clear all children from gameResults and re-add the initial display elements
	while (gameResults.firstChild) {
		gameResults.removeChild(gameResults.firstChild);
	}

	updateRunningScore();
	gameResults.append(roundsText, runningScore, resultText);
}

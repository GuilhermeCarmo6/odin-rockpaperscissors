const buttons = document.querySelector('.buttons-choice');
const gameResults = document.querySelector('.game-results');
let humanScore = 0;
let computerScore = 0;
let rounds = 1;
const runningScore = document.createElement('p');
function updateRunningScore() {
	runningScore.textContent =
		'You: ' + humanScore + ' - ' + 'Computer: ' + computerScore;
}

updateRunningScore();
gameResults.appendChild(runningScore);

buttons.addEventListener('click', (event) => {
	let target = event.target;

	if (checkOverFiveRounds()) return;
	switch (target.className) {
		case 'button-rock':
			playRound('rock', getComputerChoice());
			break;

		case 'button-paper':
			playRound('paper', getComputerChoice());
			break;

		case 'button-scissors':
			playRound('scissors', getComputerChoice());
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

function getHumanChoice() {
	return prompt(
		'Whats your choice?\nRock, Paper or Scissors',
		' ',
	).toLowerCase();
}

function checkOverFiveRounds() {
	return rounds > 5;
}

function getGameResultsChildren() {
	return gameResults.childNodes.length;
}

function playRound(humanChoice, computerChoice) {
	if (humanChoice == computerChoice) {
		const text = document.createElement('p');
		text.textContent = `It's a tie!`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'rock' && computerChoice == 'paper') {
		const text = document.createElement('p');
		text.textContent = `You lose! Paper beats rock`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		computerScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'rock' && computerChoice == 'scissors') {
		const text = document.createElement('p');
		text.textContent = `You win! Rock beats paper`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		humanScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'paper' && computerChoice == 'rock') {
		const text = document.createElement('p');
		text.textContent = `You win! Paper beats rock`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		humanScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'paper' && computerChoice == 'scissors') {
		const text = document.createElement('p');
		text.textContent = `You lose! Scissors beats paper`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		computerScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'scissors' && computerChoice == 'paper') {
		const text = document.createElement('p');
		text.textContent = `You win! Scissors beats rock`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		humanScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	} else if (humanChoice == 'scissors' && computerChoice == 'rock') {
		const text = document.createElement('p');
		text.textContent = `You lose! Rock beats scissors`;

		if (getGameResultsChildren() > 1) {
			const lastChild = gameResults.lastChild;
			gameResults.removeChild(lastChild);
		}

		gameResults.appendChild(text);
		computerScore++;
		updateRunningScore();
		rounds++;
		if (checkOverFiveRounds()) gameOver();
	}
}

function gameOver() {
	if (humanScore > computerScore) {
		const finalResult = document.createElement('p');
		finalResult.textContent = `You Win! You got ${humanScore} points and the computer got ${computerScore} points`;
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

function playGame() {
	let humanScore = 0;
	let computerScore = 0;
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

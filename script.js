const buttons = document.querySelector('.buttons-choice');

buttons.addEventListener('click', (event) => {
	let target = event.target;

	switch (target.className) {
		case 'button-rock':
			console.log('rock');
			break;

		case 'button-paper':
			console.log('paper');
			break;

		case 'button-scissors':
			console.log('scissors');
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

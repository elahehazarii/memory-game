// Game elements
const gameBoard = document.getElementById('game');
const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('results');
const allCards = document.querySelectorAll('.card');

// Game state
let selectedCards = [];
let matchedPairs = 0;
let gameActive = true;
let gameTime = 0;
let gameTimer;

// Start the game
function beginGame() {
    // Reset game state
    selectedCards = [];
    matchedPairs = 0;
    gameActive = true;
    gameTime = 0;
    
    // Reset all cards
    allCards.forEach(card => {
        card.classList.remove('revealed', 'found', 'disabled');
    });
    
    // Shuffle cards
    const cardsArray = Array.from(allCards);
    for (let i = cardsArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardsArray[i], cardsArray[j]] = [cardsArray[j], cardsArray[i]];
    }
    
    // Re-append shuffled cards
    cardsArray.forEach(card => gameBoard.appendChild(card));
    
    // Start timer
    startGameTimer();
}

// Timer functions
function startGameTimer() {
    if (gameTimer) clearInterval(gameTimer);
    gameTimer = setInterval(() => {
        gameTime++;
        const minutes = Math.floor(gameTime / 60);
        const seconds = gameTime % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

function stopGameTimer() {
    clearInterval(gameTimer);
}

// Card matching logic
function checkCardMatch(card1, card2) {
    const img1 = card1.querySelector('img').src;
    const img2 = card2.querySelector('img').src;
    
    // Remove '2' from filename for comparison
    const name1 = img1.split('/').pop().replace('2.png', '.png');
    const name2 = img2.split('/').pop().replace('2.png', '.png');
    
    return name1 === name2;
}

// Handle card clicks
allCards.forEach(card => {
    card.addEventListener('click', () => {
        if (!gameActive || card.classList.contains('found') || 
            card.classList.contains('disabled') || selectedCards.includes(card)) {
            return;
        }

        // Reveal the card
        card.classList.add('revealed');
        selectedCards.push(card);

        // If two cards are selected
        if (selectedCards.length === 2) {
            const [firstCard, secondCard] = selectedCards;
            
            if (checkCardMatch(firstCard, secondCard)) {
                // Match found
                firstCard.classList.remove('revealed');
                secondCard.classList.remove('revealed');
                firstCard.classList.add('found', 'disabled');
                secondCard.classList.add('found', 'disabled');
                
                matchedPairs += 2;
                
                if (matchedPairs === allCards.length) {
                    gameActive = false;
                    stopGameTimer();
                    document.body.classList.add('win');
                    messageDisplay.textContent = "🎉 Congratulations! You've completed the game!";
                }
            } else {
                // No match
                gameActive = false;
                setTimeout(() => {
                    firstCard.classList.remove('revealed');
                    secondCard.classList.remove('revealed');
                    gameActive = true;
                }, 1000);
            }
            
            selectedCards = [];
        }
    });
});

// Start the game when the page loads
window.addEventListener('load', beginGame);

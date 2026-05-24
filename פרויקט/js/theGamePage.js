
let glowingCard = null;
let glowingOpenedCard = null;
let glowingTrash = null;
let currentOpenedCard = null;
let deck = [];
let discardPile = [];
let isPlayerTurn = false;
let hasDrawnCard = false;
let hasDrawnCardThisTurn = false; // 
let hasDiscardedCardThisTurn = false;
let peekCardActive = false;
let peekCardUsed = false;
let extraTurns = 0;


const playerHandElement = document.getElementById('player-hand');
const openedCardElement = document.getElementById('opened-card');
const discardElement = document.getElementById('discard');
const deckElement = document.getElementById('deck');
const computerHandElement = document.getElementById('computer-hand');
const discardPileDisplay = document.getElementById('discard-pile-display');

function glowCard(cardElement) {
    if (!hasDrawnCardThisTurn || hasDiscardedCardThisTurn) return;
    if (glowingCard === cardElement) {
        cardElement.classList.remove('glowing');
        glowingCard = null;
    } else {
        if (glowingCard) {
            glowingCard.classList.remove('glowing');
        }
        glowingCard = cardElement;
        cardElement.classList.add('glowing');
    }
    if (currentOpenedCard === 'peek' && glowingOpenedCard && !peekCardUsed) {

        cardElement.style.backgroundImage = `url('../images/${cardElement.dataset.card}.png')`;
        setTimeout(() => {
            cardElement.style.backgroundImage = `url('../images/backOfImage.png')`;

            glowingCard.classList.remove('glowing');
            glowingCard = null;
            glowingOpenedCard.classList.remove('glowing');
            glowingOpenedCard = null;
        }, 2000);
        peekCardUsed = true;
    } else if (glowingOpenedCard && glowingCard) {
        handleCardSwap();
    }
}

function glowOpenedCardFunc() {
    if (currentOpenedCard === null) return;
    if (!hasDrawnCardThisTurn || hasDiscardedCardThisTurn) return;
    if (glowingOpenedCard) {
        openedCardElement.classList.remove('glowing');
        glowingOpenedCard = null;
    } else {
        openedCardElement.classList.add('glowing');
        glowingOpenedCard = openedCardElement;
    }
    if (glowingOpenedCard && glowingTrash) {
        discardPile.push(currentOpenedCard);
        updateDiscardDisplay();
        openedCardElement.style.backgroundImage = '';
        currentOpenedCard = null;
        hasDiscardedCardThisTurn = true;
        discardElement.classList.remove('glowing');
        glowingTrash = null;
        openedCardElement.classList.remove('glowing');
        glowingOpenedCard = null;
        if (extraTurns > 0) {
            extraTurns--;
            playerTurn();
        } else {
            computerTurn();
        }
    }
}

function handleCardSwap() {
    const playerCard = glowingCard;
    const playerCardData = playerCard.dataset.card;
    const newCard = createCardElement(currentOpenedCard, true);
    playerHandElement.replaceChild(newCard, playerCard);
    discardPile.push(playerCardData);
    updateDiscardDisplay();
    hasDiscardedCardThisTurn = true;
    currentOpenedCard = null;
    openedCardElement.style.backgroundImage = '';
    if (glowingCard) {
        glowingCard.classList.remove('glowing');
        glowingCard = null;
    }
    if (glowingOpenedCard) {
        glowingOpenedCard.classList.remove('glowing');
        glowingOpenedCard = null;
    }
    if (extraTurns > 0) {
        extraTurns--;
        playerTurn();
    } else {
        computerTurn();
    }
}

function handlePeekCard(cardElement) {
    const playerCard = glowingCard;
    const playerCardData = playerCard.dataset.card;
    if (playerCard === cardElement) {

        playerCard.style.backgroundImage = `url('../images/${playerCardData}.png')`;
        setTimeout(() => {
            playerCard.style.backgroundImage = `url('../images/backOfImage.png')`;

            peekCardActive = false;
            glowingCard.classList.remove('glowing');
            glowingCard = null;
        }, 2000);
    }
}

function glowTrashFunc() {
    if (!hasDrawnCardThisTurn || hasDiscardedCardThisTurn) return;
    if (glowingTrash) {
        discardElement.classList.remove('glowing');
        glowingTrash = null;
    } else {
        discardElement.classList.add('glowing');
        glowingTrash = discardElement;
    }
    if (glowingTrash && glowingOpenedCard) {
        discardPile.push(currentOpenedCard);
        updateDiscardDisplay();
        openedCardElement.style.backgroundImage = '';
        currentOpenedCard = null;
        hasDiscardedCardThisTurn = true;
        discardElement.classList.remove('glowing');
        glowingTrash = null;
        openedCardElement.classList.remove('glowing');
        glowingOpenedCard = null;
        if (extraTurns > 0) {
            extraTurns--;
            playerTurn();
        } else {
            computerTurn();
        }
    }
}

playerHandElement.addEventListener('click', (event) => {
    if (!hasDrawnCardThisTurn || hasDiscardedCardThisTurn) return;
    if (event.target.classList.contains('card')) {
        glowCard(event.target);
    }
});

openedCardElement.addEventListener('click', () => {
    glowOpenedCardFunc();
});

discardElement.addEventListener('click', () => {
    glowTrashFunc();
});

deckElement.addEventListener('click', () => {
    if (!isPlayerTurn || hasDrawnCard) return;
    const card = drawCard();
    if (!card) return;
    if (card === 'peek') {
        peekCardActive = true;
    } else if (card === 'pull2') {
        extraTurns += 2;
    }
    currentOpenedCard = card;
    openedCardElement.style.backgroundImage = `url('../images/${card}.png')`;
    openedCardElement.style.display = 'block';
    hasDrawnCard = true;
    hasDrawnCardThisTurn = true;
    if (glowingCard) {
        glowingCard.classList.remove('glowing');
        glowingCard = null;
    }
    if (glowingOpenedCard) {
        glowOpenedCardFunc();
    }
});

function createDeck() {
    const cards = [];
    for (let i = 0; i <= 9; i++) {
        for (let j = 0; j < 5; j++) {
            cards.push(`num${i}`);
        }
    }
    for (let i = 0; i < 3; i++) {
        cards.push('pull2');
        cards.push('peek');
    }
    return shuffle(cards);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createCardElement(cardName, faceDown = false) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.card = cardName;
    card.style.backgroundImage = `url('../images/${faceDown ? 'backOfImage' : cardName}.png')`;
    return card;
}

function drawCard() {
    if (deck.length === 0) {
        if (discardPile.length === 0) {
            alert("המשחק נגמר! אין קלפים זמינים יותר.");
            return null;
        }
        deck = shuffle(discardPile);
        discardPile = [];
    }
    return deck.pop();
}

function dealInitialCards() {
    for (let i = 0; i < 4; i++) {
        const computerCard = createCardElement(drawCard(), true);
        computerHandElement.appendChild(computerCard);
        const playerCard = createCardElement(drawCard(), true);
        playerHandElement.appendChild(playerCard);
    }
    currentOpenedCard = drawCard();
    openedCardElement.style.backgroundImage = `url('../images/${currentOpenedCard}.png')`;
    openedCardElement.style.display = 'block';
}

function playerTurn() {
    isPlayerTurn = true;
    hasDrawnCard = false;
    hasDrawnCardThisTurn = false;
    hasDiscardedCardThisTurn = false;
    peekCardActive = false;
    peekCardUsed = false;
    deckElement.style.pointerEvents = 'auto';
}

let knownCards = {};
let hasSwappedFirstCard = false;

function computerTurn() {
    isPlayerTurn = false;
    deckElement.style.pointerEvents = 'none';

    const card = drawCard();
    if (card) {
        currentOpenedCard = card;
        openedCardElement.style.backgroundImage = `url('../images/backOfImage.png')`;
        openedCardElement.style.display = 'block';
    }

    setTimeout(() => {
        const computerCard = computerHandElement.children[Math.floor(Math.random() * 4)];
        const currentCardValue = parseInt(currentOpenedCard.replace('num', ''));

        if (!hasSwappedFirstCard) {
            if (currentCardValue <= 4) {
                const computerCardValue = Math.floor(Math.random() * 10);

                if (computerCardValue >= currentCardValue) {
                    const newCard = createCardElement(currentOpenedCard, true);
                    computerHandElement.replaceChild(newCard, computerCard);
                    discardPile.push(computerCard.dataset.card);
                    updateDiscardDisplay();
                    knownCards[currentOpenedCard] = currentCardValue;
                    hasSwappedFirstCard = true;
                } else {
                    discardPile.push(currentOpenedCard);
                    updateDiscardDisplay();
                }
            } else {
                discardPile.push(currentOpenedCard);
                updateDiscardDisplay();
            }
        } else {
            let shouldSwap = false;

            for (let card in knownCards) {
                const knownValue = knownCards[card];

                if (currentCardValue < knownValue) {
                    shouldSwap = true;
                    break;
                }
            }

            if (shouldSwap) {
                const newCard = createCardElement(currentOpenedCard, true);
                computerHandElement.replaceChild(newCard, computerCard);
                discardPile.push(computerCard.dataset.card);
                updateDiscardDisplay();
                knownCards[currentOpenedCard] = currentCardValue;
            } else {
                discardPile.push(currentOpenedCard);
                updateDiscardDisplay();
            }
        }

        if (currentOpenedCard === 'pull2') {
            extraTurns += 2;
        }

        currentOpenedCard = null;
        openedCardElement.style.backgroundImage = '';
        if (extraTurns > 0) {
            extraTurns--;
            computerTurn();
        } else {
            playerTurn();
        }
    }, 1000);
}

function updateDiscardDisplay() {
    discardPileDisplay.innerHTML = '';
    if (discardPile.length > 0) {
        const lastCard = discardPile[discardPile.length - 1];
        const cardElement = createCardElement(lastCard);
        discardPileDisplay.appendChild(cardElement);
    }
}

function initializeGame() {
    deck = createDeck();
    dealInitialCards();
    currentOpenedCard = null;
    openedCardElement.style.display = 'none';
    playerTurn();
}

initializeGame();
function endGame(winner) {
    alert(`המשחק נגמר! ${winner} ניצח!`);


    flipCards(playerHandElement);
    flipCards(computerHandElement);


}

function flipCards(handElement) {
    const cards = handElement.children;
    for (let card of cards) {
        const cardName = card.dataset.card;
        card.style.backgroundImage = `url('../images/${cardName}.png')`;
    }
}

function checkGameEnd() {
    if (deck.length === 0) {
        if (discardPile.length === 0) {
            endGame("לאף שחקן לא נשארו קלפים");
        } else {

            const playerTotal = calculateHandValue(playerHandElement);
            const computerTotal = calculateHandValue(computerHandElement);
            if (playerTotal < computerTotal) {
                endGame("השחקן");
            } else if (computerTotal < playerTotal) {
                endGame("המחשב");
            } else {
                endGame("שוויון");
            }
        }
    }
}

function calculateHandValue(handElement) {
    let totalValue = 0;
    const cards = handElement.children;
    for (let card of cards) {
        const cardValue = parseInt(card.dataset.card.replace('num', ''));
        totalValue += cardValue;
    }
    return totalValue;
}

function drawCard() {
    if (deck.length === 0) {

        checkGameEnd();
        if (discardPile.length === 0) {
            alert("המשחק נגמר! אין קלפים זמינים יותר.");
            return null;
        }
        deck = shuffle(discardPile);
        discardPile = [];
    }
    return deck.pop();
}

function gameOver() {

    const drawPile = document.getElementById('drawPile');
    drawPile.innerHTML = "";

    const gameOverMessage = document.getElementById('gameOverMessage');
    gameOverMessage.style.display = 'none';

    let playerSum = calculateSum(playerCards);
    let computerSum = calculateSum(computerCards);

    if (playerSum < computerSum) {
        showVictoryAnimation();
    } else if (playerSum > computerSum) {
        showTryAgainAnimation();
    }
}


function calculateSum(cards) {
    let sum = 0;
    cards.forEach(card => {

        if (card === 'peek' || card === 'pull2') {
            sum += 10;
        } else {
            sum += getDigitSum(card);
        }
    });
    return sum;
}

function getDigitSum(card) {

    let sum = 0;
    card.split('').forEach(digit => {
        sum += parseInt(digit);
    });
    return sum;
}

function showVictoryAnimation() {
    const victoryMessage = document.createElement('div');
    victoryMessage.innerHTML = 'ניצחת!';
    victoryMessage.classList.add('victory-animation');
    document.body.appendChild(victoryMessage);
}

function showTryAgainAnimation() {
    const tryAgainMessage = document.createElement('div');
    tryAgainMessage.innerHTML = 'לא נורא, נסה שוב';
    tryAgainMessage.classList.add('try-again-animation');
    document.body.appendChild(tryAgainMessage);
}

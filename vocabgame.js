// Vocabulary data organized by categories
const vocabularyData = {
    Kids: [
        { word: 'cat', hint: 'A furry pet that meows', image: '🐱' },
        { word: 'dog', hint: 'A furry pet that barks', image: '🐶' },
        { word: 'apple', hint: 'A red or green round fruit', image: '🍎' },
        { word: 'ball', hint: 'A round toy to play with', image: '⚽' },
        { word: 'house', hint: 'A place where you live', image: '🏠' },
        { word: 'sun', hint: 'A bright star in the sky during day', image: '☀️' },
        { word: 'moon', hint: 'A bright thing in the sky at night', image: '🌙' },
        { word: 'star', hint: 'Tiny lights in the night sky', image: '⭐' },
        { word: 'fish', hint: 'An animal that swims in water', image: '🐠' },
        { word: 'bird', hint: 'An animal with wings that flies', image: '🐦' }
    ],
    Reading: [
        { word: 'cat', sentence: 'The cat is sleeping on the bed.', hint: 'A furry pet that meows', image: '🐱', reading: true },
        { word: 'dog', sentence: 'The dog is running in the park.', hint: 'A furry pet that barks', image: '🐶', reading: true },
        { word: 'apple', sentence: 'I like to eat a red apple.', hint: 'A red or green round fruit', image: '🍎', reading: true },
        { word: 'book', sentence: 'I read a book every day.', hint: 'Pages with words to read', image: '📖', reading: true },
        { word: 'play', sentence: 'Children play in the garden.', hint: 'To have fun and enjoy', image: '⛹️', reading: true },
        { word: 'happy', sentence: 'She is happy with her family.', hint: 'Feeling joy and pleasure', image: '😊', reading: true },
        { word: 'school', sentence: 'I go to school every morning.', hint: 'A place where we learn', image: '🏫', reading: true },
        { word: 'friend', sentence: 'My friend is very kind.', hint: 'A person you like and trust', image: '👫', reading: true }
    ],
    Animals: [
        { word: 'elephant', hint: 'A large animal with a long trunk', image: '🐘' },
        { word: 'penguin', hint: 'A black and white bird that swims in ice', image: '🐧' },
        { word: 'giraffe', hint: 'The tallest land animal with a long neck', image: '🦒' },
        { word: 'butterfly', hint: 'A colorful insect with wings', image: '🦋' },
        { word: 'dolphin', hint: 'An intelligent marine mammal', image: '🐬' },
        { word: 'tiger', hint: 'A striped cat that roars', image: '🐯' },
        { word: 'salmon', hint: 'A fish that swims upstream to spawn', image: '🐟' },
        { word: 'peacock', hint: 'A bird famous for its colorful tail', image: '🦚' }
    ],
    Food: [
        { word: 'spaghetti', hint: 'Italian pasta that is long and thin', image: '🍝' },
        { word: 'strawberry', hint: 'A red fruit with small seeds on the outside', image: '🍓' },
        { word: 'broccoli', hint: 'A green vegetable that looks like a tree', image: '🥦' },
        { word: 'chocolate', hint: 'A sweet dark or brown treat', image: '🍫' },
        { word: 'pineapple', hint: 'A tropical fruit with a spiky yellow skin', image: '🍍' },
        { word: 'hamburger', hint: 'A sandwich with beef patty and bread', image: '🍔' },
        { word: 'asparagus', hint: 'A green vegetable with thin stalks', image: '🥦' },
        { word: 'watermelon', hint: 'A large summer fruit with red flesh', image: '🍉' }
    ],
    Sports: [
        { word: 'basketball', hint: 'A sport played with a ball and a hoop', image: '🏀' },
        { word: 'tennis', hint: 'A sport played with a racket and a ball on a court', image: '🎾' },
        { word: 'volleyball', hint: 'A sport played by hitting a ball over a net', image: '🏐' },
        { word: 'swimming', hint: 'Moving through water using arms and legs', image: '🏊' },
        { word: 'cricket', hint: 'A bat and ball sport, popular in India', image: '🏏' },
        { word: 'cycling', hint: 'Riding a bicycle for sport or transport', image: '🚴' },
        { word: 'hockey', hint: 'A team sport played on ice with a stick', image: '🏒' },
        { word: 'archery', hint: 'Using a bow and arrow to hit targets', image: '🏹' }
    ],
    Technology: [
        { word: 'keyboard', hint: 'Device used to type on a computer', image: '⌨️' },
        { word: 'monitor', hint: 'Screen that displays computer output', image: '🖥️' },
        { word: 'software', hint: 'Programs and applications on a computer', image: '💻' },
        { word: 'internet', hint: 'Global system of connected networks', image: '🌐' },
        { word: 'algorithm', hint: 'Step-by-step procedure for solving a problem', image: '📊' },
        { word: 'database', hint: 'Organized collection of data stored on computer', image: '🗄️' },
        { word: 'firewall', hint: 'Security system that protects networks', image: '🔥' },
        { word: 'browser', hint: 'Application used to access websites', image: '🌍' }
    ],
    'Nature': [
        { word: 'mountain', hint: 'A very high landform with a peak', image: '⛰️' },
        { word: 'thunder', hint: 'Loud sound during a storm', image: '⚡' },
        { word: 'rainbow', hint: 'Colorful arc in the sky after rain', image: '🌈' },
        { word: 'snowflake', hint: 'Individual frozen water crystal', image: '❄️' },
        { word: 'volcano', hint: 'Mountain that erupts with lava', image: '🌋' },
        { word: 'hurricane', hint: 'Powerful tropical storm with winds', image: '🌀' },
        { word: 'glacier', hint: 'Massive slow-moving ice formation', image: '🧊' },
        { word: 'tsunami', hint: 'Large ocean wave caused by earthquake', image: '🌊' }
    ],
    Music: [
        { word: 'guitar', hint: 'Stringed instrument with six strings', image: '🎸' },
        { word: 'piano', hint: 'Keyboard instrument with black and white keys', image: '🎹' },
        { word: 'trumpet', hint: 'Brass wind instrument used in jazz', image: '🎺' },
        { word: 'violin', hint: 'Stringed instrument played with a bow', image: '🎻' },
        { word: 'symphony', hint: 'Long musical composition for orchestra', image: '🎼' },
        { word: 'melody', hint: 'Sequence of musical notes', image: '🎵' },
        { word: 'percussion', hint: 'Musical instruments struck or shaken', image: '🥁' },
        { word: 'harmony', hint: 'Combination of different musical notes', image: '🎶' }
    ],
    Colors: [
        { word: 'scarlet', hint: 'Bright red color', image: '🔴' },
        { word: 'emerald', hint: 'Deep green color', image: '💚' },
        { word: 'turquoise', hint: 'Blue-green color', image: '💙' },
        { word: 'violet', hint: 'Purple color of the spectrum', image: '💜' },
        { word: 'crimson', hint: 'Dark red color', image: '❤️' },
        { word: 'silver', hint: 'Shiny metallic gray color', image: '⚪' },
        { word: 'bronze', hint: 'Brown metallic color', image: '🟤' },
        { word: 'navy', hint: 'Very dark blue color', image: '🔵' }
    ],
    Countries: [
        { word: 'switzerland', hint: 'Country famous for chocolate and watches', image: '🇨🇭' },
        { word: 'australia', hint: 'Island continent with kangaroos', image: '🇦🇺' },
        { word: 'brazil', hint: 'Country famous for Amazon rainforest', image: '🇧🇷' },
        { word: 'egypt', hint: 'Country home to the pyramids', image: '🇪🇬' },
        { word: 'japan', hint: 'Asian country known for technology', image: '🇯🇵' },
        { word: 'norway', hint: 'Scandinavian country with fjords', image: '🇳🇴' },
        { word: 'greece', hint: 'Country with many ancient ruins', image: '🇬🇷' },
        { word: 'canada', hint: 'Large North American country', image: '🇨🇦' }
    ]
};

// Game state
let gameState = {
    currentCategory: null,
    currentWordIndex: 0,
    score: 0,
    words: [],
    answeredQuestions: [],
    hintsUsed: 0,
    screenHistory: ['menuScreen']
};

// Elements
const menuScreen = document.getElementById('menuScreen');
const gameScreen = document.getElementById('gameScreen');
const resultsScreen = document.getElementById('resultsScreen');
const backBtn = document.getElementById('backBtn');
const categoryGrid = document.getElementById('categoryGrid');
const categoryName = document.getElementById('categoryName');
const hint = document.getElementById('hint');
const imageDisplay = document.getElementById('imageDisplay');
const readingMode = document.getElementById('readingMode');
const readingText = document.getElementById('readingText');
const speakBtn = document.getElementById('speakBtn');
const blankWord = document.getElementById('blankWord');
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');
const hintBtn = document.getElementById('hintBtn');
const skipBtn = document.getElementById('skipBtn');
const menuBtn = document.getElementById('menuBtn');
const score = document.getElementById('score');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const finalScore = document.getElementById('finalScore');
const finalTotal = document.getElementById('finalTotal');
const resultsList = document.getElementById('resultsList');
const retryBtn = document.getElementById('retryBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');

// Initialize game
function initializeGame() {
    // Create category buttons (exclude Reading as it has a featured button)
    Object.keys(vocabularyData).forEach(category => {
        if (category === 'Reading') return; // Skip Reading, it has featured button
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.textContent = category;
        btn.onclick = () => startGame(category);
        categoryGrid.appendChild(btn);
    });
}

// Start game with selected category
function startGame(category) {
    gameState.currentCategory = category;
    gameState.currentWordIndex = 0;
    gameState.score = 0;
    gameState.words = [...vocabularyData[category]];
    gameState.answeredQuestions = [];
    gameState.hintsUsed = 0;
    gameState.screenHistory = ['menuScreen', 'gameScreen'];

    categoryName.textContent = category;
    totalQuestions.textContent = gameState.words.length;

    // Shuffle words
    gameState.words = gameState.words.sort(() => Math.random() - 0.5);

    showScreen('gameScreen');
    loadQuestion();
}

// Load current question
function loadQuestion() {
    const currentQuestion = gameState.currentWordIndex + 1;
    questionNumber.textContent = currentQuestion;
    
    const wordData = gameState.words[gameState.currentWordIndex];
    hint.textContent = wordData.hint;
    imageDisplay.textContent = wordData.image || '📝';
    
    // Check if this is a reading lesson
    if (wordData.reading) {
        readingMode.style.display = 'block';
        readingText.textContent = wordData.sentence;
    } else {
        readingMode.style.display = 'none';
    }
    
    updateBlankWord(wordData.word);
    guessInput.value = '';
    guessInput.focus();
    feedback.classList.remove('show', 'correct', 'incorrect', 'hint');
    
    hintBtn.disabled = false;
    skipBtn.disabled = false;
}

// Update blank word display
function updateBlankWord(word) {
    const blanks = word.split('').map(() => '_').join(' ');
    blankWord.textContent = blanks;
}

// Show specific screen
function showScreen(screenId) {
    menuScreen.classList.remove('active');
    gameScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    
    // Add to history if it's a new screen
    if (gameState.screenHistory[gameState.screenHistory.length - 1] !== screenId) {
        gameState.screenHistory.push(screenId);
    }
    
    // Show/hide back button
    backBtn.style.display = gameState.screenHistory.length > 1 ? 'block' : 'none';
    
    document.getElementById(screenId).classList.add('active');
}

// Go back to previous screen
function goBack() {
    if (gameState.screenHistory.length > 1) {
        gameState.screenHistory.pop();
        const previousScreen = gameState.screenHistory[gameState.screenHistory.length - 1];
        
        menuScreen.classList.remove('active');
        gameScreen.classList.remove('active');
        resultsScreen.classList.remove('active');
        
        backBtn.style.display = gameState.screenHistory.length > 1 ? 'block' : 'none';
        document.getElementById(previousScreen).classList.add('active');
    }
}

// Handle guess submission
function submitGuess() {
    const guess = guessInput.value.trim().toLowerCase();
    const correctWord = gameState.words[gameState.currentWordIndex].word.toLowerCase();

    if (!guess) {
        showFeedback('Please enter a word!', 'incorrect');
        return;
    }

    const isCorrect = guess === correctWord;

    gameState.answeredQuestions.push({
        word: correctWord,
        userGuess: guess,
        correct: isCorrect,
        hint: gameState.words[gameState.currentWordIndex].hint,
        image: gameState.words[gameState.currentWordIndex].image
    });

    if (isCorrect) {
        gameState.score += 10;
        showFeedback(`✓ Correct! The word is "${correctWord}"`, 'correct');
        score.textContent = gameState.score;
        
        setTimeout(() => {
            nextQuestion();
        }, 1500);
    } else {
        showFeedback(`✗ Wrong! Try again or skip.`, 'incorrect');
    }
}

// Show feedback message
function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback show ${type}`;
}

// Text to speech function
function speakWord() {
    const wordData = gameState.words[gameState.currentWordIndex];
    const textToSpeak = wordData.sentence || wordData.word;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.8; // Slower speech rate
    utterance.pitch = 1.2; // Slightly higher pitch
    
    // Speak the text
    window.speechSynthesis.speak(utterance);
}

// Get hint
function getHint() {
    const wordData = gameState.words[gameState.currentWordIndex];
    const word = wordData.word;
    
    if (gameState.hintsUsed >= 2) {
        showFeedback('No more hints available!', 'incorrect');
        return;
    }

    gameState.score = Math.max(0, gameState.score - 5);
    gameState.hintsUsed++;
    
    // Reveal one random letter
    const hiddenWord = word.split('').map((char, index) => {
        if (Math.random() < 0.3) return char;
        return '_';
    }).join(' ');
    
    blankWord.textContent = hiddenWord;
    score.textContent = gameState.score;
    showFeedback(`Hint! You lost 5 points. (Hint ${gameState.hintsUsed}/2)`, 'hint');
}

// Skip question
function skipWord() {
    const wordData = gameState.words[gameState.currentWordIndex];
    
    gameState.answeredQuestions.push({
        word: wordData.word,
        userGuess: 'SKIPPED',
        correct: false,
        hint: wordData.hint,
        image: wordData.image
    });

    gameState.score = Math.max(0, gameState.score - 10);
    score.textContent = gameState.score;
    
    showFeedback(`Skipped! The word was "${wordData.word}". -10 points`, 'incorrect');
    
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

// Next question
function nextQuestion() {
    gameState.currentWordIndex++;
    gameState.hintsUsed = 0;

    if (gameState.currentWordIndex < gameState.words.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    finalScore.textContent = gameState.score;
    finalTotal.textContent = gameState.words.length;

    resultsList.innerHTML = '';
    gameState.answeredQuestions.forEach((question, index) => {
        const item = document.createElement('div');
        item.className = `result-item ${question.correct ? 'correct' : 'incorrect'}`;
        
        let resultHTML = `
            <div style="display: flex; align-items: center; gap: 15px; flex: 1;">
                <div style="font-size: 2.5rem;">${question.image || '📝'}</div>
                <div>
                    <div class="result-word">Q${index + 1}: ${question.word}</div>
                    <div style="font-size: 0.85rem; color: #666;">${question.hint}</div>
                </div>
            </div>
            <div class="result-status ${question.correct ? 'correct' : 'incorrect'}">
                ${question.correct ? '✓ Correct' : (question.userGuess === 'SKIPPED' ? '⊘ Skipped' : '✗ Wrong')}
            </div>
        `;

        if (!question.correct && question.userGuess !== 'SKIPPED') {
            resultHTML = resultHTML.replace('</div>', `<div style="font-size: 0.85rem; color: #999; margin-top: 5px;">Your answer: "${question.userGuess}"</div></div>`);
        }

        item.innerHTML = resultHTML;
        resultsList.appendChild(item);
    });

    showScreen('resultsScreen');
}

// Event listeners
submitBtn.addEventListener('click', submitGuess);
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitGuess();
});

hintBtn.addEventListener('click', getHint);
skipBtn.addEventListener('click', skipWord);
menuBtn.addEventListener('click', () => showScreen('menuScreen'));
backBtn.addEventListener('click', goBack);
speakBtn.addEventListener('click', speakWord);

retryBtn.addEventListener('click', () => {
    startGame(gameState.currentCategory);
});

backToMenuBtn.addEventListener('click', () => {
    gameState.screenHistory = ['menuScreen'];
    showScreen('menuScreen');
});

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeGame);

// Get DOM elements
const questionNumberEl = document.getElementById('questionNumber');
const totalQuestionsEl = document.getElementById('totalQuestions');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const questionEl = document.getElementById('question');
const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const feedbackEl = document.getElementById('feedback');
const questionContainer = document.getElementById('questionContainer');
const resultsContainer = document.getElementById('resultsContainer');
const finalScoreEl = document.getElementById('finalScore');
const finalTotalEl = document.getElementById('finalTotal');
const finalTimeEl = document.getElementById('finalTime');
const performanceMessageEl = document.getElementById('performanceMessage');
const restartBtn = document.getElementById('restartBtn');

// Game configuration
const TOTAL_QUESTIONS = 10;
const INITIAL_MAX_NUMBER = 10;

// Game state variables
let currentQuestion = 1;
let score = 0;
let currentAnswer = 0;
let maxNumber = INITIAL_MAX_NUMBER; // Increases as player progresses
let timerInterval = null;
let totalSeconds = 0;
let isAnswerSubmitted = false;

/**
 * Initialize the game
 */
function initGame() {
    // Reset all game variables
    currentQuestion = 1;
    score = 0;
    maxNumber = INITIAL_MAX_NUMBER;
    totalSeconds = 0;
    isAnswerSubmitted = false;
    
    // Update UI
    questionNumberEl.textContent = currentQuestion;
    totalQuestionsEl.textContent = TOTAL_QUESTIONS;
    scoreEl.textContent = score;
    timerEl.textContent = totalSeconds;
    
    // Show question container, hide results
    questionContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    feedbackEl.classList.add('hidden');
    
    // Start timer
    startTimer();
    
    // Generate first question
    generateQuestion();
    
    // Focus on input
    answerInput.focus();
}

/**
 * Start the game timer
 */
function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    timerInterval = setInterval(() => {
        totalSeconds++;
        timerEl.textContent = totalSeconds;
    }, 1000);
}

/**
 * Stop the game timer
 */
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

/**
 * Generate a random math question
 */
function generateQuestion() {
    // Reset answer submission state
    isAnswerSubmitted = false;
    answerInput.value = '';
    answerInput.disabled = false;
    submitBtn.disabled = false;
    feedbackEl.classList.add('hidden');
    
    // Randomly choose operation: 0 = addition, 1 = subtraction, 2 = multiplication
    const operation = Math.floor(Math.random() * 3);
    
    // Generate random numbers based on current difficulty
    let num1, num2, operator, answer;
    
    if (operation === 0) {
        // Addition
        num1 = Math.floor(Math.random() * maxNumber) + 1;
        num2 = Math.floor(Math.random() * maxNumber) + 1;
        operator = '+';
        answer = num1 + num2;
    } else if (operation === 1) {
        // Subtraction (ensure positive result)
        num1 = Math.floor(Math.random() * maxNumber) + maxNumber;
        num2 = Math.floor(Math.random() * maxNumber) + 1;
        operator = '−';
        answer = num1 - num2;
    } else {
        // Multiplication (keep numbers smaller)
        num1 = Math.floor(Math.random() * Math.min(maxNumber, 12)) + 1;
        num2 = Math.floor(Math.random() * Math.min(maxNumber, 12)) + 1;
        operator = '×';
        answer = num1 * num2;
    }
    
    // Store the correct answer
    currentAnswer = answer;
    
    // Display the question
    questionEl.textContent = `${num1} ${operator} ${num2} = ?`;
    
    // Focus input
    answerInput.focus();
}

/**
 * Check the player's answer
 */
function checkAnswer() {
    // Prevent multiple submissions
    if (isAnswerSubmitted) return;
    
    // Get player's answer
    const playerAnswer = parseInt(answerInput.value);
    
    // Validate input
    if (isNaN(playerAnswer) || answerInput.value.trim() === '') {
        showFeedback('Please enter a valid number!', false);
        return;
    }
    
    // Mark as submitted
    isAnswerSubmitted = true;
    answerInput.disabled = true;
    submitBtn.disabled = true;
    
    // Check if answer is correct
    if (playerAnswer === currentAnswer) {
        score++;
        scoreEl.textContent = score;
        showFeedback('✓ Correct!', true);
        
        // Increase difficulty slightly every 2 correct answers
        if (score % 2 === 0 && maxNumber < 50) {
            maxNumber += 5;
        }
    } else {
        showFeedback(`✗ Wrong! The answer was ${currentAnswer}`, false);
    }
    
    // Move to next question or show results after delay
    setTimeout(() => {
        if (currentQuestion < TOTAL_QUESTIONS) {
            currentQuestion++;
            questionNumberEl.textContent = currentQuestion;
            generateQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

/**
 * Show feedback message
 */
function showFeedback(message, isCorrect) {
    feedbackEl.textContent = message;
    feedbackEl.className = 'feedback';
    
    if (isCorrect) {
        feedbackEl.classList.add('correct');
    } else {
        feedbackEl.classList.add('incorrect');
    }
    
    feedbackEl.classList.remove('hidden');
}

/**
 * End the game and show results
 */
function endGame() {
    // Stop timer
    stopTimer();
    
    // Hide question container
    questionContainer.classList.add('hidden');
    feedbackEl.classList.add('hidden');
    
    // Show results
    resultsContainer.classList.remove('hidden');
    finalScoreEl.textContent = score;
    finalTotalEl.textContent = TOTAL_QUESTIONS;
    finalTimeEl.textContent = totalSeconds;
    
    // Generate performance message
    let message = '';
    const percentage = (score / TOTAL_QUESTIONS) * 100;
    
    if (percentage === 100) {
        message = '🏆 Perfect! You\'re a math genius!';
        performanceMessageEl.style.background = '#d4edda';
        performanceMessageEl.style.color = '#155724';
    } else if (percentage >= 80) {
        message = '🌟 Excellent! Great job!';
        performanceMessageEl.style.background = '#d1ecf1';
        performanceMessageEl.style.color = '#0c5460';
    } else if (percentage >= 60) {
        message = '👍 Good work! Keep practicing!';
        performanceMessageEl.style.background = '#fff3cd';
        performanceMessageEl.style.color = '#856404';
    } else {
        message = '💪 Keep trying! Practice makes perfect!';
        performanceMessageEl.style.background = '#f8d7da';
        performanceMessageEl.style.color = '#721c24';
    }
    
    performanceMessageEl.textContent = message;
}

/**
 * Event Listeners
 */

// Submit button click
submitBtn.addEventListener('click', checkAnswer);

// Enter key to submit
answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

// Restart button
restartBtn.addEventListener('click', initGame);

// Start the game when page loads
initGame();

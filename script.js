// Custom Cursor
const cursor = document.getElementById('cursor');

// --- Memories Data ---
// Just put your image paths here, for example: 'images/photo1.jpg'
const myImages = [
    'images/WhatsApp Image 2026-02-10 at 12.22.04 AM.png',
    'images/WhatsApp Image 2026-02-10 at 12.21.40 AM.png',
    'images/WhatsApp Image 2026-02-14 at 5.47.17 PM.png',
];

function loadMemories() {
    const grid = document.getElementById('memories-grid');
    if (!grid) return;

    myImages.forEach(path => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `<img src="${path}" alt="Memory" loading="lazy">`;
        grid.appendChild(item);
    });
}

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    if (Math.random() > 0.9) {
        createFloatingHeart(e.clientX, e.clientY);
    }
});

// Loading Screen
window.addEventListener('load', () => {
    document.body.classList.add('loading');
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.visibility = 'hidden';
            document.body.classList.remove('loading');
            document.querySelector('.hero').classList.add('visible');
            loadMemories(); // Load the photos now
            loadQuiz(); // Initialize Quiz
        }, 1000);
    }, 2000);
});

// Section Transitions
function startJourney() {
    document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Floating Hearts Effect
// Floating Hearts & Text Effect
function createFloatingElement(type) {
    const el = document.createElement('div');
    const x = Math.random() * window.innerWidth;
    const y = window.innerHeight; // Start from bottom
    const duration = Math.random() * 3 + 3; // 3-6s
    const size = Math.random() * 20 + 10; // 10-30px

    el.style.left = x + 'px';
    el.style.top = y + 'px'; // Actually fixed position might be better or absolute relative to body
    // Since we use absolute, Y should be scrollY + innerHeight? 
    // Wait, body is long. Let's make them fixed position to float over everything or absolute relative to a container?
    // The current CSS uses absolute. Let's use fixed for background effect.
    el.style.position = 'fixed';
    el.style.top = '100%';

    if (type === 'heart') {
        el.className = 'floating-heart';
        el.innerHTML = '❤';
        el.style.fontSize = size + 'px';
    } else {
        const phrases = ['I Love You', 'Forever', 'My Soul', 'Hayati', 'Alby', 'Ro7y', 'Amry', 'My Everything', 'Habibty'];
        el.className = 'floating-text';
        el.innerText = phrases[Math.floor(Math.random() * phrases.length)];
        el.style.fontSize = (size - 5) + 'px';
    }

    el.style.animationDuration = duration + 's';
    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, duration * 1000);
}

// Start generating background romance
setInterval(() => {
    if (!document.hidden) {
        createFloatingElement(Math.random() > 0.7 ? 'text' : 'heart');
    }
}, 800);

// Keep the mouse interaction too
function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.position = 'fixed'; // Ensure it works with scroll
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

// Letters Interaction
function openLetter(element) {
    const content = element.querySelector('.letter-content');
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
    element.style.transform = 'scale(1.05)';
    setTimeout(() => element.style.transform = 'scale(1)', 200);
}

// Quiz Interaction
// Quiz Logic
const quizQuestions = [
    {
        question: "What is my favorite thing about you?",
        answers: ["Your Smile", "Your Eyes", "Everything"],
        correct: 2, // Index of correct answer
        msg: "Exactly! I love every single detail about you. ❤️"
    },
    {
        question: "Where is my favorite place in the world?",
        answers: ["Paris", "My Bed", "In Your Arms"],
        correct: 2,
        msg: "Correct! Your arms are my only home. 🏠💑"
    },
    {
        question: "What makes my day complete?",
        answers: ["Coffee", "Money", "Talking to You"],
        correct: 2,
        msg: "Yes! My day doesn't start or end without you. ☀️🌙"
    }
];

let currentQuestion = 0;

function loadQuiz() {
    const container = document.getElementById('question-container');
    const questionTitle = document.getElementById('question');

    if (currentQuestion < quizQuestions.length) {
        const q = quizQuestions[currentQuestion];
        questionTitle.innerText = q.question;
        container.innerHTML = ''; // Clear old buttons
        container.appendChild(questionTitle); // Re-add title

        q.answers.forEach((ans, index) => {
            const btn = document.createElement('button');
            btn.className = 'btn-primary';
            btn.innerText = ans;
            btn.onclick = () => checkAnswer(index);
            container.appendChild(btn);
        });
    } else {
        // Quiz Finished
        document.getElementById('quiz-card').innerHTML = `
            <h3>You Passed! 🏆</h3>
            <p>You know me better than anyone else. I love you! ❤️</p>
        `;
    }
}

function checkAnswer(index) {
    const q = quizQuestions[currentQuestion];
    const container = document.getElementById('question-container'); // Get container again

    // For this romantic quiz, let's say all answers lead to love eventually, 
    // but let's prioritize the "correct" one for the specific message.
    // Or just show the message regardless to be sweet.

    // Logic: Show success message then next button
    document.getElementById('quiz-card').innerHTML = `
        <h3>${q.msg}</h3>
        <button class="btn-primary" onclick="nextQuestion()">Next Question ➡️</button>
    `;
}

function nextQuestion() {
    currentQuestion++;
    // Re-build the initial structure for the next question
    const card = document.getElementById('quiz-card');
    card.innerHTML = `
        <h3>How well do you know me?</h3>
        <div id="question-container">
            <p id="question"></p>
        </div>
    `;
    loadQuiz();
}

// Initialize Quiz on Load (optional if we want to reset)
// loadQuiz(); // Called by default HTML structure initially? No, let's call it from window.onload or just rely on initial HTML for first q and replace behavior.


// Secret Page Logic
function accessSecret() {
    const pass = document.getElementById('secretPass').value.toLowerCase();
    const content = document.getElementById('secret-content');

    // Replace 'secret' with a default or specific password
    if (pass === 'marry me' || pass === 'baby' || pass === 'yassin') {
        window.location.href = "https://yassinmoustafa77-rgb.github.io/My-Girl/";
    } else {
        alert('Wrong password.. try again, my love');
    }
}

const noBtn = document.getElementById('noBtn');
const yesBtn = document.querySelector('.btn-yes');
const question = document.getElementById('question');
const gif = document.getElementById('mainGif');
const btnGroup = document.querySelector('.btn-group');

// --- NO BUTTON LOGIC ---
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('click', moveButton); // Safety net: if they somehow click, it moves anyway
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Stop mobile click
    moveButton();
});

function moveButton() {
    // 1. Get Screen Dimensions
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 2. Get Button Dimensions
    const btnWidth = 120; // Matches CSS width
    const btnHeight = 50; // Matches CSS height

    // 3. Calculate Safe Area (Screen - Button - Padding)
    const maxLeft = width - btnWidth - 40;
    const maxTop = height - btnHeight - 40;

    // 4. Generate Random Coordinates
    const randomX = Math.floor(Math.random() * maxLeft) + 20;
    const randomY = Math.floor(Math.random() * maxTop) + 20;

    // 5. Apply Position
    noBtn.style.position = 'fixed'; // Breaks it out of the card
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// --- YES BUTTON LOGIC ---
function handleYes() {
    question.innerHTML = "YAY! I KNEW IT Darling Jannat ! <br> Love U so much Januuu ❤️";
    
    // Using your 'assets' folder path
    gif.src = "assets/kissing.gif";
    
    // Hide the entire button group
    btnGroup.style.display = 'none';
    
    // Speed up hearts
    hearts.forEach(heart => heart.velocity += 3);
}

// --- PARTICLE BACKGROUND ---
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const hearts = [];

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.velocity = Math.random() * 1 + 1;
        this.size = Math.random() * 15 + 10;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.font = `${this.size}px Arial`;
        ctx.fillText('❤️', this.x, this.y);
    }

    update() {
        this.y -= this.velocity;
        if (this.y < -50) {
            this.reset();
        }
    }
}

function initHearts() {
    for (let i = 0; i < 60; i++) {
        hearts.push(new Heart());
    }
}

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(heart => {
        heart.draw();
        heart.update();
    });
    requestAnimationFrame(animateHearts);
}

initHearts();
animateHearts();
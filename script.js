// --- BACKGROUND ANIMATION ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.fillStyle = `rgba(0, 242, 254, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', initCanvas);
initCanvas();
for(let i=0; i<100; i++) particles.push(new Particle());
animate();

// --- PASSWORD LOGIC ---
const charSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-="
};

const output = document.getElementById('password-output');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const strengthBar = document.getElementById('strength-bar');

// Update length display
lengthSlider.oninput = () => lengthVal.innerText = lengthSlider.value;

function generatePassword() {
    let allowedChars = "";
    const config = {
        uppercase: document.getElementById('uppercase').checked,
        lowercase: document.getElementById('lowercase').checked,
        numbers: document.getElementById('numbers').checked,
        symbols: document.getElementById('symbols').checked
    };

    Object.keys(config).forEach(key => {
        if (config[key]) allowedChars += charSets[key];
    });

    if (allowedChars === "") {
        output.innerText = "Select Options";
        return;
    }

    let password = "";
    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    output.innerText = password;
    updateStrength(password, config);
}

function updateStrength(password, config) {
    let strength = 0;
    const activeOptions = Object.values(config).filter(Boolean).length;
    
    // Logic: Length + Variety
    strength += (password.length / 32) * 60; // Up to 60 points for length
    strength += (activeOptions / 4) * 40;    // Up to 40 points for variety

    strengthBar.style.width = `${strength}%`;
    
    if (strength < 40) strengthBar.style.background = "#ff4d4d";
    else if (strength < 75) strengthBar.style.background = "#ffd700";
    else strengthBar.style.background = "#00f2fe";
}

// Copy to Clipboard with Toast
copyBtn.onclick = () => {
    const text = output.innerText;
    if (text === "Click Generate" || text === "Select Options") return;
    
    navigator.clipboard.writeText(text).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    });
};

generateBtn.onclick = generatePassword;

// Initial Generate
generatePassword();
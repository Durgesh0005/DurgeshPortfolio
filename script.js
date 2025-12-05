// script.js

// Matrix Rain Effect
const canvas = document.getElementById("matrixRain");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({ length: columns }).fill(1);

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#0F0";
    ctx.font = fontSize + "px monospace";
    
    drops.forEach((y, index) => {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        const x = index * fontSize;
        ctx.fillText(text, x, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
            drops[index] = 0;
        }
        drops[index]++;
    });
}

setInterval(draw, 33);

// Voice Popup Welcome Message
window.onload = function () {
    const msg = new SpeechSynthesisUtterance("Welcome to Durgesh Gaur's Portfolio Website");
    speechSynthesis.speak(msg);
};

// Parallax Scroll Effect
document.addEventListener("scroll", () => {
  const parallaxElements = document.querySelectorAll(".parallax");

  parallaxElements.forEach(el => {
    const speed = parseFloat(el.getAttribute("data-speed"));
    const offset = window.scrollY * speed;
    el.style.transform = `translateY(${offset}px)`;
  });
});

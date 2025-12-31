// Show Name
function showName() {
    const name = document.getElementById("nameInput").value;
    if (name !== "") {
        document.getElementById("displayName").innerHTML =
            `🎉 Happy New Year <span style="color:gold;">${name}</span> 🎉`;
        setTimeout(() => {
            document.getElementById("popup").style.transform =
                "translate(-50%, -50%) scale(1)";
        }, 1500);
    }
}

// Close Popup
function closePopup() {
    document.getElementById("popup").style.transform =
        "translate(-50%, -50%) scale(0)";
}

// Countdown Timer
const newYear = new Date("January 1, 2026 00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = newYear - now;

    document.getElementById("days").innerText =
        Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText =
        Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("minutes").innerText =
        Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById("seconds").innerText =
        Math.floor((diff / 1000) % 60);
}, 1000);

// 🎆 Premium Fireworks Animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.radius = Math.random() * 3 + 2;
        this.color = `hsl(${Math.random() * 360},100%,60%)`;
        this.speed = Math.random() * 3 + 4;
    }

    update() {
        this.y -= this.speed;
        if (this.y < canvas.height / 2) {
            this.explode();
        }
    }

    explode() {
        for (let i = 0; i < 40; i++) {
            particles.push(new Particle(this.x, this.y, this.color));
        }
        this.y = canvas.height;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speedX = (Math.random() - 0.5) * 6;
        this.speedY = (Math.random() - 0.5) * 6;
        this.life = 100;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

let fireworks = [];
let particles = [];

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) {
        fireworks.push(new Firework());
    }

    fireworks.forEach(f => {
        f.update();
        f.draw();
    });

    particles.forEach((p, index) => {
        p.update();
        p.draw();
        if (p.life <= 0) particles.splice(index, 1);
    });

    requestAnimationFrame(animate);
}

animate();

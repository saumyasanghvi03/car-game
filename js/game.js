const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const car = new Car(0, 0); // Start at 0,0
const input = new InputHandler();

let score = 0;
const scoreElement = document.getElementById('score');

const buildings = [
    {x: 200, y: 200, w: 100, h: 200, color: '#333'},
    {x: -300, y: 100, w: 150, h: 150, color: '#444'},
    {x: 400, y: -200, w: 100, h: 100, color: '#555'},
    {x: -200, y: -400, w: 300, h: 50, color: '#666'},
    // Add some "Neon" buildings
    {x: 600, y: 100, w: 80, h: 300, color: '#ff00aa'},
    {x: -600, y: -100, w: 100, h: 400, color: '#00ccff'}
];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);

function update() {
    car.update(input);

    // Update Score (based on speed/distance)
    if (car.speed > 0) {
        score += Math.floor(car.speed);
        scoreElement.innerText = `SCORE: ${Math.floor(score/100)}`;
    }

    // Simple Collision (Stop car if hits building)
    // This is a naive implementation (AABB)
    for (let b of buildings) {
        if (car.x + car.width/2 > b.x && car.x - car.width/2 < b.x + b.w &&
            car.y + car.height/2 > b.y && car.y - car.height/2 < b.y + b.h) {
            // Collision
            // Bounce back simply
            car.speed = -car.speed * 0.5;
            // Move away using the *new* speed (which is opposite to original direction).
            // Original move: x += sin * speed.
            // If we reverse speed, we move backwards.
            // We want to move backwards to unstuck.
            // So we should ADD the movement vector with the new (negative) speed?
            // Wait.
            // Old Speed = 10. Move = +sin * 10.
            // New Speed = -5.
            // We want to move back. i.e. opposite to Old Move.
            // Opposite to Old Move is -sin * 10.
            // New Move (normal update) would be +sin * (-5) = -sin * 5.
            // So just applying normal movement logic with new speed moves us back.
            // But here we want to force a position change immediately to resolve overlap.
            // We want to move by, say, -sin * 10 (reverse original step).
            // Or +sin * newSpeed * factor.
            // newSpeed is -5. sin * -5 is -5sin. This moves back.
            // So we should ADD sin * speed (where speed is negative).
            // The buggy code was subtracting: -sin * (-5) = +5sin. This moves FORWARD again.

            // Correct: Add the vector based on the new negative speed.
            car.x += Math.sin(car.angle) * car.speed * 2;
            car.y -= Math.cos(car.angle) * car.speed * 2;
        }
    }
}

function draw() {
    // Clear Screen
    ctx.fillStyle = '#0a0a0a'; // Dark background
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    // Camera Follow
    // Center the car
    const camX = -car.x + canvas.width / 2;
    const camY = -car.y + canvas.height / 2;
    ctx.translate(camX, camY);

    // Draw Grid/Ground
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 2;
    const gridSize = 100;
    // Optimize grid drawing to only visible area?
    // For now, draw a large enough area around car
    const startX = Math.floor((car.x - canvas.width) / gridSize) * gridSize;
    const endX = Math.floor((car.x + canvas.width) / gridSize) * gridSize;
    const startY = Math.floor((car.y - canvas.height) / gridSize) * gridSize;
    const endY = Math.floor((car.y + canvas.height) / gridSize) * gridSize;

    ctx.beginPath();
    for (let x = startX; x <= endX; x += gridSize) {
        ctx.moveTo(x, startY);
        ctx.lineTo(x, endY);
    }
    for (let y = startY; y <= endY; y += gridSize) {
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
    }
    ctx.stroke();

    // Draw Buildings
    for (let b of buildings) {
        ctx.fillStyle = b.color;
        // Add a neon glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.shadowBlur = 0; // Reset
    }

    // Draw Car
    car.draw(ctx);

    ctx.restore();

    requestAnimationFrame(loop);
}

function loop() {
    update();
    draw();
}

// Start
loop();
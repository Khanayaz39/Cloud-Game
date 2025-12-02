const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player
let player = {
    x: 300,
    y: 300,
    size: 25,
    speed: 5
};

// Pickup item
let item = {
    x: Math.random() * 580,
    y: Math.random() * 580,
    size: 15
};

let score = 0;
let gameOver = false;

// Movement
let keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

// Reset function
function resetGame() {
    player.x = 300;
    player.y = 300;
    player.size = 25;
    score = 0;
    gameOver = false;
}

// Update game logic
function update() {
    if (gameOver) return;

    if (keys["ArrowUp"]) player.y -= player.speed;
    if (keys["ArrowDown"]) player.y += player.speed;
    if (keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["ArrowRight"]) player.x += player.speed;

    // TOUCH WALL → GAME OVER
    if (
        player.x <= 0 ||
        player.y <= 0 ||
        player.x + player.size >= canvas.width ||
        player.y + player.size >= canvas.height
    ) {
        gameOver = true;
        setTimeout(resetGame, 1500);
        return;
    }

    // Collision with item
    let dx = player.x - item.x;
    let dy = player.y - item.y;
    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < player.size) {
        score++;
        player.size += 5; // square grows
        item.x = Math.random() * 580;
        item.y = Math.random() * 580;
    }
}

// Draw everything
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "45px Arial";
        ctx.fillText("GAME OVER!", 180, 300);
        ctx.font = "25px Arial";
        ctx.fillText("Restarting...", 240, 350);
        return;
    }

    // Player
    ctx.fillStyle = "lime";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Item
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(item.x, item.y, item.size, 0, Math.PI * 2);
    ctx.fill();

    // Score
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);
}

// Main loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
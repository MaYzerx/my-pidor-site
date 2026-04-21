const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// --- ТВОИ СЛОВА (МЕНЯЙ ТУТ) ---
const myWords = ["СЫН ХУЙНИ", "СЫН ШЛЮХИ", "СЫН ПИДОРАСА", "ВЫБЛЯДОК","ВОЗДУХАН", "ПЕТУХ", "КОБЕЛЬ", "ГЛАВНАЯ МРАЗЬ", "ПОДВАЛЬНАЯ ЧУРКА", "МОНОБРОВЬ", "ПИДОР", "СВИНТУС","ЖИРНЫЙ", "ХУЕГЛОТ", "СПЕРМОПОГЛОТИТЕЛЬ"]; 
// ------------------------------

let eatenCount = 0; 
let showMessage = false;
const mouse = { x: -1000, y: -1000, radius: 400 };

class Word {
    constructor() {
        this.reset();
    }

    reset() {
        this.text = myWords[Math.floor(Math.random() * myWords.length)];
        this.x = Math.random() * canvas.width;
        this.y = -50;
        this.speed = Math.random() * 3 + 1;
        this.fontSize = Math.random() * 15 + 18;
        this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
        this.vx = 0; // Скорость по X для взрывов
        this.vy = 0; // Скорость по Y для взрывов
    }

    update() {
        if (showMessage) return;

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            // Сила всасывания (0.5 - очень мощно)
            let force = (mouse.radius - distance) / mouse.radius;
            this.x += dx * force * 0.5;
            this.y += dy * force * 0.5;
            
            // Если слово поглощено
            if (distance < 20) {
                eatenCount++;
                // Тряска экрана при поглощении
                shakeScreen();
                if (eatenCount >= 100) showMessage = true;
                this.reset();
            }
        } else {
            // Обычное падение + инерция после взрыва
            this.y += this.speed + this.vy;
            this.x += this.vx;
            
            // Плавное затухание инерции
            this.vx *= 0.95;
            this.vy *= 0.95;
        }

        if (this.y > canvas.height + 50) this.reset();
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.font = `bold ${this.fontSize}px monospace`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillText(this.text, this.x, this.y);
        ctx.shadowBlur = 0; // Сбрасываем свечение для производительности
    }
}

const wordsArray = Array.from({ length: 50 }, () => new Word());

// Функция тряски экрана
function shakeScreen() {
    canvas.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
    setTimeout(() => canvas.style.transform = 'translate(0,0)', 50);
}

// Эффект взрыва при клике
window.addEventListener('mousedown', () => {
    wordsArray.forEach(p => {
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 500) {
            let force = (500 - distance) / 30;
            p.vx = (dx / distance) * force * 5;
            p.vy = (dy / distance) * force * 5;
        }
    });
    shakeScreen();
});

function drawWinTable() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.95)";
    ctx.strokeStyle = "#00f2ff";
    ctx.lineWidth = 4;
    const w = 450, h = 220;
    const x = canvas.width / 2 - w / 2;
    const y = canvas.height / 2 - h / 2;

    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 35px Arial";
    ctx.fillText("ВСЁ СОБРАЛ?!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "20px Arial";
    ctx.fillText("ТЫ РЕАЛЬНО СЫН ХУЙНИ!", canvas.width / 2, canvas.height / 2 + 30);
    ctx.fillStyle = "#00f2ff";
    ctx.fillText("(А теперь уебись об стену выблядок)", canvas.width / 2, canvas.height / 2 + 70);
}

function animate() {
    // Шлейф для эффекта скорости
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Счетчик
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.textAlign = "left";
    ctx.font = "18px monospace";
    ctx.fillText(`ПОГЛОЩЕНО СПЕРМЫ: ${eatenCount} / 100`, 30, canvas.height - 30);

    wordsArray.forEach(word => {
        word.update();
        word.draw();
    });

    if (showMessage) drawWinTable();

    requestAnimationFrame(animate);
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

animate();
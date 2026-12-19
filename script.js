
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

const message = document.getElementById("message");
const doors = document.querySelectorAll(".door");
const screenContent = document.querySelector(".screen-content");

let particles = [];
let ambient = [];
let animationId = 0;
let currentArtwork = -1;
let width = 560;
let height = 325;
let pixelRatio = 1;
let lastTime = 0;

// CARTINHA

const apology = `Meu amor, queria te pedir desculpas pelo que aconteceu ontem. Eu sei que errei em colocar uma partida na frente de um momento em que vc precisava de mim. Na hora eu não sabia que vc tinha discutido com sua mãe, mas isso não muda o fato de que eu poderia ter feito diferente.

Fico mal de pensar que vc talvez tenha precisado de mim e eu não estava lá. Não quero que vc sinta que não pode contar cmg, muito menos que precise deixar de me chamar por medo de eu não ir. Eu quero ser alguém que vc possa contar, tanto nos momentos bons quanto nos dias difíceis. Sei que só falar não adianta, então quero demonstrar isso nas minhas atitudes também. Me desculpa, meu amor. ❤️`;

// ESTRELAS DO FUNDO

const stars = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "." : "*";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.fontSize = (Math.random() * 8 + 5) + "px";

    stars.appendChild(star);
}

// TAMANHO DO CANVAS

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    width = rect.width;
    height = rect.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (currentArtwork !== -1) {
        createArtwork(currentArtwork, false);
    }
}

window.addEventListener("resize", resizeCanvas);

// CANVAS AUXILIAR PARA DESENHAR AS FORMAS

function createDrawing(index) {
    const off = document.createElement("canvas");

    off.width = 600;
    off.height = 420;

    const c = off.getContext("2d");

    c.clearRect(0, 0, 600, 420);

    if (index === 0) drawHelloKitty(c);
    if (index === 1) drawRose(c);
    if (index === 2) drawBears(c);

    return c.getImageData(0, 0, 600, 420);
}

// HELLO KITTY

function drawHelloKitty(c) {
    c.save();
    c.translate(300, 200);

    // Orelhas e cabeça
    c.fillStyle = "#fff1f5";

    c.beginPath();
    c.moveTo(-112, -60);
    c.lineTo(-140, -137);
    c.lineTo(-48, -106);
    c.quadraticCurveTo(0, -125, 48, -106);
    c.lineTo(140, -137);
    c.lineTo(112, -60);
    c.quadraticCurveTo(155, 5, 112, 65);
    c.quadraticCurveTo(70, 105, 0, 105);
    c.quadraticCurveTo(-70, 105, -112, 65);
    c.quadraticCurveTo(-155, 5, -112, -60);
    c.fill();

    // Laço
    c.fillStyle = "#ff3974";

    c.beginPath();
    c.ellipse(-78, -104, 37, 24, -0.5, 0, Math.PI * 2);
    c.fill();

    c.beginPath();
    c.ellipse(-25, -104, 37, 24, 0.5, 0, Math.PI * 2);
    c.fill();

    c.beginPath();
    c.arc(-52, -104, 12, 0, Math.PI * 2);
    c.fill();

    // Olhos
    c.fillStyle = "#171729";

    c.beginPath();
    c.ellipse(-52, -8, 7, 13, 0, 0, Math.PI * 2);
    c.fill();

    c.beginPath();
    c.ellipse(52, -8, 7, 13, 0, 0, Math.PI * 2);
    c.fill();

    // Nariz
    c.fillStyle = "#ffbf39";

    c.beginPath();
    c.ellipse(0, 18, 10, 7, 0, 0, Math.PI * 2);
    c.fill();

    // Bigodes
    c.strokeStyle = "#f6dce6";
    c.lineWidth = 4;

    for (let side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            c.beginPath();
            c.moveTo(side * 75, 12 + i * 14);
            c.lineTo(side * (135 + i * 4), -2 + i * 23);
            c.stroke();
        }
    }

    // Corpo
    c.fillStyle = "#fff1f5";
    c.beginPath();
    c.ellipse(0, 150, 72, 62, 0, 0, Math.PI * 2);
    c.fill();

    // Coração
    drawHeartShape(c, 0, 145, 48, "#ff255c");

    c.restore();
}

// CORAÇÃO

function drawHeartShape(c, x, y, size, color) {
    c.save();
    c.translate(x, y);
    c.scale(size / 100, size / 100);

    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, 85);
    c.bezierCurveTo(-110, 10, -75, -55, -30, -38);
    c.bezierCurveTo(-10, -30, 0, -10, 0, -10);
    c.bezierCurveTo(0, -10, 10, -30, 30, -38);
    c.bezierCurveTo(75, -55, 110, 10, 0, 85);
    c.fill();

    c.restore();
}

// ROSA

function drawRose(c) {
    c.save();
    c.translate(300, 210);

    // Haste
    c.strokeStyle = "#43c982";
    c.lineWidth = 12;
    c.lineCap = "round";

    c.beginPath();
    c.moveTo(0, 40);
    c.quadraticCurveTo(30, 125, -5, 195);
    c.stroke();

    // Folhas
    c.fillStyle = "#32bd78";

    c.beginPath();
    c.moveTo(0, 100);
    c.quadraticCurveTo(-100, 55, -105, 115);
    c.quadraticCurveTo(-55, 155, 0, 100);
    c.fill();

    c.beginPath();
    c.moveTo(0, 140);
    c.quadraticCurveTo(95, 85, 100, 145);
    c.quadraticCurveTo(55, 175, 0, 140);
    c.fill();

    // Pétalas externas
    c.fillStyle = "#e91e55";

    for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;

        c.save();
        c.rotate(angle);

        c.beginPath();
        c.ellipse(0, -55, 38, 75, 0, 0, Math.PI * 2);
        c.fill();

        c.restore();
    }

    // Pétalas internas
    c.fillStyle = "#ff527e";

    for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;

        c.save();
        c.rotate(angle);

        c.beginPath();
        c.ellipse(0, -28, 25, 48, 0, 0, Math.PI * 2);
        c.fill();

        c.restore();
    }

    c.fillStyle = "#ffb0c4";
    c.beginPath();
    c.arc(0, 0, 19, 0, Math.PI * 2);
    c.fill();

    c.restore();
}

// DOIS URSINHOS

function drawBears(c) {
    c.save();
    c.translate(300, 210);

    function bear(x, color, heartColor) {
        c.save();
        c.translate(x, 0);

        // Orelhas
        c.fillStyle = color;

        c.beginPath();
        c.arc(-52, -82, 30, 0, Math.PI * 2);
        c.arc(52, -82, 30, 0, Math.PI * 2);
        c.fill();

        // Cabeça
        c.beginPath();
        c.ellipse(0, -55, 78, 75, 0, 0, Math.PI * 2);
        c.fill();

        // Focinho
        c.fillStyle = "#ffe3c9";

        c.beginPath();
        c.ellipse(0, -25, 35, 27, 0, 0, Math.PI * 2);
        c.fill();

        // Olhos
        c.fillStyle = "#29202a";

        c.beginPath();
        c.arc(-25, -62, 6, 0, Math.PI * 2);
        c.arc(25, -62, 6, 0, Math.PI * 2);
        c.fill();

        // Nariz
        c.beginPath();
        c.arc(0, -34, 7, 0, Math.PI * 2);
        c.fill();

        // Corpo
        c.fillStyle = color;

        c.beginPath();
        c.ellipse(0, 75, 68, 85, 0, 0, Math.PI * 2);
        c.fill();

        // Barriga
        c.fillStyle = "#ffe3c9";

        c.beginPath();
        c.ellipse(0, 85, 38, 49, 0, 0, Math.PI * 2);
        c.fill();

        // Braços
        c.fillStyle = color;

        c.beginPath();
        c.ellipse(55, 35, 22, 49, -0.5, 0, Math.PI * 2);
        c.fill();

        c.restore();
    }

    bear(-75, "#dca77b");
    bear(75, "#f0c1d1");

    drawHeartShape(c, 0, 35, 34, "#ff3974");

    c.restore();
}

// EXTRAIR PARTÍCULAS DA IMAGEM

function getTargets(index) {
    const image = createDrawing(index);

    const targets = [];
    const step = 5;

    for (let y = 0; y < 420; y += step) {
        for (let x = 0; x < 600; x += step) {

            const pos = (y * 600 + x) * 4;
            const alpha = image.data[pos + 3];

            if (alpha > 100) {
                targets.push({
                    x: x,
                    y: y,
                    r: image.data[pos],
                    g: image.data[pos + 1],
                    b: image.data[pos + 2]
                });
            }
        }
    }

    return targets;
}

// CRIAR PARTÍCULAS

function createArtwork(index, transition = true) {
    currentArtwork = index;

    const targets = getTargets(index);

    const scale = Math.min(width / 650, height / 390);
    const offsetX = (width - 600 * scale) / 2;
    const offsetY = (height - 420 * scale) / 2;

    particles = targets.map(target => {

        const tx = offsetX + target.x * scale;
        const ty = offsetY + target.y * scale;

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * Math.max(width, height);

        return {
            x: transition ? width / 2 + Math.cos(angle) * distance : tx,
            y: transition ? height / 2 + Math.sin(angle) * distance : ty,
            tx,
            ty,
            r: target.r,
            g: target.g,
            b: target.b,
            size: 0.8 + Math.random() * 1.6,
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.2
        };
    });

    ambient = [];

    for (let i = 0; i < 65; i++) {
        ambient.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.4,
            alpha: Math.random() * 0.5 + 0.1,
            phase: Math.random() * Math.PI * 2
        });
    }

    if (!animationId) {
        lastTime = 0;
        animationId = requestAnimationFrame(animate);
    }
}

// ANIMAÇÃO

function animate(timestamp) {
    animationId = requestAnimationFrame(animate);

    const delta = lastTime ? Math.min((timestamp - lastTime) / 16.67, 2) : 1;
    lastTime = timestamp;

    ctx.clearRect(0, 0, width, height);

    // Partículas de fundo
    for (const p of ambient) {
        p.phase += 0.025 * delta;

        ctx.beginPath();
        ctx.arc(
            p.x,
            p.y + Math.sin(p.phase) * 3,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(90,145,255,${p.alpha})`;
        ctx.fill();
    }

    // Partículas do desenho
    for (const p of particles) {

        p.phase += 0.035 * delta;

        p.x += (p.tx - p.x) * 0.075 * delta;
        p.y += (p.ty - p.y) * 0.075 * delta;

        const pulse = Math.sin(p.phase) * 0.5 + 0.5;
        const glow = 0.65 + pulse * 0.35;

        const x = p.x;
        const y = p.y + Math.sin(p.phase * p.speed) * 0.65;

        ctx.beginPath();
        ctx.arc(x, y, p.size * (0.8 + pulse * 0.25), 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${glow})`;
        ctx.shadowBlur = 5;
        ctx.shadowColor = `rgb(${p.r},${p.g},${p.b})`;
        ctx.fill();
    }

    ctx.shadowBlur = 0;
}

// CARTINHA

function typeLetter(text) {
    currentArtwork = -1;
    particles = [];
    ambient = [];

    screenContent.classList.remove("art-mode");

    message.classList.add("letter");
    message.textContent = "";

    let position = 0;
    const current = ++typingId;

    function write() {
        if (current !== typingId) return;

        if (position < text.length) {
            message.textContent += text[position];
            position++;

            const character = text[position - 1];
            setTimeout(write, character === "\n" ? 110 : 24);
        }
    }

    write();
}

let typingId = 0;

// ABRIR OS ESPAÇOS

doors.forEach(door => {

    door.addEventListener("click", () => {

        const index = Number(door.dataset.index);

        doors.forEach(item => item.classList.remove("active"));
        door.classList.add("active");

        if (index === 3) {
            typeLetter(apology);
        } else {

            typingId++;

            screenContent.classList.add("art-mode");
            message.classList.remove("letter");

            if (canvas.getBoundingClientRect().width === 0) {
                requestAnimationFrame(() => {
                    resizeCanvas();
                    createArtwork(index);
                });
            } else {
                createArtwork(index);
            }
        }

        if (window.innerWidth < 600) {
            document.querySelector(".screen").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });

});

// PRIMEIRO AJUSTE DO CANVAS

window.addEventListener("load", () => {
    resizeCanvas();
});

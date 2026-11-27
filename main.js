// ============================================================================
// ZOMBI OMON QOLISH: BO'RILAR, STALBALAR, YOMG'IR & QOR (TO'LIQ MOTOR LOGIKASI)
// ============================================================================

// --- 1. OVOZ TIZIMI (Web Audio API - Barcha tovushlar sof kodda sintezlanadi) ---
class SoundSystem {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playKnifeSlash() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
        this.playNoise(0.05, 0.3);
    }

    playAxeCleave() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.18);

        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
        this.playNoise(0.12, 0.6);
    }

    playPistol() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);

        gain.gain.setValueAtTime(0.7, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
        this.playNoise(0.06, 0.4);
    }

    playShotgun() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.22);

        gain.gain.setValueAtTime(0.9, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
        this.playNoise(0.18, 0.7);
    }

    playRifle() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.08);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
        this.playNoise(0.05, 0.4);
    }

    playMinigun() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.05);

        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
        this.playNoise(0.03, 0.3);
    }

    playBarrierZap() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(900, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playWolfBite() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.12);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
        this.playNoise(0.06, 0.4);
    }

    playWolfHowl() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(560, now + 0.6);
        osc.frequency.linearRampToValueAtTime(420, now + 1.2);
        osc.frequency.exponentialRampToValueAtTime(200, now + 1.8);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 1.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.8);
    }

    playNoise(duration, volume) {
        if (!this.ctx) return;
        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        noise.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start();
    }

    playZombieHit() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
    }

    playZombieDeath() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80, now);
        osc.frequency.exponentialRampToValueAtTime(20, now + 0.3);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
    }

    playChestOpen() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        [440, 554, 659, 880].forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0, now + idx * 0.07);
            gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.07 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.07 + 0.22);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.07);
            osc.stop(now + idx * 0.07 + 0.25);
        });
    }

    playSiren() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.linearRampToValueAtTime(850, now + 0.5);
        osc.frequency.linearRampToValueAtTime(400, now + 1.0);
        osc.frequency.linearRampToValueAtTime(850, now + 1.5);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 2.0);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 2.0);
    }

    playPlayerHurt() {
        if (this.muted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.2);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    }
}

const sounds = new SoundSystem();

// --- 2. O'YIN DUNYOSI VA ASOSIY SOZLAMALAR ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const minimapCanvas = document.getElementById('minimapCanvas');
const mCtx = minimapCanvas.getContext('2d');

const WORLD_WIDTH = 4000;
const WORLD_HEIGHT = 4000;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// O'yin Holati
const GameState = {
    day: 1,
    timeOfDay: 0, // 0..100 (0..50 = Kunduz, 50..60 = Oqshom, 60..100 = Tun)
    isNight: false,
    dayDuration: 55,
    nightDuration: 40,
    fuel: 100,
    kills: 0,
    chestsOpened: 0,
    screenShake: 0,
    gameOver: false,
    paused: true,
    isSafe: true,
    lampsOn: false
};

// Kamera
const camera = {
    x: 2000,
    y: 2000,
    targetX: 2000,
    targetY: 2000,
    lerp: 0.1
};

// O'yinchi
const player = {
    id: 'player_main',
    name: 'Siz (VIP)',
    x: 2000,
    y: 2000,
    radius: 20,
    angle: 0,
    speed: 4.2,
    sprintSpeed: 7.2,
    hp: 150,
    maxHp: 150,
    stamina: 100,
    maxStamina: 100,
    selectedWeapon: 0,
    weapons: [
        { name: "Pichoq", type: "melee", range: 75, arc: 1.4, damage: 55, rate: 160, lastFired: 0 },
        { name: "Bolta", type: "melee", range: 105, arc: 2.2, damage: 140, rate: 380, lastFired: 0 },
        { name: "Pistolet", type: "gun", damage: 45, rate: 170, lastFired: 0, speed: 18, range: 700 },
        { name: "Shotgun", type: "shotgun", damage: 24, rate: 390, lastFired: 0, speed: 16, range: 480, pellets: 8, spread: 0.4 },
        { name: "AK-47", type: "gun", damage: 48, rate: 85, lastFired: 0, speed: 20, range: 800 },
        { name: "Minigun", type: "minigun", damage: 42, rate: 50, lastFired: 0, speed: 22, range: 850 }
    ]
};

// Qarargoh va O'chmas Olov Himoya Halqasi (Markazda: 2000, 2000)
const baseCamp = {
    x: 2000,
    y: 2000,
    radius: 280,
    firePart: { x: 2000, y: 2000, radius: 45 }
};

// 30+ TA TASHLANDIQ UYLAR
const houses = [];
function generateHouses() {
    houses.length = 0;
    const sectors = [
        { cx: 1000, cy: 1000, count: 6 },
        { cx: 3000, cy: 1000, count: 6 },
        { cx: 1000, cy: 3000, count: 6 },
        { cx: 3000, cy: 3000, count: 6 },
        { cx: 2000, cy: 900,  count: 4 },
        { cx: 2000, cy: 3100, count: 4 }
    ];

    let houseId = 1;
    sectors.forEach(sec => {
        for (let i = 0; i < sec.count; i++) {
            const angle = (i / sec.count) * Math.PI * 2 + Math.random() * 0.3;
            const dist = 180 + Math.random() * 320;
            const hx = Math.round(sec.cx + Math.cos(angle) * dist);
            const hy = Math.round(sec.cy + Math.sin(angle) * dist);
            const hw = 220 + Math.floor(Math.random() * 90);
            const hh = 180 + Math.floor(Math.random() * 80);

            houses.push({
                id: houseId++,
                x: hx,
                y: hy,
                w: hw,
                h: hh,
                chest: {
                    x: hx + 40 + Math.floor(Math.random() * (hw - 80)),
                    y: hy + 40 + Math.floor(Math.random() * (hh - 80)),
                    opened: false
                },
                roofAlpha: 1
            });
        }
    });
}
generateHouses();

// KO'CHA STALBALARI (HAR 120-140 METRDA BIR CHIZIQ BO'YLAB STALBALAR)
const lampPoles = [];
function generateLampPoles() {
    lampPoles.length = 0;
    // Asosiy ko'chalar bo'ylab
    const roadsX = [1880, 2120, 880, 1120, 2880, 3120];
    const roadsY = [1880, 2120, 880, 1120, 2880, 3120];

    // Gorizontal yo'llar bo'ylab stalbalar
    for (const ry of [1880, 2120]) {
        for (let rx = 100; rx <= 3900; rx += 140) {
            lampPoles.push({ x: rx, y: ry, radius: 170, lightColor: "#ffeaa7" });
        }
    }
    // Vertikal yo'llar bo'ylab stalbalar
    for (const rx of [1880, 2120]) {
        for (let ry = 100; ry <= 3900; ry += 140) {
            lampPoles.push({ x: rx, y: ry, radius: 170, lightColor: "#ffeaa7" });
        }
    }
    // Kichik tuman yo'llari
    for (let rx = 500; rx <= 3500; rx += 250) {
        lampPoles.push({ x: rx, y: 900, radius: 160, lightColor: "#ffeaa7" });
        lampPoles.push({ x: rx, y: 3100, radius: 160, lightColor: "#ffeaa7" });
    }
}
generateLampPoles();

// YIRTQICH BO'RILAR RO'YXATI
let wolves = [];

function populateWolves() {
    wolves.length = 0;
    // 1. Har bir uy ichida qonxo'r qo'riqchi bo'rilar (Uydan chiqa olmaydi!)
    houses.forEach(h => {
        const wolfCount = 1 + (Math.random() < 0.4 ? 1 : 0);
        for (let i = 0; i < wolfCount; i++) {
            wolves.push({
                id: 'wolf_house_' + h.id + '_' + i,
                isHouseWolf: true,
                house: h,
                x: h.x + 35 + Math.random() * (h.w - 70),
                y: h.y + 35 + Math.random() * (h.h - 70),
                vx: 0,
                vy: 0,
                radius: 14,
                angle: Math.random() * Math.PI * 2,
                speed: 4.4,
                hp: 90,
                maxHp: 90,
                damage: 16,
                lastAttack: 0,
                isBiting: 0,
                color: "#4b4b4b"
            });
        }
    });

    // 2. Ko'chalarda aylanib yuruvchi bo'rilar
    for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = baseCamp.radius + 400 + Math.random() * 1100;
        wolves.push({
            id: 'wolf_street_' + i,
            isHouseWolf: false,
            house: null,
            x: baseCamp.x + Math.cos(angle) * dist,
            y: baseCamp.y + Math.sin(angle) * dist,
            vx: 0,
            vy: 0,
            radius: 14,
            angle: angle,
            speed: 4.8,
            hp: 80,
            maxHp: 80,
            damage: 14,
            lastAttack: 0,
            isBiting: 0,
            color: "#57606f"
        });
    }
}
populateWolves();

// OB-HAVO TIZIMI (YOMG'IR VA QOR)
const weather = {
    rainDrops: [],
    snowFlakes: [],
    splashes: []
};

function initWeather() {
    weather.rainDrops.length = 0;
    weather.snowFlakes.length = 0;

    // 160 ta yomg'ir tomchilari
    for (let i = 0; i < 160; i++) {
        weather.rainDrops.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: 3 + Math.random() * 2,
            vy: 16 + Math.random() * 6,
            len: 14 + Math.random() * 10,
            alpha: 0.4 + Math.random() * 0.4
        });
    }

    // 90 ta mayin qor parchalari
    for (let i = 0; i < 90; i++) {
        weather.snowFlakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: 1.5 + Math.random() * 3,
            speed: 1.2 + Math.random() * 2,
            swing: Math.random() * Math.PI * 2,
            swingSpeed: 0.02 + Math.random() * 0.03,
            alpha: 0.5 + Math.random() * 0.5
        });
    }
}
initWeather();
window.addEventListener('resize', initWeather);

// Bot Do'stlar Ro'yxati
let bots = [];
const botNames = ["Jasur (Bot)", "Sardor (Bot)", "Rustam (Bot)", "Temur (Bot)", "Bobur (Bot)", "Ali (Bot)"];

// O'yin Ro'yxatlari
let zombies = [];
let bullets = [];
let particles = [];
let bloodSplats = [];
let floatingTexts = [];
let meleeSlashes = [];

// Klaviatura va Sichqoncha nazorati
const keys = {};
const mouse = { x: 0, y: 0, worldX: 0, worldY: 0, isDown: false };

window.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
    keys[e.code] = true;

    for (let i = 0; i < 6; i++) {
        if (e.key === `${i + 1}`) selectWeapon(i);
    }
    if (e.key.toLowerCase() === 'b') {
        spawnCompanionBot();
    }
    if (e.key.toLowerCase() === 'e') {
        handleInteraction();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
    keys[e.code] = false;
});

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
        mouse.isDown = true;
        sounds.init();
    }
});

window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.isDown = false;
});

// UI Elementlari
const dayNumberEl = document.getElementById('day-number');
const cycleStatusEl = document.getElementById('cycle-status');
const cycleTimerEl = document.getElementById('cycle-timer');
const cycleProgressEl = document.getElementById('cycle-progress');
const safezoneIndicatorEl = document.getElementById('safezone-indicator');
const safezoneTextEl = document.getElementById('safezone-text');
const safezoneIconEl = document.getElementById('safezone-icon');
const hpBarEl = document.getElementById('hp-bar');
const hpTextEl = document.getElementById('hp-text');
const staminaBarEl = document.getElementById('stamina-bar');
const staminaTextEl = document.getElementById('stamina-text');
const interactionPromptEl = document.getElementById('interaction-prompt');
const interactionTextEl = document.getElementById('interaction-text');
const bannerNotificationEl = document.getElementById('banner-notification');
const bannerTitleEl = document.getElementById('banner-title');
const bannerSubtitleEl = document.getElementById('banner-subtitle');
const toastContainerEl = document.getElementById('toast-container');
const startModalEl = document.getElementById('start-modal');
const gameOverModalEl = document.getElementById('game-over-modal');
const btnStartEl = document.getElementById('btn-start');
const btnRestartEl = document.getElementById('btn-restart');
const btnAddBotEl = document.getElementById('btn-add-bot');
const botCountEl = document.getElementById('bot-count');
const btnMultiplayerEl = document.getElementById('btn-multiplayer');
const mpModalEl = document.getElementById('multiplayer-modal');
const btnCloseMpEl = document.getElementById('btn-close-mp');
const myPeerIdEl = document.getElementById('my-peer-id');
const btnCopyCodeEl = document.getElementById('btn-copy-code');
const joinPeerIdInput = document.getElementById('join-peer-id');
const btnJoinRoomEl = document.getElementById('btn-join-room');
const mpStatusEl = document.getElementById('mp-connection-status');
const mpStatusTextEl = document.getElementById('mp-status-text');

// MOBIL BOSHQARUV (TOUCH JOYSTICK & BUTTONS)
const joystickZoneLeft = document.getElementById('joystick-zone-left');
const joystickBaseMove = document.getElementById('joystick-base-move');
const joystickStickMove = document.getElementById('joystick-stick-move');
const btnMobileAttack = document.getElementById('btn-mobile-attack');
const mobWepBtns = document.querySelectorAll('.mob-wep-btn');

let touchMoveVector = { x: 0, y: 0 };
let isTouchMoving = false;
let touchMoveId = null;
let joystickCenter = { x: 0, y: 0 };

function initMobileControls() {
    if (!joystickZoneLeft) return;

    joystickZoneLeft.addEventListener('touchstart', (e) => {
        e.preventDefault();
        sounds.init();
        const touch = e.changedTouches[0];
        touchMoveId = touch.identifier;
        const rect = joystickBaseMove.getBoundingClientRect();
        joystickCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        updateJoystickStick(touch.clientX, touch.clientY);
        isTouchMoving = true;
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
        if (!isTouchMoving) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            const touch = e.changedTouches[i];
            if (touch.identifier === touchMoveId) {
                updateJoystickStick(touch.clientX, touch.clientY);
                break;
            }
        }
    }, { passive: false });

    const endTouchMove = (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i].identifier === touchMoveId) {
                isTouchMoving = false;
                touchMoveId = null;
                touchMoveVector = { x: 0, y: 0 };
                joystickStickMove.style.transform = `translate(-50%, -50%)`;
                break;
            }
        }
    };
    window.addEventListener('touchend', endTouchMove);
    window.addEventListener('touchcancel', endTouchMove);

    function updateJoystickStick(cx, cy) {
        const dx = cx - joystickCenter.x;
        const dy = cy - joystickCenter.y;
        const dist = Math.hypot(dx, dy);
        const maxRadius = 45;

        if (dist === 0) {
            touchMoveVector = { x: 0, y: 0 };
            joystickStickMove.style.transform = `translate(-50%, -50%)`;
        } else {
            const clampedDist = Math.min(dist, maxRadius);
            const nx = dx / dist;
            const ny = dy / dist;
            touchMoveVector = { x: nx * (clampedDist / maxRadius), y: ny * (clampedDist / maxRadius) };
            joystickStickMove.style.transform = `translate(calc(-50% + ${nx * clampedDist}px), calc(-50% + ${ny * clampedDist}px))`;
            player.angle = Math.atan2(ny, nx);
        }
    }

    btnMobileAttack.addEventListener('touchstart', (e) => {
        e.preventDefault();
        sounds.init();
        mouse.isDown = true;
    }, { passive: false });

    btnMobileAttack.addEventListener('touchend', (e) => {
        e.preventDefault();
        mouse.isDown = false;
    }, { passive: false });

    mobWepBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const wepIdx = parseInt(btn.getAttribute('data-wep'), 10);
            selectWeapon(wepIdx);
        });
    });
}
initMobileControls();

// MULTIPLAYER (WEBRTC PEERJS)
let peer = null;
let mpConnection = null;
let remotePlayers = {};

function initMultiplayer() {
    try {
        if (typeof Peer !== 'undefined') {
            peer = new Peer('surv-' + Math.floor(1000 + Math.random() * 9000), { debug: 1 });
            peer.on('open', (id) => {
                myPeerIdEl.textContent = id;
                mpStatusEl.textContent = `Xona faol! Kodingiz: ${id}`;
            });
            peer.on('connection', (conn) => {
                setupConnection(conn);
                showToast("🎉 Do'stingiz xonaga ulandi!");
            });
        }
    } catch (e) {
        console.warn("PeerJS init exception:", e);
    }
}

function setupConnection(conn) {
    mpConnection = conn;
    mpStatusEl.textContent = "Bog'lanish o'rnatildi! O'yin sinxronlanmoqda...";
    mpStatusTextEl.textContent = "Do'stingiz Ulandi!";

    conn.on('data', (data) => {
        if (data.type === 'player_update') {
            remotePlayers[data.id] = data;
        } else if (data.type === 'attack_event') {
            createMeleeSlash(data.x, data.y, data.angle, data.range, data.arc, data.isAxe);
        }
    });

    conn.on('close', () => {
        showToast("Do'stingiz o'yindan chiqdi.");
        remotePlayers = {};
        mpStatusTextEl.textContent = "Do'stlar Bilan";
    });
}

btnMultiplayerEl.addEventListener('click', () => {
    mpModalEl.classList.remove('hidden');
    if (!peer) initMultiplayer();
});
btnCloseMpEl.addEventListener('click', () => {
    mpModalEl.classList.add('hidden');
});
btnCopyCodeEl.addEventListener('click', () => {
    const code = myPeerIdEl.textContent;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => showToast("Xona kodi nusxalandi!"));
    } else {
        showToast(`Kodingiz: ${code}`);
    }
});
btnJoinRoomEl.addEventListener('click', () => {
    const targetId = joinPeerIdInput.value.trim();
    if (targetId && peer) {
        mpStatusEl.textContent = "Xonaga ulanilmoqda...";
        const conn = peer.connect(targetId);
        conn.on('open', () => {
            setupConnection(conn);
            showToast("🎉 Xonaga muvaffaqiyatli ulandingiz!");
            mpModalEl.classList.add('hidden');
        });
    }
});

// LOGIKA VA FUNKSIYALAR
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainerEl.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3200);
}

function showBanner(title, subtitle, isNight = false) {
    bannerTitleEl.textContent = title;
    bannerSubtitleEl.textContent = subtitle;
    bannerTitleEl.style.color = isNight ? '#ff4757' : '#ffd700';
    bannerNotificationEl.classList.remove('hidden');
    setTimeout(() => { bannerNotificationEl.classList.add('hidden'); }, 4000);
}

function selectWeapon(index) {
    if (index >= 0 && index < player.weapons.length) {
        player.selectedWeapon = index;
        updateWeaponHUD();
        sounds.playPistol();
    }
}

function updateWeaponHUD() {
    for (let i = 0; i < 6; i++) {
        const slotEl = document.getElementById(`slot-${i}`);
        if (slotEl) {
            slotEl.classList.toggle('active', i === player.selectedWeapon);
        }
    }
    mobWepBtns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === player.selectedWeapon);
    });
}

function handleInteraction() {
    for (const house of houses) {
        const d = Math.hypot(player.x - house.chest.x, player.y - house.chest.y);
        if (d < 70) {
            if (!house.chest.opened) {
                house.chest.opened = true;
                GameState.chestsOpened++;
                sounds.playChestOpen();
                player.hp = Math.min(player.maxHp, player.hp + 60);
                showToast("✨ VIP SANDIQ OCHILDI! Salomatlik tiklandi (+60 HP)!");
                floatingTexts.push({ text: "+60 HP (VIP)", x: house.chest.x, y: house.chest.y - 20, color: "#ffd700", life: 70 });
                createFireBurst(house.chest.x, house.chest.y);
                updateHUD();
                return;
            } else {
                showToast("Bu sandiq allaqachon ochilgan!");
                return;
            }
        }
    }
}

function spawnCompanionBot() {
    if (bots.length >= 6) {
        showToast("Maksimal 6 ta bot qo'shilgan!");
        return;
    }
    const name = botNames[bots.length % botNames.length];
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 40;

    bots.push({
        id: 'bot_' + Date.now() + Math.random(),
        name: name,
        x: player.x + Math.cos(angle) * dist,
        y: player.y + Math.sin(angle) * dist,
        radius: 18,
        angle: 0,
        speed: 3.8,
        hp: 120,
        maxHp: 120,
        weaponIdx: Math.floor(Math.random() * 6),
        lastFired: 0
    });

    botCountEl.textContent = bots.length;
    sounds.playPistol();
    showToast(`🤖 Yangi bot do'st ${name} qo'shildi!`);
}

function spawnZombie(type = 'walker', x = null, y = null) {
    const dayMult = 1 + (GameState.day - 1) * 0.22;
    const speedMult = 1 + (GameState.day - 1) * 0.07;

    let posX = x;
    let posY = y;
    if (posX === null || posY === null) {
        const angle = Math.random() * Math.PI * 2;
        const dist = baseCamp.radius + 500 + Math.random() * 900;
        posX = baseCamp.x + Math.cos(angle) * dist;
        posY = baseCamp.y + Math.sin(angle) * dist;
    }

    let hp = 75 * dayMult;
    let speed = (2.2 + Math.random() * 0.7) * speedMult;
    let radius = 16;
    let color = "#2ed573";
    let damage = 12 + GameState.day * 2;

    if (type === 'runner') {
        hp = 50 * dayMult;
        speed = (3.7 + Math.random() * 0.7) * speedMult;
        radius = 14;
        color = "#ff4757";
        damage = 10 + GameState.day * 2;
    } else if (type === 'brute') {
        hp = 230 * dayMult;
        speed = (1.5 + Math.random() * 0.4) * speedMult;
        radius = 24;
        color = "#9b59b6";
        damage = 25 + GameState.day * 3;
    }

    zombies.push({
        x: posX,
        y: posY,
        vx: 0,
        vy: 0,
        type: type,
        radius: radius,
        hp: hp,
        maxHp: hp,
        speed: speed,
        damage: damage,
        color: color,
        lastAttack: 0
    });
}

function populateHouseZombies() {
    houses.forEach(house => {
        const count = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
            const zx = house.x + 35 + Math.random() * (house.w - 70);
            const zy = house.y + 35 + Math.random() * (house.h - 70);
            spawnZombie(Math.random() < 0.35 ? 'runner' : 'walker', zx, zy);
        }
    });
}

function executeAttack(attacker, isBot = false) {
    const wep = attacker.weapons ? attacker.weapons[attacker.selectedWeapon] : player.weapons[attacker.weaponIdx || 0];
    const now = Date.now();

    if (now - wep.lastFired < wep.rate) return;
    wep.lastFired = now;

    const angle = attacker.angle;
    const startX = attacker.x + Math.cos(angle) * (attacker.radius + 8);
    const startY = attacker.y + Math.sin(angle) * (attacker.radius + 8);

    if (wep.type === "melee") {
        const isAxe = wep.name === "Bolta";
        if (isAxe) {
            sounds.playAxeCleave();
            GameState.screenShake = 6;
        } else {
            sounds.playKnifeSlash();
            GameState.screenShake = 3;
        }

        createMeleeSlash(startX, startY, angle, wep.range, wep.arc, isAxe);

        // Zombilarga urilish
        for (let i = zombies.length - 1; i >= 0; i--) {
            const z = zombies[i];
            const dist = Math.hypot(z.x - attacker.x, z.y - attacker.y);
            if (dist < wep.range + z.radius) {
                const zAngle = Math.atan2(z.y - attacker.y, z.x - attacker.x);
                let diff = Math.abs(angle - zAngle);
                while (diff > Math.PI) diff = Math.abs(diff - Math.PI * 2);

                if (diff < wep.arc / 2) {
                    z.hp -= wep.damage;
                    sounds.playZombieHit();
                    createBloodSplatter(z.x, z.y, isAxe ? 12 : 7);
                    z.x += Math.cos(angle) * (isAxe ? 25 : 12);
                    z.y += Math.sin(angle) * (isAxe ? 25 : 12);

                    if (z.hp <= 0) {
                        sounds.playZombieDeath();
                        createBloodSplatter(z.x, z.y, 20);
                        GameState.kills++;
                        zombies.splice(i, 1);
                    }
                }
            }
        }

        // Bo'rilarga urilish
        for (let i = wolves.length - 1; i >= 0; i--) {
            const w = wolves[i];
            const dist = Math.hypot(w.x - attacker.x, w.y - attacker.y);
            if (dist < wep.range + w.radius) {
                const wAngle = Math.atan2(w.y - attacker.y, w.x - attacker.x);
                let diff = Math.abs(angle - wAngle);
                while (diff > Math.PI) diff = Math.abs(diff - Math.PI * 2);

                if (diff < wep.arc / 2) {
                    w.hp -= wep.damage;
                    sounds.playZombieHit();
                    createBloodSplatter(w.x, w.y, isAxe ? 12 : 7);
                    w.x += Math.cos(angle) * (isAxe ? 25 : 12);
                    w.y += Math.sin(angle) * (isAxe ? 25 : 12);

                    if (w.hp <= 0) {
                        sounds.playZombieDeath();
                        createBloodSplatter(w.x, w.y, 16);
                        GameState.kills++;
                        wolves.splice(i, 1);
                    }
                }
            }
        }

        if (mpConnection && !isBot) {
            mpConnection.send({
                type: 'attack_event',
                x: startX,
                y: startY,
                angle: angle,
                range: wep.range,
                arc: wep.arc,
                isAxe: isAxe
            });
        }
    } else if (wep.type === "gun") {
        if (wep.name === "Pistolet") {
            sounds.playPistol();
            GameState.screenShake = 3;
        } else {
            sounds.playRifle();
            GameState.screenShake = 4;
        }
        createMuzzleFlash(startX, startY, angle, 16);
        bullets.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * wep.speed,
            vy: Math.sin(angle) * wep.speed,
            damage: wep.damage,
            range: wep.range,
            traveled: 0,
            color: "#ffd700"
        });
    } else if (wep.type === "shotgun") {
        sounds.playShotgun();
        GameState.screenShake = 8;
        createMuzzleFlash(startX, startY, angle, 24);
        for (let i = 0; i < wep.pellets; i++) {
            const spread = (Math.random() - 0.5) * wep.spread;
            bullets.push({
                x: startX,
                y: startY,
                vx: Math.cos(angle + spread) * (wep.speed + Math.random() * 2),
                vy: Math.sin(angle + spread) * (wep.speed + Math.random() * 2),
                damage: wep.damage,
                range: wep.range,
                traveled: 0,
                color: "#ff9f43"
            });
        }
    } else if (wep.type === "minigun") {
        sounds.playMinigun();
        GameState.screenShake = 5;
        const spread = (Math.random() - 0.5) * 0.15;
        createMuzzleFlash(startX, startY, angle, 22);
        bullets.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle + spread) * wep.speed,
            vy: Math.sin(angle + spread) * wep.speed,
            damage: wep.damage,
            range: wep.range,
            traveled: 0,
            color: "#ff5252"
        });
    }
}

function createMeleeSlash(x, y, angle, range, arc, isAxe) {
    meleeSlashes.push({ x, y, angle, range, arc, isAxe, life: 8, maxLife: 8 });
}

function createMuzzleFlash(x, y, angle, size = 16) {
    particles.push({
        x, y,
        vx: Math.cos(angle) * 3,
        vy: Math.sin(angle) * 3,
        radius: size,
        color: "#ffeaa7",
        alpha: 1,
        decay: 0.2
    });
}

function createBloodSplatter(x, y, count = 8) {
    bloodSplats.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        radius: 6 + Math.random() * 10,
        color: "#8b0000",
        alpha: 0.75
    });

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 5;
        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: 3 + Math.random() * 3,
            color: "#c0392b",
            alpha: 1,
            decay: 0.05
        });
    }
}

function createFireBurst(x, y) {
    for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4;
        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1,
            radius: 4 + Math.random() * 5,
            color: Math.random() < 0.5 ? "#ffd700" : "#ff5252",
            alpha: 1,
            decay: 0.04
        });
    }
}

function createBarrierSpark(x, y) {
    for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 2 + Math.random() * 3;
        particles.push({
            x, y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            radius: 3 + Math.random() * 2,
            color: "#00d2d3",
            alpha: 1,
            decay: 0.08
        });
    }
}

// ASOSIY YANGILANISH (UPDATE SIKLI)
let lastTime = performance.now();
let dayTimer = 0;

function update(dt) {
    if (GameState.gameOver || GameState.paused) return;

    // 1. Vaqt va Kun/Tun tizimi
    dayTimer += dt;
    const totalCycle = GameState.dayDuration + GameState.nightDuration;
    const cyclePos = dayTimer % totalCycle;

    if (cyclePos < GameState.dayDuration) {
        // Kunduz
        if (GameState.isNight) {
            GameState.isNight = false;
            GameState.day++;
            showBanner(`${GameState.day}-KUN BOSHLANDI!`, "Tun tugadi. 30+ uylarni qidiring va bo'rilardan ehtiyot bo'ling!");
            houses.forEach(h => h.chest.opened = false);
            showToast("✨ Barcha uylardagi VIP sandiqlar yangilandi!");
        }
        GameState.timeOfDay = (cyclePos / GameState.dayDuration) * 60;
        cycleStatusEl.textContent = `KUNDUZ (${houses.length} Uylar)`;
        cycleStatusEl.className = "status-day";
        cycleTimerEl.textContent = `${Math.ceil(GameState.dayDuration - cyclePos)}s`;
        cycleProgressEl.style.width = `${(cyclePos / GameState.dayDuration) * 100}%`;
    } else {
        // Tun
        const nightPos = cyclePos - GameState.dayDuration;
        if (!GameState.isNight) {
            GameState.isNight = true;
            sounds.playSiren();
            showBanner("TUN TUShDI! STALBALAR YOQILDI!", "Zombilar bostirib kelmoqda! Stalba chiroqlari ostida yuring!", true);
            const hordeCount = 18 + GameState.day * 8;
            for (let i = 0; i < hordeCount; i++) {
                spawnZombie(Math.random() < 0.4 ? 'runner' : Math.random() < 0.15 ? 'brute' : 'walker');
            }
            if (Math.random() < 0.7) sounds.playWolfHowl();
        }
        GameState.timeOfDay = 60 + (nightPos / GameState.nightDuration) * 40;
        cycleStatusEl.textContent = "TUNGI BOSQIN (Stalbalar yonmoqda!)";
        cycleStatusEl.className = "status-night";
        cycleTimerEl.textContent = `${Math.ceil(GameState.nightDuration - nightPos)}s`;
        cycleProgressEl.style.width = `${(nightPos / GameState.nightDuration) * 100}%`;
    }

    // Stalbalar holati (Oqshom va Tunda stalbalar yonadi!)
    GameState.lampsOn = GameState.timeOfDay >= 48;

    // O'chmas Olov
    GameState.fuel = 100;
    for (let i = 0; i < 2; i++) {
        particles.push({
            x: baseCamp.firePart.x + (Math.random() - 0.5) * 25,
            y: baseCamp.firePart.y + (Math.random() - 0.5) * 25,
            vx: (Math.random() - 0.5) * 1.2,
            vy: -Math.random() * 3 - 1,
            radius: 4 + Math.random() * 4,
            color: Math.random() < 0.6 ? "#ffd700" : "#ff5252",
            alpha: 0.9,
            decay: 0.04
        });
    }

    const distToCamp = Math.hypot(player.x - baseCamp.x, player.y - baseCamp.y);
    const wasSafe = GameState.isSafe;
    GameState.isSafe = distToCamp <= baseCamp.radius;

    if (GameState.isSafe) {
        safezoneIndicatorEl.className = 'safe';
        safezoneTextEl.textContent = "OLOV HIMOYASIDASIZ (Zombilar va bo'rilar kira olmaydi!)";
        safezoneIconEl.textContent = "🛡️";
        player.hp = Math.min(player.maxHp, player.hp + dt * 4);
    } else {
        safezoneIndicatorEl.className = 'danger';
        safezoneTextEl.textContent = "XAVFLI HUDUD (Yirtqichlar quvlamoqda!)";
        safezoneIconEl.textContent = "⚔️";
        if (wasSafe) {
            showToast("⚠️ Olov halqasidan chiqdingiz! Yirtqichlar sizni quvlay boshladi!");
        }
    }

    // 2. O'YINCHI HARAKATI
    let moveX = touchMoveVector.x;
    let moveY = touchMoveVector.y;

    if (keys['w'] || keys['keyw'] || keys['arrowup']) moveY -= 1;
    if (keys['s'] || keys['keys'] || keys['arrowdown']) moveY += 1;
    if (keys['a'] || keys['keya'] || keys['arrowleft']) moveX -= 1;
    if (keys['d'] || keys['keyd'] || keys['arrowright']) moveX += 1;

    let currentSpeed = player.speed;
    const isMoving = moveX !== 0 || moveY !== 0;
    const isSprinting = (keys['shift'] || keys['shiftleft']) && player.stamina > 5 && isMoving;

    if (isSprinting) {
        currentSpeed = player.sprintSpeed;
        player.stamina = Math.max(0, player.stamina - dt * 25);
    } else {
        player.stamina = Math.min(player.maxStamina, player.stamina + dt * 15);
    }

    if (moveX !== 0 && moveY !== 0 && !isTouchMoving) {
        moveX *= 0.7071;
        moveY *= 0.7071;
    }

    player.x += moveX * currentSpeed;
    player.y += moveY * currentSpeed;

    player.x = Math.clamp(player.x, 60, WORLD_WIDTH - 60);
    player.y = Math.clamp(player.y, 60, WORLD_HEIGHT - 60);

    if (!isTouchMoving) {
        mouse.worldX = mouse.x + camera.x - canvas.width / 2;
        mouse.worldY = mouse.y + camera.y - canvas.height / 2;
        player.angle = Math.atan2(mouse.worldY - player.y, mouse.worldX - player.x);
    }

    if (mouse.isDown) {
        executeAttack(player);
    }

    // 3. BOT DO'STLAR LOGIKASI
    bots.forEach(bot => {
        const distToPlayer = Math.hypot(player.x - bot.x, player.y - bot.y);
        if (distToPlayer > 80) {
            const followAngle = Math.atan2(player.y - bot.y, player.x - bot.x);
            bot.x += Math.cos(followAngle) * bot.speed;
            bot.y += Math.sin(followAngle) * bot.speed;
        }

        const distToFire = Math.hypot(bot.x - baseCamp.x, bot.y - baseCamp.y);
        if (distToFire <= baseCamp.radius) {
            bot.hp = Math.min(bot.maxHp, bot.hp + dt * 5);
        }

        // Yaqin zombi yoki bo'rini topish
        let target = null;
        let minDist = 380;

        for (const z of zombies) {
            const d = Math.hypot(z.x - bot.x, z.y - bot.y);
            if (d < minDist) { minDist = d; target = z; }
        }
        for (const w of wolves) {
            const d = Math.hypot(w.x - bot.x, w.y - bot.y);
            if (d < minDist) { minDist = d; target = w; }
        }

        if (target) {
            bot.angle = Math.atan2(target.y - bot.y, target.x - bot.x);
            executeAttack(bot, true);
        } else {
            bot.angle = player.angle;
        }
    });

    // 4. BO'RILAR AI VA QOIDALARI:
    // QOIDALAR:
    // a) UY BO'RILARI: "borilar uydan chiqolmasin" -> faqat o'sha uy ichida qoladi!
    //    Uyga odam (o'yinchi yoki bot) kirsa, tishlaydi!
    // b) KO'CHA BO'RILARI: Ko'chalarda tez yuguradi, olov halqasiga kira olmaydi!
    const now = Date.now();
    for (let i = 0; i < wolves.length; i++) {
        const w = wolves[i];

        if (w.isHouseWolf && w.house) {
            // Uy ichidagi bo'ri:
            const h = w.house;
            const isPlayerInHouse = (player.x >= h.x && player.x <= h.x + h.w && player.y >= h.y && player.y <= h.y + h.h);

            // Botlar ham uy ichidami?
            let targetInHouse = isPlayerInHouse ? player : null;
            if (!targetInHouse) {
                for (const b of bots) {
                    if (b.x >= h.x && b.x <= h.x + h.w && b.y >= h.y && b.y <= h.y + h.h) {
                        targetInHouse = b;
                        break;
                    }
                }
            }

            if (targetInHouse) {
                // Odam uyga kirdi! Bo'ri yugurib borib tishlaydi!
                const angle = Math.atan2(targetInHouse.y - w.y, targetInHouse.x - w.x);
                w.angle = angle;
                w.x += Math.cos(angle) * w.speed;
                w.y += Math.sin(angle) * w.speed;

                const dist = Math.hypot(targetInHouse.x - w.x, targetInHouse.y - w.y);
                if (dist < targetInHouse.radius + w.radius) {
                    if (now - w.lastAttack > 800) {
                        w.lastAttack = now;
                        w.isBiting = 15;
                        sounds.playWolfBite();
                        targetInHouse.hp -= w.damage;
                        createBloodSplatter(targetInHouse.x, targetInHouse.y, 7);
                        if (targetInHouse === player) {
                            sounds.playPlayerHurt();
                            GameState.screenShake = 8;
                            showToast("🐺 Uy ichidagi bo'ri sizni tishladi!");
                            if (player.hp <= 0) gameOver();
                        }
                    }
                }
            } else {
                // Uyda hech kim yo'q: uy ichida aylanib yuradi
                if (Math.random() < 0.03) {
                    w.angle = Math.random() * Math.PI * 2;
                }
                w.x += Math.cos(w.angle) * 1.5;
                w.y += Math.sin(w.angle) * 1.5;
            }

            // UYDAN CHIQMASLIK CHEGARASI ("borilar uydan chiqolmasin"):
            w.x = Math.clamp(w.x, h.x + 18, h.x + h.w - 18);
            w.y = Math.clamp(w.y, h.y + 18, h.y + h.h - 18);

        } else {
            // Ko'chadagi erkin bo'ri:
            const distFromFire = Math.hypot(w.x - baseCamp.x, w.y - baseCamp.y);
            const minAllowed = baseCamp.radius + w.radius;

            if (distFromFire < minAllowed) {
                const pushAngle = Math.atan2(w.y - baseCamp.y, w.x - baseCamp.x);
                w.x = baseCamp.x + Math.cos(pushAngle) * (minAllowed + 5);
                w.y = baseCamp.y + Math.sin(pushAngle) * (minAllowed + 5);
                sounds.playBarrierZap();
                createBarrierSpark(w.x, w.y);
            }

            if (!GameState.isSafe) {
                // O'yinchini quvlash
                const angle = Math.atan2(player.y - w.y, player.x - w.x);
                w.angle = angle;
                w.x += Math.cos(angle) * w.speed;
                w.y += Math.sin(angle) * w.speed;

                const dist = Math.hypot(player.x - w.x, player.y - w.y);
                if (dist < player.radius + w.radius && now - w.lastAttack > 800) {
                    w.lastAttack = now;
                    w.isBiting = 15;
                    sounds.playWolfBite();
                    sounds.playPlayerHurt();
                    player.hp -= w.damage;
                    GameState.screenShake = 8;
                    createBloodSplatter(player.x, player.y, 8);
                    if (player.hp <= 0) gameOver();
                }
            } else {
                // Halqa atrofida yoki ko'chada kezish
                if (Math.random() < 0.02) w.angle = Math.random() * Math.PI * 2;
                w.x += Math.cos(w.angle) * 2;
                w.y += Math.sin(w.angle) * 2;
                w.x = Math.clamp(w.x, 80, WORLD_WIDTH - 80);
                w.y = Math.clamp(w.y, 80, WORLD_HEIGHT - 80);
            }
        }

        if (w.isBiting > 0) w.isBiting--;
    }

    // 5. UYLAR ICHIDA BO'LISH (TOMNI SHAFFOF QILISH)
    houses.forEach(house => {
        const inside = (player.x >= house.x && player.x <= house.x + house.w &&
                        player.y >= house.y && player.y <= house.y + house.h);
        const targetAlpha = inside ? 0.15 : 1.0;
        house.roofAlpha += (targetAlpha - house.roofAlpha) * 0.15;
    });

    checkInteractionPrompt();

    // 6. O'QLAR HARAKATI
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        b.traveled += Math.hypot(b.vx, b.vy);

        let hit = false;
        // Zombilarga tegishi
        for (let j = zombies.length - 1; j >= 0; j--) {
            const z = zombies[j];
            if (Math.hypot(b.x - z.x, b.y - z.y) < z.radius + 6) {
                z.hp -= b.damage;
                sounds.playZombieHit();
                createBloodSplatter(b.x, b.y, 6);
                hit = true;
                z.x += (b.vx / 18) * 8;
                z.y += (b.vy / 18) * 8;
                if (z.hp <= 0) {
                    sounds.playZombieDeath();
                    createBloodSplatter(z.x, z.y, 18);
                    GameState.kills++;
                    zombies.splice(j, 1);
                }
                break;
            }
        }

        // Bo'rilarga tegishi
        if (!hit) {
            for (let j = wolves.length - 1; j >= 0; j--) {
                const w = wolves[j];
                if (Math.hypot(b.x - w.x, b.y - w.y) < w.radius + 6) {
                    w.hp -= b.damage;
                    sounds.playZombieHit();
                    createBloodSplatter(b.x, b.y, 6);
                    hit = true;
                    w.x += (b.vx / 18) * 8;
                    w.y += (b.vy / 18) * 8;
                    if (w.hp <= 0) {
                        sounds.playZombieDeath();
                        createBloodSplatter(w.x, w.y, 16);
                        GameState.kills++;
                        wolves.splice(j, 1);
                    }
                    break;
                }
            }
        }

        if (hit || b.traveled >= b.range) {
            bullets.splice(i, 1);
        }
    }

    // 7. ZOMBILAR AI
    for (let i = 0; i < zombies.length; i++) {
        const z = zombies[i];
        const distFromFire = Math.hypot(z.x - baseCamp.x, z.y - baseCamp.y);
        const minAllowedDist = baseCamp.radius + z.radius;

        if (distFromFire < minAllowedDist) {
            const pushAngle = Math.atan2(z.y - baseCamp.y, z.x - baseCamp.x);
            z.x = baseCamp.x + Math.cos(pushAngle) * (minAllowedDist + 6);
            z.y = baseCamp.y + Math.sin(pushAngle) * (minAllowedDist + 6);
            z.vx = 0; z.vy = 0;
            sounds.playBarrierZap();
            createBarrierSpark(z.x, z.y);
        }

        let targetX = null;
        let targetY = null;
        if (!GameState.isSafe) {
            targetX = player.x;
            targetY = player.y;
        } else {
            const wanderAngle = Math.atan2(z.y - baseCamp.y, z.x - baseCamp.x) + 0.015;
            targetX = baseCamp.x + Math.cos(wanderAngle) * (baseCamp.radius + 60);
            targetY = baseCamp.y + Math.sin(wanderAngle) * (baseCamp.radius + 60);
        }

        const angle = Math.atan2(targetY - z.y, targetX - z.x);
        z.vx = Math.cos(angle) * z.speed;
        z.vy = Math.sin(angle) * z.speed;
        z.x += z.vx;
        z.y += z.vy;

        if (!GameState.isSafe) {
            const distToPlayer = Math.hypot(player.x - z.x, player.y - z.y);
            if (distToPlayer < player.radius + z.radius && now - z.lastAttack > 1000) {
                z.lastAttack = now;
                player.hp -= z.damage;
                sounds.playPlayerHurt();
                GameState.screenShake = 10;
                createBloodSplatter(player.x, player.y, 8);
                if (player.hp <= 0) gameOver();
            }
        }
    }

    bots = bots.filter(b => b.hp > 0);
    botCountEl.textContent = bots.length;

    // 8. OB-HAVO YANGILANISHI (YOMG'IR VA QOR HARAKATI)
    for (let i = 0; i < weather.rainDrops.length; i++) {
        const r = weather.rainDrops[i];
        r.x += r.vx;
        r.y += r.vy;
        if (r.y > window.innerHeight || r.x > window.innerWidth) {
            r.x = Math.random() * (window.innerWidth + 200) - 100;
            r.y = -20;
        }
    }

    const t = Date.now() * 0.001;
    for (let i = 0; i < weather.snowFlakes.length; i++) {
        const s = weather.snowFlakes[i];
        s.y += s.speed;
        s.x += Math.sin(t * s.swingSpeed + s.swing) * 1.2 + 0.5;
        if (s.y > window.innerHeight) {
            s.y = -10;
            s.x = Math.random() * window.innerWidth;
        }
        if (s.x > window.innerWidth) s.x = 0;
        if (s.x < 0) s.x = window.innerWidth;
    }

    // Partikllar, Slashes va Kamera
    for (let i = meleeSlashes.length - 1; i >= 0; i--) {
        const ms = meleeSlashes[i];
        ms.life--;
        if (ms.life <= 0) meleeSlashes.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;
        if (p.alpha <= 0) particles.splice(i, 1);
    }
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 0.6; ft.life--;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    camera.targetX = player.x;
    camera.targetY = player.y;
    camera.x += (camera.targetX - camera.x) * camera.lerp;
    camera.y += (camera.targetY - camera.y) * camera.lerp;

    if (GameState.screenShake > 0) {
        camera.x += (Math.random() - 0.5) * GameState.screenShake;
        camera.y += (Math.random() - 0.5) * GameState.screenShake;
        GameState.screenShake *= 0.85;
        if (GameState.screenShake < 0.2) GameState.screenShake = 0;
    }

    if (mpConnection && mpConnection.open) {
        mpConnection.send({
            type: 'player_update',
            id: player.id,
            name: player.name,
            x: player.x,
            y: player.y,
            angle: player.angle,
            hp: player.hp,
            weaponIdx: player.selectedWeapon
        });
    }

    updateHUD();
}

function checkInteractionPrompt() {
    let showPrompt = false;
    let text = "";
    for (const house of houses) {
        if (Math.hypot(player.x - house.chest.x, player.y - house.chest.y) < 70) {
            showPrompt = true;
            text = house.chest.opened ? "Sandiq bo'sh" : "VIP Sandiqni ochish (+Salomatlik)";
            break;
        }
    }
    if (showPrompt) {
        interactionTextEl.textContent = text;
        interactionPromptEl.classList.remove('hidden');
    } else {
        interactionPromptEl.classList.add('hidden');
    }
}

function updateHUD() {
    dayNumberEl.textContent = GameState.day;
    hpBarEl.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    hpTextEl.textContent = `${Math.max(0, Math.floor(player.hp))} / ${player.maxHp}`;
    staminaBarEl.style.width = `${player.stamina}%`;
    staminaTextEl.textContent = `${Math.floor(player.stamina)}%`;
}

// CHIZISH (DRAW / RENDER)
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2 - camera.x, canvas.height / 2 - camera.y);

    // 1. Zamin va Yo'llar
    drawGround();

    // 2. Qon izlari
    for (const b of bloodSplats) {
        ctx.fillStyle = b.color;
        ctx.globalAlpha = b.alpha;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 3. Qarargoh va O'chmas Olov Himoyachi Halqasi
    drawBaseCamp();

    // 4. Uylarning pollari va ichki tuzilishi
    drawHouseInteriors();

    // 5. VIP Sandiqlar
    drawChests();

    // 6. Ko'cha Stalbalari (Poles)
    drawLampPoles();

    // 7. O'qlar (VIP Golden & Neon Tracers)
    for (const b of bullets) {
        ctx.fillStyle = b.color || "#ffd700";
        ctx.shadowColor = b.color || "#ffd700";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.shadowBlur = 0;

    // 8. Bo'rilar
    drawWolves();

    // 9. Zombilar
    drawZombies();

    // 10. Bot Do'stlar
    drawBots();

    // 11. Multiplayer o'yinchilar
    drawRemotePlayers();

    // 12. Asosiy O'yinchi
    drawPlayer();

    // 13. Melee Slash
    drawMeleeSlashes();

    // 14. Uylarning tomlari (Roof)
    drawHouseRoofs();

    // 15. Partikllar
    for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 16. Floating texts
    for (const ft of floatingTexts) {
        ctx.fillStyle = ft.color;
        ctx.font = "bold 16px 'Rajdhani', sans-serif";
        ctx.fillText(ft.text, ft.x, ft.y);
    }

    // 17. Dinamik Zulmat va Chiroqlar (Fonar, Olov va Stalba Chiroqlari)
    drawLightingOverlay();

    ctx.restore();

    // 18. Yomg'ir va Qor qatlami (Screen overlay)
    drawWeatherOverlay();

    // 19. Mini-xarita
    drawMinimap();
}

function drawGround() {
    ctx.fillStyle = "#161b22";
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    ctx.fillStyle = "#21262d";
    ctx.fillRect(0, 1900, WORLD_WIDTH, 200);
    ctx.fillRect(1900, 0, 200, WORLD_HEIGHT);
    ctx.fillRect(0, 900, WORLD_WIDTH, 120);
    ctx.fillRect(0, 2900, WORLD_WIDTH, 120);
    ctx.fillRect(900, 0, 120, WORLD_HEIGHT);
    ctx.fillRect(2900, 0, 120, WORLD_HEIGHT);

    ctx.strokeStyle = "#ffa502";
    ctx.lineWidth = 4;
    ctx.setLineDash([25, 25]);
    ctx.beginPath();
    ctx.moveTo(0, 2000); ctx.lineTo(WORLD_WIDTH, 2000);
    ctx.moveTo(2000, 0); ctx.lineTo(2000, WORLD_HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);
}

function drawBaseCamp() {
    const time = Date.now() * 0.002;
    ctx.save();
    ctx.beginPath();
    ctx.arc(baseCamp.x, baseCamp.y, baseCamp.radius, 0, Math.PI * 2);

    const shieldGrad = ctx.createRadialGradient(baseCamp.x, baseCamp.y, 20, baseCamp.x, baseCamp.y, baseCamp.radius);
    shieldGrad.addColorStop(0, "rgba(255, 215, 0, 0.15)");
    shieldGrad.addColorStop(0.7, "rgba(255, 159, 67, 0.1)");
    shieldGrad.addColorStop(1, "rgba(0, 210, 211, 0.2)");
    ctx.fillStyle = shieldGrad;
    ctx.fill();

    ctx.strokeStyle = "#00d2d3";
    ctx.lineWidth = 5;
    ctx.shadowColor = "#00d2d3";
    ctx.shadowBlur = 18;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(baseCamp.x, baseCamp.y, baseCamp.radius - 8, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 215, 0, 0.7)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.shadowBlur = 0;

    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + time * 0.5;
        const rx = baseCamp.x + Math.cos(a) * baseCamp.radius;
        const ry = baseCamp.y + Math.sin(a) * baseCamp.radius;
        ctx.fillStyle = i % 2 === 0 ? "#ffd700" : "#00d2d3";
        ctx.beginPath();
        ctx.arc(rx, ry, 6, 0, Math.PI * 2);
        ctx.fill();
    }

    const fp = baseCamp.firePart;
    ctx.fillStyle = "#303952";
    ctx.beginPath();
    ctx.arc(fp.x, fp.y, fp.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#596275";
    ctx.lineWidth = 4;
    ctx.stroke();

    const fireGrad = ctx.createRadialGradient(fp.x, fp.y, 8, fp.x, fp.y, 65);
    fireGrad.addColorStop(0, "#ffffff");
    fireGrad.addColorStop(0.2, "#ffd700");
    fireGrad.addColorStop(0.5, "#ff793f");
    fireGrad.addColorStop(0.8, "#ff3838");
    fireGrad.addColorStop(1, "transparent");

    ctx.fillStyle = fireGrad;
    ctx.beginPath();
    ctx.arc(fp.x, fp.y, 65, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawHouseInteriors() {
    houses.forEach(h => {
        ctx.fillStyle = "#341f97";
        ctx.fillRect(h.x, h.y, h.w, h.h);

        ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
        ctx.lineWidth = 2;
        for (let y = h.y; y < h.y + h.h; y += 28) {
            ctx.beginPath();
            ctx.moveTo(h.x, y); ctx.lineTo(h.x + h.w, y); ctx.stroke();
        }

        ctx.fillStyle = "rgba(139, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.arc(h.x + 45, h.y + 45, 18, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawChests() {
    houses.forEach(h => {
        const c = h.chest;
        ctx.fillStyle = c.opened ? "#57606f" : "#ffd700";
        ctx.strokeStyle = "#d35400";
        ctx.lineWidth = 3;
        ctx.fillRect(c.x - 14, c.y - 10, 28, 20);
        ctx.strokeRect(c.x - 14, c.y - 10, 28, 20);
        if (!c.opened) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(c.x - 4, c.y - 3, 8, 5);
        }
    });
}

// KO'CHA STALBALARI (CHANDELIER / STREET LAMP POLES)
function drawLampPoles() {
    lampPoles.forEach(lp => {
        ctx.save();
        // Stalba soyasi
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.beginPath();
        ctx.ellipse(lp.x + 6, lp.y + 6, 12, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Stalba metall tagi va ustuni
        ctx.fillStyle = "#2f3542";
        ctx.beginPath();
        ctx.arc(lp.x, lp.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#747d8c";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Stalba chiroq boshi (Lantern head)
        if (GameState.lampsOn) {
            // Yonayotgan chiroq
            ctx.fillStyle = "#ffeaa7";
            ctx.shadowColor = "#f1c40f";
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.arc(lp.x, lp.y - 10, 7, 0, Math.PI * 2);
            ctx.fill();

            // Chiroq qalpog'i
            ctx.fillStyle = "#1e272e";
            ctx.fillRect(lp.x - 9, lp.y - 16, 18, 4);
        } else {
            // O'chirilgan chiroq
            ctx.fillStyle = "#a4b0be";
            ctx.beginPath();
            ctx.arc(lp.x, lp.y - 10, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#1e272e";
            ctx.fillRect(lp.x - 8, lp.y - 15, 16, 4);
        }

        ctx.restore();
    });
}

// YIRTQICH BO'RILARNI CHIZISH (WOLVES RENDERING)
function drawWolves() {
    wolves.forEach(w => {
        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.rotate(w.angle);

        // Bo'ri tanasi (Kulrang / to'q jun)
        ctx.fillStyle = w.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, w.radius + 4, w.radius - 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#222f3e";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Oyoqlar (4 ta panja)
        ctx.fillStyle = "#333";
        ctx.fillRect(-w.radius + 2, -w.radius + 2, 6, 4);
        ctx.fillRect(-w.radius + 2, w.radius - 6, 6, 4);
        ctx.fillRect(w.radius - 8, -w.radius + 2, 6, 4);
        ctx.fillRect(w.radius - 8, w.radius - 6, 6, 4);

        // Bo'ri dumi
        ctx.fillStyle = w.color;
        ctx.beginPath();
        ctx.ellipse(-w.radius - 6, 0, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Bosh va tumshuq
        ctx.fillStyle = w.color;
        ctx.beginPath();
        ctx.moveTo(w.radius - 2, -7);
        ctx.lineTo(w.radius + 12, 0); // Tumshuq uchi
        ctx.lineTo(w.radius - 2, 7);
        ctx.closePath();
        ctx.fill();

        // Bo'rining quloqlari (Tik uchburchak)
        ctx.fillStyle = "#222f3e";
        ctx.beginPath();
        ctx.moveTo(w.radius - 6, -9);
        ctx.lineTo(w.radius - 1, -15);
        ctx.lineTo(w.radius + 2, -8);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w.radius - 6, 9);
        ctx.lineTo(w.radius - 1, 15);
        ctx.lineTo(w.radius + 2, 8);
        ctx.closePath();
        ctx.fill();

        // Yirtqich sariq ko'zlar
        ctx.fillStyle = "#fed330";
        ctx.beginPath();
        ctx.arc(w.radius + 3, -4, 2, 0, Math.PI * 2);
        ctx.arc(w.radius + 3, 4, 2, 0, Math.PI * 2);
        ctx.fill();

        // Oq o'tkir tishlar (tishlayotganda ko'rinadi)
        if (w.isBiting > 0) {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(w.radius + 8, -3, 3, 2);
            ctx.fillRect(w.radius + 8, 1, 3, 2);
        }

        // Bo'ri HP bar
        if (w.hp < w.maxHp) {
            ctx.fillStyle = "rgba(0,0,0,0.6)";
            ctx.fillRect(-14, -w.radius - 12, 28, 4);
            ctx.fillStyle = "#ff793f";
            ctx.fillRect(-14, -w.radius - 12, (w.hp / w.maxHp) * 28, 4);
        }

        ctx.restore();
    });
}

function drawZombies() {
    zombies.forEach(z => {
        ctx.save();
        ctx.translate(z.x, z.y);
        ctx.rotate(Math.atan2(z.vy, z.vx));

        ctx.fillStyle = z.color;
        ctx.beginPath();
        ctx.arc(0, 0, z.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#111";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#ff4757";
        ctx.fillRect(z.radius - 5, -5, 4, 3);
        ctx.fillRect(z.radius - 5, 2, 4, 3);

        ctx.fillStyle = z.color;
        ctx.fillRect(z.radius - 2, -10, 14, 5);
        ctx.fillRect(z.radius - 2, 5, 14, 5);

        if (z.hp < z.maxHp) {
            ctx.fillStyle = "rgba(0,0,0,0.6)";
            ctx.fillRect(-15, -z.radius - 12, 30, 4);
            ctx.fillStyle = "#ff4757";
            ctx.fillRect(-15, -z.radius - 12, (z.hp / z.maxHp) * 30, 4);
        }
        ctx.restore();
    });
}

function drawBots() {
    bots.forEach(b => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);

        ctx.fillStyle = "#54a0ff";
        ctx.beginPath();
        ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#2f3542";
        ctx.fillRect(b.radius - 3, -4, 18, 8);

        ctx.restore();
        ctx.save();
        ctx.fillStyle = "#54a0ff";
        ctx.font = "bold 11px 'Rajdhani', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(b.name, b.x, b.y - b.radius - 14);

        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(b.x - 15, b.y - b.radius - 10, 30, 4);
        ctx.fillStyle = "#2ed573";
        ctx.fillRect(b.x - 15, b.y - b.radius - 10, (b.hp / b.maxHp) * 30, 4);
        ctx.restore();
    });
}

function drawRemotePlayers() {
    for (const id in remotePlayers) {
        const rp = remotePlayers[id];
        ctx.save();
        ctx.translate(rp.x, rp.y);
        ctx.rotate(rp.angle);

        ctx.fillStyle = "#00d2d3";
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#ffd700";
        ctx.fillRect(16, -4, 20, 8);

        ctx.restore();
        ctx.save();
        ctx.fillStyle = "#00d2d3";
        ctx.font = "bold 12px 'Orbitron', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(rp.name || "Do'stingiz", rp.x, rp.y - 28);
        ctx.restore();
    }
}

function drawPlayer() {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);

    ctx.fillStyle = "#2ed573";
    ctx.beginPath();
    ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#26af5f";
    ctx.beginPath();
    ctx.arc(2, -13, 6, 0, Math.PI * 2);
    ctx.arc(2, 13, 6, 0, Math.PI * 2);
    ctx.fill();

    const wep = player.weapons[player.selectedWeapon];
    if (wep.type === "melee") {
        if (wep.name === "Bolta") {
            ctx.fillStyle = "#747d8c";
            ctx.fillRect(player.radius - 2, 4, 22, 5);
            ctx.fillStyle = "#ffd700";
            ctx.beginPath();
            ctx.arc(player.radius + 20, 6, 12, -Math.PI / 2, Math.PI / 2);
            ctx.fill();
        } else {
            ctx.fillStyle = "#2f3542";
            ctx.fillRect(player.radius - 2, 4, 8, 4);
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.moveTo(player.radius + 6, 3);
            ctx.lineTo(player.radius + 20, 6);
            ctx.lineTo(player.radius + 6, 9);
            ctx.fill();
        }
    } else {
        ctx.fillStyle = "#ffd700";
        ctx.fillRect(player.radius - 2, -4, 20, 8);
    }
    ctx.restore();
}

function drawMeleeSlashes() {
    meleeSlashes.forEach(ms => {
        ctx.save();
        ctx.translate(ms.x, ms.y);
        ctx.rotate(ms.angle);
        const alpha = ms.life / ms.maxLife;
        ctx.strokeStyle = ms.isAxe ? `rgba(255, 215, 0, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = ms.isAxe ? 8 : 4;
        ctx.shadowColor = ms.isAxe ? "#ffd700" : "#ffffff";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(0, 0, ms.range * 0.8, -ms.arc / 2, ms.arc / 2);
        ctx.stroke();
        ctx.restore();
    });
}

function drawHouseRoofs() {
    houses.forEach(h => {
        if (h.roofAlpha <= 0.05) return;
        ctx.save();
        ctx.globalAlpha = h.roofAlpha;
        ctx.fillStyle = "#2c2c54";
        ctx.fillRect(h.x, h.y, h.w, h.h);
        ctx.strokeStyle = "#474787";
        ctx.lineWidth = 4;
        ctx.strokeRect(h.x, h.y, h.w, h.h);

        ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + h.w, h.y + h.h);
        ctx.moveTo(h.x + h.w, h.y); ctx.lineTo(h.x, h.y + h.h);
        ctx.stroke();
        ctx.restore();
    });
}

// DINAMIK ZULMAT VA CHIROQLAR (FONAR, OLOV VA TUNGI STALBA CHIROQLARI)
function drawLightingOverlay() {
    let darkness = 0;
    if (GameState.timeOfDay > 48 && GameState.timeOfDay < 65) {
        darkness = (GameState.timeOfDay - 48) / 17 * 0.94;
    } else if (GameState.timeOfDay >= 65) {
        darkness = 0.95;
    }

    if (darkness <= 0.02) return;

    ctx.save();
    ctx.fillStyle = `rgba(4, 5, 10, ${darkness})`;
    ctx.fillRect(camera.x - canvas.width, camera.y - canvas.height, canvas.width * 2, canvas.height * 2);

    ctx.globalCompositeOperation = 'destination-out';

    // 1. Fonar nuri
    const flashGrad = ctx.createRadialGradient(player.x, player.y, 10, player.x, player.y, 300);
    flashGrad.addColorStop(0, "rgba(0, 0, 0, 1)");
    flashGrad.addColorStop(0.5, "rgba(0, 0, 0, 0.8)");
    flashGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = flashGrad;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.arc(player.x, player.y, 300, player.angle - 0.55, player.angle + 0.55);
    ctx.closePath();
    ctx.fill();

    // 2. O'yinchi atrofidagi yorug'lik
    const playerAura = ctx.createRadialGradient(player.x, player.y, 5, player.x, player.y, 90);
    playerAura.addColorStop(0, "rgba(0, 0, 0, 0.9)");
    playerAura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = playerAura;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 90, 0, Math.PI * 2);
    ctx.fill();

    // 3. O'chmas Olovning Katta Nur Halqasi
    const fireRadius = baseCamp.radius + 60;
    const fireLight = ctx.createRadialGradient(baseCamp.firePart.x, baseCamp.firePart.y, 30, baseCamp.firePart.x, baseCamp.firePart.y, fireRadius);
    fireLight.addColorStop(0, "rgba(0, 0, 0, 1)");
    fireLight.addColorStop(0.7, "rgba(0, 0, 0, 0.85)");
    fireLight.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = fireLight;
    ctx.beginPath();
    ctx.arc(baseCamp.firePart.x, baseCamp.firePart.y, fireRadius, 0, Math.PI * 2);
    ctx.fill();

    // 4. HAR BIR STALBANING KO'CHANI YORITIB TURGAN CHIROG'I
    if (GameState.lampsOn) {
        lampPoles.forEach(lp => {
            // Ekranda ko'rinadigan stalbalarni yoritish
            const distToCam = Math.hypot(lp.x - camera.x, lp.y - camera.y);
            if (distToCam < canvas.width * 0.8) {
                const lampLight = ctx.createRadialGradient(lp.x, lp.y, 10, lp.x, lp.y, lp.radius);
                lampLight.addColorStop(0, "rgba(0, 0, 0, 1)");
                lampLight.addColorStop(0.6, "rgba(0, 0, 0, 0.75)");
                lampLight.addColorStop(1, "rgba(0, 0, 0, 0)");

                ctx.fillStyle = lampLight;
                ctx.beginPath();
                ctx.arc(lp.x, lp.y, lp.radius, 0, Math.PI * 2);
                ctx.fill();
            }
        });
    }

    ctx.restore();
}

// OB-HAVO EKRANI (YOMG'IR VA QOR CHIZISH)
function drawWeatherOverlay() {
    // 1. Yomg'ir chiziqlari (Rain streaks)
    ctx.save();
    ctx.strokeStyle = "rgba(174, 214, 241, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < weather.rainDrops.length; i++) {
        const r = weather.rainDrops[i];
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + r.vx * 1.5, r.y + r.len);
    }
    ctx.stroke();

    // 2. Mayin qor parchalari (Snowflakes)
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    for (let i = 0; i < weather.snowFlakes.length; i++) {
        const s = weather.snowFlakes[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

// RADAR / MINI-XARITA
function drawMinimap() {
    mCtx.clearRect(0, 0, minimapCanvas.width, minimapCanvas.height);
    const scale = minimapCanvas.width / WORLD_WIDTH;

    // Qarargoh va Olov
    mCtx.fillStyle = "#ffa502";
    mCtx.beginPath();
    mCtx.arc(baseCamp.x * scale, baseCamp.y * scale, baseCamp.radius * scale, 0, Math.PI * 2);
    mCtx.fill();

    // 30+ Uylar
    mCtx.fillStyle = "#70a1ff";
    houses.forEach(h => {
        mCtx.fillRect(h.x * scale, h.y * scale, Math.max(2, h.w * scale), Math.max(2, h.h * scale));
    });

    // Stalbalar (Chiroqlar)
    mCtx.fillStyle = GameState.lampsOn ? "#ffeaa7" : "#57606f";
    lampPoles.forEach(lp => {
        mCtx.fillRect(lp.x * scale, lp.y * scale, 1.5, 1.5);
    });

    // Bo'rilar
    mCtx.fillStyle = "#ff793f";
    wolves.forEach(w => {
        mCtx.fillRect(w.x * scale - 1, w.y * scale - 1, 2, 2);
    });

    // Zombilar
    mCtx.fillStyle = "#ff4757";
    zombies.forEach(z => {
        mCtx.fillRect(z.x * scale - 1, z.y * scale - 1, 2, 2);
    });

    // Botlar
    mCtx.fillStyle = "#54a0ff";
    bots.forEach(b => {
        mCtx.beginPath();
        mCtx.arc(b.x * scale, b.y * scale, 3, 0, Math.PI * 2);
        mCtx.fill();
    });

    // O'yinchi
    mCtx.fillStyle = "#2ed573";
    mCtx.beginPath();
    mCtx.arc(player.x * scale, player.y * scale, 4, 0, Math.PI * 2);
    mCtx.fill();
}

function gameOver() {
    GameState.gameOver = true;
    sounds.playZombieDeath();
    document.getElementById('stat-days').textContent = GameState.day;
    document.getElementById('stat-kills').textContent = GameState.kills;
    document.getElementById('stat-chests').textContent = GameState.chestsOpened;
    gameOverModalEl.classList.remove('hidden');
}

function restartGame() {
    GameState.day = 1;
    GameState.fuel = 100;
    GameState.kills = 0;
    GameState.chestsOpened = 0;
    GameState.gameOver = false;
    dayTimer = 0;

    player.x = 2000;
    player.y = 2000;
    player.hp = 150;
    player.stamina = 100;
    player.selectedWeapon = 0;

    bots = [];
    botCountEl.textContent = "0";
    zombies = [];
    bullets = [];
    particles = [];
    bloodSplats = [];
    floatingTexts = [];
    meleeSlashes = [];

    generateHouses();
    generateLampPoles();
    populateWolves();
    populateHouseZombies();

    for (let i = 0; i < 20; i++) {
        spawnZombie();
    }

    updateHUD();
    updateWeaponHUD();
    gameOverModalEl.classList.add('hidden');
}

btnStartEl.addEventListener('click', () => {
    sounds.init();
    startModalEl.classList.add('hidden');
    GameState.paused = false;

    populateHouseZombies();
    for (let i = 0; i < 20; i++) {
        spawnZombie();
    }
});

btnRestartEl.addEventListener('click', () => {
    restartGame();
});

btnAddBotEl.addEventListener('click', () => {
    spawnCompanionBot();
});

for (let i = 0; i < 6; i++) {
    const slotEl = document.getElementById(`slot-${i}`);
    if (slotEl) {
        slotEl.addEventListener('click', () => selectWeapon(i));
    }
}

function gameLoop(time) {
    const dt = (time - lastTime) / 1000;
    lastTime = time;
    update(Math.min(dt, 0.1));
    draw();
    requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);

Math.clamp = function(val, min, max) {
    return Math.max(min, Math.min(max, val));
};

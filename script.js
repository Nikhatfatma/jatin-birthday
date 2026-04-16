// ===== AUTO CONFETTI (always running) =====
function createConfetti() {
    const colors = ['#fbbf24', '#10b981', '#f43f5e', '#a855f7', '#00f2ff'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.transform = `scale(${Math.random()})`;

        const animation = confetti.animate([
            { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate3d(${Math.random() * 100 - 50}px, 100vh, 0) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0, .9, .57, 1)',
            delay: Math.random() * 2000
        });

        document.body.appendChild(confetti);
        animation.onfinish = () => confetti.remove();
    }
}

// Run confetti every 4 seconds forever
createConfetti();
setInterval(createConfetti, 4000);

// ===== BALLOON LAUNCHER (on button click) =====
function initiateParty() {
    launchBalloons();
}

function launchBalloons() {
    const balloonColors = ['#f43f5e', '#fbbf24', '#10b981', '#a855f7', '#3b82f6', '#ec4899', '#14b8a6', '#f97316'];
    for (let i = 0; i < 15; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        balloon.style.backgroundColor = color;
        balloon.style.left = Math.random() * 90 + 5 + 'vw';
        balloon.style.width = (40 + Math.random() * 30) + 'px';
        balloon.style.height = (50 + Math.random() * 40) + 'px';

        // Add the string
        const string = document.createElement('div');
        string.style.cssText = `position:absolute;bottom:-40px;left:50%;transform:translateX(-50%);width:1px;height:40px;background:rgba(255,255,255,0.5);`;
        balloon.appendChild(string);

        document.body.appendChild(balloon);

        const drift = (Math.random() - 0.5) * 200;
        const animation = balloon.animate([
            { transform: `translateY(0) translateX(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(-120vh) translateX(${drift}px) rotate(${(Math.random()-0.5)*30}deg)`, opacity: 0.7 }
        ], {
            duration: Math.random() * 4000 + 3000,
            easing: 'ease-out',
            delay: Math.random() * 1500
        });

        animation.onfinish = () => balloon.remove();
    }
}

// ===== BACKGROUND MUSIC (loops forever) =====
let audioCtx;

function playBirthdayTuneLoop() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // "Happy Birthday" melody notes [frequency, duration_ms]
    const melody = [
        [262, 300], [262, 300], [294, 600], [262, 600], [349, 600], [330, 1200],
        [262, 300], [262, 300], [294, 600], [262, 600], [392, 600], [349, 1200],
        [262, 300], [262, 300], [523, 600], [440, 600], [349, 600], [330, 600], [294, 1200],
        [466, 300], [466, 300], [440, 600], [349, 600], [392, 600], [349, 1200]
    ];

    function playOnce() {
        let time = audioCtx.currentTime;
        let totalDuration = 0;
        melody.forEach(([freq, dur]) => {
            // Main note (triangle wave - warm & loud)
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.5, time);
            gain.gain.exponentialRampToValueAtTime(0.05, time + dur / 1000);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(time);
            osc.stop(time + dur / 1000);

            // Harmony (octave above, softer)
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = 'sine';
            osc2.frequency.value = freq * 2;
            gain2.gain.setValueAtTime(0.2, time);
            gain2.gain.exponentialRampToValueAtTime(0.01, time + dur / 1000);
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);
            osc2.start(time);
            osc2.stop(time + dur / 1000);

            time += dur / 1000;
            totalDuration += dur;
        });
        // Loop: schedule the next play after this one ends + 1s pause
        setTimeout(playOnce, totalDuration + 1000);
    }

    playOnce();
}

// ===== SPLASH OVERLAY (auto-starts music on first tap) =====
function createSplashOverlay() {
    const splash = document.createElement('div');
    splash.id = 'splash-overlay';
    splash.innerHTML = `
        <div style="text-align:center;">
            <div style="font-size:5rem; margin-bottom:1rem;">🎂</div>
            <h1 style="font-size:3rem; margin-bottom:1rem; color:#fbbf24;">HAPPY BIRTHDAY JATIN!</h1>
            <p style="font-size:1.3rem; color:#9ca3af; margin-bottom:2rem;">Click anywhere to start the party 🎉🎵</p>
            <div style="font-size:3rem; animation: float 2s ease-in-out infinite;">👇</div>
        </div>
    `;
    splash.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(5,5,5,0.95); z-index: 9999; display: flex;
        align-items: center; justify-content: center; cursor: pointer;
        backdrop-filter: blur(20px);
    `;

    splash.addEventListener('click', () => {
        splash.style.opacity = '0';
        splash.style.transition = 'opacity 0.5s ease';
        setTimeout(() => splash.remove(), 500);
        window.scrollTo(0, 0);
        playBirthdayTuneLoop();
        createConfetti();
    }, { once: true });

    document.body.appendChild(splash);
}

// Show splash on page load
window.addEventListener('DOMContentLoaded', createSplashOverlay);

// ===== SURPRISE DIALOG =====
function showSurprise() {
    const dialog = document.getElementById('surprise-dialog');
    dialog.classList.add('active');
    document.body.classList.add('modal-open');
    launchBalloons();

    const quotes = [
        "Error 404: Serious CTO not found."
    ];
    document.getElementById('funny-quote').innerText = quotes[Math.floor(Math.random() * quotes.length)];
}

function closeSurprise() {
    document.getElementById('surprise-dialog').classList.remove('active');
    document.body.classList.remove('modal-open');
}

// ===== SCROLL REVEAL =====
const observerOptions = { threshold: 0.1 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

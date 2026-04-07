document.addEventListener('DOMContentLoaded', () => {
    // --- CANVAS FLOWER EFFECT ---
    const canvas = document.getElementById('flower-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height - height;
            this.size = Math.random() * 2 + 1;
            this.speedY = Math.random() * 1 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.angle = Math.random() * 360;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.angle) * 0.5;
            this.angle += 0.02;
            if (this.y > height) {
                this.y = -10;
                this.x = Math.random() * width;
            }
        }
        draw() {
            ctx.fillStyle = `rgba(255, 50, 80, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        for (let i = 0; i < 50; i++) particles.push(new Particle());
    }
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();

    // --- DOM ELEMENTS ---
    const scrLogin = document.getElementById('screen-login');
    const scrMenu = document.getElementById('screen-menu');
    const scrLoginSub = document.getElementById('screen-login-sub');
    const scrAimBody = document.getElementById('screen-aim-body');

    // --- NAVIGATION HELPERS ---
    function switchScreen(fromScr, toScr) {
        fromScr.classList.remove('active');
        setTimeout(() => {
            fromScr.classList.add('hidden');
            toScr.classList.remove('hidden');
            // Allow display:none to apply before triggering fade in
            setTimeout(() => toScr.classList.add('active'), 50);
        }, 500); // match CSS transition
    }

    // --- LOGIN MAIN ---
    const btnLogin = document.getElementById('btn-login');
    const btnLogout = document.getElementById('btn-logout');

    // Auto login check
    if (localStorage.getItem('quangtam_logged') === 'true') {
        scrLogin.classList.remove('active');
        scrLogin.classList.add('hidden');
        scrMenu.classList.remove('hidden');
        scrMenu.classList.add('active');
        loadToggles();
    }

    btnLogin.addEventListener('click', () => {
        const u = document.getElementById('login-user').value;
        const p = document.getElementById('login-pass').value;
        const err = document.getElementById('login-error');
        const inputU = document.getElementById('login-user');
        const inputP = document.getElementById('login-pass');
        
        if (u === 'Quangtam' && p === 'quangtam2212') {
            err.style.display = 'none';
            inputU.classList.remove('error'); inputP.classList.remove('error');
            document.getElementById('login-loading').classList.remove('hidden');
            btnLogin.style.display = 'none';
            
            setTimeout(() => {
                localStorage.setItem('quangtam_logged', 'true');
                switchScreen(scrLogin, scrMenu);
                document.getElementById('login-loading').classList.add('hidden');
                btnLogin.style.display = 'block';
                loadToggles();
            }, 1000);
        } else {
            err.style.display = 'block';
            inputU.classList.add('error'); inputP.classList.add('error');
            scrLogin.classList.add('shake');
            setTimeout(() => scrLogin.classList.remove('shake'), 400);
        }
    });

    btnLogout.addEventListener('click', () => {
        localStorage.removeItem('quangtam_logged');
        switchScreen(scrMenu, scrLogin);
    });

    // --- TOGGLE LOGIC & LOCAL STORAGE ---
    const toggles = document.querySelectorAll('.switch input[type="checkbox"]');
    
    function loadToggles() {
        toggles.forEach(t => {
            if (t.id === 'toggle-optimize' || t.id === 'toggle-vip') return; // Don't save transient states
            t.checked = localStorage.getItem(t.id) === 'true';
            updateCardStyle(t);
        });
    }

    toggles.forEach(t => {
        t.addEventListener('change', (e) => {
            if (t.id !== 'toggle-optimize' && t.id !== 'toggle-vip') {
                localStorage.setItem(t.id, e.target.checked);
            }
            updateCardStyle(t);
        });
    });

    function updateCardStyle(checkbox) {
        const card = checkbox.closest('.card');
        if (checkbox.checked) card.classList.add('active');
        else card.classList.remove('active');
    }

    // --- LÀM MƯỢT MÁY (SIMULATION) ---
    const toggleOpt = document.getElementById('toggle-optimize');
    const progContainer = document.getElementById('progress-container');
    const progBar = document.getElementById('progress-bar');
    const optStatus = document.getElementById('optimize-status');
    let optInterval;

    toggleOpt.addEventListener('change', (e) => {
        if (e.target.checked) {
            progContainer.classList.remove('hidden');
            optStatus.innerText = 'Scanning system...';
            optStatus.style.color = 'var(--primary-red)';
            let w = 0;
            progBar.style.width = '0%';
            
            optInterval = setInterval(() => {
                w += Math.random() * 15;
                if (w >= 100) {
                    w = 100;
                    clearInterval(optInterval);
                    optStatus.innerText = 'Optimized successfully!';
                    optStatus.style.color = '#00ff88'; // Green neon
                    setTimeout(() => { progContainer.classList.add('hidden'); }, 1000);
                }
                progBar.style.width = w + '%';
            }, 200);
        } else {
            clearInterval(optInterval);
            progContainer.classList.add('hidden');
            optStatus.innerText = 'OFF';
            optStatus.style.color = 'var(--text-dim)';
            progBar.style.width = '0%';
        }
    });

    // --- AIM BODY LOCK LOGIC ---
    const btnUnlock = document.getElementById('btn-unlock');
    btnUnlock.addEventListener('click', () => {
        switchScreen(scrMenu, scrLoginSub);
    });

    const btnSubBack = document.getElementById('btn-sub-back');
    btnSubBack.addEventListener('click', () => {
        switchScreen(scrLoginSub, scrMenu);
    });

    const btnSubLogin = document.getElementById('btn-sub-login');
    btnSubLogin.addEventListener('click', () => {
        const u = document.getElementById('sub-user').value;
        const p = document.getElementById('sub-pass').value;
        const err = document.getElementById('sub-error');
        
        if (u === 'adminvip' && p === 'quangtamaimvip') {
            err.style.display = 'none';
            switchScreen(scrLoginSub, scrAimBody);
            document.getElementById('sub-user').value = '';
            document.getElementById('sub-pass').value = '';
        } else {
            err.style.display = 'block';
            scrLoginSub.classList.add('shake');
            setTimeout(() => scrLoginSub.classList.remove('shake'), 400);
        }
    });

    const btnAimBack = document.getElementById('btn-aim-back');
    btnAimBack.addEventListener('click', () => {
        switchScreen(scrAimBody, scrMenu);
        document.getElementById('toggle-vip').checked = false;
        updateCardStyle(document.getElementById('toggle-vip'));
    });

    // --- SERVICE WORKER REGISTRATION ---
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('SW registered:', reg.scope))
                .catch(err => console.log('SW config error:', err));
        });
    }
});
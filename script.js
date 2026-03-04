/* ══════════════════════════════════════
   PROJECT X — UPGRADED JAVASCRIPT ENGINE v2.0
   Author: Antigravity AI
   ══════════════════════════════════════ */

'use strict';

// ── LOADING SCREEN ──
const bootMessages = [
  { text: 'Initializing PROJECT_X kernel v2.0...', cls: 'ok', delay: 300 },
  { text: 'Loading neural protocol v9.4.1...', cls: 'ok', delay: 600 },
  { text: 'Access Level: RESTRICTED — Clearance granted', cls: 'ok', delay: 900 },
  { text: 'Encryption module: ENABLED (AES-512)', cls: 'ok', delay: 1200 },
  { text: 'Launching innovation engine...', cls: 'warn', delay: 1500 },
  { text: 'Calibrating quantum uplink...', cls: 'ok', delay: 1800 },
  { text: 'Connecting to neural grid... 84.7ms', cls: 'ok', delay: 2100 },
  { text: 'Security matrix: ACTIVE', cls: 'ok', delay: 2300 },
  { text: 'System ready. Welcome, Agent.', cls: 'ok', delay: 2600 },
];

function runLoadingScreen() {
  const bootLinesEl = document.getElementById('bootLines');
  const loadingBar = document.getElementById('loadingBar');
  const loadingPercent = document.getElementById('loadingPercent');
  const loadingScreen = document.getElementById('loadingScreen');

  let pct = 0;
  const interval = setInterval(() => {
    pct = Math.min(pct + Math.random() * 3, 100);
    loadingBar.style.width = pct + '%';
    loadingPercent.textContent = Math.floor(pct) + '%';
    if (pct >= 100) clearInterval(interval);
  }, 60);

  bootMessages.forEach(({ text, cls, delay }) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = `boot-line ${cls}`;
      div.textContent = '> ' + text;
      bootLinesEl.appendChild(div);
      bootLinesEl.scrollTop = bootLinesEl.scrollHeight;
    }, delay);
  });

  setTimeout(() => {
    loadingBar.style.width = '100%';
    loadingPercent.textContent = '100%';
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = '';
      setTimeout(() => loadingScreen.remove(), 900);
      initApp();
    }, 400);
  }, 3200);
}

document.body.style.overflow = 'hidden';
runLoadingScreen();

// ═══════════════════════════════════════════
// ── 3-LAYER MATRIX RAIN ENGINE ──
// ═══════════════════════════════════════════
function initMatrix() {
  const canvas = document.getElementById('matrixCanvas');
  const ctx = canvas.getContext('2d');

  // Real programming code snippets for mid/front layers
  const codeSnippets = [
    'if(innovation==true){', 'launch("PROJECT_X");', '}', 'const x=ELITE;',
    'system.init();', 'neural.activate();', 'encrypt(data,KEY);',
    'while(hacking){', 'break_limits();', 'void main(){',
    'int access=9999;', 'def hack():', '  return True', 'import AI',
    'sudo access --root', 'chmod 777 future',
    'git push origin main', 'npm run hack',
    '#include<cyber.h>', 'printf("PROJECT_X");',
    'SELECT * FROM elite', 'DROP TABLE limits;',
    'ssh root@0.0.0.0', 'ping -t 255.255.255.255',
    '0xDEADBEEF', '0xFF00FF', 'NULL_PTR',
    'catch(e){hack(e)}', 'async hack(){await}',
    '>>kernel_panic<<', '[SYS:OVERRIDE]', 'ACCESS:GRANTED',
    '10110101', '01001000', '11111111', '00000000',
    '#@$%^&*()', '{}[]|;:<>?/', '==!===!='
  ];

  // Layer configs: [fontSize, speed, opacity, fade, isCode]
  const layers = [
    { fontSize: 11, speedMult: 0.5, opacity: 0.32, fade: 0.055, isCode: false, name: 'back' },
    { fontSize: 14, speedMult: 1.0, opacity: 0.55, fade: 0.06, isCode: true, name: 'mid' },
    { fontSize: 18, speedMult: 1.6, opacity: 0.75, fade: 0.07, isCode: true, name: 'front' },
  ];

  // Per-layer canvases for independent rendering
  const offCanvases = layers.map(() => {
    const oc = document.createElement('canvas');
    return { canvas: oc, ctx: oc.getContext('2d') };
  });

  let W = 0, H = 0;
  const layerData = layers.map(l => ({ drops: [], speeds: [], l }));

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    offCanvases.forEach(({ canvas: oc }) => { oc.width = W; oc.height = H; });
    layers.forEach((l, li) => {
      const cols = Math.floor(W / l.fontSize);
      layerData[li].drops = Array.from({ length: cols }, () => Math.random() * -(H / l.fontSize));
      layerData[li].speeds = Array.from({ length: cols }, () => 0.5 + Math.random() * 1.5);
    });
  }

  resize();
  window.addEventListener('resize', resize);

  // Glitch counters
  let glitchTimer = 0;
  let glitchActive = false;
  let glitchDuration = 0;

  function drawLayer(li) {
    const { canvas: oc, ctx: octx } = offCanvases[li];
    const { drops, speeds, l } = layerData[li];

    // Fade trail
    octx.fillStyle = `rgba(5, 11, 26, ${l.fade})`;
    octx.fillRect(0, 0, W, H);

    const cols = drops.length;
    for (let i = 0; i < cols; i++) {
      const yPx = drops[i] * l.fontSize;

      // Pick character: code snippet or binary/symbol
      let ch;
      if (l.isCode && Math.random() < 0.15) {
        const snip = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        ch = snip[Math.floor(Math.random() * snip.length)];
      } else {
        const pool = '01アイウエカキクサシスタチナニハヒフ#@$%^&*()_+-[]{}|;ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        ch = pool[Math.floor(Math.random() * pool.length)];
      }

      const brightness = Math.random();
      let color;
      if (glitchActive && Math.random() < 0.05) {
        color = li === 2 ? '#FF2E63' : '#8B5CF6'; // glitch colors
      } else if (brightness > 0.94) {
        color = '#ffffff';
      } else if (brightness > 0.75) {
        color = `rgba(0, 245, 255, ${l.opacity})`;
      } else {
        color = `rgba(0, 180, 220, ${l.opacity * 0.6})`;
      }

      octx.shadowBlur = li === 2 ? 18 : li === 1 ? 10 : 4;
      octx.shadowColor = '#00F5FF';
      octx.fillStyle = color;
      octx.font = `${l.fontSize}px 'Share Tech Mono', monospace`;
      octx.fillText(ch, i * l.fontSize, yPx);
      octx.shadowBlur = 0;

      if (yPx > H && Math.random() > 0.975) drops[i] = 0;
      drops[i] += speeds[i] * l.speedMult;
    }
  }

  function compositeAll() {
    ctx.clearRect(0, 0, W, H);
    offCanvases.forEach(({ canvas: oc }, li) => {
      ctx.globalAlpha = li === 0 ? 0.9 : li === 1 ? 1 : 1;
      if (li === 2) {
        ctx.filter = 'blur(0.8px)';
      } else {
        ctx.filter = 'none';
      }
      ctx.drawImage(oc, 0, 0);
    });
    ctx.globalAlpha = 1;
    ctx.filter = 'none';
  }

  // Scrolling code banner on mid layer (long real code strings)
  const codeStrings = [
    'if (innovation == true) { launch("PROJECT_X"); }',
    'const accessLevel = "ELITE"; system.initialize(); neuralProtocol.activate();',
    'while(true) { hack(); build(); break_limits(); }',
    'def activate_neural_protocol(): return encrypt(data, KEY_QUANTUM)',
    '#include <cyber.h>  void main() { printf("ACCESS GRANTED\\n"); }',
    'SELECT talent FROM students WHERE passion = "infinite";',
    'ssh root@projectx.io --key QUANTUM_RSA_9999',
    'git commit -m "built the future in 48 hours"  git push origin revolution',
  ];

  let bannerIndex = 0;
  let bannerX = W;
  let bannerY = 0;

  function drawCodeBanner() {
    const { ctx: mctx } = offCanvases[1];
    if (bannerX < -codeStrings[bannerIndex].length * 8.5) {
      bannerIndex = (bannerIndex + 1) % codeStrings.length;
      bannerX = W;
      bannerY = Math.random() * H * 0.6 + H * 0.1;
    }
    mctx.font = '12px "Share Tech Mono", monospace';
    mctx.fillStyle = 'rgba(0,245,255,0.25)';
    mctx.shadowBlur = 8;
    mctx.shadowColor = '#00F5FF';
    mctx.fillText(codeStrings[bannerIndex], bannerX, bannerY);
    mctx.shadowBlur = 0;
    bannerX -= 1.2;
  }

  function animate() {
    glitchTimer++;
    if (!glitchActive && glitchTimer > 180 + Math.random() * 300) {
      glitchActive = true;
      glitchDuration = 4 + Math.floor(Math.random() * 8);
      glitchTimer = 0;
    }
    if (glitchActive) {
      glitchDuration--;
      if (glitchDuration <= 0) glitchActive = false;
    }

    layers.forEach((_, li) => drawLayer(li));
    drawCodeBanner();
    compositeAll();
    requestAnimationFrame(animate);
  }
  animate();
}

// ═══════════════════════════════════════════
// ── RADAR SWEEP ──
// ═══════════════════════════════════════════
function initRadarSweep() {
  const sweep = document.getElementById('radarSweep');
  if (!sweep) return;
  let pos = -4;
  function move() {
    pos += 0.25;
    const pct = (pos % 104);
    if (pct < 0) { pos = 0; return; }
    sweep.style.top = pct + '%';
  }
  setInterval(move, 16);
}

// ═══════════════════════════════════════════
// ── MOUSE PARALLAX (background layers) ──
// ═══════════════════════════════════════════
let mouseParallaxX = 0, mouseParallaxY = 0;
function initMouseParallax() {
  document.addEventListener('mousemove', (e) => {
    mouseParallaxX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    mouseParallaxY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const hero = document.querySelector('.hero-content');
  const parallaxEls = document.querySelectorAll('.parallax-layer');

  function updateParallax() {
    if (hero) {
      hero.style.transform = `translate(${mouseParallaxX * 8}px, ${mouseParallaxY * 6}px)`;
    }
    parallaxEls.forEach((el, i) => {
      const depth = (i + 1) * 4;
      el.style.transform = `translate(${mouseParallaxX * depth}px, ${mouseParallaxY * depth}px)`;
    });
    requestAnimationFrame(updateParallax);
  }
  updateParallax();
}

// ═══════════════════════════════════════════
// ── CURSOR EFFECTS ──
// ═══════════════════════════════════════════
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const trail = document.getElementById('cursorTrail');
  const glow = document.getElementById('cursorGlow');
  let mx = -200, my = -200, tx = -200, ty = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    glow.style.left = mx + 'px'; glow.style.top = my + 'px';
  });

  (function animateTrail() {
    tx += (mx - tx) * 0.14;
    ty += (my - ty) * 0.14;
    trail.style.left = tx + 'px';
    trail.style.top = ty + 'px';
    requestAnimationFrame(animateTrail);
  })();

  document.querySelectorAll('a, button, .glass-card, .faq-item, .track-card, .prize-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(2.5)';
      trail.style.transform = 'translate(-50%,-50%) scale(1.8)';
      trail.style.borderColor = 'rgba(139,92,246,0.9)';
      trail.style.width = '40px';
      trail.style.height = '40px';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      trail.style.transform = 'translate(-50%,-50%) scale(1)';
      trail.style.borderColor = 'rgba(0,245,255,0.5)';
      trail.style.width = '28px';
      trail.style.height = '28px';
    });
  });
}

// ═══════════════════════════════════════════
// ── PARTICLES ──
// ═══════════════════════════════════════════
function initParticles() {
  const container = document.getElementById('particles');
  const colors = ['#00F5FF', '#8B5CF6', '#FF2E63'];
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      box-shadow:0 0 ${size * 4}px currentColor;
      animation-duration:${Math.random() * 20 + 10}s;
      animation-delay:${Math.random() * -20}s;
    `;
    container.appendChild(p);
  }
}

// ═══════════════════════════════════════════
// ── HERO TERMINAL TYPING ──
// ═══════════════════════════════════════════
const terminalMessages = [
  'Initializing neural protocol...',
  'Access Level: RESTRICTED — override accepted',
  'Encryption: ENABLED | Protocol: QUANTUM-X9',
  'Launching Innovation Engine... ████████ 100%',
  'Welcome to PROJECT X. Build the impossible.',
];

function typeText(el, text, speed = 35) {
  return new Promise(resolve => {
    let i = 0;
    const iv = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) { clearInterval(iv); resolve(); }
    }, speed);
  });
}

async function runTerminal() {
  for (let i = 0; i < terminalMessages.length; i++) {
    const el = document.getElementById(`tl-${i}`);
    const line = el?.closest('.t-line');
    if (!line) break;
    line.classList.remove('hidden');
    await typeText(el, terminalMessages[i]);
    await new Promise(r => setTimeout(r, 280));
  }
}

// ═══════════════════════════════════════════
// ── INTERACTIVE ACCESS TERMINAL SECTION ──
// ═══════════════════════════════════════════
const accessResponses = {
  'help': ['AVAILABLE COMMANDS:', '  hack       — initiate hack sequence', '  access     — check access level', '  register   — open registration portal', '  status     — system status check', '  launch     — launch project X', '  clear      — clear terminal'],
  'hack': ['>> INITIATING HACK SEQUENCE...', '>> Bypassing firewall layer 1... [DONE]', '>> Bypassing firewall layer 2... [DONE]', '>> Injecting neural payload...  [DONE]', '>> ACCESS GRANTED. WELCOME, HACKER.'],
  'access': ['>> SCANNING BIOMETRICS...', '>> NEURAL PATTERN RECOGNIZED', '>> ACCESS LEVEL: ████ ELITE ████', '>> CLEARANCE: MAXIMUM'],
  'register': ['>> OPENING REGISTRATION PORTAL...', '>> Redirecting to agent onboarding...'],
  'status': ['>> SYSTEM STATUS: [ONLINE]', '>> Neural Grid: ACTIVE  (99.7% uptime)', '>> Encryption: QUANTUM-AES-512', '>> Agents Online: 1,247', '>> Mission Timer: T-MINUS 44 DAYS'],
  'launch': ['>> LAUNCHING PROJECT X...', '>> All systems nominal.', '>> Innovation Engine: IGNITED 🔥', '>> MISSION: BUILD THE IMPOSSIBLE.'],
  'clear': ['__CLEAR__'],
  'exit': ['>> ERROR: You cannot exit. You are already in.', '>> This terminal is permanent.'],
  'sudo': ['>> Nice try, Agent. You do not have sudo here.', '>> But we admire the audacity. 😈'],
  'ls': ['>> drwxr-xr-x  project_x/', '>> drwxr-xr-x  neural_grid/', '>> -rw-r--r--  classified.enc', '>> -rw-------  access.keys'],
  'whoami': ['>> CLASSIFIED AGENT', '>> ACCESS_LEVEL: ELITE', '>> MISSION: HACK THE FUTURE'],
  'date': [`>> ${new Date().toUTCString()}`, '>> MISSION CLOCK: RUNNING'],
};

function initAccessTerminal() {
  const input = document.getElementById('termInput');
  const output = document.getElementById('termOutput');
  const termBox = document.getElementById('accessTerminal');
  if (!input || !output) return;

  const history = [];
  let histIdx = -1;

  function addLine(text, cls = '') {
    const line = document.createElement('div');
    line.className = 'at-line ' + cls;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  async function processCmd(cmd) {
    const trimmed = cmd.trim().toLowerCase();
    const cmdKey = trimmed.split(' ')[0];

    // Echo user input
    addLine('root@projectx:~$ ' + cmd, 'at-input');

    if (!trimmed) return;
    history.unshift(trimmed);
    histIdx = -1;

    const responses = accessResponses[cmdKey] || accessResponses[trimmed];
    if (cmdKey === 'register') {
      await delay(300);
      addLine('>> OPENING REGISTRATION PORTAL...', 'at-response');
      await delay(600);
      openModal('register');
      return;
    }
    if (responses) {
      if (responses[0] === '__CLEAR__') {
        output.innerHTML = '';
        addLine('>> Terminal cleared. Kernel intact.', 'at-response');
        return;
      }
      for (const r of responses) {
        await delay(180);
        addLine(r, 'at-response');
      }
    } else {
      await delay(200);
      addLine(`>> COMMAND NOT FOUND: "${cmd}"`, 'at-err');
      addLine('>> Type "help" for available commands.', 'at-err');
    }
  }

  input.addEventListener('keydown', async e => {
    if (e.key === 'Enter') {
      const val = input.value;
      input.value = '';
      playBeep();
      await processCmd(val);
    } else if (e.key === 'ArrowUp') {
      if (histIdx < history.length - 1) input.value = history[++histIdx];
    } else if (e.key === 'ArrowDown') {
      if (histIdx > 0) input.value = history[--histIdx];
      else { histIdx = -1; input.value = ''; }
    }
  });

  // Auto-type welcome
  setTimeout(() => {
    addLine('>> PROJECT_X SECURE TERMINAL v2.0', 'at-response');
    addLine('>> Encryption: ENABLED  |  Level: RESTRICTED', 'at-response');
    addLine('>> Type "help" to see available commands.', 'at-response');
    addLine('>> Type "hack" to begin.', 'at-response');
  }, 300);

  // Click terminal area to focus input
  termBox?.addEventListener('click', () => input.focus());
}

const delay = ms => new Promise(r => setTimeout(r, ms));

// ═══════════════════════════════════════════
// ── SOUND TOGGLE ──
// ═══════════════════════════════════════════
let audioEnabled = false;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playBeep(freq = 660, dur = 0.06, vol = 0.08) {
  if (!audioEnabled) return;
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + dur);
  } catch { }
}

function playClick() {
  playBeep(880, 0.04, 0.06);
}

function toggleSound() {
  audioEnabled = !audioEnabled;
  const btn = document.getElementById('soundToggle');
  if (btn) {
    btn.textContent = audioEnabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
    btn.classList.toggle('sound-on', audioEnabled);
  }
  if (audioEnabled) {
    playBeep(440, 0.1, 0.1);
    setTimeout(() => playBeep(880, 0.08, 0.08), 120);
  }
}

// ═══════════════════════════════════════════
// ── COUNTDOWN TIMER ──
// ═══════════════════════════════════════════
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 45);
  target.setHours(10, 0, 0, 0);
  const pad = n => String(n).padStart(2, '0');

  function update() {
    const diff = target - new Date();
    if (diff <= 0) return;
    document.getElementById('cd-days').textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
    document.getElementById('cd-hours').textContent = pad(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    document.getElementById('cd-mins').textContent = pad(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
    document.getElementById('cd-secs').textContent = pad(Math.floor((diff % (1000 * 60)) / 1000));
  }
  update();
  setInterval(update, 1000);
}

// ═══════════════════════════════════════════
// ── COUNT-UP STATS + PULSE EVERY 5s ──
// ═══════════════════════════════════════════
function initStats() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const tgt = parseInt(el.dataset.target) || 0;
      let cur = 0;
      const inc = tgt / 60;
      const iv = setInterval(() => {
        cur = Math.min(cur + inc, tgt);
        el.textContent = Math.floor(cur).toLocaleString();
        if (cur >= tgt) { el.textContent = tgt.toLocaleString(); clearInterval(iv); }
      }, 22);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num').forEach(el => obs.observe(el));

  // Glow pulse every 5 seconds
  setInterval(() => {
    document.querySelectorAll('.stat-num').forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('stat-pulse');
        setTimeout(() => el.classList.remove('stat-pulse'), 600);
      }, i * 120);
    });
  }, 5000);
}

// ═══════════════════════════════════════════
// ── SCROLL REVEAL ──
// ═══════════════════════════════════════════
function initReveal() {
  const els = document.querySelectorAll(
    '.glass-card, .section-header, .track-card, .timeline-item, .sponsor-holo, .faq-item, .prize-card'
  );
  els.forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

// ═══════════════════════════════════════════
// ── NAVBAR SCROLL FX ──
// ═══════════════════════════════════════════
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));
}

// ═══════════════════════════════════════════
// ── SCROLL PARALLAX ──
// ═══════════════════════════════════════════
function initScrollParallax() {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const canvas = document.getElementById('matrixCanvas');
    if (canvas) canvas.style.transform = `translateY(${y * 0.06}px)`;
  });
}

// ═══════════════════════════════════════════
// ── FAQ ──
// ═══════════════════════════════════════════
function toggleFaq(el) {
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(f => f.classList.remove('open'));
  if (!wasOpen) el.classList.add('open');
}

// ── MOBILE MENU ──
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ── SMOOTH SCROLL ──
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ═══════════════════════════════════════════
// ── MODAL ──
// ═══════════════════════════════════════════
const modalContent = {
  register: `
    <div class="modal-title">⚡ INITIATE REGISTRATION</div>
    <div class="modal-sub">>> CREATING YOUR AGENT PROFILE</div>
    <div class="form-group"><label>FULL NAME</label><input type="text" id="reg-name" placeholder="Agent designation..."/></div>
    <div class="form-group"><label>EMAIL ADDRESS</label><input type="email" id="reg-email" placeholder="secure@domain.edu"/></div>
    <div class="form-group"><label>COLLEGE / INSTITUTE</label><input type="text" id="reg-college" placeholder="Your base of operations..."/></div>
    <div class="form-group">
      <label>HACK TRACK</label>
      <select id="reg-track">
        <option value="">-- SELECT MISSION TRACK --</option>
        <option>AI / Machine Learning</option>
        <option>Cybersecurity</option>
        <option>Blockchain / Web3</option>
        <option>HealthTech</option>
        <option>ClimaTech</option>
        <option>EdTech &amp; Metaverse</option>
      </select>
    </div>
    <div class="form-group"><label>PASSWORD</label><input type="password" id="reg-pass" placeholder="Encrypt your access key..."/></div>
    <button class="form-submit" onclick="handleRegister()">⚡ CREATE AGENT PROFILE</button>
    <div class="form-toggle">Already an agent? <a onclick="openModal('login')">LOG IN HERE</a></div>
  `,
  login: `
    <div class="modal-title">🔐 AGENT LOG IN</div>
    <div class="modal-sub">>> AUTHENTICATING CREDENTIALS</div>
    <div class="form-group"><label>EMAIL / AGENT ID</label><input type="email" id="login-email" placeholder="agent@domain.edu"/></div>
    <div class="form-group"><label>ACCESS KEY</label><input type="password" id="login-pass" placeholder="••••••••••••"/></div>
    <button class="form-submit" onclick="handleLogin()">🔓 AUTHENTICATE</button>
    <div class="form-toggle">New agent? <a onclick="openModal('register')">REGISTER HERE</a></div>
  `
};

function openModal(type) {
  playClick();
  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalContent').innerHTML = modalContent[type] || '';
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  const box = document.getElementById('modalBox');
  box.style.animation = 'none';
  box.offsetHeight;
  box.style.animation = 'modalIn 0.4s cubic-bezier(0.22,1,0.36,1) forwards';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function handleRegister() {
  const btn = document.querySelector('.form-submit');
  btn.innerHTML = '⏳ PROCESSING...'; btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✅ AGENT PROFILE CREATED!';
    btn.style.background = 'linear-gradient(135deg,#00ff88,#00F5FF)';
    playBeep(1200, 0.2, 0.1);
    setTimeout(closeModal, 1500);
  }, 1800);
}

function handleLogin() {
  const btn = document.querySelector('.form-submit');
  btn.innerHTML = '⏳ AUTHENTICATING...'; btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✅ ACCESS GRANTED';
    btn.style.background = 'linear-gradient(135deg,#00ff88,#00F5FF)';
    playBeep(1200, 0.2, 0.1);
    setTimeout(closeModal, 1500);
  }, 1800);
}

// Modal animation style
const _mstyle = document.createElement('style');
_mstyle.textContent = `
  @keyframes modalIn {
    from { opacity:0; transform:translateY(30px) scale(0.95); }
    to   { opacity:1; transform:none; }
  }
`;
document.head.appendChild(_mstyle);

// ═══════════════════════════════════════════
// ── MAIN INIT ──
// ═══════════════════════════════════════════
function initApp() {
  initMatrix();
  initRadarSweep();
  initCursor();
  initMouseParallax();
  initParticles();
  initCountdown();
  initStats();
  initReveal();
  initNavbar();
  initScrollParallax();
  initAccessTerminal();

  setTimeout(runTerminal, 600);

  // Add click beep to all buttons
  document.querySelectorAll('button:not(#soundToggle)').forEach(btn => {
    btn.addEventListener('click', playClick);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

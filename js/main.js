/* ================== CANVAS ================== */
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let W, H;
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

/* ================== STARS + MOON ================== */
const stars = [];
for (let i = 0; i < 180; i++) {
  stars.push({
    x: Math.random() * W, y: Math.random() * H * 0.85,
    r: Math.random() * 1.5 + 0.3,
    twinkle: Math.random() * Math.PI * 2,
    speed: 0.01 + Math.random() * 0.025
  });
}
const moon = { x: W * 0.85, y: H * 0.15, r: 46 };

/* ================== STATE ================== */
let currentPage = 0;
let autoTimer = null;
const totalPages = Pages.length;

UI.init(totalPages);

/* ================== NAVIGATION ================== */
function goToPage(index) {
  if (index < 0 || index >= totalPages) return;
  currentPage = index;
  UI.updateDots(currentPage);
  UI.updateNavButtons(currentPage, totalPages);

  const p = Pages[currentPage];
  UI.hideAll();
  Effects.clear();

  setTimeout(() => {
    if (p.isFinal) {
      UI.showFinal();
      Effects.drawName('Shubh ❤ Sohniye', '#ffd166', 'burst', W, H);
      for (let i = 0; i < 5; i++) setTimeout(() => Fireworks.launch(W, H), i * 300);
      setTimeout(() => Effects.spawnHeartBurst(W/2, H/2 - 60, '#ff8fb1', W, H), 600);
      setTimeout(() => Effects.spawnHeartBurst(W/2, H/2 - 60, '#9ecbff', W, H), 1200);
    } else {
      UI.showSubtitle(p.subtitle, p.tagline);
      Effects.drawName(p.name, p.color, p.style, W, H);
    }
  }, 300);

  resetAutoTimer();
}

function resetAutoTimer() {
  clearTimeout(autoTimer);
  if (currentPage < totalPages - 1) {
    autoTimer = setTimeout(() => goToPage(currentPage + 1), 8000);
  }
}

document.getElementById('prevBtn').addEventListener('click', () => goToPage(currentPage - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToPage(currentPage + 1));
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goToPage(currentPage + 1);
  else if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
});

/* ================== MUSIC ================== */
document.getElementById('musicBtn').addEventListener('click', () => {
  const on = Audio.toggleMusic();
  document.getElementById('musicBtn').textContent = on ? '🔇 Music Off' : '🎵 Music On';
});

/* ================== INTRO ================== */
document.getElementById('intro').addEventListener('click', () => {
  UI.hideIntro();
  Audio.startMusic();
  document.getElementById('musicBtn').textContent = '🔇 Music Off';
  UI.updateDots(0);
  goToPage(0);
});

/* ================== BACKGROUND FIREWORKS ================== */
setInterval(() => { if (Math.random() < 0.5) Fireworks.launch(W, H); }, 2500);

/* ================== RENDER ================== */
function render() {
  // Sky
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#050818');
  grad.addColorStop(0.5, '#0f0a2e');
  grad.addColorStop(1, '#1a0a2a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Stars
  stars.forEach(s => {
    s.twinkle += s.speed;
    const a = 0.3 + Math.sin(s.twinkle) * 0.5;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${Math.max(0.1, a)})`;
    ctx.fill();
  });

  // Moon
  const mg = ctx.createRadialGradient(moon.x, moon.y, 0, moon.x, moon.y, moon.r * 3);
  mg.addColorStop(0, 'rgba(255,255,220,0.35)');
  mg.addColorStop(1, 'rgba(255,255,220,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(moon.x, moon.y, moon.r * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(moon.x, moon.y, moon.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff8d6';
  ctx.fill();

  // Fireworks
  Fireworks.update(ctx);

  // Effects
  Effects.update(ctx, W, H);

  requestAnimationFrame(render);
}

render();
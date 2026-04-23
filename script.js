// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

// NEURAL CANVAS
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
let W, H, nodes = [], animFrame;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function initNodes() {
  nodes = [];
  const count = Math.floor((W * H) / 15000);
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2.5 + 1
    });
  }
}

function drawCanvas() {
  ctx.clearRect(0, 0, W, H);
  const colors = ['#6c63ff', '#a855f7', '#3b82f6'];
  nodes.forEach((n, i) => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = colors[i % colors.length] + '80';
    ctx.fill();
    nodes.forEach((m, j) => {
      if (i >= j) return;
      const dx = n.x - m.x, dy = n.y - m.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 150) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = `rgba(108,99,255,${0.15 * (1 - d / 150)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    });
  });
  animFrame = requestAnimationFrame(drawCanvas);
}

resize(); initNodes(); drawCanvas();
window.addEventListener('resize', () => { resize(); initNodes(); });

// THEME TOGGLE
const themeToggle = document.getElementById('theme-toggle');
let isDark = true;
themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeToggle.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navOverlay = document.getElementById('nav-overlay');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navOverlay.classList.toggle('open');
});
navOverlay.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navOverlay.classList.remove('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navOverlay.classList.remove('open');
}));

// TYPING ANIMATION — Chinmai's roles
const phrases = ['AI & ML Engineer', 'Full Stack Developer', 'Data Enthusiast', 'Problem Solver'];
let pIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById('typing-text');
function type() {
  const cur = phrases[pIdx];
  if (!deleting) {
    typingEl.textContent = cur.slice(0, ++cIdx);
    if (cIdx === cur.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typingEl.textContent = cur.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(r => revealObs.observe(r));

// SKILL BARS
const bars = document.querySelectorAll('.skill-bar-fill');
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => barObs.observe(b));

// COUNTERS
const counters = document.querySelectorAll('.stat-num');
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = +e.target.dataset.count;
      let cur = 0;
      const inc = target / 40;
      const t = setInterval(() => {
        cur += inc;
        if (cur >= target) { cur = target; clearInterval(t); }
        e.target.textContent = Math.floor(cur) + (target > 5 ? '+' : '');
      }, 40);
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => countObs.observe(c));

// SCROLL TO TOP
const scrollTop = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  scrollTop.classList.toggle('visible', window.scrollY > 400);
});
scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// CONTACT FORM
document.getElementById('send-btn').addEventListener('click', () => {
  let valid = true;
  const fields = [
    { id: 'f-name', err: 'e-name', check: v => v.trim().length > 1 },
    { id: 'f-email', err: 'e-email', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'f-subject', err: 'e-subject', check: v => v.trim().length > 2 },
    { id: 'f-msg', err: 'e-msg', check: v => v.trim().length > 5 }
  ];
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const err = document.getElementById(f.err);
    if (!f.check(el.value)) { err.style.display = 'block'; valid = false; }
    else err.style.display = 'none';
  });
  if (valid) {
    document.getElementById('form-success').style.display = 'block';
    fields.forEach(f => document.getElementById(f.id).value = '');
    setTimeout(() => document.getElementById('form-success').style.display = 'none', 4000);
  }
});

// RESUME DOWNLOAD — serves the actual uploaded resume
document.getElementById('download-resume').addEventListener('click', async (e) => {
  e.preventDefault();
  // Attempt to fetch and download the resume PDF
  try {
    const a = document.createElement('a');
    a.href = 'Natukula_Chinmai-resume.pdf';
    a.download = 'Natukula_Chinmai_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    alert('Please place Natukula_Chinmai-resume.pdf in the same folder as this file.');
  }
});

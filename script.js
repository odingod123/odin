// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Hero title words animation
const heroTitle = document.querySelector('[data-animate="words"]');
if (heroTitle) {
  const spans = Array.from(heroTitle.querySelectorAll('span'));
  spans.forEach((span, i) => {
    span.style.display = 'inline-block';
    span.style.opacity = '0';
    span.style.transform = 'translateY(12px)';
    setTimeout(() => {
      span.style.transition = 'opacity .6s ease, transform .6s ease';
      span.style.opacity = '1';
      span.style.transform = 'translateY(0)';
    }, 200 + i * 240);
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  }
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
revealEls.forEach(el => io.observe(el));

// Contact form basic client-side validation
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      status.textContent = '请填写必填字段。';
      status.style.color = '#e02424';
      return;
    }

    // Simulate async submission
    status.textContent = '正在发送…';
    status.style.color = '';
    await new Promise(r => setTimeout(r, 900));
    status.textContent = '感谢提交！我们会尽快联系你。';
    form.reset();
  });
}

// Hero canvas animated background (subtle network)
const canvas = document.getElementById('hero-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  const nodes = [];
  const NODE_COUNT = 50;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function init() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1 + Math.random() * 2,
      });
    }
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    // update
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }

    // connect close nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist2 = dx * dx + dy * dy;
        const maxDist = 140; // px
        if (dist2 < maxDist * maxDist) {
          const alpha = 1 - Math.sqrt(dist2) / maxDist;
          ctx.strokeStyle = `rgba(91,140,255,${0.25 * alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // draw nodes
    for (const n of nodes) {
      ctx.fillStyle = 'rgba(91,140,255,0.9)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(step);
  }

  const onResize = () => { resize(); init(); };
  window.addEventListener('resize', onResize);
  onResize();
  step();
}
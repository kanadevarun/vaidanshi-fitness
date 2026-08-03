/* =============================================
   VS BLUEPRINT — PREMIUM JAVASCRIPT
   Vaidanshi Sagar Instagram Growth Dashboard
   ============================================= */

// =================== INIT ===================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavbar();
  initSideNav();
  initRevealAnimations();
  initCounters();
  initProgressTracker();
  initHookTabs();
  initPieChart();
  initCharts();
  init30DayCalendar();
  initFAB();
  initSearch();
  initNavToggle();
  initKPIBars();
  console.log('VS Blueprint Dashboard — Initialized 🚀');
});

// =================== PARTICLES ===================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#a855f7', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 15;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(p);
  }
}

// =================== NAVBAR ===================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNavLink();
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) currentSection = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) link.classList.add('active');
  });
}

// =================== SIDE NAV ===================
function initSideNav() {
  const sideLinks = document.querySelectorAll('.side-link');
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) currentSection = section.getAttribute('id');
    });
    sideLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) link.classList.add('active');
    });
  });
}

// =================== NAV TOGGLE ===================
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// =================== PROGRESS TRACKER ===================
function initProgressTracker() {
  const tracker = document.getElementById('progressTracker');
  if (!tracker) return;
  window.addEventListener('scroll', () => {
    const winH = window.innerHeight;
    const docH = document.documentElement.scrollHeight - winH;
    const progress = Math.min((window.scrollY / docH) * 100, 100);
    tracker.style.setProperty('--progress', `${progress}%`);
  });
}

// =================== REVEAL ANIMATIONS ===================
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (entry.target.dataset.delay || 0));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    // Stagger sibling reveals
    const parent = el.parentElement;
    const siblings = parent ? Array.from(parent.children).filter(c => c.classList.contains('reveal')) : [];
    const sibIdx = siblings.indexOf(el);
    el.dataset.delay = sibIdx * 80;
    observer.observe(el);
  });
}

// =================== COUNTERS ===================
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target) || 0;
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = formatNumber(Math.floor(current));
  }, 16);
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
  return n.toString();
}

// =================== HOOK TABS ===================
function initHookTabs() {
  const tabs = document.querySelectorAll('.hook-tab');
  const cats = document.querySelectorAll('.hook-cat');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      cats.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const cat = document.getElementById(`cat-${tab.dataset.cat}`);
      if (cat) cat.classList.add('active');
    });
  });
}

// =================== PIE CHART ===================
function initPieChart() {
  const canvas = document.getElementById('pieChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = [
    { value: 35, color: '#a855f7', label: 'Fitness' },
    { value: 20, color: '#06b6d4', label: 'Lifestyle' },
    { value: 20, color: '#10b981', label: 'Business' },
    { value: 15, color: '#f59e0b', label: 'Mindset' },
    { value: 10, color: '#ec4899', label: 'Diet' },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = 150, cy = 150, r = 120;
  let startAngle = -Math.PI / 2;
  let animProgress = 0;
  const animate = () => {
    ctx.clearRect(0, 0, 300, 300);
    let curAngle = startAngle;
    data.forEach(d => {
      const slice = (d.value / total) * Math.PI * 2 * animProgress;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, curAngle, curAngle + slice);
      ctx.closePath();
      ctx.fillStyle = d.color;
      ctx.fill();
      curAngle += slice;
    });
    // Center hole
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = '#080810';
    ctx.fill();
    if (animProgress < 1) {
      animProgress = Math.min(animProgress + 0.02, 1);
      requestAnimationFrame(animate);
    }
  };
  // Start animation when in view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animate();
      observer.unobserve(canvas);
    }
  }, { threshold: 0.3 });
  observer.observe(canvas);
}

// =================== CHARTS ===================
function initCharts() {
  initGrowthChart();
  initContentChart();
}

function initGrowthChart() {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = [116, 150, 200, 260, 320, 390, 450, 550, 650, 750, 850, 1000];
  canvas.width = canvas.parentElement.clientWidth - 56;
  canvas.height = 200;
  const w = canvas.width, h = canvas.height;
  const pad = { t: 20, r: 20, b: 40, l: 50 };
  const chartW = w - pad.l - pad.r;
  const chartH = h - pad.t - pad.b;
  const maxVal = 1100;

  let animProgress = 0;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + (chartH / 5) * i;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + chartW, y); ctx.stroke();
    }
    // Gradient fill
    const animData = data.map((v, i) => {
      const p = Math.min(animProgress * data.length - i, 1);
      return p > 0 ? v * Math.max(0, p) : null;
    }).filter(v => v !== null);
    const grd = ctx.createLinearGradient(0, pad.t, 0, pad.t + chartH);
    grd.addColorStop(0, 'rgba(168,85,247,0.3)');
    grd.addColorStop(1, 'rgba(168,85,247,0)');

    // Path
    ctx.beginPath();
    animData.forEach((val, i) => {
      const x = pad.l + (chartW / (months.length - 1)) * i;
      const y = pad.t + chartH - (val / maxVal) * chartH;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    // Fill area
    const lastX = pad.l + (chartW / (months.length - 1)) * (animData.length - 1);
    const firstY = pad.t + chartH - (animData[0] / maxVal) * chartH;
    ctx.lineTo(lastX, pad.t + chartH);
    ctx.lineTo(pad.l, pad.t + chartH);
    ctx.lineTo(pad.l, firstY);
    ctx.closePath();
    ctx.fillStyle = grd;
    ctx.fill();
    // Line
    ctx.beginPath();
    animData.forEach((val, i) => {
      const x = pad.l + (chartW / (months.length - 1)) * i;
      const y = pad.t + chartH - (val / maxVal) * chartH;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    // Dots
    animData.forEach((val, i) => {
      const x = pad.l + (chartW / (months.length - 1)) * i;
      const y = pad.t + chartH - (val / maxVal) * chartH;
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#a855f7'; ctx.fill();
      ctx.fillStyle = '#080810'; ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    });
    // X labels
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '10px DM Mono, monospace';
    ctx.textAlign = 'center';
    months.slice(0, animData.length).forEach((m, i) => {
      const x = pad.l + (chartW / (months.length - 1)) * i;
      ctx.fillText(m, x, h - 10);
    });
    // Y labels
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + (chartH / 5) * i;
      const val = maxVal - (maxVal / 5) * i;
      ctx.fillText(formatNumber(val * 1000), pad.l - 8, y + 4);
    }
    if (animProgress < 1) {
      animProgress = Math.min(animProgress + 0.015, 1);
      requestAnimationFrame(draw);
    }
  };
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { draw(); observer.unobserve(canvas); }
  }, { threshold: 0.3 });
  observer.observe(canvas);
}

function initContentChart() {
  const canvas = document.getElementById('contentChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const labels = ['Reels', 'Carousels', 'Stories', 'Lives', 'Collab'];
  const data = [45, 25, 20, 5, 5];
  const colors = ['#a855f7', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
  canvas.width = canvas.parentElement.clientWidth - 56;
  canvas.height = 200;
  const w = canvas.width, h = canvas.height;
  const pad = { t: 20, r: 20, b: 40, l: 40 };
  const chartW = w - pad.l - pad.r;
  const chartH = h - pad.t - pad.b;
  const barW = chartW / labels.length * 0.6;
  const gap = chartW / labels.length;
  let animProgress = 0;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    data.forEach((val, i) => {
      const barH = (val / 50) * chartH * animProgress;
      const x = pad.l + gap * i + (gap - barW) / 2;
      const y = pad.t + chartH - barH;
      // Bar grd
      const grd = ctx.createLinearGradient(0, y, 0, pad.t + chartH);
      grd.addColorStop(0, colors[i]);
      grd.addColorStop(1, colors[i] + '44');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
      ctx.fill();
      // Label
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '10px DM Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(labels[i], x + barW / 2, h - 10);
      if (animProgress > 0.8) {
        ctx.fillStyle = colors[i];
        ctx.font = '11px DM Mono, monospace';
        ctx.fillText(val + '%', x + barW / 2, y - 8);
      }
    });
    if (animProgress < 1) {
      animProgress = Math.min(animProgress + 0.025, 1);
      requestAnimationFrame(draw);
    }
  };
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { draw(); observer.unobserve(canvas); }
  }, { threshold: 0.3 });
  observer.observe(canvas);
}

// =================== 30-DAY CALENDAR ===================
const calendarData = [
  { day: 1, topic: 'Bio Overhaul Announcement', hook: 'New era begins...', type: '📢 Story', typeClass: 'reel' },
  { day: 2, topic: 'My Gym Starter Guide', hook: 'Everything I wish I knew...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 3, topic: 'POV: Female Founder Gym Morning', hook: '5AM. Gym. Laptop. Here\'s how...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 4, topic: 'What I Eat in a Day', hook: 'As a fitness founder training 5x/week...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 5, topic: 'Protein Myths Busted', hook: 'Stop believing this about protein...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 6, topic: 'Sunday Reset Vlog', hook: 'How I set up my entire week...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 7, topic: 'Business Lesson #1', hook: 'Nobody tells you this about starting...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 8, topic: 'Gym Girl Diaries Ep.1', hook: 'POV: First day at a new gym...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 9, topic: 'AI Tools I Use Daily', hook: 'I run my business with these 5 tools...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 10, topic: 'Travel Tuesday: Bali Fitness', hook: 'Found the most beautiful gym in Bali...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 11, topic: 'Morning Routine Deep Dive', hook: 'My 5AM routine breakdown...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 12, topic: 'Women Who Lift Series Ep.1', hook: 'Why lifting changed everything for me...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 13, topic: 'Founder Friday: My Revenue Journey', hook: 'How I made my first ₹1L online...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 14, topic: '2 Weeks Update', hook: 'What worked and what didn\'t...', type: '📱 Story', typeClass: 'story' },
  { day: 15, topic: 'ChatGPT for Creators Tutorial', hook: 'I used AI to plan my content in 45 min...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 16, topic: 'Discipline Series Ep.1', hook: 'Motivation is a myth. This is the truth...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 17, topic: 'High Protein Indian Meals', hook: 'Cheap, easy, and high in protein...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 18, topic: 'Life as a Founder Vlog', hook: 'A real day in my life nobody shows...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 19, topic: 'Gym Beginner Q&A', hook: 'You asked, I answered...', type: '🔴 Live', typeClass: 'reel' },
  { day: 20, topic: 'Travel Fit: Hotel Workout', hook: 'No gym? No problem. Here\'s what I do...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 21, topic: '3 Week Transformation Update', hook: 'This is what changed in 21 days...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 22, topic: 'My Mistakes as a Creator', hook: 'I lost ₹50K because of this mistake...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 23, topic: 'Building in Public Week 4', hook: 'Followers, revenue, and lessons...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 24, topic: 'Gym Etiquette Guide', hook: 'Things I wish someone told me...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 25, topic: 'Midjourney for Brand Design', hook: 'I designed my brand with AI for free...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 26, topic: 'Confidence in the Gym', hook: 'For every girl intimidated at the gym...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 27, topic: 'Saturday Lifestyle Vlog', hook: 'Aesthetic day in my life as a founder...', type: '🎬 Reel', typeClass: 'reel' },
  { day: 28, topic: 'Sunday Reset Week 4', hook: 'Month 1 complete. Here\'s what I learned...', type: '📊 Carousel', typeClass: 'carousel' },
  { day: 29, topic: 'Broadcast Channel Launch', hook: 'Exclusive content just for you...', type: '📢 Announce', typeClass: 'story' },
  { day: 30, topic: '30 Day Challenge Results', hook: 'From X to Y in 30 days. Real results...', type: '🎬 Reel', typeClass: 'reel' },
];

function init30DayCalendar() {
  const grid = document.getElementById('calendarGrid');
  if (!grid) return;
  calendarData.forEach(d => {
    const el = document.createElement('div');
    el.className = 'cal-day';
    el.innerHTML = `
      <div class="cal-day-num">Day ${d.day}</div>
      <div class="cal-day-topic">${d.topic}</div>
      <div class="cal-day-hook">${d.hook}</div>
      <span class="cal-day-type" style="background:rgba(168,85,247,0.15);color:#a855f7">${d.type}</span>
    `;
    el.title = d.topic;
    grid.appendChild(el);
  });
}

// =================== FAB ===================
function initFAB() {
  const fab = document.getElementById('fabBtn');
  if (!fab) return;
  window.addEventListener('scroll', () => {
    fab.classList.toggle('visible', window.scrollY > 400);
  });
  fab.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =================== SEARCH ===================
function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  const sectionMap = [
    { id: 'hero', label: 'Hero' },
    { id: 'brand-analysis', label: 'Brand Analysis' },
    { id: 'audit', label: 'Profile Audit' },
    { id: 'swot', label: 'SWOT Analysis' },
    { id: 'positioning', label: 'Brand Positioning' },
    { id: 'personas', label: 'Audience Personas' },
    { id: 'competitors', label: 'Competitor Analysis' },
    { id: 'pillars', label: 'Brand Pillars' },
    { id: 'funnel', label: 'Content Funnel' },
    { id: 'ecosystem', label: 'Content Ecosystem' },
    { id: 'formats', label: 'Content Formats' },
    { id: 'series', label: 'Content Series' },
    { id: 'hooks', label: 'Hook Library' },
    { id: 'stories', label: 'Story Strategy' },
    { id: 'calendar', label: 'Posting Calendar' },
    { id: 'thirty-day', label: '30 Day Calendar' },
    { id: 'thumbnail', label: 'Thumbnail Strategy' },
    { id: 'caption', label: 'Caption Formula' },
    { id: 'hashtag', label: 'Hashtag Strategy' },
    { id: 'seo', label: 'SEO Strategy' },
    { id: 'growth', label: 'Growth Roadmap' },
    { id: 'collab', label: 'Brand Collaborations' },
    { id: 'monetize', label: 'Monetization' },
    { id: 'analytics', label: 'Analytics Dashboard' },
    { id: 'kpis', label: 'Weekly KPIs' },
    { id: 'mistakes', label: 'Creator Mistakes' },
    { id: 'os', label: 'Creator Operating System' },
    { id: 'equipment', label: 'Equipment Stack' },
    { id: 'ai-stack', label: 'AI Stack' },
    { id: 'action', label: '90 Day Action Plan' },
  ];
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = input.value.toLowerCase().trim();
      if (!q) return;
      const match = sectionMap.find(s => s.label.toLowerCase().includes(q) || s.id.includes(q));
      if (match) {
        const el = document.getElementById(match.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        input.value = '';
      }
    }
  });
}

// =================== KPI BARS ===================
function initKPIBars() {
  const bars = document.querySelectorAll('.kb-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'barGrow 1.5s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
}

// =================== HOVER GLOW EFFECT ===================
document.querySelectorAll('.glass').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(168,85,247,0.08), rgba(255,255,255,0.04))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// =================== SMOOTH PARALLAX HERO ===================
window.addEventListener('scroll', () => {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
    }
  }
});

// =================== TYPING EFFECT for hero subtitle ===================
const subtitle = document.querySelector('.hero-subtitle');
if (subtitle) {
  const text = subtitle.textContent;
  subtitle.textContent = '';
  subtitle.style.borderRight = '2px solid rgba(168,85,247,0.6)';
  let i = 0;
  setTimeout(() => {
    const type = setInterval(() => {
      subtitle.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(type);
        setTimeout(() => subtitle.style.borderRight = 'none', 1000);
      }
    }, 40);
  }, 1500);
}

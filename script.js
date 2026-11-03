/* ==========================================================================
   VASANTHAKUMAR R - PORTFOLIO INTERACTIVITY SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypewriter();
  initThemeSwitcher();
  initNavigation();
  initSkillsFilter();
  initCounterAnimations();
  initContactForm();
  initModals();
  updateCurrentYear();
});

/* --------------------------------------------------------------------------
   1. PARTICLES CANVAS SYSTEM (Interactive & Theme-Aware)
   -------------------------------------------------------------------------- */
let canvas, ctx, particles = [];
let mouse = { x: null, y: null, radius: 150 };

function initParticleCanvas() {
  canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 70);
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  animateParticles();
}

function getThemeColors() {
  const style = getComputedStyle(document.documentElement);
  return {
    primary: style.getPropertyValue('--primary').trim() || '#00f5d4',
    secondary: style.getPropertyValue('--secondary').trim() || '#9d4edd',
    accent: style.getPropertyValue('--accent').trim() || '#ff007f'
  };
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.vx = (Math.random() - 0.5) * 0.7;
    this.vy = (Math.random() - 0.5) * 0.7;
    this.alpha = Math.random() * 0.6 + 0.2;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    // React to mouse proximity
    if (mouse.x != null && mouse.y != null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        this.x -= (dx / dist) * force * 2;
        this.y -= (dy / dist) * force * 2;
      }
    }
  }

  draw() {
    const colors = getThemeColors();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = colors.primary;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const colors = getThemeColors();

  // Connect close particles with subtle radiant lines
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 110) {
        ctx.beginPath();
        ctx.strokeStyle = colors.secondary;
        ctx.globalAlpha = 0.12 * (1 - dist / 110);
        ctx.lineWidth = 0.8;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  requestAnimationFrame(animateParticles);
}

/* --------------------------------------------------------------------------
   2. TYPEWRITER EFFECT
   -------------------------------------------------------------------------- */
const roles = [
  'Software Engineer',
  'AI & Machine Learning Engineer',
  'Generative AI & RAG Specialist',
  'Full-Stack Web Developer',
  'Data Analytics Engineer',
  'IoT & Climate Intelligence Builder'
];

function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const holdTime = 2200;

  function type() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay = holdTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 800);
}

/* --------------------------------------------------------------------------
   3. THEME SWITCHER
   -------------------------------------------------------------------------- */
function initThemeSwitcher() {
  const themeBtn = document.getElementById('themeBtn');
  const themeMenu = document.getElementById('themeMenu');
  const options = document.querySelectorAll('.theme-option');

  // Load saved theme
  const savedTheme = localStorage.getItem('vasanth_theme') || 'cyber';
  setTheme(savedTheme);

  if (themeBtn && themeMenu) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      themeMenu.classList.remove('show');
    });

    themeMenu.addEventListener('click', (e) => e.stopPropagation());
  }

  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const theme = opt.getAttribute('data-set-theme');
      setTheme(theme);
      themeMenu.classList.remove('show');
      showToast(`Theme switched to ${opt.querySelector('span:last-child').textContent}!`);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('vasanth_theme', theme);

  document.querySelectorAll('.theme-option').forEach(opt => {
    if (opt.getAttribute('data-set-theme') === theme) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });
}

/* --------------------------------------------------------------------------
   4. NAVIGATION & SCROLL SPY
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy active link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      if (window.scrollY >= secTop) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
    });

    mobileLinks.forEach(l => {
      l.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Back to top
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   5. SKILLS FILTER CONTROLS
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. METRIC COUNTERS ANIMATION
   -------------------------------------------------------------------------- */
function initCounterAnimations() {
  const cards = document.querySelectorAll('.metric-num');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        cards.forEach(card => {
          const target = parseFloat(card.getAttribute('data-count'));
          if (isNaN(target)) return;

          const isDecimal = target % 1 !== 0;
          const duration = 1800;
          const startTime = performance.now();

          function updateCount(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            const currentVal = easeProgress * target;

            if (isDecimal) {
              card.textContent = currentVal.toFixed(2);
            } else {
              card.textContent = Math.floor(currentVal) + (target >= 500 ? '+' : (target === 2 ? 'x' : (card.getAttribute('data-count') === '35' ? '%' : '')));
            }

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              if (isDecimal) card.textContent = target.toFixed(2);
            }
          }

          requestAnimationFrame(updateCount);
        });
      }
    });
  }, { threshold: 0.3 });

  const strip = document.querySelector('.metrics-strip');
  if (strip) observer.observe(strip);
}

/* --------------------------------------------------------------------------
   7. CONTACT FORM SUBMISSION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.');
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject || 'Opportunity from ' + name}`);
    const mailtoBody = encodeURIComponent(
      `Hi Vasanthakumar,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nBest regards,\n${name}`
    );

    const mailtoUrl = `mailto:rajav6082@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    window.location.href = mailtoUrl;

    showToast('Opening your email client to send message!');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   8. MODALS & PROJECT DEEP DIVES
   -------------------------------------------------------------------------- */
const projectDetails = {
  rag: {
    title: 'AI-Powered Document Assistant Using RAG',
    tech: 'Python • LLMs • FAISS • Streamlit • LangChain Embeddings',
    github: 'https://github.com/Vasanth137443',
    overview: 'This project addresses enterprise and research document intelligence challenges by creating a state-of-the-art Retrieval-Augmented Generation (RAG) assistant that grounds conversational LLM responses entirely in uploaded PDF documents, eliminating hallucinations.',
    architecture: [
      {
        step: '1. Document Preprocessing & Chunking',
        desc: 'Custom PDF ingestion pipeline with token-aware recursive text chunking and overlap to preserve semantic context across section breaks.'
      },
      {
        step: '2. High-Dimensional Vector Embeddings',
        desc: 'Converts textual chunks into dense semantic vector representations optimized for conceptual queries.'
      },
      {
        step: '3. FAISS Vector Database & Similarity Indexing',
        desc: 'Leverages Facebook AI Similarity Search (FAISS) for sub-millisecond nearest neighbor cosine distance retrieval.'
      },
      {
        step: '4. Contextual Prompt Assembly & LLM Synthesis',
        desc: 'Dynamically synthesizes top retrieved knowledge chunks into structured system prompts, guiding the LLM to output cited, grounded answers.'
      },
      {
        step: '5. Interactive Streamlit Interface',
        desc: 'Clean web user interface featuring real-time question answering, citation viewing, and document inspection.'
      }
    ]
  },
  fleet: {
    title: 'LiveFleets – IoT Fleet Management System',
    tech: 'React.js • Node.js • Express.js • MongoDB • Firebase • MQTT',
    github: 'https://github.com/Vasanth137443',
    overview: 'LiveFleets is an end-to-end full-stack IoT platform designed for commercial vehicle fleets. It delivers sub-second GPS telematics, automated polygon geofencing violation detection, fuel consumption analytics, and instant security alerts.',
    architecture: [
      {
        step: '1. Decoupled Client-Server Infrastructure',
        desc: 'High-performance React.js dashboard consuming clean RESTful APIs built on Express.js with stateless JWT authentication.'
      },
      {
        step: '2. Real-Time Telemetry over MQTT',
        desc: 'Low-latency MQTT broker integration continuously ingests vehicle coordinates, speed, and fuel sensor data packets.'
      },
      {
        step: '3. Hybrid Database Strategy (MongoDB + Firebase)',
        desc: 'MongoDB stores long-term historical trips, vehicle diagnostics, and maintenance logs; Firebase enables real-time synchronization and alerts.'
      },
      {
        step: '4. Geofencing & Intelligent Anomaly Engine',
        desc: 'Ray-casting spatial algorithms identify geofence perimeter breaches, unexpected route detours, and rapid fuel drops.'
      },
      {
        step: '5. Interactive Map & Telematics Dashboard',
        desc: 'Rich UI with animated vehicle pins, route playback, driver scorecards, and automated compliance reports.'
      }
    ]
  }
};

function initModals() {
  const resumeBtn = document.getElementById('openResumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', openResumeModal);
  }

  // Close when clicking modal backdrop
  window.addEventListener('click', (e) => {
    const resumeModal = document.getElementById('resumeModal');
    const projectModal = document.getElementById('projectModal');
    if (e.target === resumeModal) closeResumeModal();
    if (e.target === projectModal) closeProjectModal();
  });

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResumeModal();
      closeProjectModal();
    }
  });
}

window.openResumeModal = function() {
  const modal = document.getElementById('resumeModal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
};

window.closeResumeModal = function() {
  const modal = document.getElementById('resumeModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
};

window.openProjectModal = function(key) {
  const data = projectDetails[key];
  if (!data) return;

  const titleEl = document.getElementById('projectModalTitle');
  const bodyEl = document.getElementById('projectModalBody');
  const gitEl = document.getElementById('projectModalGithub');

  titleEl.textContent = data.title;
  gitEl.href = data.github;

  let archHtml = data.architecture.map(a => `
    <div style="margin-bottom: 1rem; padding: 0.9rem; background: rgba(255,255,255,0.03); border-radius: 8px; border-left: 3px solid var(--primary);">
      <h5 style="color: #fff; font-size: 0.95rem; margin-bottom: 0.25rem;">${a.step}</h5>
      <p style="color: var(--text-muted); font-size: 0.88rem; line-height: 1.5;">${a.desc}</p>
    </div>
  `).join('');

  bodyEl.innerHTML = `
    <div style="margin-bottom: 1.25rem;">
      <span style="display: inline-block; font-family: var(--font-mono); font-size: 0.8rem; color: var(--primary); margin-bottom: 0.5rem;">${data.tech}</span>
      <p style="color: #e2e8f0; font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.25rem;">${data.overview}</p>
      <h4 style="color: #fff; font-size: 1.05rem; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem;">
        <i class="fa-solid fa-layer-group" style="color: var(--primary);"></i> Architectural Flow & Features
      </h4>
      ${archHtml}
    </div>
  `;

  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
};

window.closeProjectModal = function() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
};

/* --------------------------------------------------------------------------
   9. COPY TO CLIPBOARD HELPER & TOAST
   -------------------------------------------------------------------------- */
window.copyText = function(text, successMessage) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMessage || 'Copied to clipboard!');
    }).catch(() => {
      fallbackCopy(text, successMessage);
    });
  } else {
    fallbackCopy(text, successMessage);
  }
};

function fallbackCopy(text, successMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMessage || 'Copied to clipboard!');
  } catch (err) {
    showToast('Failed to copy');
  }
  document.body.removeChild(textArea);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

/* --------------------------------------------------------------------------
   10. FOOTER YEAR
   -------------------------------------------------------------------------- */
function updateCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * KIESER LEANDRO Y. LOREN — OJT JOURNEY BLOGSITE
 * Interactive Client Logic (Terminal, Lightbox, Filter, Counters, Navigation)
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initTerminal();
  initJournalFilters();
  initLightbox();
  initStatCounters();
  initShareButtons();
  initBackToTop();
  initScrollSpy();
});

/* ==========================================================================
   0. Theme Toggle (Midnight Academic ↔ Daylight Campus)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('btn-theme-toggle');
  const mobileToggleBtn = document.getElementById('btn-mobile-theme-toggle');
  const themeLabel = toggleBtn ? toggleBtn.querySelector('.theme-toggle-label') : null;
  const themeIcon = toggleBtn ? toggleBtn.querySelector('.theme-icon') : null;

  const savedTheme = localStorage.getItem('nemsu-theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    updateThemeUI('light');
  } else {
    document.body.classList.remove('light-theme');
    updateThemeUI('dark');
  }

  function updateThemeUI(theme) {
    if (theme === 'light') {
      if (themeLabel) themeLabel.textContent = 'Daylight Campus';
      if (themeIcon) themeIcon.textContent = '☀️';
      if (mobileToggleBtn) mobileToggleBtn.textContent = '☀️ Theme: Daylight Campus';
    } else {
      if (themeLabel) themeLabel.textContent = 'Midnight Academic';
      if (themeIcon) themeIcon.textContent = '🎓';
      if (mobileToggleBtn) mobileToggleBtn.textContent = '🎓 Theme: Midnight Academic';
    }
  }

  function toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('nemsu-theme', newTheme);
    updateThemeUI(newTheme);
    showToast(isLight ? 'Switched to NEMSU Daylight Campus theme' : 'Switched to NEMSU Midnight Academic theme');
  }

  if (toggleBtn) toggleBtn.addEventListener('click', toggleTheme);
  if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', toggleTheme);
}

/* ==========================================================================
   1. Mobile Drawer Navigation
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    drawer.classList.toggle('open');
    toggle.classList.toggle('active');
  });

  // Close drawer when clicking any link inside
  const links = drawer.querySelectorAll('.mobile-nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.classList.remove('active');
    });
  });
}

/* ==========================================================================
   2. Interactive Terminal Emulator
   ========================================================================== */
function initTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const screen = document.getElementById('terminal-screen');
  const quickPills = document.querySelectorAll('.pill-btn');

  if (!input || !output) return;

  const commandHistory = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
<div class="terminal-line"><span class="cmd-highlight">Available Commands:</span></div>
<div class="terminal-line">  <span class="cmd-highlight">whoami</span>    - Profile, university, and training overview</div>
<div class="terminal-line">  <span class="cmd-highlight">nemsu</span>     - North Eastern Mindanao State University profile &amp; values</div>
<div class="terminal-line">  <span class="cmd-highlight">skills</span>    - Technical proficiencies &amp; developer stack</div>
<div class="terminal-line">  <span class="cmd-highlight">projects</span>  - Internship GitHub repositories &amp; links</div>
<div class="terminal-line">  <span class="cmd-highlight">libre</span>     - Libre-Library Flagship Local RAG overview</div>
<div class="terminal-line">  <span class="cmd-highlight">weeks</span>     - Summary of weekly milestones (1 through 7)</div>
<div class="terminal-line">  <span class="cmd-highlight">hours</span>     - Civil Service Form 48 DTR breakdown (324h)</div>
<div class="terminal-line">  <span class="cmd-highlight">cert</span>      - Certificate of Completion details</div>
<div class="terminal-line">  <span class="cmd-highlight">eval</span>      - Supervisor evaluation scores and feedback</div>
<div class="terminal-line">  <span class="cmd-highlight">contact</span>   - Email, GitHub, and university coordinates</div>
<div class="terminal-line">  <span class="cmd-highlight">clear</span>     - Clear terminal buffer</div>
    `,

    whoami: () => `
<div class="terminal-line">NAME: <strong style="color:#fff;">Kieser Leandro Yparraguirre Loren</strong></div>
<div class="terminal-line">PROGRAM: Bachelor of Science in Computer Science (BSCS)</div>
<div class="terminal-line">INSTITUTION: North Eastern Mindanao State University (NEMSU) – Tandag Campus</div>
<div class="terminal-line">HOST AGENCY: RAICOM LLC (Kairos Coffee 2nd Floor, Tandag City)</div>
<div class="terminal-line">ROLE: Full-Stack Web Development Trainee</div>
<div class="terminal-line">SUPERVISOR: Enrico Emil Dela Rosa (CEO &amp; Software Engineer)</div>
<div class="terminal-line">OJT COORDINATOR: Virgilio F. Tuga Jr. MSCS (CAR)</div>
<div class="terminal-line">STATUS: <span style="color:#34d399;font-weight:700;">Completed (324 Hours Rendered)</span></div>
    `,

    nemsu: () => `
<div class="terminal-line"><strong style="color:#f2b705;">★ NORTH EASTERN MINDANAO STATE UNIVERSITY (NEMSU)</strong></div>
<div class="terminal-line">CAMPUS: Tandag Campus (Main) — Surigao del Sur, Philippines</div>
<div class="terminal-line">OFFICIAL PORTAL: <a href="https://www.nemsu.edu.ph" target="_blank" style="color:#60a5fa;">https://www.nemsu.edu.ph</a></div>
<div class="terminal-line"><span class="cmd-highlight">ACADEMIC CORE VALUES:</span></div>
<div class="terminal-line">  • <span style="color:#38bdf8;font-weight:700;">Excellence</span>       - Continuous academic mastery and technical rigor</div>
<div class="terminal-line">  • <span style="color:#f8fafc;font-weight:700;">Integrity</span>        - Ethical software engineering and open collaboration</div>
<div class="terminal-line">  • <span style="color:#f2b705;font-weight:700;">Optimism</span>         - Transformative tech development for Caraga region</div>
<div class="terminal-line">  • <span style="color:#10b981;font-weight:700;">Sustainability</span>   - Future-proof solutions and offline-first AI</div>
<div class="terminal-line">  • <span style="color:#f43f5e;font-weight:700;">Service</span>          - Computing solutions dedicated to community empowerment</div>
<div class="terminal-line">PROGRAM: Bachelor of Science in Computer Science (BSCS) — Class of 2026</div>
<div class="terminal-line">OJT COORDINATOR: Virgilio F. Tuga Jr. MSCS (CAR)</div>
<div class="terminal-line">PRACTICUM STATUS: <span style="color:#34d399;font-weight:700;">324 Hours Verified &amp; Completed</span></div>
    `,

    skills: () => `
<div class="terminal-line"><span class="cmd-highlight">FRONTEND:</span> HTML5 (Semantic &amp; Accessible), Modern CSS (Flexbox, Grid, Cascade, Responsive), JavaScript (ES6+ Classes, Async/Await, DOM), Next.js, React.js</div>
<div class="terminal-line"><span class="cmd-highlight">BACKEND &amp; DATABASES:</span> Node.js, Express REST APIs, MySQL 8.0, PostgreSQL (Supabase), pgvector, Connection Pooling, Docker Containerization</div>
<div class="terminal-line"><span class="cmd-highlight">AI &amp; LOCAL RAG:</span> ChromaDB (Vector Store), Ollama (granite3.1-moe, nomic-embed-text), Google Gemini 2.5 Flash, Local Embeddings, Semantic Search</div>
<div class="terminal-line"><span class="cmd-highlight">TOOLS &amp; HARDWARE:</span> Git/GitHub (Branching, Rebasing, Detached HEAD), 3D Printing (Fusion 360, Bambu Studio), Computer Troubleshooting</div>
    `,

    projects: () => `
<div class="terminal-line"><strong style="color:#38bdf8;">★ 1. Tech-Echo (TSH) — Sustainability Hub (Flagship)</strong></div>
<div class="terminal-line">   Stack: Next.js + Supabase + pgvector + Gemini 2.5 Flash + iFixit API</div>
<div class="terminal-line">   Repo: <a href="https://github.com/K1ezy/TECH-ECHO-TSH-" target="_blank" style="color:#7dd3fc;">github.com/K1ezy/TECH-ECHO-TSH-</a></div>

<div class="terminal-line"><strong style="color:#c084fc;">★ 2. Libre-Library — Local RAG Digital Library (Flagship)</strong></div>
<div class="terminal-line">   Stack: Python + ChromaDB + Ollama (nomic-embed / granite3.1) + PyPDF</div>
<div class="terminal-line">   Repo: <a href="https://github.com/K1ezy/Kieser-s-Libre-Library" target="_blank" style="color:#c084fc;">github.com/K1ezy/Kieser-s-Libre-Library</a></div>

<div class="terminal-line"><strong style="color:#38bdf8;">3. Inventory-Tracker-Activity-v1.1</strong></div>
<div class="terminal-line">   Stack: Vanilla JavaScript ES6 Classes, DOM Manipulation (3D print queue manager)</div>
<div class="terminal-line">   Repo: <a href="https://github.com/K1ezy/Inventory-Tracker-Activity-v1.1" target="_blank" style="color:#7dd3fc;">github.com/K1ezy/Inventory-Tracker-Activity-v1.1</a></div>

<div class="terminal-line"><strong style="color:#38bdf8;">4. sql-activity2-ojt-store</strong></div>
<div class="terminal-line">   Stack: Dockerized MySQL Relational Database, Multi-table JOINs, Automation</div>
<div class="terminal-line">   Repo: <a href="https://github.com/K1ezy/sql-activity2-ojt-store" target="_blank" style="color:#7dd3fc;">github.com/K1ezy/sql-activity2-ojt-store</a></div>

<div class="terminal-line"><strong style="color:#38bdf8;">5. task-api</strong></div>
<div class="terminal-line">   Stack: Node.js, Express.js, Docker MySQL REST API</div>
<div class="terminal-line">   Repo: <a href="https://github.com/K1ezy/task-api" target="_blank" style="color:#7dd3fc;">github.com/K1ezy/task-api</a></div>
    `,

    libre: () => `
<div class="terminal-line"><strong style="color:#c084fc;">★ FLAGSHIP PLATFORM: LIBRE-LIBRARY (LOCAL RAG)</strong></div>
<div class="terminal-line">TYPE: Offline-First AI Digital Library &amp; Semantic Document RAG</div>
<div class="terminal-line">STACK: Python, ChromaDB, Ollama (granite3.1-moe:1b, nomic-embed-text), PyPDF</div>
<div class="terminal-line">CORE ARCHITECTURE:</div>
<div class="terminal-line">  • Persistent vector storage with ChromaDB client</div>
<div class="terminal-line">  • Ollama local embeddings (nomic-embed-text) for zero cloud dependencies</div>
<div class="terminal-line">  • Semantic book search, interactive reader, study planner, and note suite</div>
<div class="terminal-line">  • Local LLM document synthesis without hallucination</div>
<div class="terminal-line">REPO: <a href="https://github.com/K1ezy/Kieser-s-Libre-Library" target="_blank" style="color:#c084fc;">github.com/K1ezy/Kieser-s-Libre-Library</a></div>
    `,

    weeks: () => `
<div class="terminal-line"><span class="cmd-highlight">Week 1 (June 26 - July 2):</span> Orientation at Kairos Coffee, freeCodeCamp HTML, Cat Photo App, Pet Adoption, Boilerplates.</div>
<div class="terminal-line"><span class="cmd-highlight">Week 2 (July 3 - July 9):</span> HTML Video/Audio players, SVG Heart Icon, Semantic tags (&lt;main&gt;, &lt;article&gt;, &lt;time&gt;).</div>
<div class="terminal-line"><span class="cmd-highlight">Week 3 (July 10 - July 16):</span> Forms &amp; Tables module (53 steps), LearnGitBranching (cherry-pick, rebase -i, HEAD).</div>
<div class="terminal-line"><span class="cmd-highlight">Week 4 (July 17 - July 23):</span> 122 steps of CSS, Specificity, Cascade, Box Model, Responsive Event Flyer, UI/UX theory.</div>
<div class="terminal-line"><span class="cmd-highlight">Week 5 (July 24 - July 30):</span> CSS Color systems (RGB/HSL), Transition to JavaScript (variables, let/const, string immutability).</div>
<div class="terminal-line"><span class="cmd-highlight">Week 6 (July 31 - Aug 7):</span> Docker &amp; MySQL e-commerce store (sql-activity2), REST API with Express (task-api).</div>
<div class="terminal-line"><span class="cmd-highlight">Week 7+ (Aug 8 - Aug 21):</span> 3D Print Inventory Tracker, Tech-Echo TSH RAG Platform, Final Evaluation, Certificate.</div>
    `,

    hours: () => `
<div class="terminal-line"><strong style="color:#fff;">CIVIL SERVICE FORM NO. 48 — DAILY TIME RECORD SUMMARY:</strong></div>
<div class="terminal-line">  • June 2026:    40 Hours  (Days 26, 27, 28, 29, 30)</div>
<div class="terminal-line">  • July 2026:   240 Hours  (Full Month Deployment)</div>
<div class="terminal-line">  • August 2026: 104 Hours  (Days 1 to 13, wrap-up &amp; capstone)</div>
<div class="terminal-line">  --------------------------------------------------</div>
<div class="terminal-line">  <strong style="color:#34d399;">TOTAL RENDERED: 384+ Gross / 324 Required Hours Logged (100% Verified)</strong></div>
    `,

    cert: () => {
      // Trigger modal view as well
      setTimeout(() => {
        openLightbox('assets/images/certificate_completion.jpg', 'Official Certificate of Completion awarded to Kieser Leandro Y. Loren for 324 Hours rendered at RAICOM LLC, August 21, 2026.');
      }, 300);
      return `
<div class="terminal-line"><strong style="color:#34d399;">✓ CERTIFICATE OF COMPLETION AWARDED:</strong></div>
<div class="terminal-line">Recipient: Kieser Leandro Y. Loren</div>
<div class="terminal-line">Hours: Three Hundred Twenty-Four (324) Hours</div>
<div class="terminal-line">Company: RAICOM LLC (Brgy. Telaje, Tandag City, Surigao del Sur)</div>
<div class="terminal-line">Conferred Date: August 21, 2026</div>
<div class="terminal-line">Signatory: Enrico Emil Dela Rosa (Software Engineer &amp; Supervisor)</div>
<div class="terminal-line"><em>[Opening certificate modal...]</em></div>
      `;
    },

    eval: () => `
<div class="terminal-line"><strong style="color:#10b981;">SUPERVISOR EVALUATION RATING: 5.0 / 5.0 (EXCELLENT)</strong></div>
<div class="terminal-line">  • Attendance &amp; Punctuality:     5 / 5 (Reports regularly on time)</div>
<div class="terminal-line">  • Technical Skills Performance:  5 / 5 (Completed tasks within expected time)</div>
<div class="terminal-line">  • Attitude &amp; Professionalism:    5 / 5 (Receptive to feedback, proactive)</div>
<div class="terminal-line">  • Supervisor Strength Comment:   "Familiar with A.I. use and modern developer workflows"</div>
<div class="terminal-line">  • Area for Improvement:          "Needs more experience reading/writing code without A.I. assistance"</div>
    `,

    contact: () => `
<div class="terminal-line">Email: <a href="mailto:kieserleandro@gmail.com" style="color:#7dd3fc;">kieserleandro@gmail.com</a></div>
<div class="terminal-line">GitHub: <a href="https://github.com/K1ezy" target="_blank" style="color:#7dd3fc;">https://github.com/K1ezy</a></div>
<div class="terminal-line">Location: Tandag City, Surigao Del Sur, Philippines</div>
<div class="terminal-line">University: North Eastern Mindanao State University (NEMSU)</div>
    `,

    clear: () => {
      output.innerHTML = '';
      return '';
    },
    cls: () => {
      output.innerHTML = '';
      return '';
    },
    date: () => `<div class="terminal-line">${new Date().toString()}</div>`,
    sudo: () => `<div class="terminal-line" style="color:#ef4444;">Permission denied: intern privileges active. Try asking supervisor Enrico! 😄</div>`
  };

  function executeCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    // Print command line
    const cmdEcho = document.createElement('div');
    cmdEcho.className = 'terminal-line';
    cmdEcho.innerHTML = `<span class="terminal-prompt">kieser@nemsu-raicom:~$</span> <span style="color:#fff;">${escapeHtml(trimmed)}</span>`;
    output.appendChild(cmdEcho);

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();

    if (commands[mainCmd]) {
      const res = commands[mainCmd]();
      if (res) {
        const resLine = document.createElement('div');
        resLine.innerHTML = res;
        output.appendChild(resLine);
      }
    } else {
      const errLine = document.createElement('div');
      errLine.className = 'terminal-line';
      errLine.style.color = '#ef4444';
      errLine.innerHTML = `command not found: ${escapeHtml(mainCmd)}. Type <span class="cmd-highlight">help</span> for a list of commands.`;
      output.appendChild(errLine);
    }

    input.value = '';
    screen.scrollTop = screen.scrollHeight;
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(input.value);
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        input.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        input.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        input.value = '';
      }
    }
  });

  quickPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cmd = pill.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
        input.focus();
      }
    });
  });

  // Clicking on terminal focuses input
  screen.addEventListener('click', () => {
    input.focus();
  });
}

/* ==========================================================================
   3. Weekly Accomplishment Filter
   ========================================================================== */
function initJournalFilters() {
  const buttons = document.querySelectorAll('.filter-pill');
  const items = document.querySelectorAll('.timeline-item');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

/* ==========================================================================
   4. Lightbox Modal
   ========================================================================== */
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const viewCertBtn = document.getElementById('btn-view-certificate');

  if (!modal) return;

  window.openLightbox = function(src, caption) {
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (img && cap) {
      img.src = src;
      cap.textContent = caption || '';
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  function closeLightbox() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-img');
      const caption = item.getAttribute('data-caption');
      if (src) {
        openLightbox(src, caption);
      }
    });
  });

  if (viewCertBtn) {
    viewCertBtn.addEventListener('click', () => {
      openLightbox('assets/images/certificate_completion.jpg', 'Official Certificate of Completion awarded to Kieser Leandro Y. Loren for 324 Hours rendered at RAICOM LLC, August 21, 2026.');
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   5. Animated Stat Counters
   ========================================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.metric-number');
  let started = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 1500;
          const step = Math.ceil(target / (duration / 25));
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = current;
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.2 });

  const metricsSection = document.querySelector('.metrics-section');
  if (metricsSection) observer.observe(metricsSection);
}

/* ==========================================================================
   6. Copy Link & Share Toast
   ========================================================================== */
function initShareButtons() {
  const shareBtn = document.getElementById('btn-copy-link');
  const mobileShareBtn = document.getElementById('btn-mobile-share');

  function copyCurrentLink() {
    const linkToCopy = window.location.href;
    navigator.clipboard.writeText(linkToCopy).then(() => {
      showToast('Blogsite link copied to clipboard!');
    }).catch(() => {
      showToast('Link: ' + linkToCopy);
    });
  }

  if (shareBtn) shareBtn.addEventListener('click', copyCurrentLink);
  if (mobileShareBtn) mobileShareBtn.addEventListener('click', copyCurrentLink);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* ==========================================================================
   7. Back-to-Top Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('btn-back-to-top');
  if (btn) {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   8. Scroll Spy for Active Navigation
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
}

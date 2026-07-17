/* ============================================================
   Net-Script — CyberSecurity Automation Platform Website
   script.js — Interactions, Animations, Canvas
   ============================================================ */

'use strict';

/* ============================================================
   1. NAVBAR — Scroll Effect & Mobile Menu
============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }
})();

/* ============================================================
   2. NETWORK CANVAS — Animated Background
============================================================ */
(function initNetworkCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId;
  let nodes = [];
  let width, height;

  const nodeCount = 30;
  const connectionDistance = 180;
  const nodeSpeed = 0.35;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * nodeSpeed,
        vy: (Math.random() - 0.5) * nodeSpeed,
        radius: Math.random() * 2 + 1.5,
        pulse: Math.random() * Math.PI * 2,
        type: Math.random() < 0.3 ? 'special' : 'normal',
      });
    }
  }

  function drawNode(node) {
    const pulseRadius = node.radius + Math.sin(node.pulse) * 2;
    const alpha = node.type === 'special' ? 0.85 : 0.55;

    ctx.beginPath();
    ctx.arc(node.x, node.y, pulseRadius, 0, Math.PI * 2);

    if (node.type === 'special') {
      ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
    } else {
      ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
    }
    ctx.fill();

    // Glow for special nodes
    if (node.type === 'special') {
      ctx.shadowColor = 'rgba(37, 99, 235, 0.6)';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function drawConnection(n1, n2, dist) {
    const alpha = Math.max(0, (connectionDistance - dist) / connectionDistance) * 0.3;
    ctx.beginPath();
    ctx.moveTo(n1.x, n1.y);
    ctx.lineTo(n2.x, n2.y);

    const isSpecial = n1.type === 'special' || n2.type === 'special';
    if (isSpecial) {
      ctx.strokeStyle = `rgba(37, 99, 235, ${alpha * 2})`;
    } else {
      ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
    }
    ctx.lineWidth = isSpecial ? 0.8 : 0.5;
    ctx.stroke();
  }

  // Traveling packet effect
  const packets = [];
  function spawnPacket() {
    if (packets.length < 6 && nodes.length > 1) {
      const fromIdx = Math.floor(Math.random() * nodes.length);
      let toIdx;
      do { toIdx = Math.floor(Math.random() * nodes.length); } while (toIdx === fromIdx);
      const from = nodes[fromIdx];
      const to = nodes[toIdx];
      const dist = Math.hypot(from.x - to.x, from.y - to.y);
      if (dist < connectionDistance) {
        packets.push({ from, to, progress: 0, speed: 0.008 + Math.random() * 0.006 });
      }
    }
  }

  function drawPackets() {
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.progress += p.speed;
      if (p.progress >= 1) {
        packets.splice(i, 1);
        continue;
      }
      const x = p.from.x + (p.to.x - p.from.x) * p.progress;
      const y = p.from.y + (p.to.y - p.from.y) * p.progress;

      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.9)';
      ctx.shadowColor = 'rgba(37, 99, 235, 1)';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  let frameCount = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update nodes
    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      node.pulse += 0.02;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));
    }

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < connectionDistance) {
          drawConnection(nodes[i], nodes[j], dist);
        }
      }
    }

    // Draw nodes
    for (const node of nodes) {
      drawNode(node);
    }

    // Spawn packets occasionally
    frameCount++;
    if (frameCount % 90 === 0) spawnPacket();
    drawPackets();

    animationId = requestAnimationFrame(animate);
  }

  resize();
  createNodes();
  animate();

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  }, { passive: true });
})();

/* ============================================================
   3. SCROLL REVEAL — Intersection Observer
============================================================ */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const index = Array.from(el.parentElement.children).indexOf(el);
          el.style.transitionDelay = `${Math.min(index * 0.1, 0.4)}s`;
          el.classList.add('visible');
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();

/* ============================================================
   4. STATS COUNTER — Count-Up Animation
============================================================ */
(function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (!statNumbers.length) return;

  function countUp(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => observer.observe(el));
})();

/* ============================================================
   5. SMOOTH SCROLL — Anchor Links
============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

/* ============================================================
   6. CONTACT FORM — Submit Handler
============================================================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('[Net-Script Website] Demo request:', data);

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending...';

    // Simulate submission (replace with real endpoint)
    setTimeout(() => {
      form.style.opacity = '0.5';
      form.style.pointerEvents = 'none';
      successMsg.classList.add('visible');
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Request Your Demo';
    }, 1200);
  });
})();

/* ============================================================
   7. ACTIVE NAV LINK — Highlight on Scroll
============================================================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const navHeight = document.getElementById('navbar')?.offsetHeight || 70;

  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= navHeight + 50) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // Add active nav style
  const style = document.createElement('style');
  style.textContent = `.nav-link.active { color: var(--text-primary); background: rgba(255,255,255,0.06); }`;
  document.head.appendChild(style);
})();

/* ============================================================
   8. ANALYZER HOP ANIMATION — Sequential reveal
============================================================ */
(function initAnalyzerAnimation() {
  const hops = document.querySelectorAll('.analyzer-hop');
  if (!hops.length) return;

  // Reset initially
  hops.forEach(hop => {
    hop.style.opacity = '0';
    hop.style.transform = 'translateX(-10px)';
    hop.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          hops.forEach((hop, i) => {
            setTimeout(() => {
              hop.style.opacity = '1';
              hop.style.transform = 'translateX(0)';
            }, i * 350);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const analyzerCard = document.querySelector('.analyzer-card');
  if (analyzerCard) observer.observe(analyzerCard);
})();

/* ============================================================
   9. PROVISION ARROWS ANIMATION — Staggered reveal
============================================================ */
(function initProvisionAnimation() {
  const arrows = document.querySelectorAll('.prov-arrow');
  if (!arrows.length) return;

  // Reset
  arrows.forEach(arrow => {
    arrow.style.opacity = '0';
    arrow.style.transform = 'translateX(-8px)';
    arrow.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          arrows.forEach((arrow, i) => {
            setTimeout(() => {
              arrow.style.opacity = '1';
              arrow.style.transform = 'translateX(0)';
            }, i * 200);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );

  const provDiagram = document.querySelector('.provision-diagram');
  if (provDiagram) observer.observe(provDiagram);
})();

/* ============================================================
   10. MATRIX ROW ANIMATION — Stagger
============================================================ */
(function initMatrixAnimation() {
  const rows = document.querySelectorAll('.matrix-row');
  if (!rows.length) return;

  rows.forEach(row => {
    row.style.opacity = '0';
    row.style.transition = 'opacity 0.4s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          rows.forEach((row, i) => {
            setTimeout(() => {
              row.style.opacity = '1';
            }, i * 80);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.1 }
  );

  const matrix = document.querySelector('.vendor-matrix');
  if (matrix) observer.observe(matrix);
})();

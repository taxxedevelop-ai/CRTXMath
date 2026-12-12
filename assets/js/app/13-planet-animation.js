/* CRTXMath — Animasi planet & bintang (canvas) */
  /* ===================== CANVAS BACKGROUND PLANET & BINTANG KOSMIK ===================== */
  let spaceAnimId = null;

  function initPlanetAnimation() {
    const canvas = document.getElementById('space-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const starCount = 180;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.35 + 0.1,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }

    const planets = [
      {
        name: 'Earth',
        distX: 0.2,
        distY: 0.28,
        radius: 28,
        color1: '#1e3a8a',
        color2: '#0284c7',
        colorAtmosphere: 'rgba(56, 189, 248, 0.45)',
        angle: 0,
        speed: 0.0006,
        orbitRadius: 180,
        hasMoon: true,
        moonAngle: 0,
        moonSpeed: 0.015,
        moonDist: 46,
        moonRadius: 6
      },
      {
        name: 'Mars',
        distX: 0.78,
        distY: 0.74,
        radius: 20,
        color1: '#7f1d1d',
        color2: '#ea580c',
        colorAtmosphere: 'rgba(239, 68, 68, 0.35)',
        angle: Math.PI,
        speed: 0.00045,
        orbitRadius: 150
      },
      {
        name: 'Saturn',
        distX: 0.82,
        distY: 0.22,
        radius: 34,
        color1: '#78350f',
        color2: '#fbbf24',
        colorAtmosphere: 'rgba(251, 191, 36, 0.3)',
        hasRing: true,
        ringInner: 42,
        ringOuter: 68,
        angle: Math.PI * 0.5,
        speed: 0.0003,
        orbitRadius: 210
      }
    ];

    const meteors = [];
    function spawnMeteor() {
      if (Math.random() < 0.016 && meteors.length < 3) {
        meteors.push({
          x: Math.random() * width * 0.9,
          y: Math.random() * height * 0.3,
          length: Math.random() * 80 + 50,
          speed: Math.random() * 6 + 7,
          angle: (Math.PI / 4) + (Math.random() * 0.2 - 0.1),
          alpha: 1
        });
      }
    }

    function renderSpace(ts) {
      if (!getAnimEnabled()) {
        ctx.clearRect(0, 0, width, height);
        spaceAnimId = null; /* berhenti total (tidak lagi memakai rAF) */
        return;
      }
      if (document.body.classList.contains('motion-lite')) {
        if (ts - (renderSpace._t || 0) < 33) { spaceAnimId = requestAnimationFrame(renderSpace); return; }
        renderSpace._t = ts;
      }

      ctx.clearRect(0, 0, width, height);

      // Stars
      for (let s of stars) {
        s.twinklePhase += s.twinkleSpeed;
        const currentAlpha = Math.max(0.1, Math.min(1, s.alpha + Math.sin(s.twinklePhase) * 0.3));
        s.y -= s.speed;
        if (s.y < 0) {
          s.y = height;
          s.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 231, 255, ${currentAlpha})`;
        ctx.fill();
      }

      // Meteors
      spawnMeteor();
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.018;

        if (m.alpha <= 0 || m.x > width || m.y > height) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;
        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, 'rgba(138, 180, 248, 0)');
        grad.addColorStop(1, `rgba(255, 255, 255, ${m.alpha})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Planets
      for (let p of planets) {
        p.angle += p.speed;
        const cx = width * p.distX + Math.cos(p.angle) * (p.orbitRadius * 0.5);
        const cy = height * p.distY + Math.sin(p.angle) * (p.orbitRadius * 0.35);

        // Atmosphere glow
        const glowGrad = ctx.createRadialGradient(cx, cy, p.radius * 0.8, cx, cy, p.radius * 1.6);
        glowGrad.addColorStop(0, p.colorAtmosphere);
        glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(cx, cy, p.radius * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        // Saturn Ring back
        if (p.hasRing) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-0.35);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.ringOuter, p.ringOuter * 0.28, 0, Math.PI, Math.PI * 2);
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
          ctx.lineWidth = 9;
          ctx.stroke();
          ctx.restore();
        }

        // Body
        const planetGrad = ctx.createRadialGradient(cx - p.radius * 0.35, cy - p.radius * 0.35, p.radius * 0.1, cx, cy, p.radius);
        planetGrad.addColorStop(0, p.color2);
        planetGrad.addColorStop(0.75, p.color1);
        planetGrad.addColorStop(1, '#05070d');
        ctx.beginPath();
        ctx.arc(cx, cy, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = planetGrad;
        ctx.fill();

        // Saturn Ring front
        if (p.hasRing) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-0.35);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.ringOuter, p.ringOuter * 0.28, 0, 0, Math.PI);
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
          ctx.lineWidth = 9;
          ctx.stroke();
          ctx.restore();
        }

        // Earth Moon
        if (p.hasMoon) {
          p.moonAngle += p.moonSpeed;
          const mx = cx + Math.cos(p.moonAngle) * p.moonDist;
          const my = cy + Math.sin(p.moonAngle) * (p.moonDist * 0.6);

          const moonGrad = ctx.createRadialGradient(mx - 2, my - 2, 1, mx, my, p.moonRadius);
          moonGrad.addColorStop(0, '#f1f5f9');
          moonGrad.addColorStop(1, '#64748b');
          ctx.beginPath();
          ctx.arc(mx, my, p.moonRadius, 0, Math.PI * 2);
          ctx.fillStyle = moonGrad;
          ctx.fill();
        }
      }

      spaceAnimId = requestAnimationFrame(renderSpace);
    }

    window.__restartSpace = function () { if (spaceAnimId === null) renderSpace(); };
    renderSpace();
  }


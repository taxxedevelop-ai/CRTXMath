(function () {
  var MOTION_KEY = 'crtxmath-motion-mode', HUD_KEY = 'crtxmath-hud-v1', ANIM_KEY = 'crtxmath-anim-enabled';
  var el = document.getElementById('galaxy-loader');
  if (!el) return;
  var mode = 'full', showLoader = true;
  try {
    mode = localStorage.getItem(MOTION_KEY) || '';
    if (!mode) {
      var a = localStorage.getItem(ANIM_KEY);
      mode = a === '0' ? 'off' : (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'lite' : 'full');
    }
    var h = JSON.parse(localStorage.getItem(HUD_KEY) || '{}');
    if (h && h.loader === false) showLoader = false;
    if (sessionStorage.getItem('crtx-force-loader')) { sessionStorage.removeItem('crtx-force-loader'); showLoader = true; }
  } catch (e) {}
  if (mode === 'off' || !showLoader) { el.parentNode.removeChild(el); return; }

  document.documentElement.classList.add('gl-lock');
  var lite = mode === 'lite';
  var cv = document.getElementById('galaxy-canvas');
  var ctx = cv.getContext('2d');
  var fill = document.getElementById('gl-fill'), pct = document.getElementById('gl-pct'), sub = document.getElementById('gl-sub');
  var dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 2);
  var W = 0, H = 0, cx = 0, cy = 0, R = 0;
  var TILT = -0.38, cosT = Math.cos(TILT), sinT = Math.sin(TILT), SQ = 0.4;

  /* Nebula (digambar sekali ke kanvas offscreen) */
  var neb = document.createElement('canvas'); neb.width = neb.height = 420;
  (function () {
    var n = neb.getContext('2d'), c = 210, i;
    var cols = ['99,102,241', '168,85,247', '236,72,153', '56,189,248'];
    for (i = 0; i < 16; i++) {
      var a = Math.random() * Math.PI * 2, d = Math.random() * 70, x = c + Math.cos(a) * d, y = c + Math.sin(a) * d, r = 50 + Math.random() * 80; /* d+r < 210: tidak terpotong tepi kanvas */
      var g = n.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + cols[i % 4] + ',.30)'); g.addColorStop(1, 'rgba(' + cols[i % 4] + ',0)');
      n.fillStyle = g; n.fillRect(0, 0, 420, 420);
    }
  })();

  /* Bintang galaksi spiral */
  var N = lite ? 650 : 1800, ARMS = 3, TWIST = 5.4, stars = [], i;
  for (i = 0; i < N; i++) {
    var r = Math.pow(Math.random(), 0.62), halo = Math.random() < 0.22, ang;
    if (halo) { ang = Math.random() * Math.PI * 2; r = Math.pow(Math.random(), 0.9) * 1.05; }
    else { ang = (i % ARMS) * (Math.PI * 2 / ARMS) + r * TWIST + (Math.random() - 0.5) * (0.9 - r * 0.45); }
    var cr, cg, cb;
    if (r < 0.25) { cr = 255; cg = 224; cb = 180; } else if (r < 0.6) { cr = 205; cg = 220; cb = 255; } else { cr = 170 + (Math.random() * 60 | 0); cg = 150 + (Math.random() * 40 | 0); cb = 255; }
    stars.push({ r: r, a: ang, s: Math.random() * 1.5 + 0.5, w: 0.00018 / (0.3 + r), tw: Math.random() * 6.28, c: 'rgb(' + cr + ',' + cg + ',' + cb + ')' });
  }
  var bg = [], BG = lite ? 90 : 240;
  for (i = 0; i < BG; i++) bg.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.2 + 0.3, tw: Math.random() * 6.28 });
  var shoot = [], nextShoot = 900;

  function size() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2; cy = H * 0.44; R = Math.min(W * 0.92, H * 1.15) * 0.5;
  }
  size(); window.addEventListener('resize', size);

  var t0 = performance.now(), MIN_T = lite ? 1600 : 2900, MAX_T = 6500, prog = 0, finishing = false, raf = 0, last = t0;
  var msgs = ['Menyalakan bintang…', 'Menyusun galaksi rumus…', 'Menghitung orbit planet…', 'Menyiapkan ruang catatan…', 'Siap menjelajah ✨'];

  function frame(now) {
    if (finishing) return;
    var e = now - t0, dt = now - last; last = now;
    var ready = document.readyState === 'complete' || e > MAX_T;
    var target = Math.min(e / MIN_T, ready ? 1 : 0.9);
    prog += (target - prog) * 0.09;
    var p = Math.min(prog, 1);
    fill.style.width = (p * 100).toFixed(1) + '%';
    pct.textContent = Math.round(p * 100) + '%';
    sub.textContent = msgs[Math.min(msgs.length - 1, Math.floor(p * msgs.length))];

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    var k, st;
    for (k = 0; k < bg.length; k++) {
      st = bg[k]; ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(e * 0.0012 + st.tw));
      ctx.fillStyle = '#cfd9ff'; ctx.fillRect(st.x * W, st.y * H, st.s, st.s);
    }
    ctx.globalCompositeOperation = 'lighter';
    /* nebula berputar pelan */
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(TILT + e * 0.00005); ctx.scale(1, SQ + 0.15);
    ctx.globalAlpha = 0.85; ctx.drawImage(neb, -R * 1.15, -R * 1.15, R * 2.3, R * 2.3); ctx.restore();
    /* bintang */
    var emerge = Math.min(1, e / 900);
    for (k = 0; k < stars.length; k++) {
      st = stars[k];
      var a = st.a + e * st.w * 6, rr = st.r * R * (0.35 + 0.65 * emerge);
      var x = Math.cos(a) * rr, y = Math.sin(a) * rr * SQ;
      var X = cx + x * cosT - y * sinT, Y = cy + x * sinT + y * cosT;
      ctx.globalAlpha = (0.45 + 0.55 * Math.abs(Math.sin(e * 0.002 + st.tw))) * emerge;
      ctx.fillStyle = st.c; ctx.fillRect(X, Y, st.s, st.s);
    }
    /* inti galaksi */
    var pulse = 1 + 0.06 * Math.sin(e * 0.003);
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.42 * pulse);
    g.addColorStop(0, 'rgba(255,240,215,.95)'); g.addColorStop(0.18, 'rgba(255,200,150,.5)'); g.addColorStop(0.5, 'rgba(150,120,255,.18)'); g.addColorStop(1, 'rgba(100,100,255,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.42 * pulse, R * 0.42 * pulse * 0.7, TILT, 0, 6.2832); ctx.fill();
    /* bintang jatuh */
    if (!lite) {
      nextShoot -= dt;
      if (nextShoot <= 0) { nextShoot = 1100 + Math.random() * 1500; shoot.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.45, vx: 7 + Math.random() * 4, vy: 3 + Math.random() * 2, l: 1 }); }
      for (k = shoot.length - 1; k >= 0; k--) {
        var s = shoot[k]; s.x += s.vx; s.y += s.vy; s.l -= 0.022;
        if (s.l <= 0) { shoot.splice(k, 1); continue; }
        var sg = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
        sg.addColorStop(0, 'rgba(255,255,255,' + s.l + ')'); sg.addColorStop(1, 'rgba(138,180,248,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = sg; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

    if (p > 0.995 && ready) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }

  function finish() {
    if (finishing) return; finishing = true;
    cancelAnimationFrame(raf);
    fill.style.width = '100%'; pct.textContent = '100%'; sub.textContent = msgs[msgs.length - 1];
    el.classList.add('gl-out');
    document.documentElement.classList.remove('gl-lock');
    window.removeEventListener('resize', size);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); try { window.dispatchEvent(new Event('crtx:ready')); } catch (e) {} }, 1000);
  }
  document.getElementById('gl-skip').addEventListener('click', finish);
  raf = requestAnimationFrame(frame);
  /* pengaman: kalau tab tersembunyi / rAF tertahan, tetap keluar */
  setTimeout(function () { if (!finishing) finish(); }, MAX_T + 2500);
})();

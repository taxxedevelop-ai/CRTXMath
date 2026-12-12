/* CRTXMath — Umpan balik sentuhan / haptic / gestur tactile */
  /* ===================== TACTILE TOUCH & HAPTIC FEEDBACK ===================== */
  let hapticEnabled = true;
  const HAPTIC_STORAGE_KEY = 'crtxmath-haptic-enabled';
  let audioCtx = null;

  function getHapticSetting() {
    try {
      const v = localStorage.getItem(HAPTIC_STORAGE_KEY);
      return v === null ? true : v === '1';
    } catch (e) {
      return true;
    }
  }

  function applyHapticSetting(enabled) {
    hapticEnabled = enabled;
    const btn = document.getElementById('haptic-toggle-topbar');
    if (btn) {
      btn.textContent = enabled ? '🔊 Sentuh: ON' : '🔇 Sentuh: OFF';
      btn.style.color = enabled ? '#8ab4f8' : '#8b8b90';
      btn.style.borderColor = enabled ? 'rgba(138, 180, 248, 0.35)' : 'rgba(255, 255, 255, 0.08)';
    }
  }

  function toggleHaptic() {
    const enabled = !hapticEnabled;
    try { localStorage.setItem(HAPTIC_STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
    applyHapticSetting(enabled);
    triggerTactileFeedback(null);
  }

  function playSoftClick() {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      if (audioCtx) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(820, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.012);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.012);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.015);
      }
    } catch (e) {}
  }

  function triggerTactileFeedback(e) {
    if (!hapticEnabled) return;
    playSoftClick();

    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch (err) {}
    }

    if (e && e.currentTarget) {
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'touch-ripple';
      const size = Math.max(rect.width, rect.height) * 1.5;
      ripple.style.width = ripple.style.height = size + 'px';
      const clickX = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const clickY = e.clientY ? e.clientY - rect.top : rect.height / 2;
      ripple.style.left = clickX + 'px';
      ripple.style.top = clickY + 'px';
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 450);
    }
  }

  function initTactileListeners() {
    document.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('button, .key, .subtab, .menu-cat-btn, .mode-item, .solve-btn, .home-start-btn, .home-join-btn, .preset-btn');
      if (btn) {
        triggerTactileFeedback({ currentTarget: btn, clientX: e.clientX, clientY: e.clientY });
      }
    }, { passive: true });
  }


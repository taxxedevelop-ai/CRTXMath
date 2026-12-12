/* CRTXMath — Animasi tombol/panel, pengaturan animasi, sub-tab */
  function animateBtnClick(el) {
    el.classList.remove('btn-pop');
    void el.offsetWidth;
    el.classList.add('btn-pop');
  }

  function animatePanel(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('mode-anim');
    void el.offsetWidth;
    el.classList.add('mode-anim');
  }

  const ANIM_STORAGE_KEY = 'crtxmath-anim-enabled';

  function getAnimEnabled() {
    try {
      const v = localStorage.getItem(ANIM_STORAGE_KEY);
      return v === null ? true : v === '1';
    } catch (e) {
      return true;
    }
  }

  function applyAnimSetting(enabled) {
    document.body.classList.toggle('anim-off', !enabled);
    const label = enabled ? '🟢 Animasi: ON' : '⚫ Animasi: OFF';
    const btn = document.getElementById('anim-toggle-btn');
    if (btn) {
      btn.textContent = label;
      btn.style.color = enabled ? '#8ab4f8' : '#8b8b90';
      btn.style.borderColor = enabled ? '#3a4a6e' : '#2a2a2e';
    }
    const btnTop = document.getElementById('anim-toggle-topbar');
    if (btnTop) {
      btnTop.textContent = label;
      btnTop.style.color = enabled ? '#8ab4f8' : '#8b8b90';
      btnTop.style.borderColor = enabled ? '#3a4a6e' : '#2a2a2e';
    }
    if (enabled && typeof window.__restartSpace === 'function') window.__restartSpace();
  }

  function toggleAnimasi() {
    const enabled = !getAnimEnabled();
    try { localStorage.setItem(ANIM_STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
    applyAnimSetting(enabled);
  }

  function switchSub(group, sub) {
    if (group === 'kamus') {
      const trEl = document.getElementById('kamus-translate');
      const dbEl = document.getElementById('kamus-database');
      const tmEl = document.getElementById('kamus-tambah');
      if (trEl) trEl.classList.toggle('hidden', sub !== 'translate');
      if (dbEl) dbEl.classList.toggle('hidden', sub !== 'database');
      if (tmEl) tmEl.classList.toggle('hidden', sub !== 'tambah');
      if (sub === 'database' && typeof renderKamusDatabaseView === 'function') {
        renderKamusDatabaseView();
      }
      return;
    }
    const container = document.getElementById('mode-panel-' + group);
    const topSubtabs = container.querySelector(':scope > .subtabs');
    topSubtabs.querySelectorAll('.subtab').forEach(el => {
      el.classList.toggle('active', el.dataset.sub === sub);
    });
    if (group === 'aljabar') {
      document.getElementById('aljabar-linear').classList.toggle('hidden', sub !== 'linear');
      document.getElementById('aljabar-kuadrat').classList.toggle('hidden', sub !== 'kuadrat');
      document.getElementById('aljabar-spldv').classList.toggle('hidden', sub !== 'spldv');
      document.getElementById('aljabar-spltv').classList.toggle('hidden', sub !== 'spltv');
    } else if (group === 'barisan') {
      document.getElementById('barisan-aritmatika').classList.toggle('hidden', sub !== 'aritmatika');
      document.getElementById('barisan-geometri').classList.toggle('hidden', sub !== 'geometri');
    } else if (group === 'kalkulus') {
      document.getElementById('kalkulus-turunan').classList.toggle('hidden', sub !== 'turunan');
      document.getElementById('kalkulus-integraltaktentu').classList.toggle('hidden', sub !== 'integraltaktentu');
      document.getElementById('kalkulus-integraltentu').classList.toggle('hidden', sub !== 'integraltentu');
      document.getElementById('kalkulus-limit').classList.toggle('hidden', sub !== 'limit');
    } else if (group === 'eksponen') {
      document.getElementById('eksponen-operasi').classList.toggle('hidden', sub !== 'operasi');
      document.getElementById('eksponen-persamaan').classList.toggle('hidden', sub !== 'persamaan');
    } else if (group === 'pertidaksamaan') {
      document.getElementById('pertidaksamaan-linear').classList.toggle('hidden', sub !== 'linear');
      document.getElementById('pertidaksamaan-kuadrat').classList.toggle('hidden', sub !== 'kuadrat');
    } else if (group === 'aritmetika') {
      document.getElementById('aritmetika-untungrugi').classList.toggle('hidden', sub !== 'untungrugi');
      document.getElementById('aritmetika-diskon').classList.toggle('hidden', sub !== 'diskon');
      document.getElementById('aritmetika-pajak').classList.toggle('hidden', sub !== 'pajak');
      document.getElementById('aritmetika-bruto').classList.toggle('hidden', sub !== 'bruto');
      document.getElementById('aritmetika-bunga').classList.toggle('hidden', sub !== 'bunga');
    } else if (group === 'logaritma') {
      document.getElementById('logaritma-sifat').classList.toggle('hidden', sub !== 'sifat');
      document.getElementById('logaritma-persamaan').classList.toggle('hidden', sub !== 'persamaan');
      document.getElementById('logaritma-pertidaksamaan').classList.toggle('hidden', sub !== 'pertidaksamaan');
    } else if (group === 'matriks') {
      document.getElementById('matriks-operasi').classList.toggle('hidden', sub !== 'operasi');
      document.getElementById('matriks-determinaninvers').classList.toggle('hidden', sub !== 'determinaninvers');
      document.getElementById('matriks-sarrus').classList.toggle('hidden', sub !== 'sarrus');
    } else if (group === 'vektor') {
      document.getElementById('vektor-operasi').classList.toggle('hidden', sub !== 'operasi');
      document.getElementById('vektor-panjangsudut').classList.toggle('hidden', sub !== 'panjangsudut');
    } else if (group === 'kesebangunan') {
      document.getElementById('kesebangunan-sisi').classList.toggle('hidden', sub !== 'sisi');
      document.getElementById('kesebangunan-garis').classList.toggle('hidden', sub !== 'garis');
      document.getElementById('kesebangunan-kongruen').classList.toggle('hidden', sub !== 'kongruen');
    } else if (group === 'trigonometri') {
      document.getElementById('trig-nilai').classList.toggle('hidden', sub !== 'nilai');
      document.getElementById('trig-sinus').classList.toggle('hidden', sub !== 'sinus');
      document.getElementById('trig-cosinus').classList.toggle('hidden', sub !== 'cosinus');
      document.getElementById('trig-luas').classList.toggle('hidden', sub !== 'luas');
      document.getElementById('trig-konversi').classList.toggle('hidden', sub !== 'konversi');
    } else if (group === 'statistika') {
      document.getElementById('statistika-data').classList.toggle('hidden', sub !== 'data');
      document.getElementById('statistika-permutasi').classList.toggle('hidden', sub !== 'permutasi');
      document.getElementById('statistika-peluang').classList.toggle('hidden', sub !== 'peluang');
    } else if (group === 'fisika') {
      document.getElementById('fisika-gerak').classList.toggle('hidden', sub !== 'gerak');
      document.getElementById('fisika-newton').classList.toggle('hidden', sub !== 'newton');
      document.getElementById('fisika-usaha').classList.toggle('hidden', sub !== 'usaha');
      document.getElementById('fisika-listrik').classList.toggle('hidden', sub !== 'listrik');
      document.getElementById('fisika-relativitas').classList.toggle('hidden', sub !== 'relativitas');
      document.getElementById('fisika-relativitasumum').classList.toggle('hidden', sub !== 'relativitasumum');
    } else if (group === 'kimia') {
      document.getElementById('kimia-mol').classList.toggle('hidden', sub !== 'mol');
      document.getElementById('kimia-konsentrasi').classList.toggle('hidden', sub !== 'konsentrasi');
      document.getElementById('kimia-ph').classList.toggle('hidden', sub !== 'ph');
    } else if (group === 'bahasapemrograman') {
      document.getElementById('bahasapemrograman-referensi').classList.toggle('hidden', sub !== 'referensi');
      document.getElementById('bahasapemrograman-solver').classList.toggle('hidden', sub !== 'solver');
    } else if (group === 'analisisdata') {
      document.getElementById('analisisdata-referensi').classList.toggle('hidden', sub !== 'referensi');
      document.getElementById('analisisdata-solver').classList.toggle('hidden', sub !== 'solver');
    } else if (group === 'keamanansiber') {
      document.getElementById('keamanansiber-referensi').classList.toggle('hidden', sub !== 'referensi');
      document.getElementById('keamanansiber-solver').classList.toggle('hidden', sub !== 'solver');
    } else if (group === 'editorkode') {
      document.getElementById('editorkode-web').classList.toggle('hidden', sub !== 'web');
      document.getElementById('editorkode-python').classList.toggle('hidden', sub !== 'python');
      document.getElementById('download-btn').title = sub === 'web' ? 'Unduh kode HTML/CSS/JS ini' : 'Unduh kode Python ini';
    } else if (group === 'bindo') {
      document.getElementById('bindo-ringkas').classList.toggle('hidden', sub !== 'ringkas');
      document.getElementById('bindo-idepokok').classList.toggle('hidden', sub !== 'idepokok');
      document.getElementById('bindo-jenisteks').classList.toggle('hidden', sub !== 'jenisteks');
      document.getElementById('bindo-referensi').classList.toggle('hidden', sub !== 'referensi');
    } else if (group === 'binggris') {
      document.getElementById('binggris-ringkas').classList.toggle('hidden', sub !== 'ringkas');
      document.getElementById('binggris-idepokok').classList.toggle('hidden', sub !== 'idepokok');
      document.getElementById('binggris-tenses').classList.toggle('hidden', sub !== 'tenses');
      document.getElementById('binggris-grammar').classList.toggle('hidden', sub !== 'grammar');
      document.getElementById('binggris-kamus').classList.toggle('hidden', sub !== 'kamus');
      document.getElementById('binggris-gaul').classList.toggle('hidden', sub !== 'gaul');
      document.getElementById('binggris-singkatan').classList.toggle('hidden', sub !== 'singkatan');
    } else if (group === 'bjepang') {
      document.getElementById('bjepang-hiragana').classList.toggle('hidden', sub !== 'hiragana');
      document.getElementById('bjepang-katakana').classList.toggle('hidden', sub !== 'katakana');
      document.getElementById('bjepang-kanji').classList.toggle('hidden', sub !== 'kanji');
      document.getElementById('bjepang-seharihari').classList.toggle('hidden', sub !== 'seharihari');
    } else if (group === 'ips') {
      document.getElementById('ips-pendapatan').classList.toggle('hidden', sub !== 'pendapatan');
      document.getElementById('ips-inflasi').classList.toggle('hidden', sub !== 'inflasi');
      document.getElementById('ips-elastisitas').classList.toggle('hidden', sub !== 'elastisitas');
      document.getElementById('ips-koperasi').classList.toggle('hidden', sub !== 'koperasi');
    } else if (group === 'geografi') {
      document.getElementById('geografi-skala').classList.toggle('hidden', sub !== 'skala');
      document.getElementById('geografi-kepadatan').classList.toggle('hidden', sub !== 'kepadatan');
      document.getElementById('geografi-pertumbuhan').classList.toggle('hidden', sub !== 'pertumbuhan');
      document.getElementById('geografi-waktu').classList.toggle('hidden', sub !== 'waktu');
    }
    animatePanel((group === 'trigonometri' ? 'trig' : group) + '-' + sub);
  }

  function switchPersamaanEksponenSub(sub) {
    const container = document.getElementById('eksponen-persamaan');
    const topSubtabs = container.querySelector(':scope > .subtabs');
    topSubtabs.querySelectorAll('.subtab').forEach(el => {
      el.classList.toggle('active', el.dataset.esub === sub);
    });
    document.getElementById('pers-basissama').classList.toggle('hidden', sub !== 'basissama');
    document.getElementById('pers-log').classList.toggle('hidden', sub !== 'log');
    animatePanel('pers-' + sub);
  }


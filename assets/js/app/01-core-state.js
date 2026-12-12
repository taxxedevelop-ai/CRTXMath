/* CRTXMath — Keadaan umum, riwayat, tab utama, menu mode */
  /* ===================== STATE UMUM ===================== */
  let history = [];
  let memory = 0;
  let currentModeName = 'home';
  const modeLabels = { home: 'Home', notes: 'Catatan', dukung: 'Dukung Developer', kamus: 'Kamus & Translate', standar: 'Standar', konversi: 'Konversi Mata Uang', aljabar: 'Aljabar', pertidaksamaan: 'Pertidaksamaan', aritmetika: 'Aritmetika Sosial', pythagoras: 'Pythagoras', barisan: 'Barisan & Deret', datar: 'Bangun Datar', ruang: 'Bangun Ruang', kalkulus: 'Kalkulus', eksponen: 'Eksponen', logaritma: 'Logaritma', matriks: 'Matriks', vektor: 'Vektor', kesebangunan: 'Kesebangunan', trigonometri: 'Trigonometri', statistika: 'Statistika & Peluang', fisika: 'Fisika', kimia: 'Kimia', informatika: 'Informatika', bahasapemrograman: 'Bahasa Pemrograman', bkomputasional: 'Berpikir Komputasional', analisisdata: 'Analisis Data & AI', keamanansiber: 'Keamanan Siber', dsi: 'Dampak Sosial Informatika', editorkode: 'Editor Kode', teksangka: 'Teks ↔ Angka', bindo: 'Bahasa Indonesia', binggris: 'Bahasa Inggris', bjepang: 'Bahasa Jepang', ips: 'Ekonomi (IPS)', geografi: 'Geografi' };

  const historyListEl = document.getElementById('history-list');
  const historyCountEl = document.getElementById('history-count');

  function addHistory(expr, result, modeTag) {
    history.unshift({ expr, result, modeTag });
    if (history.length > 30) history.pop();
    renderHistory();
  }
  function renderHistory() {
    historyCountEl.textContent = history.length;
    if (history.length === 0) {
      historyListEl.innerHTML = '<div class="history-empty">Belum ada riwayat perhitungan.</div>';
      return;
    }
    historyListEl.innerHTML = history.map(item => `
      <div class="history-item">
        <div class="mode-tag">${item.modeTag}</div>
        <div class="expr">${item.expr}</div>
        <div class="result">${item.result}</div>
      </div>
    `).join('');
  }
  function clearHistory() { history = []; renderHistory(); }

  function switchMainTab(tab) {
    const calcView = document.getElementById('view-calc');
    const historyView = document.getElementById('view-history');
    const tabCalc = document.getElementById('tab-calc');
    const tabHistory = document.getElementById('tab-history');
    if (tab === 'calc') {
      calcView.classList.remove('hidden');
      historyView.classList.add('hidden');
      tabCalc.classList.add('active');
      tabHistory.classList.remove('active');
    } else {
      calcView.classList.add('hidden');
      historyView.classList.remove('hidden');
      tabHistory.classList.add('active');
      tabCalc.classList.remove('active');
    }
  }

  /* ===================== UNDUH FILE ===================== */
  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadSelfHtml() {
    try {
      const webActive = !document.getElementById('editorkode-web').classList.contains('hidden');
      if (webActive) {
        downloadBlob(composeWebDoc(), 'kode-web.html', 'text/html');
      } else {
        const pyCode = document.getElementById('ek-py').value;
        downloadBlob(pyCode, 'kode-python.py', 'text/plain');
      }
    } catch (e) {
      alert('Gagal mengunduh file: ' + e.message + '\n\nCoba tahan/tap-lama judul tab browser lalu pilih "Unduh halaman", atau buka menu browser > Bagikan/Simpan halaman.');
    }
  }

  /* ===================== MENU MODE (hamburger, modal overlay) ===================== */
  function toggleModeMenu(e) {
    e.stopPropagation();
    document.getElementById('mode-menu-overlay').classList.toggle('hidden');
  }
  function closeModeMenu(e) {
    document.getElementById('mode-menu-overlay').classList.add('hidden');
  }
  function switchMenuCategory(cat) {
    document.querySelectorAll('.menu-cat-btn').forEach(el => {
      el.classList.toggle('active', el.dataset.cat === cat);
    });
    document.getElementById('menu-category-matematika').classList.toggle('hidden', cat !== 'matematika');
    document.getElementById('menu-category-ipa').classList.toggle('hidden', cat !== 'ipa');
    document.getElementById('menu-category-tik').classList.toggle('hidden', cat !== 'tik');
    document.getElementById('menu-category-bahasa').classList.toggle('hidden', cat !== 'bahasa');
    document.getElementById('menu-category-ips').classList.toggle('hidden', cat !== 'ips');
    animatePanel('menu-category-' + cat);
  }

  function switchMode(mode) {
    if (currentModeName === 'notes' && mode !== 'notes' && notesDataKey) lockNotes();
    currentModeName = mode;
    document.getElementById('tab-calc').textContent = modeLabels[mode];
    document.getElementById('tab-dukung').classList.toggle('hidden', mode === 'dukung');
    document.getElementById('tab-notes').classList.toggle('hidden', mode === 'notes');
    document.getElementById('menu-btn').classList.toggle('hidden', mode === 'home');
    document.getElementById('tab-history').classList.toggle('hidden', mode === 'home');
    document.getElementById('anim-toggle-topbar').classList.toggle('hidden', mode !== 'home');
    document.getElementById('download-btn').classList.toggle('hidden', mode !== 'editorkode');
    document.querySelectorAll('.mode-item').forEach(el => {
      el.classList.toggle('current', el.dataset.mode === mode);
    });
    ['home','dukung','notes','standar','konversi','aljabar','pertidaksamaan','aritmetika','pythagoras','barisan','datar','ruang','kalkulus','eksponen','logaritma','matriks','vektor','kesebangunan','trigonometri','statistika','fisika','kimia','informatika','bahasapemrograman','bkomputasional','analisisdata','keamanansiber','dsi','editorkode','teksangka','bindo','binggris','bjepang','ips','geografi'].forEach(m => {
      document.getElementById('mode-panel-' + m).classList.toggle('hidden', m !== mode);
    });
    if (mode === 'datar' || mode === 'ruang') renderShapeFields(mode);
    if (mode === 'dukung') dkInitUi();
    document.getElementById('mode-menu-overlay').classList.add('hidden');
    switchMainTab('calc');
    if (mode === 'notes') { renderNotesSecurityGate(); if(notesDataKey){renderNotesList();renderNoteEditor()} }
    animatePanel('mode-panel-' + mode);
  }


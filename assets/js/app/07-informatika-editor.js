/* CRTXMath — Informatika, referensi TIK, Editor Kode (web & Python) */
  /* ===================== MODE: INFORMATIKA ===================== */
  function renderInformatikaFields() {
    const basis = document.getElementById('inf-basis').value;
    const container = document.getElementById('inf-fields');
    const info = {
      '10': { label: 'Bilangan Desimal', placeholder: 'cth: 156', hint: 'Gunakan digit 0-9.' },
      '2': { label: 'Bilangan Biner', placeholder: 'cth: 10011100', hint: 'Gunakan digit 0 dan 1.' },
      '8': { label: 'Bilangan Oktal', placeholder: 'cth: 234', hint: 'Gunakan digit 0-7.' },
      '16': { label: 'Bilangan Heksadesimal', placeholder: 'cth: 9C', hint: 'Gunakan digit 0-9 dan A-F.' }
    };
    const d = info[basis];
    container.innerHTML = `
      <div class="field-label">${d.label}</div>
      <input id="inf-angka" class="field-input" type="text" placeholder="${d.placeholder}">
      <div class="formula-hint">${d.hint}</div>
    `;
    document.getElementById('inf-result').classList.remove('show');
    document.getElementById('inf-steps').classList.remove('show');
    document.getElementById('inf-steps-toggle').classList.remove('show');
  }

  /* ---- Helper tampilan ala tabel/kartu ---- */
  function divTableHtml(rows) {
    return `<div style="margin:10px 0;border:1px solid #232326;border-radius:8px;overflow:hidden;">` +
      `<div style="display:flex;background:#1c1c1f;padding:6px 10px;font-weight:600;color:#94a3b8;font-size:12.5px;"><div style="flex:1;">Pembagian</div><div style="width:60px;text-align:center;">Sisa</div></div>` +
      rows.map(r => `<div style="display:flex;padding:6px 10px;border-top:1px solid #232326;font-family:monospace;color:#d4d4d8;font-size:13px;"><div style="flex:1;">${r.div}</div><div style="width:60px;text-align:center;color:#8ab4f8;font-weight:600;">${r.sisa}</div></div>`).join('') +
      `</div>`;
  }
  function groupBoxHtml(original, groups) {
    return `<div style="font-family:monospace;background:#1c1c1f;border:1px solid #232326;border-radius:8px;padding:10px 12px;margin:8px 0;color:#d4d4d8;font-size:13.5px;">${original}<br>= ${groups.join('  ')}</div>`;
  }
  function pairListHtml(lefts, rights) {
    return `<ul style="margin:6px 0;padding-left:18px;color:#d4d4d8;font-size:13.5px;">` +
      lefts.map((l, i) => `<li style="margin-bottom:2px;">${l} = <b style="color:#8ab4f8;">${rights[i]}</b></li>`).join('') +
      `</ul>`;
  }
  function checkLineHtml(label, value) {
    return `<div style="color:#81c995;font-weight:600;margin-top:4px;">✅ ${label} = ${value}</div>`;
  }

  /* ---- Helper konversi basis ---- */
  function decimalToBinaryDivision(n) {
    if (n === 0) return { binary: '0', rows: [{ div: '0 ÷ 2 = 0', sisa: '0' }] };
    let num = n; const rows = []; const bits = [];
    while (num > 0) {
      const q = Math.floor(num / 2); const r = num % 2;
      rows.push({ div: `${num} ÷ 2 = ${q}`, sisa: String(r) });
      bits.push(String(r));
      num = q;
    }
    return { binary: bits.reverse().join(''), rows };
  }
  function binaryToGroups(binStr, groupSize) {
    const padLen = (groupSize - (binStr.length % groupSize)) % groupSize;
    const padded = '0'.repeat(padLen) + binStr;
    const groups = padded.match(new RegExp(`.{1,${groupSize}}`, 'g')) || [padded];
    return { padded, groups };
  }
  function octalDigitToBin3(d) { return parseInt(d, 8).toString(2).padStart(3, '0'); }
  function hexDigitToBin4(d) { return parseInt(d, 16).toString(2).padStart(4, '0'); }

  function stepBinerKeBase(binerResult, groupSize, baseName, base, langkahNum) {
    const { groups } = binaryToGroups(binerResult, groupSize);
    const digits = groups.map(g => parseInt(g, 2).toString(base).toUpperCase());
    const result = digits.join('');
    const html = `<b>Langkah ${langkahNum}. Biner → ${baseName}</b><br>Kelompokkan ${groupSize} bit dari kanan.` +
      groupBoxHtml(binerResult, groups) + `Konversi:` + pairListHtml(groups, digits) + checkLineHtml(baseName, result);
    return { text: html, result };
  }
  function stepDigitKeBiner(raw, digitToBinFn, groupSize, fromBaseName, langkahNum) {
    const digits = raw.split('');
    const groups = digits.map(d => digitToBinFn(d));
    const concatenated = groups.join('');
    const result = concatenated.replace(/^0+(?=.)/, '') || '0';
    const html = `<b>Langkah ${langkahNum}. ${fromBaseName} → Biner</b><br>Ubah tiap digit ${fromBaseName.toLowerCase()} langsung menjadi ${groupSize} bit biner.` +
      groupBoxHtml(raw, groups) + `Konversi:` + pairListHtml(digits, groups) + checkLineHtml('Biner', result);
    return { text: html, result };
  }
  function stepKeDesimalPosisi(raw, base, baseName, langkahNum) {
    const digits = raw.split('');
    const n = digits.length;
    const terms = digits.map((d, i) => {
      const power = n - 1 - i;
      const val = parseInt(d, base);
      const label = base === 16 && val >= 10 ? `${d}(${val})` : d;
      return `${label}×${base}${power !== 1 ? `^${power}` : ''}`;
    }).join(' + ');
    const decimalValue = parseInt(raw, base);
    const html = `<b>Langkah ${langkahNum}. ${baseName} → Desimal</b><br>Kalikan tiap digit dengan ${base} dipangkatkan posisinya (dihitung dari kanan, mulai 0), lalu jumlahkan.<br>` +
      `<span style="font-family:monospace;color:#d4d4d8;">${terms} = ${decimalValue}</span>` + checkLineHtml('Desimal', decimalValue);
    return { text: html, result: String(decimalValue) };
  }

  function solveInformatika() {
    const basis = parseInt(document.getElementById('inf-basis').value, 10);
    const raw = document.getElementById('inf-angka').value.trim().toUpperCase();
    const box = document.getElementById('inf-result');
    box.classList.add('show');

    if (raw === '') { box.innerHTML = '<div class="result-error">Isi bilangan yang mau dikonversi.</div>'; return; }

    const validChars = '0123456789ABCDEF'.slice(0, basis).split('');
    for (const ch of raw) {
      if (!validChars.includes(ch)) {
        box.innerHTML = `<div class="result-error">"${raw}" bukan bilangan basis ${basis} yang valid. Digit yang boleh dipakai: ${validChars.join(', ')}.</div>`;
        return;
      }
    }

    const steps = [];
    let desimalResult, binerResult, oktalResult, heksaResult;

    if (basis === 10) {
      desimalResult = raw;
      const decimalValue = parseInt(raw, 10);
      const { binary, rows } = decimalToBinaryDivision(decimalValue);
      binerResult = binary;
      steps.push({ text: `<b>Langkah 1. Desimal → Biner</b><br>Bagi ${decimalValue} dengan 2 berulang kali, catat sisa pembagiannya.` + divTableHtml(rows) + `Baca sisa dari bawah ke atas: <b>${binerResult}</b>` + checkLineHtml('Biner', binerResult) });
      const langkah2 = stepBinerKeBase(binerResult, 4, 'Hexa', 16, 2); steps.push({ text: langkah2.text }); heksaResult = langkah2.result;
      const langkah3 = stepBinerKeBase(binerResult, 3, 'Octal', 8, 3); steps.push({ text: langkah3.text }); oktalResult = langkah3.result;
    } else if (basis === 2) {
      binerResult = raw;
      const langkah1 = stepKeDesimalPosisi(raw, 2, 'Biner', 1); steps.push({ text: langkah1.text }); desimalResult = langkah1.result;
      const langkah2 = stepBinerKeBase(binerResult, 4, 'Hexa', 16, 2); steps.push({ text: langkah2.text }); heksaResult = langkah2.result;
      const langkah3 = stepBinerKeBase(binerResult, 3, 'Octal', 8, 3); steps.push({ text: langkah3.text }); oktalResult = langkah3.result;
    } else if (basis === 8) {
      oktalResult = raw;
      const langkah1 = stepKeDesimalPosisi(raw, 8, 'Oktal', 1); steps.push({ text: langkah1.text }); desimalResult = langkah1.result;
      const langkah2 = stepDigitKeBiner(raw, octalDigitToBin3, 3, 'Oktal', 2); steps.push({ text: langkah2.text }); binerResult = langkah2.result;
      const langkah3 = stepBinerKeBase(binerResult, 4, 'Hexa', 16, 3); steps.push({ text: langkah3.text }); heksaResult = langkah3.result;
    } else {
      heksaResult = raw;
      const langkah1 = stepKeDesimalPosisi(raw, 16, 'Heksadesimal', 1); steps.push({ text: langkah1.text }); desimalResult = langkah1.result;
      const langkah2 = stepDigitKeBiner(raw, hexDigitToBin4, 4, 'Heksadesimal', 2); steps.push({ text: langkah2.text }); binerResult = langkah2.result;
      const langkah3 = stepBinerKeBase(binerResult, 3, 'Octal', 8, 3); steps.push({ text: langkah3.text }); oktalResult = langkah3.result;
    }

    steps.push({ text: `<b>Jawaban akhir</b><ul style="margin:6px 0;padding-left:18px;color:#d4d4d8;font-size:13.5px;">` +
      `<li>Desimal = <b style="color:#8ab4f8;">${desimalResult}</b></li>` +
      `<li>Biner = <b style="color:#8ab4f8;">${binerResult}</b></li>` +
      `<li>Hexa = <b style="color:#8ab4f8;">${heksaResult}</b></li>` +
      `<li>Octal = <b style="color:#8ab4f8;">${oktalResult}</b></li></ul>` });

    box.innerHTML = `
      <div class="result-line">Desimal = <b>${desimalResult}</b></div>
      <div class="result-line">Biner = <b>${binerResult}</b></div>
      <div class="result-line">Oktal = <b>${oktalResult}</b></div>
      <div class="result-line">Heksadesimal = <b>${heksaResult}</b></div>
    `;
    addHistory(`Konversi ${raw} (basis ${basis})`, `Desimal=${desimalResult}, Biner=${binerResult}, Oktal=${oktalResult}, Heksa=${heksaResult}`, 'Informatika · Konversi Basis');
    renderSteps('inf-steps', 'inf-steps-toggle', 'Cara Penyelesaian — Konversi Basis Bilangan', steps);
  }

  /* ===================== MODE: BAHASA PEMROGRAMAN ===================== */
  function filterReferensiProg() {
    const q = document.getElementById('prog-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#bahasapemrograman-referensi .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('prog-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  const PROG_BIGO = {
    o1: {
      notation: 'O(1)', nama: 'Konstan',
      penjelasan: 'Jumlah langkah tidak berubah walau data (n) makin banyak. Contoh: mengambil elemen array lewat index, atau mengecek satu data saja.',
      contohKode: 'ambil elemen pertama dari daftar',
      calc: n => 1
    },
    on: {
      notation: 'O(n)', nama: 'Linear',
      penjelasan: 'Jumlah langkah naik sebanding lurus dengan jumlah data (n). Contoh: satu perulangan for yang membaca semua elemen sekali.',
      contohKode: 'for i = 1 to n:\n  proses(i)',
      calc: n => n
    },
    ologn: {
      notation: 'O(log n)', nama: 'Logaritmik',
      penjelasan: 'Tiap langkah membuang setengah data yang tersisa, sehingga jumlah langkah tumbuh sangat lambat. Contoh: pencarian biner (binary search) pada data terurut.',
      contohKode: 'selama data > 1:\n  bagi dua data',
      calc: n => Math.max(1, Math.ceil(Math.log2(n)))
    },
    onlogn: {
      notation: 'O(n log n)', nama: 'Linearitmik',
      penjelasan: 'Gabungan dari n proses, masing-masing melakukan langkah logaritmik. Contoh: algoritma pengurutan efisien seperti merge sort dan quicksort (rata-rata).',
      contohKode: 'for i = 1 to n:\n  (proses bagi-dua data)',
      calc: n => Math.round(n * Math.max(1, Math.ceil(Math.log2(n))))
    },
    on2: {
      notation: 'O(n²)', nama: 'Kuadratik',
      penjelasan: 'Ada dua perulangan bersarang yang masing-masing berjalan sampai n. Contoh: bubble sort, membandingkan tiap pasang elemen dalam dua for bersarang.',
      contohKode: 'for i = 1 to n:\n  for j = 1 to n:\n    proses(i, j)',
      calc: n => n * n
    },
    on3: {
      notation: 'O(n³)', nama: 'Kubik',
      penjelasan: 'Tiga perulangan bersarang, masing-masing berjalan sampai n. Contoh: perkalian matriks versi sederhana (naif).',
      contohKode: 'for i: for j: for k:\n  proses(i, j, k)',
      calc: n => n * n * n
    },
    o2n: {
      notation: 'O(2ⁿ)', nama: 'Eksponensial',
      penjelasan: 'Jumlah langkah berlipat dua setiap penambahan satu data, biasanya muncul pada rekursi yang bercabang dua tanpa optimasi. Contoh: menghitung deret Fibonacci secara rekursif naif.',
      contohKode: 'fib(n) = fib(n-1) + fib(n-2)',
      calc: n => Math.pow(2, Math.min(n, 40))
    }
  };

  function solveProgBigO() {
    const key = document.getElementById('prog-bigo-select').value;
    const selText = document.getElementById('prog-bigo-select').selectedOptions[0].text;
    const nRaw = document.getElementById('prog-bigo-n').value.trim();
    const n = nRaw === '' ? 10 : parseInt(nRaw, 10);
    const box = document.getElementById('prog-bigo-result');
    box.classList.add('show');

    if (isNaN(n) || n <= 0) {
      box.innerHTML = '<div class="result-error">Isi jumlah data (n) dengan bilangan bulat positif.</div>';
      return;
    }

    const d = PROG_BIGO[key];
    const langkah = d.calc(n);

    box.innerHTML = `
      <div class="result-line">Kompleksitas = <b>${d.notation}</b> (${d.nama})</div>
      <div class="result-line" style="color:#64748b">Perkiraan jumlah langkah untuk n = ${n}: ~${langkah.toLocaleString('id-ID')}</div>
    `;

    const steps = [];
    steps.push({ text: `<b>Langkah 1. Kenali pola perulangan/algoritma</b><br>Pola yang dipilih: <i>${selText}</i>.` });
    steps.push({ text: `<b>Langkah 2. Tentukan notasi Big-O</b><br>Pola ini termasuk kompleksitas <b>${d.notation} (${d.nama})</b>.<br>${d.penjelasan}<br>Contoh bentuk pseudocode-nya:<br><span style="font-family:monospace;white-space:pre-wrap;background:#1c1c1f;border:1px solid #232326;border-radius:8px;padding:8px 10px;display:inline-block;margin-top:4px;color:#d4d4d8;">${d.contohKode}</span>` });

    const compareNs = [10, 100, 1000];
    const rows = compareNs.map(cn => `<div style="display:flex;padding:6px 10px;border-top:1px solid #232326;font-family:monospace;color:#d4d4d8;font-size:13px;"><div style="flex:1;">n = ${cn}</div><div style="width:130px;text-align:center;color:#8ab4f8;font-weight:600;">~${d.calc(cn).toLocaleString('id-ID')} langkah</div></div>`).join('');
    steps.push({ text: `<b>Langkah 3. Bandingkan pertumbuhannya</b><br>Semakin besar n, makin terasa bedanya:<div style="margin:10px 0;border:1px solid #232326;border-radius:8px;overflow:hidden;"><div style="display:flex;background:#1c1c1f;padding:6px 10px;font-weight:600;color:#94a3b8;font-size:12.5px;"><div style="flex:1;">Jumlah Data</div><div style="width:130px;text-align:center;">Perkiraan Langkah</div></div>${rows}</div>` });
    steps.push({ text: `<b>Jawaban akhir</b><br>Kompleksitas algoritma untuk pola ini adalah <b style="color:#8ab4f8;">${d.notation}</b> — tergolong <b>${d.nama}</b>. Untuk n = ${n}, diperkirakan butuh sekitar <b style="color:#8ab4f8;">${langkah.toLocaleString('id-ID')}</b> langkah.` });

    addHistory(`Kompleksitas: ${selText}`, `${d.notation} (${d.nama}), n=${n} → ~${langkah.toLocaleString('id-ID')} langkah`, 'Bahasa Pemrograman · Kompleksitas Algoritma');
    renderSteps('prog-bigo-steps', 'prog-bigo-steps-toggle', 'Cara Penyelesaian — Analisis Kompleksitas Algoritma', steps);
  }

  /* ===================== MODE: BERPIKIR KOMPUTASIONAL ===================== */
  function filterReferensiBkomp() {
    const q = document.getElementById('bkomp-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#mode-panel-bkomputasional .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('bkomp-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  /* ===================== MODE: ANALISIS DATA & AI ===================== */
  function filterReferensiAnalisisdata() {
    const q = document.getElementById('analisisdata-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#analisisdata-referensi .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('analisisdata-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function solveAnalisisdataAI() {
    const box = document.getElementById('ad-result');
    box.classList.add('show');
    const raw = {
      tp: document.getElementById('ad-tp').value.trim(),
      tn: document.getElementById('ad-tn').value.trim(),
      fp: document.getElementById('ad-fp').value.trim(),
      fn: document.getElementById('ad-fn').value.trim()
    };
    if (raw.tp === '' || raw.tn === '' || raw.fp === '' || raw.fn === '') {
      box.innerHTML = '<div class="result-error">Isi keempat nilai: TP, TN, FP, dan FN.</div>';
      return;
    }
    const tp = parseInt(raw.tp, 10), tn = parseInt(raw.tn, 10), fp = parseInt(raw.fp, 10), fn = parseInt(raw.fn, 10);
    if ([tp, tn, fp, fn].some(v => isNaN(v) || v < 0)) {
      box.innerHTML = '<div class="result-error">TP, TN, FP, dan FN harus berupa bilangan bulat ≥ 0.</div>';
      return;
    }
    const total = tp + tn + fp + fn;
    if (total === 0) {
      box.innerHTML = '<div class="result-error">Total data tidak boleh 0. Isi minimal satu nilai lebih dari 0.</div>';
      return;
    }
    const akurasi = (tp + tn) / total;
    const presisi = (tp + fp) === 0 ? null : tp / (tp + fp);
    const recall = (tp + fn) === 0 ? null : tp / (tp + fn);
    const f1 = (presisi === null || recall === null || (presisi + recall) === 0) ? null : 2 * presisi * recall / (presisi + recall);
    const pct = v => v === null ? '–' : (v * 100).toFixed(1) + '%';

    box.innerHTML = `
      <div class="result-line">Akurasi = <b>${pct(akurasi)}</b></div>
      <div class="result-line">Presisi = <b>${pct(presisi)}</b></div>
      <div class="result-line">Recall = <b>${pct(recall)}</b></div>
      <div class="result-line">F1-Score = <b>${pct(f1)}</b></div>
    `;

    const steps = [];
    steps.push({ text: `<b>Langkah 1. Susun data</b><br>TP = ${tp}, TN = ${tn}, FP = ${fp}, FN = ${fn}.<br>Total data = ${tp} + ${tn} + ${fp} + ${fn} = <b>${total}</b>.` });
    steps.push({ text: `<b>Langkah 2. Hitung Akurasi</b><br>Akurasi = (TP + TN) ÷ Total = (${tp} + ${tn}) ÷ ${total} = <b style="color:#8ab4f8;">${pct(akurasi)}</b><br>Mengukur seberapa sering model benar secara keseluruhan.` });
    steps.push({ text: presisi === null
      ? `<b>Langkah 3. Hitung Presisi</b><br>Tidak bisa dihitung karena TP + FP = 0 (model tidak pernah memprediksi positif).`
      : `<b>Langkah 3. Hitung Presisi</b><br>Presisi = TP ÷ (TP + FP) = ${tp} ÷ (${tp} + ${fp}) = <b style="color:#8ab4f8;">${pct(presisi)}</b><br>Dari semua yang diprediksi positif, berapa persen yang benar-benar positif.` });
    steps.push({ text: recall === null
      ? `<b>Langkah 4. Hitung Recall</b><br>Tidak bisa dihitung karena TP + FN = 0 (tidak ada data positif sama sekali).`
      : `<b>Langkah 4. Hitung Recall</b><br>Recall = TP ÷ (TP + FN) = ${tp} ÷ (${tp} + ${fn}) = <b style="color:#8ab4f8;">${pct(recall)}</b><br>Dari semua data yang sebenarnya positif, berapa persen yang berhasil terdeteksi model.` });
    steps.push({ text: f1 === null
      ? `<b>Langkah 5. Hitung F1-Score</b><br>Tidak bisa dihitung karena Presisi atau Recall tidak tersedia.`
      : `<b>Langkah 5. Hitung F1-Score</b><br>F1 = 2 × (Presisi × Recall) ÷ (Presisi + Recall) = 2 × (${presisi.toFixed(3)} × ${recall.toFixed(3)}) ÷ (${presisi.toFixed(3)} + ${recall.toFixed(3)}) = <b style="color:#8ab4f8;">${pct(f1)}</b><br>Rata-rata harmonik Presisi dan Recall — berguna kalau datanya tidak seimbang.` });
    steps.push({ text: `<b>Jawaban akhir</b><br>Akurasi = <b style="color:#8ab4f8;">${pct(akurasi)}</b>, Presisi = <b style="color:#8ab4f8;">${pct(presisi)}</b>, Recall = <b style="color:#8ab4f8;">${pct(recall)}</b>, F1-Score = <b style="color:#8ab4f8;">${pct(f1)}</b>.` });

    addHistory(`Evaluasi Model AI (TP=${tp}, TN=${tn}, FP=${fp}, FN=${fn})`, `Akurasi=${pct(akurasi)}, Presisi=${pct(presisi)}, Recall=${pct(recall)}, F1=${pct(f1)}`, 'Analisis Data & AI · Evaluasi Model');
    renderSteps('ad-steps', 'ad-steps-toggle', 'Cara Penyelesaian — Evaluasi Model AI', steps);
  }

  /* ===================== MODE: KEAMANAN SIBER ===================== */
  function filterReferensiKS() {
    const q = document.getElementById('ks-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#keamanansiber-referensi .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('ks-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  function solveKeamananSiber() {
    const pw = document.getElementById('ks-pw').value;
    const box = document.getElementById('ks-result');
    box.classList.add('show');

    if (pw === '') {
      box.innerHTML = '<div class="result-error">Ketik dulu kata sandi yang mau dicek.</div>';
      return;
    }

    const panjang = pw.length;
    const adaHurufBesar = /[A-Z]/.test(pw);
    const adaHurufKecil = /[a-z]/.test(pw);
    const adaAngka = /[0-9]/.test(pw);
    const adaSimbol = /[^A-Za-z0-9]/.test(pw);
    const jenisTerpakai = [adaHurufBesar, adaHurufKecil, adaAngka, adaSimbol].filter(Boolean).length;

    let skor = 0;
    if (panjang >= 8) skor++;
    if (panjang >= 12) skor++;
    if (panjang >= 16) skor++;
    skor += jenisTerpakai;

    let kategori, warna;
    if (skor <= 2) { kategori = 'Sangat Lemah'; warna = '#f87171'; }
    else if (skor <= 4) { kategori = 'Lemah'; warna = '#fb923c'; }
    else if (skor <= 5) { kategori = 'Sedang'; warna = '#facc15'; }
    else if (skor <= 6) { kategori = 'Kuat'; warna = '#4ade80'; }
    else { kategori = 'Sangat Kuat'; warna = '#22c55e'; }

    const catatan = [];
    if (panjang < 8) catatan.push('Terlalu pendek (di bawah 8 karakter) — sangat mudah ditebak/dibobol.');
    else if (panjang < 12) catatan.push('Sebaiknya diperpanjang lagi hingga minimal 12 karakter.');
    if (!adaHurufBesar) catatan.push('Belum ada huruf besar (A-Z).');
    if (!adaHurufKecil) catatan.push('Belum ada huruf kecil (a-z).');
    if (!adaAngka) catatan.push('Belum ada angka (0-9).');
    if (!adaSimbol) catatan.push('Belum ada simbol (mis. ! @ # $ %).');
    if (catatan.length === 0) catatan.push('Sudah memakai kombinasi lengkap dan cukup panjang — pertahankan!');

    box.innerHTML = `
      <div class="result-line">Panjang = <b>${panjang} karakter</b></div>
      <div class="result-line">Jenis karakter terpakai = <b>${jenisTerpakai} dari 4</b> (huruf besar, huruf kecil, angka, simbol)</div>
      <div class="result-line">Kategori kekuatan = <b style="color:${warna}">${kategori}</b></div>
    `;

    const steps = [];
    steps.push({ text: `<b>Langkah 1. Cek panjang kata sandi</b><br>Panjang kata sandi = <b>${panjang} karakter</b>.<br>Semakin panjang, semakin sulit ditebak lewat serangan brute-force (mencoba semua kemungkinan kombinasi).` });
    steps.push({ text: `<b>Langkah 2. Cek variasi jenis karakter</b><br>Huruf besar: ${adaHurufBesar ? '✅ ada' : '❌ tidak ada'}<br>Huruf kecil: ${adaHurufKecil ? '✅ ada' : '❌ tidak ada'}<br>Angka: ${adaAngka ? '✅ ada' : '❌ tidak ada'}<br>Simbol: ${adaSimbol ? '✅ ada' : '❌ tidak ada'}<br>Total jenis terpakai = <b>${jenisTerpakai} dari 4</b>. Makin banyak jenis karakter, makin besar jumlah kombinasi yang harus dicoba peretas.` });
    steps.push({ text: `<b>Langkah 3. Tentukan kategori kekuatan</b><br>Berdasarkan gabungan panjang dan variasi karakter, kata sandi ini masuk kategori <b style="color:${warna}">${kategori}</b>.` });
    steps.push({ text: `<b>Catatan &amp; saran</b><br>${catatan.map(c => '• ' + c).join('<br>')}` });
    steps.push({ text: `<b>Jawaban akhir</b><br>Kekuatan kata sandi: <b style="color:${warna}">${kategori}</b> (${panjang} karakter, ${jenisTerpakai} dari 4 jenis karakter).` });

    addHistory(`Cek kekuatan kata sandi (${panjang} karakter)`, `Kategori: ${kategori}`, 'Keamanan Siber · Cek Kekuatan Kata Sandi');
    renderSteps('ks-steps', 'ks-steps-toggle', 'Cara Penyelesaian — Cek Kekuatan Kata Sandi', steps);
  }

  /* ===================== MODE: DAMPAK SOSIAL INFORMATIKA ===================== */
  function filterReferensiDSI() {
    const q = document.getElementById('dsi-ref-search').value.trim().toLowerCase();
    const cards = document.querySelectorAll('#mode-panel-dsi .bindo-card');
    let anyVisible = false;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = q === '' || text.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) anyVisible = true;
    });
    document.getElementById('dsi-ref-empty').classList.toggle('hidden', anyVisible || q === '');
  }

  /* ===================== MODE: EDITOR KODE ===================== */
  function composeWebDoc() {
    const html = document.getElementById('ek-html').value;
    const css = document.getElementById('ek-css').value;
    const js = document.getElementById('ek-js').value;
    let doc = html;
    const styleTag = '<style>\n' + css + '\n</style>';
    const scriptTag = '<script>\n' + js + '\n<\/script>';
    if (doc.includes('</head>')) {
      doc = doc.replace('</head>', styleTag + '\n</head>');
    } else {
      doc = styleTag + '\n' + doc;
    }
    if (doc.includes('</body>')) {
      doc = doc.replace('</body>', scriptTag + '\n</body>');
    } else {
      doc = doc + '\n' + scriptTag;
    }
    return doc;
  }

  function runWebPreview() {
    document.getElementById('ek-preview').srcdoc = composeWebDoc();
  }

  function runPython() {
    const code = document.getElementById('ek-py').value;
    const out = document.getElementById('ek-py-output');
    out.classList.remove('err');

    if (typeof Sk === 'undefined') {
      out.classList.add('err');
      out.textContent = 'Mesin Python (Skulpt) belum siap dimuat. Pastikan koneksi internet aktif, tunggu sebentar, lalu coba lagi. Kalau tetap gagal, buka file HTML ini langsung di browser (bukan lewat preview/sandbox chat) supaya library dari internet bisa dimuat.';
      return;
    }

    let output = '';
    function outf(text) { output += text; }
    function builtinRead(x) {
      if (Sk.builtinFiles === undefined || Sk.builtinFiles['files'][x] === undefined) {
        throw "File tidak ditemukan: '" + x + "'";
      }
      return Sk.builtinFiles['files'][x];
    }
    Sk.configure({ output: outf, read: builtinRead, __future__: Sk.python3 });

    try {
      Sk.importMainWithBody('<stdin>', false, code, true);
      out.textContent = output === '' ? '(Tidak ada output. Pakai print() untuk menampilkan hasil.)' : output;
    } catch (e) {
      out.classList.add('err');
      out.textContent = 'Error: ' + e.toString();
    }
  }



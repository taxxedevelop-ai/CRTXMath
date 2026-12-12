/* CRTXMath — Pemecah Matematika (aljabar, keuangan, geometri, eksponen, log, matriks, vektor, trigonometri, statistika, peluang) */
  /* ===================== LANGKAH PENYELESAIAN (helper umum) ===================== */
  function toggleSteps(id) {
    document.getElementById(id).classList.toggle('show');
  }
  function renderSteps(boxId, toggleId, title, stepsArr) {
    const box = document.getElementById(boxId);
    const toggle = document.getElementById(toggleId);
    toggle.classList.add('show');
    box.classList.remove('show');
    box.innerHTML = `<div class="steps-title">${title}</div><ol>` +
      stepsArr.map(s => `<li>${s.text}${s.formula ? `<span class="step-formula">${s.formula}</span>` : ''}</li>`).join('') +
      '</ol>';
  }

  /* ===================== MODE: ALJABAR ===================== */
  function solveLinear() {
    const a = parseFloat(document.getElementById('al-a').value);
    const b = parseFloat(document.getElementById('al-b').value);
    const c = parseFloat(document.getElementById('al-c').value);
    const box = document.getElementById('al-linear-result');
    box.classList.add('show');
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, b, dan c.</div>';
      return;
    }
    if (a === 0) {
      box.innerHTML = '<div class="result-error">a tidak boleh 0 (bukan persamaan linear).</div>';
      return;
    }
    const x = (c - b) / a;
    const cMinusB = c - b;
    box.innerHTML = `<div class="result-line">${a}x + ${b} = ${c}</div><div class="result-line">x = <b>${formatNum(x)}</b></div>`;
    addHistory(`${a}x + ${b} = ${c}`, `x = ${formatNum(x)}`, 'Aljabar · Linear');

    renderSteps('al-linear-steps', 'al-linear-steps-toggle', 'Cara Penyelesaian — Persamaan Linear', [
      { text: 'Tulis persamaan awal.', formula: `${a}x + ${b} = ${c}` },
      { text: `Pindahkan ${b} ke ruas kanan (ubah tanda menjadi lawannya).`, formula: `${a}x = ${c} − ${b}` },
      { text: `Hitung ruas kanan: ${c} − ${b} = ${formatNum(cMinusB)}.`, formula: `${a}x = ${formatNum(cMinusB)}` },
      { text: `Bagi kedua ruas dengan koefisien x, yaitu ${a}.`, formula: `x = ${formatNum(cMinusB)} / ${a}` },
      { text: `Hasil akhir.`, formula: `x = ${formatNum(x)}` }
    ]);
  }
  function solveKuadrat() {
    const a = parseFloat(document.getElementById('ak-a').value);
    const b = parseFloat(document.getElementById('ak-b').value);
    const c = parseFloat(document.getElementById('ak-c').value);
    const box = document.getElementById('ak-result');
    box.classList.add('show');
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, b, dan c.</div>';
      return;
    }
    if (a === 0) {
      box.innerHTML = '<div class="result-error">a tidak boleh 0 (bukan persamaan kuadrat).</div>';
      return;
    }
    const D = b * b - 4 * a * c;
    let html = `<div class="result-line">D = b² − 4ac = <b>${formatNum(D)}</b></div>`;
    let resultTxt;
    const steps = [
      { text: 'Tulis persamaan awal.', formula: `${a}x² + ${b}x + ${c} = 0` },
      { text: 'Identifikasi koefisien a, b, dan c.', formula: `a = ${a}, b = ${b}, c = ${c}` },
      { text: 'Hitung nilai diskriminan (D).', formula: `D = b² − 4ac = (${b})² − 4(${a})(${c}) = ${formatNum(D)}` }
    ];
    if (D > 0) {
      const x1 = (-b + Math.sqrt(D)) / (2 * a);
      const x2 = (-b - Math.sqrt(D)) / (2 * a);
      html += `<div class="result-line">x1 = <b>${formatNum(x1)}</b></div><div class="result-line">x2 = <b>${formatNum(x2)}</b></div>`;
      resultTxt = `x1=${formatNum(x1)}, x2=${formatNum(x2)}`;
      steps.push({ text: 'Karena D > 0, persamaan punya dua akar real berbeda. Gunakan rumus ABC.', formula: 'x = (−b ± √D) / 2a' });
      steps.push({ text: `Hitung akar kuadrat dari D.`, formula: `√D = √${formatNum(D)} = ${formatNum(Math.sqrt(D))}` });
      steps.push({ text: 'Hitung x1 (pakai tanda +).', formula: `x1 = (−(${b}) + ${formatNum(Math.sqrt(D))}) / (2×${a}) = ${formatNum(x1)}` });
      steps.push({ text: 'Hitung x2 (pakai tanda −).', formula: `x2 = (−(${b}) − ${formatNum(Math.sqrt(D))}) / (2×${a}) = ${formatNum(x2)}` });
    } else if (D === 0) {
      const x = -b / (2 * a);
      html += `<div class="result-line">x = <b>${formatNum(x)}</b> (akar kembar)</div>`;
      resultTxt = `x=${formatNum(x)} (kembar)`;
      steps.push({ text: 'Karena D = 0, persamaan punya satu akar kembar (real).', formula: 'x = −b / 2a' });
      steps.push({ text: 'Hitung nilai x.', formula: `x = −(${b}) / (2×${a}) = ${formatNum(x)}` });
    } else {
      const re = -b / (2 * a);
      const im = Math.sqrt(-D) / (2 * a);
      html += `<div class="result-line">x1 = <b>${formatNum(re)} + ${formatNum(im)}i</b></div><div class="result-line">x2 = <b>${formatNum(re)} − ${formatNum(im)}i</b></div>`;
      resultTxt = `x1=${formatNum(re)}+${formatNum(im)}i, x2=${formatNum(re)}-${formatNum(im)}i`;
      steps.push({ text: 'Karena D < 0, tidak ada akar real — akar berupa bilangan kompleks.', formula: 'x = (−b ± √D) / 2a, dengan √D = i√|D|' });
      steps.push({ text: 'Hitung bagian real.', formula: `Re = −(${b}) / (2×${a}) = ${formatNum(re)}` });
      steps.push({ text: 'Hitung bagian imajiner.', formula: `Im = √|D| / (2×${a}) = √${formatNum(-D)} / ${2*a} = ${formatNum(im)}` });
      steps.push({ text: 'Gabungkan menjadi dua akar kompleks konjugat.', formula: `x1 = ${formatNum(re)} + ${formatNum(im)}i,  x2 = ${formatNum(re)} − ${formatNum(im)}i` });
    }
    box.innerHTML = html;
    addHistory(`${a}x² + ${b}x + ${c} = 0`, resultTxt, 'Aljabar · Kuadrat');
    renderSteps('ak-steps', 'ak-steps-toggle', 'Cara Penyelesaian — Persamaan Kuadrat', steps);
  }

  /* ---- SPLDV (2 variabel, metode determinan/Cramer) ---- */
  function solveSPLDV() {
    const a1 = parseFloat(document.getElementById('sd-a1').value);
    const b1 = parseFloat(document.getElementById('sd-b1').value);
    const c1 = parseFloat(document.getElementById('sd-c1').value);
    const a2 = parseFloat(document.getElementById('sd-a2').value);
    const b2 = parseFloat(document.getElementById('sd-b2').value);
    const c2 = parseFloat(document.getElementById('sd-c2').value);
    const box = document.getElementById('sd-result');
    box.classList.add('show');
    if ([a1,b1,c1,a2,b2,c2].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua koefisien pada kedua persamaan.</div>';
      return;
    }

    const persamaan1 = `${a1}x ${b1 < 0 ? '−' : '+'} ${formatNum(Math.abs(b1))}y = ${c1}`;
    const persamaan2 = `${a2}x ${b2 < 0 ? '−' : '+'} ${formatNum(Math.abs(b2))}y = ${c2}`;

    const D = a1 * b2 - a2 * b1;
    const Dx = c1 * b2 - c2 * b1;
    const Dy = a1 * c2 - a2 * c1;

    const steps = [
      { text: 'Tulis kedua persamaan awal.', formula: `${persamaan1}<br>${persamaan2}` },
      { text: 'Gunakan metode determinan (aturan Cramer).', formula: 'D = a₁b₂ − a₂b₁,  Dx = c₁b₂ − c₂b₁,  Dy = a₁c₂ − a₂c₁' },
      { text: 'Hitung determinan utama D.', formula: `D = (${a1})(${b2}) − (${a2})(${b1}) = ${formatNum(D)}` }
    ];

    if (D === 0) {
      if (Dx === 0 && Dy === 0) {
        box.innerHTML = '<div class="result-line">D = 0, Dx = 0, Dy = 0</div><div class="result-line"><b>Sistem memiliki tak hingga banyak solusi</b> (kedua persamaan saling bergantung/identik).</div>';
        addHistory(`${persamaan1}, ${persamaan2}`, 'Tak hingga solusi', 'Aljabar · SPLDV');
        steps.push({ text: 'Karena D = 0, sistem tidak punya solusi tunggal. Periksa Dx dan Dy.', formula: `Dx = ${formatNum(Dx)}, Dy = ${formatNum(Dy)}` });
        steps.push({ text: 'Karena Dx = 0 dan Dy = 0 juga, kedua persamaan sebenarnya sama/sebanding → solusinya tak hingga banyak.' });
      } else {
        box.innerHTML = '<div class="result-line">D = 0</div><div class="result-line"><b>Sistem tidak memiliki solusi</b> (kedua garis sejajar dan tidak berpotongan).</div>';
        addHistory(`${persamaan1}, ${persamaan2}`, 'Tidak ada solusi', 'Aljabar · SPLDV');
        steps.push({ text: 'Karena D = 0 tetapi Dx atau Dy ≠ 0, sistem tidak konsisten.', formula: `Dx = ${formatNum(Dx)}, Dy = ${formatNum(Dy)}` });
        steps.push({ text: 'Artinya kedua garis sejajar dan tidak pernah berpotongan → tidak ada solusi.' });
      }
      renderSteps('sd-steps', 'sd-steps-toggle', 'Cara Penyelesaian — SPLDV', steps);
      return;
    }

    const x = Dx / D, y = Dy / D;
    box.innerHTML = `<div class="result-line">x = <b>${formatNum(x)}</b></div><div class="result-line">y = <b>${formatNum(y)}</b></div>`;
    addHistory(`${persamaan1}, ${persamaan2}`, `x=${formatNum(x)}, y=${formatNum(y)}`, 'Aljabar · SPLDV');

    steps.push({ text: 'Hitung Dx (ganti kolom x dengan konstanta c₁, c₂).', formula: `Dx = (${c1})(${b2}) − (${c2})(${b1}) = ${formatNum(Dx)}` });
    steps.push({ text: 'Hitung Dy (ganti kolom y dengan konstanta c₁, c₂).', formula: `Dy = (${a1})(${c2}) − (${a2})(${c1}) = ${formatNum(Dy)}` });
    steps.push({ text: 'Hitung x = Dx / D.', formula: `x = ${formatNum(Dx)} / ${formatNum(D)} = ${formatNum(x)}` });
    steps.push({ text: 'Hitung y = Dy / D.', formula: `y = ${formatNum(Dy)} / ${formatNum(D)} = ${formatNum(y)}` });
    renderSteps('sd-steps', 'sd-steps-toggle', 'Cara Penyelesaian — SPLDV', steps);
  }

  /* ---- SPLTV (3 variabel, metode determinan/Cramer 3x3) ---- */
  function det3(m) {
    return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
         - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
         + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  }
  function solveSPLTV() {
    const ids = ['a1','b1','c1','d1','a2','b2','c2','d2','a3','b3','c3','d3'];
    const v = {};
    for (const id of ids) v[id] = parseFloat(document.getElementById('st-' + id).value);
    const box = document.getElementById('st-result');
    box.classList.add('show');
    if (Object.values(v).some(n => isNaN(n))) {
      box.innerHTML = '<div class="result-error">Isi semua koefisien pada ketiga persamaan.</div>';
      return;
    }
    const { a1,b1,c1,d1,a2,b2,c2,d2,a3,b3,c3,d3 } = v;

    const eq1 = `${a1}x ${b1 < 0 ? '−' : '+'} ${formatNum(Math.abs(b1))}y ${c1 < 0 ? '−' : '+'} ${formatNum(Math.abs(c1))}z = ${d1}`;
    const eq2 = `${a2}x ${b2 < 0 ? '−' : '+'} ${formatNum(Math.abs(b2))}y ${c2 < 0 ? '−' : '+'} ${formatNum(Math.abs(c2))}z = ${d2}`;
    const eq3 = `${a3}x ${b3 < 0 ? '−' : '+'} ${formatNum(Math.abs(b3))}y ${c3 < 0 ? '−' : '+'} ${formatNum(Math.abs(c3))}z = ${d3}`;

    const D  = det3([[a1,b1,c1],[a2,b2,c2],[a3,b3,c3]]);
    const Dx = det3([[d1,b1,c1],[d2,b2,c2],[d3,b3,c3]]);
    const Dy = det3([[a1,d1,c1],[a2,d2,c2],[a3,d3,c3]]);
    const Dz = det3([[a1,b1,d1],[a2,b2,d2],[a3,b3,d3]]);

    const steps = [
      { text: 'Tulis ketiga persamaan awal.', formula: `${eq1}<br>${eq2}<br>${eq3}` },
      { text: 'Gunakan metode determinan (aturan Cramer) untuk sistem 3 variabel.', formula: 'D, Dx, Dy, Dz dihitung dari determinan matriks 3×3' },
      { text: 'Hitung determinan utama D dari matriks koefisien a, b, c.', formula: `D = ${formatNum(D)}` }
    ];

    if (D === 0) {
      const dependent = Dx === 0 && Dy === 0 && Dz === 0;
      box.innerHTML = `<div class="result-line">D = 0</div><div class="result-line"><b>${dependent ? 'Sistem memiliki tak hingga banyak solusi' : 'Sistem tidak memiliki solusi'}</b></div>`;
      addHistory(`${eq1}, ${eq2}, ${eq3}`, dependent ? 'Tak hingga solusi' : 'Tidak ada solusi', 'Aljabar · SPLTV');
      steps.push({ text: 'Karena D = 0, sistem tidak punya solusi tunggal.', formula: `Dx = ${formatNum(Dx)}, Dy = ${formatNum(Dy)}, Dz = ${formatNum(Dz)}` });
      steps.push({ text: dependent
          ? 'Karena Dx, Dy, Dz juga 0, ketiga bidang saling berpotongan pada satu garis/bidang → tak hingga solusi.'
          : 'Karena minimal satu dari Dx, Dy, Dz tidak 0, ketiga bidang tidak konsisten → tidak ada solusi.' });
      renderSteps('st-steps', 'st-steps-toggle', 'Cara Penyelesaian — SPLTV', steps);
      return;
    }

    const x = Dx / D, y = Dy / D, z = Dz / D;
    box.innerHTML = `<div class="result-line">x = <b>${formatNum(x)}</b></div><div class="result-line">y = <b>${formatNum(y)}</b></div><div class="result-line">z = <b>${formatNum(z)}</b></div>`;
    addHistory(`${eq1}, ${eq2}, ${eq3}`, `x=${formatNum(x)}, y=${formatNum(y)}, z=${formatNum(z)}`, 'Aljabar · SPLTV');

    steps.push({ text: 'Hitung Dx (kolom x diganti dengan konstanta d₁, d₂, d₃).', formula: `Dx = ${formatNum(Dx)}` });
    steps.push({ text: 'Hitung Dy (kolom y diganti dengan konstanta d₁, d₂, d₃).', formula: `Dy = ${formatNum(Dy)}` });
    steps.push({ text: 'Hitung Dz (kolom z diganti dengan konstanta d₁, d₂, d₃).', formula: `Dz = ${formatNum(Dz)}` });
    steps.push({ text: 'Hitung x = Dx / D, y = Dy / D, z = Dz / D.', formula: `x = ${formatNum(Dx)}/${formatNum(D)} = ${formatNum(x)},  y = ${formatNum(Dy)}/${formatNum(D)} = ${formatNum(y)},  z = ${formatNum(Dz)}/${formatNum(D)} = ${formatNum(z)}` });
    renderSteps('st-steps', 'st-steps-toggle', 'Cara Penyelesaian — SPLTV', steps);
  }

  /* ===================== MODE: PERTIDAKSAMAAN ===================== */
  const relSymbol = { '<': '<', '>': '>', '<=': '≤', '>=': '≥' };
  const relFlip = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };

  function relHolds(rel, lhs, rhs) {
    if (rel === '<') return lhs < rhs;
    if (rel === '>') return lhs > rhs;
    if (rel === '<=') return lhs <= rhs;
    return lhs >= rhs;
  }

  /* ---- Pertidaksamaan Linear ---- */
  function solvePertidaksamaanLinear() {
    const p = parseFloat(document.getElementById('ptl-p').value);
    const q = parseFloat(document.getElementById('ptl-q').value);
    const s = parseFloat(document.getElementById('ptl-s').value);
    const t = parseFloat(document.getElementById('ptl-t').value);
    const rel = document.getElementById('ptl-rel').value;
    const box = document.getElementById('ptl-result');
    box.classList.add('show');
    if ([p, q, s, t].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom p, q, s, dan t.</div>';
      return;
    }
    const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
    const sxt = `${formatNum(s)}x ${t < 0 ? '−' : '+'} ${formatNum(Math.abs(t))}`;
    const coefX = p - s;
    const konst = t - q;
    const steps = [
      { text: 'Tulis pertidaksamaan awal.', formula: `${pxq} ${relSymbol[rel]} ${sxt}` },
      { text: 'Pindahkan semua suku x ke satu ruas dan konstanta ke ruas lain.', formula: `${formatNum(p)}x − ${formatNum(s)}x ${relSymbol[rel]} ${formatNum(t)} − ${formatNum(q)}` },
      { text: 'Sederhanakan kedua ruas.', formula: `${formatNum(coefX)}x ${relSymbol[rel]} ${formatNum(konst)}` }
    ];

    let solusiText;
    if (coefX === 0) {
      const benar = relHolds(rel, 0, konst);
      solusiText = benar ? 'Semua bilangan real (x ∈ ℝ)' : 'Tidak ada solusi (himpunan kosong)';
      steps.push({ text: 'Karena koefisien x menjadi 0, pertidaksamaan berubah jadi pernyataan konstan.', formula: `0 ${relSymbol[rel]} ${formatNum(konst)} → ${benar ? 'selalu benar' : 'selalu salah'}` });
    } else {
      const batas = konst / coefX;
      let relFinal = rel;
      if (coefX < 0) {
        relFinal = relFlip[rel];
        steps.push({ text: `Bagi kedua ruas dengan ${formatNum(coefX)} (negatif) — tanda pertidaksamaan dibalik.`, formula: `x ${relSymbol[relFinal]} ${formatNum(konst)} / ${formatNum(coefX)}` });
      } else {
        steps.push({ text: `Bagi kedua ruas dengan ${formatNum(coefX)}.`, formula: `x ${relSymbol[relFinal]} ${formatNum(konst)} / ${formatNum(coefX)}` });
      }
      steps.push({ text: 'Hasil akhir.', formula: `x ${relSymbol[relFinal]} ${formatNum(batas)}` });
      solusiText = `x ${relSymbol[relFinal]} ${formatNum(batas)}`;
    }

    box.innerHTML = `<div class="result-line">Himpunan penyelesaian:</div><div class="result-line"><b>${solusiText}</b></div>`;
    addHistory(`${pxq} ${relSymbol[rel]} ${sxt}`, solusiText, 'Pertidaksamaan · Linear');
    renderSteps('ptl-steps', 'ptl-steps-toggle', 'Cara Penyelesaian — Pertidaksamaan Linear', steps);
  }

  /* ---- Pertidaksamaan Kuadrat ---- */
  function solvePertidaksamaanKuadrat() {
    const a = parseFloat(document.getElementById('ptk-a').value);
    const b = parseFloat(document.getElementById('ptk-b').value);
    const c = parseFloat(document.getElementById('ptk-c').value);
    const rel = document.getElementById('ptk-rel').value;
    const box = document.getElementById('ptk-result');
    box.classList.add('show');
    if ([a, b, c].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, b, dan c.</div>';
      return;
    }
    if (a === 0) {
      box.innerHTML = '<div class="result-error">a tidak boleh 0 (bukan bentuk kuadrat).</div>';
      return;
    }
    const bxc = `${formatNum(b)}x`;
    const persamaan = `${formatNum(a)}x² ${b < 0 ? '−' : '+'} ${formatNum(Math.abs(b))}x ${c < 0 ? '−' : '+'} ${formatNum(Math.abs(c))} ${relSymbol[rel]} 0`;
    const D = b * b - 4 * a * c;
    const steps = [
      { text: 'Tulis pertidaksamaan kuadrat awal.', formula: persamaan },
      { text: 'Hitung diskriminan untuk mencari akar-akar pembuat nol.', formula: `D = b² − 4ac = ${wrapNeg(b)}² − 4(${formatNum(a)})(${formatNum(c)}) = ${formatNum(D)}` }
    ];

    let solusiText;
    if (D < 0) {
      const selaluPositif = a > 0;
      steps.push({ text: `Karena D < 0, parabola tidak memotong sumbu-x. Karena a ${selaluPositif ? '> 0 (terbuka ke atas)' : '< 0 (terbuka ke bawah)'}, nilai fungsi ${selaluPositif ? 'selalu positif' : 'selalu negatif'} untuk semua x.` });
      const benar = (rel === '>' && selaluPositif) || (rel === '>=' && selaluPositif) || (rel === '<' && !selaluPositif) || (rel === '<=' && !selaluPositif);
      solusiText = benar ? 'Semua bilangan real (x ∈ ℝ)' : 'Tidak ada solusi (himpunan kosong)';
    } else if (D === 0) {
      const x0 = -b / (2 * a);
      steps.push({ text: 'Karena D = 0, ada satu akar kembar (parabola menyentuh sumbu-x di satu titik).', formula: `x₀ = −b / 2a = ${formatNum(x0)}` });
      const posOutside = a > 0; // sign away from x0 matches sign of a
      if (rel === '>=') solusiText = posOutside ? 'Semua bilangan real (x ∈ ℝ)' : `x = ${formatNum(x0)}`;
      else if (rel === '<=') solusiText = posOutside ? `x = ${formatNum(x0)}` : 'Semua bilangan real (x ∈ ℝ)';
      else if (rel === '>') solusiText = posOutside ? `x ≠ ${formatNum(x0)}` : 'Tidak ada solusi (himpunan kosong)';
      else solusiText = posOutside ? 'Tidak ada solusi (himpunan kosong)' : `x ≠ ${formatNum(x0)}`;
    } else {
      const sq = Math.sqrt(D);
      let x1 = (-b - sq) / (2 * a);
      let x2 = (-b + sq) / (2 * a);
      if (x1 > x2) { const tmp = x1; x1 = x2; x2 = tmp; }
      steps.push({ text: 'Karena D > 0, ada dua akar real berbeda.', formula: `x = (−b ± √D) / 2a → x₁ = ${formatNum(x1)}, x₂ = ${formatNum(x2)}` });
      const luarPositif = a > 0; // outside roots matches sign of a; inside roots is opposite
      steps.push({ text: `Karena a ${luarPositif ? '> 0 (parabola terbuka ke atas)' : '< 0 (parabola terbuka ke bawah)'}, daerah ${luarPositif ? 'di luar akar' : 'di antara akar'} bernilai positif dan daerah ${luarPositif ? 'di antara akar' : 'di luar akar'} bernilai negatif.` });
      if (rel === '>') solusiText = luarPositif ? `x < ${formatNum(x1)} atau x > ${formatNum(x2)}` : `${formatNum(x1)} < x < ${formatNum(x2)}`;
      else if (rel === '>=') solusiText = luarPositif ? `x ≤ ${formatNum(x1)} atau x ≥ ${formatNum(x2)}` : `${formatNum(x1)} ≤ x ≤ ${formatNum(x2)}`;
      else if (rel === '<') solusiText = luarPositif ? `${formatNum(x1)} < x < ${formatNum(x2)}` : `x < ${formatNum(x1)} atau x > ${formatNum(x2)}`;
      else solusiText = luarPositif ? `${formatNum(x1)} ≤ x ≤ ${formatNum(x2)}` : `x ≤ ${formatNum(x1)} atau x ≥ ${formatNum(x2)}`;
    }

    box.innerHTML = `<div class="result-line">Himpunan penyelesaian:</div><div class="result-line"><b>${solusiText}</b></div>`;
    addHistory(persamaan, solusiText, 'Pertidaksamaan · Kuadrat');
    renderSteps('ptk-steps', 'ptk-steps-toggle', 'Cara Penyelesaian — Pertidaksamaan Kuadrat', steps);
  }

  /* ===================== MODE: ARITMETIKA SOSIAL ===================== */

  /* ---- Untung & Rugi ---- */
  const untungRugiDefs = {
    untungRugi: {
      nama: 'Untung/Rugi dari Harga Beli & Harga Jual',
      fields: [field('hb', 'Harga Beli', 'cth: 50000'), field('hj', 'Harga Jual', 'cth: 60000')],
      compute: (v) => {
        const { hb, hj } = v;
        if (hb <= 0) return { error: 'Harga Beli harus lebih besar dari 0.' };
        const selisih = hj - hb;
        const persen = (selisih / hb) * 100;
        const untung = selisih >= 0;
        const steps = [
          { text: untung ? 'Karena Harga Jual lebih besar dari Harga Beli, terjadi untung.' : 'Karena Harga Jual lebih kecil dari Harga Beli, terjadi rugi.', formula: untung ? 'Untung = HJ − HB' : 'Rugi = HB − HJ' },
          { text: `Substitusikan HB=${formatNum(hb)}, HJ=${formatNum(hj)}.`, formula: `${untung ? 'Untung' : 'Rugi'} = ${formatNum(Math.abs(selisih))}` },
          { text: 'Hitung persentase terhadap Harga Beli.', formula: `Persen = (${formatNum(Math.abs(selisih))} / ${formatNum(hb)}) × 100% = ${formatNum(Math.abs(persen))}%` }
        ];
        const label = untung ? 'Untung' : 'Rugi';
        return {
          result: `<div class="result-line">${label} = <b>${formatNum(Math.abs(selisih))}</b></div><div class="result-line">Persentase ${label} = <b>${formatNum(Math.abs(persen))}%</b></div>`,
          resultTxt: `${label}=${formatNum(Math.abs(selisih))} (${formatNum(Math.abs(persen))}%)`,
          steps
        };
      }
    },
    cariHJ: {
      nama: 'Harga Jual dari Harga Beli & Persen',
      fields: [field('hb', 'Harga Beli', 'cth: 50000'), field('persen', 'Persen Untung (+) atau Rugi (−)', 'cth: 20 atau -10')],
      compute: (v) => {
        const { hb, persen } = v;
        if (hb <= 0) return { error: 'Harga Beli harus lebih besar dari 0.' };
        const hj = hb * (1 + persen / 100);
        const steps = [
          { text: persen >= 0 ? 'Harga Jual = Harga Beli + persentase untung dari Harga Beli.' : 'Harga Jual = Harga Beli − persentase rugi dari Harga Beli.', formula: 'HJ = HB × (1 + persen/100)' },
          { text: `Substitusikan HB=${formatNum(hb)}, persen=${formatNum(persen)}%.`, formula: `HJ = ${formatNum(hb)} × (1 + ${formatNum(persen)}/100)` },
          { text: 'Hasil akhir.', formula: `HJ = ${formatNum(hj)}` }
        ];
        return { result: `<div class="result-line">Harga Jual = <b>${formatNum(hj)}</b></div>`, resultTxt: `HJ=${formatNum(hj)}`, steps };
      }
    },
    cariHB: {
      nama: 'Harga Beli dari Harga Jual & Persen',
      fields: [field('hj', 'Harga Jual', 'cth: 60000'), field('persen', 'Persen Untung (+) atau Rugi (−)', 'cth: 20 atau -10')],
      compute: (v) => {
        const { hj, persen } = v;
        if (1 + persen / 100 === 0) return { error: 'Persentase tidak valid (menyebabkan pembagian dengan 0).' };
        const hb = hj / (1 + persen / 100);
        const steps = [
          { text: 'Balik rumus Harga Jual untuk mencari Harga Beli.', formula: 'HB = HJ / (1 + persen/100)' },
          { text: `Substitusikan HJ=${formatNum(hj)}, persen=${formatNum(persen)}%.`, formula: `HB = ${formatNum(hj)} / (1 + ${formatNum(persen)}/100)` },
          { text: 'Hasil akhir.', formula: `HB = ${formatNum(hb)}` }
        ];
        return { result: `<div class="result-line">Harga Beli = <b>${formatNum(hb)}</b></div>`, resultTxt: `HB=${formatNum(hb)}`, steps };
      }
    }
  };

  function renderUntungRugiFields() {
    const select = document.getElementById('asur-select');
    const def = untungRugiDefs[select.value];
    const container = document.getElementById('asur-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="asur-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('asur-result').classList.remove('show');
    document.getElementById('asur-steps').classList.remove('show');
    document.getElementById('asur-steps-toggle').classList.remove('show');
  }

  function solveUntungRugi() {
    const select = document.getElementById('asur-select');
    const def = untungRugiDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`asur-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('asur-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }
    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Aritmetika Sosial · Untung & Rugi');
    renderSteps('asur-steps', 'asur-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ---- Diskon ---- */
  function solveDiskon() {
    const harga = parseFloat(document.getElementById('asd-harga').value);
    const d1raw = document.getElementById('asd-d1').value;
    const d2raw = document.getElementById('asd-d2').value;
    const d1 = d1raw.trim() === '' ? NaN : parseFloat(d1raw);
    const d2 = d2raw.trim() === '' ? NaN : parseFloat(d2raw);
    const box = document.getElementById('asd-result');
    box.classList.add('show');
    if (isNaN(harga) || isNaN(d1)) { box.innerHTML = '<div class="result-error">Isi Harga Awal dan Diskon 1.</div>'; return; }
    if (harga <= 0) { box.innerHTML = '<div class="result-error">Harga Awal harus lebih besar dari 0.</div>'; return; }

    const setelahD1 = harga * (1 - d1 / 100);
    const steps = [
      { text: 'Hitung harga setelah diskon pertama.', formula: 'Harga setelah D1 = Harga Awal × (1 − D1/100)' },
      { text: `Substitusikan Harga Awal=${formatNum(harga)}, D1=${formatNum(d1)}%.`, formula: `= ${formatNum(harga)} × (1 − ${formatNum(d1)}/100) = ${formatNum(setelahD1)}` }
    ];

    let hargaAkhir = setelahD1;
    if (!isNaN(d2) && d2 !== 0) {
      hargaAkhir = setelahD1 * (1 - d2 / 100);
      steps.push({ text: 'Hitung harga setelah diskon kedua (dari harga setelah diskon pertama).', formula: `Harga Akhir = ${formatNum(setelahD1)} × (1 − ${formatNum(d2)}/100) = ${formatNum(hargaAkhir)}` });
    }

    const besarDiskon = harga - hargaAkhir;
    const persenEfektif = (besarDiskon / harga) * 100;
    steps.push({ text: 'Hitung total besar diskon dan persentase diskon efektif.', formula: `Diskon = ${formatNum(harga)} − ${formatNum(hargaAkhir)} = ${formatNum(besarDiskon)}  (${formatNum(persenEfektif)}% dari harga awal)` });

    const html = `<div class="result-line">Harga Akhir = <b>${formatNum(hargaAkhir)}</b></div><div class="result-line">Besar Diskon = <b>${formatNum(besarDiskon)}</b></div><div class="result-line" style="color:#64748b">Persentase diskon efektif ≈ ${formatNum(persenEfektif)}%</div>`;
    box.innerHTML = html;
    addHistory(`Diskon ${formatNum(d1)}%${!isNaN(d2) && d2 !== 0 ? ' + ' + formatNum(d2) + '%' : ''} dari ${formatNum(harga)}`, `Akhir=${formatNum(hargaAkhir)}`, 'Aritmetika Sosial · Diskon');
    renderSteps('asd-steps', 'asd-steps-toggle', 'Cara Penyelesaian — Diskon', steps);
  }

  /* ---- Pajak ---- */
  const pajakDefs = {
    hitungPajak: {
      nama: 'Total Bayar dari Harga & Persen Pajak',
      fields: [field('harga', 'Harga (sebelum pajak)', 'cth: 100000'), field('persen', 'Persen Pajak (mis. PPN)', 'cth: 11')],
      compute: (v) => {
        const { harga, persen } = v;
        if (harga <= 0) return { error: 'Harga harus lebih besar dari 0.' };
        const pajak = harga * (persen / 100);
        const total = harga + pajak;
        const steps = [
          { text: 'Hitung nominal pajak.', formula: 'Pajak = Harga × Persen/100' },
          { text: `Substitusikan Harga=${formatNum(harga)}, Persen=${formatNum(persen)}%.`, formula: `Pajak = ${formatNum(harga)} × ${formatNum(persen)}/100 = ${formatNum(pajak)}` },
          { text: 'Jumlahkan dengan harga semula.', formula: `Total = ${formatNum(harga)} + ${formatNum(pajak)} = ${formatNum(total)}` }
        ];
        return { result: `<div class="result-line">Pajak = <b>${formatNum(pajak)}</b></div><div class="result-line">Total Bayar = <b>${formatNum(total)}</b></div>`, resultTxt: `Total=${formatNum(total)}`, steps };
      }
    },
    cariSebelumPajak: {
      nama: 'Harga Semula dari Total Bayar & Persen Pajak',
      fields: [field('total', 'Total Bayar (sudah termasuk pajak)', 'cth: 111000'), field('persen', 'Persen Pajak', 'cth: 11')],
      compute: (v) => {
        const { total, persen } = v;
        if (1 + persen / 100 === 0) return { error: 'Persentase tidak valid.' };
        const harga = total / (1 + persen / 100);
        const pajak = total - harga;
        const steps = [
          { text: 'Balik rumus total bayar untuk mencari harga semula.', formula: 'Harga = Total / (1 + Persen/100)' },
          { text: `Substitusikan Total=${formatNum(total)}, Persen=${formatNum(persen)}%.`, formula: `Harga = ${formatNum(total)} / (1 + ${formatNum(persen)}/100) = ${formatNum(harga)}` },
          { text: 'Hitung nominal pajaknya.', formula: `Pajak = ${formatNum(total)} − ${formatNum(harga)} = ${formatNum(pajak)}` }
        ];
        return { result: `<div class="result-line">Harga Semula = <b>${formatNum(harga)}</b></div><div class="result-line">Pajak = <b>${formatNum(pajak)}</b></div>`, resultTxt: `Harga=${formatNum(harga)}`, steps };
      }
    }
  };

  function renderPajakFields() {
    const select = document.getElementById('asp-select');
    const def = pajakDefs[select.value];
    const container = document.getElementById('asp-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="asp-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('asp-result').classList.remove('show');
    document.getElementById('asp-steps').classList.remove('show');
    document.getElementById('asp-steps-toggle').classList.remove('show');
  }

  function solvePajak() {
    const select = document.getElementById('asp-select');
    const def = pajakDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`asp-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('asp-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }
    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Aritmetika Sosial · Pajak');
    renderSteps('asp-steps', 'asp-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ---- Bruto, Neto & Tara ---- */
  function solveBrutoNetoTara() {
    const ids = { bruto: 'asb-bruto', neto: 'asb-neto', tara: 'asb-tara' };
    const vals = {};
    const empty = [];
    for (const k in ids) {
      const raw = document.getElementById(ids[k]).value.trim();
      if (raw === '') { empty.push(k); vals[k] = NaN; }
      else {
        const n = parseFloat(raw);
        vals[k] = n;
        if (isNaN(n)) empty.push(k);
      }
    }
    const box = document.getElementById('asb-result');
    box.classList.add('show');
    if (empty.length !== 1) {
      box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom (kosongkan 1 kolom yang ingin dicari).</div>';
      return;
    }
    const target = empty[0];
    const { bruto, neto, tara } = vals;
    const labels = { bruto: 'Bruto', neto: 'Neto', tara: 'Tara' };
    const steps = [{ text: 'Gunakan hubungan Bruto = Neto + Tara.', formula: 'Bruto = Neto + Tara' }];

    let result;
    if (target === 'bruto') {
      result = neto + tara;
      steps.push({ text: `Substitusikan Neto=${formatNum(neto)}, Tara=${formatNum(tara)}.`, formula: `Bruto = ${formatNum(neto)} + ${formatNum(tara)} = ${formatNum(result)}` });
    } else if (target === 'neto') {
      result = bruto - tara;
      steps.push({ text: `Substitusikan Bruto=${formatNum(bruto)}, Tara=${formatNum(tara)}.`, formula: `Neto = ${formatNum(bruto)} − ${formatNum(tara)} = ${formatNum(result)}` });
    } else {
      result = bruto - neto;
      steps.push({ text: `Substitusikan Bruto=${formatNum(bruto)}, Neto=${formatNum(neto)}.`, formula: `Tara = ${formatNum(bruto)} − ${formatNum(neto)} = ${formatNum(result)}` });
    }
    vals[target] = result;

    const persenTara = vals.bruto !== 0 ? (vals.tara / vals.bruto) * 100 : null;
    let html = `<div class="result-line">Bruto = ${formatNum(vals.bruto)}, Neto = ${formatNum(vals.neto)}, Tara = ${formatNum(vals.tara)}</div>`;
    html += `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    if (persenTara !== null && isFinite(persenTara)) {
      html += `<div class="result-line" style="color:#64748b">Persentase Tara = ${formatNum(persenTara)}% dari Bruto</div>`;
      steps.push({ text: 'Hitung persentase tara terhadap bruto.', formula: `%Tara = (Tara/Bruto) × 100% = ${formatNum(persenTara)}%` });
    }
    box.innerHTML = html;
    addHistory(`Bruto=${formatNum(vals.bruto)}, Neto=${formatNum(vals.neto)}, Tara=${formatNum(vals.tara)}`, `${labels[target]}=${formatNum(result)}`, 'Aritmetika Sosial · Bruto/Neto/Tara');
    renderSteps('asb-steps', 'asb-steps-toggle', 'Cara Penyelesaian — Bruto, Neto & Tara', steps);
  }

  /* ---- Bunga Tunggal & Majemuk ---- */
  function solveBunga() {
    const jenis = document.getElementById('asbg-select').value;
    const modal = parseFloat(document.getElementById('asbg-modal').value);
    const r = parseFloat(document.getElementById('asbg-r').value);
    const t = parseFloat(document.getElementById('asbg-t').value);
    const box = document.getElementById('asbg-result');
    box.classList.add('show');
    if ([modal, r, t].some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi Modal, Suku Bunga, dan Lama Waktu.</div>'; return; }
    if (modal <= 0) { box.innerHTML = '<div class="result-error">Modal harus lebih besar dari 0.</div>'; return; }

    let bunga, total, steps;
    if (jenis === 'tunggal') {
      bunga = modal * (r / 100) * t;
      total = modal + bunga;
      steps = [
        { text: 'Gunakan rumus bunga tunggal (bunga dihitung dari modal awal setiap periode).', formula: 'Bunga = Modal × (r/100) × t' },
        { text: `Substitusikan Modal=${formatNum(modal)}, r=${formatNum(r)}%, t=${formatNum(t)}.`, formula: `Bunga = ${formatNum(modal)} × (${formatNum(r)}/100) × ${formatNum(t)} = ${formatNum(bunga)}` },
        { text: 'Hitung total setelah t periode.', formula: `Total = ${formatNum(modal)} + ${formatNum(bunga)} = ${formatNum(total)}` }
      ];
    } else {
      total = modal * Math.pow(1 + r / 100, t);
      bunga = total - modal;
      steps = [
        { text: 'Gunakan rumus bunga majemuk (bunga dihitung ulang dari total sebelumnya tiap periode).', formula: 'Total = Modal × (1 + r/100)ᵗ' },
        { text: `Substitusikan Modal=${formatNum(modal)}, r=${formatNum(r)}%, t=${formatNum(t)}.`, formula: `Total = ${formatNum(modal)} × (1 + ${formatNum(r)}/100)${toSup(t)} = ${formatNum(total)}` },
        { text: 'Bunga adalah selisih total terhadap modal awal.', formula: `Bunga = ${formatNum(total)} − ${formatNum(modal)} = ${formatNum(bunga)}` }
      ];
    }

    box.innerHTML = `<div class="result-line">Bunga = <b>${formatNum(bunga)}</b></div><div class="result-line">Total Akhir = <b>${formatNum(total)}</b></div>`;
    addHistory(`Bunga ${jenis === 'tunggal' ? 'Tunggal' : 'Majemuk'} (Modal=${formatNum(modal)}, r=${formatNum(r)}%, t=${formatNum(t)})`, `Total=${formatNum(total)}`, 'Aritmetika Sosial · Bunga');
    renderSteps('asbg-steps', 'asbg-steps-toggle', `Cara Penyelesaian — Bunga ${jenis === 'tunggal' ? 'Tunggal' : 'Majemuk'}`, steps);
  }

  /* ===================== MODE: PYTHAGORAS ===================== */
  function solvePythagoras() {
    const aEl = document.getElementById('py-a');
    const bEl = document.getElementById('py-b');
    const cEl = document.getElementById('py-c');
    const box = document.getElementById('py-result');
    box.classList.add('show');

    const a = aEl.value.trim() === '' ? null : parseFloat(aEl.value);
    const b = bEl.value.trim() === '' ? null : parseFloat(bEl.value);
    const c = cEl.value.trim() === '' ? null : parseFloat(cEl.value);
    const emptyCount = [a, b, c].filter(v => v === null).length;

    if (emptyCount !== 1) {
      box.innerHTML = '<div class="result-error">Kosongkan tepat satu sisi yang ingin dicari, isi dua lainnya.</div>';
      return;
    }
    let resultTxt;
    let steps;
    if (c === null) {
      const a2 = a * a, b2 = b * b, sum = a2 + b2;
      const cc = Math.sqrt(sum);
      box.innerHTML = `<div class="result-line">c = √(a² + b²) = <b>${formatNum(cc)}</b></div>`;
      resultTxt = `c = ${formatNum(cc)}`;
      steps = [
        { text: 'Sisi miring (c) yang dicari, gunakan rumus Pythagoras.', formula: 'c² = a² + b²' },
        { text: `Kuadratkan sisi a.`, formula: `a² = ${a}² = ${formatNum(a2)}` },
        { text: `Kuadratkan sisi b.`, formula: `b² = ${b}² = ${formatNum(b2)}` },
        { text: `Jumlahkan keduanya.`, formula: `c² = ${formatNum(a2)} + ${formatNum(b2)} = ${formatNum(sum)}` },
        { text: `Akarkan hasilnya untuk mendapat c.`, formula: `c = √${formatNum(sum)} = ${formatNum(cc)}` }
      ];
    } else if (a === null) {
      if (c * c - b * b < 0) { box.innerHTML = '<div class="result-error">Nilai b lebih besar dari c, tidak valid.</div>'; return; }
      const c2 = c * c, b2 = b * b, diff = c2 - b2;
      const aa = Math.sqrt(diff);
      box.innerHTML = `<div class="result-line">a = √(c² − b²) = <b>${formatNum(aa)}</b></div>`;
      resultTxt = `a = ${formatNum(aa)}`;
      steps = [
        { text: 'Sisi tegak (a) yang dicari, ubah rumus Pythagoras.', formula: 'a² = c² − b²' },
        { text: `Kuadratkan sisi miring c.`, formula: `c² = ${c}² = ${formatNum(c2)}` },
        { text: `Kuadratkan sisi b.`, formula: `b² = ${b}² = ${formatNum(b2)}` },
        { text: `Kurangkan c² dengan b².`, formula: `a² = ${formatNum(c2)} − ${formatNum(b2)} = ${formatNum(diff)}` },
        { text: `Akarkan hasilnya untuk mendapat a.`, formula: `a = √${formatNum(diff)} = ${formatNum(aa)}` }
      ];
    } else {
      if (c * c - a * a < 0) { box.innerHTML = '<div class="result-error">Nilai a lebih besar dari c, tidak valid.</div>'; return; }
      const c2 = c * c, a2 = a * a, diff = c2 - a2;
      const bb = Math.sqrt(diff);
      box.innerHTML = `<div class="result-line">b = √(c² − a²) = <b>${formatNum(bb)}</b></div>`;
      resultTxt = `b = ${formatNum(bb)}`;
      steps = [
        { text: 'Sisi tegak (b) yang dicari, ubah rumus Pythagoras.', formula: 'b² = c² − a²' },
        { text: `Kuadratkan sisi miring c.`, formula: `c² = ${c}² = ${formatNum(c2)}` },
        { text: `Kuadratkan sisi a.`, formula: `a² = ${a}² = ${formatNum(a2)}` },
        { text: `Kurangkan c² dengan a².`, formula: `b² = ${formatNum(c2)} − ${formatNum(a2)} = ${formatNum(diff)}` },
        { text: `Akarkan hasilnya untuk mendapat b.`, formula: `b = √${formatNum(diff)} = ${formatNum(bb)}` }
      ];
    }
    addHistory(`a=${a ?? '?'}, b=${b ?? '?'}, c=${c ?? '?'}`, resultTxt, 'Pythagoras');
    renderSteps('py-steps', 'py-steps-toggle', 'Cara Penyelesaian — Teorema Pythagoras', steps);
  }

  /* ===================== MODE: BARISAN & DERET ===================== */
  function solveAritmatika() {
    const a = parseFloat(document.getElementById('ba-a').value);
    const b = parseFloat(document.getElementById('ba-b').value);
    const n = parseFloat(document.getElementById('ba-n').value);
    const box = document.getElementById('ba-result');
    box.classList.add('show');
    if (isNaN(a) || isNaN(b) || isNaN(n) || n < 1) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, b, dan n (n ≥ 1).</div>';
      return;
    }
    const nMinus1 = n - 1;
    const nMinus1TimesB = nMinus1 * b;
    const Un = a + nMinus1TimesB;
    const twoA = 2 * a;
    const innerSum = twoA + nMinus1TimesB;
    const Sn = (n / 2) * innerSum;
    box.innerHTML = `<div class="result-line">U${n} = <b>${formatNum(Un)}</b></div><div class="result-line">S${n} = <b>${formatNum(Sn)}</b></div>`;
    addHistory(`Aritmatika a=${a}, b=${b}, n=${n}`, `U${n}=${formatNum(Un)}, S${n}=${formatNum(Sn)}`, 'Barisan · Aritmatika');

    renderSteps('ba-steps', 'ba-steps-toggle', 'Cara Penyelesaian — Barisan & Deret Aritmatika', [
      { text: `Diketahui suku pertama a = ${a}, beda b = ${b}, dan dicari suku ke-${n}.` },
      { text: `Mencari U${n} — masukkan nilai ke rumus suku ke-n.`, formula: `Un = a + (n−1)b` },
      { text: `Hitung (n−1) terlebih dahulu.`, formula: `(n−1) = ${n} − 1 = ${nMinus1}` },
      { text: `Kalikan dengan beda b.`, formula: `(n−1)×b = ${nMinus1} × ${b} = ${formatNum(nMinus1TimesB)}` },
      { text: `Tambahkan dengan suku pertama a.`, formula: `U${n} = ${a} + ${formatNum(nMinus1TimesB)} = ${formatNum(Un)}` },
      { text: `Mencari S${n} (jumlah n suku pertama) — masukkan ke rumus deret.`, formula: `Sn = n/2 × (2a + (n−1)b)` },
      { text: `Hitung 2a.`, formula: `2a = 2 × ${a} = ${formatNum(twoA)}` },
      { text: `Tambahkan dengan (n−1)b yang sudah dihitung sebelumnya.`, formula: `2a + (n−1)b = ${formatNum(twoA)} + ${formatNum(nMinus1TimesB)} = ${formatNum(innerSum)}` },
      { text: `Kalikan dengan n/2.`, formula: `S${n} = (${n}/2) × ${formatNum(innerSum)} = ${formatNum(Sn)}` }
    ]);
  }
  function solveGeometri() {
    const a = parseFloat(document.getElementById('bg-a').value);
    const r = parseFloat(document.getElementById('bg-r').value);
    const n = parseFloat(document.getElementById('bg-n').value);
    const box = document.getElementById('bg-result');
    box.classList.add('show');
    if (isNaN(a) || isNaN(r) || isNaN(n) || n < 1) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, r, dan n (n ≥ 1).</div>';
      return;
    }
    const nMinus1 = n - 1;
    const rPowNMinus1 = Math.pow(r, nMinus1);
    const Un = a * rPowNMinus1;
    const rPowN = Math.pow(r, n);
    const Sn = r === 1 ? n * a : a * (1 - rPowN) / (1 - r);
    box.innerHTML = `<div class="result-line">U${n} = <b>${formatNum(Un)}</b></div><div class="result-line">S${n} = <b>${formatNum(Sn)}</b></div>`;
    addHistory(`Geometri a=${a}, r=${r}, n=${n}`, `U${n}=${formatNum(Un)}, S${n}=${formatNum(Sn)}`, 'Barisan · Geometri');

    const steps = [
      { text: `Diketahui suku pertama a = ${a}, rasio r = ${r}, dan dicari suku ke-${n}.` },
      { text: `Mencari U${n} — masukkan nilai ke rumus suku ke-n.`, formula: `Un = a × r^(n−1)` },
      { text: `Hitung pangkat (n−1).`, formula: `n−1 = ${n} − 1 = ${nMinus1}` },
      { text: `Hitung r pangkat (n−1).`, formula: `r^(n−1) = ${r}^${nMinus1} = ${formatNum(rPowNMinus1)}` },
      { text: `Kalikan dengan suku pertama a.`, formula: `U${n} = ${a} × ${formatNum(rPowNMinus1)} = ${formatNum(Un)}` }
    ];
    if (r === 1) {
      steps.push({ text: `Mencari S${n} — karena r = 1, gunakan rumus khusus (deret konstan).`, formula: `Sn = n × a` });
      steps.push({ text: `Hitung hasilnya.`, formula: `S${n} = ${n} × ${a} = ${formatNum(Sn)}` });
    } else {
      steps.push({ text: `Mencari S${n} — masukkan ke rumus deret geometri.`, formula: `Sn = a(1 − rⁿ) / (1 − r)` });
      steps.push({ text: `Hitung r pangkat n.`, formula: `r^n = ${r}^${n} = ${formatNum(rPowN)}` });
      steps.push({ text: `Hitung pembilang: a × (1 − rⁿ).`, formula: `${a} × (1 − ${formatNum(rPowN)}) = ${formatNum(a * (1 - rPowN))}` });
      steps.push({ text: `Bagi dengan (1 − r).`, formula: `S${n} = ${formatNum(a * (1 - rPowN))} / (1 − ${r}) = ${formatNum(Sn)}` });
    }
    renderSteps('bg-steps', 'bg-steps-toggle', 'Cara Penyelesaian — Barisan & Deret Geometri', steps);
  }

  /* ===================== MODE: BANGUN DATAR & BANGUN RUANG ===================== */
  const PI = Math.PI;

  function field(id, label, placeholder) {
    return { id, label, placeholder };
  }

  const shapeDefs = {
    datar: {
      persegi: {
        nama: 'Persegi', fields: [field('s', 'Sisi (s)', 'cth: 5')],
        compute: (v) => {
          const s = v.s;
          const L = s * s, K = 4 * s;
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps: [
              { text: 'Rumus luas persegi.', formula: 'L = s × s' },
              { text: `Substitusi s = ${s}.`, formula: `L = ${s} × ${s} = ${formatNum(L)}` },
              { text: 'Rumus keliling persegi.', formula: 'K = 4 × s' },
              { text: `Substitusi s = ${s}.`, formula: `K = 4 × ${s} = ${formatNum(K)}` }
            ]
          };
        }
      },
      persegipanjang: {
        nama: 'Persegi Panjang', fields: [field('p', 'Panjang (p)', 'cth: 8'), field('l', 'Lebar (l)', 'cth: 5')],
        compute: (v) => {
          const { p, l } = v;
          const L = p * l, K = 2 * (p + l);
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps: [
              { text: 'Rumus luas persegi panjang.', formula: 'L = p × l' },
              { text: `Substitusi p = ${p}, l = ${l}.`, formula: `L = ${p} × ${l} = ${formatNum(L)}` },
              { text: 'Rumus keliling persegi panjang.', formula: 'K = 2 × (p + l)' },
              { text: `Substitusi nilai.`, formula: `K = 2 × (${p} + ${l}) = ${formatNum(K)}` }
            ]
          };
        }
      },
      segitiga: {
        nama: 'Segitiga', fields: [field('alas', 'Alas', 'cth: 6'), field('tinggi', 'Tinggi', 'cth: 4'), field('s1', 'Sisi 1 (opsional, utk keliling)', ''), field('s2', 'Sisi 2 (opsional)', ''), field('s3', 'Sisi 3 (opsional)', '')],
        compute: (v) => {
          const { alas, tinggi } = v;
          const L = 0.5 * alas * tinggi;
          const steps = [
            { text: 'Rumus luas segitiga.', formula: 'L = ½ × alas × tinggi' },
            { text: `Substitusi alas = ${alas}, tinggi = ${tinggi}.`, formula: `L = ½ × ${alas} × ${tinggi} = ${formatNum(L)}` }
          ];
          let resultHtml = `<div class="result-line">Luas = <b>${formatNum(L)}</b></div>`;
          let resultTxt = `L=${formatNum(L)}`;
          if (!isNaN(v.s1) && !isNaN(v.s2) && !isNaN(v.s3)) {
            const K = v.s1 + v.s2 + v.s3;
            resultHtml += `<div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`;
            resultTxt += `, K=${formatNum(K)}`;
            steps.push({ text: 'Rumus keliling segitiga (jumlah tiga sisi).', formula: 'K = s1 + s2 + s3' });
            steps.push({ text: 'Substitusi ketiga sisi.', formula: `K = ${v.s1} + ${v.s2} + ${v.s3} = ${formatNum(K)}` });
          } else {
            resultHtml += `<div class="result-line" style="color:#64748b">Keliling: isi ketiga sisi untuk menghitung.</div>`;
          }
          return { result: resultHtml, resultTxt, steps };
        }
      },
      lingkaran: {
        nama: 'Lingkaran', fields: [field('r', 'Jari-jari (r)', 'cth: 7')],
        compute: (v) => {
          const r = v.r;
          const L = PI * r * r, K = 2 * PI * r;
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps: [
              { text: 'Rumus luas lingkaran.', formula: 'L = π × r²' },
              { text: `Substitusi r = ${r} (π ≈ 3,14159).`, formula: `L = π × ${r}² = ${formatNum(L)}` },
              { text: 'Rumus keliling lingkaran.', formula: 'K = 2 × π × r' },
              { text: `Substitusi r = ${r}.`, formula: `K = 2 × π × ${r} = ${formatNum(K)}` }
            ]
          };
        }
      },
      trapesium: {
        nama: 'Trapesium', fields: [field('a', 'Sisi sejajar a', 'cth: 10'), field('b', 'Sisi sejajar b', 'cth: 6'), field('t', 'Tinggi', 'cth: 4'), field('c', 'Sisi miring 1 (opsional)', ''), field('d', 'Sisi miring 2 (opsional)', '')],
        compute: (v) => {
          const { a, b, t } = v;
          const L = ((a + b) / 2) * t;
          const steps = [
            { text: 'Rumus luas trapesium.', formula: 'L = ½ × (a + b) × t' },
            { text: `Substitusi a = ${a}, b = ${b}, t = ${t}.`, formula: `L = ½ × (${a} + ${b}) × ${t} = ${formatNum(L)}` }
          ];
          let resultHtml = `<div class="result-line">Luas = <b>${formatNum(L)}</b></div>`;
          let resultTxt = `L=${formatNum(L)}`;
          if (!isNaN(v.c) && !isNaN(v.d)) {
            const K = a + b + v.c + v.d;
            resultHtml += `<div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`;
            resultTxt += `, K=${formatNum(K)}`;
            steps.push({ text: 'Rumus keliling trapesium (jumlah semua sisi).', formula: 'K = a + b + c + d' });
            steps.push({ text: 'Substitusi keempat sisi.', formula: `K = ${a} + ${b} + ${v.c} + ${v.d} = ${formatNum(K)}` });
          } else {
            resultHtml += `<div class="result-line" style="color:#64748b">Keliling: isi kedua sisi miring untuk menghitung.</div>`;
          }
          return { result: resultHtml, resultTxt, steps };
        }
      },
      jajargenjang: {
        nama: 'Jajar Genjang', fields: [field('alas', 'Alas', 'cth: 8'), field('tinggi', 'Tinggi', 'cth: 5'), field('sisi', 'Sisi miring', 'cth: 6')],
        compute: (v) => {
          const { alas, tinggi, sisi } = v;
          const L = alas * tinggi, K = 2 * (alas + sisi);
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps: [
              { text: 'Rumus luas jajar genjang.', formula: 'L = alas × tinggi' },
              { text: `Substitusi alas = ${alas}, tinggi = ${tinggi}.`, formula: `L = ${alas} × ${tinggi} = ${formatNum(L)}` },
              { text: 'Rumus keliling jajar genjang.', formula: 'K = 2 × (alas + sisi miring)' },
              { text: `Substitusi nilai.`, formula: `K = 2 × (${alas} + ${sisi}) = ${formatNum(K)}` }
            ]
          };
        }
      },
      belahketupat: {
        nama: 'Belah Ketupat', fields: [field('d1', 'Diagonal 1', 'cth: 8'), field('d2', 'Diagonal 2', 'cth: 6'), field('s', 'Sisi (opsional)', 'kosongkan utk otomatis')],
        compute: (v) => {
          const { d1, d2 } = v;
          const L = (d1 * d2) / 2;
          const steps = [
            { text: 'Rumus luas belah ketupat.', formula: 'L = (d1 × d2) / 2' },
            { text: `Substitusi d1 = ${d1}, d2 = ${d2}.`, formula: `L = (${d1} × ${d2}) / 2 = ${formatNum(L)}` }
          ];
          let s = v.s;
          if (isNaN(s)) {
            s = Math.sqrt((d1 / 2) ** 2 + (d2 / 2) ** 2);
            steps.push({ text: 'Sisi tidak diisi, hitung otomatis pakai Pythagoras dari setengah diagonal.', formula: 's = √((d1/2)² + (d2/2)²)' });
            steps.push({ text: 'Substitusi nilai.', formula: `s = √((${d1/2})² + (${d2/2})²) = ${formatNum(s)}` });
          }
          const K = 4 * s;
          steps.push({ text: 'Rumus keliling belah ketupat.', formula: 'K = 4 × s' });
          steps.push({ text: `Substitusi s = ${formatNum(s)}.`, formula: `K = 4 × ${formatNum(s)} = ${formatNum(K)}` });
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps
          };
        }
      },
      layanglayang: {
        nama: 'Layang-layang', fields: [field('d1', 'Diagonal 1', 'cth: 10'), field('d2', 'Diagonal 2', 'cth: 6'), field('s1', 'Sisi pendek', 'cth: 4'), field('s2', 'Sisi panjang', 'cth: 7')],
        compute: (v) => {
          const { d1, d2, s1, s2 } = v;
          const L = (d1 * d2) / 2, K = 2 * (s1 + s2);
          return {
            result: `<div class="result-line">Luas = <b>${formatNum(L)}</b></div><div class="result-line">Keliling = <b>${formatNum(K)}</b></div>`,
            resultTxt: `L=${formatNum(L)}, K=${formatNum(K)}`,
            steps: [
              { text: 'Rumus luas layang-layang.', formula: 'L = (d1 × d2) / 2' },
              { text: `Substitusi d1 = ${d1}, d2 = ${d2}.`, formula: `L = (${d1} × ${d2}) / 2 = ${formatNum(L)}` },
              { text: 'Rumus keliling layang-layang.', formula: 'K = 2 × (s1 + s2)' },
              { text: `Substitusi kedua sisi.`, formula: `K = 2 × (${s1} + ${s2}) = ${formatNum(K)}` }
            ]
          };
        }
      }
    },
    ruang: {
      kubus: {
        nama: 'Kubus', fields: [field('s', 'Sisi (s)', 'cth: 4')],
        compute: (v) => {
          const s = v.s;
          const V = s ** 3, LP = 6 * s * s;
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps: [
              { text: 'Rumus volume kubus.', formula: 'V = s × s × s' },
              { text: `Substitusi s = ${s}.`, formula: `V = ${s} × ${s} × ${s} = ${formatNum(V)}` },
              { text: 'Rumus luas permukaan kubus.', formula: 'LP = 6 × s²' },
              { text: `Substitusi s = ${s}.`, formula: `LP = 6 × ${s}² = ${formatNum(LP)}` }
            ]
          };
        }
      },
      balok: {
        nama: 'Balok', fields: [field('p', 'Panjang (p)', 'cth: 6'), field('l', 'Lebar (l)', 'cth: 4'), field('t', 'Tinggi (t)', 'cth: 3')],
        compute: (v) => {
          const { p, l, t } = v;
          const V = p * l * t, LP = 2 * (p * l + p * t + l * t);
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps: [
              { text: 'Rumus volume balok.', formula: 'V = p × l × t' },
              { text: `Substitusi p = ${p}, l = ${l}, t = ${t}.`, formula: `V = ${p} × ${l} × ${t} = ${formatNum(V)}` },
              { text: 'Rumus luas permukaan balok.', formula: 'LP = 2 × (pl + pt + lt)' },
              { text: `Substitusi nilai.`, formula: `LP = 2 × (${p*l} + ${p*t} + ${l*t}) = ${formatNum(LP)}` }
            ]
          };
        }
      },
      tabung: {
        nama: 'Tabung', fields: [field('r', 'Jari-jari alas (r)', 'cth: 3'), field('t', 'Tinggi (t)', 'cth: 10')],
        compute: (v) => {
          const { r, t } = v;
          const V = PI * r * r * t, LP = 2 * PI * r * (r + t);
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps: [
              { text: 'Rumus volume tabung.', formula: 'V = π × r² × t' },
              { text: `Substitusi r = ${r}, t = ${t}.`, formula: `V = π × ${r}² × ${t} = ${formatNum(V)}` },
              { text: 'Rumus luas permukaan tabung.', formula: 'LP = 2 × π × r × (r + t)' },
              { text: `Substitusi nilai.`, formula: `LP = 2 × π × ${r} × (${r} + ${t}) = ${formatNum(LP)}` }
            ]
          };
        }
      },
      kerucut: {
        nama: 'Kerucut', fields: [field('r', 'Jari-jari alas (r)', 'cth: 3'), field('t', 'Tinggi (t)', 'cth: 4')],
        compute: (v) => {
          const { r, t } = v;
          const s = Math.sqrt(r * r + t * t);
          const V = (1 / 3) * PI * r * r * t, LP = PI * r * (r + s);
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps: [
              { text: 'Rumus volume kerucut.', formula: 'V = ⅓ × π × r² × t' },
              { text: `Substitusi r = ${r}, t = ${t}.`, formula: `V = ⅓ × π × ${r}² × ${t} = ${formatNum(V)}` },
              { text: 'Cari garis pelukis (s) dengan Pythagoras.', formula: 's = √(r² + t²)' },
              { text: 'Substitusi nilai.', formula: `s = √(${r}² + ${t}²) = ${formatNum(s)}` },
              { text: 'Rumus luas permukaan kerucut.', formula: 'LP = π × r × (r + s)' },
              { text: 'Substitusi nilai.', formula: `LP = π × ${r} × (${r} + ${formatNum(s)}) = ${formatNum(LP)}` }
            ]
          };
        }
      },
      bola: {
        nama: 'Bola', fields: [field('r', 'Jari-jari (r)', 'cth: 6')],
        compute: (v) => {
          const r = v.r;
          const V = (4 / 3) * PI * r ** 3, LP = 4 * PI * r * r;
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps: [
              { text: 'Rumus volume bola.', formula: 'V = 4/3 × π × r³' },
              { text: `Substitusi r = ${r}.`, formula: `V = 4/3 × π × ${r}³ = ${formatNum(V)}` },
              { text: 'Rumus luas permukaan bola.', formula: 'LP = 4 × π × r²' },
              { text: `Substitusi r = ${r}.`, formula: `LP = 4 × π × ${r}² = ${formatNum(LP)}` }
            ]
          };
        }
      },
      prismasegitiga: {
        nama: 'Prisma Segitiga', fields: [field('a', 'Alas segitiga', 'cth: 6'), field('ts', 'Tinggi segitiga', 'cth: 4'), field('tp', 'Tinggi prisma', 'cth: 10'), field('s1', 'Sisi segitiga 1 (opsional, utk LP)', ''), field('s2', 'Sisi segitiga 2 (opsional)', ''), field('s3', 'Sisi segitiga 3 (opsional)', '')],
        compute: (v) => {
          const { a, ts, tp } = v;
          const Lalas = 0.5 * a * ts;
          const V = Lalas * tp;
          const steps = [
            { text: 'Hitung luas alas (segitiga) dahulu.', formula: 'L_alas = ½ × alas × tinggi segitiga' },
            { text: `Substitusi alas = ${a}, tinggi segitiga = ${ts}.`, formula: `L_alas = ½ × ${a} × ${ts} = ${formatNum(Lalas)}` },
            { text: 'Rumus volume prisma.', formula: 'V = L_alas × tinggi prisma' },
            { text: `Substitusi tinggi prisma = ${tp}.`, formula: `V = ${formatNum(Lalas)} × ${tp} = ${formatNum(V)}` }
          ];
          let resultHtml = `<div class="result-line">Volume = <b>${formatNum(V)}</b></div>`;
          let resultTxt = `V=${formatNum(V)}`;
          if (!isNaN(v.s1) && !isNaN(v.s2) && !isNaN(v.s3)) {
            const Kalas = v.s1 + v.s2 + v.s3;
            const LP = 2 * Lalas + Kalas * tp;
            resultHtml += `<div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`;
            resultTxt += `, LP=${formatNum(LP)}`;
            steps.push({ text: 'Hitung keliling alas (jumlah tiga sisi segitiga).', formula: 'K_alas = s1 + s2 + s3' });
            steps.push({ text: 'Substitusi ketiga sisi.', formula: `K_alas = ${v.s1} + ${v.s2} + ${v.s3} = ${formatNum(Kalas)}` });
            steps.push({ text: 'Rumus luas permukaan prisma.', formula: 'LP = (2 × L_alas) + (K_alas × tinggi prisma)' });
            steps.push({ text: 'Substitusi nilai.', formula: `LP = (2 × ${formatNum(Lalas)}) + (${formatNum(Kalas)} × ${tp}) = ${formatNum(LP)}` });
          } else {
            resultHtml += `<div class="result-line" style="color:#64748b">Luas Permukaan: isi ketiga sisi segitiga untuk menghitung.</div>`;
          }
          return { result: resultHtml, resultTxt, steps };
        }
      },
      limassegiempat: {
        nama: 'Limas Segiempat', fields: [field('s', 'Sisi alas (persegi)', 'cth: 6'), field('t', 'Tinggi limas', 'cth: 4'), field('ts', 'Tinggi sisi tegak (opsional)', 'kosongkan utk otomatis')],
        compute: (v) => {
          const { s, t } = v;
          const V = (1 / 3) * s * s * t;
          const steps = [
            { text: 'Rumus volume limas.', formula: 'V = ⅓ × luas alas × tinggi' },
            { text: `Luas alas = s² = ${s}² = ${formatNum(s*s)}.`, formula: `V = ⅓ × ${formatNum(s*s)} × ${t} = ${formatNum(V)}` }
          ];
          let ts = v.ts;
          if (isNaN(ts)) {
            ts = Math.sqrt(t * t + (s / 2) ** 2);
            steps.push({ text: 'Tinggi sisi tegak tidak diisi, hitung otomatis dengan Pythagoras.', formula: 'ts = √(t² + (s/2)²)' });
            steps.push({ text: 'Substitusi nilai.', formula: `ts = √(${t}² + (${s/2})²) = ${formatNum(ts)}` });
          }
          const LP = s * s + 4 * (0.5 * s * ts);
          steps.push({ text: 'Rumus luas permukaan limas segiempat.', formula: 'LP = s² + 4 × (½ × s × ts)' });
          steps.push({ text: 'Substitusi nilai.', formula: `LP = ${s}² + 4 × (½ × ${s} × ${formatNum(ts)}) = ${formatNum(LP)}` });
          return {
            result: `<div class="result-line">Volume = <b>${formatNum(V)}</b></div><div class="result-line">Luas Permukaan = <b>${formatNum(LP)}</b></div>`,
            resultTxt: `V=${formatNum(V)}, LP=${formatNum(LP)}`,
            steps
          };
        }
      }
    }
  };

  function renderShapeFields(mode) {
    const select = document.getElementById(mode + '-select');
    const shape = shapeDefs[mode][select.value];
    const container = document.getElementById(mode + '-fields');
    container.innerHTML = shape.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="${mode}-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById(mode + '-result').classList.remove('show');
    document.getElementById(mode + '-steps').classList.remove('show');
    document.getElementById(mode + '-steps-toggle').classList.remove('show');
  }

  function solveShape(mode) {
    const select = document.getElementById(mode + '-select');
    const shape = shapeDefs[mode][select.value];
    const values = {};
    for (const fld of shape.fields) {
      const raw = document.getElementById(`${mode}-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const requiredMissing = shape.fields.filter(fld => !fld.label.includes('opsional')).some(fld => isNaN(values[fld.id]));
    const box = document.getElementById(mode + '-result');
    box.classList.add('show');
    if (requiredMissing) {
      box.innerHTML = '<div class="result-error">Isi semua kolom wajib (yang tidak bertanda opsional).</div>';
      return;
    }
    const { result, resultTxt, steps } = shape.compute(values);
    box.innerHTML = result;
    addHistory(`${shape.nama}`, resultTxt, mode === 'datar' ? 'Bangun Datar' : 'Bangun Ruang');
    renderSteps(mode + '-steps', mode + '-steps-toggle', `Cara Penyelesaian — ${shape.nama}`, steps);
  }

  renderShapeFields('datar');

  /* ===================== MODE: EKSPONEN ===================== */
  function gcdNum(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }

  // Cari pecahan sederhana p/q (q <= maxDenom) yang mendekati x
  function toFraction(x, maxDenom) {
    maxDenom = maxDenom || 12;
    for (let q = 1; q <= maxDenom; q++) {
      const p = Math.round(x * q);
      if (Math.abs(p / q - x) < 1e-9) {
        const g = gcdNum(p, q);
        return { p: p / g, q: q / g };
      }
    }
    return null;
  }

  function evalPow(a, e) {
    const val = Math.pow(a, e);
    return (isFinite(val) && !isNaN(val)) ? val : null;
  }

  const eksponenDefs = {
    kali: {
      nama: 'Perkalian Eksponen (aᵐ × aⁿ)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Pangkat pertama (m)', 'cth: 3'), field('n', 'Pangkat kedua (n)', 'cth: 4')],
      compute: (v) => {
        const { a, m, n } = v;
        const hasil = m + n;
        const steps = [
          { text: 'Gunakan sifat perkalian eksponen dengan basis sama.', formula: 'aᵐ × aⁿ = a^(m+n)' },
          { text: `Substitusikan a = ${formatNum(a)}, m = ${formatNum(m)}, n = ${formatNum(n)}.`, formula: `${formatNum(a)}^${formatNum(m)} × ${formatNum(a)}^${formatNum(n)} = ${formatNum(a)}^(${formatNum(m)}+${formatNum(n)})` },
          { text: 'Jumlahkan pangkatnya.', formula: `= ${formatNum(a)}^${formatNum(hasil)}` }
        ];
        let resultHtml = `<div class="result-line">${formatNum(a)}^${formatNum(m)} × ${formatNum(a)}^${formatNum(n)} = <b>${formatNum(a)}^${formatNum(hasil)}</b></div>`;
        let resultTxt = `${formatNum(a)}^${formatNum(m)} × ${formatNum(a)}^${formatNum(n)} = ${formatNum(a)}^${formatNum(hasil)}`;
        const numeric = evalPow(a, hasil);
        if (numeric !== null) {
          resultHtml += `<div class="result-line">Nilai numerik = <b>${formatNum(numeric)}</b></div>`;
          resultTxt += ` = ${formatNum(numeric)}`;
          steps.push({ text: 'Hitung nilai numeriknya.', formula: `${formatNum(a)}^${formatNum(hasil)} = ${formatNum(numeric)}` });
        }
        return { result: resultHtml, resultTxt, steps };
      }
    },
    bagi: {
      nama: 'Pembagian Eksponen (aᵐ ÷ aⁿ)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Pangkat pembilang (m)', 'cth: 5'), field('n', 'Pangkat penyebut (n)', 'cth: 2')],
      compute: (v) => {
        const { a, m, n } = v;
        if (a === 0) return { result: '<div class="result-error">Basis a tidak boleh 0 (pembagian dengan 0).</div>', resultTxt: 'a=0 tidak valid', steps: [] };
        const hasil = m - n;
        const steps = [
          { text: 'Gunakan sifat pembagian eksponen dengan basis sama.', formula: 'aᵐ ÷ aⁿ = a^(m−n)' },
          { text: `Substitusikan a = ${formatNum(a)}, m = ${formatNum(m)}, n = ${formatNum(n)}.`, formula: `${formatNum(a)}^${formatNum(m)} ÷ ${formatNum(a)}^${formatNum(n)} = ${formatNum(a)}^(${formatNum(m)}−${formatNum(n)})` },
          { text: 'Kurangkan pangkatnya.', formula: `= ${formatNum(a)}^${formatNum(hasil)}` }
        ];
        let resultHtml = `<div class="result-line">${formatNum(a)}^${formatNum(m)} ÷ ${formatNum(a)}^${formatNum(n)} = <b>${formatNum(a)}^${formatNum(hasil)}</b></div>`;
        let resultTxt = `${formatNum(a)}^${formatNum(m)} ÷ ${formatNum(a)}^${formatNum(n)} = ${formatNum(a)}^${formatNum(hasil)}`;
        const numeric = evalPow(a, hasil);
        if (numeric !== null) {
          resultHtml += `<div class="result-line">Nilai numerik = <b>${formatNum(numeric)}</b></div>`;
          resultTxt += ` = ${formatNum(numeric)}`;
          steps.push({ text: 'Hitung nilai numeriknya.', formula: `${formatNum(a)}^${formatNum(hasil)} = ${formatNum(numeric)}` });
        }
        return { result: resultHtml, resultTxt, steps };
      }
    },
    pangkat: {
      nama: 'Pangkat Berpangkat ((aᵐ)ⁿ)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Pangkat dalam (m)', 'cth: 3'), field('n', 'Pangkat luar (n)', 'cth: 2')],
      compute: (v) => {
        const { a, m, n } = v;
        const hasil = m * n;
        const steps = [
          { text: 'Gunakan sifat pangkat dari pangkat.', formula: '(aᵐ)ⁿ = a^(m×n)' },
          { text: `Substitusikan a = ${formatNum(a)}, m = ${formatNum(m)}, n = ${formatNum(n)}.`, formula: `(${formatNum(a)}^${formatNum(m)})^${formatNum(n)} = ${formatNum(a)}^(${formatNum(m)}×${formatNum(n)})` },
          { text: 'Kalikan pangkatnya.', formula: `= ${formatNum(a)}^${formatNum(hasil)}` }
        ];
        let resultHtml = `<div class="result-line">(${formatNum(a)}^${formatNum(m)})^${formatNum(n)} = <b>${formatNum(a)}^${formatNum(hasil)}</b></div>`;
        let resultTxt = `(${formatNum(a)}^${formatNum(m)})^${formatNum(n)} = ${formatNum(a)}^${formatNum(hasil)}`;
        const numeric = evalPow(a, hasil);
        if (numeric !== null) {
          resultHtml += `<div class="result-line">Nilai numerik = <b>${formatNum(numeric)}</b></div>`;
          resultTxt += ` = ${formatNum(numeric)}`;
          steps.push({ text: 'Hitung nilai numeriknya.', formula: `${formatNum(a)}^${formatNum(hasil)} = ${formatNum(numeric)}` });
        }
        return { result: resultHtml, resultTxt, steps };
      }
    },
    nol: {
      nama: 'Pangkat Nol (a⁰)',
      fields: [field('a', 'Basis (a)', 'cth: 7')],
      compute: (v) => {
        const { a } = v;
        if (a === 0) return { result: '<div class="result-error">0⁰ tidak terdefinisi.</div>', resultTxt: '0^0 tidak terdefinisi', steps: [] };
        const steps = [
          { text: 'Sifat pangkat nol: bilangan apa pun (kecuali 0) dipangkatkan 0 hasilnya selalu 1.', formula: 'a⁰ = 1, untuk a ≠ 0' },
          { text: `Substitusikan a = ${formatNum(a)}.`, formula: `${formatNum(a)}⁰ = 1` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}⁰ = <b>1</b></div>`, resultTxt: `${formatNum(a)}^0 = 1`, steps };
      }
    },
    negatif: {
      nama: 'Pangkat Negatif (a⁻ⁿ)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('n', 'Pangkat (n, isi bilangan positif)', 'cth: 3')],
      compute: (v) => {
        const { a, n } = v;
        if (a === 0) return { result: '<div class="result-error">Basis a tidak boleh 0.</div>', resultTxt: 'a=0 tidak valid', steps: [] };
        const positivePow = evalPow(a, n);
        const steps = [
          { text: 'Sifat pangkat negatif: ubah menjadi pecahan dengan pangkat positif.', formula: 'a⁻ⁿ = 1 / aⁿ' },
          { text: `Substitusikan a = ${formatNum(a)}, n = ${formatNum(n)}.`, formula: `${formatNum(a)}⁻${toSup(n)} = 1 / ${formatNum(a)}${toSup(n)}` }
        ];
        let resultHtml = `<div class="result-line">${formatNum(a)}⁻${toSup(n)} = 1 / ${formatNum(a)}${toSup(n)}</div>`;
        let resultTxt = `${formatNum(a)}^-${formatNum(n)} = 1/${formatNum(a)}^${formatNum(n)}`;
        if (positivePow !== null && positivePow !== 0) {
          const hasil = 1 / positivePow;
          resultHtml += `<div class="result-line">= 1 / ${formatNum(positivePow)} = <b>${formatNum(hasil)}</b></div>`;
          resultTxt += ` = ${formatNum(hasil)}`;
          steps.push({ text: `Hitung ${formatNum(a)}${toSup(n)} terlebih dahulu.`, formula: `${formatNum(a)}${toSup(n)} = ${formatNum(positivePow)}` });
          steps.push({ text: 'Bagi 1 dengan hasil tersebut.', formula: `1 / ${formatNum(positivePow)} = ${formatNum(hasil)}` });
        }
        return { result: resultHtml, resultTxt, steps };
      }
    },
    pecahan: {
      nama: 'Pangkat Pecahan (a^(m/n))',
      fields: [field('a', 'Basis (a)', 'cth: 8'), field('m', 'Pembilang pangkat (m)', 'cth: 2'), field('n', 'Penyebut pangkat / indeks akar (n)', 'cth: 3')],
      compute: (v) => {
        const { a, m, n } = v;
        if (n === 0) return { result: '<div class="result-error">Penyebut pangkat (n) tidak boleh 0.</div>', resultTxt: 'n=0 tidak valid', steps: [] };
        const steps = [
          { text: 'Sifat pangkat pecahan: ubah menjadi bentuk akar.', formula: 'a^(m/n) = ⁿ√(aᵐ)' },
          { text: `Substitusikan a = ${formatNum(a)}, m = ${formatNum(m)}, n = ${formatNum(n)}.`, formula: `${formatNum(a)}^(${formatNum(m)}/${formatNum(n)}) = ${formatNum(n)}√(${formatNum(a)}${toSup(m)})` }
        ];
        let resultHtml = `<div class="result-line">${formatNum(a)}^(${formatNum(m)}/${formatNum(n)}) = ${formatNum(n)}√(${formatNum(a)}${toSup(m)})</div>`;
        let resultTxt = `${formatNum(a)}^(${formatNum(m)}/${formatNum(n)}) = akar-${formatNum(n)}(${formatNum(a)}^${formatNum(m)})`;
        const numeric = evalPow(a, m / n);
        if (numeric !== null) {
          resultHtml += `<div class="result-line">Nilai numerik ≈ <b>${formatNum(numeric)}</b></div>`;
          resultTxt += ` ≈ ${formatNum(numeric)}`;
          steps.push({ text: 'Hitung nilai numeriknya.', formula: `${formatNum(a)}^(${formatNum(m)}/${formatNum(n)}) ≈ ${formatNum(numeric)}` });
        } else {
          steps.push({ text: 'Nilai ini tidak real (misalnya akar berindeks genap dari bilangan negatif).' });
        }
        return { result: resultHtml, resultTxt, steps };
      }
    },
    evaluasi: {
      nama: 'Evaluasi Umum (aⁿ)',
      fields: [field('a', 'Basis (a)', 'cth: 5'), field('n', 'Pangkat (n) — boleh negatif/pecahan', 'cth: -2')],
      compute: (v) => {
        const { a, n } = v;
        const steps = [{ text: 'Tulis bentuk pangkat yang akan dihitung.', formula: `${formatNum(a)}^${formatNum(n)}` }];
        if (n === 0) {
          if (a === 0) return { result: '<div class="result-error">0⁰ tidak terdefinisi.</div>', resultTxt: '0^0 tidak terdefinisi', steps: [] };
          steps.push({ text: 'Sifat pangkat nol: a⁰ = 1 untuk a ≠ 0.' });
          return { result: `<div class="result-line">${formatNum(a)}⁰ = <b>1</b></div>`, resultTxt: `${formatNum(a)}^0 = 1`, steps };
        }
        if (n < 0) {
          steps.push({ text: 'Karena pangkat negatif, ubah menjadi pecahan dengan pangkat positif.', formula: 'a⁻ⁿ = 1/aⁿ' });
          const pos = evalPow(a, -n);
          if (pos === null || pos === 0) return { result: '<div class="result-error">Hasil tidak dapat dihitung (basis 0 atau tidak real).</div>', resultTxt: 'tidak valid', steps };
          const hasil = 1 / pos;
          steps.push({ text: `Hitung ${formatNum(a)}${toSup(-n)} terlebih dahulu.`, formula: `${formatNum(a)}${toSup(-n)} = ${formatNum(pos)}` });
          steps.push({ text: 'Bagi 1 dengan hasil tersebut.', formula: `1 / ${formatNum(pos)} = ${formatNum(hasil)}` });
          return { result: `<div class="result-line">${formatNum(a)}^${formatNum(n)} = <b>${formatNum(hasil)}</b></div>`, resultTxt: `${formatNum(a)}^${formatNum(n)} = ${formatNum(hasil)}`, steps };
        }
        if (Number.isInteger(n)) {
          if (n <= 8) {
            const chain = Array(n).fill(formatNum(a)).join(' × ');
            steps.push({ text: `Karena pangkat bilangan bulat positif, ${formatNum(a)} dikalikan sebanyak ${n} kali.`, formula: chain });
          }
          const hasil = evalPow(a, n);
          steps.push({ text: 'Hasil akhir.', formula: `${formatNum(a)}^${formatNum(n)} = ${formatNum(hasil)}` });
          return { result: `<div class="result-line">${formatNum(a)}^${formatNum(n)} = <b>${formatNum(hasil)}</b></div>`, resultTxt: `${formatNum(a)}^${formatNum(n)} = ${formatNum(hasil)}`, steps };
        }
        const frac = toFraction(n, 12);
        if (frac) {
          steps.push({ text: 'Pangkat berbentuk pecahan, ubah menjadi bentuk akar.', formula: `a^(${frac.p}/${frac.q}) = ${frac.q}√(a^${frac.p})` });
          steps.push({ text: `Substitusikan a = ${formatNum(a)}.`, formula: `${formatNum(a)}^(${frac.p}/${frac.q}) = ${frac.q}√(${formatNum(a)}${toSup(frac.p)})` });
        }
        const numeric = evalPow(a, n);
        if (numeric === null) {
          return { result: '<div class="result-error">Hasil tidak real (misalnya akar berindeks genap dari bilangan negatif).</div>', resultTxt: 'tidak real', steps };
        }
        steps.push({ text: 'Hitung nilai numeriknya.', formula: `${formatNum(a)}^${formatNum(n)} ≈ ${formatNum(numeric)}` });
        return { result: `<div class="result-line">${formatNum(a)}^${formatNum(n)} ≈ <b>${formatNum(numeric)}</b></div>`, resultTxt: `${formatNum(a)}^${formatNum(n)} ≈ ${formatNum(numeric)}`, steps };
      }
    }
  };

  function renderEksponenFields() {
    const select = document.getElementById('eop-select');
    const def = eksponenDefs[select.value];
    const container = document.getElementById('eop-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="eop-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('eop-result').classList.remove('show');
    document.getElementById('eop-steps').classList.remove('show');
    document.getElementById('eop-steps-toggle').classList.remove('show');
  }

  function solveEksponenOperasi() {
    const select = document.getElementById('eop-select');
    const def = eksponenDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`eop-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('eop-result');
    box.classList.add('show');
    if (missing) {
      box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>';
      return;
    }
    const { result, resultTxt, steps } = def.compute(values);
    box.innerHTML = result;
    addHistory(def.nama, resultTxt, 'Eksponen · Operasi');
    if (steps.length > 0) {
      renderSteps('eop-steps', 'eop-steps-toggle', `Cara Penyelesaian — ${def.nama}`, steps);
    } else {
      document.getElementById('eop-steps-toggle').classList.remove('show');
      document.getElementById('eop-steps').classList.remove('show');
    }
  }

  /* ---- Persamaan Eksponen: Basis Sama ---- */
  function solveEksponenBasisSama() {
    const a = parseFloat(document.getElementById('pbs-a').value);
    const p = parseFloat(document.getElementById('pbs-p').value);
    const q = parseFloat(document.getElementById('pbs-q').value);
    const s = parseFloat(document.getElementById('pbs-s').value);
    const t = parseFloat(document.getElementById('pbs-t').value);
    const box = document.getElementById('pbs-result');
    box.classList.add('show');
    if ([a, p, q, s, t].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, p, q, s, dan t.</div>';
      return;
    }
    if (a <= 0 || a === 1) {
      box.innerHTML = '<div class="result-error">Basis a harus positif dan tidak sama dengan 1.</div>';
      return;
    }
    if (p === s) {
      box.innerHTML = '<div class="result-error">Koefisien x pada kedua ruas sama (p = s), persamaan tidak dapat diselesaikan dengan cara ini.</div>';
      return;
    }
    const x = (t - q) / (p - s);
    const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
    const sxt = `${formatNum(s)}x ${t < 0 ? '−' : '+'} ${formatNum(Math.abs(t))}`;
    const steps = [
      { text: 'Tulis persamaan eksponen awal.', formula: `${formatNum(a)}^(${pxq}) = ${formatNum(a)}^(${sxt})` },
      { text: 'Karena kedua ruas memiliki basis yang sama (a>0, a≠1), maka pangkat kedua ruas harus sama.', formula: `${pxq} = ${sxt}` },
      { text: 'Pindahkan semua suku x ke satu ruas dan konstanta ke ruas lain.', formula: `${formatNum(p)}x − ${formatNum(s)}x = ${formatNum(t)} − ${formatNum(q)}` },
      { text: 'Sederhanakan kedua ruas.', formula: `${formatNum(p - s)}x = ${formatNum(t - q)}` },
      { text: 'Bagi kedua ruas dengan koefisien x.', formula: `x = ${formatNum(t - q)} / ${formatNum(p - s)}` },
      { text: 'Hasil akhir.', formula: `x = ${formatNum(x)}` }
    ];
    box.innerHTML = `<div class="result-line">${formatNum(a)}^(${pxq}) = ${formatNum(a)}^(${sxt})</div><div class="result-line">x = <b>${formatNum(x)}</b></div>`;
    addHistory(`${formatNum(a)}^(${pxq}) = ${formatNum(a)}^(${sxt})`, `x = ${formatNum(x)}`, 'Eksponen · Persamaan (Basis Sama)');
    renderSteps('pbs-steps', 'pbs-steps-toggle', 'Cara Penyelesaian — Persamaan Eksponen (Basis Sama)', steps);
  }

  /* ---- Persamaan Eksponen: Basis Berbeda (pakai Logaritma) ---- */
  function solveEksponenLog() {
    const a = parseFloat(document.getElementById('plg-a').value);
    const p = parseFloat(document.getElementById('plg-p').value);
    const q = parseFloat(document.getElementById('plg-q').value);
    const r = parseFloat(document.getElementById('plg-r').value);
    const box = document.getElementById('plg-result');
    box.classList.add('show');
    if ([a, p, q, r].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom a, p, q, dan r.</div>';
      return;
    }
    if (a <= 0 || a === 1) {
      box.innerHTML = '<div class="result-error">Basis a harus positif dan tidak sama dengan 1.</div>';
      return;
    }
    if (r <= 0) {
      box.innerHTML = '<div class="result-error">Ruas kanan (r) harus bernilai positif agar logaritma terdefinisi.</div>';
      return;
    }
    if (p === 0) {
      box.innerHTML = '<div class="result-error">Koefisien p tidak boleh 0.</div>';
      return;
    }
    const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
    const logAR = Math.log(r) / Math.log(a);
    const x = (logAR - q) / p;
    const steps = [
      { text: 'Tulis persamaan eksponen awal.', formula: `${formatNum(a)}^(${pxq}) = ${formatNum(r)}` },
      { text: 'Karena basis kedua ruas berbeda, ubah ke bentuk logaritma dengan basis a.', formula: `${pxq} = ᵃlog(${formatNum(r)})` },
      { text: `Hitung nilai ᵃlog(${formatNum(r)}) = ln(${formatNum(r)}) / ln(${formatNum(a)}).`, formula: `ᵃlog(${formatNum(r)}) ≈ ${formatNum(logAR)}` },
      { text: 'Substitusikan ke persamaan linear dan selesaikan untuk x.', formula: `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))} = ${formatNum(logAR)}` },
      { text: 'Pindahkan konstanta ke ruas kanan.', formula: `${formatNum(p)}x = ${formatNum(logAR)} ${q < 0 ? '+' : '−'} ${formatNum(Math.abs(q))} = ${formatNum(logAR - q)}` },
      { text: 'Bagi kedua ruas dengan p.', formula: `x = ${formatNum(logAR - q)} / ${formatNum(p)} ≈ ${formatNum(x)}` }
    ];
    box.innerHTML = `<div class="result-line">${formatNum(a)}^(${pxq}) = ${formatNum(r)}</div><div class="result-line">x ≈ <b>${formatNum(x)}</b></div>`;
    addHistory(`${formatNum(a)}^(${pxq}) = ${formatNum(r)}`, `x ≈ ${formatNum(x)}`, 'Eksponen · Persamaan (Logaritma)');
    renderSteps('plg-steps', 'plg-steps-toggle', 'Cara Penyelesaian — Persamaan Eksponen (Logaritma)', steps);
  }

  /* ===================== MODE: LOGARITMA ===================== */
  function logBase(a, x) {
    return Math.log(x) / Math.log(a);
  }

  const logSifatDefs = {
    kali: {
      nama: 'Perkalian Logaritma',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Numerus pertama (m)', 'cth: 4'), field('n', 'Numerus kedua (n)', 'cth: 8')],
      compute: (v) => {
        const { a, m, n } = v;
        if (a <= 0 || a === 1) return { error: 'Basis a harus positif dan tidak sama dengan 1.' };
        if (m <= 0 || n <= 0) return { error: 'Numerus m dan n harus lebih besar dari 0.' };
        const logM = logBase(a, m), logN = logBase(a, n);
        const hasil = logM + logN;
        const mn = m * n;
        const eM = eqSym(logM), eN = eqSym(logN), eH = eqSym(hasil);
        const steps = [
          { text: 'Gunakan sifat perkalian logaritma.', formula: 'ᵃlog(m×n) = ᵃlog m + ᵃlog n' },
          { text: `Substitusikan a=${formatNum(a)}, m=${formatNum(m)}, n=${formatNum(n)}.`, formula: `${formatNum(a)}log(${formatNum(m)}×${formatNum(n)}) = ${formatNum(a)}log ${formatNum(m)} + ${formatNum(a)}log ${formatNum(n)}` },
          { text: 'Hitung tiap suku.', formula: `${formatNum(a)}log ${formatNum(m)} ${eM} ${formatNum(logM)},  ${formatNum(a)}log ${formatNum(n)} ${eN} ${formatNum(logN)}` },
          { text: 'Jumlahkan.', formula: `${formatNum(a)}log(${formatNum(mn)}) ${eH} ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}log(${formatNum(m)}×${formatNum(n)}) ${eH} <b>${formatNum(hasil)}</b></div>`, resultTxt: `${eH}${formatNum(hasil)}`, steps };
      }
    },
    bagi: {
      nama: 'Pembagian Logaritma',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Numerus pembilang (m)', 'cth: 32'), field('n', 'Numerus penyebut (n)', 'cth: 4')],
      compute: (v) => {
        const { a, m, n } = v;
        if (a <= 0 || a === 1) return { error: 'Basis a harus positif dan tidak sama dengan 1.' };
        if (m <= 0 || n <= 0) return { error: 'Numerus m dan n harus lebih besar dari 0.' };
        const logM = logBase(a, m), logN = logBase(a, n);
        const hasil = logM - logN;
        const mn = m / n;
        const eM = eqSym(logM), eN = eqSym(logN), eH = eqSym(hasil);
        const steps = [
          { text: 'Gunakan sifat pembagian logaritma.', formula: 'ᵃlog(m/n) = ᵃlog m − ᵃlog n' },
          { text: `Substitusikan a=${formatNum(a)}, m=${formatNum(m)}, n=${formatNum(n)}.`, formula: `${formatNum(a)}log(${formatNum(m)}/${formatNum(n)}) = ${formatNum(a)}log ${formatNum(m)} − ${formatNum(a)}log ${formatNum(n)}` },
          { text: 'Hitung tiap suku.', formula: `${formatNum(a)}log ${formatNum(m)} ${eM} ${formatNum(logM)},  ${formatNum(a)}log ${formatNum(n)} ${eN} ${formatNum(logN)}` },
          { text: 'Kurangkan.', formula: `${formatNum(a)}log(${formatNum(mn)}) ${eH} ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}log(${formatNum(m)}/${formatNum(n)}) ${eH} <b>${formatNum(hasil)}</b></div>`, resultTxt: `${eH}${formatNum(hasil)}`, steps };
      }
    },
    pangkat: {
      nama: 'Pangkat Logaritma',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('m', 'Numerus (m)', 'cth: 4'), field('n', 'Pangkat (n)', 'cth: 3')],
      compute: (v) => {
        const { a, m, n } = v;
        if (a <= 0 || a === 1) return { error: 'Basis a harus positif dan tidak sama dengan 1.' };
        if (m <= 0) return { error: 'Numerus m harus lebih besar dari 0.' };
        const logM = logBase(a, m);
        const hasil = n * logM;
        const eM = eqSym(logM), eH = eqSym(hasil);
        const steps = [
          { text: 'Gunakan sifat pangkat logaritma.', formula: 'ᵃlog(mⁿ) = n·ᵃlog m' },
          { text: `Substitusikan a=${formatNum(a)}, m=${formatNum(m)}, n=${formatNum(n)}.`, formula: `${formatNum(a)}log(${formatNum(m)}${toSup(n)}) = ${formatNum(n)} × ${formatNum(a)}log ${formatNum(m)}` },
          { text: `Hitung ${formatNum(a)}log ${formatNum(m)}.`, formula: `${formatNum(a)}log ${formatNum(m)} ${eM} ${formatNum(logM)}` },
          { text: 'Kalikan dengan n.', formula: `${formatNum(n)} × ${formatNum(logM)} ${eH} ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}log(${formatNum(m)}${toSup(n)}) ${eH} <b>${formatNum(hasil)}</b></div>`, resultTxt: `${eH}${formatNum(hasil)}`, steps };
      }
    },
    kebalikan: {
      nama: 'Kebalikan Basis dan Numerus',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('b', 'Numerus (b)', 'cth: 8')],
      compute: (v) => {
        const { a, b } = v;
        if (a <= 0 || a === 1 || b <= 0 || b === 1) return { error: 'a dan b harus positif dan tidak sama dengan 1.' };
        const logAB = logBase(a, b);
        const logBA = logBase(b, a);
        const eAB = eqSym(logAB), eBA = eqSym(logBA);
        const invBA = 1 / logBA;
        const steps = [
          { text: 'Gunakan sifat kebalikan basis-numerus logaritma.', formula: 'ᵃlog b = 1 / ᵇlog a' },
          { text: `Hitung ${formatNum(a)}log ${formatNum(b)}.`, formula: `${formatNum(a)}log ${formatNum(b)} ${eAB} ${formatNum(logAB)}` },
          { text: `Hitung ${formatNum(b)}log ${formatNum(a)}.`, formula: `${formatNum(b)}log ${formatNum(a)} ${eBA} ${formatNum(logBA)}` },
          { text: 'Verifikasi: keduanya saling kebalikan.', formula: `1/${formatNum(logBA)} ${eqSym(invBA)} ${formatNum(invBA)}` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}log ${formatNum(b)} ${eAB} <b>${formatNum(logAB)}</b></div><div class="result-line">${formatNum(b)}log ${formatNum(a)} ${eBA} <b>${formatNum(logBA)}</b></div>`, resultTxt: `${eAB}${formatNum(logAB)}`, steps };
      }
    },
    evaluasi: {
      nama: 'Evaluasi Logaritma',
      fields: [field('a', 'Basis (a)', 'cth: 5'), field('b', 'Numerus (b)', 'cth: 125')],
      compute: (v) => {
        const { a, b } = v;
        if (a <= 0 || a === 1) return { error: 'Basis a harus positif dan tidak sama dengan 1.' };
        if (b <= 0) return { error: 'Numerus b harus lebih besar dari 0.' };
        const hasil = logBase(a, b);
        const eH = eqSym(hasil);
        const steps = [
          { text: 'Gunakan rumus perubahan basis (change of base) untuk menghitung logaritma.', formula: 'ᵃlog b = ln b / ln a' },
          { text: `Substitusikan a=${formatNum(a)}, b=${formatNum(b)}.`, formula: `${formatNum(a)}log ${formatNum(b)} = ln(${formatNum(b)}) / ln(${formatNum(a)})` },
          { text: 'Hasil akhir.', formula: `${formatNum(a)}log ${formatNum(b)} ${eH} ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${formatNum(a)}log ${formatNum(b)} ${eH} <b>${formatNum(hasil)}</b></div>`, resultTxt: `${eH}${formatNum(hasil)}`, steps };
      }
    }
  };

  function renderLogSifatFields() {
    const select = document.getElementById('lgs-select');
    const def = logSifatDefs[select.value];
    const container = document.getElementById('lgs-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="lgs-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('lgs-result').classList.remove('show');
    document.getElementById('lgs-steps').classList.remove('show');
    document.getElementById('lgs-steps-toggle').classList.remove('show');
  }

  function solveLogSifat() {
    const select = document.getElementById('lgs-select');
    const def = logSifatDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`lgs-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('lgs-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }
    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Logaritma · Sifat');
    renderSteps('lgs-steps', 'lgs-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ---- Persamaan Logaritma ---- */
  const logPersamaanDefs = {
    basisSama: {
      nama: 'Persamaan Logaritma (Basis Sama)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('p', 'p (ruas kiri: px+q)', 'cth: 2'), field('q', 'q (ruas kiri)', 'cth: 1'), field('s', 's (ruas kanan: sx+t)', 'cth: 1'), field('t', 't (ruas kanan)', 'cth: 5')]
    },
    samaKonstanta: {
      nama: 'Persamaan Logaritma (= Konstanta)',
      fields: [field('a', 'Basis (a)', 'cth: 2'), field('p', 'p (koefisien x)', 'cth: 1'), field('q', 'q (konstanta)', 'cth: -1'), field('c', 'Konstanta ruas kanan (c)', 'cth: 3')]
    }
  };

  function renderLogPersamaanFields() {
    const select = document.getElementById('lgp-select');
    const def = logPersamaanDefs[select.value];
    const container = document.getElementById('lgp-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="lgp-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('lgp-result').classList.remove('show');
    document.getElementById('lgp-steps').classList.remove('show');
    document.getElementById('lgp-steps-toggle').classList.remove('show');
  }

  function solveLogPersamaan() {
    const select = document.getElementById('lgp-select');
    const mode = select.value;
    const def = logPersamaanDefs[mode];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`lgp-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('lgp-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    if (mode === 'basisSama') {
      const { a, p, q, s, t } = values;
      if (a <= 0 || a === 1) { box.innerHTML = '<div class="result-error">Basis a harus positif dan tidak sama dengan 1.</div>'; return; }
      if (p === s) { box.innerHTML = '<div class="result-error">Koefisien x pada kedua ruas sama (p = s), tidak dapat diselesaikan dengan cara ini.</div>'; return; }
      const x = (t - q) / (p - s);
      const lhsVal = p * x + q, rhsVal = s * x + t;
      const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
      const sxt = `${formatNum(s)}x ${t < 0 ? '−' : '+'} ${formatNum(Math.abs(t))}`;
      const steps = [
        { text: 'Tulis persamaan logaritma awal.', formula: `${formatNum(a)}log(${pxq}) = ${formatNum(a)}log(${sxt})` },
        { text: 'Karena basis kedua ruas sama, numerus kedua ruas harus sama.', formula: `${pxq} = ${sxt}` },
        { text: 'Pindahkan suku x dan konstanta.', formula: `${formatNum(p)}x − ${formatNum(s)}x = ${formatNum(t)} − ${formatNum(q)}` },
        { text: 'Sederhanakan.', formula: `${formatNum(p - s)}x = ${formatNum(t - q)}` },
        { text: 'Bagi kedua ruas.', formula: `x = ${formatNum(t - q)} / ${formatNum(p - s)} = ${formatNum(x)}` }
      ];
      if (lhsVal <= 0 || rhsVal <= 0) {
        steps.push({ text: 'Periksa syarat numerus (harus > 0) pada x tersebut.', formula: `px+q = ${formatNum(lhsVal)}, sx+t = ${formatNum(rhsVal)}` });
        box.innerHTML = `<div class="result-error">x = ${formatNum(x)} tidak memenuhi syarat numerus logaritma (numerus harus &gt; 0), sehingga bukan solusi yang valid (himpunan penyelesaian kosong).</div>`;
        addHistory(`${formatNum(a)}log(${pxq}) = ${formatNum(a)}log(${sxt})`, 'Tidak ada solusi valid', 'Logaritma · Persamaan');
        renderSteps('lgp-steps', 'lgp-steps-toggle', 'Cara Penyelesaian — Persamaan Logaritma (Basis Sama)', steps);
        return;
      }
      box.innerHTML = `<div class="result-line">${formatNum(a)}log(${pxq}) = ${formatNum(a)}log(${sxt})</div><div class="result-line">x = <b>${formatNum(x)}</b></div>`;
      addHistory(`${formatNum(a)}log(${pxq}) = ${formatNum(a)}log(${sxt})`, `x=${formatNum(x)}`, 'Logaritma · Persamaan');
      renderSteps('lgp-steps', 'lgp-steps-toggle', 'Cara Penyelesaian — Persamaan Logaritma (Basis Sama)', steps);
    } else {
      const { a, p, q, c } = values;
      if (a <= 0 || a === 1) { box.innerHTML = '<div class="result-error">Basis a harus positif dan tidak sama dengan 1.</div>'; return; }
      if (p === 0) { box.innerHTML = '<div class="result-error">Koefisien p tidak boleh 0.</div>'; return; }
      const rhs = Math.pow(a, c);
      const x = (rhs - q) / p;
      const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
      const steps = [
        { text: 'Tulis persamaan logaritma awal.', formula: `${formatNum(a)}log(${pxq}) = ${formatNum(c)}` },
        { text: 'Ubah ke bentuk pangkat: jika ᵃlog N = c maka N = aᶜ.', formula: `${pxq} = ${formatNum(a)}${toSup(c)}` },
        { text: `Hitung ${formatNum(a)}${toSup(c)}.`, formula: `${formatNum(a)}${toSup(c)} = ${formatNum(rhs)}` },
        { text: 'Selesaikan persamaan linear untuk x.', formula: `${formatNum(p)}x = ${formatNum(rhs)} − ${formatNum(q)}` },
        { text: 'Bagi kedua ruas dengan p.', formula: `x = ${formatNum(rhs - q)} / ${formatNum(p)} = ${formatNum(x)}` }
      ];
      const numerusVal = p * x + q;
      if (numerusVal <= 0) {
        box.innerHTML = `<div class="result-error">x = ${formatNum(x)} tidak memenuhi syarat numerus logaritma (numerus harus &gt; 0).</div>`;
        addHistory(`${formatNum(a)}log(${pxq}) = ${formatNum(c)}`, 'Tidak ada solusi valid', 'Logaritma · Persamaan');
        renderSteps('lgp-steps', 'lgp-steps-toggle', 'Cara Penyelesaian — Persamaan Logaritma (=Konstanta)', steps);
        return;
      }
      box.innerHTML = `<div class="result-line">${formatNum(a)}log(${pxq}) = ${formatNum(c)}</div><div class="result-line">x = <b>${formatNum(x)}</b></div>`;
      addHistory(`${formatNum(a)}log(${pxq}) = ${formatNum(c)}`, `x=${formatNum(x)}`, 'Logaritma · Persamaan');
      renderSteps('lgp-steps', 'lgp-steps-toggle', 'Cara Penyelesaian — Persamaan Logaritma (=Konstanta)', steps);
    }
  }

  /* ---- Pertidaksamaan Logaritma ---- */
  function solveLinearBound(p, q, cmp, rhs) {
    const value = (rhs - q) / p;
    let dir = (cmp === '>' || cmp === '>=') ? 'gt' : 'lt';
    const strict = (cmp === '>' || cmp === '<');
    if (p < 0) dir = (dir === 'gt') ? 'lt' : 'gt';
    return { dir, strict, value };
  }

  function flipCmp(cmp) {
    return { '>': '<', '>=': '<=', '<': '>', '<=': '>=' }[cmp];
  }

  function combineBounds(b1, b2) {
    if (b1.dir === b2.dir) {
      if (b1.dir === 'gt') {
        if (b1.value > b2.value) return { type: 'half', ...b1 };
        if (b2.value > b1.value) return { type: 'half', ...b2 };
        return { type: 'half', dir: 'gt', strict: b1.strict || b2.strict, value: b1.value };
      } else {
        if (b1.value < b2.value) return { type: 'half', ...b1 };
        if (b2.value < b1.value) return { type: 'half', ...b2 };
        return { type: 'half', dir: 'lt', strict: b1.strict || b2.strict, value: b1.value };
      }
    } else {
      const lower = b1.dir === 'gt' ? b1 : b2;
      const upper = b1.dir === 'lt' ? b1 : b2;
      if (lower.value < upper.value) return { type: 'interval', low: lower, high: upper };
      if (lower.value === upper.value && !lower.strict && !upper.strict) return { type: 'point', value: lower.value };
      return { type: 'empty' };
    }
  }

  function boundToString(b) {
    const op = b.dir === 'gt' ? (b.strict ? '>' : '≥') : (b.strict ? '<' : '≤');
    return `x ${op} ${formatNum(b.value)}`;
  }

  function intervalToString(res) {
    if (res.type === 'empty') return 'Tidak ada solusi (himpunan penyelesaian kosong)';
    if (res.type === 'point') return `x = ${formatNum(res.value)}`;
    if (res.type === 'half') return boundToString(res);
    return `${formatNum(res.low.value)} ${res.low.strict ? '<' : '≤'} x ${res.high.strict ? '<' : '≤'} ${formatNum(res.high.value)}`;
  }

  function solveLogPertidaksamaan() {
    const a = parseFloat(document.getElementById('lgi-a').value);
    const p = parseFloat(document.getElementById('lgi-p').value);
    const q = parseFloat(document.getElementById('lgi-q').value);
    const rel = document.getElementById('lgi-rel').value;
    const c = parseFloat(document.getElementById('lgi-c').value);
    const box = document.getElementById('lgi-result');
    box.classList.add('show');
    if ([a, p, q, c].some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi semua kolom a, p, q, dan c.</div>'; return; }
    if (a <= 0 || a === 1) { box.innerHTML = '<div class="result-error">Basis a harus positif dan tidak sama dengan 1.</div>'; return; }
    if (p === 0) { box.innerHTML = '<div class="result-error">Koefisien p tidak boleh 0.</div>'; return; }

    const pxq = `${formatNum(p)}x ${q < 0 ? '−' : '+'} ${formatNum(Math.abs(q))}`;
    const domainBound = solveLinearBound(p, q, '>', 0);
    const relCore = (a > 1) ? rel : flipCmp(rel);
    const rhsVal = Math.pow(a, c);
    const coreBound = solveLinearBound(p, q, relCore, rhsVal);
    const combined = combineBounds(domainBound, coreBound);

    const steps = [
      { text: 'Tulis pertidaksamaan logaritma awal.', formula: `${formatNum(a)}log(${pxq}) ${rel} ${formatNum(c)}` },
      { text: 'Tentukan syarat numerus (domain): numerus harus lebih besar dari 0.', formula: `${pxq} > 0  →  ${boundToString(domainBound)}` },
      { text: a > 1 ? 'Karena basis a > 1, arah pertidaksamaan tetap sama saat numerus dibandingkan.' : 'Karena basis 0 < a < 1, arah pertidaksamaan terbalik saat numerus dibandingkan.', formula: `${pxq} ${relCore} ${formatNum(a)}${toSup(c)}` },
      { text: `Hitung ${formatNum(a)}${toSup(c)}.`, formula: `${formatNum(a)}${toSup(c)} = ${formatNum(rhsVal)}` },
      { text: 'Selesaikan pertidaksamaan linear tersebut.', formula: boundToString(coreBound) },
      { text: 'Gabungkan (irisan) dengan syarat domain di atas.', formula: intervalToString(combined) }
    ];

    box.innerHTML = `<div class="result-line">Domain: ${boundToString(domainBound)}</div><div class="result-line">Hasil pertidaksamaan: ${boundToString(coreBound)}</div><div class="result-line">Himpunan penyelesaian: <b>${intervalToString(combined)}</b></div>`;
    addHistory(`${formatNum(a)}log(${pxq}) ${rel} ${formatNum(c)}`, intervalToString(combined), 'Logaritma · Pertidaksamaan');
    renderSteps('lgi-steps', 'lgi-steps-toggle', 'Cara Penyelesaian — Pertidaksamaan Logaritma', steps);
  }

  /* ===================== MODE: MATRIKS ===================== */
  function renderMatriksOperasiFields() {
    document.getElementById('mo-result').classList.remove('show');
    document.getElementById('mo-steps').classList.remove('show');
    document.getElementById('mo-steps-toggle').classList.remove('show');
  }

  function solveMatriksOperasi() {
    const op = document.getElementById('mo-select').value;
    const ids = ['a11', 'a12', 'a21', 'a22', 'b11', 'b12', 'b21', 'b22'];
    const vals = {};
    for (const id of ids) {
      const raw = document.getElementById('mo-' + id).value;
      vals[id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const box = document.getElementById('mo-result');
    box.classList.add('show');
    if (Object.values(vals).some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi semua elemen matriks A dan B.</div>'; return; }

    const { a11, a12, a21, a22, b11, b12, b21, b22 } = vals;
    let r11, r12, r21, r22, steps, opName;
    if (op === 'tambah') {
      r11 = a11 + b11; r12 = a12 + b12; r21 = a21 + b21; r22 = a22 + b22;
      opName = 'Penjumlahan Matriks';
      steps = [
        { text: 'Jumlahkan elemen yang seletak (posisi sama) pada A dan B.', formula: '(A+B)ᵢⱼ = Aᵢⱼ + Bᵢⱼ' },
        { text: 'Hitung tiap elemen.', formula: `r11=${formatNum(a11)}+${formatNum(b11)}=${formatNum(r11)}, r12=${formatNum(a12)}+${formatNum(b12)}=${formatNum(r12)}, r21=${formatNum(a21)}+${formatNum(b21)}=${formatNum(r21)}, r22=${formatNum(a22)}+${formatNum(b22)}=${formatNum(r22)}` }
      ];
    } else if (op === 'kurang') {
      r11 = a11 - b11; r12 = a12 - b12; r21 = a21 - b21; r22 = a22 - b22;
      opName = 'Pengurangan Matriks';
      steps = [
        { text: 'Kurangkan elemen yang seletak (posisi sama) pada A dan B.', formula: '(A−B)ᵢⱼ = Aᵢⱼ − Bᵢⱼ' },
        { text: 'Hitung tiap elemen.', formula: `r11=${formatNum(a11)}−${formatNum(b11)}=${formatNum(r11)}, r12=${formatNum(a12)}−${formatNum(b12)}=${formatNum(r12)}, r21=${formatNum(a21)}−${formatNum(b21)}=${formatNum(r21)}, r22=${formatNum(a22)}−${formatNum(b22)}=${formatNum(r22)}` }
      ];
    } else {
      r11 = a11 * b11 + a12 * b21; r12 = a11 * b12 + a12 * b22; r21 = a21 * b11 + a22 * b21; r22 = a21 * b12 + a22 * b22;
      opName = 'Perkalian Matriks';
      steps = [
        { text: 'Kalikan baris A dengan kolom B (baris kali kolom).', formula: '(A×B)ᵢⱼ = Σₖ Aᵢₖ × Bₖⱼ' },
        { text: 'Elemen r11 (baris 1 A, kolom 1 B).', formula: `r11 = (${formatNum(a11)}×${formatNum(b11)}) + (${formatNum(a12)}×${formatNum(b21)}) = ${formatNum(r11)}` },
        { text: 'Elemen r12 (baris 1 A, kolom 2 B).', formula: `r12 = (${formatNum(a11)}×${formatNum(b12)}) + (${formatNum(a12)}×${formatNum(b22)}) = ${formatNum(r12)}` },
        { text: 'Elemen r21 (baris 2 A, kolom 1 B).', formula: `r21 = (${formatNum(a21)}×${formatNum(b11)}) + (${formatNum(a22)}×${formatNum(b21)}) = ${formatNum(r21)}` },
        { text: 'Elemen r22 (baris 2 A, kolom 2 B).', formula: `r22 = (${formatNum(a21)}×${formatNum(b12)}) + (${formatNum(a22)}×${formatNum(b22)}) = ${formatNum(r22)}` }
      ];
    }
    box.innerHTML = `<div class="result-line">Hasil = [[${formatNum(r11)}, ${formatNum(r12)}], [${formatNum(r21)}, ${formatNum(r22)}]]</div>`;
    addHistory(opName, `[[${formatNum(r11)},${formatNum(r12)}],[${formatNum(r21)},${formatNum(r22)}]]`, 'Matriks · Operasi');
    renderSteps('mo-steps', 'mo-steps-toggle', `Cara Penyelesaian — ${opName}`, steps);
  }

  function solveMatriksDetInvers() {
    const a = parseFloat(document.getElementById('mdi-a').value);
    const b = parseFloat(document.getElementById('mdi-b').value);
    const c = parseFloat(document.getElementById('mdi-c').value);
    const d = parseFloat(document.getElementById('mdi-d').value);
    const box = document.getElementById('mdi-result');
    box.classList.add('show');
    if ([a, b, c, d].some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi semua elemen matriks a, b, c, d.</div>'; return; }
    const det = a * d - b * c;
    const steps = [
      { text: 'Gunakan rumus determinan matriks 2×2.', formula: 'det(A) = ad − bc' },
      { text: `Substitusikan a=${formatNum(a)}, b=${formatNum(b)}, c=${formatNum(c)}, d=${formatNum(d)}.`, formula: `det(A) = (${formatNum(a)}×${formatNum(d)}) − (${formatNum(b)}×${formatNum(c)})` },
      { text: 'Hasil determinan.', formula: `det(A) = ${formatNum(det)}` }
    ];
    let html = `<div class="result-line">det(A) = <b>${formatNum(det)}</b></div>`;
    let resultTxt = `det=${formatNum(det)}`;
    if (det === 0) {
      html += `<div class="result-line" style="color:#64748b">Determinan = 0, sehingga matriks A tidak memiliki invers (singular).</div>`;
      steps.push({ text: 'Karena determinan = 0, matriks tidak memiliki invers (matriks singular).' });
    } else {
      const inv11 = d / det, inv12 = -b / det, inv21 = -c / det, inv22 = a / det;
      steps.push({ text: 'Gunakan rumus invers matriks 2×2.', formula: 'A⁻¹ = (1/det(A)) × [[d, −b], [−c, a]]' });
      steps.push({ text: 'Substitusikan nilai-nilainya.', formula: `A⁻¹ = (1/${formatNum(det)}) × [[${formatNum(d)}, ${formatNum(-b)}], [${formatNum(-c)}, ${formatNum(a)}]]` });
      steps.push({ text: 'Hasil akhir invers.', formula: `A⁻¹ = [[${formatNum(inv11)}, ${formatNum(inv12)}], [${formatNum(inv21)}, ${formatNum(inv22)}]]` });
      html += `<div class="result-line">A⁻¹ = [[${formatNum(inv11)}, ${formatNum(inv12)}], [${formatNum(inv21)}, ${formatNum(inv22)}]]</div>`;
      resultTxt += `, A⁻¹=[[${formatNum(inv11)},${formatNum(inv12)}],[${formatNum(inv21)},${formatNum(inv22)}]]`;
    }
    box.innerHTML = html;
    addHistory('Determinan & Invers 2×2', resultTxt, 'Matriks · Det & Invers');
    renderSteps('mdi-steps', 'mdi-steps-toggle', 'Cara Penyelesaian — Determinan & Invers 2×2', steps);
  }

  function solveMatriksSarrus() {
    const ids = ['a11', 'a12', 'a13', 'a21', 'a22', 'a23', 'a31', 'a32', 'a33'];
    const vals = {};
    for (const id of ids) {
      const raw = document.getElementById('msr-' + id).value;
      vals[id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const box = document.getElementById('msr-result');
    box.classList.add('show');
    if (Object.values(vals).some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi semua 9 elemen matriks.</div>'; return; }
    const { a11, a12, a13, a21, a22, a23, a31, a32, a33 } = vals;
    const posDiag = a11 * a22 * a33 + a12 * a23 * a31 + a13 * a21 * a32;
    const negDiag = a31 * a22 * a13 + a32 * a23 * a11 + a33 * a21 * a12;
    const det = posDiag - negDiag;
    const steps = [
      { text: 'Gunakan Aturan Sarrus untuk determinan matriks 3×3.', formula: 'det(A) = (a11·a22·a33 + a12·a23·a31 + a13·a21·a32) − (a31·a22·a13 + a32·a23·a11 + a33·a21·a12)' },
      { text: 'Hitung jumlah hasil kali diagonal ke kanan-bawah.', formula: `(${formatNum(a11)}×${formatNum(a22)}×${formatNum(a33)}) + (${formatNum(a12)}×${formatNum(a23)}×${formatNum(a31)}) + (${formatNum(a13)}×${formatNum(a21)}×${formatNum(a32)}) = ${formatNum(posDiag)}` },
      { text: 'Hitung jumlah hasil kali diagonal ke kiri-bawah.', formula: `(${formatNum(a31)}×${formatNum(a22)}×${formatNum(a13)}) + (${formatNum(a32)}×${formatNum(a23)}×${formatNum(a11)}) + (${formatNum(a33)}×${formatNum(a21)}×${formatNum(a12)}) = ${formatNum(negDiag)}` },
      { text: 'Kurangkan keduanya.', formula: `det(A) = ${formatNum(posDiag)} − ${formatNum(negDiag)} = ${formatNum(det)}` }
    ];
    box.innerHTML = `<div class="result-line">det(A) = <b>${formatNum(det)}</b></div>`;
    addHistory('Determinan 3×3 (Sarrus)', `det=${formatNum(det)}`, 'Matriks · Sarrus');
    renderSteps('msr-steps', 'msr-steps-toggle', 'Cara Penyelesaian — Determinan 3×3 (Sarrus)', steps);
  }

  /* ===================== MODE: VEKTOR ===================== */
  function renderVektorOperasiFields() {
    const dim = document.getElementById('vo-dim').value;
    const op = document.getElementById('vo-op').value;
    const container = document.getElementById('vo-fields');
    const comps = dim === '3' ? ['x', 'y', 'z'] : ['x', 'y'];
    let html = '';
    if (op === 'skalar') {
      html += `<div class="field-label">Skalar (k)</div><input id="vo-f-k" class="field-input" type="number" placeholder="cth: 3">`;
      html += `<div class="field-label">Vektor u</div><div class="row2">` + comps.map(c => `<input id="vo-f-u${c}" class="field-input" type="number" placeholder="u${c}">`).join('') + `</div>`;
    } else {
      html += `<div class="field-label">Vektor u</div><div class="row2">` + comps.map(c => `<input id="vo-f-u${c}" class="field-input" type="number" placeholder="u${c}">`).join('') + `</div>`;
      html += `<div class="field-label">Vektor v</div><div class="row2">` + comps.map(c => `<input id="vo-f-v${c}" class="field-input" type="number" placeholder="v${c}">`).join('') + `</div>`;
    }
    container.innerHTML = html;
    document.getElementById('vo-result').classList.remove('show');
    document.getElementById('vo-steps').classList.remove('show');
    document.getElementById('vo-steps-toggle').classList.remove('show');
  }

  function solveVektorOperasi() {
    const dim = document.getElementById('vo-dim').value;
    const op = document.getElementById('vo-op').value;
    const comps = dim === '3' ? ['x', 'y', 'z'] : ['x', 'y'];
    const box = document.getElementById('vo-result');
    box.classList.add('show');

    function getVal(id) {
      const el = document.getElementById(id);
      if (!el) return NaN;
      const raw = el.value;
      return raw.trim() === '' ? NaN : parseFloat(raw);
    }

    if (op === 'skalar') {
      const k = getVal('vo-f-k');
      const u = comps.map(c => getVal('vo-f-u' + c));
      if (isNaN(k) || u.some(isNaN)) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }
      const result = u.map(val => k * val);
      const steps = [
        { text: 'Kalikan setiap komponen vektor dengan skalar k.', formula: 'k·u = (k·u₁, k·u₂' + (dim === '3' ? ', k·u₃' : '') + ')' },
        { text: `Substitusikan k=${formatNum(k)}, u=(${u.map(formatNum).join(', ')}).`, formula: comps.map((c, i) => `${formatNum(k)}×${formatNum(u[i])}=${formatNum(result[i])}`).join(', ') }
      ];
      box.innerHTML = `<div class="result-line">k·u = (${result.map(formatNum).join(', ')})</div>`;
      addHistory(`${formatNum(k)}·u`, `(${result.map(formatNum).join(', ')})`, 'Vektor · Operasi');
      renderSteps('vo-steps', 'vo-steps-toggle', 'Cara Penyelesaian — Perkalian Skalar', steps);
      return;
    }

    const u = comps.map(c => getVal('vo-f-u' + c));
    const v = comps.map(c => getVal('vo-f-v' + c));
    if (u.some(isNaN) || v.some(isNaN)) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    let result, opSym, opName;
    if (op === 'tambah') {
      result = u.map((val, i) => val + v[i]);
      opSym = '+'; opName = 'Penjumlahan Vektor';
    } else {
      result = u.map((val, i) => val - v[i]);
      opSym = '−'; opName = 'Pengurangan Vektor';
    }
    const steps = [
      { text: 'Jumlahkan/kurangkan tiap komponen yang seletak.', formula: `u ${opSym} v = (u₁${opSym}v₁, u₂${opSym}v₂${dim === '3' ? ', u₃' + opSym + 'v₃' : ''})` },
      { text: 'Substitusikan nilai komponen.', formula: comps.map((c, i) => `${formatNum(u[i])}${opSym}${formatNum(v[i])}=${formatNum(result[i])}`).join(', ') }
    ];
    box.innerHTML = `<div class="result-line">u ${opSym} v = (${result.map(formatNum).join(', ')})</div>`;
    addHistory(`u ${opSym} v`, `(${result.map(formatNum).join(', ')})`, 'Vektor · Operasi');
    renderSteps('vo-steps', 'vo-steps-toggle', `Cara Penyelesaian — ${opName}`, steps);
  }

  function renderVektorPanjangFields() {
    const dim = document.getElementById('vp-dim').value;
    const comps = dim === '3' ? ['x', 'y', 'z'] : ['x', 'y'];
    const container = document.getElementById('vp-fields');
    let html = `<div class="field-label">Vektor u</div><div class="row2">` + comps.map(c => `<input id="vp-f-u${c}" class="field-input" type="number" placeholder="u${c}">`).join('') + `</div>`;
    html += `<div class="field-label">Vektor v</div><div class="row2">` + comps.map(c => `<input id="vp-f-v${c}" class="field-input" type="number" placeholder="v${c}">`).join('') + `</div>`;
    container.innerHTML = html;
    document.getElementById('vp-result').classList.remove('show');
    document.getElementById('vp-steps').classList.remove('show');
    document.getElementById('vp-steps-toggle').classList.remove('show');
  }

  function solveVektorPanjang() {
    const dim = document.getElementById('vp-dim').value;
    const comps = dim === '3' ? ['x', 'y', 'z'] : ['x', 'y'];
    const box = document.getElementById('vp-result');
    box.classList.add('show');

    function getVal(id) {
      const el = document.getElementById(id);
      if (!el) return NaN;
      const raw = el.value;
      return raw.trim() === '' ? NaN : parseFloat(raw);
    }

    const u = comps.map(c => getVal('vp-f-u' + c));
    const v = comps.map(c => getVal('vp-f-v' + c));
    if (u.some(isNaN) || v.some(isNaN)) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    const lenU = Math.sqrt(u.reduce((s, val) => s + val * val, 0));
    const lenV = Math.sqrt(v.reduce((s, val) => s + val * val, 0));
    const dot = u.reduce((s, val, i) => s + val * v[i], 0);

    const steps = [
      { text: 'Hitung panjang (magnitudo) vektor u.', formula: `|u| = √(${u.map(x => `${wrapNeg(x)}²`).join('+')}) = ${formatNum(lenU)}` },
      { text: 'Hitung panjang (magnitudo) vektor v.', formula: `|v| = √(${v.map(x => `${wrapNeg(x)}²`).join('+')}) = ${formatNum(lenV)}` },
      { text: 'Hitung hasil kali titik (dot product) u dan v.', formula: `u·v = ${comps.map((c, i) => `(${formatNum(u[i])}×${formatNum(v[i])})`).join(' + ')} = ${formatNum(dot)}` }
    ];

    let html = `<div class="result-line">|u| = <b>${formatNum(lenU)}</b></div><div class="result-line">|v| = <b>${formatNum(lenV)}</b></div><div class="result-line">u·v = <b>${formatNum(dot)}</b></div>`;
    let resultTxt = `|u|=${formatNum(lenU)}, |v|=${formatNum(lenV)}, u·v=${formatNum(dot)}`;

    if (lenU > 0 && lenV > 0) {
      const cosTheta = dot / (lenU * lenV);
      const clamped = Math.max(-1, Math.min(1, cosTheta));
      const theta = Math.acos(clamped) * 180 / Math.PI;
      steps.push({ text: 'Gunakan rumus cosinus sudut antar vektor.', formula: 'cos θ = (u·v) / (|u|×|v|)' });
      steps.push({ text: 'Substitusikan nilai-nilainya.', formula: `cos θ = ${formatNum(dot)} / (${formatNum(lenU)}×${formatNum(lenV)}) = ${formatNum(cosTheta)}` });
      steps.push({ text: 'Gunakan arccos untuk mendapatkan sudut θ.', formula: `θ = arccos(${formatNum(cosTheta)}) = ${formatNum(theta)}°` });
      html += `<div class="result-line">cos θ = <b>${formatNum(cosTheta)}</b></div><div class="result-line">θ = <b>${formatNum(theta)}°</b></div>`;
      resultTxt += `, θ=${formatNum(theta)}°`;
    } else {
      steps.push({ text: 'Sudut tidak dapat dihitung karena salah satu vektor adalah vektor nol.' });
    }

    box.innerHTML = html;
    addHistory('Panjang, Dot & Sudut Vektor', resultTxt, 'Vektor · Panjang & Sudut');
    renderSteps('vp-steps', 'vp-steps-toggle', 'Cara Penyelesaian — Panjang, Dot Product & Sudut', steps);
  }

  /* ===================== MODE: KESEBANGUNAN & KEKONGRUENAN ===================== */

  /* ---- Perbandingan Sisi (Kesebangunan) ---- */
  function solveKesebangunanSisi() {
    const ids = { a1: 'kb-a1', b1: 'kb-b1', a2: 'kb-a2', b2: 'kb-b2' };
    const vals = {};
    const empty = [];
    for (const k in ids) {
      const raw = document.getElementById(ids[k]).value.trim();
      if (raw === '') { empty.push(k); vals[k] = NaN; }
      else {
        const n = parseFloat(raw);
        vals[k] = n;
        if (isNaN(n)) empty.push(k);
      }
    }
    const box = document.getElementById('kb-result');
    box.classList.add('show');
    if (empty.length !== 1) {
      box.innerHTML = '<div class="result-error">Isi tepat 3 dari 4 kolom (kosongkan 1 kolom yang ingin dicari).</div>';
      return;
    }
    const target = empty[0];
    const { a1, b1, a2, b2 } = vals;
    const labels = { a1: 'a₁', b1: 'b₁', a2: 'a₂', b2: 'b₂' };
    const steps = [{ text: 'Gunakan sifat kesebangunan: sisi-sisi yang bersesuaian sebanding.', formula: 'a₁/a₂ = b₁/b₂' }];

    let result;
    if (target === 'a1') {
      if (b2 === 0) { box.innerHTML = '<div class="result-error">b₂ tidak boleh 0.</div>'; return; }
      result = (a2 * b1) / b2;
    } else if (target === 'a2') {
      if (b1 === 0) { box.innerHTML = '<div class="result-error">b₁ tidak boleh 0.</div>'; return; }
      result = (a1 * b2) / b1;
    } else if (target === 'b1') {
      if (a2 === 0) { box.innerHTML = '<div class="result-error">a₂ tidak boleh 0.</div>'; return; }
      result = (a1 * b2) / a2;
    } else {
      if (a1 === 0) { box.innerHTML = '<div class="result-error">a₁ tidak boleh 0.</div>'; return; }
      result = (a2 * b1) / a1;
    }
    vals[target] = result;

    steps.push({ text: 'Substitusikan nilai-nilai yang diketahui ke dalam proporsi.', formula: `${formatNum(vals.a1)}/${formatNum(vals.a2)} = ${formatNum(vals.b1)}/${formatNum(vals.b2)}` });
    steps.push({ text: 'Kalikan silang, lalu selesaikan untuk nilai yang dicari.', formula: `${labels[target]} = ${formatNum(result)}` });

    const skala = vals.a1 !== 0 ? vals.a2 / vals.a1 : null;
    let html = `<div class="result-line">a₁ = ${formatNum(vals.a1)}, b₁ = ${formatNum(vals.b1)}, a₂ = ${formatNum(vals.a2)}, b₂ = ${formatNum(vals.b2)}</div>`;
    html += `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    let resultTxt = `${labels[target]} = ${formatNum(result)}`;
    if (skala !== null && isFinite(skala)) {
      html += `<div class="result-line" style="color:#64748b">Faktor skala (bangun 2 : bangun 1) = ${formatNum(skala)}, rasio luas = ${formatNum(skala * skala)}</div>`;
      steps.push({ text: 'Hitung faktor skala perbandingan bangun 2 terhadap bangun 1.', formula: `k = a₂/a₁ = ${formatNum(skala)}  (rasio luas = k² = ${formatNum(skala * skala)})` });
    }
    box.innerHTML = html;
    addHistory(`a₁/a₂ = b₁/b₂ (a₁=${formatNum(vals.a1)}, b₁=${formatNum(vals.b1)}, a₂=${formatNum(vals.a2)}, b₂=${formatNum(vals.b2)})`, resultTxt, 'Kesebangunan · Perbandingan Sisi');
    renderSteps('kb-steps', 'kb-steps-toggle', 'Cara Penyelesaian — Perbandingan Sisi Sebangun', steps);
  }

  /* ---- Garis Sejajar dalam Segitiga (Teorema Intersep) ---- */
  function solveGarisSejajar() {
    const ids = { ad: 'gs-ad', db: 'gs-db', ae: 'gs-ae', ec: 'gs-ec' };
    const vals = {};
    const empty = [];
    for (const k in ids) {
      const raw = document.getElementById(ids[k]).value.trim();
      if (raw === '') { empty.push(k); vals[k] = NaN; }
      else {
        const n = parseFloat(raw);
        vals[k] = n;
        if (isNaN(n)) empty.push(k);
      }
    }
    const box = document.getElementById('gs-result');
    box.classList.add('show');
    if (empty.length !== 1) {
      box.innerHTML = '<div class="result-error">Isi tepat 3 dari 4 kolom (kosongkan 1 kolom yang ingin dicari).</div>';
      return;
    }
    const target = empty[0];
    const { ad, db, ae, ec } = vals;
    const labels = { ad: 'AD', db: 'DB', ae: 'AE', ec: 'EC' };
    const steps = [{ text: 'Karena DE ∥ BC, berlaku teorema garis sejajar (intersep) pada segitiga.', formula: 'AD/DB = AE/EC' }];

    let result;
    if (target === 'ad') {
      if (ec === 0) { box.innerHTML = '<div class="result-error">EC tidak boleh 0.</div>'; return; }
      result = (db * ae) / ec;
    } else if (target === 'db') {
      if (ae === 0) { box.innerHTML = '<div class="result-error">AE tidak boleh 0.</div>'; return; }
      result = (ad * ec) / ae;
    } else if (target === 'ae') {
      if (db === 0) { box.innerHTML = '<div class="result-error">DB tidak boleh 0.</div>'; return; }
      result = (ad * ec) / db;
    } else {
      if (ad === 0) { box.innerHTML = '<div class="result-error">AD tidak boleh 0.</div>'; return; }
      result = (db * ae) / ad;
    }
    vals[target] = result;

    steps.push({ text: 'Substitusikan nilai-nilai yang diketahui ke dalam proporsi.', formula: `${formatNum(vals.ad)}/${formatNum(vals.db)} = ${formatNum(vals.ae)}/${formatNum(vals.ec)}` });
    steps.push({ text: 'Kalikan silang, lalu selesaikan untuk nilai yang dicari.', formula: `${labels[target]} = ${formatNum(result)}` });

    const AB = vals.ad + vals.db;
    const AC = vals.ae + vals.ec;
    let html = `<div class="result-line">AD = ${formatNum(vals.ad)}, DB = ${formatNum(vals.db)}, AE = ${formatNum(vals.ae)}, EC = ${formatNum(vals.ec)}</div>`;
    html += `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    html += `<div class="result-line" style="color:#64748b">AB = AD+DB = ${formatNum(AB)}, AC = AE+EC = ${formatNum(AC)}</div>`;
    steps.push({ text: 'Segitiga ADE sebangun dengan segitiga ABC (sudut A sama, DE ∥ BC).', formula: `AB = AD+DB = ${formatNum(AB)}, AC = AE+EC = ${formatNum(AC)}` });
    const resultTxt = `${labels[target]} = ${formatNum(result)}`;
    box.innerHTML = html;
    addHistory(`AD/DB = AE/EC (AD=${formatNum(vals.ad)}, DB=${formatNum(vals.db)}, AE=${formatNum(vals.ae)}, EC=${formatNum(vals.ec)})`, resultTxt, 'Kesebangunan · Garis Sejajar');
    renderSteps('gs-steps', 'gs-steps-toggle', 'Cara Penyelesaian — Garis Sejajar (Teorema Intersep)', steps);
  }

  /* ---- Cek Kekongruenan Segitiga (SSS / SAS / ASA) ---- */
  const kongruenDefs = {
    sss: {
      nama: 'SSS (Sisi-Sisi-Sisi)',
      hint: 'Dua segitiga kongruen jika ketiga pasang sisi yang bersesuaian sama panjang.',
      pairs: [
        { f1: field('a1', 'Sisi a — segitiga 1', 'cth: 5'), f2: field('a2', 'Sisi a — segitiga 2', 'cth: 5'), label: 'Sisi a' },
        { f1: field('b1', 'Sisi b — segitiga 1', 'cth: 6'), f2: field('b2', 'Sisi b — segitiga 2', 'cth: 6'), label: 'Sisi b' },
        { f1: field('c1', 'Sisi c — segitiga 1', 'cth: 7'), f2: field('c2', 'Sisi c — segitiga 2', 'cth: 7'), label: 'Sisi c' }
      ]
    },
    sas: {
      nama: 'SAS (Sisi-Sudut-Sisi)',
      hint: 'Dua segitiga kongruen jika dua sisi dan sudut yang diapitnya sama besar/panjang.',
      pairs: [
        { f1: field('sa1', 'Sisi a — segitiga 1', 'cth: 5'), f2: field('sa2', 'Sisi a — segitiga 2', 'cth: 5'), label: 'Sisi a' },
        { f1: field('A1', 'Sudut apit (°) — segitiga 1', 'cth: 60'), f2: field('A2', 'Sudut apit (°) — segitiga 2', 'cth: 60'), label: 'Sudut apit' },
        { f1: field('sb1', 'Sisi b — segitiga 1', 'cth: 6'), f2: field('sb2', 'Sisi b — segitiga 2', 'cth: 6'), label: 'Sisi b' }
      ]
    },
    asa: {
      nama: 'ASA (Sudut-Sisi-Sudut)',
      hint: 'Dua segitiga kongruen jika dua sudut dan sisi yang diapitnya sama besar/panjang.',
      pairs: [
        { f1: field('A1', 'Sudut 1 (°) — segitiga 1', 'cth: 50'), f2: field('A2', 'Sudut 1 (°) — segitiga 2', 'cth: 50'), label: 'Sudut 1' },
        { f1: field('s1', 'Sisi apit — segitiga 1', 'cth: 8'), f2: field('s2', 'Sisi apit — segitiga 2', 'cth: 8'), label: 'Sisi apit' },
        { f1: field('B1', 'Sudut 2 (°) — segitiga 1', 'cth: 70'), f2: field('B2', 'Sudut 2 (°) — segitiga 2', 'cth: 70'), label: 'Sudut 2' }
      ]
    }
  };

  function renderKongruenFields() {
    const select = document.getElementById('kg-select');
    const def = kongruenDefs[select.value];
    const container = document.getElementById('kg-fields');
    let html = `<div class="formula-hint">${def.hint}</div>`;
    def.pairs.forEach(p => {
      html += `<div class="row2">
        <div><div class="field-label">${p.f1.label}</div><input id="kg-f-${p.f1.id}" class="field-input" type="number" placeholder="${p.f1.placeholder || ''}"></div>
        <div><div class="field-label">${p.f2.label}</div><input id="kg-f-${p.f2.id}" class="field-input" type="number" placeholder="${p.f2.placeholder || ''}"></div>
      </div>`;
    });
    container.innerHTML = html;
    document.getElementById('kg-result').classList.remove('show');
    document.getElementById('kg-steps').classList.remove('show');
    document.getElementById('kg-steps-toggle').classList.remove('show');
  }

  function solveKongruen() {
    const select = document.getElementById('kg-select');
    const def = kongruenDefs[select.value];
    const box = document.getElementById('kg-result');
    box.classList.add('show');
    const pairResults = [];
    let hasMissing = false;
    for (const p of def.pairs) {
      const v1raw = document.getElementById(`kg-f-${p.f1.id}`).value;
      const v2raw = document.getElementById(`kg-f-${p.f2.id}`).value;
      const v1 = v1raw.trim() === '' ? NaN : parseFloat(v1raw);
      const v2 = v2raw.trim() === '' ? NaN : parseFloat(v2raw);
      if (isNaN(v1) || isNaN(v2)) hasMissing = true;
      pairResults.push({ label: p.label, v1, v2, sama: Math.abs(v1 - v2) < 1e-9 });
    }
    if (hasMissing) {
      box.innerHTML = '<div class="result-error">Isi semua kolom pada kedua segitiga.</div>';
      return;
    }
    const semuaSama = pairResults.every(r => r.sama);
    const steps = [{ text: `Syarat kekongruenan ${def.nama}.`, formula: def.hint }];
    pairResults.forEach(r => {
      steps.push({ text: `Bandingkan ${r.label}.`, formula: `${formatNum(r.v1)} ${r.sama ? '=' : '≠'} ${formatNum(r.v2)}` });
    });
    let html, resultTxt;
    if (semuaSama) {
      html = `<div class="result-line"><b>Kongruen</b> — memenuhi syarat ${def.nama}.</div>`;
      resultTxt = `Kongruen (${def.nama})`;
      steps.push({ text: 'Karena semua pasangan sama, kedua segitiga kongruen.', formula: 'Segitiga 1 ≅ Segitiga 2' });
    } else {
      const beda = pairResults.filter(r => !r.sama).map(r => r.label).join(', ');
      html = `<div class="result-line"><b>Tidak kongruen</b> — syarat ${def.nama} tidak terpenuhi.</div><div class="result-line" style="color:#64748b">Tidak sama pada: ${beda}</div>`;
      resultTxt = `Tidak kongruen (beda: ${beda})`;
      steps.push({ text: 'Karena ada pasangan yang tidak sama, kedua segitiga tidak kongruen.', formula: `Tidak sama pada: ${beda}` });
    }
    box.innerHTML = html;
    addHistory(`Cek ${def.nama}`, resultTxt, 'Kekongruenan · ' + def.nama);
    renderSteps('kg-steps', 'kg-steps-toggle', `Cara Penyelesaian — Cek Kekongruenan (${def.nama})`, steps);
  }

  /* ===================== MODE: TRIGONOMETRI ===================== */
  const trigExactTable = {
    0:   { sin: '0', cos: '1', tan: '0' },
    30:  { sin: '½', cos: '½√3', tan: '⅓√3' },
    45:  { sin: '½√2', cos: '½√2', tan: '1' },
    60:  { sin: '½√3', cos: '½', tan: '√3' },
    90:  { sin: '1', cos: '0', tan: 'tak terdefinisi' },
    120: { sin: '½√3', cos: '−½', tan: '−√3' },
    135: { sin: '½√2', cos: '−½√2', tan: '−1' },
    150: { sin: '½', cos: '−½√3', tan: '−⅓√3' },
    180: { sin: '0', cos: '−1', tan: '0' },
    210: { sin: '−½', cos: '−½√3', tan: '⅓√3' },
    225: { sin: '−½√2', cos: '−½√2', tan: '1' },
    240: { sin: '−½√3', cos: '−½', tan: '√3' },
    270: { sin: '−1', cos: '0', tan: 'tak terdefinisi' },
    300: { sin: '−½√3', cos: '½', tan: '−√3' },
    315: { sin: '−½√2', cos: '½√2', tan: '−1' },
    330: { sin: '−½', cos: '½√3', tan: '−⅓√3' },
    360: { sin: '0', cos: '1', tan: '0' }
  };

  function quadrantOf(deg) {
    const d = ((deg % 360) + 360) % 360;
    if (d === 0 || d === 90 || d === 180 || d === 270 || d === 360) return 'sumbu (batas kuadran)';
    if (d < 90) return 'I';
    if (d < 180) return 'II';
    if (d < 270) return 'III';
    return 'IV';
  }

  function solveTrigNilai() {
    const deg = parseFloat(document.getElementById('tn-sudut').value);
    const box = document.getElementById('tn-result');
    box.classList.add('show');
    if (isNaN(deg)) { box.innerHTML = '<div class="result-error">Isi sudut terlebih dahulu.</div>'; return; }

    const rad = deg * Math.PI / 180;
    const sinV = Math.sin(rad);
    const cosV = Math.cos(rad);
    const tanDefined = Math.abs(cosV) > 1e-9;
    const tanV = tanDefined ? sinV / cosV : null;

    const norm = ((Math.round(deg) % 360) + 360) % 360;
    const isSpecial = Number.isInteger(deg) && trigExactTable[norm] !== undefined;
    const exact = isSpecial ? trigExactTable[norm] : null;

    const steps = [
      { text: `Tentukan kuadran sudut ${formatNum(deg)}°.`, formula: `Kuadran ${quadrantOf(deg)}` }
    ];
    if (exact) {
      steps.push({ text: 'Sudut ini termasuk sudut istimewa, gunakan nilai eksak dari tabel sudut istimewa.', formula: `sin ${formatNum(deg)}° = ${exact.sin}, cos ${formatNum(deg)}° = ${exact.cos}, tan ${formatNum(deg)}° = ${exact.tan}` });
    } else {
      steps.push({ text: 'Sudut ini bukan sudut istimewa, nilai dihitung secara numerik.' });
    }

    let html = '<div class="result-line">sin = ' + (exact ? `<b>${exact.sin}</b> (≈ ${formatNum(sinV)})` : `<b>${formatNum(sinV)}</b>`) + '</div>';
    html += '<div class="result-line">cos = ' + (exact ? `<b>${exact.cos}</b> (≈ ${formatNum(cosV)})` : `<b>${formatNum(cosV)}</b>`) + '</div>';
    html += '<div class="result-line">tan = ' + (exact ? `<b>${exact.tan}</b>` + (tanDefined ? ` (≈ ${formatNum(tanV)})` : '') : (tanDefined ? `<b>${formatNum(tanV)}</b>` : '<b>tak terdefinisi</b>')) + '</div>';

    const cosecV = Math.abs(sinV) > 1e-9 ? 1 / sinV : null;
    const secV = Math.abs(cosV) > 1e-9 ? 1 / cosV : null;
    const cotV = Math.abs(sinV) > 1e-9 ? cosV / sinV : null;
    html += `<div class="result-line" style="color:#64748b">cosec ≈ ${cosecV !== null ? formatNum(cosecV) : 'tak terdefinisi'}, sec ≈ ${secV !== null ? formatNum(secV) : 'tak terdefinisi'}, cot ≈ ${cotV !== null ? formatNum(cotV) : 'tak terdefinisi'}</div>`;

    steps.push({ text: 'Nilai kebalikan (cosec, sec, cot) diperoleh dari kebalikan sin, cos, tan.', formula: 'cosec θ = 1/sin θ,  sec θ = 1/cos θ,  cot θ = cos θ/sin θ' });

    box.innerHTML = html;
    const resultTxt = `sin=${exact ? exact.sin : formatNum(sinV)}, cos=${exact ? exact.cos : formatNum(cosV)}, tan=${exact ? exact.tan : (tanDefined ? formatNum(tanV) : 'tak terdefinisi')}`;
    addHistory(`Nilai trigonometri ${formatNum(deg)}°`, resultTxt, 'Trigonometri · Nilai');
    renderSteps('tn-steps', 'tn-steps-toggle', 'Cara Penyelesaian — Nilai Trigonometri', steps);
  }

  /* ---- Aturan Sinus ---- */
  function solveAturanSinus() {
    const ids = { a: 'ts-a', A: 'ts-A', b: 'ts-b', B: 'ts-B' };
    const vals = {};
    const empty = [];
    for (const k in ids) {
      const raw = document.getElementById(ids[k]).value.trim();
      if (raw === '') { empty.push(k); vals[k] = NaN; }
      else {
        const n = parseFloat(raw);
        vals[k] = n;
        if (isNaN(n)) empty.push(k);
      }
    }
    const box = document.getElementById('ts-result');
    box.classList.add('show');
    if (empty.length !== 1) {
      box.innerHTML = '<div class="result-error">Isi tepat 3 dari 4 kolom (kosongkan 1 kolom yang ingin dicari).</div>';
      return;
    }
    const target = empty[0];
    const { a, A, b, B } = vals;
    const steps = [{ text: 'Gunakan Aturan Sinus.', formula: 'a/sin A = b/sin B' }];
    let result;
    const isAngle = (target === 'A' || target === 'B');

    if (target === 'a') {
      result = b * Math.sin(A * Math.PI / 180) / Math.sin(B * Math.PI / 180);
    } else if (target === 'b') {
      result = a * Math.sin(B * Math.PI / 180) / Math.sin(A * Math.PI / 180);
    } else if (target === 'A') {
      const sinA = a * Math.sin(B * Math.PI / 180) / b;
      if (sinA < -1 || sinA > 1) { box.innerHTML = '<div class="result-error">Tidak ada segitiga yang memenuhi (nilai sin di luar rentang −1 s.d. 1).</div>'; return; }
      result = Math.asin(sinA) * 180 / Math.PI;
    } else {
      const sinB = b * Math.sin(A * Math.PI / 180) / a;
      if (sinB < -1 || sinB > 1) { box.innerHTML = '<div class="result-error">Tidak ada segitiga yang memenuhi (nilai sin di luar rentang −1 s.d. 1).</div>'; return; }
      result = Math.asin(sinB) * 180 / Math.PI;
    }
    vals[target] = result;

    const labels = { a: 'a', A: 'A', b: 'b', B: 'B' };
    steps.push({ text: 'Substitusikan nilai-nilai yang diketahui ke dalam proporsi.', formula: 'a/sin A = b/sin B' });
    steps.push({ text: 'Selesaikan untuk nilai yang dicari.', formula: `${labels[target]} = ${formatNum(result)}${isAngle ? '°' : ''}` });
    if (isAngle) {
      steps.push({ text: 'Catatan: karena sin bernilai sama untuk sudut lancip & tumpul yang berelasi (180° − sudut), bisa jadi ada solusi tumpul lain tergantung konteks segitiga.', formula: `Alternatif: ${formatNum(180 - result)}°` });
    }

    const html = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}${isAngle ? '°' : ''}</b></div>`;
    const resultTxt = `${labels[target]} = ${formatNum(result)}${isAngle ? '°' : ''}`;
    box.innerHTML = html;
    addHistory(`Aturan Sinus (a=${formatNum(vals.a)}, A=${formatNum(vals.A)}°, b=${formatNum(vals.b)}, B=${formatNum(vals.B)}°)`, resultTxt, 'Trigonometri · Aturan Sinus');
    renderSteps('ts-steps', 'ts-steps-toggle', 'Cara Penyelesaian — Aturan Sinus', steps);
  }

  /* ---- Aturan Cosinus ---- */
  const cosinusDefs = {
    sisi: {
      nama: 'Cari Sisi (2 sisi & sudut apit)',
      fields: [field('a', 'Sisi a', 'cth: 7'), field('b', 'Sisi b', 'cth: 9'), field('C', 'Sudut apit C (°)', 'cth: 60')]
    },
    sudut: {
      nama: 'Cari Sudut (3 sisi)',
      fields: [field('a', 'Sisi a', 'cth: 7'), field('b', 'Sisi b', 'cth: 9'), field('c', 'Sisi c', 'cth: 8')]
    }
  };

  function renderCosinusFields() {
    const select = document.getElementById('tc-select');
    const def = cosinusDefs[select.value];
    const container = document.getElementById('tc-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="tc-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('tc-result').classList.remove('show');
    document.getElementById('tc-steps').classList.remove('show');
    document.getElementById('tc-steps-toggle').classList.remove('show');
  }

  function solveAturanCosinus() {
    const select = document.getElementById('tc-select');
    const mode = select.value;
    const def = cosinusDefs[mode];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`tc-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('tc-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    if (mode === 'sisi') {
      const { a, b, C } = values;
      const cSq = a * a + b * b - 2 * a * b * Math.cos(C * Math.PI / 180);
      if (cSq < 0) { box.innerHTML = '<div class="result-error">Data tidak membentuk segitiga yang valid.</div>'; return; }
      const c = Math.sqrt(cSq);
      const steps = [
        { text: 'Gunakan Aturan Cosinus untuk mencari sisi.', formula: 'c² = a² + b² − 2ab·cos(C)' },
        { text: `Substitusikan a=${formatNum(a)}, b=${formatNum(b)}, C=${formatNum(C)}°.`, formula: `c² = ${wrapNeg(a)}² + ${wrapNeg(b)}² − 2(${formatNum(a)})(${formatNum(b)})·cos(${formatNum(C)}°)` },
        { text: 'Hitung nilai c².', formula: `c² = ${formatNum(cSq)}` },
        { text: 'Akarkan untuk mendapatkan c.', formula: `c = √${formatNum(cSq)} = ${formatNum(c)}` }
      ];
      box.innerHTML = `<div class="result-line">c² = <b>${formatNum(cSq)}</b></div><div class="result-line">c = <b>${formatNum(c)}</b></div>`;
      addHistory(`Aturan Cosinus (a=${formatNum(a)}, b=${formatNum(b)}, C=${formatNum(C)}°)`, `c=${formatNum(c)}`, 'Trigonometri · Aturan Cosinus');
      renderSteps('tc-steps', 'tc-steps-toggle', 'Cara Penyelesaian — Aturan Cosinus (Sisi)', steps);
    } else {
      const { a, b, c } = values;
      if (a + b <= c || a + c <= b || b + c <= a) { box.innerHTML = '<div class="result-error">Ketiga sisi tidak dapat membentuk segitiga (melanggar ketaksamaan segitiga).</div>'; return; }
      const cosC = (a * a + b * b - c * c) / (2 * a * b);
      if (cosC < -1 || cosC > 1) { box.innerHTML = '<div class="result-error">Data tidak valid untuk membentuk segitiga.</div>'; return; }
      const C = Math.acos(cosC) * 180 / Math.PI;
      const steps = [
        { text: 'Gunakan Aturan Cosinus untuk mencari sudut C (di depan sisi c).', formula: 'cos C = (a² + b² − c²) / (2ab)' },
        { text: `Substitusikan a=${formatNum(a)}, b=${formatNum(b)}, c=${formatNum(c)}.`, formula: `cos C = (${wrapNeg(a)}² + ${wrapNeg(b)}² − ${wrapNeg(c)}²) / (2 × ${formatNum(a)} × ${formatNum(b)})` },
        { text: 'Hitung nilai cos C.', formula: `cos C = ${formatNum(cosC)}` },
        { text: 'Gunakan arccos untuk mendapatkan sudut C.', formula: `C = arccos(${formatNum(cosC)}) = ${formatNum(C)}°` }
      ];
      box.innerHTML = `<div class="result-line">cos C = <b>${formatNum(cosC)}</b></div><div class="result-line">C = <b>${formatNum(C)}°</b></div>`;
      addHistory(`Aturan Cosinus (a=${formatNum(a)}, b=${formatNum(b)}, c=${formatNum(c)})`, `C=${formatNum(C)}°`, 'Trigonometri · Aturan Cosinus');
      renderSteps('tc-steps', 'tc-steps-toggle', 'Cara Penyelesaian — Aturan Cosinus (Sudut)', steps);
    }
  }

  /* ---- Luas Segitiga (Trigonometri) ---- */
  function solveLuasTrig() {
    const a = parseFloat(document.getElementById('tl-a').value);
    const b = parseFloat(document.getElementById('tl-b').value);
    const C = parseFloat(document.getElementById('tl-C').value);
    const box = document.getElementById('tl-result');
    box.classList.add('show');
    if ([a, b, C].some(v => isNaN(v))) { box.innerHTML = '<div class="result-error">Isi semua kolom a, b, dan sudut C.</div>'; return; }
    const L = 0.5 * a * b * Math.sin(C * Math.PI / 180);
    const steps = [
      { text: 'Gunakan rumus luas segitiga dengan trigonometri.', formula: 'L = ½ · a · b · sin(C)' },
      { text: `Substitusikan a=${formatNum(a)}, b=${formatNum(b)}, C=${formatNum(C)}°.`, formula: `L = ½ × ${formatNum(a)} × ${formatNum(b)} × sin(${formatNum(C)}°)` },
      { text: 'Hasil akhir.', formula: `L = ${formatNum(L)}` }
    ];
    box.innerHTML = `<div class="result-line">Luas = <b>${formatNum(L)}</b></div>`;
    addHistory(`L = ½·${formatNum(a)}·${formatNum(b)}·sin(${formatNum(C)}°)`, `L=${formatNum(L)}`, 'Trigonometri · Luas Segitiga');
    renderSteps('tl-steps', 'tl-steps-toggle', 'Cara Penyelesaian — Luas Segitiga (Trigonometri)', steps);
  }

  /* ---- Konversi Sudut ---- */
  function solveKonversiSudut() {
    const dir = document.getElementById('tk-dir').value;
    const nilai = parseFloat(document.getElementById('tk-nilai').value);
    const box = document.getElementById('tk-result');
    box.classList.add('show');
    if (isNaN(nilai)) { box.innerHTML = '<div class="result-error">Isi nilai yang ingin dikonversi.</div>'; return; }
    let steps, html, resultTxt;
    if (dir === 'd2r') {
      const rad = nilai * Math.PI / 180;
      steps = [
        { text: 'Gunakan rumus konversi derajat ke radian.', formula: 'radian = derajat × (π/180)' },
        { text: `Substitusikan nilai = ${formatNum(nilai)}°.`, formula: `radian = ${formatNum(nilai)} × (π/180) = ${formatNum(rad)} rad` }
      ];
      html = `<div class="result-line">${formatNum(nilai)}° = <b>${formatNum(rad)} rad</b></div>`;
      resultTxt = `${formatNum(nilai)}° = ${formatNum(rad)} rad`;
    } else {
      const deg = nilai * 180 / Math.PI;
      steps = [
        { text: 'Gunakan rumus konversi radian ke derajat.', formula: 'derajat = radian × (180/π)' },
        { text: `Substitusikan nilai = ${formatNum(nilai)} rad.`, formula: `derajat = ${formatNum(nilai)} × (180/π) = ${formatNum(deg)}°` }
      ];
      html = `<div class="result-line">${formatNum(nilai)} rad = <b>${formatNum(deg)}°</b></div>`;
      resultTxt = `${formatNum(nilai)} rad = ${formatNum(deg)}°`;
    }
    box.innerHTML = html;
    addHistory(`Konversi sudut`, resultTxt, 'Trigonometri · Konversi Sudut');
    renderSteps('tk-steps', 'tk-steps-toggle', 'Cara Penyelesaian — Konversi Sudut', steps);
  }

  /* ===================== MODE: STATISTIKA & PELUANG ===================== */
  function parseDataList(raw) {
    const parts = raw.split(/[,\s]+/).map(s => s.trim()).filter(s => s !== '');
    const nums = parts.map(p => parseFloat(p));
    if (nums.length === 0 || nums.some(n => isNaN(n))) return null;
    return nums;
  }

  function median(sortedArr) {
    const n = sortedArr.length;
    if (n % 2 === 1) return sortedArr[(n - 1) / 2];
    return (sortedArr[n / 2 - 1] + sortedArr[n / 2]) / 2;
  }

  function solveStatistikaData() {
    const raw = document.getElementById('std-data').value;
    const box = document.getElementById('std-result');
    box.classList.add('show');
    const data = parseDataList(raw);
    if (!data || data.length === 0) { box.innerHTML = '<div class="result-error">Masukkan data angka yang valid, dipisah koma atau spasi.</div>'; return; }

    const n = data.length;
    const sorted = [...data].sort((a, b) => a - b);
    const sum = data.reduce((s, x) => s + x, 0);
    const mean = sum / n;
    const med = median(sorted);
    const min = sorted[0], max = sorted[n - 1];
    const range = max - min;

    const freq = new Map();
    data.forEach(x => freq.set(x, (freq.get(x) || 0) + 1));
    const maxFreq = Math.max(...freq.values());
    let modus;
    if (maxFreq === 1) modus = 'Tidak ada modus (semua data unik)';
    else {
      const modes = [...freq.entries()].filter(([v, f]) => f === maxFreq).map(([v]) => formatNum(v));
      modus = modes.join(', ');
    }

    let lower, upper;
    if (n % 2 === 1) {
      lower = sorted.slice(0, (n - 1) / 2);
      upper = sorted.slice((n + 1) / 2);
    } else {
      lower = sorted.slice(0, n / 2);
      upper = sorted.slice(n / 2);
    }
    const Q1 = lower.length > 0 ? median(lower) : NaN;
    const Q3 = upper.length > 0 ? median(upper) : NaN;
    const IQR = Q3 - Q1;

    const variance = data.reduce((s, x) => s + Math.pow(x - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);

    const steps = [
      { text: `Urutkan data (n = ${n}).`, formula: sorted.map(x => formatNum(x)).join(', ') },
      { text: 'Hitung rata-rata (mean).', formula: `x̄ = Σx / n = ${formatNum(sum)} / ${n} = ${formatNum(mean)}` },
      { text: 'Tentukan median (nilai tengah data terurut).', formula: `Median = ${formatNum(med)}` },
      { text: 'Tentukan modus (nilai paling sering muncul).', formula: modus },
      { text: 'Hitung jangkauan (range).', formula: `Range = maks − min = ${formatNum(max)} − ${formatNum(min)} = ${formatNum(range)}` },
      { text: 'Bagi data menjadi dua bagian untuk mencari kuartil (metode belah dua).', formula: `Q1 = ${isNaN(Q1) ? '−' : formatNum(Q1)}, Q2 (median) = ${formatNum(med)}, Q3 = ${isNaN(Q3) ? '−' : formatNum(Q3)}` },
      { text: 'Hitung ragam populasi (variance, dibagi n).', formula: `s² = Σ(xᵢ − x̄)² / n = ${formatNum(variance)}` },
      { text: 'Hitung simpangan baku (standar deviasi).', formula: `s = √s² = ${formatNum(stdDev)}` }
    ];

    const html = `
      <div class="result-line">n = ${n}</div>
      <div class="result-line">Rata-rata (x̄) = <b>${formatNum(mean)}</b></div>
      <div class="result-line">Median (Q2) = <b>${formatNum(med)}</b></div>
      <div class="result-line">Modus = <b>${modus}</b></div>
      <div class="result-line">Range = <b>${formatNum(range)}</b></div>
      <div class="result-line">Q1 = <b>${isNaN(Q1) ? '−' : formatNum(Q1)}</b>, Q3 = <b>${isNaN(Q3) ? '−' : formatNum(Q3)}</b>, IQR = <b>${isNaN(IQR) ? '−' : formatNum(IQR)}</b></div>
      <div class="result-line">Ragam (s²) = <b>${formatNum(variance)}</b></div>
      <div class="result-line">Simpangan Baku (s) = <b>${formatNum(stdDev)}</b></div>
      ${n > 1 ? `<div class="result-line">Ragam sampel (dibagi n−1) = <b>${formatNum(variance * n / (n - 1))}</b>, simpangan baku sampel = <b>${formatNum(Math.sqrt(variance * n / (n - 1)))}</b></div>` : ''}
    `;
    box.innerHTML = html;
    const resultTxt = `x̄=${formatNum(mean)}, Med=${formatNum(med)}, s=${formatNum(stdDev)}`;
    addHistory(`Data: ${sorted.map(x => formatNum(x)).join(',')}`, resultTxt, 'Statistika · Data Tunggal');
    renderSteps('std-steps', 'std-steps-toggle', 'Cara Penyelesaian — Statistika Data Tunggal', steps);
  }

  /* ---- Permutasi & Kombinasi ---- */
  function factorial(n) {
    if (n < 0) return NaN;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  const permutasiDefs = {
    permutasi: {
      nama: 'Permutasi (nPr)',
      fields: [field('n', 'Banyak unsur (n)', 'cth: 6'), field('r', 'Diambil (r)', 'cth: 3')],
      compute: (v) => {
        const { n, r } = v;
        if (r > n || n < 0 || r < 0 || !Number.isInteger(n) || !Number.isInteger(r)) return { error: 'n dan r harus bilangan bulat non-negatif, dengan r ≤ n.' };
        const hasil = factorial(n) / factorial(n - r);
        const steps = [
          { text: 'Gunakan rumus permutasi.', formula: 'nPr = n! / (n−r)!' },
          { text: `Substitusikan n=${n}, r=${r}.`, formula: `${n}P${r} = ${n}! / (${n}−${r})! = ${n}! / ${n - r}!` },
          { text: 'Hasil akhir.', formula: `${n}P${r} = ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${n}P${r} = <b>${formatNum(hasil)}</b></div>`, resultTxt: `${n}P${r} = ${formatNum(hasil)}`, steps };
      }
    },
    kombinasi: {
      nama: 'Kombinasi (nCr)',
      fields: [field('n', 'Banyak unsur (n)', 'cth: 6'), field('r', 'Diambil (r)', 'cth: 3')],
      compute: (v) => {
        const { n, r } = v;
        if (r > n || n < 0 || r < 0 || !Number.isInteger(n) || !Number.isInteger(r)) return { error: 'n dan r harus bilangan bulat non-negatif, dengan r ≤ n.' };
        const hasil = factorial(n) / (factorial(r) * factorial(n - r));
        const steps = [
          { text: 'Gunakan rumus kombinasi.', formula: 'nCr = n! / (r!(n−r)!)' },
          { text: `Substitusikan n=${n}, r=${r}.`, formula: `${n}C${r} = ${n}! / (${r}!(${n}−${r})!) = ${n}! / (${r}! × ${n - r}!)` },
          { text: 'Hasil akhir.', formula: `${n}C${r} = ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">${n}C${r} = <b>${formatNum(hasil)}</b></div>`, resultTxt: `${n}C${r} = ${formatNum(hasil)}`, steps };
      }
    },
    siklis: {
      nama: 'Permutasi Siklis',
      fields: [field('n', 'Banyak unsur (n)', 'cth: 5')],
      compute: (v) => {
        const { n } = v;
        if (n < 1 || !Number.isInteger(n)) return { error: 'n harus bilangan bulat positif.' };
        const hasil = factorial(n - 1);
        const steps = [
          { text: 'Permutasi siklis (melingkar): satu posisi dijadikan acuan tetap.', formula: 'Psiklis = (n−1)!' },
          { text: `Substitusikan n=${n}.`, formula: `Psiklis = (${n}−1)! = ${n - 1}!` },
          { text: 'Hasil akhir.', formula: `Psiklis = ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">Permutasi Siklis = <b>${formatNum(hasil)}</b></div>`, resultTxt: `Psiklis(${n}) = ${formatNum(hasil)}`, steps };
      }
    },
    unsurSama: {
      nama: 'Permutasi dengan Unsur Sama',
      fields: [field('n', 'Total unsur (n)', 'cth: 7'), field('kList', 'Ukuran tiap kelompok sama (pisah koma)', 'cth: 3,2')],
      compute: (v) => {
        const { n, kList } = v;
        if (!Number.isInteger(n) || n < 1) return { error: 'n harus bilangan bulat positif.' };
        const ks = String(kList).split(',').map(s => parseInt(s.trim(), 10)).filter(x => !isNaN(x));
        if (ks.length === 0 || ks.some(k => k < 1) || ks.reduce((a, b) => a + b, 0) > n) return { error: 'Isi ukuran kelompok dengan benar (jumlahnya tidak boleh melebihi n).' };
        const denom = ks.reduce((acc, k) => acc * factorial(k), 1);
        const hasil = factorial(n) / denom;
        const steps = [
          { text: 'Gunakan rumus permutasi dengan unsur yang sama.', formula: 'P = n! / (k₁! × k₂! × ... × kₘ!)' },
          { text: `Substitusikan n=${n}, kelompok=${ks.join(', ')}.`, formula: `P = ${n}! / (${ks.map(k => k + '!').join(' × ')})` },
          { text: 'Hasil akhir.', formula: `P = ${formatNum(hasil)}` }
        ];
        return { result: `<div class="result-line">Permutasi = <b>${formatNum(hasil)}</b></div>`, resultTxt: `P = ${formatNum(hasil)}`, steps };
      }
    }
  };

  function renderPermutasiFields() {
    const select = document.getElementById('pk-select');
    const def = permutasiDefs[select.value];
    const container = document.getElementById('pk-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="pk-f-${fld.id}" class="field-input" type="${fld.id === 'kList' ? 'text' : 'number'}" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('pk-result').classList.remove('show');
    document.getElementById('pk-steps').classList.remove('show');
    document.getElementById('pk-steps-toggle').classList.remove('show');
  }

  function solvePermutasiKombinasi() {
    const select = document.getElementById('pk-select');
    const def = permutasiDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`pk-f-${fld.id}`).value;
      if (fld.id === 'kList') { values[fld.id] = raw.trim(); }
      else values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missingNum = def.fields.some(fld => fld.id !== 'kList' && isNaN(values[fld.id]));
    const missingText = def.fields.some(fld => fld.id === 'kList' && values[fld.id] === '');
    const box = document.getElementById('pk-result');
    box.classList.add('show');
    if (missingNum || missingText) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Statistika · ' + def.nama);
    renderSteps('pk-steps', 'pk-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ---- Peluang ---- */
  const peluangDefs = {
    tunggal: {
      nama: 'Peluang Kejadian Tunggal',
      fields: [field('nA', 'Banyak kejadian A — n(A)', 'cth: 3'), field('nS', 'Banyak ruang sampel — n(S)', 'cth: 36')],
      compute: (v) => {
        const { nA, nS } = v;
        if (nS <= 0) return { error: 'n(S) harus lebih besar dari 0.' };
        if (nA < 0 || nA > nS) return { error: 'n(A) harus antara 0 dan n(S).' };
        const pA = nA / nS;
        const pAc = 1 - pA;
        const steps = [
          { text: 'Gunakan rumus peluang klasik.', formula: 'P(A) = n(A) / n(S)' },
          { text: `Substitusikan n(A)=${nA}, n(S)=${nS}.`, formula: `P(A) = ${nA}/${nS} = ${formatNum(pA)}` },
          { text: 'Hitung peluang komplemen (bukan A).', formula: `P(A′) = 1 − P(A) = 1 − ${formatNum(pA)} = ${formatNum(pAc)}` }
        ];
        return { result: `<div class="result-line">P(A) = <b>${formatNum(pA)}</b></div><div class="result-line">P(A′) = <b>${formatNum(pAc)}</b></div>`, resultTxt: `P(A)=${formatNum(pA)}, P(A')=${formatNum(pAc)}`, steps };
      }
    },
    gabungan: {
      nama: 'Peluang Gabungan Dua Kejadian',
      fields: [field('pA', 'P(A)', 'cth: 0.4'), field('pB', 'P(B)', 'cth: 0.3'), field('pAB', 'P(A∩B)', 'cth: 0.1')],
      compute: (v) => {
        const { pA, pB, pAB } = v;
        const pUnion = pA + pB - pAB;
        const steps = [
          { text: 'Gunakan aturan penjumlahan peluang (union).', formula: 'P(A∪B) = P(A) + P(B) − P(A∩B)' },
          { text: `Substitusikan P(A)=${formatNum(pA)}, P(B)=${formatNum(pB)}, P(A∩B)=${formatNum(pAB)}.`, formula: `P(A∪B) = ${formatNum(pA)} + ${formatNum(pB)} − ${formatNum(pAB)}` },
          { text: 'Hasil akhir.', formula: `P(A∪B) = ${formatNum(pUnion)}` }
        ];
        return { result: `<div class="result-line">P(A∪B) = <b>${formatNum(pUnion)}</b></div>`, resultTxt: `P(A∪B)=${formatNum(pUnion)}`, steps };
      }
    },
    salingBebas: {
      nama: 'Peluang Dua Kejadian Saling Bebas',
      fields: [field('pA', 'P(A)', 'cth: 0.5'), field('pB', 'P(B)', 'cth: 0.6')],
      compute: (v) => {
        const { pA, pB } = v;
        const pIntersect = pA * pB;
        const steps = [
          { text: 'Untuk dua kejadian saling bebas, berlaku aturan perkalian peluang.', formula: 'P(A∩B) = P(A) × P(B)' },
          { text: `Substitusikan P(A)=${formatNum(pA)}, P(B)=${formatNum(pB)}.`, formula: `P(A∩B) = ${formatNum(pA)} × ${formatNum(pB)}` },
          { text: 'Hasil akhir.', formula: `P(A∩B) = ${formatNum(pIntersect)}` }
        ];
        return { result: `<div class="result-line">P(A∩B) = <b>${formatNum(pIntersect)}</b></div>`, resultTxt: `P(A∩B)=${formatNum(pIntersect)}`, steps };
      }
    }
  };

  function renderPeluangFields() {
    const select = document.getElementById('pl-select');
    const def = peluangDefs[select.value];
    const container = document.getElementById('pl-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="pl-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('pl-result').classList.remove('show');
    document.getElementById('pl-steps').classList.remove('show');
    document.getElementById('pl-steps-toggle').classList.remove('show');
  }

  function solvePeluang() {
    const select = document.getElementById('pl-select');
    const def = peluangDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`pl-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('pl-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }
    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Peluang · ' + def.nama);
    renderSteps('pl-steps', 'pl-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }


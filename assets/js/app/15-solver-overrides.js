/* CRTXMath — Versi pemecah yang menimpa versi sebelumnya (dipertahankan apa adanya) */
  /* ===================== PERBAIKAN LOGIKA RUMUS MATEMATIKA ===================== */
  // 1. Perbaikan Linear (tangani kasus a=0, b=c vs b!=c)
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
      if (b === c) {
        box.innerHTML = `<div class="result-line">${b} = ${c}</div><div class="result-line" style="color:#4ade80;">Semua nilai x memenuhi persamaan (Solusi tak hingga banyaknya).</div>`;
        addHistory(`0x + ${b} = ${c}`, 'Solusi tak hingga', 'Aljabar - Linear');
      } else {
        box.innerHTML = `<div class="result-line">${b} ≠ ${c}</div><div class="result-error">Tidak ada nilai x yang memenuhi (Kontradiksi sistem).</div>`;
        addHistory(`0x + ${b} = ${c}`, 'Tidak ada solusi', 'Aljabar - Linear');
      }
      return;
    }
    const x = (c - b) / a;
    const cMinusB = c - b;
    box.innerHTML = `<div class="result-line">${a}x + ${b} = ${c}</div><div class="result-line">x = <b>${formatNum(x)}</b></div>`;
    addHistory(`${a}x + ${b} = ${c}`, `x = ${formatNum(x)}`, 'Aljabar - Linear');

    renderSteps('al-linear-steps', 'al-linear-steps-toggle', 'Cara Penyelesaian - Persamaan Linear', [
      { text: 'Tulis persamaan awal.', formula: `${a}x + ${b} = ${c}` },
      { text: `Pindahkan konstanta ${b} ke ruas kanan (ubah tanda).`, formula: `${a}x = ${c} - (${b})` },
      { text: `Hitung ruas kanan: ${c} - ${b} = ${formatNum(cMinusB)}.`, formula: `${a}x = ${formatNum(cMinusB)}` },
      { text: `Bagi kedua ruas dengan koefisien x (${a}).`, formula: `x = ${formatNum(cMinusB)} / ${a}` },
      { text: `Hasil solusi x.`, formula: `x = ${formatNum(x)}` }
    ]);
  }

  // 2. Perbaikan Kuadrat (tangani a=0, D < 0 imajiner, D=0, D>0)
  function solveKuadrat() {
    const a = parseFloat(document.getElementById('ak-a').value);
    const b = parseFloat(document.getElementById('ak-b').value);
    const c = parseFloat(document.getElementById('ak-c').value);
    const box = document.getElementById('ak-result');
    box.classList.add('show');
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      box.innerHTML = '<div class="result-error">Isi semua koefisien a, b, dan c.</div>';
      return;
    }
    if (a === 0) {
      if (b === 0) {
        box.innerHTML = '<div class="result-error">Koefisien a dan b keduanya 0. Bukan persamaan yang valid.</div>';
        return;
      }
      const xLin = -c / b;
      box.innerHTML = `<div class="result-line" style="color:#facc15;">Karena a = 0, ini adalah persamaan linear: ${b}x + ${c} = 0</div><div class="result-line">x = <b>${formatNum(xLin)}</b></div>`;
      addHistory(`${b}x + ${c} = 0`, `x = ${formatNum(xLin)}`, 'Aljabar - Kuadrat (Linear)');
      return;
    }

    const D = b * b - 4 * a * c;
    const persStr = `${a}x² + (${b})x + (${c}) = 0`;

    if (D > 0) {
      const sqrtD = Math.sqrt(D);
      const x1 = (-b + sqrtD) / (2 * a);
      const x2 = (-b - sqrtD) / (2 * a);
      box.innerHTML = `
        <div class="result-line">${persStr}</div>
        <div class="result-line">Diskriminan: D = <b>${formatNum(D)}</b> (&gt; 0, dua akar real berbeda)</div>
        <div class="result-line">x₁ = <b>${formatNum(x1)}</b></div>
        <div class="result-line">x₂ = <b>${formatNum(x2)}</b></div>
      `;
      addHistory(persStr, `x₁=${formatNum(x1)}, x₂=${formatNum(x2)}`, 'Aljabar - Kuadrat');
      renderSteps('ak-steps', 'ak-steps-toggle', 'Cara Penyelesaian - Rumus Kuadrat (ABC)', [
        { text: 'Identifikasi koefisien: a, b, c.', formula: `a = ${a}, b = ${b}, c = ${c}` },
        { text: 'Hitung nilai diskriminan: D = b² - 4ac.', formula: `D = (${b})² - 4(${a})(${c}) = ${formatNum(b*b)} - (${formatNum(4*a*c)}) = ${formatNum(D)}` },
        { text: 'Gunakan rumus ABC: x = (-b ± √D) / (2a).', formula: `x = (-(${b}) ± √${formatNum(D)}) / (2·${a}) = (${formatNum(-b)} ± ${formatNum(sqrtD)}) / ${formatNum(2*a)}` },
        { text: 'Hitung akar x₁.', formula: `x₁ = (${formatNum(-b)} + ${formatNum(sqrtD)}) / ${formatNum(2*a)} = ${formatNum(x1)}` },
        { text: 'Hitung akar x₂.', formula: `x₂ = (${formatNum(-b)} - ${formatNum(sqrtD)}) / ${formatNum(2*a)} = ${formatNum(x2)}` }
      ]);
    } else if (Math.abs(D) < 1e-12) {
      const xReal = -b / (2 * a);
      box.innerHTML = `
        <div class="result-line">${persStr}</div>
        <div class="result-line">Diskriminan: D = <b>0</b> (akar real kembar)</div>
        <div class="result-line">x₁ = x₂ = <b>${formatNum(xReal)}</b></div>
      `;
      addHistory(persStr, `x₁=x₂=${formatNum(xReal)}`, 'Aljabar - Kuadrat');
      renderSteps('ak-steps', 'ak-steps-toggle', 'Cara Penyelesaian - Akar Real Kembar', [
        { text: 'Hitung diskriminan D = b² - 4ac = 0.', formula: `D = (${b})² - 4(${a})(${c}) = 0` },
        { text: 'Karena D = 0, akar kembar x = -b / (2a).', formula: `x = -(${b}) / (2·${a}) = ${formatNum(xReal)}` }
      ]);
    } else {
      const realPart = -b / (2 * a);
      const imagPart = Math.sqrt(-D) / (2 * a);
      box.innerHTML = `
        <div class="result-line">${persStr}</div>
        <div class="result-line">Diskriminan: D = <b>${formatNum(D)}</b> (&lt; 0, tidak memiliki akar real)</div>
        <div class="result-line" style="color:#c084fc;">Akar Kompleks / Imajiner:</div>
        <div class="result-line">x₁ = <b>${formatNum(realPart)} + ${formatNum(Math.abs(imagPart))}i</b></div>
        <div class="result-line">x₂ = <b>${formatNum(realPart)} - ${formatNum(Math.abs(imagPart))}i</b></div>
      `;
      addHistory(persStr, `x = ${formatNum(realPart)} ± ${formatNum(Math.abs(imagPart))}i`, 'Aljabar - Kuadrat (Kompleks)');
      renderSteps('ak-steps', 'ak-steps-toggle', 'Cara Penyelesaian - Akar Kompleks', [
        { text: 'Hitung diskriminan: D = b² - 4ac < 0.', formula: `D = ${formatNum(D)} < 0` },
        { text: 'Gunakan bilangan imajiner: √D = √(${formatNum(D)}) = i√(${formatNum(-D)}).', formula: `√D = ${formatNum(Math.sqrt(-D))}i` },
        { text: 'Akar-akar kompleks terbentuk: x = (-b ± i√|D|) / (2a).', formula: `x = (${formatNum(-b)} ± ${formatNum(Math.sqrt(-D))}i) / ${formatNum(2*a)}` }
      ]);
    }
  }

  // 3. Perbaikan Pythagoras (validasi ketat sisi positif dan c > a, b)
  function solvePythagoras() {
    const aVal = document.getElementById('py-a').value.trim();
    const bVal = document.getElementById('py-b').value.trim();
    const cVal = document.getElementById('py-c').value.trim();
    const box = document.getElementById('py-result');
    box.classList.add('show');

    const a = parseFloat(aVal);
    const b = parseFloat(bVal);
    const c = parseFloat(cVal);

    const emptyCount = (aVal === '' ? 1 : 0) + (bVal === '' ? 1 : 0) + (cVal === '' ? 1 : 0);
    if (emptyCount !== 1) {
      box.innerHTML = '<div class="result-error">Kosongkan tepat satu kolom yang ingin dicari nilainya.</div>';
      return;
    }

    if (aVal === '') {
      if (isNaN(b) || isNaN(c)) { box.innerHTML = '<div class="result-error">Masukkan angka valid untuk b dan c.</div>'; return; }
      if (b <= 0 || c <= 0) { box.innerHTML = '<div class="result-error">Panjang sisi segitiga harus lebih besar dari 0.</div>'; return; }
      if (c <= b) {
        box.innerHTML = `<div class="result-error">Sisi miring c (${c}) harus lebih panjang dari sisi siku-siku b (${b}).</div>`;
        return;
      }
      const aCalc = Math.sqrt(c * c - b * b);
      box.innerHTML = `<div class="result-line">Sisi siku-siku a = <b>${formatNum(aCalc)}</b></div><div class="result-line" style="color:#94a3b8;">a = √(c² - b²) = √(${c}² - ${b}²)</div>`;
      addHistory(`Pythagoras: b=${b}, c=${c}`, `a = ${formatNum(aCalc)}`, 'Pythagoras');
      renderSteps('py-steps', 'py-steps-toggle', 'Cara Penyelesaian - Sisi a', [
        { text: 'Rumus dasar Pythagoras: a² + b² = c².', formula: `a² = c² - b²` },
        { text: `Substitusikan nilai b dan c.`, formula: `a² = ${c}² - ${b}² = ${formatNum(c*c)} - ${formatNum(b*b)} = ${formatNum(c*c - b*b)}` },
        { text: 'Akarkan kedua ruas.', formula: `a = √(${formatNum(c*c - b*b)}) = ${formatNum(aCalc)}` }
      ]);
    } else if (bVal === '') {
      if (isNaN(a) || isNaN(c)) { box.innerHTML = '<div class="result-error">Masukkan angka valid untuk a dan c.</div>'; return; }
      if (a <= 0 || c <= 0) { box.innerHTML = '<div class="result-error">Panjang sisi segitiga harus lebih besar dari 0.</div>'; return; }
      if (c <= a) {
        box.innerHTML = `<div class="result-error">Sisi miring c (${c}) harus lebih panjang dari sisi siku-siku a (${a}).</div>`;
        return;
      }
      const bCalc = Math.sqrt(c * c - a * a);
      box.innerHTML = `<div class="result-line">Sisi siku-siku b = <b>${formatNum(bCalc)}</b></div><div class="result-line" style="color:#94a3b8;">b = √(c² - a²) = √(${c}² - ${a}²)</div>`;
      addHistory(`Pythagoras: a=${a}, c=${c}`, `b = ${formatNum(bCalc)}`, 'Pythagoras');
      renderSteps('py-steps', 'py-steps-toggle', 'Cara Penyelesaian - Sisi b', [
        { text: 'Rumus dasar Pythagoras: a² + b² = c².', formula: `b² = c² - a²` },
        { text: `Substitusikan nilai a dan c.`, formula: `b² = ${c}² - ${a}² = ${formatNum(c*c)} - ${formatNum(a*a)} = ${formatNum(c*c - a*a)}` },
        { text: 'Akarkan kedua ruas.', formula: `b = √(${formatNum(c*c - a*a)}) = ${formatNum(bCalc)}` }
      ]);
    } else {
      if (isNaN(a) || isNaN(b)) { box.innerHTML = '<div class="result-error">Masukkan angka valid untuk a dan b.</div>'; return; }
      if (a <= 0 || b <= 0) { box.innerHTML = '<div class="result-error">Panjang sisi segitiga harus lebih besar dari 0.</div>'; return; }
      const cCalc = Math.sqrt(a * a + b * b);
      box.innerHTML = `<div class="result-line">Sisi miring c = <b>${formatNum(cCalc)}</b></div><div class="result-line" style="color:#94a3b8;">c = √(a² + b²) = √(${a}² + ${b}²)</div>`;
      addHistory(`Pythagoras: a=${a}, b=${b}`, `c = ${formatNum(cCalc)}`, 'Pythagoras');
      renderSteps('py-steps', 'py-steps-toggle', 'Cara Penyelesaian - Sisi Miring c', [
        { text: 'Rumus dasar Pythagoras: c = √(a² + b²).', formula: `c = √(${a}² + ${b}²)` },
        { text: `Hitung kuadrat sisi siku-siku.`, formula: `c = √(${formatNum(a*a)} + ${formatNum(b*b)}) = √(${formatNum(a*a + b*b)})` },
        { text: 'Hasil penarikan akar.', formula: `c = ${formatNum(cCalc)}` }
      ]);
    }
  }

  // 4. Perbaikan Pertidaksamaan Logaritma (syarat numerus px+q > 0 dan pembalikan tanda jika 0 < a < 1)
  function solveLogPertidaksamaan() {
    const a = parseFloat(document.getElementById('lgi-a').value);
    const p = parseFloat(document.getElementById('lgi-p').value);
    const q = parseFloat(document.getElementById('lgi-q').value);
    const rel = document.getElementById('lgi-rel').value;
    const c = parseFloat(document.getElementById('lgi-c').value);
    const box = document.getElementById('lgi-result');
    box.classList.add('show');

    if ([a, p, q, c].some(isNaN)) {
      box.innerHTML = '<div class="result-error">Isi semua nilai parameter a, p, q, dan c.</div>';
      return;
    }
    if (a <= 0 || Math.abs(a - 1) < 1e-9) {
      box.innerHTML = '<div class="result-error">Basis a harus lebih dari 0 dan tidak sama dengan 1 (a &gt; 0, a ≠ 1).</div>';
      return;
    }
    if (p === 0) {
      box.innerHTML = '<div class="result-error">Koefisien p tidak boleh 0 agar memuat variabel x.</div>';
      return;
    }

    const aPangkatC = Math.pow(a, c);
    let effectiveRel = rel;
    if (a < 1) {
      const flipMap = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
      effectiveRel = flipMap[rel];
    }

    let bnd = (aPangkatC - q) / p;
    let finalInequality = p > 0 ? effectiveRel : { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[effectiveRel];
    const numLimit = -q / p;
    const numInequality = p > 0 ? '>' : '<';

    box.innerHTML = `
      <div class="result-line">Pertidaksamaan: <sup>${a}</sup>log(${p}x + ${q}) ${rel} ${c}</div>
      <div class="result-line">Syarat Numerus: ${p}x + ${q} &gt; 0 ➔ <b>x ${numInequality} ${formatNum(numLimit)}</b></div>
      <div class="result-line">Syarat Basis: ${a > 1 ? `Basis a = ${a} &gt; 1 (Arah relasi tetap: ${effectiveRel})` : `Basis 0 &lt; a = ${a} &lt; 1 (Arah relasi berbalik: ${effectiveRel})`}</div>
      <div class="result-line">Hasil Uji Logaritma: <b>x ${finalInequality} ${formatNum(bnd)}</b></div>
    `;

    addHistory(`log Pertidaksamaan`, `x ${finalInequality} ${formatNum(bnd)} & x ${numInequality} ${formatNum(numLimit)}`, 'Logaritma - Pertidaksamaan');
  }

  // 5. Perbaikan Aturan Sinus (clamping nilai asin ke [-1, 1] agar floating point tidak memicu NaN)
  function solveAturanSinus() {
    const aVal = document.getElementById('ts-a').value.trim();
    const degAVal = document.getElementById('ts-A').value.trim();
    const bVal = document.getElementById('ts-b').value.trim();
    const degBVal = document.getElementById('ts-B').value.trim();
    const box = document.getElementById('ts-result');
    box.classList.add('show');

    const a = parseFloat(aVal);
    const degA = parseFloat(degAVal);
    const b = parseFloat(bVal);
    const degB = parseFloat(degBVal);

    const emptyCount = (aVal === '' ? 1 : 0) + (degAVal === '' ? 1 : 0) + (bVal === '' ? 1 : 0) + (degBVal === '' ? 1 : 0);
    if (emptyCount !== 1) {
      box.innerHTML = '<div class="result-error">Kosongkan tepat satu kolom yang ingin dihitung.</div>';
      return;
    }

    const rad = deg => (deg * Math.PI) / 180;
    const deg = radVal => (radVal * 180) / Math.PI;

    if (aVal === '') {
      if (isNaN(degA) || isNaN(b) || isNaN(degB)) { box.innerHTML = '<div class="result-error">Data tidak valid.</div>'; return; }
      if (degA <= 0 || degA >= 180 || degB <= 0 || degB >= 180) { box.innerHTML = '<div class="result-error">Sudut harus antara 0° dan 180°.</div>'; return; }
      const res = (b * Math.sin(rad(degA))) / Math.sin(rad(degB));
      box.innerHTML = `<div class="result-line">Sisi a = <b>${formatNum(res)}</b></div>`;
      addHistory(`Aturan Sinus: cari a`, `a = ${formatNum(res)}`, 'Trigonometri - Aturan Sinus');
    } else if (bVal === '') {
      if (isNaN(a) || isNaN(degA) || isNaN(degB)) { box.innerHTML = '<div class="result-error">Data tidak valid.</div>'; return; }
      if (degA <= 0 || degA >= 180 || degB <= 0 || degB >= 180) { box.innerHTML = '<div class="result-error">Sudut harus antara 0° dan 180°.</div>'; return; }
      const res = (a * Math.sin(rad(degB))) / Math.sin(rad(degA));
      box.innerHTML = `<div class="result-line">Sisi b = <b>${formatNum(res)}</b></div>`;
      addHistory(`Aturan Sinus: cari b`, `b = ${formatNum(res)}`, 'Trigonometri - Aturan Sinus');
    } else if (degAVal === '') {
      if (isNaN(a) || isNaN(b) || isNaN(degB)) { box.innerHTML = '<div class="result-error">Data tidak valid.</div>'; return; }
      let sinA = (a * Math.sin(rad(degB))) / b;
      if (sinA < -1 || sinA > 1.0000001) {
        box.innerHTML = '<div class="result-error">Tidak ada segitiga yang memenuhi perbandingan sisi ini (sin A > 1).</div>';
        return;
      }
      sinA = Math.max(-1, Math.min(1, sinA));
      const resDeg = deg(Math.asin(sinA));
      box.innerHTML = `<div class="result-line">Sudut A = <b>${formatNum(resDeg)}°</b> (atau ${(180 - resDeg).toFixed(2)}° jika tumpul)</div>`;
      addHistory(`Aturan Sinus: cari Sudut A`, `A = ${formatNum(resDeg)}°`, 'Trigonometri - Aturan Sinus');
    } else {
      if (isNaN(a) || isNaN(degA) || isNaN(b)) { box.innerHTML = '<div class="result-error">Data tidak valid.</div>'; return; }
      let sinB = (b * Math.sin(rad(degA))) / a;
      if (sinB < -1 || sinB > 1.0000001) {
        box.innerHTML = '<div class="result-error">Tidak ada segitiga yang memenuhi perbandingan sisi ini (sin B > 1).</div>';
        return;
      }
      sinB = Math.max(-1, Math.min(1, sinB));
      const resDeg = deg(Math.asin(sinB));
      box.innerHTML = `<div class="result-line">Sudut B = <b>${formatNum(resDeg)}°</b> (atau ${(180 - resDeg).toFixed(2)}° jika tumpul)</div>`;
      addHistory(`Aturan Sinus: cari Sudut B`, `B = ${formatNum(resDeg)}°`, 'Trigonometri - Aturan Sinus');
    }
  }


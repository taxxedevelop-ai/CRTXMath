/* CRTXMath — Turunan, integral, limit, ekonomi, geografi */
  /* ===================== MODE: KALKULUS ===================== */
  const supMap = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','.':'·' };
  function toSup(n) {
    return String(n).split('').map(ch => supMap[ch] !== undefined ? supMap[ch] : ch).join('');
  }

  // Parse string polinomial seperti "3x^2+2x-5" menjadi [{coef, power}, ...]
  function parsePolynomial(input) {
    let s = input.replace(/\s+/g, '').toLowerCase();
    if (s === '') throw new Error('empty');
    s = s.replace(/-/g, '+-');
    if (s[0] === '+') s = s.slice(1);
    const rawTerms = s.split('+').filter(t => t !== '');
    if (rawTerms.length === 0) throw new Error('empty');
    const terms = [];
    for (const rt of rawTerms) {
      let sign = 1, body = rt;
      if (body[0] === '-') { sign = -1; body = body.slice(1); }
      if (body === '') throw new Error('invalid term');
      if (body.includes('x')) {
        const idx = body.indexOf('x');
        const coefPart = body.slice(0, idx);
        const restPart = body.slice(idx + 1);
        let coef = coefPart === '' ? 1 : parseFloat(coefPart);
        if (isNaN(coef)) throw new Error('invalid coefficient');
        let power = 1;
        if (restPart.startsWith('^')) {
          power = parseFloat(restPart.slice(1));
          if (isNaN(power)) throw new Error('invalid exponent');
        } else if (restPart !== '') {
          throw new Error('invalid term');
        }
        terms.push({ coef: sign * coef, power });
      } else {
        const coef = parseFloat(body);
        if (isNaN(coef)) throw new Error('invalid constant');
        terms.push({ coef: sign * coef, power: 0 });
      }
    }
    const map = new Map();
    for (const t of terms) map.set(t.power, (map.get(t.power) || 0) + t.coef);
    return Array.from(map.entries()).map(([power, coef]) => ({ coef, power })).sort((a, b) => b.power - a.power);
  }

  function formatPoly(terms) {
    const sorted = terms.filter(t => t.coef !== 0).sort((a, b) => b.power - a.power);
    if (sorted.length === 0) return '0';
    let out = '';
    sorted.forEach((t, i) => {
      const absCoef = Math.abs(t.coef);
      const coefStr = (absCoef === 1 && t.power !== 0) ? '' : formatNum(absCoef);
      const varStr = t.power === 0 ? '' : (t.power === 1 ? 'x' : 'x' + toSup(t.power));
      const piece = `${coefStr}${varStr}`;
      if (i === 0) {
        out += (t.coef < 0 ? '−' : '') + piece;
      } else {
        out += ` ${t.coef < 0 ? '−' : '+'} ${piece}`;
      }
    });
    return out;
  }

  function evaluatePoly(terms, x) {
    return terms.reduce((sum, t) => sum + t.coef * Math.pow(x, t.power), 0);
  }

  function termLabel(t) {
    const varStr = t.power === 0 ? '' : (t.power === 1 ? 'x' : 'x' + toSup(t.power));
    return `${formatNum(t.coef)}${varStr}`;
  }

  /* ---- Turunan ---- */
  function solveTurunan() {
    const fxRaw = document.getElementById('tu-fx').value.trim();
    const box = document.getElementById('tu-result');
    box.classList.add('show');
    let terms;
    try { terms = parsePolynomial(fxRaw); }
    catch (e) { box.innerHTML = '<div class="result-error">Format f(x) tidak dikenali. Gunakan format seperti: 3x^2+2x-5</div>'; return; }

    const derivTerms = terms.map(t => ({ coef: t.coef * t.power, power: t.power - 1 }));
    const fxStr = formatPoly(terms);
    const fPrimeStr = formatPoly(derivTerms);

    let html = `<div class="result-line">f(x) = ${fxStr}</div><div class="result-line">f'(x) = <b>${fPrimeStr}</b></div>`;
    let resultTxt = `f'(x) = ${fPrimeStr}`;

    const steps = [
      { text: 'Tulis fungsi awal.', formula: `f(x) = ${fxStr}` },
      { text: 'Gunakan aturan pangkat pada tiap suku.', formula: 'd/dx[c·xⁿ] = c·n·x^(n−1)' }
    ];
    terms.forEach(t => {
      if (t.power === 0) {
        steps.push({ text: `Turunkan suku konstan ${formatNum(t.coef)} → hasilnya 0 (konstanta hilang saat diturunkan).` });
      } else {
        const dCoef = t.coef * t.power, dPower = t.power - 1;
        steps.push({ text: `Turunkan suku ${termLabel(t)}.`, formula: `${formatNum(t.coef)} × ${t.power} × x^${t.power - 1 < 0 ? '(' + (t.power - 1) + ')' : t.power - 1} = ${termLabel({ coef: dCoef, power: dPower })}` });
      }
    });
    steps.push({ text: 'Gabungkan semua hasil turunan suku.', formula: `f'(x) = ${fPrimeStr}` });

    const x0Raw = document.getElementById('tu-x0').value.trim();
    if (x0Raw !== '') {
      const x0 = parseFloat(x0Raw);
      if (!isNaN(x0)) {
        const val = evaluatePoly(derivTerms, x0);
        html += `<div class="result-line">f'(${formatNum(x0)}) = <b>${formatNum(val)}</b></div>`;
        resultTxt += `, f'(${formatNum(x0)})=${formatNum(val)}`;
        steps.push({ text: `Substitusikan x = ${formatNum(x0)} ke f'(x) untuk mencari gradien di titik itu.`, formula: `f'(${formatNum(x0)}) = ${formatNum(val)}` });
      }
    }

    box.innerHTML = html;
    addHistory(`f(x)=${fxStr}`, resultTxt, 'Kalkulus · Turunan');
    renderSteps('tu-steps', 'tu-steps-toggle', 'Cara Penyelesaian — Turunan', steps);
  }

  /* ---- Integral Tak Tentu ---- */
  function solveIntegralTakTentu() {
    const fxRaw = document.getElementById('itt-fx').value.trim();
    const box = document.getElementById('itt-result');
    box.classList.add('show');
    let terms;
    try { terms = parsePolynomial(fxRaw); }
    catch (e) { box.innerHTML = '<div class="result-error">Format f(x) tidak dikenali. Gunakan format seperti: 3x^2+2x-5</div>'; return; }

    const polyTerms = [];
    let logCoef = 0;
    const steps = [
      { text: 'Tulis fungsi awal.', formula: `f(x) = ${formatPoly(terms)}` },
      { text: 'Gunakan aturan pangkat pada integral tiap suku.', formula: '∫ c·xⁿ dx = c/(n+1) · x^(n+1)  (n ≠ −1)' }
    ];
    terms.forEach(t => {
      if (t.power === -1) {
        logCoef += t.coef;
        steps.push({ text: `Integralkan suku ${termLabel(t)} (kasus khusus, pangkat = −1).`, formula: `∫ ${formatNum(t.coef)}x⁻¹ dx = ${formatNum(t.coef)}·ln|x|` });
      } else {
        const newCoef = t.coef / (t.power + 1), newPower = t.power + 1;
        polyTerms.push({ coef: newCoef, power: newPower });
        steps.push({ text: `Integralkan suku ${termLabel(t)}.`, formula: `${formatNum(t.coef)}/(${t.power}+1) · x^(${t.power}+1) = ${termLabel({ coef: newCoef, power: newPower })}` });
      }
    });

    let resultStr = formatPoly(polyTerms);
    if (logCoef !== 0) {
      const sep = resultStr === '0' ? '' : (logCoef < 0 ? ' − ' : ' + ');
      resultStr = (resultStr === '0' ? '' : resultStr) + sep + `${formatNum(Math.abs(logCoef))}·ln|x|`;
    }
    resultStr += ' + C';

    steps.push({ text: 'Gabungkan semua hasil, tambahkan konstanta integrasi C.', formula: `∫f(x)dx = ${resultStr}` });

    box.innerHTML = `<div class="result-line">∫f(x)dx = <b>${resultStr}</b></div>`;
    addHistory(`∫(${formatPoly(terms)})dx`, resultStr, 'Kalkulus · Integral Tak Tentu');
    renderSteps('itt-steps', 'itt-steps-toggle', 'Cara Penyelesaian — Integral Tak Tentu', steps);
  }

  /* ---- Integral Tentu ---- */
  function solveIntegralTentu() {
    const fxRaw = document.getElementById('it-fx').value.trim();
    const a = parseFloat(document.getElementById('it-a').value);
    const b = parseFloat(document.getElementById('it-b').value);
    const box = document.getElementById('it-result');
    box.classList.add('show');
    let terms;
    try { terms = parsePolynomial(fxRaw); }
    catch (e) { box.innerHTML = '<div class="result-error">Format f(x) tidak dikenali. Gunakan format seperti: 3x^2+2x-5</div>'; return; }
    if (isNaN(a) || isNaN(b)) { box.innerHTML = '<div class="result-error">Isi batas bawah dan batas atas dengan benar.</div>'; return; }
    if (terms.some(t => t.power === -1)) { box.innerHTML = '<div class="result-error">Mode ini belum mendukung suku dengan pangkat −1 (1/x).</div>'; return; }

    const polyTerms = terms.map(t => ({ coef: t.coef / (t.power + 1), power: t.power + 1 }));
    const Fb = evaluatePoly(polyTerms, b);
    const Fa = evaluatePoly(polyTerms, a);
    const result = Fb - Fa;

    const steps = [
      { text: 'Tulis fungsi dan batas integral.', formula: `∫ dari ${formatNum(a)} sampai ${formatNum(b)} dari (${formatPoly(terms)}) dx` },
      { text: 'Cari antiturunan F(x) menggunakan aturan pangkat (tanpa +C untuk integral tentu).', formula: `F(x) = ${formatPoly(polyTerms)}` },
      { text: `Hitung F(${formatNum(b)}) — substitusi batas atas.`, formula: `F(${formatNum(b)}) = ${formatNum(Fb)}` },
      { text: `Hitung F(${formatNum(a)}) — substitusi batas bawah.`, formula: `F(${formatNum(a)}) = ${formatNum(Fa)}` },
      { text: 'Hasil = F(batas atas) − F(batas bawah).', formula: `${formatNum(Fb)} − ${formatNum(Fa)} = ${formatNum(result)}` }
    ];

    box.innerHTML = `<div class="result-line">F(x) = ${formatPoly(polyTerms)}</div><div class="result-line">Hasil = <b>${formatNum(result)}</b></div>`;
    addHistory(`∫[${formatNum(a)},${formatNum(b)}] (${formatPoly(terms)}) dx`, formatNum(result), 'Kalkulus · Integral Tentu');
    renderSteps('it-steps', 'it-steps-toggle', 'Cara Penyelesaian — Integral Tentu', steps);
  }

  /* ---- Limit ---- */
  function switchLimitSub(sub) {
    const container = document.getElementById('kalkulus-limit');
    const topSubtabs = container.querySelector(':scope > .subtabs');
    topSubtabs.querySelectorAll('.subtab').forEach(el => {
      el.classList.toggle('active', el.dataset.lsub === sub);
    });
    document.getElementById('limit-berhingga').classList.toggle('hidden', sub !== 'berhingga');
    document.getElementById('limit-takhingga').classList.toggle('hidden', sub !== 'takhingga');
    animatePanel('limit-' + sub);
  }

  function solveLimitBerhingga() {
    const fxRaw = document.getElementById('lb-fx').value.trim();
    const a = parseFloat(document.getElementById('lb-a').value);
    const box = document.getElementById('lb-result');
    box.classList.add('show');
    let terms;
    try { terms = parsePolynomial(fxRaw); }
    catch (e) { box.innerHTML = '<div class="result-error">Format f(x) tidak dikenali. Gunakan format seperti: x^2-3x+2</div>'; return; }
    if (isNaN(a)) { box.innerHTML = '<div class="result-error">Isi titik yang dituju (a).</div>'; return; }

    const result = evaluatePoly(terms, a);
    const steps = [
      { text: 'Fungsi polinomial kontinu di semua titik, sehingga limit bisa dihitung dengan substitusi langsung.', formula: `lim (x→${formatNum(a)}) f(x) = f(${formatNum(a)})` },
      { text: `Substitusikan tiap suku dengan x = ${formatNum(a)}.` }
    ];
    terms.forEach(t => {
      const termVal = t.coef * Math.pow(a, t.power);
      const subFormula = t.power === 0
        ? `${formatNum(t.coef)} × ${formatNum(a)}⁰ = ${formatNum(t.coef)} × 1 = ${formatNum(termVal)}  (karena pangkat 0, berapapun nilai x hasilnya selalu 1)`
        : `${formatNum(t.coef)} × ${formatNum(a)}${toSup(t.power)} = ${formatNum(termVal)}`;
      steps.push({ text: `Suku ${termLabel(t)}:`, formula: subFormula });
    });
    steps.push({ text: 'Jumlahkan semua hasil substitusi.', formula: `f(${formatNum(a)}) = ${formatNum(result)}` });

    box.innerHTML = `<div class="result-line">lim (x→${formatNum(a)}) [${formatPoly(terms)}] = <b>${formatNum(result)}</b></div>`;
    addHistory(`lim(x→${formatNum(a)}) ${formatPoly(terms)}`, formatNum(result), 'Kalkulus · Limit');
    renderSteps('lb-steps', 'lb-steps-toggle', 'Cara Penyelesaian — Limit Menuju Titik Tertentu', steps);
  }

  function solveLimitTakHingga() {
    const fxRaw = document.getElementById('lt-fx').value.trim();
    const dir = parseInt(document.getElementById('lt-dir').value, 10);
    const box = document.getElementById('lt-result');
    box.classList.add('show');
    let terms;
    try { terms = parsePolynomial(fxRaw); }
    catch (e) { box.innerHTML = '<div class="result-error">Format f(x) tidak dikenali. Gunakan format seperti: -2x^3+5x</div>'; return; }

    const sorted = terms.filter(t => t.coef !== 0).sort((a, b) => b.power - a.power);
    const dirSymbol = dir === 1 ? '+∞' : '−∞';
    let resultStr, steps;

    if (sorted.length === 0) {
      resultStr = '0';
      steps = [{ text: 'f(x) = 0 untuk semua x, sehingga limitnya juga 0.' }];
    } else {
      const leading = sorted[0];
      if (leading.power === 0) {
        resultStr = formatNum(leading.coef);
        steps = [
          { text: 'Fungsi berderajat 0 (konstan), limitnya sama dengan nilai konstanta itu sendiri.', formula: `f(x) = ${formatNum(leading.coef)}` },
          { text: 'Hasil akhir.', formula: `lim (x→${dirSymbol}) f(x) = ${formatNum(leading.coef)}` }
        ];
      } else {
        let sign = Math.sign(leading.coef);
        if (dir === -1 && leading.power % 2 === 1) sign *= -1;
        resultStr = sign > 0 ? '+∞' : '−∞';
        steps = [
          { text: 'Untuk x menuju tak hingga, perilaku fungsi ditentukan oleh suku berderajat tertinggi (suku dominan).', formula: `Suku dominan: ${termLabel(leading)}` },
          { text: `Tentukan tanda koefisien suku dominan.`, formula: `${formatNum(leading.coef)} bertanda ${leading.coef > 0 ? 'positif' : 'negatif'}` },
          { text: dir === -1
              ? `Karena x → −∞ dan pangkat suku dominan (${leading.power}) ${leading.power % 2 === 0 ? 'genap, tanda hasil tetap sama' : 'ganjil, tanda hasil dibalik'}.`
              : `Karena x → +∞, tanda hasil mengikuti tanda koefisien suku dominan.` },
          { text: 'Hasil akhir.', formula: `lim (x→${dirSymbol}) f(x) = ${resultStr}` }
        ];
      }
    }

    box.innerHTML = `<div class="result-line">lim (x→${dirSymbol}) [${formatPoly(terms)}] = <b>${resultStr}</b></div><div class="result-line" style="color:#64748b;font-size:12px;margin-top:4px">*Berlaku untuk fungsi polinomial</div>`;
    addHistory(`lim(x→${dirSymbol}) ${formatPoly(terms)}`, resultStr, 'Kalkulus · Limit');
    renderSteps('lt-steps', 'lt-steps-toggle', 'Cara Penyelesaian — Limit Menuju Tak Hingga', steps);
  }


  /* ===================== MODE: IPS (EKONOMI) ===================== */
  function solvePendapatanNasional() {
    const c = parseFloat(document.getElementById('ipn-c').value);
    const i = parseFloat(document.getElementById('ipn-i').value);
    const g = parseFloat(document.getElementById('ipn-g').value);
    const x = parseFloat(document.getElementById('ipn-x').value);
    const m = parseFloat(document.getElementById('ipn-m').value);
    const popRaw = document.getElementById('ipn-pop').value.trim();
    const box = document.getElementById('ipn-result');
    box.classList.add('show');
    if ([c, i, g, x, m].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi kolom C, I, G, X, dan M dengan angka yang valid.</div>';
      return;
    }
    const netEkspor = x - m;
    const y = c + i + g + netEkspor;
    let html = `<div class="result-line">Y = <b>${formatNum(y)}</b></div>`;
    let resultTxt = `Y=${formatNum(y)}`;
    const steps = [
      { text: 'Rumus pendapatan nasional metode pengeluaran.', formula: 'Y = C + I + G + (X − M)' },
      { text: 'Hitung ekspor neto (X − M) terlebih dahulu.', formula: `${formatNum(x)} − ${formatNum(m)} = ${formatNum(netEkspor)}` },
      { text: 'Jumlahkan semua komponen: C, I, G, dan ekspor neto.', formula: `${formatNum(c)} + ${formatNum(i)} + ${formatNum(g)} + (${formatNum(netEkspor)}) = ${formatNum(y)}` }
    ];
    if (popRaw !== '') {
      const pop = parseFloat(popRaw);
      if (!isNaN(pop) && pop > 0) {
        const perCapita = y / pop;
        html += `<div class="result-line">Pendapatan per Kapita = <b>${formatNum(perCapita)}</b></div>`;
        resultTxt += `, per kapita=${formatNum(perCapita)}`;
        steps.push({ text: 'Pendapatan per kapita = Pendapatan Nasional ÷ Jumlah Penduduk.', formula: `${formatNum(y)} ÷ ${formatNum(pop)} = ${formatNum(perCapita)}` });
      }
    }
    box.innerHTML = html;
    addHistory(`C=${formatNum(c)}, I=${formatNum(i)}, G=${formatNum(g)}, X=${formatNum(x)}, M=${formatNum(m)}`, resultTxt, 'IPS · Pendapatan Nasional');
    renderSteps('ipn-steps', 'ipn-steps-toggle', 'Cara Penyelesaian — Pendapatan Nasional', steps);
  }

  function solveInflasi() {
    const lama = parseFloat(document.getElementById('ipi-lama').value);
    const baru = parseFloat(document.getElementById('ipi-baru').value);
    const box = document.getElementById('ipi-result');
    box.classList.add('show');
    if (isNaN(lama) || isNaN(baru)) {
      box.innerHTML = '<div class="result-error">Isi IHK periode sebelumnya dan sekarang dengan angka yang valid.</div>';
      return;
    }
    if (lama === 0) {
      box.innerHTML = '<div class="result-error">IHK periode sebelumnya tidak boleh 0.</div>';
      return;
    }
    const selisih = baru - lama;
    const laju = (selisih / lama) * 100;
    let kategori;
    const absLaju = Math.abs(laju);
    if (absLaju < 10) kategori = 'Inflasi Ringan (< 10%)';
    else if (absLaju < 30) kategori = 'Inflasi Sedang (10% − 30%)';
    else if (absLaju < 100) kategori = 'Inflasi Berat (30% − 100%)';
    else kategori = 'Hiperinflasi (> 100%)';
    if (laju < 0) kategori = 'Deflasi (harga turun)';

    box.innerHTML = `<div class="result-line">Laju Inflasi = <b>${formatNum(laju)}%</b></div><div class="result-line" style="color:#64748b">${kategori}</div>`;
    addHistory(`IHK ${formatNum(lama)} → ${formatNum(baru)}`, `${formatNum(laju)}%`, 'IPS · Inflasi');
    renderSteps('ipi-steps', 'ipi-steps-toggle', 'Cara Penyelesaian — Laju Inflasi', [
      { text: 'Rumus laju inflasi.', formula: 'Laju Inflasi = (IHKₙ − IHKₙ₋₁) ÷ IHKₙ₋₁ × 100%' },
      { text: 'Hitung selisih IHK sekarang dengan IHK sebelumnya.', formula: `${formatNum(baru)} − ${formatNum(lama)} = ${formatNum(selisih)}` },
      { text: 'Bagi selisih dengan IHK sebelumnya, lalu kalikan 100%.', formula: `(${formatNum(selisih)} ÷ ${formatNum(lama)}) × 100% = ${formatNum(laju)}%` },
      { text: 'Klasifikasikan berdasarkan besar laju inflasi.', formula: kategori }
    ]);
  }

  function solveElastisitas() {
    const jenis = document.getElementById('ipe-jenis').value;
    const p1 = parseFloat(document.getElementById('ipe-p1').value);
    const p2 = parseFloat(document.getElementById('ipe-p2').value);
    const q1 = parseFloat(document.getElementById('ipe-q1').value);
    const q2 = parseFloat(document.getElementById('ipe-q2').value);
    const box = document.getElementById('ipe-result');
    box.classList.add('show');
    if ([p1, p2, q1, q2].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom harga dan jumlah dengan angka yang valid.</div>';
      return;
    }
    if (p1 === 0 || q1 === 0) {
      box.innerHTML = '<div class="result-error">Harga Awal dan Jumlah Awal tidak boleh 0.</div>';
      return;
    }
    const persenQ = ((q2 - q1) / q1) * 100;
    const persenP = ((p2 - p1) / p1) * 100;
    if (persenP === 0) {
      box.innerHTML = '<div class="result-error">Harga tidak berubah, elastisitas tidak dapat dihitung (pembagi 0).</div>';
      return;
    }
    const e = persenQ / persenP;
    const absE = Math.abs(e);
    let kategori;
    if (absE > 1) kategori = 'Elastis (E > 1)';
    else if (absE < 1) kategori = 'Inelastis (E < 1)';
    else kategori = 'Unitary/Elastis Uniter (E = 1)';
    const label = jenis === 'permintaan' ? 'Elastisitas Permintaan' : 'Elastisitas Penawaran';

    box.innerHTML = `<div class="result-line">${label} = <b>${formatNum(e)}</b></div><div class="result-line" style="color:#64748b">${kategori}</div>`;
    addHistory(`${label}: P₁=${formatNum(p1)},P₂=${formatNum(p2)},Q₁=${formatNum(q1)},Q₂=${formatNum(q2)}`, `E=${formatNum(e)}`, 'IPS · Elastisitas');
    renderSteps('ipe-steps', 'ipe-steps-toggle', `Cara Penyelesaian — ${label}`, [
      { text: 'Rumus elastisitas.', formula: 'E = (%ΔQ) ÷ (%ΔP)' },
      { text: 'Hitung persentase perubahan jumlah (Q).', formula: `((${formatNum(q2)} − ${formatNum(q1)}) ÷ ${formatNum(q1)}) × 100% = ${formatNum(persenQ)}%` },
      { text: 'Hitung persentase perubahan harga (P).', formula: `((${formatNum(p2)} − ${formatNum(p1)}) ÷ ${formatNum(p1)}) × 100% = ${formatNum(persenP)}%` },
      { text: 'Bagi %ΔQ dengan %ΔP untuk mendapat nilai elastisitas.', formula: `${formatNum(persenQ)}% ÷ ${formatNum(persenP)}% = ${formatNum(e)}` },
      { text: 'Klasifikasikan berdasarkan nilai mutlak E.', formula: kategori }
    ]);
  }

  function checkPersenSHU() {
    const persenModal = parseFloat(document.getElementById('ipk-persenmodal').value);
    const persenUsaha = parseFloat(document.getElementById('ipk-persenusaha').value);
    const warnBox = document.getElementById('ipk-persen-warning');
    if (isNaN(persenModal) || isNaN(persenUsaha)) {
      warnBox.innerHTML = '';
      return false;
    }
    const totalPersen = persenModal + persenUsaha;
    if (totalPersen > 100) {
      warnBox.innerHTML = `<div class="result-warning">⚠️ Total % Jasa Modal + % Jasa Usaha = ${formatNum(totalPersen)}%, melebihi 100%. Biasanya sisa SHU dialokasikan untuk dana lain (cadangan, pengurus, dll), jadi keduanya tidak boleh melebihi 100%.</div>`;
      return true;
    }
    warnBox.innerHTML = '';
    return false;
  }

  function solveKoperasiSHU() {
    const total = parseFloat(document.getElementById('ipk-total').value);
    const persenModal = parseFloat(document.getElementById('ipk-persenmodal').value);
    const persenUsaha = parseFloat(document.getElementById('ipk-persenusaha').value);
    const simpanan = parseFloat(document.getElementById('ipk-simpanan').value);
    const totalSimpanan = parseFloat(document.getElementById('ipk-totalsimpanan').value);
    const usaha = parseFloat(document.getElementById('ipk-usaha').value);
    const totalUsaha = parseFloat(document.getElementById('ipk-totalusaha').value);
    const box = document.getElementById('ipk-result');
    box.classList.add('show');
    if ([total, persenModal, persenUsaha, simpanan, totalSimpanan, usaha, totalUsaha].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom dengan angka yang valid.</div>';
      return;
    }
    if (totalSimpanan === 0 || totalUsaha === 0) {
      box.innerHTML = '<div class="result-error">Total Simpanan dan Total Jasa Usaha Seluruh Anggota tidak boleh 0.</div>';
      return;
    }
    const totalPersenIsOver = checkPersenSHU();
    const danaModal = (persenModal / 100) * total;
    const danaUsaha = (persenUsaha / 100) * total;
    const shuModal = danaModal * (simpanan / totalSimpanan);
    const shuUsaha = danaUsaha * (usaha / totalUsaha);
    const shuAnggota = shuModal + shuUsaha;

    box.innerHTML = `
      ${totalPersenIsOver ? `<div class="result-warning">⚠️ Total % Jasa Modal + % Jasa Usaha = ${formatNum(persenModal + persenUsaha)}%, melebihi 100%. Perhitungan tetap dijalankan, tapi cek kembali persentasenya.</div>` : ''}
      <div class="result-line">SHU dari Jasa Modal = ${formatNum(shuModal)}</div>
      <div class="result-line">SHU dari Jasa Usaha = ${formatNum(shuUsaha)}</div>
      <div class="result-line">Total SHU Anggota = <b>${formatNum(shuAnggota)}</b></div>
    `;
    addHistory(`SHU Anggota (simpanan=${formatNum(simpanan)}, usaha=${formatNum(usaha)})`, formatNum(shuAnggota), 'IPS · Koperasi (SHU)');
    renderSteps('ipk-steps', 'ipk-steps-toggle', 'Cara Penyelesaian — Pembagian SHU Koperasi', [
      { text: 'Hitung dana yang dialokasikan untuk jasa modal dari total SHU.', formula: `Dana Modal = ${formatNum(persenModal)}% × ${formatNum(total)} = ${formatNum(danaModal)}` },
      { text: 'Hitung dana yang dialokasikan untuk jasa usaha dari total SHU.', formula: `Dana Usaha = ${formatNum(persenUsaha)}% × ${formatNum(total)} = ${formatNum(danaUsaha)}` },
      { text: 'Bagian jasa modal anggota = Dana Modal × (Simpanan Anggota ÷ Total Simpanan).', formula: `${formatNum(danaModal)} × (${formatNum(simpanan)} ÷ ${formatNum(totalSimpanan)}) = ${formatNum(shuModal)}` },
      { text: 'Bagian jasa usaha anggota = Dana Usaha × (Jasa Usaha Anggota ÷ Total Jasa Usaha).', formula: `${formatNum(danaUsaha)} × (${formatNum(usaha)} ÷ ${formatNum(totalUsaha)}) = ${formatNum(shuUsaha)}` },
      { text: 'Jumlahkan kedua bagian untuk mendapat total SHU anggota.', formula: `${formatNum(shuModal)} + ${formatNum(shuUsaha)} = ${formatNum(shuAnggota)}` }
    ]);
  }

  /* ===================== MODE: GEOGRAFI ===================== */
  function solveSkalaPeta() {
    const jpRaw = document.getElementById('geosk-jp').value.trim();
    const jsRaw = document.getElementById('geosk-js').value.trim();
    const skalaRaw = document.getElementById('geosk-skala').value.trim();
    const box = document.getElementById('geosk-result');
    box.classList.add('show');

    const jp = jpRaw === '' ? null : parseFloat(jpRaw);
    const jsKm = jsRaw === '' ? null : parseFloat(jsRaw);
    const skala = skalaRaw === '' ? null : parseFloat(skalaRaw);
    const emptyCount = [jp, jsKm, skala].filter(v => v === null).length;

    if (emptyCount !== 1 || [jp, jsKm, skala].some(v => v !== null && isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi tepat dua dari tiga kolom (Jarak Peta, Jarak Sebenarnya, Skala) dengan angka yang valid, kosongkan satu yang ingin dicari.</div>';
      return;
    }

    let html = '';
    const steps = [{ text: 'Rumus skala peta.', formula: 'Skala = Jarak Peta ÷ Jarak Sebenarnya (dalam satuan yang sama)' }];

    if (skala === null) {
      const jsCm = jsKm * 100000;
      const n = jsCm / jp;
      html = `<div class="result-line">Skala = 1 : <b>${formatNum(n)}</b></div>`;
      addHistory(`JP=${formatNum(jp)}cm, JS=${formatNum(jsKm)}km`, `1:${formatNum(n)}`, 'Geografi · Skala Peta');
      steps.push({ text: 'Ubah jarak sebenarnya ke cm (1 km = 100.000 cm).', formula: `${formatNum(jsKm)} km = ${formatNum(jsCm)} cm` });
      steps.push({ text: 'Bagi jarak sebenarnya (cm) dengan jarak peta (cm).', formula: `${formatNum(jsCm)} ÷ ${formatNum(jp)} = ${formatNum(n)}` });
    } else if (jp === null) {
      const jsCm = jsKm * 100000;
      const jpCalc = jsCm / skala;
      html = `<div class="result-line">Jarak pada Peta = <b>${formatNum(jpCalc)} cm</b></div>`;
      addHistory(`JS=${formatNum(jsKm)}km, Skala=1:${formatNum(skala)}`, `${formatNum(jpCalc)} cm`, 'Geografi · Skala Peta');
      steps.push({ text: 'Ubah jarak sebenarnya ke cm (1 km = 100.000 cm).', formula: `${formatNum(jsKm)} km = ${formatNum(jsCm)} cm` });
      steps.push({ text: 'Jarak Peta = Jarak Sebenarnya (cm) ÷ n.', formula: `${formatNum(jsCm)} ÷ ${formatNum(skala)} = ${formatNum(jpCalc)} cm` });
    } else {
      const jsCmCalc = jp * skala;
      const jsKmCalc = jsCmCalc / 100000;
      html = `<div class="result-line">Jarak Sebenarnya = <b>${formatNum(jsKmCalc)} km</b></div>`;
      addHistory(`JP=${formatNum(jp)}cm, Skala=1:${formatNum(skala)}`, `${formatNum(jsKmCalc)} km`, 'Geografi · Skala Peta');
      steps.push({ text: 'Jarak Sebenarnya (cm) = Jarak Peta × n.', formula: `${formatNum(jp)} × ${formatNum(skala)} = ${formatNum(jsCmCalc)} cm` });
      steps.push({ text: 'Ubah ke km (1 km = 100.000 cm).', formula: `${formatNum(jsCmCalc)} cm = ${formatNum(jsKmCalc)} km` });
    }
    box.innerHTML = html;
    renderSteps('geosk-steps', 'geosk-steps-toggle', 'Cara Penyelesaian — Skala Peta', steps);
  }

  function solveKepadatanPenduduk() {
    const penduduk = parseFloat(document.getElementById('geokp-penduduk').value);
    const luas = parseFloat(document.getElementById('geokp-luas').value);
    const box = document.getElementById('geokp-result');
    box.classList.add('show');
    if (isNaN(penduduk) || isNaN(luas)) {
      box.innerHTML = '<div class="result-error">Isi Jumlah Penduduk dan Luas Wilayah dengan angka yang valid.</div>';
      return;
    }
    if (luas <= 0) {
      box.innerHTML = '<div class="result-error">Luas Wilayah harus lebih besar dari 0.</div>';
      return;
    }
    const kepadatan = penduduk / luas;
    box.innerHTML = `<div class="result-line">Kepadatan Penduduk = <b>${formatNum(kepadatan)} jiwa/km²</b></div>`;
    addHistory(`Penduduk=${formatNum(penduduk)}, Luas=${formatNum(luas)}km²`, `${formatNum(kepadatan)} jiwa/km²`, 'Geografi · Kepadatan Penduduk');
    renderSteps('geokp-steps', 'geokp-steps-toggle', 'Cara Penyelesaian — Kepadatan Penduduk', [
      { text: 'Rumus kepadatan penduduk.', formula: 'Kepadatan = Jumlah Penduduk ÷ Luas Wilayah' },
      { text: 'Masukkan nilai dan hitung.', formula: `${formatNum(penduduk)} ÷ ${formatNum(luas)} = ${formatNum(kepadatan)} jiwa/km²` }
    ]);
  }

  function solvePertumbuhanPenduduk() {
    const penduduk = parseFloat(document.getElementById('geopp-penduduk').value);
    const lahir = parseFloat(document.getElementById('geopp-lahir').value);
    const mati = parseFloat(document.getElementById('geopp-mati').value);
    const datang = parseFloat(document.getElementById('geopp-datang').value);
    const pindah = parseFloat(document.getElementById('geopp-pindah').value);
    const box = document.getElementById('geopp-result');
    box.classList.add('show');
    if ([penduduk, lahir, mati, datang, pindah].some(v => isNaN(v))) {
      box.innerHTML = '<div class="result-error">Isi semua kolom dengan angka yang valid.</div>';
      return;
    }
    if (penduduk <= 0) {
      box.innerHTML = '<div class="result-error">Jumlah Penduduk harus lebih besar dari 0.</div>';
      return;
    }
    const alami = lahir - mati;
    const migrasi = datang - pindah;
    const totalPertumbuhan = alami + migrasi;
    const angkaPertumbuhan = (totalPertumbuhan / penduduk) * 1000;

    box.innerHTML = `
      <div class="result-line">Pertumbuhan Alami = ${formatNum(alami)}</div>
      <div class="result-line">Pertumbuhan Migrasi = ${formatNum(migrasi)}</div>
      <div class="result-line">Total Pertumbuhan Penduduk = <b>${formatNum(totalPertumbuhan)}</b></div>
      <div class="result-line">Angka Pertumbuhan = <b>${formatNum(angkaPertumbuhan)} per mil (‰)</b></div>
    `;
    addHistory(`Penduduk=${formatNum(penduduk)}`, `${formatNum(totalPertumbuhan)} (${formatNum(angkaPertumbuhan)}‰)`, 'Geografi · Pertumbuhan Penduduk');
    renderSteps('geopp-steps', 'geopp-steps-toggle', 'Cara Penyelesaian — Pertumbuhan Penduduk', [
      { text: 'Hitung pertumbuhan alami (Kelahiran − Kematian).', formula: `${formatNum(lahir)} − ${formatNum(mati)} = ${formatNum(alami)}` },
      { text: 'Hitung pertumbuhan migrasi (Datang − Pindah).', formula: `${formatNum(datang)} − ${formatNum(pindah)} = ${formatNum(migrasi)}` },
      { text: 'Jumlahkan pertumbuhan alami dan migrasi.', formula: `${formatNum(alami)} + ${formatNum(migrasi)} = ${formatNum(totalPertumbuhan)}` },
      { text: 'Angka Pertumbuhan = (Total Pertumbuhan ÷ Jumlah Penduduk) × 1000.', formula: `(${formatNum(totalPertumbuhan)} ÷ ${formatNum(penduduk)}) × 1000 = ${formatNum(angkaPertumbuhan)}‰` }
    ]);
  }

  function solveSelisihWaktu() {
    const bujurA = parseFloat(document.getElementById('geowk-bujurA').value);
    const bujurB = parseFloat(document.getElementById('geowk-bujurB').value);
    const jamARaw = document.getElementById('geowk-jamA').value.trim();
    const box = document.getElementById('geowk-result');
    box.classList.add('show');
    if (isNaN(bujurA) || isNaN(bujurB)) {
      box.innerHTML = '<div class="result-error">Isi Bujur Tempat A dan Bujur Tempat B dengan angka yang valid.</div>';
      return;
    }
    const selisihDerajat = bujurB - bujurA;
    const selisihJam = selisihDerajat / 15;
    const arah = selisihJam > 0 ? 'lebih cepat/maju' : (selisihJam < 0 ? 'lebih lambat' : 'sama');

    let html = `<div class="result-line">Selisih Bujur = ${formatNum(selisihDerajat)}°</div><div class="result-line">Selisih Waktu = <b>${formatNum(Math.abs(selisihJam))} jam</b> — Tempat B ${arah} dibanding Tempat A</div>`;
    const steps = [
      { text: 'Setiap 15° bujur setara dengan selisih waktu 1 jam.', formula: 'Selisih Waktu (jam) = (Bujur B − Bujur A) ÷ 15' },
      { text: 'Hitung selisih bujur, lalu bagi 15.', formula: `(${formatNum(bujurB)} − ${formatNum(bujurA)}) ÷ 15 = ${formatNum(selisihJam)} jam` }
    ];

    if (jamARaw !== '' && /^\d{1,2}:\d{2}$/.test(jamARaw)) {
      const [h, m] = jamARaw.split(':').map(Number);
      if (h >= 0 && h < 24 && m >= 0 && m < 60) {
        let totalMinutes = h * 60 + m + Math.round(selisihJam * 60);
        totalMinutes = ((totalMinutes % 1440) + 1440) % 1440;
        const jamB = Math.floor(totalMinutes / 60);
        const menitB = totalMinutes % 60;
        const jamBStr = String(jamB).padStart(2, '0') + ':' + String(menitB).padStart(2, '0');
        html += `<div class="result-line">Jam di Tempat B = <b>${jamBStr}</b></div>`;
        steps.push({ text: 'Tambahkan/kurangi selisih waktu pada jam di Tempat A untuk mendapat jam di Tempat B.', formula: `${jamARaw} ${selisihJam >= 0 ? '+' : '−'} ${formatNum(Math.abs(selisihJam))} jam = ${jamBStr}` });
        addHistory(`Bujur A=${formatNum(bujurA)}°, B=${formatNum(bujurB)}°, Jam A=${jamARaw}`, `Jam B=${jamBStr}`, 'Geografi · Selisih Waktu');
      } else {
        addHistory(`Bujur A=${formatNum(bujurA)}°, B=${formatNum(bujurB)}°`, `${formatNum(Math.abs(selisihJam))} jam`, 'Geografi · Selisih Waktu');
      }
    } else {
      addHistory(`Bujur A=${formatNum(bujurA)}°, B=${formatNum(bujurB)}°`, `${formatNum(Math.abs(selisihJam))} jam`, 'Geografi · Selisih Waktu');
    }
    box.innerHTML = html;
    renderSteps('geowk-steps', 'geowk-steps-toggle', 'Cara Penyelesaian — Selisih Waktu', steps);
  }


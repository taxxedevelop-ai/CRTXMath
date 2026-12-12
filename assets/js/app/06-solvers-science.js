/* CRTXMath — Pemecah Fisika, Relativitas, Kimia */
  /* ===================== MODE: FISIKA ===================== */
  function renderFisikaGerakFields() {
    const val = document.getElementById('fg-select').value;
    const container = document.getElementById('fg-fields');
    let html = '';
    if (val === 'glb') {
      html = `
        <div class="formula-hint">GLB: v = s/t. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Jarak s (m)</div><input id="fg-s" class="field-input" type="number" placeholder="cth: 100">
        <div class="field-label">Waktu t (s)</div><input id="fg-t" class="field-input" type="number" placeholder="cth: 20">
        <div class="field-label">Kecepatan v (m/s)</div><input id="fg-v" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else if (val === 'vt') {
      html = `
        <div class="formula-hint">v = v₀ + a·t</div>
        <div class="field-label">Kecepatan awal v₀ (m/s)</div><input id="fg-v0" class="field-input" type="number" placeholder="cth: 0">
        <div class="field-label">Percepatan a (m/s²)</div><input id="fg-a" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Waktu t (s)</div><input id="fg-t2" class="field-input" type="number" placeholder="cth: 5">
      `;
    } else if (val === 'jarak') {
      html = `
        <div class="formula-hint">s = v₀t + ½at²</div>
        <div class="field-label">Kecepatan awal v₀ (m/s)</div><input id="fg-v0b" class="field-input" type="number" placeholder="cth: 0">
        <div class="field-label">Percepatan a (m/s²)</div><input id="fg-ab" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Waktu t (s)</div><input id="fg-tb" class="field-input" type="number" placeholder="cth: 5">
      `;
    } else {
      html = `
        <div class="formula-hint">v² = v₀² + 2as</div>
        <div class="field-label">Kecepatan awal v₀ (m/s)</div><input id="fg-v0c" class="field-input" type="number" placeholder="cth: 0">
        <div class="field-label">Percepatan a (m/s²)</div><input id="fg-ac" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Jarak s (m)</div><input id="fg-sc" class="field-input" type="number" placeholder="cth: 25">
      `;
    }
    container.innerHTML = html;
    document.getElementById('fg-result').classList.remove('show');
    document.getElementById('fg-steps').classList.remove('show');
    document.getElementById('fg-steps-toggle').classList.remove('show');
  }

  function solveFisikaGerak() {
    const val = document.getElementById('fg-select').value;
    const box = document.getElementById('fg-result');
    box.classList.add('show');

    if (val === 'glb') {
      const ids = { s: 'fg-s', t: 'fg-t', v: 'fg-v' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom (kosongkan 1 kolom yang ingin dicari).</div>'; return; }
      const target = empty[0];
      const { s, t, v } = vals;
      let result;
      const labels0 = { s: 's (jarak)', t: 't (waktu)', v: 'v (kecepatan)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus Gerak Lurus Beraturan (GLB).', formula: 'v = s / t' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      if (target === 's') { if (t === 0) { box.innerHTML = '<div class="result-error">t tidak boleh 0.</div>'; return; } result = v * t; steps.push({ text: 'Selesaikan untuk jarak s.', formula: `s = v × t = ${formatNum(v)} × ${formatNum(t)} = ${formatNum(result)}` }); }
      else if (target === 't') { if (v === 0) { box.innerHTML = '<div class="result-error">v tidak boleh 0.</div>'; return; } result = s / v; steps.push({ text: 'Selesaikan untuk waktu t.', formula: `t = s / v = ${formatNum(s)} / ${formatNum(v)} = ${formatNum(result)}` }); }
      else { if (t === 0) { box.innerHTML = '<div class="result-error">t tidak boleh 0.</div>'; return; } result = s / t; steps.push({ text: 'Selesaikan untuk kecepatan v.', formula: `v = s / t = ${formatNum(s)} / ${formatNum(t)} = ${formatNum(result)}` }); }
      vals[target] = result;
      const labels = { s: 's (jarak)', t: 't (waktu)', v: 'v (kecepatan)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`GLB (s=${formatNum(vals.s)}, t=${formatNum(vals.t)}, v=${formatNum(vals.v)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Gerak Lurus');
      renderSteps('fg-steps', 'fg-steps-toggle', 'Cara Penyelesaian — GLB', steps);
      return;
    }

    if (val === 'vt') {
      const v0 = parseFloat(document.getElementById('fg-v0').value);
      const a = parseFloat(document.getElementById('fg-a').value);
      const t = parseFloat(document.getElementById('fg-t2').value);
      if ([v0, a, t].some(x => isNaN(x))) { box.innerHTML = '<div class="result-error">Isi semua kolom v₀, a, dan t.</div>'; return; }
      const at = a * t;
      const v = v0 + at;
      const steps = [
        { text: 'Gunakan rumus GLBB untuk kecepatan akhir.', formula: 'v = v₀ + a·t' },
        { text: `Substitusikan v₀=${formatNum(v0)}, a=${formatNum(a)}, t=${formatNum(t)}.`, formula: `v = ${formatNum(v0)} + (${formatNum(a)} × ${formatNum(t)})` },
        { text: 'Hitung dulu hasil kali percepatan dan waktu (a·t).', formula: `a × t = ${formatNum(a)} × ${formatNum(t)} = ${formatNum(at)}` },
        { text: 'Jumlahkan dengan kecepatan awal.', formula: `v = ${formatNum(v0)} + ${formatNum(at)} = ${formatNum(v)} m/s` }
      ];
      box.innerHTML = `<div class="result-line">v = <b>${formatNum(v)} m/s</b></div>`;
      addHistory(`GLBB v=v₀+at (v₀=${formatNum(v0)}, a=${formatNum(a)}, t=${formatNum(t)})`, `v=${formatNum(v)}`, 'Fisika · Gerak Lurus');
      renderSteps('fg-steps', 'fg-steps-toggle', 'Cara Penyelesaian — GLBB (Kecepatan Akhir)', steps);
      return;
    }

    if (val === 'jarak') {
      const v0 = parseFloat(document.getElementById('fg-v0b').value);
      const a = parseFloat(document.getElementById('fg-ab').value);
      const t = parseFloat(document.getElementById('fg-tb').value);
      if ([v0, a, t].some(x => isNaN(x))) { box.innerHTML = '<div class="result-error">Isi semua kolom v₀, a, dan t.</div>'; return; }
      const term1 = v0 * t;
      const tSquared = t * t;
      const term2 = 0.5 * a * tSquared;
      const s = term1 + term2;
      const steps = [
        { text: 'Gunakan rumus GLBB untuk jarak tempuh.', formula: 's = v₀t + ½at²' },
        { text: `Substitusikan v₀=${formatNum(v0)}, a=${formatNum(a)}, t=${formatNum(t)}.`, formula: `s = (${formatNum(v0)})(${formatNum(t)}) + ½(${formatNum(a)})(${formatNum(t)})²` },
        { text: 'Hitung suku pertama (v₀ × t).', formula: `v₀t = ${formatNum(v0)} × ${formatNum(t)} = ${formatNum(term1)}` },
        { text: 'Hitung suku kedua: kuadratkan t dulu, lalu kalikan dengan a dan ½.', formula: `½at² = ½ × ${formatNum(a)} × ${formatNum(t)}² = ½ × ${formatNum(a)} × ${formatNum(tSquared)} = ${formatNum(term2)}` },
        { text: 'Jumlahkan kedua suku untuk mendapat jarak total.', formula: `s = ${formatNum(term1)} + ${formatNum(term2)} = ${formatNum(s)} m` }
      ];
      box.innerHTML = `<div class="result-line">s = <b>${formatNum(s)} m</b></div>`;
      addHistory(`GLBB s=v₀t+½at² (v₀=${formatNum(v0)}, a=${formatNum(a)}, t=${formatNum(t)})`, `s=${formatNum(s)}`, 'Fisika · Gerak Lurus');
      renderSteps('fg-steps', 'fg-steps-toggle', 'Cara Penyelesaian — GLBB (Jarak)', steps);
      return;
    }

    const v0 = parseFloat(document.getElementById('fg-v0c').value);
    const a = parseFloat(document.getElementById('fg-ac').value);
    const s = parseFloat(document.getElementById('fg-sc').value);
    if ([v0, a, s].some(x => isNaN(x))) { box.innerHTML = '<div class="result-error">Isi semua kolom v₀, a, dan s.</div>'; return; }
    const v0Squared = v0 * v0;
    const term2 = 2 * a * s;
    const v2 = v0Squared + term2;
    if (v2 < 0) { box.innerHTML = '<div class="result-error">Data tidak valid (v² bernilai negatif).</div>'; return; }
    const v = Math.sqrt(v2);
    const steps = [
      { text: 'Gunakan rumus GLBB tanpa waktu.', formula: 'v² = v₀² + 2as' },
      { text: `Substitusikan v₀=${formatNum(v0)}, a=${formatNum(a)}, s=${formatNum(s)}.`, formula: `v² = ${wrapNeg(v0)}² + 2(${formatNum(a)})(${formatNum(s)})` },
      { text: 'Hitung suku pertama (v₀²).', formula: `v₀² = ${wrapNeg(v0)}² = ${formatNum(v0Squared)}` },
      { text: 'Hitung suku kedua (2as).', formula: `2as = 2 × ${formatNum(a)} × ${formatNum(s)} = ${formatNum(term2)}` },
      { text: 'Jumlahkan kedua suku untuk mendapat v².', formula: `v² = ${formatNum(v0Squared)} + ${formatNum(term2)} = ${formatNum(v2)}` },
      { text: 'Akarkan untuk mendapatkan v.', formula: `v = √${formatNum(v2)} = ${formatNum(v)} m/s` }
    ];
    box.innerHTML = `<div class="result-line">v² = <b>${formatNum(v2)}</b></div><div class="result-line">v = <b>${formatNum(v)} m/s</b></div>`;
    addHistory(`GLBB v²=v₀²+2as (v₀=${formatNum(v0)}, a=${formatNum(a)}, s=${formatNum(s)})`, `v=${formatNum(v)}`, 'Fisika · Gerak Lurus');
    renderSteps('fg-steps', 'fg-steps-toggle', 'Cara Penyelesaian — GLBB (v²)', steps);
  }

  /* ---- Hukum Newton ---- */
  function solveHukumNewton() {
    const ids = { F: 'fn-F', m: 'fn-m', a: 'fn-a' };
    const vals = {}; const empty = [];
    for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
    const box = document.getElementById('fn-result');
    box.classList.add('show');
    if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom (kosongkan 1 kolom yang ingin dicari).</div>'; return; }
    const target = empty[0];
    const { F, m, a } = vals;
    const labelsAwal = { F: 'F (gaya)', m: 'm (massa)', a: 'a (percepatan)' };
    const diketahui = Object.keys(ids).filter(k => k !== target).map(k => `${labelsAwal[k]} = ${formatNum(vals[k])}`).join(', ');
    const steps = [
      { text: 'Gunakan Hukum II Newton.', formula: 'F = m · a' },
      { text: `Diketahui ${diketahui}, dicari ${labelsAwal[target]}.` }
    ];
    let result;
    if (target === 'F') { result = m * a; steps.push({ text: 'Selesaikan untuk gaya F.', formula: `F = m × a = ${formatNum(m)} × ${formatNum(a)} = ${formatNum(result)} N` }); }
    else if (target === 'm') { if (a === 0) { box.innerHTML = '<div class="result-error">a tidak boleh 0.</div>'; return; } result = F / a; steps.push({ text: 'Selesaikan untuk massa m.', formula: `m = F / a = ${formatNum(F)} / ${formatNum(a)} = ${formatNum(result)} kg` }); }
    else { if (m === 0) { box.innerHTML = '<div class="result-error">m tidak boleh 0.</div>'; return; } result = F / m; steps.push({ text: 'Selesaikan untuk percepatan a.', formula: `a = F / m = ${formatNum(F)} / ${formatNum(m)} = ${formatNum(result)} m/s²` }); }
    vals[target] = result;
    const labels = { F: 'F (gaya)', m: 'm (massa)', a: 'a (percepatan)' };
    box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    addHistory(`F=ma (F=${formatNum(vals.F)}, m=${formatNum(vals.m)}, a=${formatNum(vals.a)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Hukum Newton');
    renderSteps('fn-steps', 'fn-steps-toggle', 'Cara Penyelesaian — Hukum II Newton', steps);
  }

  /* ---- Usaha & Energi ---- */
  function renderUsahaFields() {
    const val = document.getElementById('fu-select').value;
    const container = document.getElementById('fu-fields');
    let html = '';
    if (val === 'usaha') {
      html = `
        <div class="formula-hint">W = F · s. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Gaya F (N)</div><input id="fu-F" class="field-input" type="number" placeholder="cth: 10">
        <div class="field-label">Perpindahan s (m)</div><input id="fu-s" class="field-input" type="number" placeholder="cth: 5">
        <div class="field-label">Usaha W (J)</div><input id="fu-W" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else if (val === 'ek') {
      html = `
        <div class="formula-hint">EK = ½ · m · v². Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Massa m (kg)</div><input id="fu-mek" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Kecepatan v (m/s)</div><input id="fu-vek" class="field-input" type="number" placeholder="cth: 3">
        <div class="field-label">Energi Kinetik EK (J)</div><input id="fu-EK" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else {
      html = `
        <div class="formula-hint">EP = m · g · h. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Massa m (kg)</div><input id="fu-mep" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Percepatan gravitasi g (m/s²)</div><input id="fu-g" class="field-input" type="number" placeholder="cth: 9.8" value="9.8">
        <div class="field-label">Tinggi h (m)</div><input id="fu-h" class="field-input" type="number" placeholder="cth: 10">
        <div class="field-label">Energi Potensial EP (J)</div><input id="fu-EP" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    }
    container.innerHTML = html;
    document.getElementById('fu-result').classList.remove('show');
    document.getElementById('fu-steps').classList.remove('show');
    document.getElementById('fu-steps-toggle').classList.remove('show');
  }

  function solveUsahaEnergi() {
    const val = document.getElementById('fu-select').value;
    const box = document.getElementById('fu-result');
    box.classList.add('show');

    if (val === 'usaha') {
      const ids = { F: 'fu-F', s: 'fu-s', W: 'fu-W' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { F, s, W } = vals;
      const labels0 = { F: 'F (gaya)', s: 's (perpindahan)', W: 'W (usaha)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus usaha.', formula: 'W = F · s' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'W') { result = F * s; steps.push({ text: 'Selesaikan untuk usaha W.', formula: `W = F × s = ${formatNum(F)} × ${formatNum(s)} = ${formatNum(result)} J` }); }
      else if (target === 'F') { if (s === 0) { box.innerHTML = '<div class="result-error">s tidak boleh 0.</div>'; return; } result = W / s; steps.push({ text: 'Selesaikan untuk gaya F.', formula: `F = W / s = ${formatNum(W)} / ${formatNum(s)} = ${formatNum(result)} N` }); }
      else { if (F === 0) { box.innerHTML = '<div class="result-error">F tidak boleh 0.</div>'; return; } result = W / F; steps.push({ text: 'Selesaikan untuk perpindahan s.', formula: `s = W / F = ${formatNum(W)} / ${formatNum(F)} = ${formatNum(result)} m` }); }
      vals[target] = result;
      const labels = { F: 'F (gaya)', s: 's (perpindahan)', W: 'W (usaha)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`W=F·s (F=${formatNum(vals.F)}, s=${formatNum(vals.s)}, W=${formatNum(vals.W)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Usaha & Energi');
      renderSteps('fu-steps', 'fu-steps-toggle', 'Cara Penyelesaian — Usaha', steps);
      return;
    }

    if (val === 'ek') {
      const ids = { m: 'fu-mek', v: 'fu-vek', EK: 'fu-EK' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { m, v, EK } = vals;
      const labels0 = { m: 'm (massa)', v: 'v (kecepatan)', EK: 'EK (energi kinetik)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus energi kinetik.', formula: 'EK = ½ · m · v²' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'EK') {
        const vsq = v * v;
        const mv2 = m * vsq;
        result = 0.5 * mv2;
        steps.push({ text: 'Hitung kuadrat kecepatan terlebih dahulu.', formula: `v² = ${formatNum(v)}² = ${formatNum(vsq)}` });
        steps.push({ text: 'Kalikan dengan massa.', formula: `m × v² = ${formatNum(m)} × ${formatNum(vsq)} = ${formatNum(mv2)}` });
        steps.push({ text: 'Kalikan dengan ½ untuk mendapat energi kinetik.', formula: `EK = ½ × ${formatNum(mv2)} = ${formatNum(result)} J` });
      }
      else if (target === 'm') {
        if (v === 0) { box.innerHTML = '<div class="result-error">v tidak boleh 0.</div>'; return; }
        const vsq = v * v;
        const twoEK = 2 * EK;
        result = twoEK / vsq;
        steps.push({ text: 'Hitung kuadrat kecepatan terlebih dahulu.', formula: `v² = ${formatNum(v)}² = ${formatNum(vsq)}` });
        steps.push({ text: 'Kalikan EK dengan 2.', formula: `2EK = 2 × ${formatNum(EK)} = ${formatNum(twoEK)}` });
        steps.push({ text: 'Bagi dengan v² untuk mendapat massa.', formula: `m = ${formatNum(twoEK)} / ${formatNum(vsq)} = ${formatNum(result)} kg` });
      }
      else {
        if (m === 0) { box.innerHTML = '<div class="result-error">m tidak boleh 0.</div>'; return; }
        const twoEK = 2 * EK;
        const val2 = twoEK / m;
        if (val2 < 0) { box.innerHTML = '<div class="result-error">Data tidak valid (v² negatif).</div>'; return; }
        result = Math.sqrt(val2);
        steps.push({ text: 'Kalikan EK dengan 2.', formula: `2EK = 2 × ${formatNum(EK)} = ${formatNum(twoEK)}` });
        steps.push({ text: 'Bagi dengan massa m untuk mendapat v².', formula: `v² = ${formatNum(twoEK)} / ${formatNum(m)} = ${formatNum(val2)}` });
        steps.push({ text: 'Akarkan untuk mendapatkan kecepatan v.', formula: `v = √${formatNum(val2)} = ${formatNum(result)} m/s` });
      }
      vals[target] = result;
      const labels = { m: 'm (massa)', v: 'v (kecepatan)', EK: 'EK (energi kinetik)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`EK=½mv² (m=${formatNum(vals.m)}, v=${formatNum(vals.v)}, EK=${formatNum(vals.EK)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Usaha & Energi');
      renderSteps('fu-steps', 'fu-steps-toggle', 'Cara Penyelesaian — Energi Kinetik', steps);
      return;
    }

    const ids = { m: 'fu-mep', g: 'fu-g', h: 'fu-h', EP: 'fu-EP' };
    const vals = {}; const empty = [];
    for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
    const box2 = document.getElementById('fu-result');
    if (empty.length !== 1) { box2.innerHTML = '<div class="result-error">Isi tepat 3 dari 4 kolom (g default 9,8 jika bukan target).</div>'; return; }
    const target = empty[0]; const { m, g, h, EP } = vals;
    const labels0 = { m: 'm (massa)', g: 'g (gravitasi)', h: 'h (tinggi)', EP: 'EP (energi potensial)' };
    const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
    const steps = [
      { text: 'Gunakan rumus energi potensial.', formula: 'EP = m · g · h' },
      { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
    ];
    let result;
    if (target === 'EP') {
      const mg = m * g;
      result = mg * h;
      steps.push({ text: 'Kalikan massa dengan percepatan gravitasi terlebih dahulu.', formula: `m × g = ${formatNum(m)} × ${formatNum(g)} = ${formatNum(mg)}` });
      steps.push({ text: 'Kalikan dengan tinggi untuk mendapat energi potensial.', formula: `EP = ${formatNum(mg)} × ${formatNum(h)} = ${formatNum(result)} J` });
    }
    else if (target === 'm') {
      const gh = g * h;
      if (gh === 0) { box2.innerHTML = '<div class="result-error">g dan h tidak boleh 0.</div>'; return; }
      result = EP / gh;
      steps.push({ text: 'Kalikan gravitasi dengan tinggi terlebih dahulu.', formula: `g × h = ${formatNum(g)} × ${formatNum(h)} = ${formatNum(gh)}` });
      steps.push({ text: 'Bagi EP dengan hasil kali tersebut untuk mendapat massa.', formula: `m = ${formatNum(EP)} / ${formatNum(gh)} = ${formatNum(result)} kg` });
    }
    else if (target === 'g') {
      const mh = m * h;
      if (mh === 0) { box2.innerHTML = '<div class="result-error">m dan h tidak boleh 0.</div>'; return; }
      result = EP / mh;
      steps.push({ text: 'Kalikan massa dengan tinggi terlebih dahulu.', formula: `m × h = ${formatNum(m)} × ${formatNum(h)} = ${formatNum(mh)}` });
      steps.push({ text: 'Bagi EP dengan hasil kali tersebut untuk mendapat g.', formula: `g = ${formatNum(EP)} / ${formatNum(mh)} = ${formatNum(result)} m/s²` });
    }
    else {
      const mg = m * g;
      if (mg === 0) { box2.innerHTML = '<div class="result-error">m dan g tidak boleh 0.</div>'; return; }
      result = EP / mg;
      steps.push({ text: 'Kalikan massa dengan gravitasi terlebih dahulu.', formula: `m × g = ${formatNum(m)} × ${formatNum(g)} = ${formatNum(mg)}` });
      steps.push({ text: 'Bagi EP dengan hasil kali tersebut untuk mendapat tinggi.', formula: `h = ${formatNum(EP)} / ${formatNum(mg)} = ${formatNum(result)} m` });
    }
    vals[target] = result;
    const labels = { m: 'm (massa)', g: 'g (gravitasi)', h: 'h (tinggi)', EP: 'EP (energi potensial)' };
    box2.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    addHistory(`EP=mgh (m=${formatNum(vals.m)}, g=${formatNum(vals.g)}, h=${formatNum(vals.h)}, EP=${formatNum(vals.EP)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Usaha & Energi');
    renderSteps('fu-steps', 'fu-steps-toggle', 'Cara Penyelesaian — Energi Potensial', steps);
  }

  /* ---- Listrik ---- */
  function renderListrikFields() {
    const val = document.getElementById('fl-select').value;
    const container = document.getElementById('fl-fields');
    let html = '';
    if (val === 'ohm') {
      html = `
        <div class="formula-hint">V = I · R. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Tegangan V (volt)</div><input id="fl-V" class="field-input" type="number" placeholder="cth: 12">
        <div class="field-label">Arus I (ampere)</div><input id="fl-I" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Hambatan R (ohm)</div><input id="fl-R" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else if (val === 'daya') {
      html = `
        <div class="formula-hint">P = V · I. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Daya P (watt)</div><input id="fl-P" class="field-input" type="number" placeholder="cth: 24">
        <div class="field-label">Tegangan V (volt)</div><input id="fl-Vd" class="field-input" type="number" placeholder="cth: 12">
        <div class="field-label">Arus I (ampere)</div><input id="fl-Id" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else {
      html = `
        <div class="formula-hint">W = P · t. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Energi W (joule)</div><input id="fl-W" class="field-input" type="number" placeholder="kosongkan utk dicari">
        <div class="field-label">Daya P (watt)</div><input id="fl-Pe" class="field-input" type="number" placeholder="cth: 100">
        <div class="field-label">Waktu t (s)</div><input id="fl-t" class="field-input" type="number" placeholder="cth: 60">
      `;
    }
    container.innerHTML = html;
    document.getElementById('fl-result').classList.remove('show');
    document.getElementById('fl-steps').classList.remove('show');
    document.getElementById('fl-steps-toggle').classList.remove('show');
  }

  function solveListrik() {
    const val = document.getElementById('fl-select').value;
    const box = document.getElementById('fl-result');
    box.classList.add('show');

    if (val === 'ohm') {
      const ids = { V: 'fl-V', I: 'fl-I', R: 'fl-R' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { V, I, R } = vals;
      const labels0 = { V: 'V (tegangan)', I: 'I (arus)', R: 'R (hambatan)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan Hukum Ohm.', formula: 'V = I · R' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'V') { result = I * R; steps.push({ text: 'Selesaikan untuk tegangan V.', formula: `V = I × R = ${formatNum(I)} × ${formatNum(R)} = ${formatNum(result)} V` }); }
      else if (target === 'I') { if (R === 0) { box.innerHTML = '<div class="result-error">R tidak boleh 0.</div>'; return; } result = V / R; steps.push({ text: 'Selesaikan untuk arus I.', formula: `I = V / R = ${formatNum(V)} / ${formatNum(R)} = ${formatNum(result)} A` }); }
      else { if (I === 0) { box.innerHTML = '<div class="result-error">I tidak boleh 0.</div>'; return; } result = V / I; steps.push({ text: 'Selesaikan untuk hambatan R.', formula: `R = V / I = ${formatNum(V)} / ${formatNum(I)} = ${formatNum(result)} Ω` }); }
      vals[target] = result;
      const labels = { V: 'V (tegangan)', I: 'I (arus)', R: 'R (hambatan)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`V=IR (V=${formatNum(vals.V)}, I=${formatNum(vals.I)}, R=${formatNum(vals.R)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Listrik');
      renderSteps('fl-steps', 'fl-steps-toggle', 'Cara Penyelesaian — Hukum Ohm', steps);
      return;
    }

    if (val === 'daya') {
      const ids = { P: 'fl-P', V: 'fl-Vd', I: 'fl-Id' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { P, V, I } = vals;
      const labels0 = { P: 'P (daya)', V: 'V (tegangan)', I: 'I (arus)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus daya listrik.', formula: 'P = V · I' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'P') { result = V * I; steps.push({ text: 'Selesaikan untuk daya P.', formula: `P = V × I = ${formatNum(V)} × ${formatNum(I)} = ${formatNum(result)} W` }); }
      else if (target === 'V') { if (I === 0) { box.innerHTML = '<div class="result-error">I tidak boleh 0.</div>'; return; } result = P / I; steps.push({ text: 'Selesaikan untuk tegangan V.', formula: `V = P / I = ${formatNum(P)} / ${formatNum(I)} = ${formatNum(result)} V` }); }
      else { if (V === 0) { box.innerHTML = '<div class="result-error">V tidak boleh 0.</div>'; return; } result = P / V; steps.push({ text: 'Selesaikan untuk arus I.', formula: `I = P / V = ${formatNum(P)} / ${formatNum(V)} = ${formatNum(result)} A` }); }
      vals[target] = result;
      const labels = { P: 'P (daya)', V: 'V (tegangan)', I: 'I (arus)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`P=VI (P=${formatNum(vals.P)}, V=${formatNum(vals.V)}, I=${formatNum(vals.I)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Listrik');
      renderSteps('fl-steps', 'fl-steps-toggle', 'Cara Penyelesaian — Daya Listrik', steps);
      return;
    }

    const ids = { W: 'fl-W', P: 'fl-Pe', t: 'fl-t' };
    const vals = {}; const empty = [];
    for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const n = parseFloat(raw); vals[k] = n; if (isNaN(n)) empty.push(k); } }
    const box2 = document.getElementById('fl-result');
    if (empty.length !== 1) { box2.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
    const target = empty[0]; const { W, P, t } = vals;
    const labels0 = { W: 'W (energi)', P: 'P (daya)', t: 't (waktu)' };
    const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
    const steps = [
      { text: 'Gunakan rumus energi listrik.', formula: 'W = P · t' },
      { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
    ];
    let result;
    if (target === 'W') { result = P * t; steps.push({ text: 'Selesaikan untuk energi W.', formula: `W = P × t = ${formatNum(P)} × ${formatNum(t)} = ${formatNum(result)} J` }); }
    else if (target === 'P') { if (t === 0) { box2.innerHTML = '<div class="result-error">t tidak boleh 0.</div>'; return; } result = W / t; steps.push({ text: 'Selesaikan untuk daya P.', formula: `P = W / t = ${formatNum(W)} / ${formatNum(t)} = ${formatNum(result)} W` }); }
    else { if (P === 0) { box2.innerHTML = '<div class="result-error">P tidak boleh 0.</div>'; return; } result = W / P; steps.push({ text: 'Selesaikan untuk waktu t.', formula: `t = W / P = ${formatNum(W)} / ${formatNum(P)} = ${formatNum(result)} s` }); }
    vals[target] = result;
    const labels = { W: 'W (energi)', P: 'P (daya)', t: 't (waktu)' };
    box2.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    addHistory(`W=Pt (W=${formatNum(vals.W)}, P=${formatNum(vals.P)}, t=${formatNum(vals.t)})`, `${labels[target]}=${formatNum(result)}`, 'Fisika · Listrik');
    renderSteps('fl-steps', 'fl-steps-toggle', 'Cara Penyelesaian — Energi Listrik', steps);
  }

  /* ---- Teori Relativitas Khusus Einstein ---- */
  const C_LIGHT = 3e8; // m/s, nilai pendekatan yang umum dipakai di soal SMA

  function lorentzFactor(beta) {
    return 1 / Math.sqrt(1 - beta * beta);
  }

  const relativitasDefs = {
    lorentz: {
      nama: 'Faktor Lorentz (γ)',
      fields: [field('beta', 'Kecepatan v (dalam satuan c, mis. 0.8 untuk 0.8c)', 'cth: 0.8')],
      compute: (v) => {
        const { beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1 (tidak bisa mencapai atau melebihi kecepatan cahaya).' };
        const betaSq = beta * beta;
        const oneMinusBetaSq = 1 - betaSq;
        const sqrtVal = Math.sqrt(oneMinusBetaSq);
        const gamma = 1 / sqrtVal;
        const steps = [
          { text: 'Gunakan rumus faktor Lorentz.', formula: 'γ = 1 / √(1 − v²/c²) = 1 / √(1 − β²)' },
          { text: `Hitung kuadrat β = v/c = ${formatNum(beta)}.`, formula: `β² = ${formatNum(beta)}² = ${formatNum(betaSq)}` },
          { text: 'Kurangkan dari 1.', formula: `1 − β² = 1 − ${formatNum(betaSq)} = ${formatNum(oneMinusBetaSq)}` },
          { text: 'Akarkan hasilnya.', formula: `√(1 − β²) = √${formatNum(oneMinusBetaSq)} = ${formatNum(sqrtVal)}` },
          { text: 'Bagi 1 dengan hasil akar untuk mendapat faktor Lorentz.', formula: `γ = 1 / ${formatNum(sqrtVal)} = ${formatNum(gamma)}` }
        ];
        return { result: `<div class="result-line">γ = <b>${formatNum(gamma)}</b></div>`, resultTxt: `γ=${formatNum(gamma)}`, steps };
      }
    },
    waktu: {
      nama: 'Dilatasi Waktu',
      fields: [field('dt0', 'Selang waktu diam Δt₀ (s)', 'cth: 10'), field('beta', 'Kecepatan v (dalam satuan c)', 'cth: 0.8')],
      compute: (v) => {
        const { dt0, beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1.' };
        const betaSq = beta * beta;
        const gamma = lorentzFactor(beta);
        const dt = gamma * dt0;
        const steps = [
          { text: 'Gunakan rumus dilatasi waktu.', formula: 'Δt = Δt₀ / √(1 − v²/c²) = γ·Δt₀' },
          { text: `Hitung kuadrat β = v/c = ${formatNum(beta)}.`, formula: `β² = ${formatNum(beta)}² = ${formatNum(betaSq)}` },
          { text: 'Hitung faktor Lorentz.', formula: `γ = 1/√(1−${formatNum(betaSq)}) = ${formatNum(gamma)}` },
          { text: `Substitusikan Δt₀ = ${formatNum(dt0)} s.`, formula: `Δt = ${formatNum(gamma)} × ${formatNum(dt0)}` },
          { text: 'Hasil akhir.', formula: `Δt = ${formatNum(dt)} s` }
        ];
        return { result: `<div class="result-line">γ = <b>${formatNum(gamma)}</b></div><div class="result-line">Δt = <b>${formatNum(dt)} s</b></div>`, resultTxt: `Δt=${formatNum(dt)}s`, steps };
      }
    },
    panjang: {
      nama: 'Kontraksi Panjang',
      fields: [field('L0', 'Panjang diam L₀ (m)', 'cth: 100'), field('beta', 'Kecepatan v (dalam satuan c)', 'cth: 0.8')],
      compute: (v) => {
        const { L0, beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1.' };
        const betaSq = beta * beta;
        const gamma = lorentzFactor(beta);
        const L = L0 / gamma;
        const steps = [
          { text: 'Gunakan rumus kontraksi panjang.', formula: 'L = L₀ √(1 − v²/c²) = L₀ / γ' },
          { text: `Hitung kuadrat β = v/c = ${formatNum(beta)}.`, formula: `β² = ${formatNum(beta)}² = ${formatNum(betaSq)}` },
          { text: 'Hitung faktor Lorentz.', formula: `γ = 1/√(1−${formatNum(betaSq)}) = ${formatNum(gamma)}` },
          { text: `Substitusikan L₀ = ${formatNum(L0)} m.`, formula: `L = ${formatNum(L0)} / ${formatNum(gamma)}` },
          { text: 'Hasil akhir.', formula: `L = ${formatNum(L)} m` }
        ];
        return { result: `<div class="result-line">γ = <b>${formatNum(gamma)}</b></div><div class="result-line">L = <b>${formatNum(L)} m</b></div>`, resultTxt: `L=${formatNum(L)}m`, steps };
      }
    },
    massa: {
      nama: 'Massa Relativistik',
      fields: [field('m0', 'Massa diam m₀ (kg)', 'cth: 1'), field('beta', 'Kecepatan v (dalam satuan c)', 'cth: 0.8')],
      compute: (v) => {
        const { m0, beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1.' };
        const betaSq = beta * beta;
        const gamma = lorentzFactor(beta);
        const m = gamma * m0;
        const steps = [
          { text: 'Gunakan rumus massa relativistik.', formula: 'm = m₀ / √(1 − v²/c²) = γ·m₀' },
          { text: `Hitung kuadrat β = v/c = ${formatNum(beta)}.`, formula: `β² = ${formatNum(beta)}² = ${formatNum(betaSq)}` },
          { text: 'Hitung faktor Lorentz.', formula: `γ = 1/√(1−${formatNum(betaSq)}) = ${formatNum(gamma)}` },
          { text: `Substitusikan m₀ = ${formatNum(m0)} kg.`, formula: `m = ${formatNum(gamma)} × ${formatNum(m0)}` },
          { text: 'Hasil akhir.', formula: `m = ${formatNum(m)} kg` }
        ];
        return { result: `<div class="result-line">γ = <b>${formatNum(gamma)}</b></div><div class="result-line">m = <b>${formatNum(m)} kg</b></div>`, resultTxt: `m=${formatNum(m)}kg`, steps };
      }
    },
    energi: {
      nama: 'Energi Relativistik (E = mc²)',
      fields: [field('m0', 'Massa diam m₀ (kg)', 'cth: 0.001'), field('beta', 'Kecepatan v (dalam satuan c, isi 0 jika benda diam)', 'cth: 0.6')],
      compute: (v) => {
        const { m0, beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1.' };
        const betaSq = beta * beta;
        const gamma = lorentzFactor(beta);
        const E0 = m0 * C_LIGHT * C_LIGHT;
        const E = gamma * E0;
        const EK = (gamma - 1) * E0;
        const steps = [
          { text: 'Hitung energi diam menggunakan kesetaraan massa-energi Einstein.', formula: 'E₀ = m₀c²' },
          { text: `Substitusikan m₀ = ${formatNum(m0)} kg, c = 3×10⁸ m/s.`, formula: `E₀ = ${formatNum(m0)} × (3×10⁸)²` },
          { text: 'Hasil energi diam.', formula: `E₀ = ${E0.toExponential(4)} J` },
          { text: `Hitung kuadrat β = v/c = ${formatNum(beta)}, lalu faktor Lorentz.`, formula: `β² = ${formatNum(betaSq)},  γ = 1/√(1−${formatNum(betaSq)}) = ${formatNum(gamma)}` },
          { text: 'Kalikan energi diam dengan faktor Lorentz untuk mendapat energi total.', formula: `E = γE₀ = ${formatNum(gamma)} × ${E0.toExponential(4)} = ${E.toExponential(4)} J` },
          { text: 'Energi kinetik relativistik adalah selisih energi total dan energi diam.', formula: `EK = E − E₀ = (γ−1)E₀ = ${EK.toExponential(4)} J` }
        ];
        return {
          result: `<div class="result-line">E₀ (energi diam) = <b>${E0.toExponential(4)} J</b></div><div class="result-line">E (energi total) = <b>${E.toExponential(4)} J</b></div><div class="result-line">EK (energi kinetik) = <b>${EK.toExponential(4)} J</b></div>`,
          resultTxt: `E₀=${E0.toExponential(4)}J, E=${E.toExponential(4)}J`,
          steps
        };
      }
    },
    momentum: {
      nama: 'Momentum Relativistik',
      fields: [field('m0', 'Massa diam m₀ (kg)', 'cth: 1'), field('beta', 'Kecepatan v (dalam satuan c)', 'cth: 0.8')],
      compute: (v) => {
        const { m0, beta } = v;
        if (beta < 0 || beta >= 1) return { error: 'Kecepatan harus 0 ≤ v/c < 1.' };
        const betaSq = beta * beta;
        const gamma = lorentzFactor(beta);
        const vMs = beta * C_LIGHT;
        const gm0 = gamma * m0;
        const p = gm0 * vMs;
        const steps = [
          { text: 'Gunakan rumus momentum relativistik.', formula: 'p = γm₀v' },
          { text: `Hitung kecepatan dalam m/s: v = β × c = ${formatNum(beta)} × 3×10⁸.`, formula: `v = ${vMs.toExponential(4)} m/s` },
          { text: `Hitung kuadrat β, lalu faktor Lorentz.`, formula: `β² = ${formatNum(betaSq)},  γ = 1/√(1−${formatNum(betaSq)}) = ${formatNum(gamma)}` },
          { text: 'Kalikan faktor Lorentz dengan massa diam.', formula: `γm₀ = ${formatNum(gamma)} × ${formatNum(m0)} = ${formatNum(gm0)}` },
          { text: 'Kalikan dengan kecepatan untuk mendapat momentum.', formula: `p = ${formatNum(gm0)} × ${vMs.toExponential(4)} = ${p.toExponential(4)} kg·m/s` }
        ];
        return { result: `<div class="result-line">γ = <b>${formatNum(gamma)}</b></div><div class="result-line">p = <b>${p.toExponential(4)} kg·m/s</b></div>`, resultTxt: `p=${p.toExponential(4)}`, steps };
      }
    }
  };

  function renderRelativitasFields() {
    const select = document.getElementById('fr-select');
    const def = relativitasDefs[select.value];
    const container = document.getElementById('fr-fields');
    container.innerHTML = def.fields.map(fld => `
      <div class="field-label">${fld.label}</div>
      <input id="fr-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
    `).join('');
    document.getElementById('fr-result').classList.remove('show');
    document.getElementById('fr-steps').classList.remove('show');
    document.getElementById('fr-steps-toggle').classList.remove('show');
  }

  function solveRelativitas() {
    const select = document.getElementById('fr-select');
    const def = relativitasDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`fr-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('fr-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Fisika · Relativitas');
    renderSteps('fr-steps', 'fr-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ---- Teori Relativitas Umum Einstein (rumus turunan, kasus black hole) ---- */
  const G_GRAV = 6.674e-11; // N·m²/kg²

  function schwarzschildRadius(M) {
    return (2 * G_GRAV * M) / (C_LIGHT * C_LIGHT);
  }

  // Menghitung 1/√(1−x) − 1 secara stabil, menghindari floating-point cancellation saat x sangat kecil
  function dilationExcess(x) {
    if (Math.abs(x) < 1e-8) {
      // deret Taylor: (1−x)^(−1/2) − 1 ≈ x/2 + 3x²/8 + 5x³/16
      return x / 2 + (3 * x * x) / 8 + (5 * x * x * x) / 16;
    }
    return 1 / Math.sqrt(1 - x) - 1;
  }

  const relativitasUmumDefs = {
    schwarzschild: {
      nama: 'Jari-jari Schwarzschild',
      fields: [field('M', 'Massa benda M (kg)', 'cth: 1.989e30 (massa Matahari)')],
      compute: (v) => {
        const { M } = v;
        if (M <= 0) return { error: 'Massa M harus lebih besar dari 0.' };
        const rs = schwarzschildRadius(M);
        const steps = [
          { text: 'Gunakan rumus jari-jari Schwarzschild — radius di mana kecepatan lepas sama dengan kecepatan cahaya (horizon peristiwa black hole).', formula: 'rs = 2GM / c²' },
          { text: `Substitusikan G = 6,674×10⁻¹¹, M = ${M.toExponential(4)} kg, c = 3×10⁸ m/s.`, formula: `rs = (2 × 6,674×10⁻¹¹ × ${M.toExponential(4)}) / (3×10⁸)²` },
          { text: 'Hasil akhir.', formula: `rs = ${rs.toExponential(4)} m` }
        ];
        return { result: `<div class="result-line">rs = <b>${rs.toExponential(4)} m</b></div>`, resultTxt: `rs=${rs.toExponential(4)}m`, steps };
      }
    },
    dilatasiGravitasi: {
      nama: 'Dilatasi Waktu Gravitasi',
      fields: [field('M', 'Massa sumber gravitasi M (kg)', 'cth: 1.989e30'), field('r', 'Jarak dari pusat massa r (m), harus r > rs', 'cth: 7e8'), field('dt', 'Selang waktu dekat massa Δt (s)', 'cth: 1')],
      compute: (v) => {
        const { M, r, dt } = v;
        if (M <= 0 || r <= 0) return { error: 'Massa M dan jarak r harus lebih besar dari 0.' };
        const rs = schwarzschildRadius(M);
        if (r <= rs) return { error: `Jarak r harus lebih besar dari jari-jari Schwarzschild (rs = ${rs.toExponential(4)} m), atau berada di dalam horizon peristiwa sehingga rumus ini tidak berlaku.` };
        const x = rs / r;
        const excess = dilationExcess(x);
        const dtJauh = dt + dt * excess;
        const deltaT = dt * excess;
        const steps = [
          { text: 'Hitung jari-jari Schwarzschild dari massa sumber gravitasi.', formula: 'rs = 2GM / c²' },
          { text: `Substitusikan M = ${M.toExponential(4)} kg.`, formula: `rs = (2 × 6,674×10⁻¹¹ × ${M.toExponential(4)}) / (3×10⁸)² = ${rs.toExponential(4)} m` },
          { text: 'Gunakan rumus dilatasi waktu gravitasi (metrik Schwarzschild).', formula: 'Δt∞ = Δt / √(1 − rs/r)' },
          { text: `Hitung dulu rasio rs/r dengan rs = ${rs.toExponential(4)} m dan r = ${r.toExponential(4)} m.`, formula: `rs/r = ${rs.toExponential(4)} / ${r.toExponential(4)} = ${x.toExponential(4)}` },
          { text: `Substitusikan rasio rs/r dan Δt = ${formatNum(dt)} s ke rumus utama.`, formula: `Δt∞ = ${formatNum(dt)} / √(1 − ${x.toExponential(4)}) = ${formatNum(dtJauh)} s` }
        ];
        if (x < 1e-6) {
          steps.push({ text: 'Kesimpulan: karena r jauh lebih besar dibanding rs, dilatasi waktu di sini sangat mendekati 0 (hampir tidak terukur secara praktis).', formula: `Selisih waktu ≈ ${deltaT.toExponential(4)} s` });
        } else {
          steps.push({ text: 'Hasil akhir — ini adalah waktu yang teramati oleh pengamat sangat jauh dari sumber gravitasi.', formula: `Δt∞ = ${formatNum(dtJauh)} s` });
        }
        let resultHtml = `<div class="result-line">rs = <b>${rs.toExponential(4)} m</b></div><div class="result-line">rs/r = <b>${x.toExponential(4)}</b></div><div class="result-line">Δt∞ (teramati dari jauh) ≈ <b>${formatNum(dtJauh)} s</b></div><div class="result-line" style="color:#64748b">Selisih waktu akibat dilatasi ≈ ${deltaT.toExponential(4)} s</div>`;
        if (x < 1e-6) {
          resultHtml += `<div class="result-line" style="color:#64748b">Efek dilatasi waktu sangat kecil (mendekati 0) karena jarak r jauh lebih besar dibanding rs.</div>`;
        }
        return {
          result: resultHtml,
          resultTxt: `rs=${rs.toExponential(4)}m, Δt∞≈${formatNum(dtJauh)}s (Δ≈${deltaT.toExponential(4)}s)`,
          steps
        };
      }
    },
    redshift: {
      nama: 'Pergeseran Merah Gravitasi',
      fields: [field('M', 'Massa sumber gravitasi M (kg)', 'cth: 1.989e30'), field('r', 'Jarak dari pusat massa r (m), harus r > rs', 'cth: 7e8')],
      compute: (v) => {
        const { M, r } = v;
        if (M <= 0 || r <= 0) return { error: 'Massa M dan jarak r harus lebih besar dari 0.' };
        const rs = schwarzschildRadius(M);
        if (r <= rs) return { error: `Jarak r harus lebih besar dari jari-jari Schwarzschild (rs = ${rs.toExponential(4)} m).` };
        const x = rs / r;
        const z = dilationExcess(x);
        const steps = [
          { text: 'Hitung jari-jari Schwarzschild dari massa sumber gravitasi.', formula: 'rs = 2GM / c²' },
          { text: `Substitusikan M = ${M.toExponential(4)} kg.`, formula: `rs = (2 × 6,674×10⁻¹¹ × ${M.toExponential(4)}) / (3×10⁸)² = ${rs.toExponential(4)} m` },
          { text: 'Gunakan rumus pergeseran merah gravitasi.', formula: 'z = 1/√(1 − rs/r) − 1' },
          { text: `Hitung dulu rasio rs/r dengan rs = ${rs.toExponential(4)} m dan r = ${r.toExponential(4)} m.`, formula: `rs/r = ${rs.toExponential(4)} / ${r.toExponential(4)} = ${x.toExponential(4)}` },
          { text: 'Substitusikan rasio rs/r ke rumus utama.', formula: `z = 1/√(1 − ${x.toExponential(4)}) − 1 = ${z.toExponential(4)}` }
        ];
        if (x < 1e-6) {
          steps.push({ text: 'Kesimpulan: karena r jauh lebih besar dibanding rs, nilai z sangat mendekati 0 — artinya foton cahaya hampir tidak kehilangan energi saat keluar dari medan gravitasi ini.' });
        } else {
          steps.push({ text: 'Hasil akhir — semakin besar z, semakin kuat cahaya "digeser merah" akibat gravitasi.', formula: `z = ${formatNum(z)}` });
        }
        let resultHtml = `<div class="result-line">rs = <b>${rs.toExponential(4)} m</b></div><div class="result-line">rs/r = <b>${x.toExponential(4)}</b></div><div class="result-line">z (pergeseran merah) = <b>${z.toExponential(4)}</b></div>`;
        if (x < 1e-6) {
          resultHtml += `<div class="result-line" style="color:#64748b">Efek pergeseran merah sangat kecil (mendekati 0) karena jarak r jauh lebih besar dibanding rs.</div>`;
        }
        return { result: resultHtml, resultTxt: `rs=${rs.toExponential(4)}m, rs/r=${x.toExponential(4)}, z=${z.toExponential(4)}`, steps };
      }
    },
    percepatan: {
      nama: 'Percepatan Gravitasi (Newton, pembanding)',
      fields: [field('M', 'Massa sumber gravitasi M (kg)', 'cth: 5.97e24 (massa Bumi)'), field('r', 'Jarak dari pusat massa r (m)', 'cth: 6.37e6')],
      compute: (v) => {
        const { M, r } = v;
        if (M <= 0 || r <= 0) return { error: 'Massa M dan jarak r harus lebih besar dari 0.' };
        const g = (G_GRAV * M) / (r * r);
        const steps = [
          { text: 'Ini rumus gravitasi Newton klasik, dipakai sebagai pembanding terhadap efek relativistik di atas.', formula: 'g = GM / r²' },
          { text: `Substitusikan G=6,674×10⁻¹¹, M=${M.toExponential(4)} kg, r=${r.toExponential(4)} m.`, formula: `g = (6,674×10⁻¹¹ × ${M.toExponential(4)}) / (${r.toExponential(4)})²` },
          { text: 'Hasil akhir.', formula: `g = ${formatNum(g)} m/s²` }
        ];
        return { result: `<div class="result-line">g = <b>${formatNum(g)} m/s²</b></div>`, resultTxt: `g=${formatNum(g)}m/s²`, steps };
      }
    }
  };

  const massaPresets = [
    { label: 'Bulan', value: 7.35e22 },
    { label: 'Bumi', value: 5.97e24 },
    { label: 'Matahari', value: 1.989e30 },
    { label: 'Lubang Hitam (Sgr A*)', value: 8.2e36 }
  ];

  function setPresetValue(inputId, value) {
    const el = document.getElementById(inputId);
    if (el) el.value = value;
  }

  function renderRelativitasUmumFields() {
    const select = document.getElementById('fru-select');
    const def = relativitasUmumDefs[select.value];
    const container = document.getElementById('fru-fields');
    container.innerHTML = def.fields.map(fld => {
      let html = `
        <div class="field-label">${fld.label}</div>
        <input id="fru-f-${fld.id}" class="field-input" type="number" placeholder="${fld.placeholder || ''}">
      `;
      if (fld.id === 'M') {
        html += `<div class="preset-row">` + massaPresets.map(p => `<button type="button" class="preset-btn" onclick="setPresetValue('fru-f-M', ${p.value})">${p.label}</button>`).join('') + `</div>`;
      }
      return html;
    }).join('');
    document.getElementById('fru-result').classList.remove('show');
    document.getElementById('fru-steps').classList.remove('show');
    document.getElementById('fru-steps-toggle').classList.remove('show');
  }

  function solveRelativitasUmum() {
    const select = document.getElementById('fru-select');
    const def = relativitasUmumDefs[select.value];
    const values = {};
    for (const fld of def.fields) {
      const raw = document.getElementById(`fru-f-${fld.id}`).value;
      values[fld.id] = raw.trim() === '' ? NaN : parseFloat(raw);
    }
    const missing = def.fields.some(fld => isNaN(values[fld.id]));
    const box = document.getElementById('fru-result');
    box.classList.add('show');
    if (missing) { box.innerHTML = '<div class="result-error">Isi semua kolom yang diperlukan.</div>'; return; }

    const out = def.compute(values);
    if (out.error) { box.innerHTML = `<div class="result-error">${out.error}</div>`; return; }
    box.innerHTML = out.result;
    addHistory(def.nama, out.resultTxt, 'Fisika · Relativitas Umum');
    renderSteps('fru-steps', 'fru-steps-toggle', `Cara Penyelesaian — ${def.nama}`, out.steps);
  }

  /* ===================== MODE: KIMIA ===================== */
  function renderMolFields() {
    const val = document.getElementById('km-select').value;
    const container = document.getElementById('km-fields');
    let html = '';
    if (val === 'massa') {
      html = `
        <div class="formula-hint">n = massa / Mr. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Massa (gram)</div><input id="km-massa" class="field-input" type="number" placeholder="cth: 18">
        <div class="field-label">Mr (g/mol)</div><input id="km-Mr" class="field-input" type="number" placeholder="cth: 18">
        <div class="field-label">Mol n (mol)</div><input id="km-n1" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else if (val === 'volume') {
      html = `
        <div class="formula-hint">n = V / 22,4 (STP: 0 °C, 1 atm; pendekatan sekolah). Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Volume gas V (liter)</div><input id="km-V" class="field-input" type="number" placeholder="cth: 22.4">
        <div class="field-label">Mol n (mol)</div><input id="km-n2" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else {
      html = `
        <div class="formula-hint">n = N / (6,02×10²³). Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Jumlah partikel N</div><input id="km-N" class="field-input" type="number" placeholder="cth: 6.02e23">
        <div class="field-label">Mol n (mol)</div><input id="km-n3" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    }
    container.innerHTML = html;
    document.getElementById('km-result').classList.remove('show');
    document.getElementById('km-steps').classList.remove('show');
    document.getElementById('km-steps-toggle').classList.remove('show');
  }

  function solveMolKonversi() {
    const val = document.getElementById('km-select').value;
    const box = document.getElementById('km-result');
    box.classList.add('show');
    const NA = 6.02e23;

    if (val === 'massa') {
      const ids = { massa: 'km-massa', Mr: 'km-Mr', n: 'km-n1' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const num = parseFloat(raw); vals[k] = num; if (isNaN(num)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { massa, Mr, n } = vals;
      const labels0 = { massa: 'Massa', Mr: 'Mr', n: 'n (mol)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus mol dari massa.', formula: 'n = massa / Mr' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'n') { if (Mr === 0) { box.innerHTML = '<div class="result-error">Mr tidak boleh 0.</div>'; return; } result = massa / Mr; steps.push({ text: 'Selesaikan untuk mol n.', formula: `n = massa / Mr = ${formatNum(massa)} / ${formatNum(Mr)} = ${formatNum(result)} mol` }); }
      else if (target === 'massa') { result = n * Mr; steps.push({ text: 'Selesaikan untuk massa.', formula: `massa = n × Mr = ${formatNum(n)} × ${formatNum(Mr)} = ${formatNum(result)} gram` }); }
      else { if (n === 0) { box.innerHTML = '<div class="result-error">n tidak boleh 0.</div>'; return; } result = massa / n; steps.push({ text: 'Selesaikan untuk Mr.', formula: `Mr = massa / n = ${formatNum(massa)} / ${formatNum(n)} = ${formatNum(result)} g/mol` }); }
      vals[target] = result;
      const labels = { massa: 'Massa', Mr: 'Mr', n: 'n (mol)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`n=massa/Mr (massa=${formatNum(vals.massa)}, Mr=${formatNum(vals.Mr)}, n=${formatNum(vals.n)})`, `${labels[target]}=${formatNum(result)}`, 'Kimia · Mol');
      renderSteps('km-steps', 'km-steps-toggle', 'Cara Penyelesaian — Mol dari Massa', steps);
      return;
    }

    if (val === 'volume') {
      const Vraw = document.getElementById('km-V').value.trim();
      const nraw = document.getElementById('km-n2').value.trim();
      const emptyCount = (Vraw === '' ? 1 : 0) + (nraw === '' ? 1 : 0);
      if (emptyCount !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 1 dari 2 kolom.</div>'; return; }
      const steps = [
        { text: 'Gunakan rumus mol dari volume gas (kondisi STP, 0°C 1 atm).', formula: 'n = V / 22,4' },
        { text: Vraw === '' ? 'Diketahui n (mol), dicari V (volume gas).' : 'Diketahui V (volume gas), dicari n (mol).' }
      ];
      let result;
      if (Vraw === '') {
        const nn = parseFloat(nraw);
        result = nn * 22.4;
        steps.push({ text: 'Selesaikan untuk volume V.', formula: `V = n × 22,4 = ${formatNum(nn)} × 22,4 = ${formatNum(result)} L` });
        box.innerHTML = `<div class="result-line">V = <b>${formatNum(result)} L</b></div>`;
        addHistory(`n=V/22,4 (n=${formatNum(nn)})`, `V=${formatNum(result)}`, 'Kimia · Mol');
      } else {
        const Vn = parseFloat(Vraw);
        if (Vn === 0) { box.innerHTML = '<div class="result-error">V tidak boleh 0.</div>'; return; }
        result = Vn / 22.4;
        steps.push({ text: 'Selesaikan untuk mol n.', formula: `n = V / 22,4 = ${formatNum(Vn)} / 22,4 = ${formatNum(result)} mol` });
        box.innerHTML = `<div class="result-line">n = <b>${formatNum(result)} mol</b></div>`;
        addHistory(`n=V/22,4 (V=${formatNum(Vn)})`, `n=${formatNum(result)}`, 'Kimia · Mol');
      }
      renderSteps('km-steps', 'km-steps-toggle', 'Cara Penyelesaian — Mol dari Volume Gas', steps);
      return;
    }

    const Nraw = document.getElementById('km-N').value.trim();
    const nraw2 = document.getElementById('km-n3').value.trim();
    const emptyCount2 = (Nraw === '' ? 1 : 0) + (nraw2 === '' ? 1 : 0);
    if (emptyCount2 !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 1 dari 2 kolom.</div>'; return; }
    const steps = [
      { text: 'Gunakan rumus mol dari jumlah partikel (bilangan Avogadro).', formula: 'n = N / (6,02×10²³)' },
      { text: Nraw === '' ? 'Diketahui n (mol), dicari N (jumlah partikel).' : 'Diketahui N (jumlah partikel), dicari n (mol).' }
    ];
    if (Nraw === '') {
      const nn = parseFloat(nraw2);
      const N = nn * NA;
      steps.push({ text: 'Selesaikan untuk jumlah partikel N.', formula: `N = n × 6,02×10²³ = ${formatNum(nn)} × 6,02×10²³ = ${N.toExponential(4)}` });
      box.innerHTML = `<div class="result-line">N = <b>${N.toExponential(4)}</b> partikel</div>`;
      addHistory(`n=N/NA (n=${formatNum(nn)})`, `N=${N.toExponential(4)}`, 'Kimia · Mol');
    } else {
      const Nn = parseFloat(Nraw);
      const n = Nn / NA;
      steps.push({ text: 'Selesaikan untuk mol n.', formula: `n = N / 6,02×10²³ = ${Nn.toExponential(4)} / 6,02×10²³ = ${formatNum(n)} mol` });
      box.innerHTML = `<div class="result-line">n = <b>${formatNum(n)} mol</b></div>`;
      addHistory(`n=N/NA (N=${Nn.toExponential(4)})`, `n=${formatNum(n)}`, 'Kimia · Mol');
    }
    renderSteps('km-steps', 'km-steps-toggle', 'Cara Penyelesaian — Mol dari Jumlah Partikel', steps);
  }

  /* ---- Konsentrasi Larutan ---- */
  function renderKonsentrasiFields() {
    const val = document.getElementById('kk-select').value;
    const container = document.getElementById('kk-fields');
    let html = '';
    if (val === 'molaritas') {
      html = `
        <div class="formula-hint">M = n / V. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">Mol zat terlarut n (mol)</div><input id="kk-n" class="field-input" type="number" placeholder="cth: 0.5">
        <div class="field-label">Volume larutan V (liter)</div><input id="kk-V" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">Molaritas M (mol/L)</div><input id="kk-M" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    } else {
      html = `
        <div class="formula-hint">Pengenceran: M₁V₁ = M₂V₂. Kosongkan 1 kolom yang ingin dicari.</div>
        <div class="field-label">M₁ (mol/L)</div><input id="kk-M1" class="field-input" type="number" placeholder="cth: 2">
        <div class="field-label">V₁ (liter/mL)</div><input id="kk-V1" class="field-input" type="number" placeholder="cth: 100">
        <div class="field-label">M₂ (mol/L)</div><input id="kk-M2" class="field-input" type="number" placeholder="cth: 0.5">
        <div class="field-label">V₂ (liter/mL)</div><input id="kk-V2" class="field-input" type="number" placeholder="kosongkan utk dicari">
      `;
    }
    container.innerHTML = html;
    document.getElementById('kk-result').classList.remove('show');
    document.getElementById('kk-steps').classList.remove('show');
    document.getElementById('kk-steps-toggle').classList.remove('show');
  }

  function solveKonsentrasi() {
    const val = document.getElementById('kk-select').value;
    const box = document.getElementById('kk-result');
    box.classList.add('show');

    if (val === 'molaritas') {
      const ids = { n: 'kk-n', V: 'kk-V', M: 'kk-M' };
      const vals = {}; const empty = [];
      for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const num = parseFloat(raw); vals[k] = num; if (isNaN(num)) empty.push(k); } }
      if (empty.length !== 1) { box.innerHTML = '<div class="result-error">Isi tepat 2 dari 3 kolom.</div>'; return; }
      const target = empty[0]; const { n, V, M } = vals;
      const labels0 = { n: 'n (mol)', V: 'V (volume)', M: 'M (molaritas)' };
      const diketahui0 = Object.keys(ids).filter(k => k !== target).map(k => `${labels0[k]} = ${formatNum(vals[k])}`).join(', ');
      const steps = [
        { text: 'Gunakan rumus molaritas.', formula: 'M = n / V' },
        { text: `Diketahui ${diketahui0}, dicari ${labels0[target]}.` }
      ];
      let result;
      if (target === 'M') { if (V === 0) { box.innerHTML = '<div class="result-error">V tidak boleh 0.</div>'; return; } result = n / V; steps.push({ text: 'Selesaikan untuk molaritas M.', formula: `M = n / V = ${formatNum(n)} / ${formatNum(V)} = ${formatNum(result)} mol/L` }); }
      else if (target === 'n') { result = M * V; steps.push({ text: 'Selesaikan untuk mol n.', formula: `n = M × V = ${formatNum(M)} × ${formatNum(V)} = ${formatNum(result)} mol` }); }
      else { if (M === 0) { box.innerHTML = '<div class="result-error">M tidak boleh 0.</div>'; return; } result = n / M; steps.push({ text: 'Selesaikan untuk volume V.', formula: `V = n / M = ${formatNum(n)} / ${formatNum(M)} = ${formatNum(result)} L` }); }
      vals[target] = result;
      const labels = { n: 'n (mol)', V: 'V (volume)', M: 'M (molaritas)' };
      box.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
      addHistory(`M=n/V (n=${formatNum(vals.n)}, V=${formatNum(vals.V)}, M=${formatNum(vals.M)})`, `${labels[target]}=${formatNum(result)}`, 'Kimia · Konsentrasi');
      renderSteps('kk-steps', 'kk-steps-toggle', 'Cara Penyelesaian — Molaritas', steps);
      return;
    }

    const ids = { M1: 'kk-M1', V1: 'kk-V1', M2: 'kk-M2', V2: 'kk-V2' };
    const vals = {}; const empty = [];
    for (const k in ids) { const raw = document.getElementById(ids[k]).value.trim(); if (raw === '') { empty.push(k); vals[k] = NaN; } else { const num = parseFloat(raw); vals[k] = num; if (isNaN(num)) empty.push(k); } }
    const box2 = document.getElementById('kk-result');
    if (empty.length !== 1) { box2.innerHTML = '<div class="result-error">Isi tepat 3 dari 4 kolom.</div>'; return; }
    const target = empty[0]; const { M1, V1, M2, V2 } = vals;
    const labels = { M1: 'M₁', V1: 'V₁', M2: 'M₂', V2: 'V₂' };
    const diketahui = Object.keys(ids).filter(k => k !== target).map(k => `${labels[k]} = ${formatNum(vals[k])}`).join(', ');
    const steps = [
      { text: 'Gunakan rumus pengenceran.', formula: 'M₁V₁ = M₂V₂' },
      { text: `Diketahui ${diketahui}, dicari ${labels[target]}.` }
    ];
    let result;
    if (target === 'M1') {
      if (V1 === 0) { box2.innerHTML = '<div class="result-error">V₁ tidak boleh 0.</div>'; return; }
      const m2v2 = M2 * V2;
      result = m2v2 / V1;
      steps.push({ text: 'Kalikan M₂ dengan V₂ (ruas kanan) terlebih dahulu.', formula: `M₂V₂ = ${formatNum(M2)} × ${formatNum(V2)} = ${formatNum(m2v2)}` });
      steps.push({ text: 'Bagi dengan V₁ untuk mendapat M₁.', formula: `M₁ = ${formatNum(m2v2)} / ${formatNum(V1)} = ${formatNum(result)}` });
    }
    else if (target === 'V1') {
      if (M1 === 0) { box2.innerHTML = '<div class="result-error">M₁ tidak boleh 0.</div>'; return; }
      const m2v2 = M2 * V2;
      result = m2v2 / M1;
      steps.push({ text: 'Kalikan M₂ dengan V₂ (ruas kanan) terlebih dahulu.', formula: `M₂V₂ = ${formatNum(M2)} × ${formatNum(V2)} = ${formatNum(m2v2)}` });
      steps.push({ text: 'Bagi dengan M₁ untuk mendapat V₁.', formula: `V₁ = ${formatNum(m2v2)} / ${formatNum(M1)} = ${formatNum(result)}` });
    }
    else if (target === 'M2') {
      if (V2 === 0) { box2.innerHTML = '<div class="result-error">V₂ tidak boleh 0.</div>'; return; }
      const m1v1 = M1 * V1;
      result = m1v1 / V2;
      steps.push({ text: 'Kalikan M₁ dengan V₁ (ruas kiri) terlebih dahulu.', formula: `M₁V₁ = ${formatNum(M1)} × ${formatNum(V1)} = ${formatNum(m1v1)}` });
      steps.push({ text: 'Bagi dengan V₂ untuk mendapat M₂.', formula: `M₂ = ${formatNum(m1v1)} / ${formatNum(V2)} = ${formatNum(result)}` });
    }
    else {
      if (M2 === 0) { box2.innerHTML = '<div class="result-error">M₂ tidak boleh 0.</div>'; return; }
      const m1v1 = M1 * V1;
      result = m1v1 / M2;
      steps.push({ text: 'Kalikan M₁ dengan V₁ (ruas kiri) terlebih dahulu.', formula: `M₁V₁ = ${formatNum(M1)} × ${formatNum(V1)} = ${formatNum(m1v1)}` });
      steps.push({ text: 'Bagi dengan M₂ untuk mendapat V₂.', formula: `V₂ = ${formatNum(m1v1)} / ${formatNum(M2)} = ${formatNum(result)}` });
    }
    vals[target] = result;
    box2.innerHTML = `<div class="result-line">${labels[target]} = <b>${formatNum(result)}</b></div>`;
    addHistory(`M₁V₁=M₂V₂ (M₁=${formatNum(vals.M1)}, V₁=${formatNum(vals.V1)}, M₂=${formatNum(vals.M2)}, V₂=${formatNum(vals.V2)})`, `${labels[target]}=${formatNum(result)}`, 'Kimia · Konsentrasi');
    renderSteps('kk-steps', 'kk-steps-toggle', 'Cara Penyelesaian — Pengenceran', steps);
  }

  /* ---- pH Larutan ---- */
  function renderPhFields() {
    const val = document.getElementById('kp-select').value;
    const container = document.getElementById('kp-fields');
    let html = '';
    if (val === 'asam') {
      html = `
        <div class="formula-hint">pH = −log[H⁺]</div>
        <div class="field-label">Konsentrasi [H⁺] (mol/L)</div>
        <input id="kp-H" class="field-input" type="number" placeholder="cth: 0.001 atau 1e-3">
      `;
    } else {
      html = `
        <div class="formula-hint">pOH = −log[OH⁻], pH = 14 − pOH</div>
        <div class="field-label">Konsentrasi [OH⁻] (mol/L)</div>
        <input id="kp-OH" class="field-input" type="number" placeholder="cth: 0.0001 atau 1e-4">
      `;
    }
    container.innerHTML = html;
    document.getElementById('kp-result').classList.remove('show');
    document.getElementById('kp-steps').classList.remove('show');
    document.getElementById('kp-steps-toggle').classList.remove('show');
  }

  function solvePh() {
    const val = document.getElementById('kp-select').value;
    const box = document.getElementById('kp-result');
    box.classList.add('show');

    if (val === 'asam') {
      const H = parseFloat(document.getElementById('kp-H').value);
      if (isNaN(H) || H <= 0) { box.innerHTML = '<div class="result-error">Isi [H⁺] dengan bilangan positif.</div>'; return; }
      const pH = -Math.log10(H);
      const steps = [
        { text: 'Gunakan rumus pH untuk larutan asam.', formula: 'pH = −log[H⁺]' },
        { text: `Substitusikan [H⁺] = ${H}.`, formula: `pH = −log(${H})` },
        { text: 'Hasil akhir.', formula: `pH = ${formatNum(pH)}` }
      ];
      box.innerHTML = `<div class="result-line">pH = <b>${formatNum(pH)}</b></div>`;
      addHistory(`pH=−log[H⁺] ([H⁺]=${H})`, `pH=${formatNum(pH)}`, 'Kimia · pH');
      renderSteps('kp-steps', 'kp-steps-toggle', 'Cara Penyelesaian — pH Asam', steps);
      return;
    }

    const OH = parseFloat(document.getElementById('kp-OH').value);
    if (isNaN(OH) || OH <= 0) { box.innerHTML = '<div class="result-error">Isi [OH⁻] dengan bilangan positif.</div>'; return; }
    const pOH = -Math.log10(OH);
    const pH = 14 - pOH;
    const steps = [
      { text: 'Gunakan rumus pOH untuk larutan basa.', formula: 'pOH = −log[OH⁻]' },
      { text: `Substitusikan [OH⁻] = ${OH}.`, formula: `pOH = −log(${OH}) = ${formatNum(pOH)}` },
      { text: 'Hitung pH menggunakan hubungan pH + pOH = 14.', formula: `pH = 14 − pOH = 14 − ${formatNum(pOH)} = ${formatNum(pH)}` }
    ];
    box.innerHTML = `<div class="result-line">pOH = <b>${formatNum(pOH)}</b></div><div class="result-line">pH = <b>${formatNum(pH)}</b></div>`;
    addHistory(`pOH=−log[OH⁻] ([OH⁻]=${OH})`, `pH=${formatNum(pH)}`, 'Kimia · pH');
    renderSteps('kp-steps', 'kp-steps-toggle', 'Cara Penyelesaian — pH Basa', steps);
  }


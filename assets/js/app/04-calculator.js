/* CRTXMath — Kalkulator standar (layar, keypad, memori, konversi mata uang) */
  /* ===================== MODE: STANDAR (kalkulator ekspresi) ===================== */
  let expr = '';
  const expressionEl = document.getElementById('expression');
  const previewEl = document.getElementById('preview');

  function toEvalString(str) {
    return str.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
  }
  function formatNum(num) {
    if (!isFinite(num)) return 'Error';
    let s = parseFloat(num.toFixed(10)).toString();
    let parts = s.split('.');
    let intPart = Number(parts[0]).toLocaleString('id-ID');
    return parts.length > 1 ? intPart + ',' + parts[1] : intPart;
  }
  // Pilih simbol '=' kalau nilainya bilangan bulat bersih (setelah dibulatkan 10 desimal),
  // atau '≈' kalau memang hasil desimal/pendekatan.
  // Bungkus dengan kurung kalau negatif, supaya penulisan pangkat tidak ambigu (mis. (-8)² bukan -8²)
  function wrapNeg(num) {
    return num < 0 ? `(${formatNum(num)})` : formatNum(num);
  }
  function eqSym(num) {
    if (!isFinite(num)) return '≈';
    const rounded = parseFloat(num.toFixed(9));
    return Number.isInteger(rounded) ? '=' : '≈';
  }
  function computePreview() {
    if (expr.trim() === '') return null;
    try {
      const evalStr = toEvalString(expr);
      if (!/^[0-9+\-*/.() ]+$/.test(evalStr)) return null;
      if (/[+\-*/.]$/.test(evalStr.trim())) return null;
      const result = Function('"use strict"; return (' + evalStr + ')')();
      if (typeof result !== 'number' || isNaN(result)) return null;
      return result;
    } catch (e) { return null; }
  }
  function refreshDisplay() {
    expressionEl.textContent = expr === '' ? '0' : expr;
    const preview = computePreview();
    previewEl.textContent = preview !== null ? formatNum(preview) : '\u00A0';
  }
  function appendNum(n) { expr += n; refreshDisplay(); }
  function appendDot() {
    const lastNumMatch = expr.match(/([0-9]*\.?[0-9]*)$/);
    if (lastNumMatch && lastNumMatch[0].includes('.')) return;
    if (expr === '' || /[+\-×÷−]$/.test(expr)) expr += '0';
    expr += '.';
    refreshDisplay();
  }
  function appendOp(op) {
    if (expr === '' && op !== '−') return;
    if (/[+\-×÷−]$/.test(expr)) {
      expr = expr.slice(0, -1) + op;
    } else {
      expr += op;
    }
    refreshDisplay();
  }
  function appendPercent() {
    const match = expr.match(/(-?[0-9]*\.?[0-9]+)$/);
    if (!match) return;
    const val = parseFloat(match[1]) / 100;
    expr = expr.slice(0, match.index) + val.toString();
    refreshDisplay();
  }
  function toggleSign() {
    const match = expr.match(/(-?[0-9]*\.?[0-9]+)$/);
    if (!match) return;
    const val = match[1];
    const toggled = val.startsWith('-') ? val.slice(1) : '-' + val;
    expr = expr.slice(0, match.index) + toggled;
    refreshDisplay();
  }
  function backspace() { expr = expr.slice(0, -1); refreshDisplay(); }
  function clearAll() { expr = ''; refreshDisplay(); }
  function doEquals() {
    const result = computePreview();
    if (result === null) return;
    const resultStr = formatNum(result);
    addHistory(expr, resultStr, 'Standar');
    expr = resultStr.replace(/\./g, '').replace(',', '.');
    refreshDisplay();
  }
  function memClear() { memory = 0; }
  function memAdd() { const p = computePreview(); if (p !== null) memory += p; }
  function memSub() { const p = computePreview(); if (p !== null) memory -= p; }
  function memRecall() { expr += memory.toString(); refreshDisplay(); }

  /* ===================== MODE: KONVERSI MATA UANG ===================== */
  async function solveKonversiMataUang() {
    const apiKey = document.getElementById('cv-apikey').value.trim();
    const amount = parseFloat(document.getElementById('cv-amount').value);
    const from = document.getElementById('cv-from').value;
    const to = document.getElementById('cv-to').value;
    const box = document.getElementById('cv-result');
    box.classList.add('show');

    if (!apiKey) {
      box.innerHTML = '<div class="result-error">Isi API key dulu. Daftar gratis di <a href="https://www.exchangerate-api.com" target="_blank" style="color:#8ab4f8">exchangerate-api.com</a>, lalu tempel key-nya di kolom API Key.</div>';
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      box.innerHTML = '<div class="result-error">Isi jumlah yang valid (lebih besar dari 0).</div>';
      return;
    }
    if (from === to) {
      box.innerHTML = `<div class="result-line">${formatNum(amount)} ${from} = <b>${formatNum(amount)} ${to}</b></div><div class="result-line" style="color:#64748b">Mata uang asal dan tujuan sama.</div>`;
      return;
    }

    box.innerHTML = '<div class="result-line">Mengambil kurs terbaru…</div>';

    try {
      const url = `https://v6.exchangerate-api.com/v6/${apiKey}/pair/${from}/${to}/${amount}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.result !== 'success') {
        box.innerHTML = `<div class="result-error">Gagal mengambil kurs: ${data['error-type'] || 'API key tidak valid atau ada masalah lain.'}</div>`;
        return;
      }
      const rate = data.conversion_rate;
      const converted = data.conversion_result;
      box.innerHTML = `
        <div class="result-line">${formatNum(amount)} ${from} = <b>${formatNum(converted)} ${to}</b></div>
        <div class="result-line" style="color:#64748b">Kurs: 1 ${from} = ${formatNum(rate)} ${to}</div>
      `;
      addHistory(`${formatNum(amount)} ${from} → ${to}`, `${formatNum(converted)} ${to}`, 'Konversi Mata Uang');
    } catch (err) {
      box.innerHTML = '<div class="result-error">Gagal terhubung ke API. Pastikan file ini dibuka langsung di browser (bukan di preview/sandbox) dan API key sudah benar, lalu coba lagi.</div>';
    }
  }

  window.addEventListener('keydown', (e) => {
    if (currentModeName !== 'standar') return;
    if (e.key >= '0' && e.key <= '9') appendNum(e.key);
    else if (e.key === '.' || e.key === ',') appendDot();
    else if (e.key === '+') appendOp('+');
    else if (e.key === '-') appendOp('−');
    else if (e.key === '*') appendOp('×');
    else if (e.key === '/') { e.preventDefault(); appendOp('÷'); }
    else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); doEquals(); }
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 'Escape') clearAll();
    else if (e.key === '%') appendPercent();
  });

  refreshDisplay();


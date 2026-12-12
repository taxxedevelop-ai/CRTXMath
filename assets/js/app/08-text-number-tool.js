/* CRTXMath — Alat Teks↔Angka */
  /* ===================== MODE: TEKS ↔ ANGKA (TIK) ===================== */
  /* Rujukan: UTF-8 = RFC 3629, Base64/Base64URL = RFC 4648, UTF-16 surrogate = Unicode Standard (U+10000–U+10FFFF) */
  function taHex(n, w) { return n.toString(16).toUpperCase().padStart(w, '0'); }
  function taBytesToB64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s); }
  function taB64ToBytes(raw) {
    let s = raw.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) throw new Error('Ada karakter yang bukan Base64.');
    s = s.replace(/=+$/, '');
    if (s.length % 4 === 1) throw new Error('Panjang Base64 tidak valid.');
    return Array.from(atob(s + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
  }
  function taEncodeAll(text) {
    const cps = Array.from(text, c => c.codePointAt(0));
    const bytes = Array.from(new TextEncoder().encode(text));
    const units = []; for (let i = 0; i < text.length; i++) units.push(text.charCodeAt(i));
    const b64 = taBytesToB64(bytes);
    return { cps, bytes, units, b64, b64url: b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
      nonAscii: cps.filter(c => c > 127).length, wellFormed: typeof text.isWellFormed === 'function' ? text.isWellFormed() : true };
  }
  function taParseToText(fmt, raw) {
    const tok = raw.trim().split(/[\s,;:]+/).filter(Boolean);
    if (!tok.length) throw new Error('Masukan kosong.');
    if (fmt === 'cph' || fmt === 'cpd') {
      return tok.map(x => {
        let v;
        if (fmt === 'cph') { const m = /^(?:U\+|0x)?([0-9a-f]{1,6})$/i.exec(x); if (!m) throw new Error('"' + x + '" bukan code point heksadesimal.'); v = parseInt(m[1], 16); }
        else { if (!/^\d{1,7}$/.test(x)) throw new Error('"' + x + '" bukan code point desimal.'); v = parseInt(x, 10); }
        if (v > 0x10FFFF || (v >= 0xD800 && v <= 0xDFFF)) throw new Error('Code point ' + x + ' di luar rentang Unicode yang sah (maks U+10FFFF, bukan surrogate).');
        return String.fromCodePoint(v);
      }).join('');
    }
    let bytes;
    if (fmt === 'b64') bytes = taB64ToBytes(raw);
    else {
      let parts = fmt === 'hex' ? tok.map(x => x.replace(/^0x/i, '')) : tok;
      if (parts.length === 1 && fmt !== 'dec') {
        const w = fmt === 'bin' ? 8 : 2, p = parts[0];
        if (p.length > w) { if (p.length % w) throw new Error('Panjang deretan angka harus kelipatan ' + w + ' digit.'); parts = p.match(new RegExp('.{' + w + '}', 'g')); }
      }
      bytes = parts.map(x => {
        if (fmt === 'hex') { if (!/^[0-9a-f]{1,2}$/i.test(x)) throw new Error('"' + x + '" bukan byte heksadesimal (00–FF).'); return parseInt(x, 16); }
        if (fmt === 'bin') { if (!/^[01]{1,8}$/.test(x)) throw new Error('"' + x + '" bukan byte biner (maks 8 bit).'); return parseInt(x, 2); }
        if (!/^\d{1,3}$/.test(x) || +x > 255) throw new Error('"' + x + '" bukan byte desimal (0–255).');
        return parseInt(x, 10);
      });
    }
    try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(new Uint8Array(bytes)); }
    catch (e) { throw new Error('Urutan byte ini bukan UTF-8 yang valid.'); }
  }
  function taTab(w) { ['enc', 'dec'].forEach(k => { document.getElementById('ta-pane-' + k).classList.toggle('hidden', k !== w); document.getElementById('ta-t-' + k).classList.toggle('active', k === w); }); }
  function taCopyFallback(text, ok) { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) {} t.remove(); }
  function taCopy(text, btn) {
    const ok = () => { const o = btn.textContent; btn.textContent = 'Tersalin ✓'; setTimeout(() => { btn.textContent = o; }, 1200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, () => taCopyFallback(text, ok)); else taCopyFallback(text, ok);
  }
  function taRow(box, title, value) {
    const d = document.createElement('div'); d.className = 'ta-row';
    const h = document.createElement('h4'), s = document.createElement('span'), b = document.createElement('button'), c = document.createElement('code');
    s.textContent = title; b.type = 'button'; b.className = 'ta-mini'; b.textContent = 'Salin'; b.onclick = () => taCopy(value, b); c.textContent = value;
    h.appendChild(s); h.appendChild(b); d.appendChild(h); d.appendChild(c); box.appendChild(d);
  }
  function taEncode() {
    const text = document.getElementById('ta-input').value, box = document.getElementById('ta-result');
    box.replaceChildren(); box.classList.add('show');
    if (text === '') { box.innerHTML = '<div class="result-error">Ketik teks dulu.</div>'; return; }
    const sep = document.getElementById('ta-sep').value, r = taEncodeAll(text), j = a => a.join(sep);
    const info = document.createElement('div'); info.className = 'ta-note';
    info.textContent = r.cps.length + ' karakter (code point) · ' + r.units.length + ' unit UTF-16 · ' + r.bytes.length + ' byte UTF-8 · ' +
      (r.nonAscii ? r.nonAscii + ' karakter di luar ASCII (memakai 2–4 byte di UTF-8)' : 'seluruhnya ASCII (kode ASCII = byte UTF-8)') +
      (r.wellFormed ? '' : ' · PERHATIAN: ada surrogate yatim, UTF-8 menggantinya dengan U+FFFD');
    box.appendChild(info);
    taRow(box, 'Code point Unicode (U+)', j(r.cps.map(v => 'U+' + taHex(v, 4))));
    taRow(box, 'Code point desimal', j(r.cps));
    taRow(box, 'UTF-8 · heksadesimal', j(r.bytes.map(b => taHex(b, 2))));
    taRow(box, 'UTF-8 · desimal', j(r.bytes));
    taRow(box, 'UTF-8 · biner', j(r.bytes.map(b => b.toString(2).padStart(8, '0'))));
    taRow(box, 'UTF-16 · heksadesimal', j(r.units.map(u => taHex(u, 4))));
    taRow(box, 'Heksadesimal menyambung (UTF-8)', r.bytes.map(b => taHex(b, 2)).join(''));
    taRow(box, 'Base64 (RFC 4648)', r.b64);
    taRow(box, 'Base64URL tanpa padding (RFC 4648 §5)', r.b64url);
  }
  function taDecodeUi() {
    const box = document.getElementById('ta-dresult'); box.replaceChildren(); box.classList.add('show');
    try { const text = taParseToText(document.getElementById('ta-dfmt').value, document.getElementById('ta-dinput').value); taRow(box, 'Hasil teks (' + Array.from(text).length + ' karakter)', text); }
    catch (e) { const d = document.createElement('div'); d.className = 'result-error'; d.textContent = e.message; box.appendChild(d); }
  }


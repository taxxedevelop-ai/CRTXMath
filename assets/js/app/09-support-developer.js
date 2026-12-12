/* CRTXMath — Dukung Developer (ulasan, usul, Discord/GitHub) */
  /* ===================== DUKUNG DEVELOPER TEAM ===================== */
  const SUPPORT_CONFIG = { discordUrl: 'https://discord.gg/Bg8Y6NSKR', email: '', githubIssuesUrl: '' }; /* isi oleh developer: discordUrl (link undangan, mis. https://discord.gg/xxxx), email tujuan, dan/atau URL "…/issues/new" milik repo GitHub */
  const DK_KEY = 'crtxmath-feedback-v1';
  let dkRating = 0, dkReady = false;
  function dkLoad() { try { const v = JSON.parse(localStorage.getItem(DK_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function dkStore(a) { try { localStorage.setItem(DK_KEY, JSON.stringify(a.slice(0, 50))); return true; } catch (e) { return false; } }
  function dkStatus(msg, bad) { const s = document.getElementById('dk-status'); s.textContent = msg; s.style.color = bad ? '#f87171' : '#86efac'; }
  function dkStars(n) { n = Math.max(0, Math.min(5, n | 0)); return '★'.repeat(n) + '☆'.repeat(5 - n); }
  function dkPaintStars() { document.querySelectorAll('#dk-stars .dk-star').forEach((b, i) => b.classList.toggle('on', i < dkRating)); }
  function dkKindChange() { document.getElementById('dk-rate-wrap').classList.toggle('hidden', document.getElementById('dk-kind').value !== 'Ulasan'); }
  function dkInitUi() {
    if (!dkReady) {
      dkReady = true;
      const sel = document.getElementById('dk-mode');
      const add = t => { const o = document.createElement('option'); o.value = t; o.textContent = t; sel.appendChild(o); };
      add('Umum / seluruh aplikasi');
      Object.keys(modeLabels).forEach(k => { if (k !== 'dukung' && k !== 'home') add(modeLabels[k]); });
      const box = document.getElementById('dk-stars');
      for (let i = 1; i <= 5; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'dk-star'; b.textContent = '★'; b.setAttribute('aria-label', i + ' bintang'); b.onclick = () => { dkRating = dkRating === i ? 0 : i; dkPaintStars(); }; box.appendChild(b); }
      const dc = dkDiscordUrl();
      document.getElementById('dk-dc-card').classList.toggle('hidden', !dc);
      document.getElementById('dk-dc').classList.toggle('hidden', !dc);
      document.getElementById('dk-mail').classList.toggle('hidden', !SUPPORT_CONFIG.email);
      document.getElementById('dk-gh').classList.toggle('hidden', !SUPPORT_CONFIG.githubIssuesUrl);
    }
    dkKindChange(); dkRender();
  }
  function dkCollect() {
    const v = id => document.getElementById(id).value.trim(), kind = v('dk-kind');
    return { kind, mode: v('dk-mode'), rating: kind === 'Ulasan' ? dkRating : 0, title: v('dk-title'), msg: v('dk-msg'), contact: v('dk-contact'), at: new Date().toISOString() };
  }
  function dkFormat(e) {
    const lines = ['[CRTXMath v4.1.0 · Edisi ' + (window.crtxEdition ? window.crtxEdition() : 'Full') + ']', 'Jenis: ' + e.kind, 'Mode: ' + e.mode];
    if (e.rating) lines.push('Penilaian: ' + dkStars(e.rating) + ' (' + e.rating + '/5)');
    lines.push('Judul: ' + e.title, 'Waktu: ' + e.at, '', e.msg); if (e.contact) lines.push('', 'Kontak: ' + e.contact);
    return lines.join('\n');
  }
  function dkValid(e) { if (!e.title || !e.msg) { dkStatus('Isi judul dan pesan dulu.', true); return false; } return true; }
  function dkSave() {
    const e = dkCollect(); if (!dkValid(e)) return;
    const a = dkLoad(); a.unshift(e);
    if (dkStore(a)) { dkStatus('Tersimpan di perangkat ini. Pakai Salin, Unduh, atau Kirim untuk meneruskannya ke tim.'); dkRender(); }
    else dkStatus('Gagal menyimpan (penyimpanan browser tidak tersedia). Pakai Salin atau Unduh.', true);
  }
  function dkCopy() {
    const e = dkCollect(); if (!dkValid(e)) return;
    const txt = dkFormat(e), ok = () => dkStatus('Pesan disalin ke papan klip.');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => taCopyFallback(txt, ok)); else taCopyFallback(txt, ok);
  }
  function dkDownload() {
    const e = dkCollect(); if (!dkValid(e)) return;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dkFormat(e)], { type: 'text/plain;charset=utf-8' })); a.download = 'crtxmath-masukan.txt';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); dkStatus('File masukan diunduh.');
  }
  function dkDiscordUrl() { const u = String(SUPPORT_CONFIG.discordUrl || '').trim(); return /^https:\/\/(discord\.gg|(www\.)?discord\.com\/invite|discordapp\.com\/invite)\/[A-Za-z0-9-]+\/?$/.test(u) ? u : ''; }
  function dkOpenDiscord() { const u = dkDiscordUrl(); if (u) window.open(u, '_blank', 'noopener'); }
  function dkDiscord() {
    const e = dkCollect(); if (!dkValid(e) || !dkDiscordUrl()) return;
    const txt = dkFormat(e), go = () => { dkStatus('Pesan disalin. Tempel (paste) di kanal Discord yang terbuka.'); dkOpenDiscord(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(go, () => taCopyFallback(txt, go)); else taCopyFallback(txt, go);
  }
  function dkMail() {
    const e = dkCollect(); if (!dkValid(e) || !SUPPORT_CONFIG.email) return;
    location.href = 'mailto:' + SUPPORT_CONFIG.email + '?subject=' + encodeURIComponent('[CRTXMath] ' + e.kind + ': ' + e.title) + '&body=' + encodeURIComponent(dkFormat(e));
  }
  function dkGithub() {
    const e = dkCollect(); if (!dkValid(e) || !SUPPORT_CONFIG.githubIssuesUrl) return;
    const u = SUPPORT_CONFIG.githubIssuesUrl; window.open(u + (u.indexOf('?') > -1 ? '&' : '?') + 'title=' + encodeURIComponent('[' + e.kind + '] ' + e.title) + '&body=' + encodeURIComponent(dkFormat(e)), '_blank', 'noopener');
  }
  function dkRender() {
    const box = document.getElementById('dk-list'); box.replaceChildren(); const a = dkLoad();
    if (!a.length) { const p = document.createElement('div'); p.className = 'ta-note'; p.textContent = 'Belum ada masukan tersimpan.'; box.appendChild(p); return; }
    a.forEach((e, i) => {
      const d = document.createElement('div'), b = document.createElement('b'), t = document.createElement('div'), p = document.createElement('p'), x = document.createElement('button');
      d.className = 'dk-item'; b.textContent = String(e.kind) + ' · ' + String(e.mode) + (e.rating ? ' · ' + dkStars(e.rating) : '');
      t.textContent = String(e.title); p.textContent = String(e.msg); x.className = 'ta-mini'; x.style.marginTop = '6px'; x.textContent = 'Hapus';
      x.onclick = () => { const cur = dkLoad(); cur.splice(i, 1); dkStore(cur); dkRender(); };
      d.appendChild(b); d.appendChild(t); d.appendChild(p); d.appendChild(x); box.appendChild(d);
    });
  }


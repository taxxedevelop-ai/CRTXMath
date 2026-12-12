/* ===================== CRTX EXT: Jam Realtime · FPS · Pengaturan · Kontrol Animasi ===================== */
(function () {
  'use strict';
  var APP_VERSION = '4.1.0', APP_BUILD = '2026-12-11';
  var APP_UPDATE_URL = ''; /* opsional: isi dengan URL JSON {"version":"x.y.z","notes":"..."} untuk cek pembaruan online */
  var HUD_KEY = 'crtxmath-hud-v1', MOTION_KEY = 'crtxmath-motion-mode', ANIM_KEY = 'crtxmath-anim-enabled', CHECK_KEY = 'crtxmath-last-version-check';
  var CHANGELOG = [
    'Baru: dropdown bertema kaca (glass) di semua menu pilihan',
    'Baru: mode tampilan Otomatis / Desktop / Android (HP)',
    'Baru: Dukung Developer Team (ulasan, usul rumus, usul UI)',
    'Baru: pilihan Edisi Full / Standar di Pengaturan',
    'Baru: alat Teks ↔ Angka (Unicode, UTF-8, UTF-16, Base64) di TIK',
    'Loading screen galaxy saat aplikasi dibuka',
    'Jam realtime multi-negara + penghitung FPS',
    'Panel Pengaturan: jam, cek versi, kontrol animasi',
    'Mode animasi Penuh / Hemat / Mati total'
  ];

  /* [kota, zona IANA, singkatan (opsional)] */
  var ZONES = [
    { c: 'Indonesia', k: 'ID', v: [
      ['Jakarta', 'Asia/Jakarta', 'WIB'], ['Surabaya', 'Asia/Jakarta', 'WIB'], ['Bandung', 'Asia/Jakarta', 'WIB'], ['Medan', 'Asia/Jakarta', 'WIB'],
      ['Semarang', 'Asia/Jakarta', 'WIB'], ['Yogyakarta', 'Asia/Jakarta', 'WIB'], ['Palembang', 'Asia/Jakarta', 'WIB'],
      ['Denpasar', 'Asia/Makassar', 'WITA'], ['Makassar', 'Asia/Makassar', 'WITA'], ['Balikpapan', 'Asia/Makassar', 'WITA'], ['Mataram', 'Asia/Makassar', 'WITA'],
      ['Jayapura', 'Asia/Jayapura', 'WIT'], ['Ambon', 'Asia/Jayapura', 'WIT']] },
    { c: 'Malaysia', k: 'MY', v: [['Kuala Lumpur', 'Asia/Kuala_Lumpur']] },
    { c: 'Singapura', k: 'SG', v: [['Singapura', 'Asia/Singapore']] },
    { c: 'Thailand', k: 'TH', v: [['Bangkok', 'Asia/Bangkok']] },
    { c: 'Vietnam', k: 'VN', v: [['Hanoi', 'Asia/Ho_Chi_Minh']] },
    { c: 'Filipina', k: 'PH', v: [['Manila', 'Asia/Manila']] },
    { c: 'Jepang', k: 'JP', v: [['Hokkaido (Sapporo)', 'Asia/Tokyo', 'JST'], ['Tohoku (Sendai)', 'Asia/Tokyo', 'JST'], ['Kanto (Tokyo)', 'Asia/Tokyo', 'JST'], ['Chubu (Nagoya)', 'Asia/Tokyo', 'JST'], ['Kansai/Kinki (Osaka)', 'Asia/Tokyo', 'JST'], ['Chugoku (Hiroshima)', 'Asia/Tokyo', 'JST'], ['Shikoku (Matsuyama)', 'Asia/Tokyo', 'JST']] },
    { c: 'Korea Selatan', k: 'KR', v: [['Seoul', 'Asia/Seoul']] },
    { c: 'Tiongkok', k: 'CN', v: [['Beijing', 'Asia/Shanghai'], ['Hong Kong', 'Asia/Hong_Kong']] },
    { c: 'India', k: 'IN', v: [['New Delhi', 'Asia/Kolkata']] },
    { c: 'Uni Emirat Arab', k: 'AE', v: [['Dubai', 'Asia/Dubai']] },
    { c: 'Arab Saudi', k: 'SA', v: [['Mekkah', 'Asia/Riyadh'], ['Riyadh', 'Asia/Riyadh']] },
    { c: 'Turki', k: 'TR', v: [['Istanbul', 'Europe/Istanbul']] },
    { c: 'Mesir', k: 'EG', v: [['Kairo', 'Africa/Cairo']] },
    { c: 'Afrika Selatan', k: 'ZA', v: [['Johannesburg', 'Africa/Johannesburg']] },
    { c: 'Rusia', k: 'RU', v: [['Moskow', 'Europe/Moscow']] },
    { c: 'Inggris', k: 'GB', v: [['London', 'Europe/London']] },
    { c: 'Prancis', k: 'FR', v: [['Paris', 'Europe/Paris']] },
    { c: 'Jerman', k: 'DE', v: [['Berlin', 'Europe/Berlin']] },
    { c: 'Belanda', k: 'NL', v: [['Amsterdam', 'Europe/Amsterdam']] },
    { c: 'Amerika Serikat', k: 'US', v: [['New York', 'America/New_York'], ['Chicago', 'America/Chicago'], ['Denver', 'America/Denver'], ['Los Angeles', 'America/Los_Angeles'], ['Honolulu', 'Pacific/Honolulu']] },
    { c: 'Kanada', k: 'CA', v: [['Toronto', 'America/Toronto'], ['Vancouver', 'America/Vancouver']] },
    { c: 'Brasil', k: 'BR', v: [['São Paulo', 'America/Sao_Paulo']] },
    { c: 'Australia', k: 'AU', v: [['Sydney', 'Australia/Sydney'], ['Perth', 'Australia/Perth']] },
    { c: 'Selandia Baru', k: 'NZ', v: [['Auckland', 'Pacific/Auckland']] }
  ];

  /* Edisi: Full = semua mode; Standar = mode pelajaran inti (daftar di ED_HIDDEN disembunyikan) */
  var LAY_KEY = 'crtxmath-layout', layoutMode = 'auto';
  try { layoutMode = localStorage.getItem(LAY_KEY) || 'auto'; } catch (e) {}
  if (layoutMode !== 'desktop' && layoutMode !== 'mobile') layoutMode = 'auto';
  function setLayout(l) { layoutMode = l; try { localStorage.setItem(LAY_KEY, l); } catch (e) {} if (window.crtxApplyLayout) window.crtxApplyLayout(l); syncSettingsUi(); }
  var ED_KEY = 'crtxmath-edition', ED_HIDDEN = ['editorkode', 'analisisdata', 'keamanansiber', 'konversi', 'notes'];
  var edition = 'full';
  try { edition = localStorage.getItem(ED_KEY) === 'standard' ? 'standard' : 'full'; } catch (e) {}
  var _origSwitchMode = window.switchMode;
  window.switchMode = function (m) { if (edition === 'standard' && ED_HIDDEN.indexOf(m) > -1) m = 'home'; return _origSwitchMode(m); };
  window.crtxEdition = function () { return edition === 'standard' ? 'Standar' : 'Full'; };
  function applyEdition() {
    var std = edition === 'standard';
    ED_HIDDEN.forEach(function (m) {
      Array.prototype.forEach.call(document.querySelectorAll('.mode-item[data-mode="' + m + '"]'), function (b) { b.classList.toggle('ed-hide', std); });
    });
    var tn = document.getElementById('tab-notes'); if (tn) tn.classList.toggle('ed-hide', std);
    if (std && ED_HIDDEN.indexOf(currentModeName) > -1) window.switchMode('home');
  }
  function setEdition(ed, preset) {
    edition = ed === 'standard' ? 'standard' : 'full';
    try { localStorage.setItem(ED_KEY, edition); } catch (e) {}
    if (preset) { applyMotion(edition === 'standard' ? 'lite' : 'full', true); st.loader = edition !== 'standard'; save(); }
    applyEdition(); syncSettingsUi();
  }
  var DEFAULTS = { zone: { c: 'Indonesia', city: 'Jakarta', tz: 'Asia/Jakarta', abbr: 'WIB' }, auto: false, h24: true, seconds: true, date: true, showClock: true, showFps: true, loader: true, glassSelect: true };
  var st = load();
  var motion = 'full';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function load() {
    var o = {};
    try { o = JSON.parse(localStorage.getItem(HUD_KEY) || '{}') || {}; } catch (e) {}
    var s = {}; for (var k in DEFAULTS) s[k] = (o[k] === undefined ? DEFAULTS[k] : o[k]);
    return s;
  }
  function save() { try { localStorage.setItem(HUD_KEY, JSON.stringify(st)); } catch (e) {} }
  function localTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } }
  function curTz() { return st.auto ? localTz() : st.zone.tz; }

  /* ---------- Format waktu ---------- */
  var cache = {};
  function dtf(tz, key, opts, loc) {
    var id = tz + '|' + key;
    if (!cache[id]) {
      try { cache[id] = new Intl.DateTimeFormat(loc || 'en-US', Object.assign({ timeZone: tz }, opts)); }
      catch (e) { cache[id] = new Intl.DateTimeFormat(loc || 'en-US', opts); }
    }
    return cache[id];
  }
  function pick(parts, type) { for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value; return ''; }
  function timeStr(tz, d, withSec, h24) {
    var o = { hour: h24 ? '2-digit' : 'numeric', minute: '2-digit', hourCycle: h24 ? 'h23' : 'h12' };
    if (withSec) o.second = '2-digit';
    var p = dtf(tz, 't' + withSec + h24, o).formatToParts(d);
    var h = pick(p, 'hour'); if (h24 && h.length < 2) h = '0' + h;
    if (h24 && h === '24') h = '00';
    var s = h + ':' + pick(p, 'minute') + (withSec ? ':' + pick(p, 'second') : '');
    if (!h24) s += ' ' + pick(p, 'dayPeriod');
    return s;
  }
  function dateStr(tz, d) { return dtf(tz, 'd', { weekday: 'short', day: 'numeric', month: 'short' }, 'id-ID').format(d); }
  function longDateStr(tz, d) { return dtf(tz, 'ld', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, 'id-ID').format(d); }
  function offsetStr(tz, d) {
    try { var p = dtf(tz, 'o', { timeZoneName: 'shortOffset' }).formatToParts(d); return pick(p, 'timeZoneName').replace('GMT', 'UTC') || 'UTC'; }
    catch (e) { return 'UTC'; }
  }
  function zoneLabel(d) {
    if (st.auto) return offsetStr(localTz(), d);
    return st.zone.abbr || offsetStr(st.zone.tz, d);
  }
  function placeLabel() { return st.auto ? 'Perangkat · ' + localTz().replace(/_/g, ' ') : st.zone.city + ', ' + st.zone.c; }

  /* ---------- HUD ---------- */
  var hud = document.createElement('div');
  hud.id = 'crtx-hud';
  hud.innerHTML =
    '<button type="button" class="hud-pill hud-clock" id="hud-clock" aria-haspopup="dialog" aria-label="Pilih zona waktu">' +
    '<span class="hud-dt" id="hud-dt"></span><span class="hud-tm" id="hud-tm">--:--:--</span><span class="hud-zn" id="hud-zn"></span><span class="hud-ct" id="hud-ct"></span></button>' +
    '<span class="hud-pill hud-fps idle" id="hud-fps" title="Frame per detik halaman"><small>FPS</small><b id="hud-fpsv">--</b></span>' +
    '<button type="button" class="hud-gear" id="hud-gear" aria-label="Buka pengaturan" title="Pengaturan">⚙️</button>';
  document.body.appendChild(hud);

  var timer = 0;
  function renderClock() {
    var d = new Date(), tz = curTz();
    $('#hud-tm').textContent = timeStr(tz, d, st.seconds, st.h24);
    $('#hud-zn').textContent = zoneLabel(d);
    $('#hud-ct').textContent = st.auto ? '· Auto' : '· ' + st.zone.city;
    $('#hud-dt').textContent = dateStr(tz, d);
    $('#hud-dt').hidden = !st.date;
    $('#hud-clock').title = placeLabel() + ' — klik untuk ganti zona';
    var pv = $('#cs-pv-t'); if (pv) {
      pv.textContent = timeStr(tz, d, true, st.h24);
      $('#cs-pv-z').textContent = placeLabel() + ' · ' + zoneLabel(d) + ' (' + offsetStr(tz, d) + ')';
      $('#cs-pv-d').textContent = longDateStr(tz, d);
    }
  }
  function tick() {
    clearTimeout(timer);
    if (!st.showClock) return;
    renderClock();
    var n = Date.now(), step = (st.seconds || $('#crtx-settings.open')) ? 1000 : 60000;
    timer = setTimeout(tick, step - (n % step) + 8);
  }
  function applyHudVisibility() {
    document.documentElement.classList.toggle('gsel-off', !st.glassSelect);
    $('#hud-clock').hidden = !st.showClock;
    $('#hud-fps').hidden = !st.showFps;
    tick(); fpsSync();
  }

  /* ---------- FPS ---------- */
  var fpsRaf = 0, fpsN = 0, fpsT = 0;
  function paintFps(v) {
    var box = $('#hud-fps'), b = $('#hud-fpsv');
    if (v === null) { b.textContent = '--'; box.className = 'hud-pill hud-fps idle'; box.title = 'FPS dimatikan karena Mode Animasi: Mati total'; return; }
    b.textContent = v; box.className = 'hud-pill hud-fps ' + (v >= 50 ? 'good' : v >= 30 ? 'warn' : 'bad'); box.title = 'Frame per detik halaman';
  }
  function fpsLoop(ts) {
    fpsN++; if (!fpsT) fpsT = ts;
    var dt = ts - fpsT;
    if (dt >= 500) { paintFps(Math.round(fpsN * 1000 / dt)); fpsN = 0; fpsT = ts; }
    fpsRaf = requestAnimationFrame(fpsLoop);
  }
  function fpsSync() {
    var run = st.showFps && motion !== 'off';
    if (run && !fpsRaf) { fpsN = 0; fpsT = 0; fpsRaf = requestAnimationFrame(fpsLoop); }
    if (!run && fpsRaf) { cancelAnimationFrame(fpsRaf); fpsRaf = 0; }
    if (!run && st.showFps) paintFps(null);
  }

  /* ---------- Pemilih zona waktu ---------- */
  var zp = document.createElement('div');
  zp.id = 'crtx-zones'; zp.setAttribute('role', 'dialog'); zp.setAttribute('aria-label', 'Pilih zona waktu');
  zp.innerHTML =
    '<div class="cz-head"><div class="cz-title"><span>🌍 Pilih Zona Waktu</span><button type="button" data-z="close" aria-label="Tutup">✕</button></div>' +
    '<input type="search" id="cz-q" placeholder="Cari negara atau kota…" autocomplete="off"></div><div class="cz-list" id="cz-list"></div>';
  document.body.appendChild(zp);
  var expanded = {}, zTimer = 0;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderZones() {
    var q = $('#cz-q').value.trim().toLowerCase(), d = new Date(), out = '';
    if (!q || 'otomatis perangkat'.indexOf(q) > -1) {
      out += '<button type="button" class="cz-auto' + (st.auto ? ' sel' : '') + '" data-auto="1"><span>📍 Otomatis (zona perangkat)<br><small style="color:#7c8bad">' + esc(localTz().replace(/_/g, ' ')) + '</small></span><span class="cz-t">' + timeStr(localTz(), d, false, st.h24) + '</span></button>';
    }
    var any = false;
    ZONES.forEach(function (z, zi) {
      var countryHit = !q || z.c.toLowerCase().indexOf(q) > -1;
      var cities = z.v.filter(function (v) { return countryHit || v[0].toLowerCase().indexOf(q) > -1; });
      if (!cities.length) return;
      any = true;
      var open = q ? true : !!expanded[z.c];
      out += '<button type="button" class="cz-country' + (open ? ' open' : '') + '" data-c="' + zi + '"><span><span class="cz-code">' + z.k + '</span>' + esc(z.c) + ' <small>· ' + z.v.length + ' kota</small></span><span class="cz-chev">›</span></button>';
      if (open) cities.forEach(function (v) {
        var ci = z.v.indexOf(v), sel = !st.auto && st.zone.c === z.c && st.zone.city === v[0];
        out += '<button type="button" class="cz-city' + (sel ? ' sel' : '') + '" data-z="' + zi + '" data-i="' + ci + '"><span>' + esc(v[0]) + (v[2] ? ' <small style="color:#7c8bad">' + v[2] + '</small>' : '') + '</span><span class="cz-t">' + timeStr(v[1], d, false, st.h24) + '</span></button>';
      });
    });
    if (!any && out.indexOf('cz-auto') < 0) out = '<div class="cz-empty">Tidak ada hasil untuk “' + esc(q) + '”.</div>';
    $('#cz-list').innerHTML = out;
  }
  function openZones() {
    if (!st.auto) expanded[st.zone.c] = true;
    $('#cz-q').value = ''; renderZones();
    zp.classList.toggle('cz-center', cs.classList.contains('open'));
    zp.classList.add('open');
    clearInterval(zTimer); zTimer = setInterval(renderZones, 20000);
  }
  function closeZones() { zp.classList.remove('open'); clearInterval(zTimer); }
  function chooseZone(zi, ci) {
    var z = ZONES[zi], v = z.v[ci];
    st.auto = false; st.zone = { c: z.c, city: v[0], tz: v[1], abbr: v[2] || '' };
    save(); tick(); syncSettingsUi(); closeZones();
  }
  zp.addEventListener('click', function (e) {
    e.stopPropagation(); /* render ulang melepas target dari DOM; jangan sampai dianggap klik di luar */
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.z === 'close') return closeZones();
    if (b.dataset.auto) { st.auto = true; save(); tick(); syncSettingsUi(); return closeZones(); }
    if (b.dataset.c !== undefined) { var c = ZONES[+b.dataset.c].c; expanded[c] = !expanded[c]; return renderZones(); }
    if (b.dataset.i !== undefined) chooseZone(+b.dataset.z, +b.dataset.i);
  });
  $('#cz-q', zp).addEventListener('input', renderZones);
  $('#hud-clock').addEventListener('click', function (e) { e.stopPropagation(); zp.classList.contains('open') ? closeZones() : openZones(); });
  document.addEventListener('click', function (e) { if (zp.classList.contains('open') && !zp.contains(e.target) && !e.target.closest('#hud-clock') && !e.target.closest('[data-act="zone"]')) closeZones(); });

  /* ---------- Kontrol animasi ---------- */
  function applyMotion(mode, persist) {
    motion = mode;
    document.body.classList.toggle('motion-off', mode === 'off');
    document.body.classList.toggle('motion-lite', mode === 'lite');
    if (persist) { try { localStorage.setItem(MOTION_KEY, mode); localStorage.setItem(ANIM_KEY, mode === 'off' ? '0' : '1'); } catch (e) {} }
    if (typeof window.applyAnimSetting === 'function') window.applyAnimSetting(mode !== 'off');
    fpsSync(); syncSettingsUi();
  }
  window.toggleAnimasi = function () { applyMotion(motion === 'off' ? 'full' : 'off', true); };
  window.setCrtxMotion = function (m) { applyMotion(m, true); };
  function initMotion() {
    var m = '';
    try { m = localStorage.getItem(MOTION_KEY) || ''; if (!m) { var a = localStorage.getItem(ANIM_KEY); m = a === '0' ? 'off' : (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'lite' : 'full'); } } catch (e) { m = 'full'; }
    if (m !== 'full' && m !== 'lite' && m !== 'off') m = 'full';
    applyMotion(m, false);
  }

  /* ---------- Modal Pengaturan ---------- */
  var cs = document.createElement('div');
  cs.id = 'crtx-settings';
  cs.setAttribute('role', 'dialog'); cs.setAttribute('aria-modal', 'true'); cs.setAttribute('aria-labelledby', 'cs-title');
  function sw(key, title, desc) {
    return '<label class="cs-row"><span><b>' + title + '</b><small>' + desc + '</small></span><input type="checkbox" class="cs-sw" data-k="' + key + '"></label>';
  }
  function modeBtn(m, icon, title, desc) {
    return '<button type="button" class="cs-mode" data-m="' + m + '"><span class="mi">' + icon + '</span><span><b>' + title + '</b><small>' + desc + '</small></span></button>';
  }
  cs.innerHTML =
    '<div class="cs-card">' +
    '<div class="cs-head"><div><div class="cs-kicker">CRTXMATH</div><h2 id="cs-title">Pengaturan</h2></div><button type="button" class="cs-x" data-act="close" aria-label="Tutup">✕</button></div>' +
    '<div class="cs-tabs"><button type="button" class="cs-tab active" data-tab="jam">🕒 Jam</button><button type="button" class="cs-tab" data-tab="versi">ℹ️ Versi</button><button type="button" class="cs-tab" data-tab="tampilan">📱 Tampilan</button><button type="button" class="cs-tab" data-tab="edisi">🧩 Edisi</button><button type="button" class="cs-tab" data-tab="kontrol">🎛️ Kontrol</button></div>' +
    '<div class="cs-body">' +
    /* JAM */
    '<div class="cs-pane active" data-pane="jam">' +
    '<div class="cs-preview"><div class="pv-t" id="cs-pv-t">--:--:--</div><div class="pv-z" id="cs-pv-z"></div><div class="pv-d" id="cs-pv-d"></div></div>' +
    '<div class="cs-row static"><span><b>Zona waktu</b><small id="cs-zone-now"></small></span><button type="button" class="cs-btn" data-act="zone">Ubah</button></div>' +
    sw('showClock', 'Tampilkan jam', 'Jam realtime di pojok kanan bawah.') +
    sw('h24', 'Format 24 jam', 'Matikan untuk format AM/PM.') +
    sw('seconds', 'Tampilkan detik', 'Matikan agar jam hanya diperbarui tiap menit (lebih hemat).') +
    sw('date', 'Tampilkan tanggal', 'Hari dan tanggal di samping jam (disembunyikan otomatis di layar kecil).') +
    sw('showFps', 'Tampilkan FPS', 'Indikator frame per detik. Hijau ≥ 50, kuning ≥ 30, merah di bawahnya.') +
    '</div>' +
    /* VERSI */
    '<div class="cs-pane" data-pane="versi">' +
    '<div class="cs-ver"><div class="vlogo"></div><div><b>CRTXMath v' + APP_VERSION + '</b><small>Build ' + APP_BUILD + '</small></div></div>' +
    '<div class="cs-actions"><button type="button" class="cs-btn" id="cs-check" data-act="check">Cek versi</button></div>' +
    '<div class="cs-result" id="cs-result"></div>' +
    '<div class="cs-h">Yang baru di versi ini</div><ul class="cs-log">' + CHANGELOG.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
    '<div class="cs-h">Info perangkat</div><div class="cs-kv" id="cs-env"></div>' +
    '</div>' +
    /* TAMPILAN */
    '<div class="cs-pane" data-pane="tampilan">' +
    '<div class="cs-h" style="margin-top:4px">Mode tampilan</div><div class="cs-modes">' +
    '<button type="button" class="cs-mode" data-lay="auto"><span class="mi">🔄</span><span><b>Otomatis</b><small>Memakai tata letak HP bila layar sempit (≤ 820 px), selain itu desktop.</small></span></button>' +
    '<button type="button" class="cs-mode" data-lay="mobile"><span class="mi">📱</span><span><b>Android / HP</b><small>Bar atas dua baris dengan tab yang bisa digeser, tombol besar, dialog dari bawah, jam kecil. Di layar lebar, halaman dibatasi selebar HP.</small></span></button>' +
    '<button type="button" class="cs-mode" data-lay="desktop"><span class="mi">🖥️</span><span><b>Desktop</b><small>Tata letak lebar penuh. Di HP, halaman dirender selebar 1100 px lalu diperkecil.</small></span></button>' +
    '</div>' +
    '<div class="cs-h">Menu pilihan (dropdown)</div>' +
    sw('glassSelect', 'Dropdown tema kaca', 'Menu pilihan tampil sebagai kaca transparan. Matikan untuk memakai menu bawaan Android/browser.') +
    '</div>' +
    /* EDISI */

    '<div class="cs-pane" data-pane="edisi">' +
    '<div class="cs-h" style="margin-top:4px">Pilih edisi</div><div class="cs-modes">' +
    '<button type="button" class="cs-mode" data-ed="full"><span class="mi">🌌</span><span><b>Full</b><small>Semua mode: Catatan terenkripsi, Editor Kode, Analisis Data &amp; AI, Keamanan Siber, Konversi Mata Uang, plus animasi penuh dan loading galaxy.</small></span></button>' +
    '<button type="button" class="cs-mode" data-ed="standard"><span class="mi">📘</span><span><b>Standar</b><small>Fokus mode pelajaran inti. Menyembunyikan lima mode tambahan di atas; animasi Hemat dan tanpa loading galaxy.</small></span></button>' +
    '</div>' +
    '<div class="cs-h">Catatan</div><div class="cs-result show info">Memilih edisi mengatur ulang mode animasi dan loading screen ke bawaan edisi itu. Data Catatan tidak dihapus saat disembunyikan.</div>' +
    '</div>' +
    /* KONTROL */
    '<div class="cs-pane" data-pane="kontrol">' +
    '<div class="cs-h" style="margin-top:4px">Mode animasi</div><div class="cs-modes">' +
    modeBtn('full', '✨', 'Penuh', 'Semua animasi aktif: planet &amp; bintang latar, transisi, efek kaca.') +
    modeBtn('lite', '🍃', 'Hemat', 'Latar 30 fps, tanpa efek blur berat, animasi dekoratif dijeda. Tampilan tetap utuh.') +
    modeBtn('off', '⛔', 'Mati total', 'Semua gerakan dihapus: latar kanvas, transisi, loading galaxy, dan hitung FPS berhenti. Paling ringan.') +
    '</div>' +
    '<div class="cs-h">Saat membuka aplikasi</div>' +
    sw('loader', 'Loading screen galaxy', 'Tampilkan animasi galaxy tiap aplikasi dibuka (otomatis dilewati pada Mati total).') +
    '<div class="cs-actions"><button type="button" class="cs-btn ghost" data-act="preview">▶ Lihat loading screen</button><button type="button" class="cs-btn danger" data-act="reset">Reset pengaturan</button></div>' +
    '</div>' +
    '</div></div>';
  document.body.appendChild(cs);

  function syncSettingsUi() {
    $$('.cs-sw', cs).forEach(function (i) { i.checked = !!st[i.dataset.k]; });
    var ld = $('.cs-sw[data-k="loader"]', cs); if (ld) ld.disabled = motion === 'off';
    $$('.cs-mode', cs).forEach(function (b) { b.classList.toggle('active', b.dataset.m ? b.dataset.m === motion : b.dataset.ed ? b.dataset.ed === edition : b.dataset.lay === layoutMode); });
    var zn = $('#cs-zone-now'); if (zn) zn.textContent = placeLabel();
    if (cs.classList.contains('open')) renderClock();
  }
  function showTab(name) {
    $$('.cs-tab', cs).forEach(function (t) { t.classList.toggle('active', t.dataset.tab === name); });
    $$('.cs-pane', cs).forEach(function (p) { p.classList.toggle('active', p.dataset.pane === name); });
  }
  function openSettings(tab) {
    showTab(tab || 'jam'); syncSettingsUi(); fillEnv();
    cs.classList.add('open'); tick();
  }
  function closeSettings() { cs.classList.remove('open'); closeZones(); tick(); }
  window.openCrtxSettings = openSettings;

  function fillEnv() {
    var ua = navigator.userAgent, br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    var rows = [['Browser', br], ['Koneksi', navigator.onLine ? 'Online' : 'Offline'], ['Zona perangkat', localTz().replace(/_/g, ' ')], ['Mode animasi', { full: 'Penuh', lite: 'Hemat', off: 'Mati total' }[motion]], ['Edisi', edition === 'standard' ? 'Standar' : 'Full'], ['Tampilan', { auto: 'Otomatis', mobile: 'Android / HP', desktop: 'Desktop' }[layoutMode]]];
    $('#cs-env').innerHTML = rows.map(function (r) { return '<span>' + r[0] + '</span><span>' + esc(r[1]) + '</span>'; }).join('');
  }

  function cmpVer(a, b) {
    var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (var i = 0; i < 3; i++) { var d = (x[i] || 0) - (y[i] || 0); if (d) return d; }
    return 0;
  }
  function checkVersion() {
    var btn = $('#cs-check'), box = $('#cs-result');
    btn.disabled = true; btn.textContent = 'Memeriksa…';
    box.className = 'cs-result'; box.innerHTML = '';
    var now = new Date();
    function done(cls, html) {
      btn.disabled = false; btn.textContent = 'Cek versi';
      var prev = ''; try { prev = localStorage.getItem(CHECK_KEY) || ''; localStorage.setItem(CHECK_KEY, now.toISOString()); } catch (e) {}
      box.className = 'cs-result show ' + cls;
      box.innerHTML = html + '<div class="cs-kv" style="margin-top:10px"><span>Versi terpasang</span><span>v' + APP_VERSION + '</span><span>Build</span><span>' + APP_BUILD + '</span><span>Dicek sekarang</span><span>' + esc(timeStr(curTz(), now, true, st.h24)) + ' ' + esc(zoneLabel(now)) + '</span>' +
        (prev ? '<span>Pengecekan sebelumnya</span><span>' + esc(dateStr(curTz(), new Date(prev)) + ' ' + timeStr(curTz(), new Date(prev), false, st.h24)) + '</span>' : '') + '</div>';
    }
    if (!APP_UPDATE_URL) {
      setTimeout(function () { done('ok', '✅ <b>Anda memakai versi terbaru yang ada di file ini.</b><br>Aplikasi berjalan lokal tanpa server, jadi pembaruan didapat dengan mengganti file HTML-nya.'); }, 650);
      return;
    }
    fetch(APP_UPDATE_URL, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
      if (cmpVer(j.version, APP_VERSION) > 0) done('new', '⬆️ <b>Versi baru tersedia: v' + esc(j.version) + '</b>' + (j.notes ? '<br>' + esc(j.notes) : ''));
      else done('ok', '✅ <b>Anda sudah memakai versi terbaru.</b>');
    }).catch(function () { done('info', '⚠️ Tidak bisa menghubungi server pembaruan. Periksa koneksi internet lalu coba lagi.'); });
  }

  cs.addEventListener('click', function (e) {
    if (e.target === cs) return closeSettings();
    var t = e.target.closest('[data-tab]'); if (t) return showTab(t.dataset.tab);
    var ly = e.target.closest('[data-lay]'); if (ly) return setLayout(ly.dataset.lay);
    var ed = e.target.closest('[data-ed]'); if (ed) return setEdition(ed.dataset.ed, true);
    var m = e.target.closest('[data-m]'); if (m) return applyMotion(m.dataset.m, true);
    var a = e.target.closest('[data-act]'); if (!a) return;
    var act = a.dataset.act;
    if (act === 'close') closeSettings();
    else if (act === 'zone') { zp.classList.contains('open') ? closeZones() : openZones(); }
    else if (act === 'check') checkVersion();
    else if (act === 'preview') { closeSettings(); try { sessionStorage.setItem('crtx-force-loader', '1'); } catch (er) {} location.reload(); }
    else if (act === 'reset') {
      /* konfirmasi dua langkah di tombol (confirm() bawaan sering diblokir di iframe/pratinjau) */
      if (!a.dataset.armed) {
        a.dataset.armed = '1'; a.textContent = 'Yakin? Klik lagi';
        clearTimeout(a._t); a._t = setTimeout(function () { delete a.dataset.armed; a.textContent = 'Reset pengaturan'; }, 4000);
        return;
      }
      clearTimeout(a._t); delete a.dataset.armed;
      try { localStorage.removeItem(HUD_KEY); localStorage.removeItem(MOTION_KEY); localStorage.removeItem(ANIM_KEY); localStorage.removeItem(CHECK_KEY); localStorage.removeItem(ED_KEY); localStorage.removeItem(LAY_KEY); } catch (er) {} layoutMode = 'auto'; if (window.crtxApplyLayout) window.crtxApplyLayout('auto'); edition = 'full'; applyEdition();
      st = load(); expanded = {}; applyMotion('full', true); applyHudVisibility(); syncSettingsUi(); renderClock();
      a.textContent = 'Sudah direset ✓';
      a._t = setTimeout(function () { a.textContent = 'Reset pengaturan'; }, 2200);
    }
  });
  cs.addEventListener('change', function (e) {
    var i = e.target.closest('.cs-sw'); if (!i) return;
    st[i.dataset.k] = i.checked; save();
    if (i.dataset.k === 'showClock' || i.dataset.k === 'showFps' || i.dataset.k === 'glassSelect') applyHudVisibility(); else tick();
  });
  $('#hud-gear').addEventListener('click', function () { openSettings('jam'); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (zp.classList.contains('open')) closeZones(); else if (cs.classList.contains('open')) closeSettings();
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });

  initMotion(); applyHudVisibility(); applyEdition(); syncSettingsUi();
})();

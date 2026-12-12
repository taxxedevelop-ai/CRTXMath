/* Dropdown kaca: menggantikan menu <select> bawaan (yang tidak bisa diberi tema) dengan menu buatan. <select> asli tetap ada & dipakai sebagai sumber nilai. */
(function () {
  'use strict';
  if (!window.HTMLSelectElement || !window.MutationObserver) return;
  var pop = document.createElement('div'); pop.className = 'gsel-pop'; pop.setAttribute('role', 'listbox');
  var list = document.createElement('div'); list.className = 'gsel-list'; pop.appendChild(list); document.body.appendChild(pop);
  var cur = null, items = [], act = -1, openedAt = 0;
  function isOpen() { return pop.classList.contains('open'); }
  function sync(sel) {
    var b = sel._gbtn; if (!b) return;
    var o = sel.options[sel.selectedIndex]; b.firstChild.textContent = o ? o.textContent : ''; b.disabled = sel.disabled;
  }
  ['value', 'selectedIndex'].forEach(function (p) {
    var d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, p); if (!d || !d.set) return;
    Object.defineProperty(HTMLSelectElement.prototype, p, { get: d.get, set: function (v) { d.set.call(this, v); sync(this); }, configurable: true, enumerable: d.enumerable });
  });
  function close(refocus) {
    if (!isOpen()) return;
    pop.classList.remove('open');
    if (cur && cur._gbtn) { cur._gbtn.setAttribute('aria-expanded', 'false'); if (refocus) cur._gbtn.focus(); }
    cur = null; items = []; act = -1;
  }
  function pick(o) {
    var sel = cur; if (!sel) return;
    sel.selectedIndex = o.index;
    sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
    close(true);
  }
  function setAct(n) {
    if (!items.length) return;
    act = Math.max(0, Math.min(items.length - 1, n));
    items.forEach(function (d, i) { d.classList.toggle('act', i === act); });
    var d = items[act], top = d.offsetTop, bot = top + d.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top - 6; else if (bot > list.scrollTop + list.clientHeight) list.scrollTop = bot - list.clientHeight + 6;
  }
  function open(sel) {
    if (sel.disabled) return;
    close(false); cur = sel; list.textContent = ''; items = []; act = -1;
    function add(o) {
      if (o.tagName !== 'OPTION') return;
      var d = document.createElement('div');
      d.className = 'gsel-opt' + (o.selected ? ' sel' : '') + (o.disabled ? ' dis' : '');
      d.setAttribute('role', 'option'); d.setAttribute('aria-selected', o.selected ? 'true' : 'false'); d.textContent = o.textContent;
      d.addEventListener('click', function (e) { e.stopPropagation(); pick(o); });
      if (o.selected) act = items.length;
      list.appendChild(d); items.push(d);
    }
    Array.prototype.forEach.call(sel.children, function (ch) {
      if (ch.tagName === 'OPTGROUP') { var g = document.createElement('div'); g.className = 'gsel-grp'; g.textContent = ch.label; list.appendChild(g); Array.prototype.forEach.call(ch.children, add); }
      else add(ch);
    });
    var b = sel._gbtn, r = b.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    var w = Math.min(Math.max(r.width, 200), vw - 16);
    pop.style.width = w + 'px'; pop.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px';
    list.style.maxHeight = '360px'; pop.classList.add('open');
    var need = list.scrollHeight + 14, below = vh - r.bottom - 12, above = r.top - 12, up = below < Math.min(need, 220) && above > below;
    list.style.maxHeight = Math.max(120, Math.min(360, (up ? above : below)) - 14) + 'px';
    if (up) { pop.style.top = 'auto'; pop.style.bottom = (vh - r.top + 6) + 'px'; } else { pop.style.bottom = 'auto'; pop.style.top = (r.bottom + 6) + 'px'; }
    b.setAttribute('aria-expanded', 'true'); openedAt = Date.now();
    if (act < 0) act = 0; setAct(act);
    var s = items[act]; if (s) list.scrollTop = Math.max(0, s.offsetTop - list.clientHeight / 2 + s.offsetHeight / 2);
  }
  function enhance(sel) {
    if (sel._gbtn || sel.multiple || sel.size > 1 || sel.closest('.gsel-pop')) return;
    var b = document.createElement('button'); b.type = 'button';
    b.className = (sel.className + ' gsel-btn').trim(); if (sel.style.cssText) b.style.cssText = sel.style.cssText;
    b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    var s = document.createElement('span'); s.className = 'gsel-label'; b.appendChild(s);
    sel.classList.add('gsel-native'); sel.parentNode.insertBefore(b, sel.nextSibling); sel._gbtn = b;
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (isOpen() && cur === sel) close(false); else open(sel); });
    b.addEventListener('keydown', function (e) { if (isOpen()) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(sel); } });
    new MutationObserver(function () { sync(sel); }).observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'label'] });
    sel.addEventListener('change', function () { sync(sel); });
    sync(sel);
  }
  function scan(root) { if (root.nodeType !== 1) return; if (root.tagName === 'SELECT') enhance(root); else Array.prototype.forEach.call(root.querySelectorAll('select'), enhance); }
  function unscan(root) { if (root.nodeType !== 1) return; var all = root.tagName === 'SELECT' ? [root] : root.querySelectorAll('select'); Array.prototype.forEach.call(all, function (s) { if (s._gbtn && s._gbtn.parentNode && !document.contains(s)) s._gbtn.parentNode.removeChild(s._gbtn); }); }
  new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, scan); Array.prototype.forEach.call(m.removedNodes, unscan); }); }).observe(document.body, { childList: true, subtree: true });
  scan(document.body);
  document.addEventListener('pointerdown', function (e) { if (isOpen() && !pop.contains(e.target) && !(cur && cur._gbtn.contains(e.target))) close(false); }, true);
  window.addEventListener('scroll', function (e) { if (isOpen() && !pop.contains(e.target) && Date.now() - openedAt > 350) close(false); }, true);
  window.addEventListener('resize', function () { if (Date.now() - openedAt > 350) close(false); });
  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setAct(act + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(act - 1); }
    else if (e.key === 'Home') { e.preventDefault(); setAct(0); }
    else if (e.key === 'End') { e.preventDefault(); setAct(items.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (items[act]) items[act].click(); }
    else if (e.key === 'Tab') close(false);
  }, true);
})();

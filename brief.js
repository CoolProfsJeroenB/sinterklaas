(function () {
  var B = window.BRIEF;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- wax seal svg ---------- */
  function waxPath(seed) {
    var p = [], n = 48, r0 = 41, s = seed;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      var r = r0 + 2.6 * Math.sin(a * 7 + 1) + 1.8 * Math.sin(a * 11) + rnd() * 1.6;
      p.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1));
    }
    return 'M' + p.join(' L') + 'Z';
  }
  var MITRE = 'M50 22 C40 30 35 42 35 58 L65 58 C65 42 60 30 50 22Z';
  function sealSVG(id, shards) {
    var defs = '<radialGradient id="wg' + id + '" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#d1323d"/><stop offset=".55" stop-color="#a3161f"/><stop offset="1" stop-color="#5e070e"/></radialGradient>';
    var inner = '<path d="' + waxPath(7) + '" fill="url(#wg' + id + ')"/>' +
      '<circle cx="50" cy="50" r="30" fill="none" stroke="#6b0a12" stroke-width="2.2" opacity=".8"/>' +
      '<circle cx="50.8" cy="50.8" r="30" fill="none" stroke="#e86a72" stroke-width="1" opacity=".45"/>' +
      '<path d="' + MITRE + '" fill="#7d0c15" transform="translate(1 1)" opacity=".7"/>' +
      '<path d="' + MITRE + '" fill="#c52a35" stroke="#ef8a90" stroke-width=".8"/>' +
      '<path d="M48.6 31h2.8v19h-2.8zM43 37.5h14v2.8H43z" fill="#7d0c15"/>' +
      '<rect x="33" y="57" width="34" height="7" rx="2" fill="#c52a35" stroke="#ef8a90" stroke-width=".8"/>' +
      '<ellipse cx="38" cy="33" rx="9" ry="5" fill="#fff" opacity=".18" transform="rotate(-30 38 33)"/>';
    if (!shards) return '<svg viewBox="0 0 100 100"><defs>' + defs + '</defs>' + inner + '</svg>';
    var cx = 47, cy = 53, k = 6, body = '';
    function pt(r, a, ox, oy) { return (ox + r * Math.cos(a)).toFixed(1) + ',' + (oy + r * Math.sin(a)).toFixed(1); }
    for (var i = 0; i < k; i++) {
      var a0 = i / k * Math.PI * 2 + .3, a1 = (i + 1) / k * Math.PI * 2 + .3, am = (a0 + a1) / 2;
      var pts = [cx + ',' + cy, pt(20, a0 + .14, cx, cy), pt(70, a0, 50, 50), pt(70, am, 50, 50), pt(70, a1, 50, 50), pt(20, a1 + .14, cx, cy)];
      defs += '<clipPath id="cp' + id + i + '"><polygon points="' + pts.join(' ') + '"/></clipPath>';
      body += '<g class="shard" data-a="' + am.toFixed(3) + '" style="transform-origin:50px 50px" clip-path="url(#cp' + id + i + ')">' + inner + '</g>';
    }
    return '<svg viewBox="0 0 100 100"><defs>' + defs + '</defs>' + body + '</svg>';
  }

  var QUILL = '<svg viewBox="0 0 58 92">' +
    '<path d="M6 86 C16 62 30 34 54 4 C50 22 44 36 34 50 C28 58 20 70 6 86Z" fill="#fbf6ea" stroke="#d4a63c" stroke-width="1.4"/>' +
    '<path d="M6 86 C18 66 34 38 54 4" fill="none" stroke="#b48a3a" stroke-width="1.6"/>' +
    '<path d="M22 64l8-4M27 56l9-4M32 48l9-5M37 40l9-6M42 31l8-6" stroke="#e7d7b4" stroke-width="1"/>' +
    '<path d="M2 91 L6 86 L9 88Z" fill="#2a1406"/></svg>';

  /* ---------- particles ---------- */
  function particles() {
    var c = $('#fx'), x = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, P = [];
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    for (var i = 0; i < 34; i++) P.push({ x: Math.random() * W, y: Math.random() * H, s: 2.5 + Math.random() * 5, v: .25 + Math.random() * .55, w: Math.random() * 6.28, star: Math.random() < .5, r: Math.random() * 6.28 });
    function star(cx, cy, r, rot) { x.beginPath(); for (var k = 0; k < 10; k++) { var rr = k % 2 ? r * .45 : r, a = rot + k * Math.PI / 5; x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } x.closePath(); x.fill(); }
    (function tick() {
      x.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.y += p.v; p.w += .012; p.r += .01; var px = p.x + Math.sin(p.w) * 14;
        if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        if (p.star) { x.fillStyle = 'rgba(240,200,110,.55)'; star(px, p.y, p.s, p.r); }
        else { var g = x.createRadialGradient(px - p.s * .3, p.y - p.s * .3, .5, px, p.y, p.s); g.addColorStop(0, 'rgba(214,150,80,.75)'); g.addColorStop(1, 'rgba(120,60,20,.75)'); x.fillStyle = g; x.beginPath(); x.arc(px, p.y, p.s, 0, 6.29); x.fill(); }
      });
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- build page ---------- */
  var stage = $('#stage');
  var env = el('div', 'wiggle'); env.id = 'env';
  env.innerHTML = '<div class="back"></div><div class="paper"></div><div class="front"></div><div class="addr">Aan de gelukkige vinder</div>' +
    '<div class="flap"><i></i><b></b></div><div id="seal">' + sealSVG('s', true) + '</div><div id="tap">Tik om te openen</div>';
  stage.appendChild(env);

  var scroll = el('div'); scroll.id = 'scroll';
  var orn = '<svg class="orn" viewBox="0 0 60 16"><path d="M2 8h20M38 8h20" stroke="#b8862c" stroke-width="1.4"/><path d="M30 1l2.2 4.6 5 .7-3.6 3.5.9 5L30 12.4 25.5 14.8l.9-5-3.6-3.5 5-.7z" fill="#c9952f"/></svg>';
  scroll.innerHTML = '<div class="rod t"></div><div class="sheet">' + orn + '<h1>Een raadsel van de Sint</h1><p class="sub">lees goed, en dobbel slim&hellip;</p><div id="poem"></div><div id="sig"></div><div id="stamp">' + sealSVG('t', false) + '</div></div><div class="rod b"></div><div id="quill">' + QUILL + '</div>';
  stage.appendChild(scroll);

  var ctl = el('div'); ctl.id = 'ctl';
  ctl.innerHTML = '<button id="skip">Toon alles</button><button id="again" style="display:none">Nog eens &#8635;</button>';
  document.body.appendChild(ctl);

  // poem markup: one span per character, [[hint]] marks hint words
  var poem = $('#poem'), chars = [];
  B.lines.forEach(function (line) {
    if (line === '') { poem.appendChild(el('div', 'gap')); chars.push({ gap: true }); return; }
    var ln = el('div', 'ln'), parts = line.split(/(\[\[.*?\]\])/);
    parts.forEach(function (part) {
      if (!part) return;
      var hint = /^\[\[/.test(part), txt = hint ? part.slice(2, -2) : part, host = ln;
      if (hint) { host = el('span', 'hint'); ln.appendChild(host); }
      Array.from(txt).forEach(function (ch) {
        var s = el('span', 'c'); s.textContent = ch; host.appendChild(s); chars.push({ el: s, ch: ch });
      });
    });
    poem.appendChild(ln); chars.push({ eol: true });
  });
  var sigChars = Array.from('Sint & Piet').map(function (ch) { var s = el('span', 'c'); s.textContent = ch; $('#sig').appendChild(s); return { el: s, ch: ch, sig: true }; });

  // shrink the poem font until the longest line fits on one row
  function fit() {
    var box = poem.clientWidth, fs = parseFloat(getComputedStyle(poem).fontSize), lines = poem.querySelectorAll('.ln');
    poem.classList.remove('wrap'); poem.style.fontSize = '';
    fs = parseFloat(getComputedStyle(poem).fontSize);
    function widest() { var w = 0; lines.forEach(function (l) { w = Math.max(w, l.scrollWidth); }); return w; }
    var guard = 0;
    while (widest() > box && fs > 15 && guard++ < 40) { fs -= .5; poem.style.fontSize = fs + 'px'; }
    if (widest() > box) poem.classList.add('wrap');
  }
  var quill = $('#quill'), skipping = false, done = false;
  function moveQuill(s) {
    var r = s.getBoundingClientRect(), b = scroll.getBoundingClientRect();
    var x = r.right - b.left - 2, y = r.bottom - b.top - r.height * .28;
    quill.style.transform = 'translate(' + (x - 4) + 'px,' + (y - 88) + 'px) rotate(' + (Math.random() * 6 - 3) + 'deg)';
    if (r.bottom > innerHeight * .74) window.scrollBy({ top: r.bottom - innerHeight * .5, behavior: 'smooth' });
  }
  function ink(s) { s.classList.add('on', 'wet'); setTimeout(function () { s.classList.remove('wet'); }, 650); }

  async function write(list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (skipping) return;
      if (c.gap) { quill.classList.add('rest'); await wait(820); quill.classList.remove('rest'); continue; }
      if (c.eol) { quill.classList.add('rest'); await wait(430); quill.classList.remove('rest'); continue; }
      ink(c.el); moveQuill(c.el);
      var d = c.sig ? 110 : 47;
      if (c.ch === ' ') d = 34;
      if (/[,.:;!?]/.test(c.ch)) d += 260;
      await wait(d * (.85 + Math.random() * .3));
    }
  }

  function revealAll() {
    chars.concat(sigChars).forEach(function (c) { if (c.el) c.el.classList.add('on'); });
  }

  async function finale() {
    if (done) return; done = true;
    quill.classList.remove('vis');
    $('#skip').classList.remove('vis');
    await wait(500);
    $('#stamp').classList.add('down');
    await wait(330);
    scroll.classList.add('shake'); setTimeout(function () { scroll.classList.remove('shake'); }, 400);
    await wait(900);
    var hints = Array.from(document.querySelectorAll('.hint .c'));
    hints.forEach(function (s, i) { setTimeout(function () { s.classList.add('glint'); }, i * 55); });
    await wait(hints.length * 55 + 900);
    var again = $('#again'); again.style.display = ''; requestAnimationFrame(function () { again.classList.add('vis'); });
  }

  async function open() {
    env.removeEventListener('click', open);
    env.classList.remove('wiggle');
    $('#tap').style.opacity = 0;
    // break the seal
    Array.from(document.querySelectorAll('#seal .shard')).forEach(function (g) {
      var a = +g.dataset.a, d = 60 + Math.random() * 50;
      g.style.transform = 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d + 90) + 'px) rotate(' + (Math.random() * 240 - 120) + 'deg)';
      g.style.opacity = 0;
    });
    await wait(300); env.classList.add('open');
    await wait(480); env.classList.add('flapback');
    await wait(1300); env.classList.add('gone');
    await wait(650);
    env.style.display = 'none'; stage.classList.add('reading'); scroll.classList.add('show');
    window.scrollTo(0, 0); fit();
    var h = scroll.querySelector('.sheet').offsetHeight;
    var t = scroll.querySelector('.rod.t'), b = scroll.querySelector('.rod.b');
    t.style.transition = b.style.transition = 'none';
    t.style.transform = 'translateY(' + h / 2 + 'px)'; b.style.transform = 'translateY(' + -h / 2 + 'px)';
    await wait(60);
    t.style.transition = b.style.transition = '';
    scroll.classList.add('unrolled'); t.style.transform = b.style.transform = 'translateY(0)';
    await wait(1500);
    scroll.classList.add('on-title');
    $('#skip').classList.add('vis');
    await wait(1400);
    quill.classList.add('vis');
    await write(chars);
    if (!skipping) { await wait(500); await write(sigChars); }
    finale();
  }

  $('#skip').addEventListener('click', function () { skipping = true; revealAll(); finale(); });
  addEventListener('resize', function () { if (scroll.classList.contains('show')) fit(); });
  $('#again').addEventListener('click', function () { location.reload(); });

  particles();
  if (reduce) {
    env.style.display = 'none'; stage.classList.add('reading'); scroll.classList.add('show', 'unrolled', 'on-title'); fit(); revealAll();
    $('#stamp').classList.add('down'); done = true;
  } else {
    env.addEventListener('click', open);
  }
})();

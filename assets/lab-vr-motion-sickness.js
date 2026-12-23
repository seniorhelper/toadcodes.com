/* Pond Lab: ride lab + inner-ear ring. Vanilla, no network, no storage. */
(function () {
  "use strict";
  var fig = document.getElementById("lab-vr-motion-sickness");
  if (!fig) return;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var UI = "Inter,system-ui,sans-serif", MO = "'JetBrains Mono',monospace";
  var PINK = "#ff3d9a", SKY = "#7dd3fc", LIME = "#b8ff3b", TAU = Math.PI * 2;
  function $(id) { return document.getElementById(id); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function fit(c) {
    var d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    var g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.w = w; g.h = h; return g;
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
  function ell(g, x, y, a, b, r) { g.beginPath(); g.ellipse(x, y, Math.max(.1, a), Math.max(.1, b), r || 0, 0, TAU); }
  // Calls step(dt) only while wanted, on screen and on a visible tab.
  function loop(el, step) {
    var want = false, seen = false, id = 0, last = 0;
    function tick(t) { id = 0; var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; step(dt); kick(); }
    function kick() { if (!id && want && seen && !document.hidden) id = requestAnimationFrame(tick); }
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; last = performance.now(); kick(); }).observe(el);
    document.addEventListener("visibilitychange", function () { last = performance.now(); kick(); });
    return function (v) { want = v; last = performance.now(); kick(); };
  }

  /* ---------- the track: a rounded rectangle, 66 m around ---------- */
  var A = 12, B = 7, R = 4.5, Q = R * Math.PI / 2, LEN = 2 * (A + B) + 4 * Q;
  function track(s) {
    s = (s % LEN + LEN) % LEN;
    var x = -A / 2, z = -B / 2 - R, h = 0, segs = [A, B, A, B], i, L, a;
    s = (s + A / 2) % LEN;
    for (i = 0; i < 4; i++) {
      L = segs[i];
      if (s <= L) return { x: x + Math.cos(h) * s, z: z + Math.sin(h) * s, h: h, k: 0 };
      x += Math.cos(h) * L; z += Math.sin(h) * L; s -= L;
      a = Math.min(s, Q) / R;
      var cx = x - Math.sin(h) * R, cz = z + Math.cos(h) * R;
      var px = cx + Math.sin(h + a) * R, pz = cz - Math.cos(h + a) * R;
      if (s <= Q) return { x: px, z: pz, h: h + a, k: 1 / R };
      x = px; z = pz; h += Math.PI / 2; s -= Q;
    }
    return { x: x, z: z, h: h, k: 0 };
  }

  /* ---------- the model: one whole lap, solved up front ---------- */
  var on = { vig: false, con: false, snap: false, cock: false, seat: false }, DT = 1 / 30, STEP = Math.PI / 8;
  function solve(o) {
    var s = 0, v = 0, t = 0, out = [], blip = 0, tb = 0, py = 0, sm = 0, sum = 0;
    while (s < LEN && t < 60) {
      var p = track(s), goal = t < 1 ? 0 : o.con ? 2.4 : 2.4 + 1.15 * Math.sin(s / LEN * TAU * 3 - .6), a;
      if (LEN - s < 3 && !o.con) goal = .5;
      if (o.con) { if (v !== goal) blip = .1; v = goal; a = 0; } else { a = clamp((goal - v) * 2, -1.9, 1.5); v = Math.max(0, v + a * DT); }
      var yaw = o.snap ? Math.round(p.h / STEP) * STEP : p.h, rate = v * p.k;
      if (yaw !== py && o.snap) tb = .1; py = yaw;
      var lin = o.con ? (blip > 0 ? .45 : 0) : Math.abs(a) * .5, turn = Math.abs(rate) * 1.25, st = tb > 0 ? .3 : 0;
      blip -= DT; tb -= DT;
      // Vignette and snap turns do not stack here, because in the N=201 study they did not.
      var plain = lin + turn, vg = plain * .58, sn = lin + st;
      var e = o.vig && o.snap ? (vg + sn) / 2 : o.vig ? vg : o.snap ? sn : plain;
      if (o.cock) e *= .72;
      sm += (e - sm) * (e > sm ? .5 : .25);
      var ear = (o.seat ? .008 : .035) * (Math.sin(t * 2.1) + Math.sin(t * 3.7 + 1));
      out.push({ s: s, v: v, yaw: yaw, a: o.con ? 0 : a, rate: o.snap ? (st ? rate : 0) : rate, eye: sm, ear: ear, act: clamp(lin + turn + (v > 0 ? .25 : 0), 0, 1) });
      sum += Math.abs(sm - Math.abs(ear)); s += v * DT; t += DT;
    }
    out.score = sum / out.length; return out;
  }
  var base = solve({}), lap = base, pos = 0, playing = false;

  /* ---------- pond scenery ---------- */
  var sd = 7; function rnd() { sd = sd * 16807 % 2147483647; return sd / 2147483647; }
  var things = [], i;
  for (i = 0; i < 400 && things.length < 150; i++) {
    var X = (rnd() - .5) * 62, Z = (rnd() - .5) * 56, near = 99;
    for (var q = 0; q < LEN; q += 2) { var tp = track(q); near = Math.min(near, Math.hypot(tp.x - X, tp.z - Z)); }
    if (near > 1.9) things.push({ x: X, z: Z, k: i % 5 < 3 ? 0 : i % 5 === 3 ? 1 : 2, r: .5 + rnd() * .8, f: rnd() });
  }
  for (i = 0; i < 11; i++) { var lp = track(i * LEN / 11 + 2); things.push({ x: lp.x - Math.sin(lp.h) * -1.35, z: lp.z + Math.cos(lp.h) * -1.35, k: 3, r: 1, f: 0 }); }
  var stars = []; for (i = 0; i < 90; i++) stars.push([rnd() * TAU, rnd() * .55, .5 + rnd()]);
  var eyeC = $("vms-eye"), earC = $("vms-ear"), trC = $("vms-trace"), clock = 0;

  function drawEye() {
    var g = fit(eyeC), W = g.w, H = g.h, L = lap[Math.floor(pos)], p = track(L.s), yaw = L.yaw, f = W * .62, hz = H * .47, cx = W / 2, m = Math.max(8, W * .022);
    g.fillStyle = "#0f1f17"; g.fillRect(0, 0, W, H); g.save();
    // lens shape with a nose notch
    var x0 = m, x1 = W - m, y0 = m, y1 = H - m, r = H * .2, n = W * .07;
    g.beginPath(); g.moveTo(x0 + r, y0); g.lineTo(x1 - r, y0); g.quadraticCurveTo(x1, y0, x1, y0 + r); g.lineTo(x1, y1 - r); g.quadraticCurveTo(x1, y1, x1 - r, y1);
    g.lineTo(cx + n * 1.7, y1); g.quadraticCurveTo(cx + n * .8, y1, cx + n * .5, y1 - H * .05); g.quadraticCurveTo(cx, y1 - H * .12, cx - n * .5, y1 - H * .05); g.quadraticCurveTo(cx - n * .8, y1, cx - n * 1.7, y1);
    g.lineTo(x0 + r, y1); g.quadraticCurveTo(x0, y1, x0, y1 - r); g.lineTo(x0, y0 + r); g.quadraticCurveTo(x0, y0, x0 + r, y0); g.clip();
    var sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, "#1b1f52"); sky.addColorStop(.55, "#7a3f86"); sky.addColorStop(.86, "#f58a7b"); sky.addColorStop(1, "#ffd08a");
    g.fillStyle = sky; g.fillRect(0, 0, W, hz + 1);
    function az(a) { a = ((a - yaw) % TAU + TAU * 1.5) % TAU - Math.PI; return Math.abs(a) < 1.2 ? cx + Math.tan(a) * f : null; }
    g.fillStyle = "#fff"; stars.forEach(function (s) { var x = az(s[0]); if (x !== null) { g.globalAlpha = (1 - s[1] / .6) * .8; g.fillRect(x, s[1] * hz, s[2], s[2]); } }); g.globalAlpha = 1;
    var mx = az(.35);
    if (mx !== null) { var mg = g.createRadialGradient(mx, hz * .42, 2, mx, hz * .42, H * .3); mg.addColorStop(0, "rgba(255,244,214,.75)"); mg.addColorStop(1, "rgba(255,220,180,0)"); g.fillStyle = mg; g.fillRect(0, 0, W, hz); g.fillStyle = "#fff6dc"; ell(g, mx, hz * .42, H * .062, H * .062); g.fill(); }
    // hills keep still in the world, so they slide when the view turns
    [["#8a4d86", .15, 5, 0], ["#4c3a72", .085, 9, 2]].forEach(function (l) {
      g.fillStyle = l[0]; g.beginPath(); g.moveTo(0, hz + 1);
      for (var x = 0; x <= W + 8; x += 8) { var a = yaw + Math.atan((x - cx) / f); g.lineTo(x, hz - H * l[1] * (.55 + .3 * Math.sin(a * l[2] + l[3]) + .15 * Math.sin(a * l[2] * 3))); }
      g.lineTo(W, hz + 1); g.fill();
    });
    var wa = g.createLinearGradient(0, hz, 0, H); wa.addColorStop(0, "#f2a48a"); wa.addColorStop(.12, "#8d5c94"); wa.addColorStop(.45, "#2c4a7c"); wa.addColorStop(1, "#0e3350"); g.fillStyle = wa; g.fillRect(0, hz, W, H - hz);
    if (mx !== null) { g.fillStyle = "rgba(255,240,205,.5)"; for (i = 0; i < 9; i++) { var yy = hz + 5 + i * i * H * .006, ww = H * (.05 + .013 * i) * (1 + .25 * Math.sin(clock * 1.3 + i)); g.fillRect(mx - ww / 2, yy, ww, 1.6); } }
    var c = Math.cos(yaw), sn = Math.sin(yaw), eyeH = 1.45;
    function pr(x, z, y) { var dx = x - p.x, dz = z - p.z, d = dx * c + dz * sn, l = -dx * sn + dz * c; return { d: d, x: cx + l / d * f, y: hz + (eyeH - y) / d * f }; }
    // boardwalk, plank by plank
    for (i = 34; i >= 0; i--) {
      var s0 = Math.floor(L.s / .7) * .7 + i * .7, a0 = track(s0), a1 = track(s0 + .6), pts = [[a0, 1], [a0, -1], [a1, -1], [a1, 1]].map(function (e) { return pr(e[0].x - Math.sin(e[0].h) * e[1], e[0].z + Math.cos(e[0].h) * e[1], .1); });
      if (pts.some(function (e) { return e.d < .35; })) continue;
      var fog = clamp(1 - i / 34, 0, 1), odd = Math.round(s0 / .7) & 1; g.globalAlpha = Math.min(1, fog * 2);
      g.fillStyle = odd ? "#d79a63" : "#c0814f"; g.beginPath(); pts.forEach(function (e) { g.lineTo(e.x, e.y); }); g.fill();
      g.fillStyle = "#5e3440"; var th = .13 * f / pts[0].d; g.fillRect(Math.min(pts[0].x, pts[1].x), Math.max(pts[0].y, pts[1].y), Math.abs(pts[0].x - pts[1].x), Math.max(.6, th * .5));
    }
    g.globalAlpha = 1;
    things.map(function (o) { return [o, pr(o.x, o.z, 0)]; }).filter(function (e) { return e[1].d > .8 && e[1].d < 30 && Math.abs(e[1].x - cx) < W; }).sort(function (a, b) { return b[1].d - a[1].d; }).forEach(function (e) {
      var o = e[0], P = e[1], u = f / P.d, x = P.x, y = P.y; g.globalAlpha = clamp((30 - P.d) / 9, 0, 1);
      if (o.k < 1) {
        var sq = clamp(eyeH / P.d, .05, .9); g.fillStyle = "rgba(8,20,40,.35)"; ell(g, x, y + u * .05, u * o.r, u * o.r * sq); g.fill();
        g.fillStyle = o.f > .5 ? "#3fae5c" : "#2f9155"; g.beginPath(); g.moveTo(x, y); g.ellipse(x, y, u * o.r * .96, u * o.r * .96 * sq, 0, o.f * 6, o.f * 6 + 5.7); g.fill();
        g.strokeStyle = "rgba(214,255,160,.55)"; g.lineWidth = Math.max(.5, u * .025); g.stroke();
        if (o.f > .72) { for (var k = -2; k < 3; k++) { g.fillStyle = k & 1 ? "#ff8cc4" : "#ffd3e8"; ell(g, x + k * u * .1, y - u * .16, u * .07, u * .2, k * .35); g.fill(); } g.fillStyle = "#ffe27a"; ell(g, x, y - u * .06, u * .1, u * .05); g.fill(); }
      } else if (o.k < 3) {
        g.lineCap = "round"; for (k = 0; k < 5; k++) { var bx = x + (k - 2) * u * .13, hh = u * (1 + ((o.f * 97 + k * 37) % 10) / 9), lean = (k - 2) * u * .07 + Math.sin(clock + o.f * 9 + k) * u * .02; g.strokeStyle = k & 1 ? "#1f6b4d" : "#2f8a58"; g.lineWidth = Math.max(.7, u * .035); g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx, y - hh * .6, bx + lean, y - hh); g.stroke(); if (k & 1) { g.strokeStyle = "#7c4427"; g.lineWidth = Math.max(1, u * .09); g.beginPath(); g.moveTo(bx + lean, y - hh); g.lineTo(bx + lean * .9, y - hh + u * .28); g.stroke(); } }
      } else {
        g.fillStyle = "#3b2440"; g.fillRect(x - u * .035, y - u * 1.5, u * .07, u * 1.5); var gl = g.createRadialGradient(x, y - u * 1.55, 0, x, y - u * 1.55, u * .8); gl.addColorStop(0, "rgba(255,214,120,.8)"); gl.addColorStop(1, "rgba(255,190,90,0)"); g.fillStyle = gl; g.fillRect(x - u, y - u * 2.5, u * 2, u * 2);
        g.fillStyle = "#ffe9a8"; rr(g, x - u * .11, y - u * 1.72, u * .22, u * .3, u * .06); g.fill(); g.fillStyle = "#3b2440"; g.fillRect(x - u * .15, y - u * 1.76, u * .3, u * .06);
      }
    });
    g.globalAlpha = 1;
    if (on.cock) {
      g.fillStyle = "#163d2a"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .8); g.quadraticCurveTo(cx, H * .67, W, H * .8); g.lineTo(W, H); g.fill();
      g.strokeStyle = LIME; g.lineWidth = 3; g.beginPath(); g.moveTo(0, H * .8); g.quadraticCurveTo(cx, H * .67, W, H * .8); g.stroke();
      g.fillStyle = "#163d2a"; [[0, 1], [W, -1]].forEach(function (e) { g.beginPath(); g.moveTo(e[0], 0); g.lineTo(e[0] + e[1] * W * .13, 0); g.lineTo(e[0] + e[1] * W * .075, H); g.lineTo(e[0], H); g.fill(); }); g.fillRect(0, 0, W, H * .1);
      g.fillStyle = "#0c1a13"; ell(g, cx - W * .16, H * .84, H * .085, H * .085); g.fill(); g.strokeStyle = "#e8f5ec"; g.lineWidth = 2; g.stroke();
      var na = -2.4 + L.v / 4 * 3.2; g.strokeStyle = PINK; g.beginPath(); g.moveTo(cx - W * .16, H * .84); g.lineTo(cx - W * .16 + Math.cos(na) * H * .06, H * .84 + Math.sin(na) * H * .06); g.stroke();
      g.strokeStyle = "#d79a63"; g.lineWidth = H * .022; g.beginPath(); g.arc(cx + W * .15, H * 1.02, H * .19, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    }
    if (on.vig) { var o2 = playing || pos > 0 ? .45 + .55 * L.act : .7, vg = g.createRadialGradient(cx, H / 2, H * (.62 - .3 * o2), cx, H / 2, H * (.95 - .3 * o2)); vg.addColorStop(0, "rgba(6,12,9,0)"); vg.addColorStop(1, "rgba(6,12,9,.97)"); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
    g.restore();
  }

  function toad(g, x, y, k, sit) {
    g.save(); g.translate(x, y); g.scale(k, k);
    if (sit) { g.fillStyle = "#6d28d9"; rr(g, -34, -30, 68, 40, 9); g.fill(); g.fillStyle = "#8b5cf6"; rr(g, -40, -8, 80, 22, 8); g.fill(); g.fillStyle = "#3b1a78"; g.fillRect(-32, 14, 7, 5); g.fillRect(25, 14, 7, 5); g.translate(0, -8); }
    else { g.fillStyle = "#cfe5c6"; ell(g, 0, 19, 36, 6); g.fill(); g.fillStyle = "#15803d"; rr(g, -15, 2, 9, 16, 4); g.fill(); rr(g, 6, 2, 9, 16, 4); g.fill(); g.translate(0, -6); }
    g.fillStyle = "#22a34f"; ell(g, 0, 0, 23, 17); g.fill(); g.fillStyle = "#d9f7b8"; ell(g, 0, 5, 15, 10); g.fill();
    g.fillStyle = "#22a34f"; ell(g, 0, -19, 21, 14); g.fill(); ell(g, -11, -31, 7, 7); g.fill(); ell(g, 11, -31, 7, 7); g.fill();
    g.fillStyle = "#0f1f17"; rr(g, -20, -32, 40, 15, 6); g.fill(); g.fillStyle = PINK; rr(g, -15, -27, 30, 4, 2); g.fill();
    if (g.canvas !== ringC && lap[Math.floor(pos)].eye > .5) { g.fillStyle = "rgba(255,140,196,.85)"; ell(g, -14, -11, 3.6, 2.4); g.fill(); ell(g, 14, -11, 3.6, 2.4); g.fill(); }
    g.strokeStyle = "#0f1f17"; g.lineWidth = 1.8; g.lineCap = "round"; g.beginPath(); g.moveTo(-7, -11); g.quadraticCurveTo(0, -8 + (on.con || on.snap ? 2 : -3), 7, -11); g.stroke(); g.restore();
  }
  function drawEar() {
    var g = fit(earC), W = g.w, H = g.h, L = lap[Math.floor(pos)], wide = W > H * 1.7, ex = wide ? W * .68 : W * .5, ey = wide ? H * .53 : H * .38, u = Math.min(W, H) / (wide ? 150 : 225);
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#e9f7ff"); bg.addColorStop(1, "#f6fbef"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.save(); g.translate(ex, ey); g.scale(u, u); g.lineCap = "round";
    var gap = L.eye; // canals: three loops, roughly at right angles
    [[-20, -14, 29, 24, -.5], [17, -18, 27, 23, .55], [3, 5, 34, 11, .06]].forEach(function (e) { g.strokeStyle = "#0c4a6e"; g.lineWidth = 11; ell(g, e[0], e[1], e[2], e[3], e[4]); g.stroke(); g.strokeStyle = "#bfe8ff"; g.lineWidth = 7; g.stroke(); g.setLineDash([2, 7]); g.lineDashOffset = Math.sin(clock * 2) * (on.seat ? .3 : 1.4); g.strokeStyle = "#0284c7"; g.lineWidth = 2; g.stroke(); g.setLineDash([]); });
    g.fillStyle = "#0c4a6e"; ell(g, 0, 23, 21, 17); g.fill(); g.fillStyle = "#bfe8ff"; ell(g, 0, 23, 18, 14); g.fill();
    g.fillStyle = "#0284c7"; for (i = -3; i < 4; i++) { ell(g, i * 4, 24 + Math.abs(i), 1.8, 1.8); g.fill(); }
    if (gap > .08) { // ghost arrow: the motion the eyes are reporting
      g.globalAlpha = clamp(gap * 1.6, .25, 1); g.strokeStyle = g.fillStyle = "#c2136b"; g.lineWidth = 6; g.beginPath();
      if (Math.abs(L.rate) > Math.abs(L.a) * .5) { g.arc(0, 0, 60, -.35, .75); g.stroke(); g.save(); g.rotate(.8); g.translate(60, 0); g.beginPath(); g.moveTo(-10, -1); g.lineTo(10, -1); g.lineTo(0, 14); g.fill(); g.restore(); }
      else { var d = L.a >= 0 ? -1 : 1, n = 20 + 16 * clamp(gap, 0, 1); g.moveTo(62, -d * n); g.lineTo(62, d * n * .6); g.stroke(); g.beginPath(); g.moveTo(51, d * n * .5); g.lineTo(73, d * n * .5); g.lineTo(62, d * n); g.fill(); }
      g.globalAlpha = 1;
    }
    g.restore(); toad(g, wide ? W * .23 : W * .5, wide ? H * .68 : H * .83, u * (wide ? 1.15 : 1.05), on.seat);
  }

  function drawTrace() {
    var g = fit(trC), W = g.w, H = g.h, l = 10, r = W - 10, y0 = H - 26, top = 30, n = lap.length, k = (y0 - top) / 1.15, now = Math.floor(pos);
    g.fillStyle = "#0c1a13"; g.fillRect(0, 0, W, H);
    function X(i) { return l + (r - l) * lap[i].s / LEN; }
    // corners are marked on the ground of the chart
    g.fillStyle = "#16301f"; g.font = "600 11px " + UI; for (i = 0; i < 4; i++) { var c0 = [A / 2, A / 2 + Q + B, A * 1.5 + 2 * Q + B, A * 1.5 + 3 * Q + 2 * B][i], xa = l + (r - l) * c0 / LEN, xb = l + (r - l) * (c0 + Q) / LEN; g.fillStyle = "#16301f"; g.fillRect(xa, top - 4, xb - xa, y0 - top + 4); g.fillStyle = "#a9cdb6"; g.textAlign = "center"; g.fillText(W > 500 ? "corner " + (i + 1) : "turn " + (i + 1), (xa + xb) / 2, H - 9); }
    function line(a, key, to, abs) { g.beginPath(); for (var j = 0; j < to; j++) { var v = a[j][key]; if (a === base) g.lineTo(l + (r - l) * a[j].s / LEN, y0 - v * k); else g.lineTo(X(j), y0 - (abs ? Math.abs(v) : v) * k); } }
    g.setLineDash([3, 4]); g.strokeStyle = "rgba(255,255,255,.42)"; g.lineWidth = 1.2; line(base, "eye", base.length); g.stroke(); g.setLineDash([]);
    g.save(); g.beginPath(); g.rect(0, 0, playing || pos ? X(now) : W, H); g.clip(); line(lap, "eye", n); g.lineTo(r, y0); g.lineTo(l, y0); var gr = g.createLinearGradient(0, top, 0, y0); gr.addColorStop(0, "rgba(255,61,154,.75)"); gr.addColorStop(1, "rgba(255,61,154,.12)"); g.fillStyle = gr; g.fill(); g.restore();
    g.strokeStyle = PINK; g.lineWidth = 2.4; g.lineJoin = "round"; line(lap, "eye", n); g.stroke();
    g.strokeStyle = SKY; g.lineWidth = 2.4; line(lap, "ear", n); g.stroke();
    var px = X(now); g.strokeStyle = LIME; g.lineWidth = 2; g.beginPath(); g.moveTo(px, top - 6); g.lineTo(px, y0); g.stroke(); g.fillStyle = LIME; ell(g, px, y0 - lap[now].eye * k, 5, 5); g.fill();
    g.textAlign = "left"; g.font = "700 12px " + UI; g.fillStyle = "#ff8cc4"; g.fillText("eyes say", l + 2, 17); var t1 = l + g.measureText("eyes say").width + 16; g.fillStyle = SKY; g.fillText("ears say", t1, 17); t1 += g.measureText("ears say").width + 14; g.fillStyle = "#c9d6cd"; g.fillText(W > 500 ? "dotted: same lap, no comfort settings" : "dotted: no settings", t1, 17);
  }
  function draw() { drawEye(); drawEar(); drawTrace(); }

  /* ---------- controls ---------- */
  var go = $("vms-go"), meter = $("vms-meter"), num = $("vms-num"), say = $("vms-say");
  var tips = {
    vig: "Vignette: the edges darken while you move, so there is less streaming scenery to argue with.",
    con: "Steady speed: the ramps vanish. Between starts and stops the ear has nothing to miss.",
    snap: "Snap turns: the view jumps 22.5 degrees at a time, so there is no sweep for the ear to look for.",
    cock: "Cockpit frame: part of the view stays put with you, and it covers some of the moving scenery.",
    seat: "Seated: the pink line does not move. Sitting settles your balance, not the argument between eyes and ears."
  };
  function refresh(key) {
    var s = lap[Math.floor(pos)].s; lap = solve(on); pos = 0; if (s > 0) while (pos < lap.length - 1 && lap[pos].s < s) pos++;
    var pc = Math.round(lap.score / base.score * 100); meter.style.width = pc + "%"; num.textContent = pc;
    if (key) say.textContent = (on[key] ? tips[key] : "Setting off.") + (on.vig && on.snap && (key === "vig" || key === "snap") ? " Paired with the other one, no extra credit: a 201-player study found the pair did not beat either alone." : "") + " Lap mismatch: " + pc + " of 100.";
    draw();
  }
  var run = loop(fig, function (dt) { clock += dt; pos += dt / DT; if (pos >= lap.length) pos = 0; draw(); });
  function play(v) { playing = v; go.textContent = v ? "Stop the ride" : "Start the ride"; go.setAttribute("aria-pressed", v); run(v); }
  go.addEventListener("click", function () { play(!playing); });
  Object.keys(on).forEach(function (k) { var b = $("vms-" + k); b.addEventListener("click", function () { on[k] = !on[k]; b.setAttribute("aria-pressed", on[k]); refresh(k); }); });
  function scrub(e) { var b = trC.getBoundingClientRect(), s = clamp((e.clientX - b.left - 10) / (b.width - 20), 0, .999) * LEN; pos = 0; while (pos < lap.length - 1 && lap[pos].s < s) pos++; draw(); }
  trC.addEventListener("pointerdown", function (e) { trC.setPointerCapture(e.pointerId); play(false); scrub(e); });
  trC.addEventListener("pointermove", function (e) { if (e.buttons) scrub(e); });
  trC.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 10 : e.key === "ArrowLeft" ? -10 : 0; if (d) { e.preventDefault(); play(false); pos = clamp(Math.floor(pos) + d, 0, lap.length - 1); draw(); } });

  /* ---------- second graphic: the ring of fluid ---------- */
  var ringC = $("vms-ring"), spin = 0, ang = 0, fluid = 0, fa = 0, held = null, target = 0, rsay = $("vms-ringsay"), mood = "";
  function drawRing() {
    var g = fit(ringC), W = g.w, H = g.h, narrow = W < 520, R0 = Math.min(H * .38, W * .3), cx = narrow ? W * .5 : W * .3, cy = narrow ? H * .34 : H * .5; if (narrow) R0 = H * .25;
    g.fillStyle = "#eef8ff"; g.fillRect(0, 0, W, H); var lag = clamp((spin - fluid) / 3, -1, 1);
    g.save(); g.translate(cx, cy); g.strokeStyle = "#0c4a6e"; g.lineWidth = R0 * .46; ell(g, 0, 0, R0, R0); g.stroke(); g.strokeStyle = "#c8ecff"; g.lineWidth = R0 * .37; g.stroke();
    for (i = 0; i < 48; i++) { var a = fa + i * 2.399, rad = R0 + Math.sin(i * 7.3) * R0 * .14; g.fillStyle = i % 3 ? "#38a8e0" : "#0369a1"; ell(g, Math.cos(a) * rad, Math.sin(a) * rad, R0 * (.018 + .012 * (i % 3)), R0 * (.018 + .012 * (i % 3))); g.fill(); }
    g.rotate(ang); g.fillStyle = "#c2136b"; g.strokeStyle = "#c2136b"; g.lineWidth = R0 * .08; g.lineCap = "round"; // flap, hinged on the outer wall
    g.beginPath(); g.moveTo(0, -R0 * 1.17); g.quadraticCurveTo(0, -R0, -lag * R0 * .4, -R0 * .84); g.stroke(); g.save(); g.translate(0, R0 * .1); toad(g, 0, 0, R0 / 62, false); g.restore(); g.fillStyle = "#c2136b"; g.beginPath(); g.moveTo(-R0 * .1, -R0 * 1.19); g.lineTo(R0 * .1, -R0 * 1.19); g.lineTo(0, -R0 * 1.04); g.fill();
    for (i = 0; i < 12; i++) { g.rotate(TAU / 12); g.fillStyle = "#7dd3fc"; g.fillRect(-1.5, -R0 * 1.225, 3, R0 * .05); } g.restore();
    var gx = narrow ? W * .5 : W * .74, gy = narrow ? H * .91 : H * .66, gr = narrow ? H * .15 : H * .32; g.lineCap = "butt"; g.lineWidth = gr * .2; g.strokeStyle = "#cfe3ee"; g.beginPath(); g.arc(gx, gy, gr, Math.PI, 0); g.stroke();
    g.strokeStyle = "#c2136b"; g.beginPath(); g.arc(gx, gy, gr, -Math.PI / 2, -Math.PI / 2 + lag * 1.5, lag < 0); g.stroke();
    g.strokeStyle = "#0f1f17"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.sin(lag * 1.5) * gr * .8, gy - Math.cos(lag * 1.5) * gr * .8); g.stroke(); g.fillStyle = "#0f1f17"; ell(g, gx, gy, 6, 6); g.fill();
    g.textAlign = "center"; g.font = "800 " + (narrow ? 15 : 18) + "px " + UI; var word = Math.abs(lag) < .07 ? "feels still" : lag > 0 ? "feels like turning right" : "feels like turning left"; g.fillText(word, gx, narrow ? gy + 23 : gy + 32);
    if (!narrow) { g.font = "600 13px " + UI; g.fillStyle = "#4f6157"; g.fillText("what the ear reports", gx, gy + 52); g.fillText(Math.abs(spin) < .05 ? "the ring is stopped" : "the ring is turning", gx, H * .15); }
    var m = word + (Math.abs(spin) < .05 ? "|" : "|on"); if (m !== mood && held === null) { mood = m; rsay.textContent = "Ring: " + (Math.abs(spin) < .05 ? "stopped" : "turning") + ". Ear: " + word + "."; }
  }
  function ringStep(dt) {
    if (held === null) spin += clamp(target - spin, -dt * 5, dt * 5); ang += spin * dt; fluid += (spin - fluid) * (1 - Math.exp(-dt / 1.6)); fa += fluid * dt; drawRing();
    if (held === null && !target && Math.abs(spin) < .001 && Math.abs(fluid) < .02) ringRun(false);
  }
  var ringRun = loop(ringC, ringStep), rb = $("vms-spin");
  function setSpin(v) { target = v; rb.setAttribute("aria-pressed", !!v); rb.textContent = v ? "Stop the ring" : "Turn at a steady rate"; ringRun(true); }
  rb.addEventListener("click", function () { setSpin(target ? 0 : 2.2); });
  function pa(e) { var b = ringC.getBoundingClientRect(), nr = b.width < 520; return Math.atan2(e.clientY - b.top - b.height * (nr ? .34 : .5), e.clientX - b.left - b.width * (nr ? .5 : .3)); }
  ringC.addEventListener("pointerdown", function (e) { held = { a: pa(e), t: performance.now() }; ringC.setPointerCapture(e.pointerId); target = 0; ringRun(true); });
  ringC.addEventListener("pointermove", function (e) { if (!held) return; var a = pa(e), t = performance.now(), d = a - held.a; d -= Math.round(d / TAU) * TAU; spin = clamp(spin * .6 + d / Math.max(.008, (t - held.t) / 1000) * .4, -5, 5); held = { a: a, t: t }; });
  function drop() { if (held) { held = null; setSpin(0); } }
  ringC.addEventListener("pointerup", drop); ringC.addEventListener("pointercancel", drop);

  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); refresh(); } }, { rootMargin: "300px" }).observe(fig);
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); drawRing(); } }, { rootMargin: "300px" }).observe(ringC);
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { draw(); drawRing(); }, 120); });
  if (calm) say.textContent = "You have reduced motion turned on, so the ride stays parked. Every setting still redraws the lap chart, and you can drag along the chart to step through the ride.";
})();

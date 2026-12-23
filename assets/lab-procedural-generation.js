/* Pond Lab: island generator + endless map. The code window prints these very functions, so keep them tidy. */
(function () {
  "use strict";
  var fig = document.getElementById("lab-procedural-generation");
  if (!fig) return;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, N = 40, SEA = 0.3, TAU = Math.PI * 2;

  /* ---------- the generator (shown on the page as is) ---------- */
  function seedToNumber(text) {
    var n = 2166136261;
    for (var i = 0; i < text.length; i++)
      n = Math.imul(n ^ text.charCodeAt(i), 16777619);
    return n >>> 0;
  }

  function dice(seed, x, y) {
    // same question, same answer, every time
    var n = seed + Math.imul(x, 374761393);
    n = n + Math.imul(y, 668265263) | 0;
    n = Math.imul(n ^ n >>> 13, 1274126177);
    return ((n ^ n >>> 16) >>> 0) / 4294967296;
  }

  function noise(seed, x, y) {
    var ix = Math.floor(x), iy = Math.floor(y);
    var fx = x - ix, fy = y - iy;
    fx = fx * fx * (3 - 2 * fx); // ease the corners
    fy = fy * fy * (3 - 2 * fy);
    var a = dice(seed, ix, iy), b = dice(seed, ix + 1, iy);
    var c = dice(seed, ix, iy + 1), d = dice(seed, ix + 1, iy + 1);
    var top = a + (b - a) * fx, low = c + (d - c) * fx;
    return top + (low - top) * fy;
  }

  function heightAt(seed, x, y) {
    var h = noise(seed, x * 4, y * 4) * 0.55; // hills
    h += noise(seed + 1, x * 9, y * 9) * 0.28; // lumps
    h += noise(seed + 2, x * 19, y * 19) * 0.17; // grit
    h = Math.pow(h * 1.2, 1.7); // flatten the valleys
    var dx = x * 2 - 1, dy = y * 2 - 1;
    var edge = 1 - (1 - dx * dx) * (1 - dy * dy);
    return h * (1 - edge) + 0.5 * (0.9 - edge); // island
  }

  function moistureAt(seed, x, y) {
    var m = noise(seed + 77, x * 3, y * 3) * 0.7;
    m += noise(seed + 78, x * 8, y * 8) * 0.3;
    return Math.min(1, Math.max(0, (m - 0.2) * 1.7));
  }

  function runRiver(land, wet, start) {
    var here = start, steps = 0;
    while (land[here] > SEA && steps++ < 90) {
      wet[here] = 1;
      var next = -1, low = 9;
      neighbors(here).forEach(function (n) {
        if (!wet[n] && land[n] < low) { low = land[n]; next = n; }
      });
      if (next < 0) return; // boxed in: a pond
      land[next] = Math.min(land[next], land[here]); // carve
      here = next;
    }
  }

  function treeAt(seed, x, y, height, moisture) {
    if (height < SEA + 0.05 || height > 0.78) return false;
    return dice(seed + 5, x, y) < moisture * 0.6 - 0.1;
  }

  function houseAt(seed, x, y, slope, nearWater) {
    if (slope > 0.05 || !nearWater) return false;
    return dice(seed + 9, x, y) < 0.13;
  }
  /* ---------- end of the generator ---------- */

  function neighbors(i) { var x = i % N, y = i / N | 0, o = []; if (x) o.push(i - 1); if (x < N - 1) o.push(i + 1); if (y) o.push(i - N); if (y < N - 1) o.push(i + N); return o; }
  function $(id) { return document.getElementById(id); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function css(c, k) { return "rgb(" + (c[0] * k | 0) + "," + (c[1] * k | 0) + "," + (c[2] * k | 0) + ")"; }
  function fit(c) { var d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.w = w; g.h = h; g.d = d; return g; }
  function ground(h, m) {
    if (h < SEA) return mix([22, 78, 128], [72, 190, 205], clamp(1 - (SEA - h) * 3.4, 0, 1));
    if (h < SEA + .045) return [240, 214, 150];
    if (h > .95) return [246, 250, 252];
    if (h > .8) return mix([140, 132, 138], [178, 170, 170], (h - .8) * 7);
    return mix(mix([214, 196, 98], [128, 196, 74], clamp(m * 2, 0, 1)), [36, 138, 82], clamp(m * 2 - 1, 0, 1));
  }

  /* ---------- world state ---------- */
  var on = { height: true, moisture: true, rivers: true, trees: true, houses: true }, KEYS = ["height", "moisture", "rivers", "trees", "houses"];
  var land, shown = null, from, damp, wet, tree, house, born, clock = 9, order = [], seed = 0;
  function generate() {
    var i, x, y; seed = seedToNumber(seedIn.value); land = []; damp = []; wet = []; tree = []; house = [];
    for (i = 0; i < N * N; i++) { x = i % N; y = i / N | 0; land[i] = on.height ? heightAt(seed, (x + .5) / N, (y + .5) / N) : .36; damp[i] = on.moisture ? moistureAt(seed, x / N, y / N) : .5; }
    if (on.rivers && on.height) {
      land.map(function (h, i) { return [h + dice(seed + 3, i, 0) * .12, i]; }).sort(function (a, b) { return b[0] - a[0]; }).reduce(function (got, e) {
        if (got.length < 4 && got.every(function (g) { return Math.abs(g % N - e[1] % N) + Math.abs((g / N | 0) - (e[1] / N | 0)) > 9; }) && land[e[1]] > .5) { got.push(e[1]); runRiver(land, wet, e[1]); } return got;
      }, []);
    }
    for (i = 0; i < N * N; i++) {
      x = i % N; y = i / N | 0; var nb = neighbors(i), slope = 0, water = false;
      nb.forEach(function (n) { slope = Math.max(slope, Math.abs(land[n] - land[i])); }); for (var d = -2; d < 3; d++) for (var e = -2; e < 3; e++) { var q = i + d + e * N; if (x + d >= 0 && x + d < N && q >= 0 && q < N * N && (wet[q] || land[q] < SEA)) water = true; }
      if (land[i] < SEA + .03 || wet[i]) continue;
      if (on.houses && houseAt(seed, x, y, slope, water) && !nb.some(function (n) { return house[n]; })) house[i] = 1; else if (on.trees && treeAt(seed, x, y, land[i], damp[i])) tree[i] = 1;
    }
  }

  /* ---------- drawing the island ---------- */
  var cv = $("pg-island"), seedIn = $("pg-seed"), rot = .7, peel = 0, peelGo = 0, grow = 1, light = 1, sheets = {}, parked = {}, grab = null;
  KEYS.forEach(function (k) { sheets[k] = document.createElement("canvas"); sheets[k].width = sheets[k].height = N; parked[k] = 0; });
  function paintSheets() {
    KEYS.forEach(function (k) {
      var g = sheets[k].getContext("2d"), im = g.createImageData(N, N);
      for (var i = 0; i < N * N; i++) {
        var c = [255, 255, 255], h = heightAt(seed, (i % N + .5) / N, ((i / N | 0) + .5) / N);
        if (k === "height") { c = [1, 1, 1].map(function () { return clamp(h * 1.15, 0, 1) * 255; }); } else if (k === "moisture") c = mix([246, 226, 160], [16, 92, 190], moistureAt(seed, i % N / N, (i / N | 0) / N));
        else { var hit = { rivers: wet, trees: tree, houses: house }[k][i]; c = hit ? { rivers: [2, 132, 199], trees: [21, 128, 61], houses: [219, 39, 119] }[k] : land[i] < SEA ? [226, 240, 246] : [252, 252, 246]; }
        im.data.set([c[0], c[1], c[2], 255], i * 4);
      } g.putImageData(im, 0, 0);
    });
  }
  function geo(W, H) {
    var big = Math.min(W / (N * 1.47), H / (N * 1.06)), sm = Math.min(W / (N * 2.05), H / (N * 1.95)), k = big + (sm - big) * peel;
    return { k: k, cx: W / 2, cy: H * .57 + (H * .985 - N * k * .36 - H * .57) * peel, up: k * 11.5 * (1 - peel * .25), gap: (H * .985 - N * k * .36 - N * k * .3 - 26) / 5.4 };
  }
  var hits = [];
  function draw() {
    var g = fit(cv), W = g.w, H = g.h, G = geo(W, H), k = G.k, c = Math.cos(rot), s = Math.sin(rot), t = light, i;
    var sky = g.createLinearGradient(0, 0, 0, H); var dusk = Math.max(0, 1 - Math.abs(t - .45) * 3.2);
    sky.addColorStop(0, css(mix(mix([14, 18, 52], [142, 212, 246], t), [92, 60, 130], dusk * .8), 1)); sky.addColorStop(1, css(mix(mix([38, 52, 104], [232, 248, 250], t), [255, 176, 138], dusk), 1)); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (t < .5) { g.fillStyle = "#fff"; for (i = 0; i < 60; i++) { g.globalAlpha = (1 - t * 2) * dice(3, i, 1); g.fillRect(dice(1, i, 0) * W, dice(2, i, 0) * H * .7, 1.6, 1.6); } g.globalAlpha = 1; }
    var ax = W * .88, ay = H * (t < .4 ? .16 : .3 - t * .16); g.fillStyle = t < .4 ? "#f6f1da" : "#ffdc6b"; g.beginPath(); g.arc(ax, ay, H * .045, 0, TAU); g.fill();
    var sr = H * .2, sg = g.createRadialGradient(ax, ay, H * .04, ax, ay, sr); sg.addColorStop(0, "rgba(255,240,180,.55)"); sg.addColorStop(1, "rgba(255,230,170,0)"); g.fillStyle = sg; g.fillRect(ax - sr, ay - sr, sr * 2, sr * 2);
    g.fillStyle = "rgba(255,255,255," + (.1 + .5 * t) + ")"; [[.12, .15, 1], [.62, .1, .7], [.04, .62, .8], [.93, .7, 1.1]].forEach(function (q) { g.beginPath(); for (i = 0; i < 4; i++) { var ux = q[0] * W + (i - 1.5) * H * .06 * q[2], uy = q[1] * H - (i % 3 ? H * .022 : 0), ur = H * (i % 3 ? .06 : .045) * q[2]; g.moveTo(ux + ur, uy); g.ellipse(ux, uy, ur, ur * .62, 0, 0, TAU); } g.fill(); });
    g.save(); g.translate(G.cx, G.cy + k * N * .16); g.scale(1, .42); var sh = g.createRadialGradient(0, 0, k * N * .3, 0, 0, k * N * .74); sh.addColorStop(0, "rgba(10,30,60,.42)"); sh.addColorStop(1, "rgba(10,30,60,0)"); g.fillStyle = sh; g.fillRect(-k * N, -k * N, k * N * 2, k * N * 2); g.restore();
    var amb = mix([.27, .34, .62], [1, 1, 1], t); amb = mix(amb, [1.05, .8, .74], dusk * .7);
    function lit(col, f) { return "rgb(" + (Math.min(255, col[0] * amb[0] * f) | 0) + "," + (Math.min(255, col[1] * amb[1] * f) | 0) + "," + (Math.min(255, col[2] * amb[2] * f) | 0) + ")"; }
    function P(x, y, z) { x -= N / 2; y -= N / 2; return [G.cx + (x * c - y * s) * k, G.cy + (x * s + y * c) * k * .5 - z * G.up]; }
    // back to front: pick the walking order from the camera angle
    var xs = [], ys = [], a, b; for (i = 0; i < N; i++) { xs.push(s > 0 ? i : N - 1 - i); ys.push(c > 0 ? i : N - 1 - i); }
    var sx = s > 0 ? 1 : 0, sy = c > 0 ? 1 : 0, BASE = -.22, glow = [];
    function face(p, q, z0, z1, col) { g.fillStyle = g.strokeStyle = col; g.lineWidth = .7; g.beginPath(); g.moveTo(p[0], p[1] - z1 * G.up); g.lineTo(q[0], q[1] - z1 * G.up); g.lineTo(q[0], q[1] - z0 * G.up); g.lineTo(p[0], p[1] - z0 * G.up); g.closePath(); g.fill(); g.stroke(); }
    function lvl(x, y) { var h = shown[y * N + x]; return Math.max(SEA - .02, Math.round(h * 34) / 34); }
    var xFirst = Math.abs(s) > Math.abs(c), out = xFirst ? xs : ys, inn = xFirst ? ys : xs;
    var lx = .82 + .16 * c * (sx ? 1 : -1), ly = .74 - .14 * s * (sy ? 1 : -1);
    for (a = 0; a < N; a++) for (b = 0; b < N; b++) {
      var x = xFirst ? out[a] : inn[b], y = xFirst ? inn[b] : out[a], id = y * N + x, h = shown[id], z = lvl(x, y), sea = h < SEA, col = wet[id] && !sea ? [64, 178, 214] : ground(h, damp[id]);
      var j = 1 + (dice(11, x, y) - .5) * (sea ? .05 : .1), rock = sea ? [30, 104, 150] : h > .8 ? [128, 120, 130] : [158, 108, 70], soil = mix(col, rock, .3);
      var ex = x + sx, ey = y + sy, nx = x + (sx ? 1 : -1), ny = y + (sy ? 1 : -1), zx = nx < 0 || nx >= N ? BASE : lvl(nx, y), zy = ny < 0 || ny >= N ? BASE : lvl(x, ny);
      if (zx < z) face(P(ex, y, 0), P(ex, y + 1, 0), zx, z, lit(zx === BASE ? mix(rock, [30, 60, 110], .3) : z - zx > .1 ? rock : soil, lx)); if (zy < z) face(P(x, ey, 0), P(x + 1, ey, 0), zy, z, lit(zy === BASE ? mix(rock, [30, 60, 110], .3) : z - zy > .1 ? rock : soil, ly));
      var p0 = P(x, y, z), p1 = P(x + 1, y, z), p2 = P(x + 1, y + 1, z), p3 = P(x, y + 1, z); g.fillStyle = g.strokeStyle = lit(col, j); g.lineWidth = .7; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p3[0], p3[1]); g.closePath(); g.fill(); g.stroke();
      if (tree[id] || house[id]) {
        var m = P(x + .5, y + .5, z), u = k * clamp(grow * 3 - 2, 0, 1); if (u < .1) continue; g.fillStyle = "rgba(10,30,30,.25)"; g.beginPath(); g.ellipse(m[0] + u * .3, m[1], u * .6, u * .28, 0, 0, TAU); g.fill();
        if (tree[id]) {
          var v = dice(21, x, y), tl = u * (1.5 + v), lf = v > .5 ? [28, 118, 78] : [74, 160, 66]; g.fillStyle = lit([98, 66, 44], 1); g.fillRect(m[0] - u * .1, m[1] - u * .6, u * .2, u * .6);
          if (h > .5 || v > .72) for (i = 0; i < 3; i++) { g.fillStyle = lit(lf, .8 + i * .16); g.beginPath(); g.moveTo(m[0] - u * (.62 - i * .14), m[1] - tl * (.25 + i * .24)); g.lineTo(m[0] + u * (.62 - i * .14), m[1] - tl * (.25 + i * .24)); g.lineTo(m[0], m[1] - tl * (.72 + i * .24)); g.fill(); }
          else { g.fillStyle = lit(lf, .85); g.beginPath(); g.arc(m[0], m[1] - tl * .62, u * .62, 0, TAU); g.fill(); g.fillStyle = lit(lf, 1.18); g.beginPath(); g.arc(m[0] + u * .16, m[1] - tl * .74, u * .38, 0, TAU); g.fill(); }
        } else { // toads live in mushrooms
          g.fillStyle = lit([255, 244, 222], 1); g.fillRect(m[0] - u * .55, m[1] - u * 1.15, u * 1.1, u * 1.25); g.fillStyle = lit(id % 3 ? [226, 48, 98] : [109, 70, 210], 1.05); g.beginPath(); g.ellipse(m[0], m[1] - u * 1.1, u * 1.15, u * 1.05, 0, Math.PI, 0); g.fill(); g.fillStyle = lit([255, 240, 246], 1); [[-.55, 1.42], [.1, 1.8], [.62, 1.36]].forEach(function (e) { g.beginPath(); g.arc(m[0] + e[0] * u, m[1] - e[1] * u, u * .17, 0, TAU); g.fill(); });
          g.fillStyle = t < .55 ? "#ffd76a" : lit([92, 60, 50], 1); g.fillRect(m[0] - u * .2, m[1] - u * .7, u * .4, u * .72); if (t < .55) glow.push([m[0], m[1] - u * .4, u]);
        }
      }
    }
    glow.forEach(function (e) { var r = e[2] * 2.9, q = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], r); q.addColorStop(0, "rgba(255,206,96," + .75 * (1 - t * 1.6) + ")"); q.addColorStop(1, "rgba(255,190,80,0)"); g.fillStyle = q; g.fillRect(e[0] - r, e[1] - r, r * 2, r * 2); });
    // floating sheets
    hits = [];
    if (peel > .02) KEYS.forEach(function (key, n) {
      var off = parked[key] + (grab && grab.key === key ? grab.dx : 0), yy = G.cy - (n + 1.55) * G.gap * peel, sc = k * .82, xx = G.cx + off; hits.push([key, xx, yy, N * sc * .7, N * sc * .35]);
      g.save(); g.globalAlpha = clamp(peel * 1.6, 0, 1) * (on[key] ? .93 : .4); g.setTransform(g.d * c * sc, g.d * s * sc * .5, -g.d * s * sc, g.d * c * sc * .5, g.d * xx, g.d * yy); g.imageSmoothingEnabled = false;
      g.fillStyle = "rgba(10,25,40,.28)"; g.fillRect(-N / 2 + .8, -N / 2 + .8, N + 1, N + 1); g.fillStyle = "#fff"; g.fillRect(-N / 2 - .7, -N / 2 - .7, N + 1.4, N + 1.4); g.drawImage(sheets[key], -N / 2, -N / 2); g.restore();
      g.globalAlpha = clamp(peel * 2 - 1, 0, 1); g.font = "800 12px Inter,system-ui,sans-serif"; var tw = g.measureText(key).width + 14, lx0 = clamp(xx - N * sc * .7 - tw * .55, 4, W - tw - 4); g.fillStyle = on[key] ? "#0f1f17" : "#5b6b62"; g.fillRect(lx0, yy - 11, tw, 22); g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText(key, lx0 + 7, yy + 4); g.globalAlpha = 1;
    });
  }

  /* ---------- code window ---------- */
  var codeEl = $("pg-code"), FN = { seed: [seedToNumber, dice], noise: [noise], height: [heightAt], moisture: [moistureAt], rivers: [runRiver], trees: [treeAt], houses: [houseAt] }, lines = [], cur = "", tabs = [].slice.call(fig.querySelectorAll("[data-code]"));
  function showCode(key) {
    if (key === cur) return; cur = key; codeEl.textContent = ""; lines = [];
    FN[key].map(function (f) { return f.toString().replace(/\n {2}/g, "\n"); }).join("\n\n").split("\n").forEach(function (l) { var d = document.createElement("span"), m = l.indexOf("//"); d.className = "pg-line"; d.textContent = m < 0 ? l || " " : l.slice(0, m); if (m >= 0) { var q = document.createElement("i"); q.textContent = l.slice(m); d.appendChild(q); } codeEl.appendChild(d); lines.push(d); });
    tabs.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.code === key); }); codeEl.parentNode.scrollTop = 0;
  }
  function mark(i) { lines.forEach(function (l, j) { l.className = "pg-line" + (j === i ? " on" : ""); }); }

  /* ---------- animation, only while something is changing ---------- */
  var raf = 0, t0 = 0, tour = null;
  function tick(t) {
    raf = 0; var dt = Math.min(.1, (t - t0) / 1000 || .016), busy = false; t0 = t;
    if (Math.abs(peelGo - peel) > .003) { peel += (peelGo - peel) * Math.min(1, dt * 8); busy = true; } else peel = peelGo;
    KEYS.forEach(function (k) { var goal = on[k] ? 0 : cv.clientWidth * .3; if (Math.abs(goal - parked[k]) > .6) { parked[k] += (goal - parked[k]) * Math.min(1, dt * 9); busy = true; } else parked[k] = goal; });
    if (grow < 1) { grow = Math.min(1, grow + dt / 1.2); busy = true; for (var i = 0; i < N * N; i++) { var w = clamp(grow * 2.1 - (i / N | 0) / N * .9, 0, 1); w = 1 - Math.pow(1 - w, 3); shown[i] = from[i] + (land[i] - from[i]) * w; } }
    if (tour) { tour.t += dt; var tot = 1.5, p = Math.floor(tour.t / tot * lines.length); if (tour.t >= tot) { tour.i++; tour.t = 0; if (tour.i < tour.list.length) showCode(tour.list[tour.i]); else { tour = null; mark(-1); } } else mark(p); busy = true; }
    draw(); if (busy) kick();
  }
  function kick() { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }
  var say = $("pg-say");
  function rebuild(list) {
    from = shown ? shown.slice() : null; generate(); paintSheets(); if (!from) from = land.map(function () { return .1; }); shown = from.slice(); grow = 0; if (calm) { grow = 1; shown = land.slice(); }
    var c = function (a) { return a.reduce(function (n, v) { return n + (v || 0); }, 0); }; say.textContent = "Seed \"" + seedIn.value + "\" became the number " + seed + ". It grew " + c(tree) + " trees, " + c(house) + " houses and " + c(wet) + " river cells. Tap the land to read any spot.";
    if (!calm && list) { tour = { list: list, i: 0, t: 0 }; showCode(list[0]); } else if (list) showCode(list[0]); kick();
  }

  /* ---------- controls ---------- */
  function sync(k) { fig.querySelector('[data-layer="' + k + '"]').setAttribute("aria-pressed", on[k]); }
  function toggle(k) { on[k] = !on[k]; sync(k); rebuild([k]); }
  [].forEach.call(fig.querySelectorAll("[data-layer]"), function (b) { b.addEventListener("click", function () { toggle(b.dataset.layer); }); });
  tabs.forEach(function (b) { b.addEventListener("click", function () { tour = null; mark(-1); showCode(b.dataset.code); }); });
  var all = ["seed", "noise"].concat(KEYS); seedIn.addEventListener("change", function () { rebuild(all); });
  var W1 = ["mossy", "sleepy", "copper", "foggy", "lucky", "velvet", "salty", "grumpy", "amber", "tiny"], W2 = ["lagoon", "toad", "lantern", "harbor", "pudding", "comet", "marsh", "kettle", "thistle", "otter"];
  $("pg-roll").addEventListener("click", function () { seedIn.value = W1[Math.random() * 10 | 0] + "-" + W2[Math.random() * 10 | 0] + "-" + (Math.random() * 90 + 10 | 0); rebuild(all); });
  $("pg-copy").addEventListener("click", function () {
    var u = location.origin + location.pathname + "#seed=" + encodeURIComponent(seedIn.value);
    function ok() { say.textContent = "Link copied. Whoever opens it grows the same island from the word \"" + seedIn.value + "\". No picture was sent."; } function no() { say.textContent = "Copy this link: " + u; }
    if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, no); else no();
  });
  $("pg-peel").addEventListener("input", function () { peelGo = this.value / 100; if (calm) peel = peelGo; kick(); });
  $("pg-time").addEventListener("input", function () { light = this.value / 100; kick(); });
  function xy(e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
  cv.addEventListener("pointerdown", function (e) {
    var p = xy(e), key = null; hits.forEach(function (h) { if (peel > .5 && Math.abs(p[0] - h[1]) / h[3] + Math.abs(p[1] - h[2]) / h[4] < .95) key = h[0]; });
    grab = { key: key, x: p[0], y: p[1], dx: 0, r: rot, moved: 0 }; cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener("pointermove", function (e) { if (!grab) return; var p = xy(e); grab.dx = p[0] - grab.x; grab.moved = Math.max(grab.moved, Math.abs(grab.dx)); if (!grab.key) rot = grab.r - grab.dx * .009; kick(); });
  function up(e) {
    if (!grab) return; var q = grab; grab = null;
    if (q.key) { parked[q.key] += q.dx; if (Math.abs(q.dx) > 55) toggle(q.key); }
    else if (q.moved < 6 && e.type === "pointerup" && peel < .3) {
      var G = geo(cv.clientWidth, cv.clientHeight), best = -1, bd = 14; for (var i = 0; i < N * N; i++) { var x = i % N + .5 - N / 2, y = (i / N | 0) + .5 - N / 2, d = Math.hypot(G.cx + (x * Math.cos(rot) - y * Math.sin(rot)) * G.k - q.x, G.cy + (x * Math.sin(rot) + y * Math.cos(rot)) * G.k * .5 - Math.max(SEA, land[i]) * G.up - q.y); if (d < bd) { bd = d; best = i; } }
      if (best >= 0) { var h = land[best], what = house[best] ? "a house" : tree[best] ? "a tree" : wet[best] ? "river" : h < SEA ? "sea" : h < SEA + .045 ? "beach" : h > .95 ? "snow" : h > .8 ? "bare rock" : damp[best] > .5 ? "damp grass" : "dry grass"; say.textContent = "Cell " + best % N + ", " + (best / N | 0) + ": height " + h.toFixed(2) + ", moisture " + damp[best].toFixed(2) + ". Rules say: " + what + "."; }
    } kick();
  }
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("keydown", function (e) { var d = e.key === "ArrowLeft" ? -.12 : e.key === "ArrowRight" ? .12 : 0; if (d) { e.preventDefault(); rot += d; kick(); } });

  /* ---------- second graphic: the map with no edge ---------- */
  var mc = $("pg-map"), msay = $("pg-mapsay"), chunks = {}, C = 16, px = 6, vx = -40, vy = -14, honest = true, made = 0, gone = 0, first = "", mraf = 0, drag = null, fly = null;
  function chunk(cx, cy) {
    var key = cx + "," + cy; if (chunks[key]) return chunks[key];
    var sd = honest ? 4242 : Math.random() * 1e9 | 0, c = document.createElement("canvas"), sum = 0; c.width = c.height = C; var g = c.getContext("2d"), im = g.createImageData(C, C);
    function H(x, y) { return Math.pow(noise(sd, x / 26, y / 26) * .62 + noise(sd + 1, x / 11, y / 11) * .26 + noise(sd + 2, x / 5, y / 5) * .12, 1.1) * 1.02; }
    for (var y = 0; y < C; y++) for (var x = 0; x < C; x++) { var X = cx * C + x, Y = cy * C + y, h = H(X, Y), q = ground(h * 1.28 - .22, noise(sd + 9, X / 30, Y / 30)), k = h * 1.28 - .22 < SEA ? 1 : clamp(1 + (h - H(X - 1, Y - 1)) * 3.4, .72, 1.25); im.data.set([Math.min(255, q[0] * k), Math.min(255, q[1] * k), Math.min(255, q[2] * k), 255], (y * C + x) * 4); sum = Math.imul(sum ^ (h * 1e6 | 0), 16777619); }
    g.putImageData(im, 0, 0); made++; chunks[key] = { c: c, cx: cx, cy: cy, t: performance.now(), id: (sum >>> 0).toString(16).slice(0, 6) }; return chunks[key];
  }
  function drawMap() {
    mraf = 0; var g = fit(mc), W = g.w, H = g.h, now = performance.now(), hot = false, s = C * px, k;
    if (fly) { var f = Math.min(1, (now - fly.t) / 900), z = f * f * (3 - 2 * f); vx = fly.x + (fly.X - fly.x) * z; vy = fly.y + (fly.Y - fly.y) * z; if (f >= 1) fly = null; hot = true; }
    var ox = Math.floor(vx / C), oy = Math.floor(vy / C), nx = Math.ceil(W / s) + 1, ny = Math.ceil(H / s) + 1; g.imageSmoothingEnabled = false;
    for (k in chunks) { var q = chunks[k]; if (q.cx < ox - 1 || q.cx > ox + nx || q.cy < oy - 1 || q.cy > oy + ny) { delete chunks[k]; gone++; } }
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var c = chunk(ox + i, oy + j), x = Math.round((c.cx * C - vx) * px), y = Math.round((c.cy * C - vy) * px), age = (now - c.t) / 700; g.drawImage(c.c, x, y, s, s); g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 1; g.strokeRect(x + .5, y + .5, s, s);
      if (age < 1 && !calm) { g.strokeStyle = "rgba(184,255,59," + (1 - age) + ")"; g.lineWidth = 4; g.strokeRect(x + 3, y + 3, s - 6, s - 6); hot = true; }
      if (!c.cx && !c.cy) { if (!first) first = c.id; g.strokeStyle = "#ff3d9a"; g.lineWidth = 3; g.strokeRect(x + 1, y + 1, s - 2, s - 2); g.fillStyle = "#fff"; g.fillRect(x + 8, y + 8, s - 16, 36); g.fillStyle = "#0f1f17"; g.font = "800 12px Inter,system-ui,sans-serif"; g.textAlign = "left"; g.fillText("home", x + 13, y + 23); g.font = "600 12px 'JetBrains Mono',monospace"; g.fillText(c.id, x + 13, y + 38); }
    }
    g.fillStyle = "#0f1f17"; var tx = "x " + Math.round(vx + W / 2 / px).toLocaleString("en-US") + "  y " + Math.round(vy + H / 2 / px).toLocaleString("en-US"); g.font = "700 13px 'JetBrains Mono',monospace"; g.textAlign = "left"; g.fillRect(10, H - 36, g.measureText(tx).width + 20, 26); g.fillStyle = "#b8ff3b"; g.fillText(tx, 20, H - 18);
    $("pg-stats").textContent = "In memory: " + Object.keys(chunks).length + " chunks. Built so far: " + made + ". Forgotten: " + gone + "."; if (hot) kickMap();
  }
  function kickMap() { if (!mraf) mraf = requestAnimationFrame(drawMap); }
  function mode(v) { honest = v; chunks = {}; made = gone = 0; first = ""; $("pg-good").setAttribute("aria-pressed", v); $("pg-bad").setAttribute("aria-pressed", !v); msay.textContent = v ? "Every cell asks dice() about its own world position. Edges line up, and home keeps the same fingerprint however far you wander." : "Every chunk rolls fresh dice. Look at the seams. Now wander off and come home: it is a different place with a different fingerprint."; kickMap(); }
  $("pg-good").addEventListener("click", function () { mode(true); }); $("pg-bad").addEventListener("click", function () { mode(false); });
  function go(X, Y) { fly = { x: vx, y: vy, X: X, Y: Y, t: calm ? -1e9 : performance.now() }; kickMap(); }
  function home() { return [C / 2 - mc.clientWidth / 2 / px, C / 2 - mc.clientHeight / 2 / px]; }
  $("pg-far").addEventListener("click", function () { var h = home(); vx = h[0] + 999940; vy = h[1]; go(h[0] + 1e6, h[1]); msay.textContent = "One million cells east. Nothing in between was ever built, because nobody looked at it."; });
  $("pg-home").addEventListener("click", function () { var h = home(), was = first; if (Math.abs(vx - h[0]) > 400) { vx = h[0] + 90; vy = h[1]; } go(h[0], h[1]); setTimeout(function () { var c = chunks["0,0"]; if (c && was) msay.textContent = "Home was " + was + " when you started. It is " + c.id + " now. " + (was === c.id ? "Same place, rebuilt from the seed." : "Somebody moved the furniture, and the mountains."); }, calm ? 60 : 950); });
  mc.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, vx, vy]; fly = null; mc.setPointerCapture(e.pointerId); });
  mc.addEventListener("pointermove", function (e) { if (drag) { vx = drag[2] - (e.clientX - drag[0]) / px; vy = drag[3] - (e.clientY - drag[1]) / px; kickMap(); } });
  mc.addEventListener("pointerup", function () { drag = null; }); mc.addEventListener("pointercancel", function () { drag = null; });
  mc.addEventListener("keydown", function (e) { var d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]; if (d) { e.preventDefault(); vx += d[0]; vy += d[1]; kickMap(); } });

  var hs = /^#seed=(.{1,60})/.exec(location.hash); if (hs) try { seedIn.value = decodeURIComponent(hs[1]).slice(0, 24); } catch (e) { /* bad link, keep the default */ }
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); rebuild(["height"]); } }, { rootMargin: "100px" }).observe(fig);
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); var h = home(); vx = h[0]; vy = h[1]; mode(true); } }, { rootMargin: "100px" }).observe(mc);
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (shown) kick(); if (made) kickMap(); }, 120); });
})();

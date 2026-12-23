/* Pond Lab: frame budget lab (WebGL2) + stutter pond. Vanilla, no network, no storage. */
(function () {
  "use strict";
  var fig = document.getElementById("lab-game-frame-budget");
  if (!fig) return;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, UI = "Inter,system-ui,sans-serif", TAU = Math.PI * 2;
  function $(id) { return document.getElementById(id); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function fit(c) { var d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } var g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.w = w; g.h = h; return g; }

  /* ---------- WebGL setup ---------- */
  var cv = $("fb-gl"), gl, prog, pts, mesh, pads, inst, pbuf, U = {}, UP = {}, tq = null, MAXT = 2000, MAXP = 20000;
  var LIT = "uniform vec4 uL[24];uniform int uN;uniform vec3 uE;vec3 lamp(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<24;i++){if(i>=uN)break;vec3 d=uL[i].xyz-p;float q=dot(d,d);s+=mix(vec3(1.,.72,.3),vec3(.75,1.,.35),uL[i].w)*max(dot(n,d)/sqrt(q),0.)*7./(1.+q*1.5);}return s;}";
  var VS = "#version 300 es\nprecision highp float;layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec4 a;layout(location=4)in vec4 b;uniform mat4 uM;out vec3 vp;out vec3 vn;out vec3 vc;void main(){float s=sin(a.w),k=cos(a.w);vec3 q=p*vec3(2.-b.w,b.w,2.-b.w);q=vec3(q.x*k+q.z*s,q.y,q.z*k-q.x*s);vp=q+a.xyz;vn=vec3(n.x*k+n.z*s,n.y,n.z*k-n.x*s);vc=c.r<0.?b.rgb*-c.g:c;gl_Position=uM*vec4(vp,1.);}";
  var FS = "#version 300 es\nprecision highp float;in vec3 vp;in vec3 vn;in vec3 vc;out vec4 o;" + LIT + "void main(){vec3 n=normalize(vn),v=normalize(uE-vp);vec3 c=vc;float g=0.;if(vc.b>5.){vec2 w=vp.xz;float r=sin(w.x*3.1+w.y*1.7)*sin(w.y*2.9-w.x*.9);n=normalize(vec3(r*.07,1.,r*.05));c=vec3(.03,.16,.2);g=1.;}vec3 m=normalize(vec3(-.5,.75,-.45));vec3 l=vec3(.2,.27,.42)+vec3(.5,.62,.85)*max(dot(n,m),0.)+lamp(vp,n);vec3 f=c*l;f+=vec3(.35,.5,.7)*pow(max(dot(reflect(-m,n),v),0.),g>0.?60.:24.)*(g>0.?.9:.35);f+=vec3(.12,.3,.35)*pow(1.-max(dot(n,v),0.),3.)*.7;float z=smoothstep(.9,2.1,length(vp-uE)/length(uE));o=vec4(mix(f,vec3(.075,.115,.22),z),1.);o.rgb=o.rgb/(o.rgb*.25+.86);}";
  var PV = "#version 300 es\nlayout(location=0)in vec4 p;uniform mat4 uM;uniform float uS;out float t;void main(){gl_Position=uM*vec4(p.xyz,1.);gl_PointSize=clamp(uS*(.5+.5*p.w)/gl_Position.w,1.5,40.);t=p.w;}";
  var PF = "#version 300 es\nprecision mediump float;in float t;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.);o=vec4(mix(vec3(1.,.8,.35),vec3(.8,1.,.4),t)*a*(.35+.65*t),1.);}";
  function build(v, f) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (e) { var s = gl.createShader(e[0]); gl.shaderSource(s, e[1]); gl.compileShader(s); gl.attachShader(p, s); }); gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null; }
  function ball(o, x, y, z, a, b, c, col, la, lo) { // squashed sphere as plain triangles
    function v(i, j) { var t = i / la * Math.PI, u = j / lo * TAU, nx = Math.sin(t) * Math.cos(u), ny = Math.cos(t), nz = Math.sin(t) * Math.sin(u), l = Math.hypot(nx / a, ny / b, nz / c); o.push(x + nx * a, y + ny * b, z + nz * c, nx / a / l, ny / b / l, nz / c / l, col[0], col[1], col[2]); }
    for (var i = 0; i < la; i++) for (var j = 0; j < lo; j++) { if (i) { v(i, j); v(i, j + 1); v(i + 1, j); } if (i < la - 1) { v(i, j + 1); v(i + 1, j + 1); v(i + 1, j); } }
  }
  function vao(data) { var a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); for (var i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); } return { a: a, n: data.length / 9 }; }
  var SKIN = [-1, -1, 0], SKIN2 = [-1, -.78, 0], still;
  function init() {
    gl = cv.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" }); if (!gl) return false;
    prog = build(VS, FS); pts = build(PV, PF); if (!prog || !pts) return false;
    ["uM", "uL", "uN", "uE"].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); }); UP.uM = gl.getUniformLocation(pts, "uM"); UP.uS = gl.getUniformLocation(pts, "uS");
    var o = []; ball(o, 0, .3, 0, .4, .29, .44, SKIN, 7, 12); ball(o, 0, .47, .27, .32, .2, .26, SKIN, 6, 10); ball(o, 0, .27, .2, .29, .2, .29, [.93, .98, .7], 5, 8);
    [-1, 1].forEach(function (s) { ball(o, s * .2, .64, .28, .12, .13, .12, SKIN, 5, 8); ball(o, s * .215, .665, .355, .078, .085, .06, [1, .93, .6], 4, 7); ball(o, s * .22, .67, .405, .035, .055, .02, [.02, .03, .03], 3, 6); ball(o, s * .36, .13, -.14, .15, .13, .27, SKIN2, 4, 7); ball(o, s * .27, .06, .36, .1, .06, .13, SKIN2, 3, 6); });
    mesh = vao(o); inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, MAXT * 32, gl.DYNAMIC_DRAW);
    mesh.solo = vao(o).a; gl.bindVertexArray(mesh.a); gl.bindBuffer(gl.ARRAY_BUFFER, inst); [3, 4].forEach(function (i) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, (i - 3) * 16); gl.vertexAttribDivisor(i, 1); });
    o = []; var i, j; function v(x, y, z, c) { o.push(x, y, z, 0, 1, 0, c[0], c[1], c[2]); } var S = 90; [[-S, -S], [-S, S], [S, S], [-S, -S], [S, S], [S, -S]].forEach(function (e) { v(e[0], -.05, e[1], [0, 0, 9]); });
    for (i = 0; i < 320; i++) { var r = Math.sqrt(i + .4) * 1.55, a = i * 2.39996, R = .7 + (i * 7 % 10) / 16, x = Math.cos(a) * r, z = Math.sin(a) * r, g = .75 + (i * 3 % 7) / 16; for (j = 0; j < 16; j++) { var b0 = a + j / 17 * TAU, b1 = a + (j + 1) / 17 * TAU; v(x, 0, z, [.12 * g, .36 * g, .16 * g]); v(x + Math.cos(b1) * R, .015, z + Math.sin(b1) * R, [.2 * g, .56 * g, .22 * g]); v(x + Math.cos(b0) * R, .015, z + Math.sin(b0) * R, [.2 * g, .56 * g, .22 * g]); } }
    pads = vao(o); pbuf = { a: gl.createVertexArray(), b: gl.createBuffer() }; gl.bindVertexArray(pbuf.a); gl.bindBuffer(gl.ARRAY_BUFFER, pbuf.b); gl.bufferData(gl.ARRAY_BUFFER, MAXP * 16, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    tq = gl.getExtension("EXT_disjoint_timer_query_webgl2"); return true;
  }

  /* ---------- toads and fireflies ---------- */
  var S = { toads: 240, flies: 1500, lights: 6, solo: true, every: false, hz: 60, slow: 1 }, T = [], I = new Float32Array(MAXT * 8), F = new Float32Array(MAXP * 4), L = new Float32Array(96), time = 0, orbit = .5;
  var TINT = [[.2, .72, .32], [.36, .8, .25], [.12, .58, .38], [.62, .86, .22], [.95, .4, .62], [.3, .62, .85]], i;
  for (i = 0; i < MAXT; i++) { var ra = Math.sqrt((i + .5)) * .52, an = i * 2.39996; T.push({ x: Math.cos(an) * ra, z: Math.sin(an) * ra, y: 0, a: an * 3, p: i * .37 % 1.6, s: 1 }); var hue = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; I.set(TINT[hue < .07 ? 4 : hue < .13 ? 5 : i % 4], i * 8 + 4); }
  function radius() { return Math.sqrt(S.toads) * .56 + 1.6; }
  function bump(a, b) { var dx = b.x - a.x, dz = b.z - a.z, q = dx * dx + dz * dz; if (q < .72 && q > 1e-6) { q = Math.sqrt(q); var k = (.85 - q) * .25 / q; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } }
  function physics(dt) {
    var n = S.toads, R = radius(), i, j, t, u;
    for (i = 0; i < n; i++) { t = T[i]; t.p += dt * (.75 + (i % 7) * .05); if (t.p > 1.6) { t.p -= 1.6; t.a += Math.sin(i * 9.1 + time) * 1.1; if (Math.hypot(t.x, t.z) > R * .86) t.a = Math.atan2(-t.x, -t.z); } if (t.p < .55) { t.x += Math.sin(t.a) * dt * 1.5; t.z += Math.cos(t.a) * dt * 1.5; t.y = Math.sin(t.p / .55 * Math.PI) * .55; t.s = 1.12; } else { t.y = 0; t.s = 1 - .22 * Math.max(0, 1 - (t.p - .55) * 5) - .1 * Math.max(0, (t.p - 1.35) * 4) + Math.sin(t.p * 9) * .015; } }
    if (S.every) { for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) bump(T[i], T[j]); }
    else { var G = 64, head = new Int16Array(G * G).fill(-1), next = new Int16Array(n); for (i = 0; i < n; i++) { t = T[i]; var cx = clamp(t.x + 32 | 0, 1, 62), cz = clamp(t.z + 32 | 0, 1, 62); for (var gx = -1; gx < 2; gx++) for (var gz = -1; gz < 2; gz++) for (j = head[(cz + gz) * G + cx + gx]; j >= 0; j = next[j]) bump(T[j], t); next[i] = head[cz * G + cx]; head[cz * G + cx] = i; } }
    for (i = 0; i < n; i++) { t = T[i]; u = i * 8; I[u] = t.x; I[u + 1] = t.y; I[u + 2] = t.z; I[u + 3] = t.a; I[u + 7] = t.s; }
  }
  function flies() { var n = S.flies, R = radius() * 1.25; for (var i = 0; i < n; i++) { var a = i * 2.39996 + time * (.03 + (i % 5) * .012), r = R * Math.sqrt((i * .75488) % 1), w = time * (.6 + (i % 9) * .1) + i; F[i * 4] = Math.cos(a) * r + Math.sin(w) * .3; F[i * 4 + 1] = .5 + (i % 40) / 14 + Math.sin(w * 1.3) * .25; F[i * 4 + 2] = Math.sin(a) * r + Math.cos(w) * .3; F[i * 4 + 3] = .5 + .5 * Math.sin(w * .9); } }
  function mats(asp, eye) { // projection times look-at, written out by hand
    var R = radius(), D = R * 1.25 / Math.min(1.15, Math.sqrt(asp)) + 2.6, ex = Math.sin(orbit) * D, ey = D * .52, ez = Math.cos(orbit) * D, l = Math.hypot(ex, ey, ez), zx = ex / l, zy = ey / l, zz = ez / l, xl = Math.hypot(zz, zx), xx = zz / xl, xz = -zx / xl, yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
    ex += xx * eye; ez += xz * eye; var f = 1.75, n = .3, fa = 160, A = (fa + n) / (n - fa), B = 2 * fa * n / (n - fa), tx = -(xx * ex + xz * ez), ty = -(yx * ex + yy * ey + yz * ez) + l * .085, tz = -(zx * ex + zy * ey + zz * ez), sx = f / asp;
    return { e: [ex, ey, ez], m: [xx * sx, yx * f, zx * A, -zx, 0, yy * f, zy * A, -zy, xz * sx, yz * f, zz * A, -zz, tx * sx, ty * f, tz * A + B, -tz] };
  }
  var calls = 0, tris = 0;
  function render() { // returns milliseconds of JavaScript spent telling the GPU what to draw
    var d = Math.min(1.5, devicePixelRatio || 1), W = Math.round(cv.clientWidth * d), H = Math.round(cv.clientHeight * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var vr = S.hz > 60, n = S.toads, t0, ms = 0, i; calls = tris = 0; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.SCISSOR_TEST); gl.clearColor(.075, .115, .22, 1); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (i = 0; i < 24; i++) { var a = i * 2.4 + time * .17, r = radius() * (.25 + .7 * ((i * .7549) % 1)); L[i * 4] = Math.cos(a) * r; L[i * 4 + 1] = .95 + .35 * Math.sin(time + i); L[i * 4 + 2] = Math.sin(a) * r; L[i * 4 + 3] = i % 2; }
    for (var e = 0; e < (vr ? 2 : 1); e++) {
      var w = vr ? W / 2 | 0 : W, M = mats(w / H, vr ? (e ? .09 : -.09) : 0); gl.viewport(e * w, 0, w, H); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(prog); gl.uniformMatrix4fv(U.uM, false, M.m); gl.uniform4fv(U.uL, L); gl.uniform1i(U.uN, S.lights); gl.uniform3fv(U.uE, M.e);
      gl.bindVertexArray(pads.a); gl.vertexAttrib4f(3, 0, 0, 0, 0); gl.vertexAttrib4f(4, 1, 1, 1, 1); gl.drawArrays(gl.TRIANGLES, 0, pads.n); calls++;
      t0 = performance.now();
      if (S.solo) { gl.bindVertexArray(mesh.solo); for (i = 0; i < n; i++) { var o = i * 8; gl.vertexAttrib4f(3, I[o], I[o + 1], I[o + 2], I[o + 3]); gl.vertexAttrib4f(4, I[o + 4], I[o + 5], I[o + 6], I[o + 7]); gl.drawArrays(gl.TRIANGLES, 0, mesh.n); } calls += n; }
      else { gl.bindVertexArray(mesh.a); if (!e) { gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, I, 0, n * 8); } gl.drawArraysInstanced(gl.TRIANGLES, 0, mesh.n, n); calls++; }
      ms += performance.now() - t0; tris += (pads.n + mesh.n * n) / 3;
      if (S.flies) { gl.useProgram(pts); gl.uniformMatrix4fv(UP.uM, false, M.m); gl.uniform1f(UP.uS, H * .3); gl.bindVertexArray(pbuf.a); if (!e) { gl.bindBuffer(gl.ARRAY_BUFFER, pbuf.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, F, 0, S.flies * 4); } gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, S.flies); gl.depthMask(true); calls++; }
    } gl.bindVertexArray(null); return ms;
  }

  /* ---------- measuring ---------- */
  var avg = { p: 0, f: 0, d: 0 }, n = 0, gpu = 0, real = false, pend = null, hist = [], tick = 1;
  (function () { var a = performance.now(), b, k = 0; while (k < 12) { b = performance.now(); if (b > a) { tick = Math.min(tick, b - a); a = b; k++; } if (b - a > 5) break; } })();
  function frame(dt) {
    var a = performance.now(); physics(dt); var b = performance.now(); flies(); var c = performance.now(), q = null;
    if (tq && !pend) { q = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, q); }
    var d = render(); if (q) { gl.endQuery(tq.TIME_ELAPSED_EXT); pend = q; }
    else if (pend && gl.getQueryParameter(pend, gl.QUERY_RESULT_AVAILABLE)) { if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) { var v = gl.getQueryParameter(pend, gl.QUERY_RESULT) / 1e6; if (v > 0) { gpu = real ? gpu + (v - gpu) * .2 : v; real = true; } } gl.deleteQuery(pend); pend = null; }
    n++; var k = Math.max(1 / n, .035); avg.p += (b - a - avg.p) * k; avg.f += (c - b - avg.f) * k; avg.d += (d - avg.d) * k; hist.push([b - a, c - b, d]); if (hist.length > 150) hist.shift();
    if (!real) gpu = .4 + tris / 1e6 * 1.6 + cv.width * cv.height / 1e6 * (.5 + .12 * S.lights);
  }
  function reset() { n = 0; avg = { p: 0, f: 0, d: 0 }; hist = []; }

  /* ---------- the timeline ---------- */
  var tl = $("fb-time"), COL = { p: "#f59e0b", f: "#7dd3fc", d: "#ff3d9a", g: "#a78bfa" };
  function hatch(g, x, y, w, h) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = COL.g; g.lineWidth = 2; g.beginPath(); for (var i = -h; i < w; i += 7) { g.moveTo(x + i, y + h); g.lineTo(x + i + h, y); } g.stroke(); g.restore(); g.strokeStyle = COL.g; g.lineWidth = 1.5; g.strokeRect(x, y, w, h); }
  function timeline() {
    var g = fit(tl), W = g.w, H = g.h, bud = 1000 / S.hz, cpu = (avg.p + avg.f + avg.d) * S.slow, top = Math.max(20, Math.min(80, Math.ceil(Math.max(cpu, gpu) / 10 + .3) * 10)), l = 46, X = function (m) { return l + Math.min(m, top) / top * (W - l - 12); }, x, i;
    g.fillStyle = "#0c1a13"; g.fillRect(0, 0, W, H); g.font = "700 12px " + UI; g.textAlign = "left"; g.fillStyle = "#e6f4ea"; g.fillText("CPU", 10, 51); g.fillText("GPU", 10, 87);
    g.fillStyle = "#16301f"; g.fillRect(l, 32, W - l - 12, 30); g.fillRect(l, 68, W - l - 12, 30); g.fillStyle = "rgba(255,61,154,.16)"; g.fillRect(X(bud), 32, W - 12 - X(bud), 66);
    x = 0; ["p", "f", "d"].forEach(function (k) { var m = avg[k] * S.slow; g.fillStyle = COL[k]; g.fillRect(X(x), 32, Math.max(m > 0 ? 1.5 : 0, X(x + m) - X(x) - 1.5), 30); x += m; });
    if (real) { g.fillStyle = COL.g; g.fillRect(l, 68, X(gpu) - l, 30); } else hatch(g, l, 68, X(gpu) - l, 30);
    g.strokeStyle = "#b8ff3b"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(bud), 26); g.lineTo(X(bud), 104); g.stroke(); g.fillStyle = "#b8ff3b"; g.font = "800 13px " + UI; var lab = bud.toFixed(1) + " ms budget, " + S.hz + " Hz", lw = g.measureText(lab).width; g.fillText(lab, clamp(X(bud) - lw / 2, l, W - lw - 12), 20);
    var y0 = H - 12, hh = H - 12 - 126, bw = (W - l - 12) / 150, sc = hh / Math.max(bud * 1.35, Math.min(cpu * 1.2, bud * 5)); g.fillStyle = "#a9cdb6"; g.font = "600 12px " + UI; g.fillText(W > 500 ? "last 150 frames, CPU only: taller is slower" : "last 150 frames, CPU only", l, 120);
    hist.forEach(function (h, i) { var y = y0; [COL.p, COL.f, COL.d].forEach(function (c, j) { var q = Math.min(h[j] * S.slow * sc, y - 126); g.fillStyle = c; g.fillRect(l + i * bw, y - q, Math.max(1, bw - .6), q); y -= q; }); });
    g.setLineDash([5, 4]); g.strokeStyle = "#b8ff3b"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(l, y0 - bud * sc); g.lineTo(W - 12, y0 - bud * sc); g.stroke(); g.setLineDash([]);
  }
  var say = $("fb-say"), lastSay = 0, best = { solo: 0, batch: 0 };
  function f1(v) { return v < .1 ? "<0.1" : v.toFixed(1); }
  function report(now) {
    var bud = 1000 / S.hz, cpu = (avg.p + avg.f + avg.d) * S.slow, over = Math.max(cpu, gpu) > bud, who = cpu > gpu ? "CPU" : "GPU";
    $("fb-p").textContent = f1(avg.p * S.slow) + " ms"; $("fb-f").textContent = f1(avg.f * S.slow) + " ms"; $("fb-d").textContent = f1(avg.d * S.slow) + " ms"; $("fb-g").textContent = f1(gpu) + " ms"; $("fb-gn").textContent = real ? "GPU, measured" : "GPU, modeled"; $("fb-c").textContent = calls.toLocaleString("en-US");
    if (n > 25) best[S.solo ? "solo" : "batch"] = avg.d / S.toads / (S.hz > 60 ? 2 : 1) * 1000;
    if (now - lastSay < 1800) return; lastSay = now; var m = over ? "Over budget. The " + who + " needs " + Math.max(cpu, gpu).toFixed(1) + " ms and gets " + bud.toFixed(1) + ". Players would see a stutter." : "Fits. The slower lane uses " + Math.max(cpu, gpu).toFixed(1) + " of " + bud.toFixed(1) + " ms.";
    if (best.solo && best.batch) m += " On this device, telling the GPU about one toad took " + best.solo.toFixed(2) + " microseconds alone and " + best.batch.toFixed(2) + " in a batch."; else m += S.solo ? " Now try one batch." : " Now try one by one."; say.textContent = m;
  }

  /* ---------- run loop and controls ---------- */
  var want = false, seen = false, raf = 0, last = 0, slowFor = 0, ready = false, go = $("fb-go");
  function step(t) { raf = 0; var gap = t - last, dt = clamp(gap / 1000, 0, .04); last = t; time += dt; frame(dt); timeline(); report(t); slowFor = gap > 160 ? slowFor + gap : 0; if (slowFor > 2500 && S.toads > 60) { slowFor = 0; S.toads = Math.max(50, S.toads / 2 | 0); $("fb-toads").value = S.toads; $("fb-toadsv").textContent = S.toads; reset(); lastSay = t + 2500; say.textContent = "That was too much for this device, so half the toads went home."; } kick(); }
  function kick() { if (!raf && want && seen && ready && !document.hidden) { raf = requestAnimationFrame(step); } }
  function wake() { last = performance.now(); kick(); }
  function one() { if (!ready || want) return; reset(); frame(.016); timeline(); report(-1e9); }
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && !ready) { ready = init(); if (!ready) { say.textContent = "This browser has no WebGL2, so the live pond cannot run here. The article and the stutter pond below still work."; go.disabled = true; timeline(); return; } $("fb-clock").textContent = "Your browser's clock ticks in steps of about " + (tick < .01 ? "0.01" : tick.toFixed(tick < .1 ? 2 : 1)) + " ms, so the bars show a running average."; one(); } wake(); }, { rootMargin: "60px" }).observe(cv);
  document.addEventListener("visibilitychange", wake); cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); want = ready = false; say.textContent = "The graphics chip dropped the scene. Reload the page to bring it back."; });
  go.addEventListener("click", function () { want = !want; go.textContent = want ? "Pause" : "Start measuring"; go.setAttribute("aria-pressed", want); if (want) { reset(); lastSay = performance.now(); } wake(); });
  ["toads", "flies", "lights"].forEach(function (k) { var e = $("fb-" + k); e.addEventListener("input", function () { S[k] = +e.value; $("fb-" + k + "v").textContent = (+e.value).toLocaleString("en-US"); reset(); one(); }); });
  [].forEach.call(fig.querySelectorAll("[data-set]"), function (b) { b.addEventListener("click", function () { var a = b.dataset.set.split(":"); S[a[0]] = +a[1] > 1 || a[0] === "slow" ? +a[1] : a[1] === "1"; [].forEach.call(fig.querySelectorAll('[data-set^="' + a[0] + ':"]'), function (o) { o.setAttribute("aria-pressed", o === b); }); if (a[0] !== "slow" && a[0] !== "hz") reset(); one(); }); });
  var dr = null; cv.addEventListener("pointerdown", function (e) { dr = [e.clientX, orbit]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener("pointermove", function (e) { if (dr) { orbit = dr[1] - (e.clientX - dr[0]) * .008; if (!want && ready) render(); } }); cv.addEventListener("pointerup", function () { dr = null; }); cv.addEventListener("pointercancel", function () { dr = null; });
  cv.addEventListener("keydown", function (e) { var d = e.key === "ArrowLeft" ? -.15 : e.key === "ArrowRight" ? .15 : 0; if (d) { e.preventDefault(); orbit += d; if (!want && ready) render(); } });

  /* ---------- second graphic: one big job, cut into pieces ---------- */
  var pc = $("fb-pond"), V = 1000 / 72, TICKS = 13, WORK = 8, job = 30, cut = 1, plan, pt = 0, prun = false, praf = 0, plast = 0, psay = $("fb-pondsay"), pgo = $("fb-hop");
  function solve() { // every frame starts on a refresh and appears at the next refresh after it is done
    var t = 0, f = [], left = cut, shownAt = [0], k = 0; while (t < TICKS) { var w = WORK + (k >= 2 && left > 0 ? job / cut : 0); if (k >= 2 && left > 0) left--; var need = Math.max(1, Math.ceil(w / V - 1e-6)); f.push({ s: t, w: w, n: need }); t += need; shownAt.push(t); k++; }
    var miss = 0, worst = 0; f.forEach(function (e) { if (e.s + e.n <= TICKS) miss += e.n - 1; worst = Math.max(worst, e.n); }); plan = { f: f, at: shownAt, miss: miss, worst: worst };
    psay.textContent = (miss ? miss + (miss > 1 ? " refreshes were" : " refresh was") + " missed. The longest wait was " + (worst * V).toFixed(1) + " ms instead of 13.9." : "No misses. Same " + job + " ms of work, and nobody noticed it.") + (cut > 1 && miss >= cut ? " Each piece is still a little too big, so every one of them causes its own hiccup." : "");
  }
  function pond() {
    var g = fit(pc), W = g.w, H = g.h, l = 16, st = (W - 2 * l) / TICKS, wy = H * .44, i, sm = W < 520; var sk = g.createLinearGradient(0, 0, 0, wy); sk.addColorStop(0, "#dff4ff"); sk.addColorStop(1, "#fff6e3"); g.fillStyle = sk; g.fillRect(0, 0, W, wy); g.fillStyle = "#5bc0de"; g.fillRect(0, wy, W, H * .17); g.fillStyle = "#fff"; g.fillRect(0, wy + H * .17, W, H);
    g.fillStyle = "rgba(255,255,255,.45)"; for (i = 0; i < 16; i++) g.fillRect((i * 97 % 100) / 100 * W, wy + 8 + i * 13 % (H * .14), 18, 1.6); var X = function (t) { return l + t * st; }, by = wy + H * .235, bh = H * .13;
    for (i = 0; i <= TICKS; i++) { var ok = plan.at.indexOf(i) >= 0, x = X(i), y = wy + H * .05; g.strokeStyle = "#cbd8c8"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, wy + H * .17); g.lineTo(x, by + bh + 8); g.stroke(); if (ok) { g.fillStyle = "#0e7490"; g.beginPath(); g.ellipse(x, y + 4, st * .42, H * .034, 0, 0, TAU); g.fill(); g.fillStyle = "#22a34f"; g.beginPath(); g.moveTo(x, y); g.ellipse(x, y, st * .42, H * .034, 0, .25, TAU - .2); g.fill(); } else { g.setLineDash([3, 3]); g.strokeStyle = "#be123c"; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, st * .36, H * .028, 0, 0, TAU); g.stroke(); g.setLineDash([]); } }
    plan.f.forEach(function (f) { var a = X(f.s), u = WORK / V * st, e = Math.min(X(TICKS), a + f.w / V * st); g.fillStyle = "#0ea5e9"; g.fillRect(a + 1, by, u - 1, bh); if (f.w > WORK) { g.fillStyle = f.n > 1 ? "#ff3d9a" : "#84cc16"; g.fillRect(a + u, by, e - a - u - 1, bh); } });
    g.fillStyle = "#0f1f17"; g.textAlign = "left"; g.font = "700 12px " + UI; var ly = by + bh + 24; g.fillStyle = "#0ea5e9"; g.fillRect(l, ly - 9, 11, 11); g.fillStyle = "#2a3b32"; g.fillText(sm ? "normal work" : "normal work, 8 ms a frame", l + 16, ly); var l2 = l + (sm ? 118 : 200); g.fillStyle = "#ff3d9a"; g.fillRect(l2, ly - 9, 11, 11); g.fillStyle = "#2a3b32"; g.fillText(sm ? "late" : "big job, late", l2 + 16, ly); l2 += sm ? 62 : 130; g.fillStyle = "#84cc16"; g.fillRect(l2, ly - 9, 11, 11); g.fillStyle = "#2a3b32"; g.fillText(sm ? "on time" : "big job, on time", l2 + 16, ly);
    var from = 0; plan.at.forEach(function (q) { if (q <= pt) from = q; }); var u2 = pt - Math.floor(pt), lands = plan.at.indexOf(Math.floor(pt) + 1) >= 0 && pt < TICKS, stuck = !lands && pt < TICKS, h = lands ? u2 : 0, tx = X(lands ? Math.floor(pt) + (from === Math.floor(pt) ? h : 0) - (from === Math.floor(pt) ? 0 : (Math.floor(pt) - from) * (1 - h)) + (from === Math.floor(pt) ? 0 : h) : from), jump = lands ? Math.sin(h * Math.PI) * H * .2 : 0, ty = wy + H * .045 - jump, k = Math.min(st * .021, 1.05) + .12; if (sm) k = .58;
    g.save(); g.translate(clamp(tx, 20, W - 20), ty - 14 * k); g.scale(k, k); if (stuck && prun) g.rotate(Math.sin(pt * 20) * .04); g.fillStyle = "#15803d"; [[-20, 8], [20, 8]].forEach(function (e) { g.beginPath(); g.ellipse(e[0], e[1], 11, 7, e[0] * .02, 0, TAU); g.fill(); }); g.fillStyle = "#22a34f"; g.beginPath(); g.ellipse(0, 0, 25, 17 + jump * .05, 0, 0, TAU); g.fill(); g.fillStyle = "#e3f9b4"; g.beginPath(); g.ellipse(4, 6, 15, 8, 0, 0, TAU); g.fill(); [-10, 12].forEach(function (x) { g.fillStyle = "#22a34f"; g.beginPath(); g.arc(x, -16, 9, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + 1, -17, 6, 0, TAU); g.fill(); g.fillStyle = "#0f1f17"; g.beginPath(); g.arc(x + 3, stuck ? -19 : -16, 3, 0, TAU); g.fill(); }); g.strokeStyle = "#0f1f17"; g.lineWidth = 2; g.lineCap = "round"; g.beginPath(); if (stuck) { g.moveTo(-3, -1); g.lineTo(9, -1); } else { g.moveTo(-5, -3); g.quadraticCurveTo(3, 3, 11, -3); } g.stroke(); g.restore();
    if (stuck) { g.fillStyle = "#9f1239"; g.font = "800 13px " + UI; g.textAlign = "center"; g.fillText("same picture again", clamp(tx, 70, W - 70), wy - H * .19); }
  }
  function ptick(t) { praf = 0; pt += Math.min(.05, (t - plast) / 1000) * 2; plast = t; if (pt >= TICKS + .8) pt = 0; pond(); pk(); } function pk() { if (!praf && prun && pseen && !document.hidden) praf = requestAnimationFrame(ptick); } var pseen = false;
  new IntersectionObserver(function (e) { pseen = e[0].isIntersecting; if (pseen) { if (!plan) solve(); pond(); } plast = performance.now(); pk(); }, { rootMargin: "80px" }).observe(pc); document.addEventListener("visibilitychange", function () { plast = performance.now(); pk(); });
  pgo.addEventListener("click", function () { prun = !prun; if (prun && pt > TICKS) pt = 0; pgo.textContent = prun ? "Pause the toad" : "Send the toad"; pgo.setAttribute("aria-pressed", prun); plast = performance.now(); pk(); });
  [].forEach.call(document.querySelectorAll("[data-cut]"), function (b) { b.addEventListener("click", function () { cut = +b.dataset.cut; [].forEach.call(document.querySelectorAll("[data-cut]"), function (o) { o.setAttribute("aria-pressed", o === b); }); solve(); if (!prun) pt = calm ? 3 : pt; pond(); }); });
  $("fb-job").addEventListener("input", function () { job = +this.value; $("fb-jobv").textContent = job + " ms"; solve(); pond(); });
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (ready && !want) { render(); timeline(); } if (plan) pond(); }, 120); });
})();

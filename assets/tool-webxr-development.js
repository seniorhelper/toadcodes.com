(function () {
  "use strict";
  var root = document.getElementById("tool-webxr");
  if (!root) return;
  // [points to link, points to app, reason]
  var R = {
    q1: { w: [2, 0, "People arrive by link or QR code, which a web build serves in one step."], a: [0, 3, "People shop the headset store, and a website is not on that shelf."] },
    q2: { w: [2, 0, "Occasional visitors rarely want to install anything."], a: [0, 2, "Frequent players benefit from an icon in their library."] },
    q3: { w: [2, 0, "A mix of devices suits one web build with a flat fallback."], q: [1, 1, "Quest only works either way."], i: [0, 3, "Safari on iOS has no WebXR, so iPhone camera AR or immersion points to a native app."] },
    q4: { w: [1, 0, "Modest graphics fit browser performance budgets."], a: [0, 3, "Dense graphics need the headroom of a native build."] },
    q5: { w: [1, 0, "An internet connection is acceptable."], a: [0, 2, "Reliable offline play is simpler in an installed app."] },
    q6: { w: [1, 0, "No store purchase system is needed."], a: [0, 2, "Store purchases point toward a store app."] },
    q7: { w: [2, 0, "Frequent changes go live without waiting on a store."], q: [0, 0, "Rare changes make review time matter less."] },
    q8: { w: [1, 0, "Standard browser features are enough."], a: [0, 3, "Deep device features usually require native code."] }
  };
  var verdictEl = document.getElementById("wx-verdict"), wEl = document.getElementById("wx-w"),
    aEl = document.getElementById("wx-a"), why = document.getElementById("wx-why"), last = null;

  function summary(text) {
    var f = document.querySelector('#start [name="summary"]');
    if (f && (f.value === "" || f.value === last)) { f.value = text; last = text; }
  }
  function render() {
    var w = 0, a = 0, n = 0, keys = Object.keys(R), picked = [], i, c, r, verdict;
    for (i = 0; i < keys.length; i++) {
      c = root.querySelector('input[name="' + keys[i] + '"]:checked');
      if (!c) continue;
      r = R[keys[i]][c.value];
      n++; w += r[0]; a += r[1];
      picked.push(r);
    }
    wEl.textContent = String(w);
    aEl.textContent = String(a);
    while (why.firstChild) why.removeChild(why.firstChild);
    picked.forEach(function (p) {
      var li = document.createElement("li");
      li.textContent = p[2];
      why.appendChild(li);
    });
    if (n < keys.length) {
      verdict = n + " of " + keys.length + " answered.";
    } else if (a <= 2) {
      verdict = "Start with a link (WebXR).";
    } else if (a >= w) {
      verdict = "Plan on a store app.";
    } else {
      verdict = "Link first, then an app if people keep coming back. Check the app reasons below early.";
    }
    verdictEl.textContent = verdict;
    if (n === keys.length) summary("Link or app helper: " + verdict + " (link " + w + ", app " + a + ")");
  }
  root.addEventListener("change", render);
  render();
})();

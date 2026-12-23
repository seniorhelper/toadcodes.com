(function () {
  "use strict";
  var root = document.getElementById("tool-gamecost");
  if (!root) return;
  // value: [points, label, driver explanation]
  var G = {
    "gc-plat": { web: [1, "Web browser build", "One platform keeps testing small."], mob: [2, "Phone app build", "Store release and many screen sizes."], vr: [3, "VR headset build", "Comfort, performance and on-headset testing."], two: [5, "Two platforms", "A second set of controls, tuning and testing."], all: [8, "Web, phone and headset", "Three sets of controls, tuning and testing."] },
    "gc-content": { s: [1, "One level or arena", "A small content set."], m: [4, "5 to 10 levels", "Design, art and testing repeat for each level."], l: [8, "Many levels or a world", "Content is the largest job here."] },
    "gc-art": { s: [1, "Simple stylized art", "Modest art load."], m: [3, "Detailed stylized art", "Unique models and animation add up."], l: [7, "Realistic art", "Realistic models, materials and animation take far more work."] },
    "gc-mp": { s: [0, "Solo play", "No networking."], m: [2, "Leaderboard or turns", "Needs a server and cheat handling."], l: [7, "Live multiplayer", "Networking, servers and testing with real lag."] }
  };
  var F = {
    save: [1, "Saved progress and accounts", "Accounts bring a server and privacy duties."],
    iap: [2, "In-game purchases", "Store rules, receipts and refund cases."],
    story: [3, "Story and characters", "Writing, animation and possibly voice."],
    editor: [5, "Level editor or player content", "You are building a second product, plus moderation."],
    admin: [2, "Admin dashboard", "Separate screens and logins for your staff."],
    hands: [2, "Hand tracking", "Its own interaction design and testing."],
    lang: [1, "Several languages", "Translation and layout checks."]
  };
  var sizeEl = document.getElementById("gc-size"), note = document.getElementById("gc-note"),
    top = document.getElementById("gc-top"), list = document.getElementById("gc-list"), last = null;
  function fill(el, items) {
    while (el.firstChild) el.removeChild(el.firstChild);
    items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; el.appendChild(li); });
  }
  function summary(text) {
    var f = document.querySelector('#start [name="summary"]');
    if (f && (f.value === "" || f.value === last)) { f.value = text; last = text; }
  }
  function render() {
    var picked = [], done = 0, keys = Object.keys(G), vr = false, i, c, total = 0, size;
    for (i = 0; i < keys.length; i++) {
      c = root.querySelector('input[name="' + keys[i] + '"]:checked');
      if (!c) continue;
      done++;
      picked.push(G[keys[i]][c.value]);
      if (keys[i] === "gc-plat") vr = c.value === "vr" || c.value === "all" || c.value === "two";
    }
    var boxes = root.querySelectorAll('input[name="gc-f"]:checked');
    for (i = 0; i < boxes.length; i++) picked.push(F[boxes[i].value]);
    picked.forEach(function (p) { total += p[0]; });
    fill(list, picked.map(function (p) { return p[1]; }));
    fill(top, picked.filter(function (p) { return p[0] > 0; })
      .sort(function (a, b) { return b[0] - a[0]; })
      .slice(0, 3)
      .map(function (p) { return p[1] + ": " + p[2]; }));
    if (done < keys.length) {
      sizeEl.textContent = "-";
      note.textContent = "Choose platform, content, art and players (" + done + " of " + keys.length + " done).";
      return;
    }
    size = total <= 6 ? "S" : total <= 12 ? "M" : total <= 20 ? "L" : "XL";
    sizeEl.textContent = size;
    note.textContent = {
      S: "A focused game. A good shape for a first release or a prototype.",
      M: "A solid project. Prototype the core action before fixing scope.",
      L: "A large project. Consider shipping a smaller first version.",
      XL: "Very large. Cut or phase it; it may need a larger partner team."
    }[size] + (boxes.length && !vr && root.querySelector('input[value="hands"]').checked ? " Note: hand tracking applies to headset builds." : "");
    summary("Game scope size " + size + ". Features: " + picked.map(function (p) { return p[1]; }).join(", ") + ".");
  }
  root.addEventListener("change", render);
  render();
})();

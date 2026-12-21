(function () {
  "use strict";
  var root = document.getElementById("ars-form");
  if (!root) return;

  // effort: 1 = under an hour, 2 = a day or two, 3 = a real project
  var Q = [
    { t: "Your key facts (what you do, where, prices or starting prices, hours) are written as plain text on the page, not only in images or sliders.", e: 1, fix: "Rewrite the key facts as text near the top of each main page. Start with services and prices." },
    { t: "Your robots.txt exists and you decided on purpose which crawlers may read what.", e: 1, fix: "Open yourdomain.com/robots.txt. Decide: allow search, and choose a stance on AI training. Write it down." },
    { t: "You have an accurate sitemap.xml that lists your real pages.", e: 1, fix: "Generate a sitemap, remove dead URLs, submit it in the search consoles you use." },
    { t: "You review what assistants say about your business, at least quarterly.", e: 1, fix: "Ask two or three assistants about your business and your top service. Note errors. Fix the source pages." },
    { t: "You have an llms.txt file. (Weak evidence it helps citations, but it is cheap.)", e: 1, fix: "Add a short llms.txt: who you are, your main pages, contact. Do not expect rankings from it." },
    { t: "Your main content appears without running scripts (rendered in the HTML, not built after load).", e: 2, fix: "View the page source. If your text is missing, move it into the HTML or render it on the server." },
    { t: "Your pages carry schema.org structured data (organization, services, FAQ) that matches what is visible.", e: 2, fix: "Add JSON-LD for your organization and each service. Only mark up facts that appear on the page." },
    { t: "Forms and buttons work by keyboard and have real labels, so software can operate them.", e: 2, fix: "Tab through your contact form. Add labels to every field, and make every control reachable and visible when focused." },
    { t: "You publish a machine-readable summary of services, areas and how to start a request (for example a JSON file).", e: 2, fix: "Publish a small JSON file listing services, starting prices, areas and the intake link. Keep it in step with the site." },
    { t: "An agent can start a request for you, and a person confirms anything binding before it happens.", e: 3, fix: "Make the intake form clear and complete. Optionally add WebMCP tools that prefill or look up, never submit." }
  ];
  var ANS = [["y", "Yes"], ["p", "Partly"], ["n", "No"]];
  var EL = { 1: "Under an hour", 2: "A day or two", 3: "A small project" };
  var vals = {};
  var i, j;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  for (i = 0; i < Q.length; i++) {
    var fs = el("fieldset");
    fs.appendChild(el("legend", "", (i + 1) + ". " + Q[i].t));
    for (j = 0; j < ANS.length; j++) {
      var lab = el("label", "opt");
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "ars-q" + i;
      inp.value = ANS[j][0];
      inp.setAttribute("data-q", String(i));
      lab.appendChild(inp);
      lab.appendChild(document.createTextNode(ANS[j][1]));
      fs.appendChild(lab);
    }
    root.appendChild(fs);
  }
  var row = el("div", "hero-ctas");
  row.style.margin = "12px 0 0";
  var reset = el("button", "btn btn-line btn-sm", "Clear answers");
  reset.type = "button";
  row.appendChild(reset);
  root.appendChild(row);

  var out = document.getElementById("ars-out");
  var scoreEl = document.getElementById("ars-score");
  var meter = document.getElementById("ars-meter");
  var lastWritten = null;

  function writeSummary(text) {
    var f = document.querySelector('#start [name="summary"]');
    if (!f) return;
    if (f.value === "" || f.value === lastWritten) {
      f.value = text;
      lastWritten = text;
    }
  }

  function render() {
    var pts = 0, todo = [], k, a, got;
    for (k = 0; k < Q.length; k++) {
      a = vals[k] || "n";
      got = a === "y" ? 1 : a === "p" ? 0.5 : 0;
      pts += got;
      if (got < 1) todo.push({ idx: k, lost: 1 - got });
    }
    todo.sort(function (x, y) {
      return Q[x.idx].e - Q[y.idx].e || y.lost - x.lost || x.idx - y.idx;
    });
    var n = Object.keys(vals).length;
    scoreEl.textContent = n === 0 ? "Answer to see" : pts + " / 10";
    meter.style.width = Math.max(pts * 10, 4) + "%";
    while (out.firstChild) out.removeChild(out.firstChild);
    if (n === 0) {
      out.appendChild(el("p", "note", "Yes is one point, partly is half a point. Unanswered counts as no."));
      return;
    }
    if (!todo.length) {
      out.appendChild(el("p", "", "Ten out of ten. Keep the facts current and re-check quarterly."));
    } else {
      out.appendChild(el("h3", "", "Fixes, cheapest first"));
      var ol = el("ol", "bp-phases");
      var lines = [];
      for (k = 0; k < todo.length; k++) {
        var q = Q[todo[k].idx];
        var li = el("li");
        li.appendChild(el("b", "", q.fix + " "));
        li.appendChild(el("span", "note", "(" + EL[q.e] + ")"));
        ol.appendChild(li);
        if (k < 5) lines.push((k + 1) + ". " + q.fix);
      }
      out.appendChild(ol);
      writeSummary("Agent-ready score: " + pts + "/10. Next fixes:\n" + lines.join("\n"));
    }
    var cta = el("div", "hero-ctas");
    cta.style.margin = "14px 0 0";
    var link = document.createElement("a");
    link.className = "btn btn-go btn-sm";
    link.href = "#start";
    link.textContent = "Get help with these fixes";
    cta.appendChild(link);
    out.appendChild(cta);
  }

  root.addEventListener("change", function (e) {
    var t = e.target;
    if (t && t.getAttribute && t.getAttribute("data-q") !== null) {
      vals[t.getAttribute("data-q")] = t.value;
      render();
    }
  });
  reset.addEventListener("click", function () {
    var inputs = root.querySelectorAll("input[type=radio]");
    for (var m = 0; m < inputs.length; m++) inputs[m].checked = false;
    vals = {};
    render();
  });
})();

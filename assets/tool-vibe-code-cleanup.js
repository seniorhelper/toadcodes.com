(function () {
  "use strict";
  var root = document.getElementById("lrc-form");
  if (!root) return;

  // weight = how bad a "no" is. why = plain-English reason shown in the fix-first list.
  var Q = [
    { t: "Is row-level security (or an equivalent rule) turned on for every table that holds user data?", w: 10, why: "Without it, the database may hand any signed-in visitor, or even a stranger, other people's records. This is the most common serious gap in AI-built apps." },
    { t: "Have you confirmed that no secret keys (payment secret keys, service-role keys, private API keys) appear in the code the browser downloads?", w: 10, why: "Anything in browser code is public. A leaked secret key lets someone else spend your money or read your data. Replace it first, investigate second." },
    { t: "Does the server check that each user may see each record, instead of only hiding buttons on the screen?", w: 9, why: "Hidden buttons are decoration. The rule has to live on the server, or a curious user can reach data the screen never showed them." },
    { t: "If you take payments: does your server verify the signature on payment webhooks before trusting them? (No payments? Answer yes.)", w: 9, why: "Unverified webhooks can mark orders paid that were never paid, or grant access for free." },
    { t: "Are the code repository, hosting, domain, database and payment accounts all registered to your own email, not a freelancer's or a tool's default?", w: 8, why: "If someone else holds the keys, you do not own the business. Moving accounts is quick now and painful after a dispute." },
    { t: "Has a backup been restored at least once, as a test, to a separate place?", w: 8, why: "A backup you have never restored is a hope, not a backup. The first restore attempt should not happen on your worst day." },
    { t: "Are login, sign-up and any AI-powered feature rate-limited, with a spending cap set at your AI provider?", w: 7, why: "Without limits, one script or one viral post can run up a large bill or lock real users out." },
    { t: "Could someone other than the AI tool rebuild and redeploy the app from your repository, with the steps written down?", w: 7, why: "If only the tool can ship the app, you are locked in. Written steps turn a crisis into a checklist." },
    { t: "Are test data and live data kept in separate databases, with separate test and live payment keys?", w: 6, why: "Mixing them leads to test orders in real reports, real customers emailed by test scripts, and deleted live data." },
    { t: "Do errors get recorded somewhere you actually look, with an alert when something breaks?", w: 6, why: "If you learn about outages from customers, you are already late. Even a simple error log and an email alert changes that." },
    { t: "Does password reset work end to end, and does a reset link stop working after one use?", w: 6, why: "Reset is a favorite weak spot: broken flows lock out real users, and reusable links let others in." },
    { t: "Do you know which outside packages the app depends on, and has anyone checked them for known problems in the last six months?", w: 4, why: "Old packages collect published vulnerabilities. A quick audit and update pass is cheap and shrinks the list." }
  ];
  var ANS = [["y", "Yes"], ["n", "No"], ["u", "Not sure"]];
  var vals = {};
  var fs, i, j;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  for (i = 0; i < Q.length; i++) {
    fs = el("fieldset");
    var lg = el("legend", "", (i + 1) + ". " + Q[i].t);
    fs.appendChild(lg);
    for (j = 0; j < ANS.length; j++) {
      var lab = el("label", "opt");
      var inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "lrc-q" + i;
      inp.value = ANS[j][0];
      inp.setAttribute("data-q", String(i));
      lab.appendChild(inp);
      lab.appendChild(document.createTextNode(ANS[j][1]));
      fs.appendChild(lab);
    }
    root.appendChild(fs);
  }

  var btnRow = el("div", "hero-ctas");
  btnRow.style.margin = "12px 0 0";
  var reset = el("button", "btn btn-line btn-sm", "Clear answers");
  reset.type = "button";
  btnRow.appendChild(reset);
  root.appendChild(btnRow);

  var out = document.getElementById("lrc-out");
  var scoreEl = document.getElementById("lrc-score");
  var meter = document.getElementById("lrc-meter");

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
    var total = 0, risk = 0, items = [], k, a, risky;
    for (k = 0; k < Q.length; k++) {
      a = vals[k] || "u";
      total += Q[k].w;
      if (a === "n") risky = Q[k].w;
      else if (a === "u") risky = Q[k].w * 0.7;
      else risky = 0;
      risk += risky;
      if (a !== "y") items.push({ idx: k, a: a, r: risky });
    }
    items.sort(function (x, y) { return y.r - x.r || x.idx - y.idx; });
    var pct = Math.round(100 - (risk / total) * 100);
    var answered = Object.keys(vals).length;
    scoreEl.textContent = answered === 0 ? "Answer to see" : pct + "%";
    meter.style.width = Math.max(pct, 4) + "%";

    while (out.firstChild) out.removeChild(out.firstChild);
    if (answered === 0) {
      out.appendChild(el("p", "note", "Pick an answer for each question. Skipped ones count as not sure, because that is usually the honest answer."));
      return;
    }
    if (!items.length) {
      out.appendChild(el("p", "", "Every answer is yes. Good. Confirm the ones you were guessing at, then run a real review before launch."));
    } else {
      out.appendChild(el("h3", "", "Fix first, in this order"));
      var ol = el("ol", "bp-phases");
      var lines = [];
      for (k = 0; k < items.length; k++) {
        var it = items[k];
        var li = el("li");
        var b = el("b", "", (it.a === "n" ? "No: " : "Not sure: "));
        li.appendChild(b);
        li.appendChild(document.createTextNode(Q[it.idx].t + " "));
        li.appendChild(el("span", "note", Q[it.idx].why));
        ol.appendChild(li);
        if (k < 5) lines.push((k + 1) + ". " + Q[it.idx].t + " (" + (it.a === "n" ? "no" : "not sure") + ")");
      }
      out.appendChild(ol);
      writeSummary("Launch-readiness check: " + pct + "% ready. Top fixes:\n" + lines.join("\n"));
    }
    var cta = el("div", "hero-ctas");
    cta.style.margin = "14px 0 0";
    var link = document.createElement("a");
    link.className = "btn btn-go btn-sm";
    link.href = "#start";
    link.textContent = "Send this list to a developer";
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
    for (var n = 0; n < inputs.length; n++) inputs[n].checked = false;
    vals = {};
    render();
  });
})();

(function () {
  'use strict';
  var root = document.getElementById('tool-missed');
  if (!root) return;
  var g = function (id) { return document.getElementById(id); };
  var miss = g('mc-miss'), nw = g('mc-new'), cl = g('mc-close'), job = g('mc-job');
  var o = [g('mc-o1'), g('mc-o2'), g('mc-o3'), g('mc-o4')];
  var last = null;
  function n(e, max) { var v = parseFloat(e.value); if (!isFinite(v) || v < 0) v = 0; return Math.min(v, max || 1e7); }
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function run() {
    var calls = n(miss) * 4.33 * (n(nw, 100) / 100);
    var wins = calls * (n(cl, 100) / 100);
    var month = wins * n(job);
    o[0].textContent = (Math.round(calls * 10) / 10).toLocaleString('en-US');
    o[1].textContent = (Math.round(wins * 10) / 10).toLocaleString('en-US');
    o[2].textContent = money(month);
    o[3].textContent = money(month * 12);
    var text = 'Missed-call math (my own numbers, not a promise): about ' + money(month) + ' per month at stake from ' + n(miss) + ' missed calls a week.';
    var f = document.querySelector('#start [name="summary"]');
    if (f && (f.value === '' || f.value === last)) { f.value = text; last = text; }
  }
  [miss, nw, cl, job].forEach(function (e) { e.addEventListener('input', run); });
  run();
})();

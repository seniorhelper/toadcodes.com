(function () {
  'use strict';
  var root = document.getElementById('tool-contractor');
  if (!root) return;
  var ids = ['price', 'seats', 'hrs', 'rate', 'cut', 'quote', 'up'];
  var el = {};
  ids.forEach(function (k) { el[k] = document.getElementById('cb-' + k); });
  var out = {};
  ['sub', 'cus', 'be', 't1', 't2', 'msg'].forEach(function (k) { out[k] = document.getElementById('cb-' + k); });
  var last = null;
  function n(k) { var v = parseFloat(el[k].value); return isFinite(v) && v >= 0 ? Math.min(v, 1e7) : 0; }
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function run() {
    var cut = Math.min(n('cut'), 100) / 100;
    var dbl = n('hrs') * 4.33 * n('rate');
    var sub = n('price') * n('seats') + dbl;
    var cus = n('up') / 12 + dbl * (1 - cut);
    var quote = n('quote');
    var save = sub - cus;
    var be, msg;
    if (save <= 0) {
      be = 'Never at these numbers';
      msg = 'On your numbers, subscribing costs less each month than building. That is a fine answer. Keep the software you have.';
    } else {
      var m = Math.ceil(quote / save);
      be = quote === 0 ? 'Month 0' : 'Month ' + m;
      msg = m > 60 ? 'Break-even lands after year 5, so the build does not pay back inside five years on these numbers.' : 'The build costs more up front and costs less each month after that. Break-even is when the savings add up to the quote.';
    }
    var t1 = sub * 60, t2 = quote + cus * 60;
    out.sub.textContent = money(sub);
    out.cus.textContent = money(cus);
    out.be.textContent = be;
    out.t1.textContent = money(t1);
    out.t2.textContent = money(t2);
    out.msg.textContent = msg;
    var text = 'Subscribe-or-build planning estimate (my own numbers): subscribe ' + money(sub) + '/mo, build ' + money(cus) + '/mo, break-even: ' + be + ', 5-year totals ' + money(t1) + ' vs ' + money(t2) + '.';
    var f = document.querySelector('#start [name="summary"]');
    if (f && (f.value === '' || f.value === last)) { f.value = text; last = text; }
  }
  ids.forEach(function (k) { el[k].addEventListener('input', run); });
  run();
})();

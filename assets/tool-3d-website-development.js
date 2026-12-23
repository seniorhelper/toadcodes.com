(function () {
  "use strict";
  var root = document.getElementById("tool-3d");
  if (!root) return;
  var last = null;
  function $(id) { return document.getElementById(id); }
  function num(id) { var v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : 0; }
  function secs(s) { return s < 0.1 && s > 0 ? "under 0.1 s" : s.toFixed(1) + " s"; }
  function summary(text) {
    var f = document.querySelector('#start [name="summary"]');
    if (f && (f.value === "" || f.value === last)) { f.value = text; last = text; }
  }
  function render(e) {
    var page = num("tw-page") / 1000, lib = num("tw-lib") / 1000, model = num("tw-model"), tex = num("tw-texmb"),
      count = Math.round(num("tw-count")), size = parseInt($("tw-size").value, 10), mbps = num("tw-mbps"),
      target = num("tw-target"), ktx = $("tw-ktx").checked, list = $("tw-cuts");
    while (list.firstChild) list.removeChild(list.firstChild);
    function add(text) { var li = document.createElement("li"); li.textContent = text; list.appendChild(li); }
    var mem = count * size * size * (ktx ? 1 : 4) * 4 / 3 / 1048576;
    $("tw-mem").textContent = Math.round(mem) + " MiB";
    if (!mbps || !target) {
      $("tw-t1").textContent = $("tw-t2").textContent = "-";
      $("tw-msg").textContent = "Enter a download speed and a target above zero.";
      return;
    }
    var total = page + lib + model + tex, t1 = page * 8 / mbps, t2 = total * 8 / mbps;
    $("tw-t1").textContent = secs(t1);
    $("tw-t2").textContent = secs(t2);
    var over = total - target * mbps / 8, msg;
    if (over > 0) {
      msg = "Over target. Remove or defer about " + over.toFixed(1) + " MB. Biggest items first:";
      [["Textures", tex, "resize them (half the width is a quarter of the pixels) and compress"],
       ["Models", model, "simplify geometry, apply mesh compression, load extra models on demand"],
       ["Library and code", lib, "import only what you use and split the rest"],
       ["Page", page, "resize and compress images"]]
        .filter(function (x) { return x[1] > 0; })
        .sort(function (a, b) { return b[1] - a[1]; })
        .slice(0, 3)
        .forEach(function (x) { add(x[0] + " (" + x[1].toFixed(2) + " MB): " + x[2] + "."); });
    } else {
      msg = "Within target, with " + (-over).toFixed(1) + " MB to spare.";
    }
    if (mem > 256) add("Texture memory is high for phones (our working line is 256 MiB). Use smaller sizes" + (ktx ? "." : " or GPU-compressed textures."));
    if (size === 4096) add("4096 textures: keep them only where the camera gets very close.");
    $("tw-msg").textContent = msg;
    if (e) summary("3D weight budget: " + total.toFixed(1) + " MB, 3D ready in about " + secs(t2) + " at " + mbps + " Mbps (target " + target + " s), texture memory " + Math.round(mem) + " MiB.");
  }
  root.addEventListener("input", render);
  root.addEventListener("change", render);
  render();
})();

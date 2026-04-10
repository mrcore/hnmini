Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.coordinateConvert = function(t) {
  var e = t.slice(0, 1),
    r = t.split(/[N|S|E|W]/)[1].split("°"),
    n = Number(r[0]),
    a = Number(r[1].split("'")[0]),
    i = n + Number((a / 60).toFixed(6));
  return "W" === e || "S" === e ? -i : i
}, exports.getFlatternDistance = function(t, e, r, n) {
  var a = Math.PI;

  function i(t) {
    return t * a / 180
  }
  var s, o, u, l, p = i((t + r) / 2),
    c = i((t - r) / 2),
    M = i((e - n) / 2),
    h = Math.sin(c),
    v = Math.sin(M),
    x = Math.sin(p);
  return s = (h *= h) * (1 - (v *= v)) + (1 - (x *= x)) * v, o = (1 - h) * (1 - v) + x * v, u = Math.atan(Math.sqrt(s / o)), l = Math.sqrt(s * o) / u, 2 * u * 6378137 * (1 + 1 / 298.257 * ((3 * l - 1) / 2 / o * x * (1 - h) - (3 * l + 1) / 2 / s * (1 - x) * h))
}, exports.plottingScale = void 0;
exports.plottingScale = [1e6, 5e5, 2e5, 1e5, 5e4, 2e4, 1e4, 5e3, 2e3, 1e3, 500, 200, 100, 50, 50, 20, 10];
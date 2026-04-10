Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getTimeSpan = exports.formatRemainTime = exports.formatTime = exports.fillNumber = exports.formatNormalizedPrice = exports.normalizedPrice = exports.formatPrice = exports.formatDate = void 0;
var e = function(e, r) {
  for (var t = 0, o = r - (e + "").length; t < o; t++) e = "0" + e;
  return e + ""
};
exports.formatDate = function(r, t) {
  if (!r) return "";
  var o = new Date(r);
  return t.replace(/yyyy|YYYY/, "" + o.getFullYear()).replace(/yy|YY/, e(o.getFullYear() % 100, 2)).replace(/mm|MM/, e(o.getMonth() + 1, 2)).replace(/m|M/g, "" + o.getMonth() + 1).replace(/dd|DD/, e(o.getDate(), 2)).replace(/d|D/g, "" + o.getDate()).replace(/hh|HH/, e(o.getHours(), 2)).replace(/h|H/g, "" + o.getHours()).replace(/ii|II/, e(o.getMinutes(), 2)).replace(/i|I/g, "" + o.getMinutes()).replace(/ss|SS/, e(o.getSeconds(), 2)).replace(/s|S/g, "" + o.getSeconds()).replace(/w/g, "" + o.getDay()).replace(/W/g, ['_("日")', '_("一")', '_("二")', '_("三")', '_("四")', '_("五")', '_("六")'][o.getDay()])
}, exports.formatPrice = function(e, r) {
  return void 0 === r && (r = 2), (Number(e) / 100).toFixed(r).replace(/([0-9]+(\.[0-9]+[1-9])?)(\.?0+$)/, "$1")
}, exports.normalizedPrice = function(e, r) {
  return void 0 === r && (r = 2), ((Number(e) || 0) / 100).toFixed(r)
}, exports.formatNormalizedPrice = function(e) {
  var r = e.split(".");
  return r.length < 1 ? e : "00" === r[1] ? r[0] : e
}, exports.fillNumber = function(e, r) {
  void 0 === r && (r = 2);
  for (var t = e.toString(); t.length < r;) t = "0" + t;
  return t
};
var r = function(e) {
  var r = e.toString();
  return r[1] ? r : "0" + r
};
exports.formatTime = function(e) {
  var t = e,
    o = Math.floor(t / 86400);
  t -= 60 * o * 60 * 24;
  var a = Math.floor(t / 3600);
  t -= 3600 * a;
  var n = Math.ceil(t / 60);
  60 === n && (a++, n = 0), t -= 60 * Math.floor(t / 60);
  var i = "";
  return o > 0 && (i += r(o) + "天"), a > 0 && (i += r(a) + "小时"), n > 0 && (i += r(n) + "分"), i
}, exports.formatRemainTime = function(e) {
  if (isNaN(e)) return ["0", "0", "0", "0"];
  e = Math.floor(e);
  var r = Math.floor(e / 3600 / 24),
    t = 24 * r * 3600,
    o = Math.floor((e - t) / 3600),
    a = 3600 * o,
    n = Math.floor((e - t - a) / 60);
  return [r, o, n, e - t - a - 60 * n]
}, exports.getTimeSpan = function(e, r) {
  var t = r - e,
    o = Math.floor(t / 3600 / 24),
    a = 24 * o * 3600,
    n = Math.floor((t - a) / 3600),
    i = 3600 * n,
    l = Math.floor((t - a - i) / 60);
  return [o, n, l, t - a - i - 60 * l]
};
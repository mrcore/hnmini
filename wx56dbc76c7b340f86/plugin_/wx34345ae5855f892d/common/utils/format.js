Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getLastMonth = exports.getMonthLastDay = exports.formatPrice = exports.formatSoldAmount = exports.formatDate = exports.addZero = exports.formatTime = exports.fillNumber = exports.normalizedPrice = void 0, exports.normalizedPrice = function(e, t) {
  return void 0 === t && (t = 2), ((e || 0) / 100).toFixed(t)
}, exports.fillNumber = function(e, t) {
  void 0 === t && (t = 2);
  for (var r = e.toString(); r.length < t;) r = "0" + r;
  return r
};
var e = function(e) {
  var t = e.toString();
  return t[1] ? t : "0" + t
};
exports.formatTime = function(t) {
  var r = t,
    o = Math.floor(r / 3600);
  r -= 3600 * o;
  var a = Math.ceil(r / 60);
  60 === a && (o++, a = 0), r -= 60 * Math.floor(r / 60);
  var n = "";
  return o > 0 && (n += e(o) + "小时"), a > 0 && (n += e(a) + "分"), n
}, exports.addZero = function(e, t) {
  for (var r = 0, o = t - (e + "").length; r < o; r++) e = "0" + e;
  return e + ""
}, exports.formatDate = function(e, t) {
  if (!e) return "";
  var r = new Date(1 * e);
  return t.replace(/yyyy|YYYY/, r.getFullYear()).replace(/yy|YY/, exports.addZero(r.getFullYear() % 100, 2)).replace(/mm|MM/, exports.addZero(r.getMonth() + 1, 2)).replace(/m|M/g, r.getMonth() + 1).replace(/dd|DD/, exports.addZero(r.getDate(), 2)).replace(/d|D/g, r.getDate()).replace(/hh|HH/, exports.addZero(r.getHours(), 2)).replace(/h|H/g, r.getHours()).replace(/ii|II/, exports.addZero(r.getMinutes(), 2)).replace(/i|I/g, r.getMinutes()).replace(/ss|SS/, exports.addZero(r.getSeconds(), 2)).replace(/s|S/g, r.getSeconds()).replace(/w/g, r.getDay()).replace(/W/g, ['_("日")', '_("一")', '_("二")', '_("三")', '_("四")', '_("五")', '_("六")'][r.getDay()])
}, exports.formatSoldAmount = function(e, t) {
  return void 0 === t && (t = 1), e >= 1e4 ? (e / 1e4).toFixed(t).replace(/([0-9]+(\.[0-9]+[1-9])?)(\.?0+$)/, "$1") + "万" : e.toString()
}, exports.formatPrice = function(e, t) {
  return void 0 === t && (t = 2), (e / 100).toFixed(t).replace(/([0-9]+(\.[0-9]+[1-9])?)(\.?0+$)/, "$1")
}, exports.getMonthLastDay = function(e) {
  return new Date((new Date).getFullYear(), Number(e), 0).getDate()
}, exports.getLastMonth = function() {
  var e = new Date,
    t = e.getFullYear(),
    r = String(e.getMonth());
  return "0" === r && (t -= 1, r = "12"), 1 === String(r).length && (r = "0" + r), t + "-" + r
};
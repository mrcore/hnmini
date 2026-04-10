var e = function() {
  return (e = Object.assign || function(e) {
    for (var t, r = 1, s = arguments.length; r < s; r++)
      for (var n in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function(e) {
  return e >= 10 ? e + "" : "0" + e
};
exports.default = function(r) {
  var s = function(e) {
      try {
        return e ? e.detailInfo : ""
      } catch (e) {
        return ""
      }
    }(r.addressInfo),
    n = function(e) {
      try {
        return e ? "" + (e.provinceName || "") + (e.cityName || "") + (e.countyName || "") + (e.detailInfo || "") : ""
      } catch (e) {
        return ""
      }
    }(r.addressInfo),
    u = function(e) {
      try {
        if ("{}" === JSON.stringify(e)) return "";
        var r = e.startBusinessHour,
          s = void 0 === r ? 0 : r,
          n = e.endBusinessHour,
          u = void 0 === n ? 0 : n,
          i = e.startBusinessMinute,
          a = void 0 === i ? 0 : i,
          o = e.endBusinessMinute,
          c = void 0 === o ? 0 : o;
        if (0 === s && 0 === u && 0 === a && 0 === c) return "";
        var d = s > u || s === u && a > c,
          f = t(s) + ":" + t(a);
        console.log("startTime>>>", f);
        var v = (d ? "次日" : "") + t(u) + ":" + t(c),
          l = new Date,
          m = l.getTime(),
          g = l.getDate(),
          p = !0;
        if (d) {
          l.setHours(0), l.setMinutes(0);
          var y = l.getTime();
          l.setHours(u), l.setMinutes(c);
          var M = l.getTime();
          l.setHours(s), l.setMinutes(s);
          var T = l.getTime();
          l.setDate(g + 1), l.setHours(u), l.setMinutes(c);
          var H = l.getTime();
          p = m > y && m < M || m > T && m < H
        } else {
          l.setHours(s), l.setMinutes(s);
          var h = l.getTime();
          l.setHours(u), l.setMinutes(c);
          var D = l.getTime();
          (m < h || m > D) && (p = !1)
        }
        return p ? "00:00" === f && "24:00" === v ? "门店营业中 · 24小时营业" : "门店营业中 · " + f + "-" + v : "门店已打烊 · " + f + "开始营业"
      } catch (e) {
        return ""
      }
    }(r),
    i = r.addressInfo && r.addressInfo.telNumber || "";
  return e({
    addressDesc: s,
    openDuration: u,
    telNum: i,
    showDetail: !!(s && u && i),
    addressFullText: n
  }, r)
};
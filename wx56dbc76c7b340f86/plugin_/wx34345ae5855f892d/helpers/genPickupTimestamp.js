var e = function() {
  for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
  var n = Array(e),
    i = 0;
  for (t = 0; t < r; t++)
    for (var u = arguments[t], o = 0, a = u.length; o < a; o++, i++) n[i] = u[o];
  return n
};
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getPickupMerchantSetTimestamp = exports.getEndDayTime = exports.transPickupBusiData = exports.genPickupTimestamp = exports.getTimeTickStr = exports.getTimeDayStr = void 0;
var t = 60 * (new Date).getTimezoneOffset() * 1e3,
  r = function(e, t) {
    return Math.floor(e / 6e4) === Math.floor(t / 6e4)
  },
  n = function(t, n, i) {
    if (n < t) return [];
    if (r(n, t)) return [t];
    for (var u = Math.ceil(t / i), o = Math.floor(n / i), a = [], s = u; s <= o; ++s) a.push(s * i);
    return r(a[0], t) || (a = e([t], a)), r(a[a.length - 1], n) || (a = e(a, [n])), a[a.length - 1] >= 864e5 && (a = a.slice(0, a.length - 1)), a
  },
  i = function(e, t, r, i, u, o) {
    var a = Math.max(t, i),
      s = Math.min(r, u);
    return n(a, s, o).map((function(t) {
      return t + 864e5 * e
    }))
  },
  u = function(e) {
    return e >= 10 ? String(e) : "0" + e
  };
exports.getTimeDayStr = function(e) {
  var t = new Date(1e3 * Math.floor(Date.now() / 1e3));
  t.setHours(0), t.setMinutes(0), t.setSeconds(0);
  var r = t.getTime(),
    n = new Date(e),
    i = Math.floor((e - r) / 864e5),
    o = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][n.getDay()];
  return (["今天", "明天", "后天"][i] || "" + u(n.getMonth() + 1) + u(n.getDate())) + (o ? "(" + o + ")" : "")
}, exports.getTimeTickStr = function(e) {
  var t = new Date(e);
  return u(t.getHours()) + ":" + u(t.getMinutes())
}, exports.genPickupTimestamp = function(r, u, o, a, s) {
  return function(t, r, u, o, a) {
    var s = Math.floor(t / 864e5),
      p = Math.ceil(r / 864e5) - 1;
    if (s > p) return [];
    if (s === p) {
      var c = 864e5 * s;
      return [i(s, t - c, r - c, u, o, a)]
    }
    for (var m = n(u, o, a), f = [], T = function(e) {
        f.push(m.map((function(t) {
          return t + 864e5 * e
        })))
      }, g = s + 1; g < p; ++g) T(g);
    var l = i(s, t - 864e5 * s, 864e5, u, o, a),
      h = i(p, 0, r - 864e5 * p, u, o, a);
    return e([l], f, [h])
  }(r - t, u - t, o, a, s).filter((function(e) {
    return e.length > 0
  })).map((function(e) {
    return e.map((function(e) {
      return e + t
    }))
  })).map((function(e) {
    return {
      rowLabel: exports.getTimeDayStr(e[0]),
      optionItemList: e.map((function(e) {
        return {
          timeText: exports.getTimeTickStr(e),
          timestamp: e
        }
      }))
    }
  }))
}, exports.transPickupBusiData = function(e) {
  return e ? {
    startBusiTime: 60 * (60 * e.startBusinessHour + e.startBusinessMinute) * 1e3,
    endBusiTime: 60 * (60 * e.endBusinessHour + e.endBusinessMinute) * 1e3
  } : {}
}, exports.getEndDayTime = function(e) {
  var t = new Date(1e3 * Math.floor(e / 1e3));
  return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.getTime() + 864e5
};
var o = function(e) {
    return e.split(":").map((function(e) {
      return Number(e)
    }))
  },
  a = function(e) {
    var t = e.pickupTimeType,
      r = e.pickupTime,
      n = o(r),
      i = n[0],
      u = n[1],
      a = new Date(1e3 * Math.floor(Date.now() / 1e3));
    return a.setSeconds(0), a.setMinutes(u), 1 === t ? a.setHours(24 + i) : a.setHours(i), a
  },
  s = function(e, t) {
    void 0 === t && (t = 0);
    var r = e.pickupTimeType,
      n = e.pickupTime;
    return 1 === r && t++, ["", "明天", "后天"][t] + n
  };
exports.getPickupMerchantSetTimestamp = function(e) {
  for (var t, r = e.sort((function(e, t) {
      if (e.pickupTimeType !== t.pickupTimeType) return e.pickupTimeType - t.pickupTimeType;
      var r = o(e.genOrderTime),
        n = r[0],
        i = r[1],
        u = o(t.genOrderTime),
        a = u[0],
        s = u[1];
      return n !== a ? n - a : i - s
    })), n = new Date, i = n.getHours(), u = n.getMinutes(), p = null, c = 0; c < r.length; ++c) {
    var m = r[c],
      f = o(m.genOrderTime),
      T = f[0],
      g = f[1];
    if (i < T || i === T && u < g) {
      p = m;
      break
    }
  }
  var l = "";
  return p ? (t = a(p).getTime(), l = "今天" + p.genOrderTime + "前下单，" + s(p) + "可提货") : (p = r[0], t = a(p).getTime() + 864e5, l = "今天下单, " + s(p, 1) + "可提货"), {
    selectedPickupTime: t,
    pickupTimeWord: l
  }
}, exports.default = exports.genPickupTimestamp;
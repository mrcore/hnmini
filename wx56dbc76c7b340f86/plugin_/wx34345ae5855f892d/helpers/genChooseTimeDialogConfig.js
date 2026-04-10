Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./getEarliestStartTimetamp"),
  t = require("../libs/format"),
  s = require("../enums/ShippingMethodEnum"),
  i = [0, 20, 40],
  r = {
    0: "周日",
    1: "周一",
    2: "周二",
    3: "周三",
    4: "周四",
    5: "周五",
    6: "周六"
  };

function n(e) {
  var t = new Date,
    s = new Date(e.getTime()),
    i = "(" + r[s.getDay()] + ")";
  return t.setHours(0, 0, 0, 0), s.setHours(0, 0, 0, 0), t.getTime() === s.getTime() ? "今天" + i : (t.setDate(t.getDate() + 1), t.getTime() === s.getTime() ? "明天" + i : (t.setDate(t.getDate() + 1), t.getTime() === s.getTime() ? "后天" + i : s.getMonth() + 1 + "." + s.getDate() + i))
}

function u(t, s, i) {
  if (0 === s.type) return i;
  for (var r = s.extraFeeValuation.feeDetails, n = e.getMinPast(t.getHours(), t.getMinutes()), u = 0; u < r.length; u++) {
    var a = r[u];
    if (e.getMinPast(a.startHour, a.startMinute) <= n && n <= e.getMinPast(a.endHour, a.endMinute)) return i + a.fee
  }
  return i
}

function a(e, i, r) {
  var n;
  return i.shippingMethod === s.default.ShippingMethodPickup ? {
    timeText: t.formatDate(e.getTime(), "hh:ii"),
    timestamp: e.getTime()
  } : {
    timeText: t.formatDate(e.getTime(), "hh:ii"),
    timestamp: e.getTime(),
    appendText: " 配送费",
    feeText: "¥" + t.formatPrice(u(e, r, null !== (n = i.result) && void 0 !== n ? n : 0))
  }
}

function o(t, s, r, u, o, g, m) {
  var f = [],
    h = o.startBusinessHour,
    p = o.startBusinessMinute,
    l = o.endBusinessHour,
    M = o.endBusinessMinute,
    d = e.default(s, r, o, g, t);
  if (d < 0) return f;
  var D = new Date(d),
    H = D.getDate() - (new Date).getDate() == 1,
    T = [];
  if (l.length > 1) {
    T.push(a(D, r, m));
    var v = new Date(d);
    v.setHours(l[0]), v.setMinutes(M[0]);
    var c = l[0],
      w = M[0];
    console.log("time>>>", D, l[0], M[0]);
    for (var B = 0; B < l.length; B++) {
      for (var b = !1, x = D.getHours(); x <= Math.min(23, l[B]); x++) {
        b = !0, D.setHours(x);
        for (var P = 0; P < i.length; P++)
          if (D.setMinutes(i[P]), !(D.getTime() <= d)) {
            if (x === l[B] && i[P] > M[B]) break;
            T.push(a(D, r, m))
          }
      }
      if (b) {
        var k = new Date(d);
        k.setHours(h[1]), k.setMinutes(p[1]), d = k.getTime()
      }
    }
    l[0] = c, M[0] = w, f.push({
      rowLabel: n(D),
      optionItemList: T
    })
  } else {
    var L = !0;
    do {
      L && (D.getHours() === l && D.getMinutes() > M || (T.push(a(D, r, m)), L = !1));
      var S = D.getTime();
      for (x = D.getHours(); x <= Math.min(23, l); x++) {
        D.setHours(x);
        for (P = 0; P < i.length; P++)
          if (D.setMinutes(i[P]), !(D.getTime() <= S)) {
            if (x === l && i[P] > M) break;
            T.push(a(D, r, m))
          }
      }
      f.push({
        rowLabel: n(D),
        optionItemList: T
      }), u -= 1440, D.setDate(D.getDate() + 1), H ? (D.setHours(new Date(d).getHours(), new Date(d).getMinutes()), L = !0) : D.setHours(h, p), T = []
    } while (u >= 0)
  }
  return f
}
exports.default = function(e, t, i) {
  var r = e.bookTime,
    n = e.startBusinessHour,
    u = e.startBusinessMinute,
    a = e.endBusinessHour,
    g = e.endBusinessMinute,
    m = [],
    f = 0;
  if (n > a) {
    var h = {
      startBusinessHour: [0, n],
      startBusinessMinute: [0, u],
      endBusinessHour: [a, 23],
      endBusinessMinute: [g, 59]
    };
    m = o(!1, e, t, 60 * (23 - (new Date).getHours()), h, f, i);
    do {
      f += 1, m = m.concat(o(!0, e, t, r, h, f, i)), r -= 1440
    } while (r > 0)
  } else m = o(!1, e, t, r, e, f, i);
  return {
    dialogTitle: t.shippingMethod === s.default.ShippingMethodPickup ? "选择预计到店时间" : "选择期望送达时间",
    options: m
  }
};
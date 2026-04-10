var t = require("../utils/dateutil");

function e(t) {
  var e = t.depStatusText,
    a = t.arrStatusText,
    s = "",
    i = "";
  return "计划" == e ? s = t.stdLocal : "实际" == e ? s = t.atdLocal : "预计" == e && (s = t.etdLocal), "计划" == a ? i = t.staLocal : "实际" == a ? i = t.ataLocal : "预计" == a && (i = t.etaLocal), {
    showFlightDate: s.split(" ")[0],
    showArrDate: i.split(" ")[0]
  }
}

function a(e, a) {
  return (e = t.DateUtil.DateDiffNew(e, a)) > 0 ? "+" + e : e
}

function s(t, e) {
  var a, s = !1;
  return t[e].isSecondPart && null !== (a = t[e + 1]) && void 0 !== a && a.isSecondPart && (s = !0), s
}

function i(t, e) {
  var a, s, i = !1;
  null !== (a = t[e + 1]) && void 0 !== a && a.isSecondPart && (i = l(t[e + 1]).isSpecialCase);
  var o = !1;
  return null !== (s = t[e + 2]) && void 0 !== s && s.isSecondPart && (o = l(t[e + 2]).isSpecialCase), i || o
}

function l(t) {
  return t.divRecode && (t.depCode == t.arrCode ? t.divRecode = "返航" : "取消" === t.statusText ? t.divRecode = "取消" : t.divRecode = "备降"), "备降" == t.divRecode || "返航" == t.divRecode ? t.isSpecialCase = !0 : t.isSpecialCase = !1, t
}

function o(e) {
  if (e) {
    var a = e.split(" ")[1];
    return (e = t.DateUtil.getDateDetailObj(new Date(e))).year + "年" + e.month + "月" + e.day + "日" + a.substring(0, 2) + "时" + a.substring(3, 5) + "分"
  }
}

function r(t) {
  if (parseInt(t / 60) > 0) {
    var e = t - 60 * parseInt(t / 60) ? t - 60 * parseInt(t / 60) + "分钟" : "";
    t = parseInt(t / 60) + "小时" + e
  } else t += "分钟";
  return t
}
module.exports = {
  handleFlightsOverDay: function(t, l) {
    for (var o = 0; o < t.length; o++) {
      var r = e(t[o]),
        d = r.showFlightDate,
        n = r.showArrDate;
      t[o].showFlightDate = a(d, l.yyyy_MM_ddStr), t[o].showArrDate = a(n, l.yyyy_MM_ddStr), t[o].isStopOver && (t[o].isCenterFlight = s(t, o), t[o].isSecondPart || (t[o].isFirstSpecialCase = i(t, o)))
    }
    return t
  },
  handleFlightInfo: function(e, a) {
    if ("调整" == (e = l(e)).statusText || "取消" == e.statusText || "返航" == e.statusText || "延误" == e.statusText ? (e.statusColor = "red", e.statusColor16 = "#EA433D", "调整" == e.statusText || "取消" == e.statusText ? e.detailTimeColor = "datail-gray-time" : "延误" == e.statusText && (e.detailTimeColor = "datail-red-time")) : "计划" == e.statusText ? (e.statusColor = "blue", e.statusColor16 = "#2969E2") : (e.statusColor = "green", e.statusColor16 = "#3E8D00", "飞行中" == e.statusText ? e.statusTextFontSize = "status-size20" : "起飞滑行中" != e.statusText && "落地滑行中" != e.statusText || (e.statusTextFontSize = "status-size18", "detail" == a && (e.statusText = e.statusText.substring(0, 2) + "\n" + e.statusText.substring(2, 5)))), "detail" == a) {
      e.statusImg = function(e) {
        var a = "",
          s = "";
        "DEP" == e.depStatus || "ATD" == e.depStatus || "ARR" == e.depStatus || "NDR" == e.depStatus ? (a = t.DateUtil.MinDiffLocal(e.atdUTC) / t.DateUtil.MinDiff(e.stdUTC, e.staUTC), s = 0 <= a && a <= .125 ? "single_fly1" : .125 < a && a <= .25 ? "single_DEP1" : .25 < a && a <= .375 ? "single_DEP2" : .375 < a && a <= .5 ? "single_DEP3" : .5 < a && a <= .625 ? "single_DEP4" : .625 < a && a <= .75 ? "single_DEP5" : .75 < a && a <= .875 ? "single_DEP6" : "single_DEP7") : s = "CNL" == e.depStatus || "DEL" == e.depStatus || "RTR" == e.depStatus ? "single_" + e.depStatus : "ATA" == e.depStatus ? "single_ARR" : "single_SCH";
        return s
      }(e);
      var s = function(e) {
          var a = e.flightNoText + "(" + e.depDisplayName + "-" + e.arrDisplayName + ")",
            s = "",
            i = "";
          if ("DEP" == e.depStatus || "ATD" == e.depStatus) {
            var l = parseInt(t.DateUtil.MinDiff(e.etaLocal, e.staLocal)),
              d = parseInt(t.DateUtil.MinDiff(e.staLocal, e.etaLocal));
            s = l > 0 ? a + "已起飞，预计到达时间为当地时间" + o(e.etaLocal) + "，比计划时间提前" + r(l) + "。" : d > 0 ? a + "已起飞，预计到达时间为当地时间" + o(e.etaLocal) + "，比计划时间晚到" + r(d) + "。" : a + "已起飞，预计到达时间为当地时间" + o(e.etaLocal) + "。"
          } else if ("DEL" == e.depStatus) {
            var n = parseInt(t.DateUtil.MinDiff(e.stdLocal, e.etdLocal));
            i = a + (e.delayName ? "因" + e.delayName : "") + "发生延误，预计起飞时间调整为当地时间" + o(e.etdLocal) + "，比计划时间晚" + r(n) + "，预计到达时间为当地时间" + o(e.etaLocal) + "。"
          } else if ("NDR" == e.depStatus || "ARR" == e.depStatus) {
            var c = parseInt(t.DateUtil.MinDiff(e.etaLocal, e.staLocal)),
              u = parseInt(t.DateUtil.MinDiff(e.staLocal, e.etaLocal));
            s = c > 0 ? a + "将于当地时间" + o(e.etaLocal) + "到达，比计划时间提前" + r(c) + "。" : u > 0 ? a + "将于当地时间" + o(e.etaLocal) + "到达，比计划时间晚到" + r(u) + "。" : a + "将于当地时间" + o(e.etaLocal) + "到达。"
          } else if ("ATA" == e.depStatus) {
            var D = parseInt(t.DateUtil.MinDiff(e.ataLocal, e.staLocal)),
              y = parseInt(t.DateUtil.MinDiff(e.staLocal, e.ataLocal));
            s = D > 0 ? a + "已于当地时间" + o(e.ataLocal) + "到达，比计划时间提前" + r(D) + "。" : y > 0 ? a + "已于当地时间" + o(e.ataLocal) + "到达，比计划时间晚到" + r(y) + "。" : a + "已于当地时间" + o(e.ataLocal) + "到达。"
          } else "SCH" == e.depStatus && (s = a + "计划正常。");
          "取消" == e.statusText ? i = a + (e.delayName ? "因" + e.delayName : "已") + "取消，您可以到原购票地进行退票或改期。" : "调整" == e.statusText ? s = a + "有调整，具体请咨询在线客服。" : "计划" == e.statusText && (s = a + "计划正常。");
          "返航" == e.divRecode ? i = a + (e.divRecodeCnName ? "因" + e.divRecodeCnName : "") + "发生返航。" : "备降" == e.divRecode && (i = a + (e.divRecodeCnName ? "因" + e.divRecodeCnName : "") + "发生备降。");
          return {
            noticeSpeaker: i,
            defauleText: s
          }
        }(e),
        i = s.noticeSpeaker,
        d = s.defauleText;
      e.noticeSpeaker = i, e.defauleText = d;
      var n = new Date(e.stdLocal.replace(/-/g, "/")),
        c = new Date(e.staLocal.replace(/-/g, "/")),
        u = t.DateUtil.getDateDetailObj(n),
        D = t.DateUtil.getDateDetailObj(c);
      if (e.localStd = e.stdLocal, e.stdLocal = u.month + "月" + u.day + "日 " + e.stdLocal.split(" ")[1].substr(0, 5), e.staLocal = D.month + "月" + D.day + "日 " + e.staLocal.split(" ")[1].substr(0, 5), e.atdLocal) {
        var y = new Date(e.atdLocal.replace(/-/g, "/")),
          p = t.DateUtil.getDateDetailObj(y);
        e.atdLocal = p.month + "月" + p.day + "日 " + e.atdLocal.split(" ")[1].substr(0, 5)
      }
    }
    return e
  },
  getDateStr: function(e) {
    var a = "",
      s = t.DateUtil.getDateDetailObj(new Date);
    return s.yyyyMMddStr == e.yyyyMMddStr ? a = "今天" : t.DateUtil.beforeNDay(s.yyyy_MM_ddStr, 1, "yyyy-MM-dd").replace(/-/g, "") == e.yyyyMMddStr ? a = "昨天" : t.DateUtil.nextNDay(s.yyyy_MM_ddStr, 1, "yyyy-MM-dd").replace(/-/g, "") == e.yyyyMMddStr && (a = "明天"), a
  },
  handleFollowSecond: function(l) {
    if (l) {
      for (var o = 0; o < l.length; o++) {
        l[o].isFollowSecond = !1, o > 0 && l[o].isStopOver && l[o].isSecondPart && l[o].flightId == l[o - 1].flightId && (l[o].isFollowSecond = !0);
        var r = e(l[o]),
          d = r.showFlightDate,
          n = r.showArrDate,
          c = t.DateUtil.getDateDetailObj(new Date(l[o].flightDate));
        l[o].showFlightDate = a(d, c.yyyy_MM_ddStr), l[o].showArrDate = a(n, c.yyyy_MM_ddStr), l[o].isStopOver && (l[o].isCenterFlight = s(l, o), l[o].isSecondPart || (l[o].isFirstSpecialCase = i(l, o)))
      }
      return l
    }
  }
};
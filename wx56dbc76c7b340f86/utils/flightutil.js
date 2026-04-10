require("../@babel/runtime/helpers/Arrayincludes");
getApp();
var t = require("/dateutil.js").DateUtil;

function e(e) {
  var o = [];
  e.flightInfos ? o = e.flightInfos : e.forEach((function(t) {
    t.flightInfo && t.flightInfo.length > 0 && o.push(t.flightInfo[0])
  }));
  for (var l = [], n = 0; n < o.length; n++) {
    var d = {},
      p = o[n].depStatus || o[n].status,
      g = (o[n].flightNo, o[n].depAirportDTO),
      u = o[n].arrAirportDTO,
      c = g.displayName,
      f = u.displayName;
    d.inter = o[n].depAirportDTO.inter || o[n].arrAirportDTO.inter, d.stdLocal = o[n].std, d.staLocal = o[n].sta;
    var h = o[n];
    if (h.stdLocal) {
      var D = r(h.stdLocal);
      d.stdLocal = D.format("M月d日 HH:mm")
    }
    if (h.staLocal) {
      var S = r(h.staLocal);
      d.staLocal = S.format("M月d日 HH:mm")
    }
    d.orginStaLocal = h.staLocal, d.orginStdLocal = h.stdLocal, d.flightId = o[n].flightNo, d.flightNo = o[n].flightNo;
    var m = o[n].flightDate,
      v = o[n].arrDate;
    switch (d.flightDate = m, d.depCity = o[n].depCity, d.arrCity = o[n].arrCity, d.weekDay = o[n].weekDayOrg, d.depDisplay = c, d.arrDisplay = f, d.depStn = o[n].depCode, d.arrStn = o[n].arrCode, d.ac = o[n].ac, d.isAdjust = !1, console.log("------ flightUitls debug -------"), console.log("fligthDate --- > " + m), console.log("fligthDate --- > " + v), console.log("sta --- > " + o[n].sta), console.log("eta --- > " + o[n].eta), console.log("ata --- > " + o[n].ata), t.DateDiff(m, v, "-")) {
      case 0:
        d.overday = 0;
        break;
      case 1:
        d.overday = -1;
        break;
      case -1:
        d.overday = 1;
        break;
      default:
        d.overday = 0
    }
    if (console.log("debug --- > overday", d.overday), "DEP" == p || "ATD" == p || "ARR" == p || "NDR" == p) {
      "DEP" == p ? (d.status = "飞行中", d.acStatus = "DEP") : "ATD" == p ? (d.status = "起飞滑行中", d.acStatus = "ATD") : "ARR" == p ? (d.status = "落地滑行中", d.acStatus = "ARR") : "NDR" == p && (d.status = "落地滑行中", d.acStatus = "NDR"), d.depSts = "实际", d.arrSts = "预计", d.depStsDetail = "实际", d.arrStsDetail = "预计";
      var T = o[n].atd || o[n].etd,
        C = o[n].eta;
      if (o[n].atd || (d.depSts = "预计", d.depStsDetail = "预计"), d.showDepTime = T, d.showArrTime = C, d.showDepTimeDetail = T, "ATD" === p) {
        d.depSts = "实际", d.depStsDetail = "实际";
        var A = o[n].flightDate.replace(/-/g, "/") + " " + o[n].std + ":00",
          w = o[n].flightDate.replace(/-/g, "/") + " " + o[n].etd + ":00";
        d.showDepTimeDetail = i(A, w) ? "等待起飞" : T
      }
      d.showArrTimeDetail = C;
      var y = t.MinDiffLocal(o[n].atdUTC) / t.MinDiff(o[n].stdUTC, o[n].staUTC);
      console.log(y), d.statusImg = 0 <= y && y <= .125 ? "single_fly1" : .125 < y && y <= .25 ? "single_DEP1" : .25 < y && y <= .375 ? "single_DEP2" : .375 < y && y <= .5 ? "single_DEP3" : .5 < y && y <= .625 ? "single_DEP4" : .625 < y && y <= .75 ? "single_DEP5" : .75 < y && y <= .875 ? "single_DEP6" : "single_DEP7";
      var L = parseInt(t.MinDiff(v + " " + o[n].eta, v + " " + o[n].sta)),
        b = parseInt(t.MinDiff(v + " " + o[n].sta, v + " " + o[n].eta));
      d.noticeSpeaker = L > 0 ? o[n].flightNo + "（" + c + " - " + f + "）已起飞，预计到达时间为" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分，比计划时间提前" + L + "分钟。" : b > 0 ? o[n].flightNo + "（" + c + " - " + f + "）已起飞，预计到达时间为" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分，比计划时间晚到" + b + "分钟。" : o[n].flightNo + "（" + c + " - " + f + "）已起飞，预计到达时间为" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分。"
    } else if ("ATA" == p) {
      d.status = "到达", d.acStatus = "ATA", d.depSts = "实际", d.arrSts = "实际", d.depStsDetail = "实际", d.arrStsDetail = "实际";
      T = o[n].atd, C = o[n].ata;
      d.showDepTime = T, d.showArrTime = C, d.showDepTimeDetail = T, d.showArrTimeDetail = C, d.noticeSpeaker = "", d.statusImg = "single_ARR"
    } else if ("CNL" == p) {
      d.status = o.statusText || "取消", d.acStatus = "CNL", d.depSts = "计划", d.arrSts = "计划", d.depStsDetail = "预计", d.arrStsDetail = "预计";
      T = o[n].std, C = o[n].sta;
      d.showDepTime = T, d.showArrTime = C, d.showDepTimeDetail = "--", d.showArrTimeDetail = "--", d.statusImg = "single_CNL", o[n].status && ("1" !== o[n].status || o[n].replaceFlight) && (d.isAdjust = !0, d.replaceFlight = o[n].replaceFlight)
    } else if ("DEL" == p) {
      d.status = "延误", d.acStatus = "DEL", d.depSts = "预计", d.arrSts = "预计", d.depStsDetail = "预计", d.arrStsDetail = "预计";
      T = o[n].etd, C = o[n].eta;
      d.showDepTime = T, d.showArrTime = C, d.showDepTimeDetail = T, d.showArrTimeDetail = C, d.statusImg = "single_DEL";
      b = parseInt(t.MinDiff(m + " " + o[n].std, m + " " + o[n].etd));
      d.noticeSpeaker = o[n].flightNo + "（" + c + " - " + f + "）发生延误，预计于当地时间" + o[n].etd.substring(0, 2) + "时" + o[n].etd.substring(3, 5) + "分起飞，比计划时间晚" + b + "分钟。"
    } else if ("SCH" == p) {
      d.status = "计划", d.acStatus = "SCH", d.depSts = "计划", d.arrSts = "计划", d.depStsDetail = "预计", d.arrStsDetail = "预计";
      T = o[n].std, C = o[n].sta;
      d.showDepTime = T, d.showArrTime = C;
      var I = o[n].flightDate.replace(/-/g, "/") + " " + T + ":00";
      d.isWait = s(I), d.showDepTimeDetail = d.isWait ? "等待通知" : o[n].etd, d.showArrTimeDetail = d.isWait ? "等待通知" : o[n].eta, d.noticeSpeaker = o[n].flightNo + "（" + c + " - " + f + "）计划正常。", d.statusImg = "single_SCH"
    } else if ("RTR" == p) {
      d.status = "返航", d.depSts = "计划", d.arrSts = "计划", d.depStsDetail = "预计", d.arrStsDetail = "预计";
      T = o[n].std, C = o[n].sta;
      d.showDepTime = T, d.showArrTime = C;
      var N = o[n].etd ? o[n].etd : "--",
        R = o[n].eta ? o[n].eta : "--";
      d.showDepTimeDetail = N, d.showArrTimeDetail = R, d.acStatus = "RTR", d.statusImg = "single_RTR"
    }
    if ("NDR" == p || "ARR" == p) {
      L = parseInt(t.MinDiff(v + " " + o[n].eta, v + " " + o[n].sta)), b = parseInt(t.MinDiff(v + " " + o[n].sta, v + " " + o[n].eta));
      d.noticeSpeaker = L > 0 ? o[n].flightNo + "（" + c + " - " + f + "）将于" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分到达，比计划时间提前" + L + "分钟。" : b > 0 ? o[n].flightNo + "（" + c + " - " + f + "）将于" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分到达，比计划时间晚到" + b + "分钟。" : o[n].flightNo + "（" + c + " - " + f + "）将于" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "分到达。"
    }
    if ("ATA" == p) {
      L = parseInt(t.MinDiff(v + " " + o[n].ata, v + " " + o[n].sta)), b = parseInt(t.MinDiff(v + " " + o[n].sta, v + " " + o[n].ata));
      d.noticeSpeaker = L > 0 ? o[n].flightNo + "（" + c + " - " + f + "）已于" + o[n].ata.substring(0, 2) + "时" + o[n].ata.substring(3, 5) + "分到达，比计划时间提前" + L + "分钟。" : b > 0 ? o[n].flightNo + "（" + c + " - " + f + "）已于" + o[n].ata.substring(0, 2) + "时" + o[n].ata.substring(3, 5) + "分到达，比计划时间晚到" + b + "分钟。" : o[n].flightNo + "（" + c + " - " + f + "）已于" + o[n].ata.substring(0, 2) + "时" + o[n].ata.substring(3, 5) + "分到达。"
    }
    switch ("" != o[n].divRecode ? (c == f ? (d.divRecode = "返航", d.noticeSpeaker = o[n].flightNo + "（" + c + " - " + f + "）发生返航，预计于当地时间" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "返航落地。") : "取消" === d.status ? d.divRecode = "取消" : (d.divRecode = "发生备降", d.noticeSpeaker = o[n].flightNo + "（" + c + " - " + f + "）发生备降，预计于当地时间" + o[n].eta.substring(0, 2) + "时" + o[n].eta.substring(3, 5) + "备降落地。"), d.divRecodeCnName = o[n].divRecodeCnName) : (d.divRecode = "", d.divRecodeCnName = ""), o[n].depGateProperty) {
      case 0:
        d.depGateProperty = "不需要";
        break;
      case 1:
        d.depGateProperty = "需要";
        break;
      default:
        d.depGateProperty = "--"
    }
    switch (o[n].arrGateProperty) {
      case 0:
        d.arrGateProperty = "不需要";
        break;
      case 1:
        d.arrGateProperty = "需要";
        break;
      default:
        d.arrGateProperty = "--"
    }
    d.stdCn = o[n].stdCn;
    var k = "",
      P = "";
    if ("实际" === d.depSts ? k = o[n].atdUTC : "预计" === d.depSts ? k = o[n].etdUTC : "计划" === d.depSts && (k = o[n].stdUTC), "实际" === d.arrSts ? P = o[n].ataUTC : "预计" === d.arrSts ? P = o[n].etaUTC : "计划" === d.arrSts && (P = o[n].staUTC), d.dur1 = o[n].durationText || a(k, P), console.log("debug --\x3e depStsDetail = " + d.depStsDetail), d.acStatus && (d.acStatus = p), d.depShowDate = "", d.arrShowDate = "", "预计" === d.depStsDetail && o[n].etdLocal && o[n].etdLocal.length > 0) {
      var U = parseInt(o[n].etdLocal.split(/[-]/)[1]) + "月" + parseInt(o[n].etdLocal.split(/[-]/)[2]) + "日";
      console.log("item.etdLocal --\x3e str = " + U), d.depShowDate = U
    }
    if ("实际" === d.depStsDetail && o[n].atdLocal && o[n].atdLocal.length > 0) {
      var x = parseInt(o[n].atdLocal.split(/[-]/)[1]) + "月" + parseInt(o[n].atdLocal.split(/[-]/)[2]) + "日";
      console.log("item.atdLocal --\x3e str = " + x), d.depShowDate = x
    }
    if ("预计" === d.arrStsDetail && o[n].etaLocal && o[n].etaLocal.length > 0) {
      var E = parseInt(o[n].etaLocal.split(/[-]/)[1]) + "月" + parseInt(o[n].etaLocal.split(/[-]/)[2]) + "日";
      console.log("item.etaLocal --\x3e str = " + E), d.arrShowDate = E
    }
    if ("实际" === d.arrStsDetail && o[n].ataLocal && o[n].ataLocal.length > 0) {
      var F = parseInt(o[n].ataLocal.split(/[-]/)[1]) + "月" + parseInt(o[n].ataLocal.split(/[-]/)[2]) + "日";
      console.log("item.ataLocal --\x3e str = " + F), d.arrShowDate = F
    }
    d.isShowDepDate = !1, d.isShowArrDate = !1;
    if (h.stdLocal) {
      var M = r(h.stdLocal).format("M月d日");
      d.isShowDepDate = d.depShowDate !== M
    }
    if (h.staLocal) {
      var _ = r(h.staLocal).format("M月d日");
      d.isShowArrDate = d.arrShowDate !== _
    }
    l.push(d)
  }
  return l
}

function a(t, e) {
  if (console.log("dur calc ---\x3e date1 = " + t), console.log("dur calc ---\x3e date2 = " + e), !t) return "";
  if (!e) return "";
  var a = r(t).getTime(),
    s = (r(e).getTime() - a) / 1e3,
    i = s / 60,
    o = parseInt(i / 60),
    l = parseInt(i % 60);
  return s > 0 ? 0 == o && 0 !== l ? l + "分钟" : 0 !== o && 0 == l ? o + "小时" : o + "小时" + l + "分钟" : ""
}

function r(t) {
  if (t) {
    var e = t.split("-");
    return new Date(e.join("/"))
  }
  return ""
}

function s(t) {
  console.log("当前时间：" + t);
  var e = new Date,
    a = new Date(t);
  return console.log("当前：" + e.getTime()), console.log("计划：" + a.getTime()), console.log("延期：" + a.getTime() + 9e5), e.getTime() >= a.getTime() + 9e5
}

function i(t, e) {
  var a = new Date;
  return new Date(e).getTime() < a.getTime()
}
module.exports = {
  getDisplayData: e,
  getDuration: a,
  changeReplaceFlightData: function(t) {
    var a = JSON.parse(JSON.stringify(t)),
      r = a.sta,
      s = a.std,
      i = a.eta,
      o = a.etd,
      l = /(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}):\d{2}/,
      n = i.match(l),
      d = o.match(l),
      p = r.match(l),
      g = s.match(l);
    return p && g ? (a.sta = p[2], a.staDate = p[1], a.std = g[2], a.stdDate = g[1], a.flightDate = a.stdDate, a.depSts = a.arrSts = a.status, a.eta = n[2], a.etd = d[2], e({
      flightInfos: [a]
    })[0]) : null
  },
  getAirCompanyName: function(t) {
    return "HU" == t.toUpperCase() ? "海南航空" : "PN" == t.toUpperCase() ? "西部航空" : "GX" == t.toUpperCase() ? "北部湾航空" : "JD" == t.toUpperCase() ? "首都航空" : "9H" == t.toUpperCase() ? "长安航空" : "8L" == t.toUpperCase() ? "祥鹏航空" : "SN" == t.toUpperCase() ? "布鲁塞尔航空" : void 0
  },
  getOrderListStatus: function(t) {
    return {
      booked: "已预订",
      pendingPayment: "待支付",
      cancelled: "已取消",
      ticketSuccess: "已出票",
      pendingTicket: "待出票",
      failedBooking: "预订失败",
      TicketRefund: "已退票",
      finished: "已完成",
      partialRefund: "部分退票",
      StandbySuccess: "已出票",
      Standbying: "候补中",
      StandbyFail: "候补失败",
      StandbyCancel: "已取消",
      ticketRefunding: "退票中"
    } [t]
  },
  convertArray: function(t) {
    for (var e = [], a = [], r = 0; r < t.length; r++) {
      var s = t[r];
      if ("string" == typeof s && /^[A-Z]$/.test(s)) a.push(s);
      else {
        if (a.length > 0) {
          var i = a.join(",") + "舱";
          e.push(i), a = []
        }
        e.push(s)
      }
    }
    if (a.length > 0) {
      var o = a.join(",") + "舱";
      e.push(o)
    }
    return e.join(",")
  },
  dealTransferPoint: function(t, e, a, r, s) {
    var i = [],
      o = t.map((function(t, o) {
        var l, n = [],
          d = [];
        if (e.flightSegments.map((function(a, r) {
            0 == r ? (n.includes(a.arrivalAirportCode) || n.push(a.arrivalAirportCode), d.push({
              singleIndex: r,
              type: "arrivalAirportCode"
            })) : r == e.flightSegments.length - 1 ? a.arrivalAirportCode != t && (n.includes(a.arrivalAirportCode) || n.push(a.arrivalAirportCode), d.push({
              singleIndex: r,
              type: "departureAirportCode"
            })) : (n.includes(a.departureAirportCode) || n.push(a.departureAirportCode), d.push({
              singleIndex: r,
              type: "departureAirportCode"
            }), n.includes(a.arrivalAirportCode) || n.push(a.arrivalAirportCode), d.push({
              singleIndex: r,
              type: "arrivalAirportCode"
            }))
          })), (l = n.indexOf(t)) > -1) {
          var p, g, u = null === (p = d[l]) || void 0 === p ? void 0 : p.singleIndex,
            c = null === (g = d[l]) || void 0 === g ? void 0 : g.type,
            f = e.flightSegments[u],
            h = null,
            D = null;
          if ("departureAirportCode" == c) h = e.flightSegments[u - 1], D = f;
          else if ("arrivalAirportCode" == c) {
            h = f;
            var S = parseInt(u + 1) > e.flightSegments.length - 1 ? e.flightSegments.length - 1 : u + 1;
            D = e.flightSegments[S]
          }
          var m = ["TRN", "BUS"];
          if (h.aircraftCode && D.aircraftCode) {
            var v = m.includes(h.aircraftCode),
              T = m.includes(D.aircraftCode),
              C = m.includes(e.flightSegments[0].aircraftCode),
              A = m.includes(e.flightSegments[e.flightSegments.length - 1].aircraftCode);
            if (v || T || C || A) return !1
          }
          var w = l >= 1 ? n[l - 1] : e.flightSegments[0].departureAirportCode,
            y = u >= parseInt(e.flightSegments.length - 1) ? e.flightSegments[e.flightSegments.length - 1].arrivalAirportCode : n[l + 1];
          return !!a.filter((function(t) {
            var e = t.inter ? "1" : "0",
              a = !1,
              s = !1;
            return w && w == t.code && e == r.routeType && (a = !0), y && y == t.code && e == r.routeType && (s = !0), "0" != r.routeType && "1" != r.routeType || !(!a && !s)
          })).length && (s && i.push({
            preFlightCode: w,
            currentFlightCode: t,
            nextFlightCode: y
          }), !0)
        }
        return !1
      }));
    return !0 === s ? i : o
  },
  dealTransferTime: function(t, e, a) {
    var r = e.transferTime.split("#"),
      s = [],
      i = r.map((function(e) {
        var a = e.split(",").map((function(t) {
          var e = t.replace(/[^0-9.]/g, "");
          return parseFloat(e).toFixed(2)
        }));
        return t.flightSegments.filter((function(t) {
          return t.transitDuration
        })).map((function(t, e) {
          if (t.transitDuration && parseFloat(t.transitDuration) > 60 * parseFloat(a[0]) && parseFloat(t.transitDuration) < 60 * parseFloat(a[1])) return s.push(e), !0
        })).some((function(t) {
          return 1 == t
        }))
      }));
    return a ? !!s.length && s : i.some((function(t) {
      return 1 == t
    }))
  }
};
require("../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../../utils/dateutil.js"),
  n = d(require("../../../utils/cmsUtil")),
  o = require("../../../utils/microFlightDynamic"),
  i = require("../../../utils/util"),
  s = require("../../../base/requests/flyReqs.js"),
  l = require("../../../base/requests/microservicesDynamicReqs"),
  c = require("../../../base/requests/cmsReqs"),
  u = d(require("../../../utils/riskBehavior"));

function d(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
require("../../../utils/flightutil.js"), require("../../../utils/util.js");
var h, g, f, p, v, k = getApp();
Page({
  behaviors: [u.default],
  data: {
    gotrip: {},
    acType: "",
    flightType: "",
    options: {},
    serviceList: [],
    isShow: !1,
    showList: {
      isShowTicketNo: !1,
      isShowFlightStatus: !1,
      isShowCheckIn: !1,
      isShowMallVip: !1,
      isShowFlightChange: !1,
      isShowReimbursement: !1
    },
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    checkInStatusText: "--",
    eBoardText: "暂无数据",
    needJump: !1,
    notAllowedCheckInResponse: "",
    travelMode: "",
    showBenefits: !1,
    benefitsOrderFlight: [],
    benefitsData: [],
    subItem: {},
    directSellingCodes: ["HU", "CN"],
    showEBordPopup: !1,
    eBoardImg: "",
    statusImg: "",
    loopTimes: 0,
    intervals: [0, 3, 3, 5, 10],
    defaultInterval: 10,
    interValHandler: null,
    loadFinshed: !1,
    checkinTips: "",
    orgWeather: null,
    dstWeather: null,
    depArrTimeText: [],
    checkInTableDetail: !1,
    checkInTableInfo: null,
    showParameters: !1,
    parameters: null
  },
  riskCloseCallback: function() {
    console.log("用户关闭了弹框，设置页面")
  },
  onLoad: function(r) {
    var n = this;
    return a(t().mark((function a() {
      var i, l, c, u, d, h, g, f, p, v, D, m, C, T, b, N, x, S, w, I, A, y, E;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return wx.showLoading({
              title: "详情加载中..."
            }), n.setData({
              isShow: !1
            }), wx.showNavigationBarLoading(), i = k.globalData.systemInfo.windowWidth, l = 750 / i, c = k.globalData.tabbarH * l, u = k.globalData.tabTop * l, n.setData({
              height: k.globalData.clientHeight3,
              tabTop: k.globalData.tabTop,
              tabbarH: k.globalData.tabbarH,
              tabbarHRpx: c,
              tabTopRpx: u
            }), d = JSON.parse(decodeURIComponent(r.tripData)), console.log("行程列表详情tripData", d), h = /[A-Za-z]$/.test(d.flightNoText), g = {
              acrossDay: d.acrossDay,
              whatDay: d.whatDay,
              flightNoText: d.flightNoText,
              flightNo: d.flightNo,
              ticketNo: d.ticketNo,
              baggageAllowance: d.baggageAllowance,
              cabinCode: d.cabinCode,
              totalPrice: d.totalPrice,
              currency: d.currency,
              tkStatus: d.tkStatus,
              orgCode: d.orgAirport,
              dstCode: d.dstAirport,
              acType: "",
              flightType: "",
              orgDate: d.orgDate,
              orgDateCn: d.orgDateCn,
              dstDate: d.dstDate,
              orgTime: d.orgTime,
              dstTime: d.dstTime,
              psrName: d.psrName,
              flightDuration: d.flightDuration,
              odInfo: {
                orgName: d.orgName,
                orgAirport: d.orgAirport,
                dstName: d.dstName,
                dstAirport: d.dstAirport,
                orgCityName: d.orgCityName,
                dstCityName: d.dstCityName
              },
              seatNo: d.seatNo,
              marketCarrierAirline: d.marketCarrierAirline,
              marketCarrierAirlineCn: d.marketCarrierAirlineCn,
              marketCarrierCnName: d.marketCarrierCnName,
              operateCarrierCn: d.operateCarrierCn,
              operateCarrierCnName: d.operateCarrierCnName,
              operateCarrierFlightNo: d.operateCarrierFlightNo,
              isCodeShareFlight: d.isCodeShareFlight,
              tripType: d.tripType,
              checkInTable: "",
              businessCheckInTable: "",
              firstClassCheckInTable: "",
              flightSeg: []
            }, t.next = 14, n._getSeatInfo(d);
          case 14:
            if (g.seatNo = t.sent, n.setData({
                tripData: d,
                gotrip: g,
                isLastLetter: h
              }), f = [], p = "/ 直飞", !(g && g.flightNo && g.orgDate)) {
              t.next = 24;
              break
            }
            return t.next = 21, n.getFlightStatus(g);
          case 21:
            (f = t.sent)[0] ? (f[0].flightNoText && (f[0].flightNo = f[0].flightNoText), v = "", f[0].stopovers && f[0].stopovers.length && (v += "经停".concat(f[0].stopovers.join("")), p = "/ 经停"), f[0].diversionPlaces && f[0].diversionPlaces.length && (v += "备降".concat(f[0].diversionPlaces.join(""))), f[0].stopoverDiversionText = v, f[0].flightDuration = f[0].flightDuration, (D = (0, o.handleFlightsOverDay)(f, {
              yyyy_MM_ddStr: f[0].flightDate || g.orgDate
            })) && D[0].showArrDate && (f[0].showArrDate = D[0].showArrDate), f[0].atdLocal && (f[0].atdLocalFontShow = f[0].atdLocal.slice(0, 16))) : p = "", f.length && "ATA" != f[0].depStatus && (m = {
              data: {
                depDate: g.orgDate,
                orgCode: g.orgCode,
                dstCode: g.dstCode,
                flightNo: g.flightNo,
                ticketNo: g.ticketNo
              }
            }, (0, s.getSeatAndCheckinStatus)(m).then((function(t) {
              console.log("座位图和值机状态", t), null != t && t.data.eboardPass && n.setData({
                eBoardText: "查看",
                needJump: !0
              })
            })).catch((function(t) {
              console.log(t)
            })));
          case 24:
            return t.next = 26, n.getDetailWeather(g);
          case 26:
            return C = "", "OP" == d.fltStatus ? C = "已开放" : "AC" == d.checkInStatus && (C = "已值机"), g.fltStatusText = C, d.acrossDay && f.length > 1 && (console.log("acrossDay + flightSeg: ", d.acrossDay, f.length), T = new Date(f[0].etaUTC.split("-").join("/")).getTime() - new Date(f[0].etdUTC.split("-").join("/")).getTime(), b = new Date(f[0].etdLocal.split("-").join("/")).getTime() + T, N = b - new Date(f[0].etdLocal.substring(0, 10).split("-").join("/") + " 00:00:00").getTime(), (x = Math.floor(N / 864e5)) > 0 && (g.macrossDay = x)), t.next = 32, n.getAcTypeInfoFun(f);
          case 32:
            return t.next = 34, n.getCheckInTable(g);
          case 34:
            return S = t.sent, g.flightTerminal = S, w = e({}, S), g.checkInTable = null == w ? void 0 : w.checkInTable, g.businessCheckInTable = null == w ? void 0 : w.businessCheckInTable, g.firstClassCheckInTable = null == w ? void 0 : w.firstClassCheckInTable, g.flightSeg = n.mixFlightSeg(f, S), g.sceduleOrgDateStr = "计划 ".concat((g.orgDate || "").replace(/(\d{4})-(\d{2})-(\d{2})/, "$2-$3"), " ").concat(g.orgTime || ""), g.sceduleDstDateStr = "计划 ".concat((g.dstDate || "").replace(/(\d{4})-(\d{2})-(\d{2})/, "$2-$3"), " ").concat(g.dstTime || ""), f.length > 0 ? (g.statusName = null === (I = f[0]) || void 0 === I ? void 0 : I.statusText, g.depStatus = null === (A = f[0]) || void 0 === A ? void 0 : A.depStatus, "飞行中" == f[0].statusText ? g.flightStatusStyle = "flight-status-green" : "延误" == f[0].statusText ? g.flightStatusStyle = "flight-status-red" : g.flightStatusStyle = "flight-status-blue") : g.statusName = "", n.dealLaunchArrivalText(g), n.setData({
              gotrip: g,
              options: r,
              flightType: p,
              isShow: !0
            }, (function() {
              console.log(g, "gotrip")
            })), y = g.orgDate + " " + g.orgTime, E = g.dstDate + " " + g.dstTime, t.next = 50, n.getMenuList();
          case 50:
            return t.next = 52, n.updateShowList(y, E, f[0]);
          case 52:
            wx.hideNavigationBarLoading(), wx.stopPullDownRefresh(), wx.hideLoading({
              success: function(t) {}
            });
          case 55:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  showModal: (v = a(t().mark((function e() {
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          if (this.data.notAllowedCheckInResponse) {
            t.next = 2;
            break
          }
          return t.abrupt("return");
        case 2:
          this.selectComponent("#info-dialog").show({
            text: this.data.notAllowedCheckInResponse,
            isShowHead: !1,
            btns: {
              okBtn: {
                text: "我知道了",
                cbk: function() {}
              }
            }
          });
        case 4:
        case "end":
          return t.stop()
      }
    }), e, this)
  }))), function() {
    return v.apply(this, arguments)
  }),
  toEBoardPage: function() {
    this.data.needJump && wx.navigateTo({
      url: "/subpackages/flightDynamic/pages/eBoardPage?tripData=" + this.data.options.tripData
    })
  },
  showEBordPopup: function() {
    this.setData({
      showEBordPopup: !0
    });
    var t = this.data.tripData;
    this.geteBoardPassData(t), this._getCheckInTips(t)
  },
  closeEBordPopup: function() {
    this.setData({
      showEBordPopup: !1,
      eBoardImg: "",
      loadFinshed: !1
    })
  },
  getCheckinStatusText: function(t) {
    return {
      NOOPENED: "未开放",
      UNOPENED: "未开放",
      OPENED: "已开放",
      CHECKEDIN: "已值机",
      "LIFT/BOARDED": "航班已起飞",
      CLOSED: "值机已关闭",
      UNSUPPORT: "不支持网上值机",
      "不支持网上值机": "不支持网上值机"
    } [t] || " "
  },
  isFlightMatchedRoutesRule: function(t, e, a, r) {
    if (!t || "" === t) return !1;
    var n = t.split(",") || [];
    return !(null == n || !n.length) && n.some((function(t) {
      var n = t.split("-"),
        o = n[0] || "*",
        i = n[1] || "*",
        s = n[2] || "*";
      return ("*" === o || o === e) && ("*" === i || i === a) && ("*" === s || s === r)
    }))
  },
  _getSeatInfo: (p = a(t().mark((function e(a) {
    var r, n, o, i, l, u, d, h, g, f, p, v, k, D, m, C, T, b, N, x, S, w, I, A, y, E, P, R, L, B, F, O, U, M, _, H, q, j, G, W, V, X, $, J;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          if ("nonscheduled" != a.scheduleType) {
            t.next = 2;
            break
          }
          return t.abrupt("return", "");
        case 2:
          return n = {
            data: {
              idNo: a.idNo
            }
          }, t.next = 5, (0, s.getCheckToken)(n);
        case 5:
          if (o = t.sent, i = new Date, l = a.orgDate + " " + a.orgTime + ":00", u = new Date(l), d = u - i, h = {}, null == o || null === (r = o.data) || void 0 === r || !r.checkToken) {
            t.next = 17;
            break
          }
          return g = o.data.checkToken, f = {
            data: {
              passengerName: a.psrName,
              ticketNo: a.ticketNo,
              checkToken: g
            }
          }, t.next = 16, (0, s.getSeatInfo)(f);
        case 16:
          h = t.sent;
        case 17:
          if (h.success) {
            t.next = 19;
            break
          }
          return t.abrupt("return");
        case 19:
          if (!((p = h.data.ticketInfos).length > 0)) {
            t.next = 99;
            break
          }
          if (D = p[0], this._getReservationTicket(a, D.idCode), m = 0, D.tourinfo && D.tourinfo.length > 1 && (m = D.tourinfo.findIndex((function(t) {
              return t.orgCode == a.orgAirport && t.dstCode == a.dstAirport && t.depTime == a.orgDate + " " + a.orgTime + ":00"
            }))), null == D || null === (v = D.notAllowedCheckInResponse) || void 0 === v || null === (k = v.specialTicketCases) || void 0 === k || !k.length) {
            t.next = 30;
            break
          }
          return this.setData({
            checkInStatusText: "不支持网上值机",
            notAllowedCheckInResponse: null === (C = D.notAllowedCheckInResponse) || void 0 === C ? void 0 : C.specialTicketReason
          }), t.abrupt("return", null === (T = D.tourinfo[m]) || void 0 === T ? void 0 : T.seatNo);
        case 30:
          return t.next = 32, (0, c.getCheckInDivisionCfg)({
            ticketNo: a.ticketNo,
            airlineCode: D.tourinfo[0].airlineCode,
            routeType: a.tripType
          });
        case 32:
          if (b = t.sent, console.log("航班是否支持值机配置", b), N = !0, b && (x = !0, null != b && b.enabledRoutes && (S = this.isFlightMatchedRoutesRule(b.enabledRoutes, a.flightNo, a.orgAirport, a.dstAirport), x = S), null != b && b.disabledRoutes && (w = this.isFlightMatchedRoutesRule(b.disabledRoutes, a.flightNo, a.orgAirport, a.dstAirport), x = !w), N = x && "0" !== b.checkin), N || this.setData({
              checkInStatusText: "不支持网上值机",
              notAllowedCheckInResponse: "抱歉，暂不支持此航班客票办理网上值机，请预留充足的时间至机场值机柜台办理，由此给您带来的不便，敬请谅解。"
            }), !(d > 2592e5)) {
            t.next = 42;
            break
          }
          return N && this.setData({
            checkInStatusText: "未开放"
          }), t.abrupt("return", null === (I = D.tourinfo[m]) || void 0 === I ? void 0 : I.seatNo);
        case 42:
          if (a.idNo, !(A = D.idCode)) {
            t.next = 96;
            break
          }
          if (!(["HU", "CN"].indexOf(D.tourinfo[m].airlineCode) > -1)) {
            t.next = 73;
            break
          }
          return t.prev = 46, P = {
            data: {
              ticketNo: a.ticketNo,
              idCode: A
            }
          }, t.next = 50, (0, s.getSeatInfoInThree)(P);
        case 50:
          if (R = t.sent, console.log("三天内航班", R), !((null == R || null === (y = R.data) || void 0 === y || null === (E = y.ticketsInfo) || void 0 === E ? void 0 : E.length) > 0)) {
            t.next = 62;
            break
          }
          if (N && this.setData({
              checkInStatusText: this.getCheckinStatusText(R.data.ticketsInfo[0].tours[m].checkInStatus),
              notAllowedCheckInResponse: "UNSUPPORT" == R.data.ticketsInfo[0].tours[m].checkInStatus ? "抱歉，暂不支持此航班客票办理网上值机，请预留充足的时间至机场值机柜台办理，由此给您带来的不便，敬请谅解。" : ""
            }), !(["UNOPENED", "UNSUPPORT", "NOOPENED"].indexOf(R.data.ticketsInfo[0].tours[m].checkInStatus) > -1)) {
            t.next = 58;
            break
          }
          return t.abrupt("return", null === (L = D.tourinfo[m]) || void 0 === L ? void 0 : L.seatNo);
        case 58:
          return O = (null === (B = R.data.ticketsInfo[0].tours[m]) || void 0 === B ? void 0 : B.seatNo) || (null === (F = D.tourinfo[m]) || void 0 === F ? void 0 : F.seatNo), t.abrupt("return", O);
        case 60:
          t.next = 64;
          break;
        case 62:
          return this.setData({
            checkInStatusText: "--"
          }), t.abrupt("return", null === (U = D.tourinfo[m]) || void 0 === U ? void 0 : U.seatNo);
        case 64:
          t.next = 71;
          break;
        case 66:
          return t.prev = 66, t.t0 = t.catch(46), this.setData({
            checkInStatusText: "--"
          }), console.log(t.t0), t.abrupt("return", null === (M = D.tourinfo[m]) || void 0 === M ? void 0 : M.seatNo);
        case 71:
          t.next = 96;
          break;
        case 73:
          return t.prev = 73, q = {
            data: {
              ticketNo: a.ticketNo,
              idCode: A,
              airlineCode: D.tourinfo[0].airlineCode
            }
          }, t.next = 77, (0, s.getSeatInfoInThreeFromMember)(q);
        case 77:
          if (j = t.sent, console.log("三天内成员航", j), !((null == j || null === (_ = j.data) || void 0 === _ || null === (H = _.ticketsInfo) || void 0 === H ? void 0 : H.length) > 0)) {
            t.next = 89;
            break
          }
          if (N && this.setData({
              checkInStatusText: this.getCheckinStatusText(j.data.ticketsInfo[0].tours[m].checkInStatus),
              notAllowedCheckInResponse: "UNSUPPORT" == j.data.ticketsInfo[0].tours[m].checkInStatus ? "抱歉，暂不支持此航班客票办理网上值机，请预留充足的时间至机场值机柜台办理，由此给您带来的不便，敬请谅解。" : ""
            }), !(["CHECKEDIN", "OPENED"].indexOf(j.data.ticketsInfo[0].tours[m].checkInStatus) > -1)) {
            t.next = 86;
            break
          }
          return V = (null === (G = j.data.ticketsInfo[0].tours[m]) || void 0 === G ? void 0 : G.seatNo) || (null === (W = D.tourinfo[m]) || void 0 === W ? void 0 : W.seatNo), t.abrupt("return", V);
        case 86:
          return t.abrupt("return", null === (X = D.tourinfo[m]) || void 0 === X ? void 0 : X.seatNo);
        case 87:
          t.next = 90;
          break;
        case 89:
          return t.abrupt("return", null === ($ = D.tourinfo[m]) || void 0 === $ ? void 0 : $.seatNo);
        case 90:
          t.next = 96;
          break;
        case 92:
          return t.prev = 92, t.t1 = t.catch(73), console.log(t.t1), t.abrupt("return", null === (J = D.tourinfo[m]) || void 0 === J ? void 0 : J.seatNo);
        case 96:
          return t.abrupt("return", null);
        case 97:
          t.next = 102;
          break;
        case 99:
          return this.setData({
            checkInStatusText: "--"
          }), console.error("ticketInfos数组为空"), t.abrupt("return", null);
        case 102:
        case "end":
          return t.stop()
      }
    }), e, this, [
      [46, 66],
      [73, 92]
    ])
  }))), function(t) {
    return p.apply(this, arguments)
  }),
  _getReservationTicket: function(e, r) {
    var n = this;
    return a(t().mark((function a() {
      var o, i, l, c, u, d, h, g, f, p;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = {
              data: {
                dstCode: e.dstAirport,
                orgCode: e.orgAirport,
                idCode: r
              }
            }, t.next = 3, (0, s.getReservationTicket)(i);
          case 3:
            null != (l = t.sent) && null !== (o = l.data) && void 0 !== o && o.reservation && (f = (null === (c = l.data.reservation.travelers) || void 0 === c || null === (u = c[0]) || void 0 === u || null === (d = u.flightSegmentGroups) || void 0 === d || null === (h = d[0]) || void 0 === h ? void 0 : h.flightSegments) || [], p = null == f || null === (g = f[0]) || void 0 === g ? void 0 : g.dkhPrice, n.setData({
              travelMode: p,
              flightSegments: f
            }));
          case 5:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  onPullDownRefresh: function() {
    this.onLoad(this.data.options)
  },
  getSeatNo: function(e) {
    return a(t().mark((function a() {
      var r, n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return r = {
              ticketNo: e.ticketNo,
              orgCode: e.orgCode,
              dstCode: e.dstCode
            }, t.next = 3, (0, s.getSeatNo)(r).catch((function(t) {
              console.log("err:", t)
            }));
          case 3:
            if (!((n = t.sent) && n.success && n.seatInfoDto)) {
              t.next = 6;
              break
            }
            return t.abrupt("return", n.seatInfoDto || []);
          case 6:
            return t.abrupt("return", []);
          case 7:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  getFlightStatus: function(e) {
    var r = this;
    return a(t().mark((function a() {
      var n, o, i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return n = {
              orgCode: e.orgCode,
              dstCode: e.dstCode,
              deptDate: (e.orgDate || "").replace(/-/g, ""),
              flightNo: e.flightNo
            }, e.replaceFlightNo && (n.flightNo = e.replaceFlightNo), r.data.parameters && (o = r.data.parameters, n.orgCode = o.orgCode, n.dstCode = o.dstCode, n.deptDate = o.deptDate, n.flightNo = o.flightNo), t.next = 5, (0, s.getFlightStatus)(n).catch((function(t) {
              console.log("err:", t)
            }));
          case 5:
            if (!((i = t.sent) && i.success && i.data && i.data.flightInfos)) {
              t.next = 8;
              break
            }
            return t.abrupt("return", i.data.flightInfos || []);
          case 8:
            return t.abrupt("return", []);
          case 9:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  getCheckInTable: function(r) {
    var n = this;
    return a(t().mark((function a() {
      var o, i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return o = {
              deptDate: (r.orgDate || "").replace(/-/g, ""),
              flightNo: r.flightNo,
              orgCode: r.orgCode,
              dstCode: r.dstCode
            }, n.data.parameters && (o = e({}, n.data.parameters)), t.next = 4, (0, l.getCheckInTable)(o).catch((function(t) {
              console.log("err:", t)
            }));
          case 4:
            if (!(i = t.sent) || !i.flightTerminal) {
              t.next = 7;
              break
            }
            return t.abrupt("return", i.flightTerminal || null);
          case 7:
            return t.abrupt("return", null);
          case 8:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  mixFlightSeg: function(t, e) {
    var a = this,
      r = [],
      n = [];
    return t.map((function(t, o) {
      e && ((t = Object.assign(e, t)).etdDataLocal = t.etdLocal.substring(0, 10), t.etaDataLocal = t.etaLocal.substring(0, 10)), t.flyPath = a.handleFlyPath(t), t = a.handleDepArrDate(t), console.log(t, "ddd"), t.ac && n.push(t.ac), r.push(t)
    })), console.log("flightSeg", r), r
  },
  handleDepDate: function(t) {
    var e = this.data.gotrip,
      a = void 0 === e ? {} : e,
      r = "计划 ".concat((t.stdLocal.split(" ")[0] || "").replace(/(\d{4})-(\d{2})-(\d{2})/, "$2-$3"), " ").concat(t.std || a.orgTime || "");
    return a.tripType, {
      depTimeText: "预计起飞",
      depTimeDate: r
    }
  },
  handleArrDate: function(t) {
    var e = this.data.gotrip,
      a = void 0 === e ? {} : e,
      r = "计划 ".concat((t.staDate || "").replace(/(\d{4})-(\d{2})-(\d{2})/, "$2-$3"), " ").concat(t.sta || a.dstTime || "");
    return a.tripType, {
      arrTimeText: "预计到达",
      arrTimeDate: r
    }
  },
  handleDepArrDate: function(t) {
    var a = this.handleDepDate(t),
      r = this.handleArrDate(t);
    return e(e(e({}, t), a), r)
  },
  handleFlyPath: function(t) {
    var e = "single_DEP";
    return "DEP" == t.depStatus ? e = "single_FLY" : (["ARR", "NDR", "ATA"].includes(t.arrStatus) || "RTR" == t.arrStatus) && (e = "single_ARR_new"), e
  },
  handleCopyTicketnum: function(t) {
    this.setData({
      showTicketLayer: !0
    })
  },
  handleCloseBtn: function(t) {
    var e = t.currentTarget.dataset.type;
    "tripRange" === e ? this.setData({
      showTripRangeDesc: !1
    }) : "ticketNum" === e && this.setData({
      showTicketLayer: !1
    })
  },
  handleCopyData: function(t) {
    var e = t.currentTarget.dataset.ticketnum;
    wx.setClipboardData({
      data: e,
      success: function(t) {
        wx.getClipboardData({
          success: function(t) {}
        })
      }
    })
  },
  updateShowList: function(e, o, i) {
    var s = this;
    return a(t().mark((function a() {
      var l, c, u;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, n.default.getMenuList("trip", "detail");
          case 2:
            l = t.sent, c = [], console.log(l, "serviceMenuData"), e = e.replace(/-/g, "/"), o = o.replace(/-/g, "/"), (u = s.data.showList).isShowTicketNo = r.DateUtil.isCurrentBefore(o, 24), u.isShowFlightStatus = r.DateUtil.isCurrentIn(r.DateUtil.beforeNDay(e, 3, "yyyy-MM-dd hh:mm"), r.DateUtil.nextNDay(o, 1, "yyyy-MM-dd hh:mm")), u.isShowCheckIn = r.DateUtil.isCurrentBefore(e, -1 / 24), u.isShowMallVip = r.DateUtil.isCurrentBefore(e, -1 / 24), u.isShowFlightChange = i && ("CNL" == i.depStatus || "DEL" == i.depStatus), u.isShowReimbursement = r.DateUtil.isCurrentIn(o, r.DateUtil.nextNDay(o, 1, "yyyy-MM-dd hh:mm")), l.forEach((function(t) {
              "S-SJXZ" == t.val && u.isShowCheckIn || "S-HBFW" == t.val && u.isShowFlightChange || "S-DZFP" != t.val || u.isShowReimbursement, c.push(t)
            })), s.setData({
              serviceList: c,
              showList: u
            });
          case 16:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  getMenuList: (f = a(t().mark((function e() {
    var a, r;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, n.default.getMenuList("trip");
        case 2:
          a = t.sent, r = a.filter((function(t) {
            return "trip-card" == t.subtype
          })), this.setData({
            serviceCard: r.slice(0, 4),
            serviceList: r
          });
        case 5:
        case "end":
          return t.stop()
      }
    }), e, this)
  }))), function() {
    return f.apply(this, arguments)
  }),
  showMoreServicePopup: function() {
    this.setData({
      showMoreServicePopup: !0
    })
  },
  closeMoreServicePopup: function() {
    this.setData({
      showMoreServicePopup: !1
    })
  },
  menuClick: (g = a(t().mark((function e(a) {
    var r, o, i, s, l;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          r = a.currentTarget.dataset.data, o = {
            link: r.link,
            value: r.val,
            clickAction: r.clickAction,
            isLogin: r.isLogin,
            detail: r.detail,
            name: r.name,
            title: r.title,
            isPrompt: r.isPrompt,
            isRealName: r.isRealName || ""
          };
          try {
            k.globalData.pointReport.track("HU_APP_common_service_clicks", {
              HU_APP_name: r.name,
              HU_APP_id: r.val,
              HU_APP_type: r.type,
              HU_APP_sub_type: r.subtype
            })
          } catch (t) {
            console.log(t, "point track error")
          }
          if (i = this.selectComponent("#dialog"), !(["S_LXXX", "H_LXXX"].indexOf(o.value) > -1)) {
            t.next = 12;
            break
          }
          return t.next = 7, getNetWorkTips();
        case 7:
          s = t.sent, l = null == s ? void 0 : s.find((function(t) {
            return "travelInfo" == t.val
          })), i.show({
            text: l.richText + "<br>" + l.link,
            isShowClose: !1,
            isShowHead: !0,
            title: "温馨提示",
            btns: {
              noBtn: {
                text: "小程序阅读",
                icon: !1,
                cbk: function() {
                  n.default.menuClick(o)
                }
              },
              okBtn: {
                text: "复制",
                cbk: function() {
                  wx.setClipboardData({
                    data: l.link,
                    success: function() {
                      wx.showToast({
                        title: "内容已复制"
                      })
                    },
                    fail: function(t) {
                      console.log(t)
                    }
                  })
                }
              }
            }
          }), t.next = 13;
          break;
        case 12:
          n.default.menuClick(o, i);
        case 13:
        case "end":
          return t.stop()
      }
    }), e, this)
  }))), function(t) {
    return g.apply(this, arguments)
  }),
  reimbursement: function(t) {
    (0, i.reimbursement)()
  },
  mallVip: function(t) {
    (0, i.mallVip)()
  },
  flightStatus: function() {
    var t = this,
      e = this.data.gotrip.orgDate.split("-").join(""),
      a = this.data.gotrip.orgDate,
      n = this.data.gotrip.flightNo,
      o = this.data.gotrip.flightNoText;
    if (!this.data.isLastLetter) {
      var i = {
        flightNo: n,
        deptDate: e,
        searchType: "1"
      };
      (0, l.getDynamicList)(i).then((function(e) {
        1 == e.flightInfos.length ? t.detailWeather(e.flightInfos[0]) : (wx.setStorageSync("flightInfos", e.flightInfos), wx.setStorageSync("searchParams", {
          flightNo: n,
          flightNoText: o,
          deptDateObj: r.DateUtil.getDateDetailObj(new Date(a))
        }), wx.navigateTo({
          url: "/subpackages/flightDynamic/pages/list?fltdate=" + a
        }))
      }))
    }
  },
  detailWeather: function(t) {
    wx.navigateTo({
      url: "/subpackages/flightDynamic/pages/detail?flightDate=" + t.flightDate + "&flightNo=" + t.flightNo + "&orgCode=" + t.depCode + "&dstCode=" + t.arrCode
    })
  },
  checkIn: function(t) {
    (0, i.checkIn)()
  },
  flightChange: function(t) {
    (0, i.flightChange)()
  },
  toOtherService: function(t) {
    console.log(t.currentTarget.dataset);
    var e = t.currentTarget.dataset.item,
      a = {
        link: e.link,
        value: e.val,
        clickAction: e.clickAction,
        isLogin: e.isLogin,
        detail: e.detail,
        name: e.name,
        title: e.title,
        isPrompt: e.isPrompt,
        isRealName: e.isRealName || ""
      };
    n.default.menuClick(a)
  },
  getReservationRetrieveByTk: (h = a(t().mark((function e() {
    var a, r, n, o;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return a = {
            data: {
              ticketNo: this.data.gotrip.ticketNo,
              serviceType: "TICKET"
            }
          }, t.prev = 2, t.next = 5, (0, s.reservationRetrieveByTk)(a);
        case 5:
          (r = t.sent) && r.success && r.reservation && r.reservation.travelers && r.reservation.travelers[0] && (n = r.reservation.travelers[0].flightSegments[0].travelMode, o = r.reservation.travelers[0], this.setData({
            travelMode: n,
            subItem: o
          })), t.next = 12;
          break;
        case 9:
          t.prev = 9, t.t0 = t.catch(2), console.log(t.t0);
        case 12:
        case "end":
          return t.stop()
      }
    }), e, this, [
      [2, 9]
    ])
  }))), function() {
    return h.apply(this, arguments)
  }),
  getOthersInfo: function(t) {
    for (var a = [], r = 0; r < t.length; r++)
      for (var n = t[r], o = 0; o < n.benefits.length; o++) {
        var i = e(e({}, n.benefits[o]), {}, {
          title: n.departureAirportName + "-" + n.arrivalAirportName,
          cabin: n.bookingClass
        });
        a.push(i)
      }
    return a
  },
  navToWebView: function(t) {
    var e = t.currentTarget.dataset.url;
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e)
    })
  },
  closeBenefits: function() {
    this.setData({
      showBenefits: !1
    })
  },
  buyUpgradeCoupon: function() {
    this.selectComponent("#info-dialog").show({
      text: "功能完善中，请打开海南航空APP的行程详情页购买。",
      isShowHead: !1,
      btns: {
        okBtn: {
          text: "我知道了",
          cbk: function() {}
        }
      }
    })
  },
  checkInStatusHelp: function() {
    this.selectComponent("#info-dialog").show({
      text: this.data.notAllowedCheckInResponse,
      isShowHead: !1,
      btns: {
        okBtn: {
          text: "我知道了",
          cbk: function() {}
        }
      }
    })
  },
  benefitsShow: function(t) {
    var e = this,
      a = this,
      r = t.currentTarget.dataset.flg,
      n = t.currentTarget.dataset.seg,
      o = t.currentTarget.dataset.flightsegments;
    if (r && r.length > 0) {
      for (var i = {}, s = !1, l = 0, c = 0; c < r.length; c++)
        if ("ExpressLine" == r[c].code) {
          i = r[c], s = !0, l = c;
          break
        } s && (r.splice(l, 1), r.unshift(i))
    }
    var u = n.marketingAirlineCode,
      d = [];
    if (null != r && r.length) {
      d = this.getOthersInfo(o).filter((function(t) {
        if (-1 == a.data.directSellingCodes.indexOf(u)) {
          return ["MEAL_SERVICE", "MEAL", "CY-FREE-CHANGE-REFUND", "REALNAME-FREE-CHANGE-REFUND", "DESC_TEXT"].indexOf(t.code) > -1
        }
        var e = ["CarryOn", "Checked", "ENDORSEMENT", "Excess", "Prepaid", "REISSUEFEE_DESC", "AIRPORT-SITE-EXCESS-BAGGAGE", "PREPAID-BAGGAGE", "BAGGAGE_ALLOWANCE"];
        return ["HU", "CN"].indexOf(u) > -1 && (e = ["CarryOn", "Checked", "ENDORSEMENT", "Excess", "Prepaid", "REISSUEFEE_DESC", "AIRPORT-SITE-EXCESS-BAGGAGE", "BAGGAGE_ALLOWANCE", "MEAL_SERVICE", "MEAL"]), -1 == e.indexOf(t.code)
      }));
      var h = {};
      d.forEach((function(t) {
        h[t.code] && h[t.code].length || (h[t.code] = []), h[t.code].push(t)
      }));
      var g = [];
      for (var f in h) g.push(h[f]);
      var p = (d = g).findIndex((function(t) {
        return "EARLY-SEAT" == t[0].code
      }));
      if (p > -1) {
        var v = [d[p], d[0]];
        d[0] = v[0], d[p] = v[1]
      }
      this.setData({
        showBenefits: !a.data.showBenefits,
        benefitsOrderFlight: d,
        benefitsData: {}
      }, (function() {
        console.log(e.data.benefitsOrderFlight, "权益")
      }))
    }
  },
  formateDate: function(t) {
    return t.replace(/-/g, "")
  },
  _getCheckInTips: function(t) {
    var e = this,
      a = {
        data: {
          orgCode: t.orgAirport,
          dstCode: t.dstAirport
        }
      };
    (0, s.getCheckInTips)(a).then((function(t) {
      var a;
      console.log(t), null != t && null !== (a = t.data) && void 0 !== a && a.tips && e.setData({
        checkinTips: t.data.tips
      })
    }))
  },
  geteBoardPassData: function(t) {
    var e = this,
      a = t.flightNo.slice(0, 2),
      r = {
        data: {
          flightDate: this.formateDate(t.orgDate),
          orgCode: t.orgAirport,
          dstCode: t.dstAirport,
          ticketNo: t.ticketNo,
          flightNo: t.flightNo.substring(2),
          tourIndex: t.segIndex,
          passengerName: t.psrName,
          carrAirlineCode: "",
          airlineCode: a
        }
      };
    wx.showLoading({
      title: "加载中..."
    }), ["HU", "CN"].indexOf(a) > -1 ? (0, s.geteBoardPass)(r).then((function(a) {
      var r;
      console.log(a), null != a && null !== (r = a.data) && void 0 !== r && r.obj && e.setData({
        eBoardImg: "data:image/png;base64," + a.data.obj
      }, (function() {
        e.geteBoardPassStatusInterval(t)
      }))
    })).catch((function(t) {
      console.log(t)
    })).finally((function() {
      wx.hideLoading(), e.setData({
        loadFinshed: !0
      })
    })) : (0, s.geteBoardPassFromMembers)(r).then((function(a) {
      var r;
      console.log(a), null != a && null !== (r = a.data) && void 0 !== r && r.obj && e.setData({
        eBoardImg: "data:image/png;base64," + a.data.obj
      }, (function() {
        e.geteBoardPassStatusInterval(t)
      }))
    })).catch((function(t) {
      console.log(t), e.selectComponent("#error-dialog").show({
        text: t.errorMessage || "未知错误",
        btns: {
          noBtn: {
            text: "知道了",
            cbk: function() {
              wx.navigateBack({
                delta: 1
              })
            }
          }
        }
      })
    })).finally((function() {
      wx.hideLoading(), e.setData({
        loadFinshed: !0
      })
    }))
  },
  _geteBoardPassStatus: function(t) {
    var e = this,
      a = {
        data: {
          flightNo: t.flightNo,
          orgCode: t.orgAirport,
          dstCode: t.dstAirport,
          ticketNo: t.ticketNo,
          tourIndex: t.segIndex
        }
      };
    (0, s.getBoardPassStatus)(a).then((function(t) {
      var a;
      console.log(t), null != t && null !== (a = t.data) && void 0 !== a && a.statusImgUrl && e.setData({
        statusImg: t.data.statusImgUrl
      })
    })).catch((function(t) {
      console.log(t)
    }))
  },
  linktap: function(t) {
    var e = t.detail.href;
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + e
    })
  },
  geteBoardPassStatusInterval: function(t) {
    this.data.interValHandler && clearTimeout(this.data.interValHandler), this._geteBoardPassStatus(t), this.setData({
      loopTimes: this.data.loopTimes + 1
    })
  },
  checkInTableDetail: function() {
    var t = this.data.gotrip,
      e = t.businessCheckInTable,
      a = t.checkInTable;
    this.setData({
      checkInTableDetail: !0,
      checkInTableInfo: {
        businessCheckInTable: e,
        checkInTable: a
      }
    })
  },
  closeCheckInTableDetail: function() {
    this.setData({
      checkInTableDetail: !1
    })
  },
  getDateByType: function() {
    var t = new Date,
      e = t.getFullYear(),
      a = t.getMonth() + 1,
      r = t.getDate();
    return a < 10 && (a = "0" + a), r < 10 && (r = "0" + r), e + "" + a + r
  },
  getDetailWeather: function(t) {
    var a = this,
      r = {
        deptDate: (t.orgDate || "").replace(/-/g, ""),
        flightNo: t.flightNo,
        orgCode: t.orgCode,
        dstCode: t.dstCode,
        searchType: 1
      };
    this.data.parameters && (r = e(e({}, this.data.parameters), {}, {
      searchType: 1
    })), (0, l.getDetailWeather)(r).then((function(t) {
      var e, r;
      a.setData({
        orgWeather: null === (e = t.weatherInfo) || void 0 === e ? void 0 : e.orgWeatherNew,
        dstWeather: null === (r = t.weatherInfo) || void 0 === r ? void 0 : r.dstWeatherNew
      })
    })).catch((function(t) {
      console.error("detailWeather error", t)
    }))
  },
  getNewFlightTimeText: function(t, e) {
    if (!t) return "";
    var a = "dep" == e ? 0 : 1,
      r = {
        SCH: ["预计离港", "预计到港"],
        DEL: ["预计离港", "预计到港"],
        CNL: ["预计离港", "预计到港"],
        DEP: ["实际离地", "预计到港"],
        ATA: ["实际离地", "实际到港"],
        ARR: ["实际离地", "实际落地"],
        NDR: ["实际离地", "实际落地"],
        ATD: ["实际离港", "预计到港"]
      };
    return (t = t.toUpperCase()) in r ? r[t][a] : (console.warn("没有找到 ".concat(t, " 对应的状态, 请检查; 默认返回 SCH 的状态")), r.SCH[a])
  },
  dealLaunchArrivalText: function(t) {
    var e = "";
    if (t.depStatus && t.flightSeg && t.flightSeg[0] && t.flightSeg[0].arrStatus) {
      var a = t.depStatus,
        r = t.flightSeg[0].arrStatus;
      e = this.getNewFlightTimeText(a, "dep");
      var n;
      n = this.getNewFlightTimeText(r, "arr"), this.setData({
        depArrTimeText: [e, n]
      })
    }
  },
  getAcTypeInfoFun: function(e) {
    var r = this;
    return a(t().mark((function a() {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!(e && e[0] && e[0].ac)) {
              t.next = 5;
              break
            }
            return t.next = 3, (0, l.getAcTypeInfo)({
              ac: e[0].ac,
              flightNo: e[0].flightNo
            });
          case 3:
            (n = t.sent) && n.data && n.data[0] && n.data[0].acTypeText && r.setData({
              acType: n.data[0].acTypeText
            });
          case 5:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  },
  onParametersShow: function() {
    this.setData({
      showParameters: !0
    })
  },
  onParametersClose: function(t) {
    var e = this;
    this.setData({
      showParameters: !1,
      parameters: null
    }, (function() {
      var t = e.data.options;
      e.onLoad(t)
    }))
  },
  onParametersSure: function() {
    this.data.parameters;
    var t = this.data.options;
    this.onLoad(t), this.setData({
      showParameters: !1
    })
  },
  valueInput: function(t) {
    var e = t.currentTarget.dataset.formKey,
      a = t.detail.value.replace(/\s+/g, ""),
      r = this.data.parameters;
    r || (r = {}), r[e] = a, this.setData({
      parameters: r
    })
  }
});
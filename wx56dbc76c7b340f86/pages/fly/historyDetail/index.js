var t = require("../../../@babel/runtime/helpers/toConsumableArray"),
  e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../../utils/dateutil.js"),
  o = require("../../../utils/util"),
  i = require("../../../base/requests/flyReqs.js"),
  n = getApp();
Page({
  data: {
    gotrip: {},
    acType: "",
    flightType: "",
    options: {},
    isShow: !1,
    showList: {
      isShowTicketNo: !1,
      isShowRebook: !1,
      isShowBagLost: !1,
      isShowReclaimPoints: !1,
      isShowReimbursement: !1
    },
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0
  },
  onLoad: function(t) {
    var r = this;
    return a(e().mark((function a() {
      var o, i, s, c, g, l, u, h, d, p, f, b, m, D, w, y, C;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return wx.showLoading({
              title: "详情加载中..."
            }), wx.showNavigationBarLoading(), o = n.globalData.systemInfo.windowWidth, i = 750 / o, s = n.globalData.tabbarH * i, c = n.globalData.tabTop * i, r.setData({
              height: n.globalData.clientHeight3,
              tabTop: n.globalData.tabTop,
              tabbarH: n.globalData.tabbarH,
              tabbarHRpx: s,
              tabTopRpx: c
            }), g = JSON.parse(decodeURIComponent(t.tripData)), l = {
              acrossDay: g.acrossDay,
              whatDay: g.whatDay,
              flightNo: g.flightNo,
              ticketNo: g.ticketNo,
              baggageAllowance: g.baggageAllowance,
              cabinCode: g.cabinCode,
              totalPrice: g.totalPrice,
              currency: g.currency,
              tkStatus: g.tkStatus,
              orgCode: g.orgAirport,
              dstCode: g.dstAirport,
              acType: "",
              flightType: "",
              orgDate: g.orgDate,
              orgDateCn: g.orgDateCn,
              dstDate: g.dstDate,
              orgTime: g.orgTime,
              dstTime: g.dstTime,
              odInfo: {
                orgName: g.orgName,
                orgAirport: g.orgAirport,
                dstName: g.dstName,
                dstAirport: g.dstAirport,
                orgCityName: g.orgCityName,
                dstCityName: g.dstCityName
              },
              seatNo: g.seatNo,
              operateCarrierCn: g.operateCarrierCn,
              tripType: g.tripType,
              flightSeg: []
            }, r.setData({
              isShow: !1
            }), e.next = 12, r.getSeatNo(l);
          case 12:
            if (u = e.sent, l.seatNo = u.seatNo, r.setData({
                gotrip: l
              }), h = [], !(l && l.flightNo && l.orgDate)) {
              e.next = 20;
              break
            }
            return e.next = 19, r.getFlightStatus(l);
          case 19:
            h = e.sent;
          case 20:
            d = "/ 直飞", e.t0 = h.length, e.next = 0 === e.t0 ? 24 : 1 === e.t0 ? 26 : 2 === e.t0 ? 28 : 30;
            break;
          case 24:
            return d = "", e.abrupt("break", 31);
          case 26:
            return d = "/ 直飞", e.abrupt("break", 31);
          case 28:
            return d = "/ 经停", e.abrupt("break", 31);
          case 30:
            d = "/ 直飞";
          case 31:
            return g.acrossDay && h.length > 1 && (console.log("acrossDay + flightSeg: ", g.acrossDay, h.length), p = new Date(h[0].etaUTC.split("-").join("/")).getTime() - new Date(h[0].etdUTC.split("-").join("/")).getTime(), f = new Date(h[0].etdLocal.split("-").join("/")).getTime() + p, b = f - new Date(h[0].etdLocal.substring(0, 10).split("-").join("/") + " 00:00:00").getTime(), (m = Math.floor(b / 864e5)) > 0 && (l.macrossDay = m)), e.next = 34, r.getCheckInTable(l);
          case 34:
            D = e.sent, w = r.mixFlightSeg(h, D), l.flightSeg = w, console.log("flight info...."), console.log(l), r.setData({
              gotrip: l,
              options: t,
              flightType: d,
              isShow: !0
            }), y = l.orgDate + " " + l.orgTime, C = l.dstDate + " " + l.dstTime, r.updateShowList(y, C), wx.hideNavigationBarLoading(), wx.stopPullDownRefresh(), wx.hideLoading({
              success: function(t) {}
            });
          case 46:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {
    this.onLoad(this.data.options)
  },
  onReachBottom: function() {},
  onShareAppMessage: function() {},
  getSeatNo: function(t) {
    return a(e().mark((function a() {
      var r, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              ticketNo: t.ticketNo,
              orgCode: t.orgCode,
              dstCode: t.dstCode
            }, e.next = 3, (0, i.getSeatNo)(r).catch((function(t) {
              console.log("err:", t)
            }));
          case 3:
            if (!((o = e.sent) && o.success && o.seatInfoDto)) {
              e.next = 6;
              break
            }
            return e.abrupt("return", o.seatInfoDto || []);
          case 6:
            return e.abrupt("return", []);
          case 7:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  getFlightStatus: function(t) {
    return a(e().mark((function a() {
      var r, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              orgCode: t.orgCode,
              dstCode: t.dstCode,
              deptDate: (t.orgDate || "").replace(/-/g, ""),
              flightNo: t.operateCarrierCn == t.marketCarrierAirline ? t.flightNo : t.operateCarrierFlightNo
            }, e.next = 3, (0, i.getFlightStatus)(r).catch((function(t) {
              console.log("err:", t)
            }));
          case 3:
            if (!((o = e.sent) && o.success && o.data && o.data.flightInfos)) {
              e.next = 6;
              break
            }
            return e.abrupt("return", o.data.flightInfos || []);
          case 6:
            return e.abrupt("return", []);
          case 7:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  getCheckInTable: function(t) {
    return a(e().mark((function a() {
      var r, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              depDate: (t.orgDate || "").replace(/\//g, "-"),
              flightNo: t.flightNo
            }, e.next = 3, (0, i.getCheckInTable)(r).catch((function(t) {
              console.log("err:", t)
            }));
          case 3:
            if (!((o = e.sent) && o.success && o.data && o.data.flightTerminal)) {
              e.next = 6;
              break
            }
            return e.abrupt("return", o.data.flightTerminal || []);
          case 6:
            return e.abrupt("return", []);
          case 7:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  mixFlightSeg: function(e, a) {
    var r = this,
      o = [],
      i = [];
    return 2 == a.length && a.push({
      checkInTable: "",
      boardGate: "",
      baggageID: "",
      flightHTerminal: a[1].flightTerminal,
      flightTerminal: a[0].flightTerminal,
      flightDepAirport: a[1].flightArrAirport,
      flightArrAirport: a[0].flightArrAirport,
      flightState: a[1].flightState,
      odsUpdateTime: "",
      flightDepcode: a[1].flightArrcode,
      flightArrcode: a[0].flightArrcode
    }), console.log(e), console.log(a), e.map((function(e, n) {
      a.map((function(t, a) {
        e.depCode == t.flightDepcode && e.arrCode == t.flightArrcode && ((e = Object.assign(t, e)).atdDataLocal = e.atdLocal.substring(0, 10), e.ataDataLocal = e.ataLocal.substring(0, 10))
      })), e.ac && i.push(e.ac), r.setData({
        acType: 0 == i.length ? "" : t(new Set(i)).toString()
      }), o.push(e)
    })), o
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
  updateShowList: function(t, e) {
    t = t.replace(/-/g, "/"), e = e.replace(/-/g, "/");
    var a = this.data.showList;
    a.isShowTicketNo = r.DateUtil.isCurrentAfter(e, 24), a.isShowRebook = r.DateUtil.isCurrentAfter(e, 24), a.isShowBagLost = r.DateUtil.isCurrentIn(e, r.DateUtil.nextNDay(e, 7, "yyyy-MM-dd hh:mm")), a.isShowReclaimPoints = r.DateUtil.isCurrentIn(r.DateUtil.nextNDay(e, 2, "yyyy-MM-dd hh:mm"), r.DateUtil.nextNDay(e, 180, "yyyy-MM-dd hh:mm")), a.isShowReimbursement = r.DateUtil.isCurrentIn(e, r.DateUtil.nextNDay(e, 30, "yyyy-MM-dd hh:mm")), this.setData({
      showList: a
    })
  },
  rebookSameTrip: function(t) {
    var e = this.data.gotrip;
    console.log("rebook", e.orgCode, e.dstCode), (0, o.rebookSameTrip)(e.orgCode, e.dstCode, this)
  },
  checkedBaggageLost: function(t) {
    (0, o.checkedBaggageLost)()
  },
  reclaimPoints: function(t) {
    (0, o.reclaimPoints)()
  },
  reimbursement: function(t) {
    (0, o.reimbursement)()
  }
});
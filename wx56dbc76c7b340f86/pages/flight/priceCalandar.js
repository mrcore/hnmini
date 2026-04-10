var t = require("../../utils/dateutil"),
  a = s(require("../../base/models/shoppingModel")),
  e = s(require("../../base/requests/flightReqs"));

function s(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var i = getApp();
Page({
  data: {
    windowWidthPx: i.globalData.windowWidthPx,
    scrollHeightRpx: 0,
    goCalandar: {
      months: []
    },
    backCalandar: {
      months: []
    },
    selectedGoDate: "",
    selectedBackDate: "",
    tripType: "OW",
    activeTripTypeTab: "O",
    goScrollViewTop: 0,
    backScrollViewTop: 0,
    showLowestPrice: 1,
    isFromResearch: !1,
    isFlightDynamic: !1,
    isHawking: 0,
    isUpgradeCabinBack: !1,
    dateType: ""
  },
  onLoad: function(t) {
    var e = this.data.showLowestPrice,
      s = this.data.isUpgradeCabinBack,
      d = this.data.dateType;
    t && t.hasOwnProperty("showLowestPrice") && (e = t.showLowestPrice), t && t.hasOwnProperty("isUpgradeCabinBack") && (s = t.isUpgradeCabinBack), t && t.hasOwnProperty("dateType") && (d = t.dateType), this.setData({
      tripType: a.default.searchRequestData.tripType,
      showLowestPrice: e,
      dateType: d,
      isUpgradeCabinBack: s,
      isHawking: t.isHawking
    });
    var r = 750 * i.globalData.systemInfo.windowHeight / i.globalData.systemInfo.windowWidth - ("RT" === this.data.tripType ? 200 : 80);
    this.options = t;
    var c = a.default.searchRequestData.searchAirlines.length > 0 ? a.default.searchRequestData.searchAirlines[0].depDate.replace(/-/g, "") : "";
    t.startDate && t.endDate && (c = a.default.flightDynamicData.depDate.yyyyMMddStr, this.setData({
      isFlightDynamic: !0
    })), "1" == t.fromResearch && this.setData({
      isFromResearch: !0
    }), this.setData({
      scrollHeightRpx: r,
      selectedGoDate: c,
      selectedBackDate: a.default.searchRequestData.searchAirlines.length > 1 ? a.default.searchRequestData.searchAirlines[1].depDate.replace(/-/g, "") : ""
    }), this.initCalandarData(t.startDate, t.endDate)
  },
  onReady: function() {
    "O" === (this.options.activeTab || "O") ? this.selectGoDate(): this.selectBackDate(), this.initGoScrollViewTop(), this.initBackScrollViewTop()
  },
  selectGoDate: function() {
    "O" !== this.data.activeTripTypeTab && (this.animate(".calandar-list", [{
      translateX: -1 * i.globalData.systemInfo.windowWidth
    }, {
      translateX: 0
    }], 300, function() {}.bind(this)), this.setData({
      activeTripTypeTab: "O"
    }))
  },
  selectBackDate: function() {
    "D" !== this.data.activeTripTypeTab && (this.animate(".calandar-list", [{
      opacity: 1,
      rotate: 0
    }, {
      translateX: -1 * i.globalData.systemInfo.windowWidth
    }], 300, function() {}.bind(this)), this.setData({
      activeTripTypeTab: "D"
    }))
  },
  initCalandarData: function(a, e) {
    var s = this,
      i = this;
    t.DateUtil.getFestivalInfo().finally((function() {
      s.setData({
        goCalandar: s.initGoCalandarData(a, e),
        backCalandar: s.initBackCalandarData()
      }, (function() {
        i.initCalandarLowestPrice()
      }))
    }))
  },
  initGoCalandarData: function(a, e) {
    var s = new Date,
      i = s.getFullYear(),
      d = s.getMonth() + 1,
      r = {
        months: []
      };
    if (this.data.selectedGoDate) {
      var c = {
        date: this.data.selectedGoDate,
        year: parseInt(this.data.selectedGoDate.substr(0, 4)),
        month: parseInt(this.data.selectedGoDate.substr(4, 2)),
        day: parseInt(this.data.selectedGoDate.substr(6, 2))
      };
      r.selectedDate = c
    }
    var o = 13;
    if (a && e) {
      var n = t.DateUtil.getDynamicMonthDifference(a, e);
      o = n ? n + 2 : n + 13, i = parseInt(a.substr(0, 4)), d = parseInt(a.substr(4, 2))
    }
    for (var l = 0; l < o; ++l) r.months.push(this.getOneMonthData(i, d, this.data.selectedGoDate, "", a, e)), i = d + 1 > 12 ? i + 1 : i, d = d + 1 > 12 ? 1 : d + 1;
    return r
  },
  initBackCalandarData: function() {
    var t = new Date,
      a = t.getFullYear(),
      e = t.getMonth() + 1,
      s = {
        months: []
      };
    if (this.data.selectedBackDate) {
      var i = {
        date: this.data.selectedBackDate,
        year: parseInt(this.data.selectedBackDate.substr(0, 4)),
        month: parseInt(this.data.selectedBackDate.substr(4, 2)),
        day: parseInt(this.data.selectedBackDate.substr(6, 2))
      };
      s.selectedDate = i
    }
    for (var d = 0; d < 14; ++d) {
      for (var r = this.getOneMonthData(a, e, this.data.selectedGoDate, this.data.selectedBackDate), c = 0; c < r.days.length; ++c) this.data.selectedGoDate && r.days[c].date < this.data.selectedGoDate && (r.days[c].disabled = !0), this.data.selectedGoDate && this.data.selectedBackDate && r.days[c].date > this.data.selectedGoDate && r.days[c].date < this.data.selectedBackDate && (r.days[c].selectedDuration = !0);
      s.months.push(r), a = e + 1 > 12 ? a + 1 : a, e = e + 1 > 12 ? 1 : e + 1
    }
    return s
  },
  initCalandarLowestPrice: function() {
    if (0 != this.data.showLowestPrice && ("RT" != a.default.searchRequestData.tripType || "I" != a.default.getSearchAirlineType())) {
      var t = this;
      this.getPriceCalandarData(0).then((function(a) {
        var e = t.data.goCalandar;
        e.months.forEach((function(t) {
          var e = -1;
          t.days.forEach((function(t) {
            if (!t.empty) {
              var s = a[t.date];
              s && s.amount && (s.amount = parseFloat(s.amount), s.amount <= 0 || (t.lowestPrice = s.amount, (e > 0 && e > t.lowestPrice || e < 0) && (e = t.lowestPrice)))
            }
          })), e > 0 && (t.lowestPrice = e), t.days.forEach((function(t) {
            t.lowestPrice == e ? t.monthLowest = !0 : t.monthLowest = !1
          }))
        })), t.setData({
          goCalandar: e
        })
      })).catch((function(t) {})), "RT" == a.default.searchRequestData.tripType && this.getPriceCalandarData(1).then((function(a) {
        var e = t.data.backCalandar;
        e.months.forEach((function(t) {
          var e = -1;
          t.days.forEach((function(t) {
            if (!t.empty) {
              var s = a[t.date];
              s && s.amount && (s.amount = parseFloat(s.amount), s.amount <= 0 || (t.lowestPrice = s.amount, (e > 0 && e > t.lowestPrice || e < 0) && (e = t.lowestPrice)))
            }
          })), e > 0 && (t.lowestPrice = e), t.days.forEach((function(t) {
            t.lowestPrice == e ? t.monthLowest = !0 : t.monthLowest = !1
          }))
        })), t.setData({
          backCalandar: e
        })
      })).catch((function(t) {}))
    }
  },
  getPriceCalandarData: function(s) {
    if (1 != this.data.isHawking) return new Promise((function(i, d) {
      var r = a.default.getSearchAirline(s),
        c = new Date,
        o = t.DateUtil.addMonth(c, 4),
        n = {
          data: {
            org: r.orgAirport.code,
            orgType: 0 != r.orgAirport.siteType ? "1" : "0",
            dstType: 0 != r.dstAirport.siteType ? "1" : "0",
            dst: r.dstAirport.code,
            startDate: t.DateUtil.dateTo_yyyy_MM_dd_Str(c),
            endDate: t.DateUtil.dateTo_yyyy_MM_dd_Str(o),
            airline: "HU"
          }
        };
      e.default.airFareTrends(n).then((function(t) {
        var a = {};
        t.fares.forEach((function(t) {
          t.amount && (t.amount = parseFloat(t.amount), t.amount > 0 && (a[t.date.replace(/-/g, "")] = t))
        })), i(a)
      })).catch((function(t) {
        console.error(t), d(t)
      }))
    }))
  },
  getOneMonthData: function(a, e, s, i, d, r) {
    for (var c = {
        year: a,
        month: e,
        days: []
      }, o = t.DateUtil.getMonthCalandar(a, e, d, r), n = 0; n < o[0].dayOfWeek; ++n) {
      c.days.push({
        empty: !0
      })
    }
    c.days = c.days.concat(o);
    for (var l = 0; l < c.days.length; ++l) c.days[l].date == s && (c.days[l].goSelected = !0), c.days[l].date == i && (c.days[l].backSelected = !0);
    for (var h = o[o.length - 1].dayOfWeek + 1; h < 7; ++h) {
      c.days.push({
        empty: !0
      })
    }
    return c
  },
  initGoScrollViewTop: function() {
    var t = this.data.goCalandar.selectedDate;
    if (t) {
      var a = "go-month-" + t.year + "-" + t.month;
      this.scrollToMonth("calandar-list-item-o", a, "O")
    }
  },
  initBackScrollViewTop: function() {
    var t = this.data.backCalandar.selectedDate;
    if (t) {
      var a = "back-month-" + t.year + "-" + t.month;
      this.scrollToMonth("calandar-list-item-d", a, "D")
    }
  },
  scrollToMonth: function(t, a, e) {
    var s = this,
      i = wx.createSelectorQuery();
    i.select("." + t).boundingClientRect(), i.select("." + t).scrollOffset(), i.select("#" + a).boundingClientRect(), i.exec((function(t) {
      var a = t[1].scrollTop + (t[2].top - t[0].top);
      "O" === e ? s.setData({
        goScrollViewTop: a
      }) : s.setData({
        backScrollViewTop: a
      })
    }))
  },
  onDaySelected: function(e) {
    var s = e.currentTarget.dataset.day;
    if (!s.disabled && !s.empty)
      if ((d = getCurrentPages())[d.length - 2].setData({
          isFromResearch: this.data.isFromResearch
        }), "OW" === this.data.tripType) {
        if (this.data.isFlightDynamic) {
          var i = t.DateUtil.strToDate(s.date.substr(0, 4) + "-" + s.date.substr(4, 2) + "-" + s.date.substr(6));
          return a.default.flightDynamicData.depDate = t.DateUtil.getDateDetailObj(i), void wx.navigateBack({
            delta: 1
          })
        }
        var d;
        if (this.data.isFromResearch) return (d = getCurrentPages())[d.length - 2].setData({
          isFromResearch: !0
        }), a.default.setPreDepDate(s.date.substr(0, 4) + "-" + s.date.substr(4, 2) + "-" + s.date.substr(6)), void wx.navigateBack({
          delta: 1
        });
        "true" === this.data.isUpgradeCabinBack ? a.default.setDepDate(s.date.substr(0, 4) + "-" + s.date.substr(4, 2) + "-" + s.date.substr(6), !0, this.data.dateType) : a.default.setDepDate(s.date.substr(0, 4) + "-" + s.date.substr(4, 2) + "-" + s.date.substr(6), !1, this.data.dateType), wx.navigateBack({
          delta: 1
        })
      } else if ("O" === this.data.activeTripTypeTab) {
      if (this.setData({
          selectedGoDate: s.date
        }), !this.data.selectedBackDate || this.data.selectedBackDate < this.data.selectedGoDate) {
        var r = t.DateUtil.strToDate(t.DateUtil.timeFromInt(s.date)),
          c = t.DateUtil.addDay(r, 7);
        this.setData({
          selectedBackDate: t.DateUtil.dateToStr(c)
        })
      }
      this.refreshGoCalandarSelectDate(), this.refreshBackCalandarSelectDate(), this.selectBackDate(), this.initBackScrollViewTop()
    } else this.setData({
      selectedBackDate: s.date
    }), this.refreshGoCalandarSelectDate(), this.refreshBackCalandarSelectDate()
  },
  refreshGoCalandarSelectDate: function() {
    var t = this.data.goCalandar;
    if (this.data.selectedGoDate) {
      var a = {
        date: this.data.selectedGoDate,
        year: parseInt(this.data.selectedGoDate.substr(0, 4)),
        month: parseInt(this.data.selectedGoDate.substr(4, 2)),
        day: parseInt(this.data.selectedGoDate.substr(6, 2))
      };
      t.selectedDate = a
    }
    for (var e = 0; e < t.months.length; ++e)
      for (var s = t.months[e], i = 0; i < s.days.length; ++i) {
        var d = s.days[i];
        d.date == this.data.selectedGoDate ? d.goSelected = !0 : d.goSelected = !1
      }
    this.setData({
      goCalandar: t
    })
  },
  refreshBackCalandarSelectDate: function() {
    var t = this.data.backCalandar;
    if (this.data.selectedBackDate) {
      var a = {
        date: this.data.selectedBackDate,
        year: parseInt(this.data.selectedBackDate.substr(0, 4)),
        month: parseInt(this.data.selectedBackDate.substr(4, 2)),
        day: parseInt(this.data.selectedBackDate.substr(6, 2))
      };
      t.selectedDate = a
    }
    for (var e = 0; e < t.months.length; ++e)
      for (var s = t.months[e], i = 0; i < s.days.length; ++i) {
        var d = s.days[i];
        d.date < this.data.selectedGoDate ? (d.goSelected = !1, d.backSelected = !1, d.selectedDuration = !1, d.disabled = !0) : d.date == this.data.selectedGoDate ? (d.goSelected = !0, d.backSelected = !1, d.selectedDuration = !1, d.disabled = !1) : d.date > this.data.selectedGoDate && d.date < this.data.selectedBackDate ? (d.goSelected = !1, d.backSelected = !1, d.selectedDuration = !0, d.disabled = !1) : d.date == this.data.selectedBackDate ? (d.goSelected = !1, d.backSelected = !0, d.selectedDuration = !1, d.disabled = !1) : (d.goSelected = !1, d.backSelected = !1, d.selectedDuration = !1), d.date == this.data.selectedGoDate && d.date == this.data.selectedBackDate && (d.goSelected = !0, d.backSelected = !0)
      }
    this.setData({
      backCalandar: t
    })
  },
  confirm: function() {
    var t = this.data.selectedGoDate.substr(0, 4) + "-" + this.data.selectedGoDate.substr(4, 2) + "-" + this.data.selectedGoDate.substr(6),
      e = this.data.selectedBackDate.substr(0, 4) + "-" + this.data.selectedBackDate.substr(4, 2) + "-" + this.data.selectedBackDate.substr(6);
    this.data.isFromResearch ? (a.default.setPreDepDate(t), a.default.setPreArrDate(e)) : (a.default.setDepDate(t), a.default.setArrDate(e)), wx.navigateBack({
      delta: 1
    })
  }
});
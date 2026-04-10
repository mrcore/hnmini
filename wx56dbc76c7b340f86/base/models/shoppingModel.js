Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../@babel/runtime/helpers/toConsumableArray"),
  r = require("../../utils/dateutil"),
  i = n(require("../../utils/CacheUtil")),
  a = n(require("../../utils/bookUtils")),
  s = require("../../utils/util");

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = require("../../utils/constant"),
  p = {
    init: !1,
    recommendCode: "",
    searchRequestData: {
      tripType: "OW",
      searchAirlines: [{
        orgAirport: null,
        dstAirport: null,
        depDate: ""
      }, {
        orgAirport: null,
        dstAirport: null,
        depDate: ""
      }],
      preSearchAirlines: [{
        orgAirport: null,
        dstAirport: null,
        depDate: ""
      }, {
        orgAirport: null,
        dstAirport: null,
        depDate: ""
      }],
      hasChd: !1,
      hasInf: !1
    },
    searchResults: [],
    shoppingCartData: {
      ods: [],
      price: {
        travelerPrices: []
      }
    },
    flightDynamicData: {
      depDate: r.DateUtil.getDateDetailObj(new Date)
    },
    tripTips: [],
    incrementInfo: {},
    ableCouponsData: [],
    activityData: [],
    deleteScene: function() {
      var e;
      null !== (e = p.searchRequestData) && void 0 !== e && e.scene && delete p.searchRequestData.scene
    },
    setSearchRequestData: function(e) {
      p.searchRequestData = e
    },
    setRecommendCode: function(e) {
      this.recommendCode = e
    },
    setTripTips: function(e) {
      this.tripTips = e
    },
    setIncrementInfo: function(e) {
      this.incrementInfo = e
    },
    setAbleCouponsData: function(e) {
      this.ableCouponsData = e
    },
    setActivityData: function(e) {
      this.activityData = e
    },
    setIncrementList: function(e) {
      this.incrementInfo.incrementList = t(e)
    },
    upDateIncrementInfo: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        r = arguments.length > 1 ? arguments[1] : void 0;
      this.incrementInfo.passengerData = this.incrementInfo.passengerData.map((function(i) {
        var a = t.find((function(e) {
          return e.id === i.id
        }));
        if (a)
          for (var s in i) s.indexOf(r) > -1 && (a[s] ? i[s] = a[s] : delete i[s]), i = e(e({}, i), a);
        return i
      }))
    },
    resetIncrementInfo: function(e) {
      this.incrementInfo.passengerData = this.incrementInfo.passengerData.map((function(t) {
        for (var r in t) r.indexOf(e) > -1 && delete t[r];
        return t
      }))
    },
    initModel: function(e) {
      if (!this.init) {
        e || (e = getApp()), e.globalData.air || (e.globalData.air = {}), e.globalData.air.models || (e.globalData.air.models = {}), e.globalData.air.models.shoppingModel || (e.globalData.air.models.shoppingModel = this);
        var t = new Date,
          a = r.DateUtil.getDateDetailObj(r.DateUtil.nextDay(t));
        this.setDepDate(a.yyyy_MM_ddStr);
        var s = i.default.getSync(o.LASTEST_SEARCH_REQUEST_DATA_CACHE_KEY);
        if (s) {
          var n = this.getSearchAirline(0);
          n.orgAirport = s.searchAirlines[0].orgAirport, n.dstAirport = s.searchAirlines[0].dstAirport;
          var p = this.getSearchAirline(1);
          p.orgAirport = n.dstAirport, p.dstAirport = n.orgAirport;
          var h = new Date,
            l = r.DateUtil.dateTo_yyyy_MM_dd_Str(h);
          s.searchAirlines[0].depDate && s.searchAirlines[0].depDate >= l && this.setDepDate(s.searchAirlines[0].depDate), n.depDate && s.searchAirlines[1] && s.searchAirlines[1].depDate && s.searchAirlines[1].depDate >= n.depDate && this.setArrDate(s.searchAirlines[1].depDate), "DM" != s.tripType && this.setTripType(s.tripType), this.setHasChd(s.hasChd), this.setHasInf(s.hasInf)
        } else {
          var c = i.default.getSync(o.LOCATION_CACHE_KEY),
            u = this.getSearchAirline(0),
            d = this.getSearchAirline(1);
          u.orgAirport = c, d.dstAirport = c
        }
        this.init = !0
      }
    },
    initPreModel: function() {
      this.searchRequestData.preSearchAirlines = (0, s.deepClone)(this.searchRequestData.searchAirlines)
    },
    refreshModel: function() {
      this.searchRequestData.searchAirlines = (0, s.deepClone)(this.searchRequestData.preSearchAirlines)
    },
    resetModel: function() {
      this.searchResults = [], this.shoppingCartData = {
        ods: [],
        price: {
          travelerPrices: []
        }
      }
    },
    getSearchAirlineCityType: function(e) {
      e || (e = 0);
      var t = this.getSearchAirline(e);
      return t.orgAirport && t.orgAirport.inter && t.dstAirport && t.dstAirport.inter || t.orgAirport && t.orgAirport.inter || t.dstAirport && t.dstAirport.inter ? ["当地时间", "总时长", "当地时间"] : []
    },
    getSearchAirlineType: function(e) {
      e || (e = 0);
      var t = this.getSearchAirline(e);
      return t.orgAirport && t.orgAirport.inter || t.dstAirport && t.dstAirport.inter ? "I" : "D"
    },
    clearShoppingCartAfterOdIndex: function(e) {
      e = parseInt(e);
      for (var t = this.shoppingCartData.ods.length, r = e; r < t; ++r) this.shoppingCartData.ods.pop();
      this.__refreshShoppingCartPrice();
      for (var i = this.searchResults.length, a = e + 1; a < i; ++a) this.searchResults.pop()
    },
    setAirport: function(e, t, r) {
      var i = this.getSearchAirline(e);
      "O" === t ? i.orgAirport = r : i.dstAirport = r, "DM" != this.tripType && (0 == e ? (i = this.getSearchAirline(1)) && ("O" === t ? i.dstAirport = r : i.orgAirport = r) : 1 == e && (i = this.getSearchAirline(0)) && ("O" === t ? i.dstAirport = r : i.orgAirport = r))
    },
    setPreAirport: function(e, t, r) {
      var i = this.getPreSearchAirline(e);
      "O" === t ? i.orgAirport = r : i.dstAirport = r, "DM" != this.tripType && (0 == e ? (i = this.getPreSearchAirline(1)) && ("O" === t ? i.dstAirport = r : i.orgAirport = r) : 1 == e && (i = this.getPreSearchAirline(0)) && ("O" === t ? i.dstAirport = r : i.orgAirport = r))
    },
    exhangeRequestAirlineOrgDst: function(e) {
      var t, r = this.getSearchAirline(e);
      t = r.orgAirport, r.orgAirport = r.dstAirport, r.dstAirport = t
    },
    exhangePreRequestAirlineOrgDst: function(e) {
      var t, r = this.getPreSearchAirline(e);
      t = r.orgAirport, r.orgAirport = r.dstAirport, r.dstAirport = t
    },
    getSearchAirline: function(e) {
      if (e = parseInt(e), this.searchRequestData.searchAirlines.length == e) {
        this.searchRequestData.searchAirlines.push({
          orgAirport: null,
          dstAirport: null,
          depDate: "",
          depDateGoFirst: "",
          depDateGoSec: "",
          depDateBackFirst: "",
          depDateBackSec: ""
        })
      }
      return this.searchRequestData.searchAirlines[e]
    },
    getPreSearchAirline: function(e) {
      if (e = parseInt(e), this.searchRequestData.preSearchAirlines.length == e) {
        this.searchRequestData.preSearchAirlines.push({
          orgAirport: null,
          dstAirport: null,
          depDate: ""
        })
      }
      return this.searchRequestData.preSearchAirlines[e]
    },
    getSearchResult: function(e) {
      if (e = parseInt(e), this.searchResults.length == e) {
        this.searchResults.push({
          searchAirline: null,
          searchResponse: null,
          selectAirItinerary: null
        })
      }
      return this.searchResults[e]
    },
    setTripType: function(e) {
      if (this.searchRequestData.tripType = e, "RT" == e) {
        var t = this.getSearchAirline(0),
          r = this.getSearchAirline(1);
        t && r && (r.orgAirport = t.dstAirport, r.dstAirport = t.orgAirport)
      }
    },
    setHasChd: function(e) {
      this.searchRequestData.hasChd = e
    },
    setHasInf: function(e) {
      this.searchRequestData.hasInf = e
    },
    addOdToShoppingCart: function(e, t, r) {
      var i = this.getOdFromShoppingCart(e);
      i.airItinerary = t, i.airItineraryPrice = r, this.__refreshShoppingCartPrice()
    },
    getOdFromShoppingCart: function(e) {
      if (e = parseInt(e), this.shoppingCartData.ods.length == e) {
        this.shoppingCartData.ods.push({
          airItinerary: null,
          airItineraryPrice: null
        })
      }
      return this.shoppingCartData.ods[e]
    },
    getCurrentOdShoppingCart: function(e) {
      return e = parseInt(e), this.shoppingCartData.ods[e]
    },
    __refreshShoppingCartPrice: function() {
      var e = this.shoppingCartData.ods;
      this.shoppingCartData.price.travelerPrices = [];
      var t = {},
        r = 0;
      for ("I" == this.getSearchAirlineType() && "RT" == this.searchRequestData.tripType && (r = 1); r < e.length; ++r) {
        var i = e[r].airItineraryPrice;
        if (i)
          for (var a = i.travelerPrices, s = 0; s < a.length; ++s) {
            var n = a[s],
              o = t[n.travelerType];
            if (o) {
              var p = {
                travelerType: n.travelerType,
                totalFare: n.totalFare,
                baseFare: n.baseFare,
                taxFare: parseFloat(n.totalFare) - parseFloat(n.baseFare),
                taxs: n.taxs,
                quantity: n.quantity
              };
              this.__addShoppingCartTravelerPrice(o, p)
            } else t[n.travelerType] = {
              travelerType: n.travelerType,
              totalFare: parseFloat(n.totalFare),
              baseFare: parseFloat(n.baseFare),
              taxFare: parseFloat(n.totalFare) - parseFloat(n.baseFare),
              taxs: n.taxs,
              quantity: n.quantity
            }, this.shoppingCartData.price.travelerPrices.push(t[n.travelerType])
          }
      }
    },
    __addShoppingCartTravelerPrice: function(e, t) {
      e.totalFare = parseFloat(e.totalFare) + parseFloat(t.totalFare), e.baseFare = parseFloat(e.baseFare) + parseFloat(t.baseFare), e.taxFare = parseFloat(e.taxFare) + parseFloat(t.taxFare);
      for (var r = {}, i = 0; i < e.taxs.length; ++i) r[e.taxs[i].code] = e.taxs[i];
      for (var a = 0; a < t.taxs.length; ++a) {
        var s = t.taxs[a],
          n = r[s.code];
        n ? e.taxs.push(s) : n.amount = parseFloat(n.amount) + parseFloat(s.amount)
      }
    },
    deleteShoppingCartOdByIndex: function(e) {
      e = parseInt(e);
      for (var t = !1, r = this.shoppingCartData.ods.length - 1; r >= e; --r) this.shoppingCartData.ods.pop(), t = !0;
      t && this.__refreshShoppingCartPrice()
    },
    setDepDate: function(e, t, i) {
      var a = this.getSearchAirline(0);
      t || (a.depDate = e, i && (a[i] = e));
      var s = this.getSearchAirline(1);
      if ((!s.depDate || s.depDate < a.depDate) && !t && !i) {
        var n = r.DateUtil.strToDate(a.depDate),
          o = r.DateUtil.nextDay(n),
          p = r.DateUtil.getDateDetailObj(o);
        s.depDate = p.yyyy_MM_ddStr
      }!0 === t && (i ? (s.depDate = "", s[i] = e) : s.depDate = e)
    },
    setPreDepDate: function(e) {
      var t = this.getPreSearchAirline(0);
      t.depDate = e;
      var i = this.getPreSearchAirline(1);
      if (!i.depDate || i.depDate < t.depDate) {
        var a = r.DateUtil.strToDate(t.depDate),
          s = r.DateUtil.nextDay(a),
          n = r.DateUtil.getDateDetailObj(s);
        i.depDate = n.yyyy_MM_ddStr
      }
    },
    setArrDate: function(e) {
      var t = this.getSearchAirline(0),
        i = this.getSearchAirline(1);
      if (i.depDate = e, !t.depDate || t.depDate > i.depDate) {
        var a = r.DateUtil.strToDate(i.depDate),
          s = r.DateUtil.preDay(a),
          n = r.DateUtil.getDateDetailObj(s);
        t.depDate = n.yyyy_MM_ddStr
      }
    },
    setPreArrDate: function(e) {
      var t = this.getPreSearchAirline(0),
        i = this.getPreSearchAirline(1);
      if (i.depDate = e, !t.depDate || t.depDate > i.depDate) {
        var a = r.DateUtil.strToDate(i.depDate),
          s = r.DateUtil.preDay(a),
          n = r.DateUtil.getDateDetailObj(s);
        t.depDate = n.yyyy_MM_ddStr
      }
    },
    checkDiscountSearchRequest: function() {
      return !!this.getSearchAirline(0).orgAirport || (wx.showToast({
        title: "请完善出发地",
        icon: "none",
        duration: 1e3
      }), !1)
    },
    resetDiscountSearchRequest: function() {
      var e = this.getSearchAirline(0);
      e = {
        orgAirport: null,
        dstAirport: null,
        depDate: ""
      }, this.searchRequestData.searchAirlines[0] = e
    },
    checkSearchRequest: function() {
      if ("OW" == this.searchRequestData.tripType || "RT" == this.searchRequestData.tripType) {
        var e = this.getSearchAirline(0),
          t = this.getSearchAirline(1);
        if (!e.orgAirport || "RT" == this.searchRequestData.tripType && !t.dstAirport) return wx.showToast({
          title: "请完善出发地",
          icon: "none",
          duration: 1e3
        }), !1;
        if (!e.dstAirport || "RT" == this.searchRequestData.tripType && !t.orgAirport) return wx.showToast({
          title: "请完善目的地",
          icon: "none",
          duration: 1e3
        }), !1;
        if (!e.depDate) return wx.showToast({
          title: "请完善出发日期",
          icon: "none",
          duration: 1e3
        }), !1;
        if ("RT" == this.searchRequestData.tripType && !t.depDate) return wx.showToast({
          title: "请完善返回日期",
          icon: "none",
          duration: 1e3
        }), !1;
        if (e.orgAirport.code == e.dstAirport.code) return wx.showToast({
          title: "出发地和目的地不能相同",
          icon: "none",
          duration: 1e3
        }), !1;
        if ("RT" == this.searchRequestData.tripType && t.orgAirport.code == t.dstAirport.code) return wx.showToast({
          title: "出发地和目的地不能相同",
          icon: "none",
          duration: 1e3
        }), !1
      } else
        for (var r = 0; r < this.searchRequestData.searchAirlines.length; ++r) {
          var i = this.searchRequestData.searchAirlines[r];
          if (!i.orgAirport) return wx.showToast({
            title: "请完善第" + (r + 1) + "程出发地",
            icon: "none",
            duration: 1e3
          }), !1;
          if (!i.dstAirport) return wx.showToast({
            title: "请完善第" + (r + 1) + "程目的地",
            icon: "none",
            duration: 1e3
          }), !1;
          if (!i.depDate) return wx.showToast({
            title: "请完善第" + (r + 1) + "程出发日期",
            icon: "none",
            duration: 1e3
          }), !1
        }
      return !0
    },
    checkPreSearchRequest: function() {
      if ("OW" == this.searchRequestData.tripType || "RT" == this.searchRequestData.tripType) {
        var e = this.getPreSearchAirline(0),
          t = this.getPreSearchAirline(1);
        if (!e.orgAirport || "RT" == this.searchRequestData.tripType && !t.dstAirport) return wx.showToast({
          title: "请完善出发地",
          icon: "none",
          duration: 1e3
        }), !1;
        if (!e.dstAirport || "RT" == this.searchRequestData.tripType && !t.orgAirport) return wx.showToast({
          title: "请完善目的地",
          icon: "none",
          duration: 1e3
        }), !1;
        if (!e.depDate) return wx.showToast({
          title: "请完善出发日期",
          icon: "none",
          duration: 1e3
        }), !1;
        if ("RT" == this.searchRequestData.tripType && !t.depDate) return wx.showToast({
          title: "请完善返回日期",
          icon: "none",
          duration: 1e3
        }), !1;
        if (e.orgAirport.code == e.dstAirport.code) return wx.showToast({
          title: "出发地和目的地不能相同",
          icon: "none",
          duration: 1e3
        }), !1;
        if ("RT" == this.searchRequestData.tripType && t.orgAirport.code == t.dstAirport.code) return wx.showToast({
          title: "出发地和目的地不能相同",
          icon: "none",
          duration: 1e3
        }), !1
      } else
        for (var r = 0; r < this.searchRequestData.preSearchAirlines.length; ++r) {
          var i = this.searchRequestData.preSearchAirlines[r];
          if (!i.orgAirport) return wx.showToast({
            title: "请完善第" + (r + 1) + "程出发地",
            icon: "none",
            duration: 1e3
          }), !1;
          if (!i.dstAirport) return wx.showToast({
            title: "请完善第" + (r + 1) + "程目的地",
            icon: "none",
            duration: 1e3
          }), !1;
          if (!i.depDate) return wx.showToast({
            title: "请完善第" + (r + 1) + "程出发日期",
            icon: "none",
            duration: 1e3
          }), !1
        }
      return !0
    },
    setSearchResult: function(e, t) {
      var r = this.getSearchAirline(e),
        i = this.getSearchResult(e);
      i.searchAirline = {
        orgAirport: r.orgAirport,
        dstAirport: r.dstAirport,
        depDate: r.depDate
      }, i.searchResponse = t, i.selectAirItinerary = null
    },
    setSelectSearchResult: function(e, t) {
      this.getSearchResult(e).selectAirItinerary = t
    },
    saveSearchAirportHistory: function() {
      var e = o.AIRPORT_SEARCH_HISTORY_CACHE_KEY,
        r = i.default.getSync(e);
      r || (r = {
        dom: [],
        int: []
      });
      var a = this.getSearchAirline(0);
      (!Array.isArray(r) && r.dom && r.int && (r = [].concat(t(r.dom), t(r.int))), a.dstAirport) && (r.some((function(e) {
        return e.code === a.dstAirport.code
      })) || r.unshift(a.dstAirport));
      a.orgAirport && (r.some((function(e) {
        return e.code === a.orgAirport.code
      })) || r.unshift(a.orgAirport));
      r = r.slice(0, 7), i.default.set(e, r, null)
    },
    isGangAoOrder: function() {
      var e = p.shoppingCartData.ods;
      if (!e) return !1;
      for (var t = 0; t < e.length; ++t)
        for (var r = 0; r < e[t].airItinerary.flightSegments.length; ++r) {
          var i = e[t].airItinerary.flightSegments[r];
          if (a.default.isGangAoAirport(i.departureAirportCode) || a.default.isGangAoAirport(i.arrivalAirportCode)) return !0
        }
      return !1
    },
    isTpeOrder: function() {
      var e = p.shoppingCartData.ods;
      if (!e) return !1;
      for (var t = 0; t < e.length; ++t)
        for (var r = 0; r < e[t].airItinerary.flightSegments.length; ++r) {
          var i = e[t].airItinerary.flightSegments[r];
          if (a.default.isTpeAirport(i.departureAirportCode) || a.default.isTpeAirport(i.arrivalAirportCode)) return !0
        }
      return !1
    }
  },
  h = p;
exports.default = h;
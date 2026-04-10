var t = require("../../@babel/runtime/helpers/objectSpread2"),
  i = require("../../@babel/runtime/helpers/toConsumableArray"),
  e = a(require("../../utils/CacheUtil")),
  r = a(require("../../utils/locationUtils"));

function a(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var o = getApp(),
  n = require("../../utils/constant"),
  s = o.globalData,
  c = (s.windowHeightRpx, s.windowWidthPx);
Page({
  airportList: [],
  data: {
    appWidth: c,
    navBarTitle: "出发地",
    tripType: "OW",
    showCity: 0,
    searchAirlineIndex: 0,
    airportLetters: [],
    airportLettersInt: [],
    domActiveId: "0",
    intActiveId: "0",
    airportList: [],
    domAirports: [],
    intAirports: [],
    hotAirports: {
      dom: [],
      int: []
    },
    historyAirports: [],
    showingTabId: "dom",
    domAirportListScrollTop: 0,
    intAirportListScrollTop: 0,
    hasSearchResult: !1,
    searchText: "",
    searchAirportList: [],
    locationAirport: {},
    isFromResearch: !1,
    isFlightDynamic: !1
  },
  onLoad: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      i = t.tripType,
      e = void 0 === i ? "OW" : i,
      r = t.searchAirlineIndex,
      a = void 0 === r ? 0 : r,
      o = t.airportType,
      n = void 0 === o ? "O" : o,
      s = t.showCity,
      c = void 0 === s ? 0 : s,
      p = t.jumpType,
      l = void 0 === p ? 0 : p,
      h = "O" == n ? "选择出发地" : "选择到达地";
    wx.setNavigationBarTitle({
      title: h
    }), this.setData({
      navBarTitle: h,
      tripType: e,
      searchAirlineIndex: a,
      showCity: c,
      jumpType: l
    }), this.initAirportListData(), "true" == t.isFlightDynamic && this.setData({
      isFlightDynamic: !0
    }), "1" == t.fromResearch && this.setData({
      isFromResearch: !0
    })
  },
  onReady: function() {
    this.data.airportLettersNav;
    this._observer = wx.createIntersectionObserver(this, {})
  },
  onUnload: function() {
    this._observer && this._observer.disconnect()
  },
  onSwitchTabClick: function(t) {
    var i = t.currentTarget.dataset.tabId;
    if (i !== this.data.showingTabId) {
      var e = wx.createAnimation({
        duration: 200,
        timingFunction: "ease"
      });
      "int" === i ? e.translateX(-1 * o.globalData.windowWidthPx).step() : e.translateX(0).step(), this.setData({
        animationData: e.export(),
        showingTabId: i
      })
    }
  },
  onAirportNavClick: function(t) {
    var i = t.currentTarget.dataset.navtoId,
      e = t.currentTarget.dataset.navItem,
      r = "dom" === this.data.showingTabId ? "airport-list-dom-scroll" : "airport-list-int-scroll",
      a = wx.createSelectorQuery();
    a.select("#" + i).boundingClientRect(), a.select("#" + r).boundingClientRect(), a.select("#" + r).scrollOffset();
    var o = this;
    a.exec((function(t) {
      if (null !== t[0]) {
        var i = t[2].scrollTop;
        i = (i = i + t[0].top - t[1].top) > 0 ? i : 0, "dom" === o.data.showingTabId ? o.setData({
          domAirportListScrollTop: i,
          domActiveId: e
        }) : o.setData({
          intAirportListScrollTop: i,
          intActiveId: e
        })
      }
    }))
  },
  onSearchInput: function(t) {
    var i = t.detail.value;
    this.searchAirportList(i)
  },
  onClearSearchInput: function() {
    this.setData({
      searchText: "",
      hasSearchResult: !1
    })
  },
  getAirportLetter: function(t, i) {
    return {
      airportLetters: t.map((function(t) {
        return {
          id: t.title,
          name: t.title
        }
      })),
      airportLettersInt: i.map((function(t) {
        return {
          id: t.title,
          name: t.title
        }
      })),
      letters: [{
        id: "0",
        name: "当前"
      }, {
        id: "1",
        name: "热门"
      }]
    }
  },
  initAirportListData: function() {
    var t = this;
    wx.showLoading({
      mask: !0
    }), r.default.getAirportListData().then((function(e) {
      wx.hideLoading({
        mask: !0
      });
      var r = t.airportListGroup(e.airportList),
        a = r.airportList,
        o = r.hotAirports,
        n = r.domAirports,
        s = r.intAirports,
        c = t.getAirportLetter(n, s),
        p = c.airportLetters,
        l = c.airportLettersInt,
        h = c.letters;
      t.setData({
        hotAirports: o,
        domAirports: n,
        intAirports: s,
        airportLetters: p,
        airportLettersNav: [].concat(i(h), i(p)),
        airportLettersInt: l,
        airportLettersIntNav: [].concat(i(h), i(l))
      }), t.airportList = a, t.setLocationAirport()
    })).catch((function(t) {
      wx.hideLoading({
        mask: !0
      }), wx.showToast({
        title: "查询机场列表失败",
        icon: "none"
      })
    }))
  },
  airportListGroup: function(t) {
    var i = this.data.showCity,
      e = void 0 === i ? 0 : i,
      r = {
        airportList: t,
        domAirports: [],
        intAirports: [],
        hotAirports: {
          dom: [],
          int: []
        }
      };
    t.sort((function(t, i) {
      return t.cityPinYin == i.cityPinYin ? t.headLetter <= i.headLetter ? -1 : 1 : t.cityPinYin && i.cityPinYin ? t.cityPinYin.toUpperCase() < i.cityPinYin.toUpperCase() ? -1 : 1 : 0
    }));
    for (var a = r.domAirports, o = void 0 === a ? [] : a, n = r.intAirports, s = void 0 === n ? [] : n, c = r.hotAirports, p = void 0 === c ? [] : c, l = 0; l < t.length; ++l)
      if (t[l].cityPinYin && !(t[l].cityPinYin.length < 1)) {
        var h = t[l].cityPinYin.charAt(0).toUpperCase(),
          d = null;
        if (e || "0" != t[l].siteType) {
          if (t[l].inter) {
            for (var u = 0; u < s.length; ++u)
              if (s[u].title === h) {
                d = s[u];
                break
              } d || (d = {
              title: h,
              airports: []
            }, s.push(d)), d.airports.push(t[l])
          } else {
            for (var y = 0; y < o.length; ++y)
              if (o[y].title === h) {
                d = o[y];
                break
              } d || (d = {
              title: h,
              airports: []
            }, o.push(d)), d.airports.push(t[l])
          }
          t[l].hot && "1" === t[l].hot && (t[l].inter ? p.int.push(t[l]) : p.dom.push(t[l]))
        }
      } return r
  },
  setLocationAirport: function() {
    var t = this,
      a = this.data.showCity,
      o = void 0 === a ? 0 : a,
      s = [];
    if (this.data.isFlightDynamic) s = wx.getStorageSync("dynamicHistoryCity") || [];
    else {
      var c = n.AIRPORT_SEARCH_HISTORY_CACHE_KEY,
        p = e.default.getSync(c) || [];
      s = p, !Array.isArray(p) && p.dom && p.int && (s = [].concat(i(p.dom), i(p.int)))
    }
    s = s.filter((function(t) {
      return !t.location
    })), o || (s = s.filter((function(t) {
      return "0" != t.siteType
    })));
    var l = wx.createAnimation({
      duration: 200
    });
    l.translateY(-5).step().translateY(0).step(), r.default.getLocationAirport(this.airportList, this.data.jumpType).then((function(i) {
      console.log("定位城市：", i), i.location = !0, t.setData({
        locationAirport: i,
        historyAirports: s,
        locationAirportIconAnimation: l.export()
      })
    })).catch((function() {
      t.setData({
        historyAirports: s,
        locationAirport: {
          location: !0,
          displayName: "定位失败"
        }
      })
    })).finally((function() {
      console.log("ffff ff")
    }))
  },
  searchAirportList: function(e) {
    var r = this.airportList,
      a = this.data.showCity,
      o = (e || "").trim().toUpperCase(),
      n = new RegExp("[\\u4E00-\\u9FFF]", "g"),
      s = [],
      c = [];

    function p(t, i) {
      var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "startsWith",
        a = [];
      return t.map((function(t) {
        (t[e] && t[e].toUpperCase())[r](o) ? i.push(t): a.push(t)
      })), a
    }
    n.test(o) ? (c = p(r, s, "displayName", "includes"), c = p(c, s, "name", "includes")) : o.length ? 1 == o.length ? (c = p(r, s, "pinyin", "startsWith"), c = p(c, s, "cityEn", "startsWith")) : (c = r, 3 == o.length && (c = [], r.map((function(t) {
      t.code && t.code.toUpperCase() == o || t.cityCode && t.cityCode.toUpperCase() == o ? s.push(t) : c.push(t)
    }))), c = p(c, s, "shortCut", "startsWith"), c = p(c, s, "pinyin", "startsWith"), c = p(c, s, "shortCut", "includes"), c = p(c, s, "pinyin", "includes"), c = p(c, s, "cityEn", "startsWith")) : s = [];
    var l = new Map,
      h = [],
      d = [];
    if (s.forEach((function(i) {
        "0" == (i = t(t({}, i), {}, {
          leftText1: i.displayName,
          leftText2: i.name,
          rightText: i.code
        })).siteType ? (i.label = "城市", i.labelType = "city", i.leftText2 = i.countryName, i.cityCode && l.set(i.cityCode, i)) : ("1" == i.siteType ? (i.label = "机场", i.labelType = "airport") : "2" == i.siteType ? (i.label = "站点", i.labelType = "airport") : (i.label = "", i.labelType = ""), h.push(i))
      })), a) {
      for (var u = 0; u < h.length; u++) {
        var y = h[u];
        if (l.has(y.cityCode)) {
          var v = l.get(y.cityCode);
          v.subPort ? v.subPort.push(y) : v.subPort = [y], l.set(y.cityCode, v), h.splice(u, 1), u--
        }
      }
      d = [].concat(i(l.values()), h)
    } else d = h;
    this.setData({
      searchText: e,
      searchAirportList: d,
      hasSearchResult: d.length > 0
    })
  },
  onAirportClick: function(t) {
    var i = t.currentTarget.dataset.airport;
    if (i && i.code) {
      var e = getCurrentPages();
      e[e.length - 2].setData({
        isFromResearch: this.data.isFromResearch
      }), wx.setStorage({
        key: "SELECT_AIR_LINE",
        data: i
      });
      var r = this.getOpenerEventChannel();
      console.log("eventChannel", r), wx.navigateBack({
        delta: 1,
        success: function(t) {
          r && r.emit("selectAirport", i)
        }
      })
    }
  },
  onAirportClickV2: function(t) {
    var i = t.currentTarget.dataset.airport;
    if (console.log("airport2:", i), i && i.code && !(i && i.showCount && i.showCount >= 2)) {
      wx.setStorage({
        key: "SELECT_AIR_LINE",
        data: i
      });
      var e = this.getOpenerEventChannel();
      console.log("eventChannel", e), wx.navigateBack({
        delta: 1,
        success: function(t) {
          e && e.emit("selectAirport", i)
        }
      })
    }
  },
  setLetterId: function(t) {
    var i = t.detail.idx,
      e = void 0 === i ? 0 : i,
      r = this.data.showingTabId;
    "dom" == (void 0 === r ? "dom" : r) ? this.setData({
      domActiveId: e
    }): this.setData({
      intActiveId: e
    })
  },
  clearHistorys: function() {
    if (this.data.isFlightDynamic) e.default.setSync("dynamicHistoryCity", []);
    else {
      var t = n.AIRPORT_SEARCH_HISTORY_CACHE_KEY;
      e.default.setSync(t, [])
    }
    this.setData({
      historyAirports: []
    })
  }
});
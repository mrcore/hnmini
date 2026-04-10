Component({
  properties: {
    back: {
      type: Boolean,
      value: !1
    },
    odIndex: {
      type: Number,
      value: 0
    },
    titleText: {
      type: String,
      value: ""
    },
    hasSearch: {
      type: Boolean,
      value: !1
    },
    searchDown: {
      type: Boolean,
      value: !0
    },
    hasSearchInfo: {
      type: Boolean,
      value: !1
    },
    searchInfo: {
      type: Object,
      value: {
        searchReset: "",
        searchOrgAirport: "--",
        searchDstAirport: "--"
      }
    },
    dynamicText: {
      type: String,
      value: ""
    },
    dynamicDateText: {
      type: String,
      value: ""
    },
    hasBack: {
      type: Boolean,
      value: !1
    },
    hasBackHome: {
      type: Boolean,
      value: !1
    },
    hasSetting: {
      type: Boolean,
      value: !0
    },
    hasMessage: {
      type: Boolean,
      value: !0
    },
    hasConcern: {
      type: Boolean,
      value: !1
    },
    concernStatus: {
      type: String,
      value: ""
    },
    hasCustomer: {
      type: Boolean,
      value: !1
    },
    hasHistoryTrips: {
      type: Boolean,
      value: !1
    },
    hasHelp: {
      type: Boolean,
      value: !1
    },
    helpUrl: {
      type: String,
      value: ""
    },
    hasDel: {
      type: Boolean,
      value: !1
    },
    delStatus: {
      type: String,
      value: "del"
    },
    navOpiceFlag: {
      type: String,
      value: "true"
    },
    navFlag: {
      type: String,
      value: "1"
    },
    background: {
      type: String,
      value: "#ffffff",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    placeholderBg: {
      type: String,
      value: "transparent",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    color: {
      type: String,
      value: "#000000",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    fontSize: {
      type: String,
      value: "16px",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    title: {
      type: String,
      value: "none",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    fixed: {
      type: Boolean,
      value: !0,
      observer: function(e, t, a) {
        if (!1 !== e && !0 !== e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    backStyle: {
      type: String,
      value: "normal",
      observer: function(e, t, a) {
        if (!e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    backEvent: {
      type: Boolean,
      value: !1,
      observer: function(e, t, a) {
        if (!1 !== e && !0 !== e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    },
    backHomeEvent: {
      type: Boolean,
      value: !1,
      observer: function(e, t, a) {
        if (!1 !== e && !0 !== e) {
          var n = {};
          n[a[0]] = t, this.setData(n)
        }
      }
    }
  },
  data: {
    largeHeight: 64,
    height: 44,
    paddingTop: 20,
    showHomeButton: !1,
    show: !0,
    toShowSearchBoard: !1,
    toExchangeOrgDst: !1,
    navigationBarTextStyle: "black"
  },
  attached: function(e) {
    var t = getCurrentPages(),
      a = !1;
    t.length < 2 && t[0].route != __wxConfig.pages[0] && (a = !0);
    var n = wx.getSystemInfoSync(),
      o = 20,
      i = 44;
    /ios/i.test(n.system) ? (o = n.statusBarHeight, i = 44) : (o = n.statusBarHeight, i = 48);
    var r = __wxConfig.global.window.navigationBarTextStyle;
    this.setData({
      height: i,
      paddingTop: o,
      showHomeButton: a,
      navigationBarTextStyle: r
    })
  },
  methods: {
    navigateBack: function() {
      this.properties.backEvent ? this.triggerEvent("back") : this.runBack()
    },
    runBack: function() {
      var e = getCurrentPages();
      e.length < 2 && e[0].route != __wxConfig.pages[0] ? wx.reLaunch({
        url: "/" + __wxConfig.pages[0]
      }) : wx.navigateBack({
        delta: 1
      })
    },
    navigateBackHome: function() {
      this.properties.backHomeEvent ? this.triggerEvent("backHome") : this.runBackHome()
    },
    runBackHome: function() {
      getCurrentPages()[0].route === __wxConfig.pages[0] ? wx.navigateBack({
        delta: 10
      }) : wx.reLaunch({
        url: "/" + __wxConfig.pages[0]
      })
    },
    toggleShow: function() {
      this.data.show || this.setData({
        show: !0
      })
    },
    toggleHide: function() {
      this.data.show && this.setData({
        show: !1
      })
    },
    navigateSetting: function() {
      wx.navigateTo({
        url: "/subpackages/settings/pages/index"
      })
    },
    navigateMessage: function() {
      wx.navigateTo({
        url: "/pages/common/pageH5/pageH5?shortLink=message"
      })
    },
    navigateCustomer: function() {
      wx.navigateTo({
        url: "/pages/user/service/index"
      })
    },
    navigateHistoryTrips: function() {
      wx.navigateTo({
        url: "/pages/fly/history/index"
      })
    },
    navigateHelp: function() {
      var e = this.properties.helpUrl;
      wx.navigateTo({
        url: "/pages/common/pageH5/pageH5?link=" + e
      })
    },
    handleFlightConcern: function() {
      this.triggerEvent("handleFlightConcern")
    },
    changeDelStatus: function() {
      var e = "del";
      "del" == this.data.delStatus && (e = "cancelDel"), this.triggerEvent("changeDelStatus", e)
    },
    clickSearch: function() {
      var e = !this.data.toShowSearchBoard;
      this.setData({
        toShowSearchBoard: e
      }), this.triggerEvent("toShowSearchBoard", e)
    },
    clickExChange: function() {
      var e = this,
        t = !this.data.toExchangeOrgDst;
      this.setData({
        toExchangeOrgDst: t
      }, (function() {
        e.animate(".navBar_exchange-img", [{
          scale: [1, 1],
          rotate: 0,
          ease: "linear"
        }, {
          rotate: 90,
          ease: "linear"
        }, {
          rotate: 180,
          ease: "linear"
        }, {
          rotate: 270,
          ease: "linear"
        }, {
          rotate: 360,
          ease: "linear"
        }], 200, function() {}.bind(e))
      })), this.triggerEvent("toExchangeOrgDst", t)
    }
  }
});
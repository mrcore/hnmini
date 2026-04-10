var t, e = require("../../../libs/qqmap-wx-jssdk1.2/qqmap-wx-jssdk.min.js"),
  a = getApp();
Page({
  data: {
    localAirport: null,
    searchVal: "",
    visible: !1,
    isInter: !1,
    letters: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
    hot: [],
    airportList: [],
    hotShow: [],
    airportListShow: []
  },
  changeVal: function(t) {
    var e = t.detail.value;
    this.setData({
      searchVal: e,
      visible: !!e
    }), this.datafilter()
  },
  clear: function() {
    this.setData({
      searchVal: "",
      visible: !1
    }), this.datafilter()
  },
  chooseInter: function(t) {
    var e = t.currentTarget.dataset.inter,
      a = this.data;
    a.hot, a.airportList;
    this.setData({
      isInter: e
    }), this.datafilter()
  },
  chooseLetter: function(t) {
    var e = t.currentTarget.dataset.letter;
    this.setData({
      letter: e,
      toview: e
    })
  },
  selectAriport: function(t) {
    for (var e = t.currentTarget.dataset.code, i = this.data, r = i.airportList, o = i.fromwhere, n = {}, s = 0; s < r.length; s++)
      if (e == r[s].code) {
        n = r[s];
        break
      } a.globalData[o] = n, setTimeout((function() {
      wx.navigateBack()
    }), 300)
  },
  datafilter: function() {
    var t = this.data,
      e = t.searchVal,
      a = t.isInter,
      i = t.hot,
      r = t.airportList;
    t.letters;
    e = e.toUpperCase(), this.setData({
      hotShow: i.filter((function(t) {
        return t.inter == a
      })),
      airportListShow: r.filter((function(t) {
        return (a == t.inter || e) && (t.displayName.toUpperCase().indexOf(e) > -1 || t.nameEn.toUpperCase().indexOf(e) > -1 || t.pinyin.toUpperCase().indexOf(e) > -1 || t.code.toUpperCase().indexOf(e) > -1 || t.city.toUpperCase().indexOf(e) > -1)
      }))
    })
  },
  getLocation: function() {
    var e = this;
    wx.getLocation({
      type: "wgs84",
      success: function(a) {
        var i = a.latitude,
          r = a.longitude;
        t.reverseGeocoder({
          location: {
            latitude: i,
            longitude: r
          },
          success: function(t) {
            t && t.result && t.result.address_component && e.getAirportInfoByCity(t.result.address_component.city)
          }
        })
      }
    })
  },
  getAirportInfoByCity: function(t) {
    if (t) {
      t = t.replace("市", "");
      for (var e = this.data.airportList, a = 0; a < e.length; a++)
        if (e[a] && e[a].city && e[a].city.indexOf(t) > -1) {
          this.setData({
            localAirport: e[a]
          });
          break
        } var i = wx.createAnimation({
        duration: 500,
        timingFunction: "ease",
        delay: 0
      });
      i.height(65).opacity(1).step(), this.setData({
        animation: i
      })
    }
  },
  onLoad: function(a) {
    var i = this,
      r = a.fromwhere;
    t = new e({
      key: "PWOBZ-CDRCR-LAQWW-WAYC3-E7HQK-JLFCM"
    });
    try {
      var o = wx.getStorageSync("hot"),
        n = wx.getStorageSync("airportList");
      o && this.setData({
        hot: JSON.parse(o)
      }), n && this.setData({
        airportList: JSON.parse(n)
      }), this.setData({
        fromwhere: r
      }), i.datafilter(), i.getLocation()
    } catch (t) {}
    var s = wx.getStorageSync("airportList-cache-time");
    s && (new Date).getTime() - s < 36e5 || wx.hnaRequest({
      url: "/webservice/v1/common/airport/list",
      success: function(t) {
        if (t && t.data) {
          var e = t.data.hot || [],
            a = t.data.airportList || [];
          i.setData({
            searchVal: "",
            hot: e,
            airportList: a,
            fromwhere: r,
            hotShow: e.filter((function(t) {
              return t.inter == i.data.isInter
            })),
            airportListShow: a
          }), i.datafilter(), i.getLocation();
          try {
            wx.setStorageSync("airportList-cache-time", (new Date).getTime()), e && wx.setStorageSync("hot", JSON.stringify(e)), e && wx.setStorageSync("airportList", JSON.stringify(a))
          } catch (t) {}
        }
      },
      fail: function(t) {}
    })
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});
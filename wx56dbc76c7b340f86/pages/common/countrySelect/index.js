(t = require("../../../base/requests/flightReqs")) && t.__esModule;
var t, e = require("../../../base/requests/commonReqs");
var o = getApp();
Page({
  data: {
    indexBarHeight: 1e3,
    hots: [],
    groups: []
  },
  onLoad: function(t) {
    console.log(o);
    var e = 750 / o.globalData.systemInfo.windowWidth * o.globalData.systemInfo.windowHeight;
    this.setData({
      indexBarHeight: e
    }), this.initCountryData()
  },
  initCountryData: function() {
    var t = this;
    (0, e.getCountryList)().then((function(e) {
      var o = [],
        n = {},
        r = [];
      for (var a in e && e.forEach((function(t) {
          if (t.shortCut) {
            var e = t.shortCut.charAt(0).toUpperCase();
            n[e] || (n[e] = []);
            var o = {
              name: t.name,
              detail: t.nameEn,
              code: t.code,
              pinyin: t.pinyin,
              shortCut: t.shortCut,
              order: t.order
            };
            n[e].push(o), "1" == t.hot && r.push(o)
          }
        })), n) o.push({
        indexCode: a,
        items: n[a]
      });
      r.sort((function(t, e) {
        return t.order - e.order
      })), t.setData({
        groups: o,
        hots: r
      })
    })).catch((function(t) {
      console.error(t), wx.showToast({
        title: "数据加载失败",
        icon: "none"
      })
    }))
  },
  countryClick: function(t) {
    var e = this.getOpenerEventChannel();
    if (e && e.emit) {
      var o = t.detail.item;
      e.emit("onCountrySelect", o), wx.navigateBack({
        delta: 1
      })
    }
  }
});
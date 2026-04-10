var e, t = (e = require("../../../base/requests/airBookReqs")) && e.__esModule ? e : {
  default: e
};
var a = getApp();
Page({
  data: {
    indexBarHeight: 1e3,
    groups: []
  },
  onLoad: function(e) {
    console.log(a);
    var t = 750 / a.globalData.systemInfo.windowWidth * a.globalData.systemInfo.windowHeight;
    this.setData({
      indexBarHeight: t
    }), this.initProvinceData()
  },
  initProvinceData: function() {
    var e = this,
      a = {};
    a.data = {
      keyword: ""
    }, t.default.queryAreas(a).then((function(t) {
      var a = t,
        n = [],
        o = {};
      for (var i in a && a.forEach((function(e) {
          if (e.shortCut) {
            var t = e.shortCut.charAt(0).toUpperCase();
            o[t] || (o[t] = []);
            var a = {
              name: e.nameCH,
              detail: e.nameEN,
              nameEn: e.nameEN,
              code: e.valCode,
              pinyin: e.pinyin,
              shortCut: e.shortCut,
              order: e.orderNo
            };
            o[t].push(a)
          }
        })), o) n.push({
        indexCode: i,
        items: o[i]
      });
      n.sort((function(e, t) {
        return e.indexCode.localeCompare(t.indexCode)
      })), e.setData({
        groups: n
      })
    })).catch((function(e) {
      console.error(e), wx.showToast({
        title: "数据加载失败",
        icon: "none"
      })
    }))
  },
  provinceClick: function(e) {
    var t = this.getOpenerEventChannel();
    if (t && t.emit) {
      var a = e.detail.item;
      t.emit("onProvinceSelect", a), wx.navigateBack({
        delta: 1
      })
    }
  }
});
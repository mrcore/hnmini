Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.findMySubList = function(e) {
  return i.apply(this, arguments)
}, exports.getACTypeList = function() {
  return new Promise((function(e) {
    wx.hnaRequest({
      service: "dynamicHost",
      url: "/plane/plane.json",
      data: {
        configs: [{
          name: "plane",
          hash: ""
        }]
      },
      method: "GET",
      success: function(n) {
        n.success && e(n)
      },
      fail: function(n) {
        e(n)
      }
    })
  }))
}, exports.getDynamicTime = function() {
  return new Promise((function(e) {
    wx.hnaRequest({
      url: s.default.DynamicTime,
      method: "POST",
      success: function(n) {
        e(n)
      },
      fail: function() {
        e(null)
      }
    })
  }))
}, exports.getFlightList = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      url: s.default.DynamicList,
      data: e,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function() {
        n(null)
      }
    })
  }))
};
var e, n = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../@babel/runtime/helpers/asyncToGenerator"),
  s = (e = require("./URLS")) && e.__esModule ? e : {
    default: e
  };

function i() {
  return (i = t(n().mark((function e(t) {
    return n().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e, n) {
            wx.setStorageSync("subCount", 0), t && 0 !== t.length || (console.log("openid is null"), n([]));
            var s = {
              idNo: t,
              channelType: "weapp"
            };
            wx.showLoading({
              title: "加载中...",
              mask: !0
            }), wx.hnaRequest({
              url: "/webservice/v1/common/wechat/findMysubscribe",
              timeout: 8e3,
              data: s,
              method: "POST",
              success: function(n) {
                if (wx.hideLoading(), n.success && n.data.results) {
                  var t = n.data.results.filter((function(e) {
                    return e.flightInfo && e.flightInfo.length > 0
                  }));
                  console.log("list:", t), wx.setStorageSync("subCount", t.length), wx.setStorageSync("subList", t), e(t)
                } else e([]), wx.setStorageSync("subCount", 0)
              },
              fail: function(e) {
                wx.hideLoading(), console.log(e), n([])
              },
              complete: function(e) {
                wx.hideLoading()
              }
            })
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), e)
  })))).apply(this, arguments)
}
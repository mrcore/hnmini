Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.drawBills = function(t) {
  return new Promise((function(n, u) {
    wx.hnaRequest({
      service: "tripHost",
      url: e.default.DrawBills,
      data: t,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
}, exports.findBills = function(t) {
  return new Promise((function(n, u) {
    wx.hnaRequest({
      service: "tripHost",
      url: e.default.QueryBills,
      data: t,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
}, exports.findEmd = function(t) {
  return new Promise((function(n, u) {
    wx.hnaRequest({
      service: "tripHost",
      url: e.default.QueryEmd,
      data: t,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
}, exports.getPostOrderStatus = function(t) {
  return new Promise((function(n, u) {
    wx.hnaRequest({
      service: "tripHost",
      url: e.default.GetPostOrderStatus,
      data: t,
      method: "POST",
      success: function(e) {
        n(e)
      },
      fail: function(e) {
        n(e)
      }
    })
  }))
};
var e = t(require("./URLS"));
t(require("../../utils/aireyeConnection"));

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
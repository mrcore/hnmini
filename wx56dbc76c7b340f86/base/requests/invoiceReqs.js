Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.apply = function(n) {
  return new Promise((function(t) {
    wx.hnaRequest({
      url: e.default.Apply,
      service: "invoiceHost",
      data: n,
      method: "POST",
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.findUpgrades = function(n) {
  return new Promise((function(t, i) {
    wx.hnaRequest({
      service: "invoiceHost",
      url: e.default.Upgrades,
      data: n,
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      dataType: "json",
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.invoiceList = function(n) {
  return new Promise((function(t) {
    wx.hnaRequest({
      service: "invoiceHost",
      url: e.default.Records,
      data: n,
      method: "POST",
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        t(e)
      }
    })
  }))
}, exports.quickLoginCheckPassword = function(n) {
  return new Promise((function(t) {
    wx.hnaRequest({
      url: e.default.QuickLoginCheckPassword,
      data: n,
      method: "POST",
      success: function(e) {
        t(e)
      }
    })
  }))
};
var e = n(require("./URLS"));
n(require("../../utils/AESUtil")), n(require("../../utils/config"));

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
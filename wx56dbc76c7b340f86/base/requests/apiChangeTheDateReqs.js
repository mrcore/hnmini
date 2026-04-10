Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t = (e = require("../../utils/aireyeConnection")) && e.__esModule ? e : {
  default: e
};
var n = {
    airLowFareSearch: function(e, n) {
      return new Promise((function(o, i) {
        e || (e = {}), n && (e.seller = n), e.path = "/change/airLowFareSearch", e.method = "POST", e.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), t.default.request(e).then((function(e) {
          e && "1000" == e.code ? o(e) : i(e), wx.hideLoading()
        })).catch((function(e) {
          i({
            message: "改期预订失败,请重试",
            code: "0400"
          }), wx.hideLoading()
        }))
      }))
    },
    changeBook: function(e) {
      return new Promise((function(n, o) {
        e || (e = {}), e.path = "/change/changeBook", e.method = "POST", e.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), t.default.request(e).then((function(e) {
          e && "1000" == e.code ? n(e) : o(e), wx.hideLoading()
        })).catch((function(e) {
          o(e), wx.hideLoading()
        }))
      }))
    },
    changePrice: function(e) {
      return new Promise((function(n, o) {
        e || (e = {}), e.path = "/change/changePrice", e.method = "POST", e.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), t.default.request(e).then((function(e) {
          e && "1000" == e.code ? n(e) : o(e), wx.hideLoading()
        })).catch((function(e) {
          o(e), wx.hideLoading()
        }))
      }))
    },
    oiChange: function(e) {
      return new Promise((function(n, o) {
        e || (e = {}), e.path = "/change/oiChange", e.method = "POST", e.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), t.default.request(e).then((function(e) {
          e && "1000" == e.code ? n(e) : o(e), wx.hideLoading()
        })).catch((function(e) {
          o(e), wx.hideLoading()
        }))
      }))
    }
  },
  o = n;
exports.default = o;
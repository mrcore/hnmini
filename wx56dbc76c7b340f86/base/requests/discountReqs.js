Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = t(require("../../utils/aireyeConnection"));
t(require("../../base/models/shoppingModel")), t(require("../../utils/CacheUtil"));

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
require("../../utils/constant");
var i = {
    lowFareTicketSearch: function(t) {
      return new Promise((function(i, o) {
        t || (t = {}), t.path = "/faretrend/lowFareTicket", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          title: "加载中...",
          mask: !0
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? i(e) : o(e)
        })).catch((function(e) {
          o(e)
        })).finally((function() {
          wx.hideLoading()
        }))
      }))
    }
  },
  o = i;
exports.default = o;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.creatOrder = function(t) {
  return n(e.default.petCreate, t)
}, exports.orderDetail = function(t) {
  return n(e.default.petOrderDetail, t)
}, exports.orderList = function(t) {
  return n(e.default.petOrder, t)
}, exports.queryPassengerFlight = function(t) {
  return n(e.default.petQueryPassengerFlight, t)
};
var e = a(require("./URLS")),
  t = require("../../utils/config.js"),
  r = a(require("../../utils/AESUtil"));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = require("../../utils/crypto-js"),
  i = require("../../utils/constant");

function n(e, a) {
  return new Promise((function(n, s) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var u = t.profile.spSource,
      c = t.profile.spSalt,
      l = (new Date).getTime() + "",
      p = "POST",
      d = 3e4,
      f = {
        applicantSource: u,
        salt: c,
        requestData: JSON.stringify(a)
      };
    f.sign = function(e, a) {
      var n = t.profile.spSource,
        s = t.profile.spCipherK,
        u = t.profile.spSalt,
        c = r.default.aesDecrypt(s, i.MD_K),
        l = "applicantSource=".concat(n, "&requestData=").concat(e, "&timestamp=").concat(a, "&secretKey=").concat(c, "&salt=").concat(u);
      return o.MD5(l).toString().toUpperCase()
    }(f.requestData, l);
    var g = JSON.stringify(f);
    wx.request({
      url: "".concat(t.profile.spDomain).concat(e),
      method: p,
      header: {
        timestamp: l
      },
      data: g,
      timeout: d,
      success: function(e) {
        if (wx.hideLoading(), e.data) {
          var t = e.data,
            r = t.message,
            a = t.statusCode,
            o = t.code;
          "200" === a || "200" === o ? n(e.data) : (wx.showToast({
            icon: "none",
            title: r,
            duration: 3e3,
            mask: !0
          }), s())
        } else wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), s()
      },
      fail: function(e) {
        wx.hideLoading(), wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), n(e)
      }
    })
  }))
}
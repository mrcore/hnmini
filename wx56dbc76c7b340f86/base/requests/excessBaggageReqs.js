Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.applyRefund = function(t) {
  return o(e.default.excessRefund, t)
}, exports.cancelOrder = function(t) {
  return o(e.default.excessCancel, t)
}, exports.queryOrderByNo = function(t) {
  return o(e.default.excessCreate, t)
}, exports.queryOrderDetail = function(t) {
  return o(e.default.excessDetail, t)
}, exports.queryOrderList = function(t) {
  return o(e.default.excessList, t)
}, exports.queryOtherOrderDetail = function(t) {
  return o(e.default.excessOtherDetail, t)
}, exports.queryOtherOrderList = function(t) {
  return o(e.default.excessOtherOrder, t)
}, exports.updateOrder = function(t) {
  return o(e.default.excessUpdate, t)
};
var e = a(require("./URLS")),
  t = require("../../utils/config.js"),
  r = a(require("../../utils/AESUtil"));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = require("../../utils/crypto-js"),
  n = require("../../utils/constant");

function o(e, a) {
  return new Promise((function(o, i) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var u = t.profile.spSource,
      c = t.profile.spSalt,
      l = (new Date).getTime() + "",
      d = "POST",
      f = 12e4,
      p = {
        applicantSource: u,
        salt: c,
        requestData: JSON.stringify(a)
      };
    p.sign = function(e, a) {
      var o = t.profile.spSource,
        i = t.profile.spCipherK,
        u = t.profile.spSalt,
        c = r.default.aesDecrypt(i, n.MD_K),
        l = "applicantSource=".concat(o, "&requestData=").concat(e, "&timestamp=").concat(a, "&secretKey=").concat(c, "&salt=").concat(u);
      return s.MD5(l).toString().toUpperCase()
    }(p.requestData, l);
    var x = JSON.stringify(p);
    wx.request({
      url: "".concat(t.profile.spDomain).concat(e),
      method: d,
      header: {
        timestamp: l
      },
      data: x,
      timeout: f,
      success: function(e) {
        if (wx.hideLoading(), e.data) {
          var t = e.data,
            r = t.message,
            a = t.statusCode,
            s = t.code;
          "200" === a || "200" === s ? o(e.data) : (wx.showToast({
            icon: "none",
            title: r,
            duration: 3e3,
            mask: !0
          }), i())
        } else wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), i()
      },
      fail: function(e) {
        wx.hideLoading(), wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), o(e)
      }
    })
  }))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.scanPass = void 0;
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../@babel/runtime/helpers/asyncToGenerator"),
  a = o(require("./URLS")),
  r = require("../../utils/config.js"),
  n = o(require("../../utils/AESUtil"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = require("../../utils/crypto-js"),
  i = require("../../utils/constant");

function c(e, t) {
  return new Promise((function(a, o) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var c = r.profile.spSource,
      u = r.profile.spSalt,
      l = (new Date).getTime() + "",
      p = "POST",
      d = 3e4,
      f = {
        applicantSource: c,
        salt: u,
        requestData: JSON.stringify(t)
      };
    f.sign = function(e, t) {
      var a = r.profile.spSource,
        o = r.profile.spCipherK,
        c = r.profile.spSalt,
        u = n.default.aesDecrypt(o, i.MD_K),
        l = "applicantSource=".concat(a, "&requestData=").concat(e, "&timestamp=").concat(t, "&secretKey=").concat(u, "&salt=").concat(c);
      return s.MD5(l).toString().toUpperCase()
    }(f.requestData, l);
    var m = JSON.stringify(f);
    wx.request({
      url: "".concat(r.profile.spDomain).concat(e),
      method: p,
      header: {
        timestamp: l
      },
      data: m,
      timeout: d,
      success: function(e) {
        if (wx.hideLoading(), e.data) {
          var t = e.data,
            r = t.message,
            n = t.statusCode,
            s = t.code;
          "200" === n || "200" === s ? a(e.data) : (wx.showToast({
            icon: "none",
            title: r,
            duration: 3e3,
            mask: !0
          }), o())
        } else wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), o()
      },
      fail: function(e) {
        wx.hideLoading(), wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), a(e)
      }
    })
  }))
}
exports.scanPass = function() {
  return new Promise((function(r, n) {
    var o;
    wx.scanCode({
      scanType: ["barCode", "qrCode", "datamatrix", "pdf417"],
      success: (o = t(e().mark((function t(o) {
        var s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, c(a.default.boardingCardScanCode, {
                code: o.result
              });
            case 2:
              "200" === (s = e.sent).statusCode ? r(s.data) : wx.showToast({
                icon: "none",
                title: s.message || ""
              }) && n(null);
            case 4:
            case "end":
              return e.stop()
          }
        }), t)
      }))), function(e) {
        return o.apply(this, arguments)
      }),
      fail: function(e) {
        console.log(e)
      }
    })
  }))
};
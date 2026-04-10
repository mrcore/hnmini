Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.orderCancel = function(e) {
  return u(t.default.grantOrderCancel, e)
}, exports.orderCreate = function(e) {
  return u(t.default.grantCreate, e)
}, exports.queryFlight = function(e) {
  return u(t.default.grantQueryFlight, e)
}, exports.queryOrderDetail = function(e) {
  return u(t.default.grantOrderDetail, e)
}, exports.queryOrderList = function(e) {
  return u(t.default.grantQueryOrder, e)
}, exports.uploadFile = function(n) {
  return new Promise((function(o, u) {
    var c = r.profile.spDomain,
      l = r.profile.spSource,
      p = r.profile.spSalt,
      d = n.userId,
      f = n.filePath,
      g = n.type,
      m = {
        applicantSource: l,
        salt: p,
        userId: d
      };
    m.sign = function(e) {
      var t = a.default.aesDecrypt(r.profile.spCipherK, s.MD_K),
        n = "applicantSource=" + e.applicantSource + "&userId=" + e.userId + "&secretKey=" + t + "&salt=" + e.salt;
      return i.MD5(n).toString().toUpperCase()
    }(m);
    var S = c + t.default.specialPassengerFile;
    wx.uploadFile({
      url: S,
      filePath: f,
      name: "image",
      formData: e(e({}, m), {}, {
        type: g
      }),
      header: {
        "Content-Type": "multipart/form-data",
        accept: "application/json;charset=utf-8"
      },
      success: function(e) {
        o("string" == typeof e.data ? JSON.parse(e.data) : e.data)
      },
      fail: function(e) {
        console.error(e), u()
      }
    })
  }))
};
var e = require("../../@babel/runtime/helpers/objectSpread2"),
  t = o(require("./URLS")),
  r = require("../../utils/config.js"),
  a = o(require("../../utils/AESUtil")),
  n = o(require("vant-weapp/toast/toast"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = require("../../utils/crypto-js"),
  s = require("../../utils/constant");

function u(e, t) {
  return new Promise((function(o, u) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var c = r.profile.spSource,
      l = r.profile.spSalt,
      p = (new Date).getTime() + "",
      d = "POST",
      f = 3e4,
      g = {
        applicantSource: c,
        salt: l,
        requestData: JSON.stringify(t)
      };
    g.sign = function(e, t) {
      var n = r.profile.spSource,
        o = r.profile.spCipherK,
        u = r.profile.spSalt,
        c = a.default.aesDecrypt(o, s.MD_K),
        l = "applicantSource=".concat(n, "&requestData=").concat(e, "&timestamp=").concat(t, "&secretKey=").concat(c, "&salt=").concat(u);
      return i.MD5(l).toString().toUpperCase()
    }(g.requestData, p);
    var m = JSON.stringify(g);
    wx.request({
      url: "".concat(r.profile.spDomain).concat(e),
      method: d,
      header: {
        timestamp: p
      },
      data: m,
      timeout: f,
      success: function(e) {
        if (wx.hideLoading(), e.data) {
          var t = e.data,
            r = t.message,
            a = t.statusCode,
            i = t.code;
          "200" === a || "200" === i ? o(e.data) : (wx.createSelectorQuery().select("#van-toast").boundingClientRect((function(e) {
            e ? (0, n.default)({
              duration: 3e3,
              forbidClick: !0,
              message: r
            }) : wx.showToast({
              icon: "none",
              title: r,
              duration: 3e3,
              mask: !0
            })
          })).exec(), u())
        } else wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), u()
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
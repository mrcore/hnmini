Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.orderCreate = function(e) {
  return s(t.default.lugCreate, e)
}, exports.orderDetail = function(e) {
  return s(t.default.lugDetail, e)
}, exports.orderUpdate = function(e) {
  return s(t.default.lugBank, e)
}, exports.queryList = function(e) {
  return s(t.default.lugQueryList, e)
}, exports.queryPassengerFlight = function(e) {
  return s(t.default.lugQueryPassengerFlight, e)
}, exports.uploadFile = function(o) {
  return new Promise((function(s, u) {
    var l = r.profile.spDomain,
      c = r.profile.spSource,
      p = r.profile.spSalt,
      f = o.userId,
      d = o.filePath,
      g = o.type,
      m = {
        applicantSource: c,
        salt: p,
        userId: f
      };
    m.sign = function(e) {
      var t = a.default.aesDecrypt(r.profile.spCipherK, n.MD_K),
        o = "applicantSource=" + e.applicantSource + "&userId=" + e.userId + "&secretKey=" + t + "&salt=" + e.salt;
      return i.MD5(o).toString().toUpperCase()
    }(m);
    var S = l + t.default.specialPassengerFile;
    wx.uploadFile({
      url: S,
      filePath: d,
      name: "image",
      formData: e(e({}, m), {}, {
        type: g
      }),
      header: {
        "Content-Type": "multipart/form-data",
        accept: "application/json;charset=utf-8"
      },
      success: function(e) {
        s("string" == typeof e.data ? JSON.parse(e.data) : e.data)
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
  a = o(require("../../utils/AESUtil"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = require("../../utils/crypto-js"),
  n = require("../../utils/constant");

function s(e, t) {
  return new Promise((function(o, s) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var u = r.profile.spSource,
      l = r.profile.spSalt,
      c = (new Date).getTime() + "",
      p = "POST",
      f = 3e4,
      d = {
        applicantSource: u,
        salt: l,
        requestData: JSON.stringify(t)
      };
    d.sign = function(e, t) {
      var o = r.profile.spSource,
        s = r.profile.spCipherK,
        u = r.profile.spSalt,
        l = a.default.aesDecrypt(s, n.MD_K),
        c = "applicantSource=".concat(o, "&requestData=").concat(e, "&timestamp=").concat(t, "&secretKey=").concat(l, "&salt=").concat(u);
      return i.MD5(c).toString().toUpperCase()
    }(d.requestData, c);
    var g = JSON.stringify(d);
    wx.request({
      url: "".concat(r.profile.spDomain).concat(e),
      method: p,
      header: {
        timestamp: c
      },
      data: g,
      timeout: f,
      success: function(e) {
        if (wx.hideLoading(), e.data) {
          var t = e.data,
            r = t.message,
            a = t.statusCode,
            i = t.code;
          "200" === a || "200" === i ? o(e.data) : (wx.showToast({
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
        }), o(e)
      }
    })
  }))
}
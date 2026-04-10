Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.cancelOrder = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.CancelOrder, a, e)
}, exports.createOrder = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.CreateOrder, a, e)
}, exports.createSpsOrder = function(e) {
  var a = {};
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var o = {};
  e.applicantUserId = i.default.getLoginUserId(), o.applicantSource = r.profile.spSource, o.salt = r.profile.spSalt, o.requestData = JSON.stringify(e), o.sign = p(o);
  var s = JSON.stringify(o);
  return u(r.profile.spDomain + t.default.CreateOrder, s, a)
}, exports.getApplyList = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.GetSubmittedServices, a, e)
}, exports.getDynamicFlightInfo = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.DynamicFlight, a, e)
}, exports.getPassengerTicketInfoByIdnoOrTkno = function(e) {
  var i = {};
  i.method = i.method || "POST", i.timeout = i.timeout || 3e4;
  var a = {};
  a.applicantSource = r.profile.spSource, a.salt = r.profile.spSalt, a.requestData = JSON.stringify(e), a.sign = p(a);
  var o = JSON.stringify(a);
  return u(r.profile.spDomain + t.default.GetPassengerTicketInfoByIdnoOrTkno, o, i)
}, exports.spsOrderDetail = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.SpsOrderDetail, a, e)
}, exports.updateOrder = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.UpdateOrder, a, e)
}, exports.uploadFile = function(i) {
  return new Promise((function(o, p) {
    var u = r.profile.spDomain,
      l = r.profile.spSource,
      f = r.profile.spSalt,
      c = i.userId,
      d = i.filePath,
      S = {
        applicantSource: l,
        salt: f,
        userId: c
      };
    S.sign = function(e) {
      var t = a.default.aesDecrypt(r.profile.spCipherK, n.MD_K),
        i = "applicantSource=" + e.applicantSource + "&userId=" + e.userId + "&secretKey=" + t + "&salt=" + e.salt;
      return s.MD5(i).toString().toUpperCase()
    }(S);
    var m = u + t.default.specialPassengerFile;
    wx.uploadFile({
      url: m,
      filePath: d,
      name: "image",
      formData: e(e({}, S), {}, {
        type: "PASSENGER_HEALTH"
      }),
      header: {
        "Content-Type": "multipart/form-data",
        accept: "application/json;charset=utf-8"
      },
      success: function(e) {
        o("string" == typeof e.data ? JSON.parse(e.data) : e.data)
      },
      fail: function(e) {
        console.error(e), p()
      }
    })
  }))
}, exports.workFlowList = function(e) {
  e.method = e.method || "POST", e.timeout = e.timeout || 3e4;
  var i = {};
  i.applicantSource = r.profile.spSource, i.salt = r.profile.spSalt, i.requestData = JSON.stringify(e.data), i.sign = p(i);
  var a = JSON.stringify(i);
  return u(r.profile.spDomain + t.default.WorkFlowList, a, e)
};
var e = require("../../@babel/runtime/helpers/objectSpread2"),
  t = o(require("./URLS")),
  r = require("../../utils/config.js"),
  i = o(require("../../utils/loginUtils")),
  a = o(require("../../utils/AESUtil"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = require("../../utils/crypto-js"),
  n = require("../../utils/constant");

function p(e) {
  var t = a.default.aesDecrypt(r.profile.spCipherK, n.MD_K),
    i = "applicantSource=" + e.applicantSource + "&requestData=" + e.requestData + "&secretKey=" + t + "&salt=" + e.salt;
  return s.MD5(i).toString().toUpperCase()
}

function u(e, t, r) {
  return new Promise((function(i) {
    wx.request({
      url: e,
      method: r.method,
      data: t,
      timeout: r.timeout,
      success: function(e) {
        i(e)
      },
      fail: function(e) {
        i(e)
      }
    })
  }))
}
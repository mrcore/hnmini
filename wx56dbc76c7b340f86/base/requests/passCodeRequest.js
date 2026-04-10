Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.cancelPassCode = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.cancelPassCode, o, a, {
    timestamp: r
  })
}, exports.getDetailPassCode = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.passCodeDetail, o, a, {
    timestamp: r
  })
}, exports.getEpInfo = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.getEpInfo, o, a, {
    timestamp: r
  })
}, exports.getPassCodeList = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.passCodeList, o, a, {
    timestamp: r
  })
}, exports.passCodeCreate = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.passCodeCreate, o, a, {
    timestamp: r
  })
}, exports.passCodeImage = function(r) {
  var s = Date.now();
  r.method = r.method || "POST", r.timeout = r.timeout || 3e4;
  var p = {};
  p.applicantSource = e.profile.spSource, p.salt = e.profile.spSalt, p.timestamp = s, p.userId = r.data.userId, p.sign = function(t) {
    var r = a.default.aesDecrypt(e.profile.spCipherK, o.MD_K),
      s = "applicantSource=" + t.applicantSource + "&userId=" + t.userId + "&timestamp=" + t.timestamp + "&secretKey=" + r + "&salt=" + t.salt;
    return console.log("signForImage:", s), i.MD5(s).toString().toUpperCase()
  }(p);
  var n = e.profile.spDomain + t.default.passCodeImage;
  return new Promise((function(t) {
    wx.uploadFile({
      url: n,
      filePath: r.data.filePath,
      name: "image",
      header: {
        timestamp: s,
        "Content-Type": "multipart/form-data"
      },
      formData: {
        applicantSource: e.profile.spSource,
        salt: e.profile.spSalt,
        userId: r.data.userId,
        sign: p.sign,
        type: r.data.type
      },
      timeout: r.timeout,
      success: function(e) {
        t(e)
      },
      fail: function(e) {
        t(e)
      },
      complete: function(e) {
        t(e)
      }
    })
  }))
}, exports.policyQuery = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.passCodePolicyQuery, o, a, {
    timestamp: r
  })
}, exports.preCreateCheck = function(a) {
  var r = Date.now();
  a.method = a.method || "POST", a.timeout = a.timeout || 3e4;
  var i = {};
  i.applicantSource = e.profile.spSource, i.salt = e.profile.spSalt, i.timestamp = r, i.requestData = JSON.stringify(a.data), i.sign = s(i);
  var o = JSON.stringify(i);
  return p(e.profile.spDomain + t.default.passCodePreCreateCheck, o, a, {
    timestamp: r
  })
};
var t = r(require("./URLS")),
  e = require("../../utils/config.js"),
  a = r(require("../../utils/AESUtil"));

function r(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var i = require("../../utils/crypto-js"),
  o = require("../../utils/constant");

function s(t) {
  var r = a.default.aesDecrypt(e.profile.spCipherK, o.MD_K),
    s = "applicantSource=" + t.applicantSource + "&requestData=" + t.requestData + "&timestamp=" + t.timestamp + "&secretKey=" + r + "&salt=" + t.salt;
  return console.log(s), i.MD5(s).toString().toUpperCase()
}

function p(t, e, a, r) {
  return new Promise((function(i) {
    wx.request({
      url: t,
      method: a.method,
      header: r,
      data: e,
      timeout: a.timeout,
      success: function(t) {
        i(t)
      },
      fail: function(t) {
        i(t)
      }
    })
  }))
}
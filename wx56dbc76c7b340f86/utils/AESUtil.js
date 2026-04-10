Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t = (e = require("crypto-js")) && e.__esModule ? e : {
  default: e
};
var d = {
  aesEncrypt: function(e, d) {
    var a = t.default.enc.Utf8.parse(d),
      r = t.default.enc.Utf8.parse(e);
    return t.default.AES.encrypt(r, a, {
      mode: t.default.mode.ECB,
      padding: t.default.pad.Pkcs7
    }).toString()
  },
  aesDecrypt: function(e, d) {
    var a = t.default.enc.Utf8.parse(d),
      r = t.default.AES.decrypt(e, a, {
        mode: t.default.mode.ECB,
        padding: t.default.pad.Pkcs7
      });
    return t.default.enc.Utf8.stringify(r).toString()
  }
};
exports.default = d;
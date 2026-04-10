Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../cgiErrcode"),
  r = require("../config/requestBaseConfig"),
  s = e.cgiErrcodeMap;
exports.default = function(e, c) {
  var i = 0 === c.errcode || c.baseResp && 0 === c.baseResp.errcode,
    o = r.ignoreList.includes(e),
    d = s[e] && s[e].includes(c.errcode) || s[e] && c.baseResp && s[e].includes(c.baseResp.errcode);
  return !!(i || o || d)
};
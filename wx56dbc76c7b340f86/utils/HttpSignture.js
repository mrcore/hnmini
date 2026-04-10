Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getSHA256Digest = function(e) {
  var a = o(e),
    n = (0, r.SHA256)(a);
  return t.stringify(n)
}, exports.httpSignature = function(e, o, a) {
  var n = [],
    i = "",
    s = [];
  for (var c in e) {
    var u = c.toLocaleLowerCase();
    n.push("".concat(u, ": ").concat(e[c])), s.push(u)
  }
  return i = n.join("\n"), i = (0, r.HmacSHA256)(i, a), i = t.stringify(i), 'Signature keyId="'.concat(o, '",createddate="').concat(e.createddate, '",algorithm="hmac-sha256",headers="').concat(s.join(" "), '",signature="').concat(i, '"')
}, exports.makeProtoBufToString = o;
var e = require("../@babel/runtime/helpers/typeof"),
  r = require("crypto-js"),
  t = require("crypto-js").enc.Base64;

function o(r) {
  var t = function r(t) {
    for (var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [], n = "", i = 0; i < 2 * o; ++i) n += " ";
    for (var s = "", c = 0; c < 2 * (o - 1); ++c) s += " ";
    for (var u = Object.getOwnPropertyNames(t), p = 0; p < u.length; ++p) {
      var f = u[p],
        h = t[f];
      if (0 === p && (Array.isArray(h) || e(h)), Array.isArray(h)) {
        o++;
        for (var g = 0; g < h.length; ++g) a.push(n + f.replace("List", "") + " {"), r(h[g], o, a);
        o--
      } else "object" == e(h) && h ? (o++, a.push(n + f + " {"), r(h, o, a), o--) : !h || "number" != typeof h && "boolean" != typeof h ? "string" == typeof h && h && a.push(n + f + ': "' + h.replace(/"/g, '\\"') + '"') : h && a.push(n + f + ": " + h);
      p === u.length - 1 && a.push(s + "}")
    }
    return a
  }(r);
  return t.pop(), t.join("\n") + "\n"
}
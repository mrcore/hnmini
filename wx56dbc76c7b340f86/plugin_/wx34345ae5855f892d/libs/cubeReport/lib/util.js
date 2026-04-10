var e = require("../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.serializeObj = exports.isPlainObject = exports.isRexp = exports.getCurrentDateTimeString = void 0, exports.getCurrentDateTimeString = function() {
  var e = new Date,
    t = String(e.getFullYear()),
    r = String(e.getMonth() + 1);
  1 === r.length && (r = "0" + r);
  var n = String(e.getDate());
  1 === n.length && (n = "0" + n);
  var i = String(e.getHours());
  1 === i.length && (i = "0" + i);
  var o = String(e.getMinutes());
  1 === o.length && (o = "0" + o);
  var g = String(e.getSeconds());
  return 1 === g.length && (g = "0" + g), t + "-" + r + "-" + n + " " + i + ":" + o + ":" + g
}, exports.isRexp = function(e) {
  return "[object RegExp]" === Object.prototype.toString.call(e)
}, exports.isPlainObject = function(e) {
  return "[object Object]" === Object.prototype.toString.call(e)
};
exports.serializeObj = function(t) {
  return Object.keys(t).forEach((function(r) {
    var n, i;
    n = t[r], i = e(n), null != n && "object" === i && (t[r] = JSON.stringify(t[r]))
  })), t
};
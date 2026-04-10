var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, r = 1, i = arguments.length; r < i; r++)
      for (var o in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("dateformat"),
  r = {
    timestamp: !1,
    timeFormat: "yyyy/mm/dd hh:ii:ss"
  },
  i = function() {
    function i(e) {
      void 0 === e && (e = r), this.config = {}, this.config = t({}, e)
    }
    return i.prototype.output = function(t) {
      return this.config.timestamp ? "[" + e(Date.now(), this.config.timeFormat) + "] " + t : t
    }, i
  }();
exports.default = i;
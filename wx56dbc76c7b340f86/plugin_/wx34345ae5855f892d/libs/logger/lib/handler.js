var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, r = 1, n = arguments.length; r < n; r++)
      for (var i in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./formatter"),
  r = function(r) {
    void 0 === r && (r = {}), this.config = {}, this.defaultConfig = {
      name: "",
      formatters: [new e.default],
      level: "INFO"
    }, this.config = t({}, (Object.assign(this.defaultConfig), r))
  };
exports.default = r;
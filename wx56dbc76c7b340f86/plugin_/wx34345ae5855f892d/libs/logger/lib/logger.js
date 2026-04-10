Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("dateformat"),
  e = function() {
    function e() {
      this.defaultConfig = {
        levels: ["DEBUG", "INFO", "WARNING"]
      }
    }
    return e.prototype.log = function(e, r) {
      var t = "[PLUGIN LOG  " + o(Date.now(), "yyyy/mm/dd HH:MM:ss") + "]  " + e;
      r ? console.log(t, r) : console.log(t)
    }, e.prototype.error = function(e, r) {
      void 0 === r && (r = "error");
      var t = "[PLUGIN ERROR  " + o(Date.now(), "yyyy/mm/dd HH:MM:ss") + "]  " + r;
      console.error(t, e)
    }, e
  }();
exports.default = e;
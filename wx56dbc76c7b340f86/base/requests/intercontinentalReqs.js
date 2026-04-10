Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t = (e = require("../../utils/appConnection")) && e.__esModule ? e : {
  default: e
};
var a = {
    bindIhgMember: function(e) {
      return new Promise((function(a, n) {
        var r = {};
        e || (e = {});
        var u = e.data || {};
        r.data = {}, r.data.data = u, r.path = "/miniapp/bindIhgMember", r.service = "appumDomain", r.method = "POST", t.default.request(r).then((function(e) {
          e && e.success ? a(e) : n(e)
        })).catch((function(e) {
          n(e)
        }))
      }))
    }
  },
  n = a;
exports.default = n;
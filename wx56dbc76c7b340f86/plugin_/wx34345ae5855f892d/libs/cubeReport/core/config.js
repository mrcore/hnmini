Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../lib/util"),
  r = function(r) {
    if (this.config = {}, void 0 === r || !e.isPlainObject(r)) throw new Error("[cube-report] init error");
    if (!r.bizid || "number" != typeof r.bizid) throw new Error("[cube-report] bizid error");
    this.config = {
      version: "2.1.1",
      delay: 2e3,
      type: "app",
      maxDataNum: 10,
      maxErrorReq: 10,
      setExtData: {
        systemInfo: !1,
        accountInfo: !1,
        networkType: !1,
        page: !1
      }
    }, this.config = Object.assign(this.config, r)
  };
exports.default = r;
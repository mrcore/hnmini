Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var o = require("./riskControl"),
  e = Behavior({
    attached: function() {
      var e = this;
      e._isTriggerRiskControl = !1, e._isVerified = !1, e.riskControlReady = function() {
        var r = e.selectComponent("#risk-control");
        r ? (0, o.setRiskControlInstance)(r) : console.warn("未找到risk-control组件，未引入")
      };
      var r = e.onShow;
      e.onShow = function() {
        (0, o.setCurrentPage)(this), console.log("setCurrentPage:", this.route), e.riskControlReady(), console.log("onShow是否触发了风控", e._isTriggerRiskControl, "是否已验证", e._isVerified);
        for (var t = arguments.length, i = new Array(t), n = 0; n < t; n++) i[n] = arguments[n];
        if (e._isTriggerRiskControl) {
          if (!e._isVerified) return;
          "function" == typeof r && r.apply(this, i)
        } else "function" == typeof r && r.apply(this, i)
      };
      var t = e.onReady;
      e.onReady = function() {
        if (e.riskControlReady(), "function" == typeof t) {
          for (var o = arguments.length, r = new Array(o), i = 0; i < o; i++) r[i] = arguments[i];
          t.apply(this, r)
        }
      }
    }
  });
exports.default = e;
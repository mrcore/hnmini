Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("dateformat"),
  t = require("../../libs/format"),
  i = function(t) {
    return e(1e3 * t, "yyyy/mm/dd HH:MM:ss")
  },
  r = function() {
    function e() {}
    return e.prototype.getInsuranceItemStatus = function(e) {
      var r = JSON.parse(JSON.stringify(e));
      return r.effectStartTimeText = e.effectStartTime && e.effectEndTime > 0 ? i(e.effectStartTime) : "", r.effectEndTimeText = e.effectEndTime && e.effectEndTime > 0 ? i(e.effectEndTime) : "", r.updateTimeText = e.updateTime && e.updateTime > 0 ? i(e.updateTime) : "", r.amountText = t.normalizedPrice(e.amount), r.feeText = t.normalizedPrice(e.fee), r.showFailReason = 8 === e.status && e.reason && e.reason.length > 0, r.showAmount = e.amount && e.amount > 0, r.reportFinishTimeText = e.reportFinishTime && e.reportFinishTime > 0 ? i(e.reportFinishTime) : "", r
    }, e.prototype.getStatusText = function() {}, e
  }();
exports.default = r;
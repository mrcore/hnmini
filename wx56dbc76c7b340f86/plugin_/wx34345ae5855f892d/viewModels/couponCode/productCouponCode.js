var e = function() {
  return (e = Object.assign || function(e) {
    for (var _, r = 1, i = arguments.length; r < i; r++)
      for (var a in _ = arguments[r]) Object.prototype.hasOwnProperty.call(_, a) && (e[a] = _[a]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var _, r, i = require("../../libs/format");
! function(e) {
  e[e.COUPON_VERIFY_TYPE_EVERYDAY = 0] = "COUPON_VERIFY_TYPE_EVERYDAY", e[e.COUPON_VERIFY_TYPE_NORMAL = 1] = "COUPON_VERIFY_TYPE_NORMAL"
}(_ || (_ = {})),
function(e) {
  e[e.COUPON_VALID_TYPE_TIME = 1] = "COUPON_VALID_TYPE_TIME", e[e.COUPON_VALID_TYPE_DAY = 2] = "COUPON_VALID_TYPE_DAY"
}(r || (r = {})), exports.default = function(a) {
  var O = e({}, a);
  return O.validPeriodText = function(e) {
    var a = [];
    if (e.validInfo.validType === r.COUPON_VALID_TYPE_DAY && (a.push("购买后" + e.validInfo.validDayNum + "天内有效"), e.verifyType === _.COUPON_VERIFY_TYPE_NORMAL && (a[0] += " 节假日不可用")), e.validInfo.validType === r.COUPON_VALID_TYPE_TIME) {
      var O = i.formatDate(1e3 * Number(e.validInfo.startTime), "YYYY/mm/dd"),
        Y = i.formatDate(1e3 * Number(e.validInfo.endTime), "YYYY/mm/dd hh:ii");
      a.push("有效期 " + O + " - " + Y), e.verifyType === _.COUPON_VERIFY_TYPE_NORMAL && a.push("节假日不可用")
    }
    return a
  }(a), O.isValid = !(a.validInfo.validType === r.COUPON_VALID_TYPE_TIME && Date.now() > 1e3 * Number(a.validInfo.endTime)), O
};
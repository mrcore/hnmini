Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("number-precision"),
  i = require("../../libs/format"),
  s = function() {
    function s() {
      this.details = {
        amount: 0,
        amountYuan: "",
        maxAmount: 0,
        maxAmountYuan: "",
        isErr: !1,
        errMsg: ""
      }
    }
    return s.prototype.initAmount = function(t) {
      this.details.amount = t, this.details.amountYuan = i.normalizedPrice(t)
    }, s.prototype.initMaxAmount = function(t, s) {
      this.details.maxAmount = t;
      var e = i.normalizedPrice(t);
      this.details.maxAmountYuan = e, s || (this.details.amount = t, this.details.amountYuan = e), this.details.errMsg = "", this.details.isErr = !1
    }, s.prototype.checkAmount = function(t) {
      return this.details.amountYuan = t, this.details.amountYuan ? this._checkIsPriceText(this.details.amountYuan) ? (this.details.amount = this._regYuanToFen(t), this.details.amount <= 0 ? (this.details.isErr = !0, void(this.details.errMsg = "退款金额必须大于0")) : (console.log("amount", this.details.amount), console.log("maxAmount", this.details.maxAmount), this.details.amount > this.details.maxAmount ? (this.details.isErr = !0, void(this.details.errMsg = "超出最大可退金额" + this.details.maxAmountYuan)) : (this.details.isErr = !1, void(this.details.errMsg = "")))) : (this.details.isErr = !0, void(this.details.errMsg = "请填写正确退款金额")) : (this.details.isErr = !0, void(this.details.errMsg = "请填写退款金额"))
    }, s.prototype._checkIsPriceText = function(t) {
      return /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/.test(t)
    }, s.prototype._regYuanToFen = function(i) {
      return t.default.times(parseFloat(i), 100)
    }, s
  }();
exports.default = s;
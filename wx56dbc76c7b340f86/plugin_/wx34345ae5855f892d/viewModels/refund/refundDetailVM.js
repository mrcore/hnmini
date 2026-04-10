var t, e = (t = function(e, r) {
  return (t = Object.setPrototypeOf || {
      __proto__: []
    }
    instanceof Array && function(t, e) {
      t.__proto__ = e
    } || function(t, e) {
      for (var r in e) e.hasOwnProperty(r) && (t[r] = e[r])
    })(e, r)
}, function(e, r) {
  function o() {
    this.constructor = e
  }
  t(e, r), e.prototype = null === r ? Object.create(r) : (o.prototype = r.prototype, new o)
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("./refundStatusCode"),
  o = function(t) {
    function o() {
      var e = null !== t && t.apply(this, arguments) || this;
      return e.refundStatusText = "", e.isError = !1, e.allowOperateBtns = {
        cancel: 0,
        modify: 0,
        reApply: 0,
        complaint: 0
      }, e.refundProductListView = {}, e.refundDetailInfoView = {}, e.cancelTimeText = "", e
    }
    return e(o, t), o.prototype.genRefundDetailView = function(t) {
      var e;
      t.status ? (this.refundStatusText = this._translateStatus(t.status), this.allowOperateBtns = this._getAllowOperateBtns(t.status)) : this.isError = !0, this.refundProductListView = this._processRefundProductView(null === (e = t.productInfo) || void 0 === e ? void 0 : e.afterSaleProductInfos), this.refundDetailInfoView = this._processRefundDetailInfoView(t.details)
    }, o.prototype.updateRefundStatus = function(t) {
      var e;
      this.refundStatusText = this._translateStatus(t.status), this.cancelTimeText = this._dateTimeFormat(null === (e = t.details) || void 0 === e ? void 0 : e.cancelTime)
    }, o.prototype.getReturnAddress = function(t) {
      return t.filter((function(t) {
        return t.defaultRecv && t.recvAddr
      }))
    }, o.prototype._translateStatus = function(t) {
      return r.StatusText[t] || "未知状态"
    }, o.prototype._processRefundProductView = function(t) {
      var e = t.orderProductInfo;
      return this._processProduct(e)
    }, o.prototype._processRefundDetailInfoView = function(t) {
      var e = {
        num: t.num,
        desc: t.desc,
        reason: ""
      };
      return e.timeText = this._dateTimeFormat(t.time), e.receiveProduct = 1 === t.receiveProduct ? "已收到货" : "未收到货", e
    }, o.prototype._getAllowOperateBtns = function(t) {
      var e = {
        cancel: 0,
        modify: 0,
        reApply: 0,
        complaint: 0
      };
      return t === r.Status.MERCHANT_PROCESSING ? (e.cancel = 1, e.modify = 1) : t === r.Status.MERCHANT_OVERDUE_PROCESS ? (e.reApply = 1, e.complaint = 1) : t === r.Status.MERCHANT_REJECT_REFUND || t === r.Status.MERCHANT_REJECT_RETURN ? (e.complaint = 1, e.modify = 1) : t === r.Status.USER_WAIT_RETURN && (e.cancel = 1), e
    }, o
  }(require("../order/orderBaseVM").default);
exports.default = o;
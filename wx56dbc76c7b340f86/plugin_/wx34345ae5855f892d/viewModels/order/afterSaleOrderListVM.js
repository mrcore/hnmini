var t, e = (t = function(e, o) {
  return (t = Object.setPrototypeOf || {
      __proto__: []
    }
    instanceof Array && function(t, e) {
      t.__proto__ = e
    } || function(t, e) {
      for (var o in e) e.hasOwnProperty(o) && (t[o] = e[o])
    })(e, o)
}, function(e, o) {
  function r() {
    this.constructor = e
  }
  t(e, o), e.prototype = null === o ? Object.create(o) : (r.prototype = o.prototype, new r)
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = function(t) {
  function o() {
    var e = null !== t && t.apply(this, arguments) || this;
    return e.orderList = [], e.nextKey = "", e.pageNum = 1, e.totalNum = 0, e.isBottom = !1, e
  }
  return e(o, t), o.prototype.update = function(t, e) {
    void 0 === e && (e = !1), console.log("enter update"), this.nextKey = t.nextKey, this.pageNum += 1, this.totalNum = t.totalNum, this._updateList(t.afterSaleOrder, e)
  }, o.prototype._updateList = function(t, e) {
    var o = this,
      r = JSON.parse(JSON.stringify(t)),
      i = [];
    r.forEach((function(t) {
      i.push(o.getRefundDetailView(t, "list"))
    })), this.orderList = e ? this.orderList.concat(i) : i, this.orderList.length === this.totalNum && (this.isBottom = !0), console.log("[OrderListVm]", this.orderList)
  }, o.prototype.reset = function() {
    this.pageNum = 1, this.nextKey = "", this.totalNum = 0, this.isBottom = !1
  }, o
}(require("../refund/refundBaseVM").default);
exports.default = o;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function() {
  function t() {}
  return t.prototype.isSkuAvailable = function(t) {
    var u = t.status,
      e = t.skuStatus,
      o = t.isEnough;
    return !(5 !== u || 5 !== e || !o)
  }, t.prototype.isSpuAvailable = function(t) {
    return 5 === t.status
  }, t.prototype.isSoldOut = function(t) {
    return !t.isEnough && !t.canChooseOtherSku
  }, t
}();
exports.default = t;
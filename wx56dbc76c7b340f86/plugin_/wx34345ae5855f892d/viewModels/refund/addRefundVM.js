var t, r = (t = function(r, e) {
  return (t = Object.setPrototypeOf || {
      __proto__: []
    }
    instanceof Array && function(t, r) {
      t.__proto__ = r
    } || function(t, r) {
      for (var e in r) r.hasOwnProperty(e) && (t[e] = r[e])
    })(r, e)
}, function(r, e) {
  function o() {
    this.constructor = r
  }
  t(r, e), r.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o)
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function(t) {
  function e() {
    var r = null !== t && t.apply(this, arguments) || this;
    return r.merchantInfo = {
      name: "",
      logo: ""
    }, r
  }
  return r(e, t), e.prototype.updateMerchantInfo = function(t) {
    this.merchantInfo = t
  }, e
}(require("../order/orderBaseVM").default);
exports.default = e;
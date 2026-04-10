Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.hideHistoryInfo = exports.getHistoryInfo = exports.isProductOffShelf = void 0;
var t = require("./limitedDiscountProductVM");
exports.isProductOffShelf = function(o) {
  if (o.status >= 11 && o.status <= 20) return [!0, 0];
  var r = 0,
    i = !0;
  return o.productSkus && o.productSkus.length ? (o.productSkus.forEach((function(u) {
    var n = u.status,
      e = u.productSkuInfo;
    5 !== n || e.stockInfo || (i = !1);
    var s = function(o) {
      var r = "stockNum";
      if (t.default.isLimitedDiscountProduct(o)) {
        var i = new t.default;
        i.initLimitedDiscountProduct(o), i.view.isDuringValidTime && (r = "limitedDiscountStockNum")
      }
      return r
    }(o);
    void 0 === (e.stockInfo && e.stockInfo[s]) && (s = "stockNum");
    var f = e.stockInfo && e.stockInfo[s] ? e.stockInfo[s] : 0;
    e.stockInfo.stockNum = f, r += f
  })), i ? [0 === r, r] : [!1, r]) : [!1, 0]
};
var o = function(t) {
  if (t < 5e3) return t.toString();
  if (t >= Number("100000")) return "10万+";
  var o = Math.floor(t / 1e3);
  return o >= 10 ? Math.floor(t / 1e4).toFixed(0) + "万+" : o + "000+"
};
exports.getHistoryInfo = function(t) {
  var r, i, u, n, e = {
    show: !0,
    msg: "0人买过"
  };
  if (!(null == t ? void 0 : t.info)) return e;
  try {
    return (null === (r = t.info) || void 0 === r ? void 0 : r.totalSoldNum) && Number(null === (i = t.info) || void 0 === i ? void 0 : i.totalSoldNum) > 0 ? (e.show = !0, e.msg = o(Number(t.info.totalSoldNum)) + "人买过", e) : (null === (u = t.info) || void 0 === u ? void 0 : u.totalVisitNum) && Number(null === (n = t.info) || void 0 === n ? void 0 : n.totalVisitNum) > 0 ? (e.show = !0, e.msg = o(Number(t.info.totalVisitNum)) + "人看过", e) : e
  } catch (t) {
    return e
  }
}, exports.hideHistoryInfo = function(t) {
  if (!t) return t;
  try {
    return t.show = !1, t.msg = "", t
  } catch (o) {
    return t
  }
};
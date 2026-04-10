var o, e = (o = function(e, i) {
    return (o = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(o, e) {
        o.__proto__ = e
      } || function(o, e) {
        for (var i in e) e.hasOwnProperty(i) && (o[i] = e[i])
      })(e, i)
  }, function(e, i) {
    function t() {
      this.constructor = e
    }
    o(e, i), e.prototype = null === i ? Object.create(i) : (t.prototype = i.prototype, new t)
  }),
  i = function() {
    return (i = Object.assign || function(o) {
      for (var e, i = 1, t = arguments.length; i < t; i++)
        for (var n in e = arguments[i]) Object.prototype.hasOwnProperty.call(e, n) && (o[n] = e[n]);
      return o
    }).apply(this, arguments)
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../product/productDetailVM"),
  n = require("../../enums/ProductStatusEnum"),
  r = require("../product/productBase"),
  l = require("../../helpers/getCpsCouponStr"),
  u = require("../coupon/couponBaseVM"),
  d = require("../../libs/format"),
  a = function(o) {
    function t() {
      return null !== o && o.apply(this, arguments) || this
    }
    return e(t, o), t.prototype.getProductInfo = function(o) {
      var e, t, a, c, f, s, v, p, m, P, g, h, I, y, S, _, N, O, M, b, k, x, A, q, w, U, j, T, D = i({}, o);
      if (D.headSwiper = o.info.headImg.map((function(o) {
          return {
            src: o
          }
        })), D.salePriceText = this._getMinMaxPrice(o.productSkus, "salePrice"), D.marketPriceText = this._getMinMaxPrice(o.productSkus, "marketPrice"), D.isOffShelf = o.status === n.default.OffShelfBySystem || o.status === n.default.OffShelf, D.historyInfo = r.getHistoryInfo(o), 4 === o.source && (D.platformName = (null === (e = o.info.leagueProductInfo) || void 0 === e ? void 0 : e.leagueName) || "小商店", D.detailPageAppid = null === (t = o.info.leagueProductInfo) || void 0 === t ? void 0 : t.appid, D.detailPagePath = null === (a = o.info.leagueProductInfo) || void 0 === a ? void 0 : a.path, null === (f = null === (c = o.info.leagueProductInfo) || void 0 === c ? void 0 : c.couponInfos) || void 0 === f ? void 0 : f.length)) {
        var L = (new u.default).getProductCouponsFormat(o.info.leagueProductInfo.couponInfos);
        D.couponStr = null === (s = L[0]) || void 0 === s ? void 0 : s.homeShortDesc, D.salePriceText = [d.formatNormalizedPrice(d.normalizedPrice(o.info.skuList.leagueDiscountedPrice || 0))]
      }
      if (8 === o.source && (D.platformName = (null === (v = o.info.recommenderProductInfo) || void 0 === v ? void 0 : v.outerNickname) || "小商店", D.detailPageAppid = null === (p = o.info.recommenderProductInfo) || void 0 === p ? void 0 : p.outerAppid, D.detailPagePath = null === (m = o.info.recommenderProductInfo) || void 0 === m ? void 0 : m.outerPath), 2 === o.source && (D.platformName = (null === (P = o.info.amsProductInfo) || void 0 === P ? void 0 : P.platformName) || "第三方平台", D.imprReportUrl = null === (g = o.info.amsProductInfo) || void 0 === g ? void 0 : g.reportUrl.expUrl, D.clickReportUrl = null === (h = o.info.amsProductInfo) || void 0 === h ? void 0 : h.reportUrl.clickUrl, D.sellingPoints = (null === (I = o.info.amsProductInfo) || void 0 === I ? void 0 : I.sellingPoints) ? o.info.amsProductInfo.sellingPoints[0] : "", D.couponStr = l.default(null === (y = o.info.amsProductInfo) || void 0 === y ? void 0 : y.coupon), D.detailPageAppid = null === (S = o.info.amsProductInfo) || void 0 === S ? void 0 : S.detailPage.appid, D.detailPagePath = null === (_ = o.info.amsProductInfo) || void 0 === _ ? void 0 : _.detailPage.path, D.isMovie = (null !== (M = null === (O = null === (N = o.info.amsProductInfo) || void 0 === N ? void 0 : N.movie) || void 0 === O ? void 0 : O.movieLen) && void 0 !== M ? M : 0) > 0, D.labels = o.info.labels || [], D.isMovie)) {
        var B = o.info.amsProductInfo;
        D.movieDetail = {
          movieLength: null === (b = B.movie) || void 0 === b ? void 0 : b.movieLen,
          directors: (null === (k = B.movie) || void 0 === k ? void 0 : k.director) || [],
          actors: (null === (x = B.movie) || void 0 === x ? void 0 : x.actor) || [],
          rating: null === (A = B.movie) || void 0 === A ? void 0 : A.rating,
          audienceAmountWithRating: null === (q = B.movie) || void 0 === q ? void 0 : q.scoreNum,
          audienceAmountWannaSee: null === (w = B.movie) || void 0 === w ? void 0 : w.wishNum,
          classifications: null === (U = B.movie) || void 0 === U ? void 0 : U.classify,
          releaseTime: null === (j = B.movie) || void 0 === j ? void 0 : j.releaseTime,
          englishName: null === (T = B.movie) || void 0 === T ? void 0 : T.enName
        }
      }
      return D
    }, t
  }(t.default);
exports.default = a;
var o, t = (o = function(t, i) {
    return (o = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(o, t) {
        o.__proto__ = t
      } || function(o, t) {
        for (var i in t) t.hasOwnProperty(i) && (o[i] = t[i])
      })(t, i)
  }, function(t, i) {
    function e() {
      this.constructor = t
    }
    o(t, i), t.prototype = null === i ? Object.create(i) : (e.prototype = i.prototype, new e)
  }),
  i = function() {
    return (i = Object.assign || function(o) {
      for (var t, i = 1, e = arguments.length; i < e; i++)
        for (var d in t = arguments[i]) Object.prototype.hasOwnProperty.call(t, d) && (o[d] = t[d]);
      return o
    }).apply(this, arguments)
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function(o) {
  function e() {
    var t = null !== o && o.apply(this, arguments) || this;
    return t.videoSrc = "", t.productAdList = [], t.videoStyle = 1, t.videoResKey = "", t.videoParams = {}, t.isVideoShouldUpdate = !1, t.productInfoMap = {}, t.videoDataMap = {}, t.formType = 1, t.source = 1, t.setFormTypeInfo = function(o, i) {
      t.commit({
        formType: o,
        source: i
      })
    }, t.setVideoInfo = function(o, i, e) {
      void 0 === e && (e = 1), t.commit({
        videoSrc: o,
        productAdList: i,
        videoStyle: e
      })
    }, t.setVideoResKey = function(o) {
      t.commit({
        videoResKey: o
      })
    }, t.reSetVideoResKey = function() {
      t.commit({
        videoResKey: ""
      })
    }, t.setIsVideoShouldUpdate = function(o) {
      o ? t.commit({
        isVideoShouldUpdate: o,
        videoDataMap: {}
      }) : t.commit({
        isVideoShouldUpdate: o
      })
    }, t.setVideoParams = function(o) {
      t.commit({
        videoParams: o
      })
    }, t.setVideoDataMap = function(o) {
      t.commit({
        videoDataMap: o
      })
    }, t.reSetVideoDataMap = function() {
      t.commit({
        videoDataMap: {}
      })
    }, t.setProductImgMap = function(o) {
      var e, d, n, r, u, c, p, a, v, l, s, f, m, y, h, I, S, M = i({}, t.productInfoMap),
        V = null === (d = null === (e = o.product) || void 0 === e ? void 0 : e.info) || void 0 === d ? void 0 : d.headImg[0];
      !V && (null === (u = null === (r = null === (n = o.product) || void 0 === n ? void 0 : n.info) || void 0 === r ? void 0 : r.headVideoInfo) || void 0 === u ? void 0 : u.length) && (V = null === (p = null === (c = o.product) || void 0 === c ? void 0 : c.info) || void 0 === p ? void 0 : p.headVideoInfo[0].videoHeadImg), M[null === (v = null === (a = o.product) || void 0 === a ? void 0 : a.productKey) || void 0 === v ? void 0 : v.productId] = {
        marketPrice: null !== (y = null === (m = null === (f = null === (s = null === (l = o.product) || void 0 === l ? void 0 : l.productSkus) || void 0 === s ? void 0 : s[0]) || void 0 === f ? void 0 : f.productSkuInfo) || void 0 === m ? void 0 : m.marketPrice) && void 0 !== y ? y : 0,
        product: null === (h = o.product) || void 0 === h ? void 0 : h.info,
        coupons: (null === (I = o.couponInfo) || void 0 === I ? void 0 : I.coupons) && (null === (S = o.couponInfo) || void 0 === S ? void 0 : S.coupons.filter((function(o) {
          return 2 === o.status
        }))),
        img: V || "https://res.wx.qq.com/op_res/l9-voEGTDLHWAy7HWpDEzEMbOMYLWynyp6LbvwsWHHjSXSdNBzWhtcpy9LZi1UK5"
      }, t.commit({
        productInfoMap: M
      })
    }, t
  }
  return t(e, o), e
}(require("./rootStore").default);
exports.default = new e;
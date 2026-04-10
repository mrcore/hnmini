var t = require("../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
  function e() {
    this.info = {
      sourceType: 1,
      initPlugin: !1,
      isComponentShop: !1,
      serviceProviderAppid: void 0
    }
  }
  return e.prototype.setAppInfo = function(t) {
    var e = this.isComponentShop(t.wxproductRegisterType),
      n = e ? 2 : 1;
    this.info = Object.assign(this.info, t, {
      isComponentShop: e,
      sourceType: n
    })
  }, e.prototype.initPlugin = function(e, n) {
    if (!e || !n) return !1;
    var r = function(e) {
      try {
        if ("object" !== t(e)) return !1;
        for (var n = 0, r = ["onHide", "onShow"]; n < r.length; n++) {
          if (!e[r[n]]) return !1
        }
        return !0
      } catch (t) {
        return !1
      }
    }(e) && function(e) {
      try {
        if ("object" !== t(e)) return !1;
        for (var n = 0, r = ["loadFontFace"]; n < r.length; n++) {
          if (!e[r[n]]) return !1
        }
        return !0
      } catch (t) {
        return !1
      }
    }(n);
    return this.info.initPlugin = r, r
  }, e.prototype.getAppInfo = function() {
    return this.info
  }, e.prototype.isComponentShop = function(t) {
    return 5 === t
  }, e
}();
exports.default = new e;
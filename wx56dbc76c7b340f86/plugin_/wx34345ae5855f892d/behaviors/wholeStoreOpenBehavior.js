Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../libs/appInfo");
exports.default = Behavior({
  data: {
    isWholeStoreOpenApp: void 0
  },
  attached: function() {
    try {
      var t = e.default.getAppInfo().serviceProviderAppid;
      this.setData({
        isWholeStoreOpenApp: !!t
      })
    } catch (e) {
      this.setData({
        isWholeStoreOpenApp: !1
      })
    }
  }
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../libs/eventCenter");
exports.default = Behavior({
  attached: function() {
    var t = this,
      o = e.default.listen("onReachBottom", (function() {
        t.onReachBottom && t.onReachBottom()
      }));
    this.setData({
      handlerId: o
    })
  },
  detached: function() {
    e.default.remove("onReachBottom", this.data.handlerId)
  }
});
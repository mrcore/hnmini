Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../libs/eventCenter");
exports.default = Behavior({
  attached: function() {
    var t = this,
      a = e.default.listen("onPageScroll", (function() {
        for (var e = [], a = 0; a < arguments.length; a++) e[a] = arguments[a];
        t.onPageScroll && t.onPageScroll.apply(t, e)
      }));
    this.setData({
      handlerId: a
    })
  },
  detached: function() {
    e.default.remove("onPageScroll", this.data.handlerId)
  }
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./getRealTimeLogManager");
exports.default = function(r, a) {
  try {
    var o = e.default({
      appid: "wx34345ae5855f892d",
      page: r,
      hasPermission: 1
    });
    o.info(a), o.upload()
  } catch (e) {
    console.log("[logger err]", e)
  }
};
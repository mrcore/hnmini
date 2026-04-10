Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../realAppIdInfo");
exports.default = function(l) {
  var p = {};
  return (null == l ? void 0 : l.realAppid) && !e.default.getRealAppid() && e.default.setRealAppid(null == l ? void 0 : l.realAppid), p.real_appid = e.default.getRealAppid(), p
};
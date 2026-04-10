Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../appInfo"),
  t = ["GetWxaBasicInfo"];
exports.default = function(n) {
  return !e.default.info.isComponentShop || (t.indexOf(n) > -1 || !!e.default.getAppInfo().initPlugin)
};
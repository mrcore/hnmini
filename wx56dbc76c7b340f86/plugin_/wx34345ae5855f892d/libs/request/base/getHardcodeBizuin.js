Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../config/buildConfig");
exports.default = function() {
  var a = {};
  return "develop" === e.default.env && (e.default.fakeAppuin || e.default.fakeAppid) && (e.default.fakeAppuin && (a.fake_appuin = e.default.fakeAppuin.toString()), e.default.fakeAppid && (a.fake_appid = e.default.fakeAppid)), a
};
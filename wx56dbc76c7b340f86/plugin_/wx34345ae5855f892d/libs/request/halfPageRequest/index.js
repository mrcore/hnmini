Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../base/commonOperateWXData");
exports.default = function(t) {
  return e.default({
    apiName: "ProductLogic",
    method: "GetProductHalfPage",
    query: t
  })
};
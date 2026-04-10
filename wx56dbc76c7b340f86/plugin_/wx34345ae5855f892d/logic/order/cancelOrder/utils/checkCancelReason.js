require("../../../../@babel/runtime/helpers/Objectvalues"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../enums/cancelOrderReason");
exports.default = function(r) {
  return !!Object.values(e.CancelReasons).includes(r)
};
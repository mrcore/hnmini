Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.queryExchangeOrder = exports.createExchangeOrder = exports.checkCanExchange = void 0;
var e, r = (e = require("../../utils/aireyeConnection")) && e.__esModule ? e : {
  default: e
};
exports.checkCanExchange = function(e, t) {
  var a = {
    path: "/meal/checkCanExchange",
    method: "POST",
    login: !0,
    data: e
  };
  return t && (a.seller = t), r.default.request(a)
};
exports.queryExchangeOrder = function(e, t) {
  var a = {
    path: "/meal/queryExchangeOrder",
    method: "POST",
    login: !0,
    data: e
  };
  return t && (a.seller = t), r.default.request(a)
};
exports.createExchangeOrder = function(e) {
  var t = {
    path: "/meal/createExchangeOrder",
    method: "POST",
    login: !0,
    data: e
  };
  return r.default.request(t)
};
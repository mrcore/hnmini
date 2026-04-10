Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.checkProductValid = void 0, exports.checkProductValid = function(e) {
  return !(0 == +e || -1 == +e || !/^\d+$/.test(("" + e).trim()))
};
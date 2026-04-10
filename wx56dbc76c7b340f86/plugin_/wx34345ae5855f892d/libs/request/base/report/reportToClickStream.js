Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../reportClickStream"),
  r = require("../config/requestBaseConfig");
exports.default = function(t, i) {
  r.clickStreamReportCgis.includes(t) && e.default(i)
};
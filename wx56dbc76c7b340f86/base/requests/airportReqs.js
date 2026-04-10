Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t = (e = require("../../utils/aireyeConnection")) && e.__esModule ? e : {
  default: e
};
var i = {
    loadAirports: function(e) {
      return new Promise((function(i, o) {
        e.path = "/information/getLocations", e.method = "POST", t.default.request(e).then((function(e) {
          if (e && "1000" == e.code) {
            if (e.location && e.location.length > 0) {
              var t = [];
              e.location.forEach((function(e, i) {
                var o = {};
                o.idx = "".concat(e.code, "-").concat(i), o.code = e.code, o.displayName = e.cityName, o.city = e.cityName, o.cityEn = e.cityNameEn, o.cityCode = e.cityCode, o.name = e.airportName, o.nameEn = e.airportNameEn, o.inter = "CN" !== e.countryCode, o.hot = e.isHotSpotCity ? "1" : "0", o.headLetter = e.headLetter, o.pinyin = e.airportNameCnSpell, o.cityPinYin = e.cityNameCnSpell, o.cityHeadLetter = e.cityHeadLetter, o.hasSibling = e.hasSibling, o.siteType = e.siteType, o.countryName = e.countryNameCn, o.shortCut = e.shortCut, o.cityHeadLetter && o.headLetter && o.displayName && o.code && t.push(o)
              })), e.location = t
            }
            i(e)
          } else o(e)
        })).catch((function(e) {
          o(e)
        }))
      }))
    }
  },
  o = i;
exports.default = o;
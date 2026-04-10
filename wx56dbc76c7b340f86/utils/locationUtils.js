Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = o(require("./CacheUtil.js")),
  t = o(require("../base/requests/airportReqs")),
  r = o(require("./AESUtil"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i, n = require("../libs/qqmap-wx-jssdk1.2/qqmap-wx-jssdk.min.js"),
  s = require("./constant"),
  u = require("./config"),
  a = {
    getLocationAirport: function(t, o) {
      return console.log("jumpType=", o), new Promise((function(a, l) {
        var c = e.default.getSync(s.LOCATION_CACHE_KEY);
        if (c && (c.jumpType = o), c) a(c);
        else {
          if (!t) {
            var f = s.AIRPORT_LIST_DATA_CACHE_KEY,
              p = wx.getStorageSync(f);
            if (p && (t = p.airportList), !t) return l(null)
          }
          i = new n({
            key: r.default.aesDecrypt(u.profile.qqMapK, s.MD_K)
          }), wx.getLocation({
            type: "wgs84",
            success: function(r) {
              var n = r.latitude,
                u = r.longitude;
              i.reverseGeocoder({
                location: {
                  latitude: n,
                  longitude: u
                },
                success: function(r) {
                  console.log(r, "定位点");
                  var i = null;
                  if (r && r.result && r.result.address_component && (i = r.result.address_component.city), i) {
                    i = i.replace("市", "");
                    for (var n = 0; n < t.length; n++)
                      if (t[n] && t[n].city && t[n].city.indexOf(i) > -1) {
                        c = t[n];
                        break
                      } for (var u = 0, f = 0; f < t.length && !(t[f] && t[f].city && t[f].city.indexOf(i) > -1 && t[f].siteType && "0" != t[f].siteType && ++u >= 2); f++);
                    c && c.code ? (c.showCount = u, c.jumpType = o, e.default.set(s.LOCATION_CACHE_KEY, c, 36e5)) : l(), a(c)
                  }
                },
                fail: function(e) {
                  console.error(e), l(null)
                }
              })
            },
            fail: function(e) {
              console.error(e), l(null)
            }
          })
        }
      }))
    },
    getAirportListData: function() {
      return new Promise((function(r, o) {
        var i = s.AIRPORT_LIST_DATA_CACHE_KEY,
          n = e.default.getSync(i);
        if (n && n.airportList) return r(n);
        t.default.loadAirports({}).then((function(t) {
          var n = t.location;
          n ? (e.default.setSync(i, {
            airportList: n
          }, 72e5), r({
            airportList: n
          })) : o()
        })).catch((function(e) {
          console.error("loadAirports error", e), o(e)
        }))
      }))
    }
  },
  l = a;
exports.default = l;
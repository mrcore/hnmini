Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = r(require("../../utils/appConnection")),
  a = r(require("./URLS")),
  t = r(require("../../base/models/shoppingModel"));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = {
    intAirLowFareSearch: function(r) {
      return new Promise((function(i, n) {
        var o = {};
        r || (r = {}), o.sign = 1, o.service = "appDomain", o.path = a.default.intAirLowFareSearch, o.method = "POST", o.needToken = !0;
        var s = r.data || {};
        o.data = {};
        var c = t.default.searchRequestData;
        s.passenger = "ADT:1", c.hasChd && (s.passenger += ",CNN:1"), c.hasInf && (s.passenger += ",INF:1"), s.originDestinations = [];
        var d = c.searchAirlines[0];
        console.log(d, "airline airline"), s.originDestinations.push({
          origin: d.orgAirport.code,
          originType: 0 != d.orgAirport.siteType ? "1" : "0",
          destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
          destination: d.dstAirport.code,
          departureDate: d.depDate
        }), "RT" == c.tripType && (d = c.searchAirlines[1], s.originDestinations.push({
          origin: d.orgAirport.code,
          destination: d.dstAirport.code,
          originType: 0 != d.orgAirport.siteType ? "1" : "0",
          destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
          departureDate: d.depDate
        })), o.data.data = s, e.default.request(o).then((function(e) {
          e.success ? i(e) : n(e)
        })).catch((function(e) {
          n(e)
        }))
      }))
    },
    interPriceSearch: function(t) {
      return new Promise((function(r, i) {
        var n = {};
        t || (t = {}), n.sign = 1, n.login = !0, n.service = "appDomain", n.path = a.default.interPriceSearch, n.method = "POST";
        var o = t.data || {};
        n.data = {}, n.data.data = o, e.default.request(n).then((function(e) {
          if (e.success) {
            if (e.fareFamily)
              for (var a = 0; a < e.fareFamily.length; ++a) e.fareFamily[a].basePoints && (e.fareFamily[a].basePoints = parseInt(e.fareFamily[a].basePoints) + ""), e.fareFamily[a].qpTotal && (e.fareFamily[a].qpTotal = parseInt(e.fareFamily[a].qpTotal) + "");
            r(e)
          } else r(e)
        })).catch((function(e) {
          r(e)
        }))
      }))
    },
    checkPrice: function(t) {
      return new Promise((function(r, i) {
        var n = {};
        t || (t = {}), n.sign = 1, n.login = !0, n.service = "appDomain", n.path = a.default.checkPrice, n.method = "POST";
        var o = t.data || {};
        n.data = {}, n.data.data = o, e.default.request(n).then((function(e) {
          e.success ? r(e.data) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    createUniOrder: function(t) {
      return new Promise((function(r, i) {
        var n = {};
        t || (t = {}), n.sign = 1, n.login = !0, n.service = "appDomain", n.path = a.default.createUniOrder, n.method = "POST";
        var o = t.data || {};
        n.data = {}, n.data.data = o, e.default.request(n).then((function(e) {
          e.success ? r(e.data) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    }
  },
  n = i;
exports.default = n;
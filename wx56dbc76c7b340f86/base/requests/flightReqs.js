Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = o(require("../../utils/aireyeConnection")),
  t = o(require("../../utils/appConnection")),
  i = o(require("../../base/models/shoppingModel")),
  r = o(require("../../utils/CacheUtil")),
  n = o(require("../models/countryData")),
  a = (o(require("../../utils/loginUtils")), o(require("./URLS")));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = require("../../utils/constant"),
  c = {};

function u(e) {
  if ("I" == i.default.getSearchAirlineType(0)) {
    var t = "ADT:1";
    return e.hasChd && (t += ",CNN:1"), e.hasInf && (t += ",INF:1"), t
  }
  return "ADT:1,CNN:1,INF:1"
}
c.airLowerPriceShop = function(e) {
  var r = i.default.searchRequestData;
  return new Promise((function(i, n) {
    var a = {};
    e || (e = {}), a.sign = 1, a.service = "appDomain", a.path = "/ticket/lfs/airLowerPriceShop", a.method = "POST", a.needToken = !0;
    var o = e.data || {};
    a.data = {}, o.passenger = u(r), o.originDestinations = [];
    var s = r.searchAirlines[0];
    console.log(s, "airline airline"), o.originDestinations.push({
      origin: s.orgAirport.code,
      originType: 0 != s.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != s.dstAirport.siteType ? "1" : "0",
      destination: s.dstAirport.code,
      departureDate: s.depDate
    }), "RT" == r.tripType && (s = r.searchAirlines[1], o.originDestinations.push({
      origin: s.orgAirport.code,
      destination: s.dstAirport.code,
      originType: 0 != s.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != s.dstAirport.siteType ? "1" : "0",
      departureDate: s.depDate
    })), a.data.data = o, t.default.request(a).then((function(e) {
      e.success ? i(e) : n(e)
    })).catch((function(e) {
      n(e)
    }))
  }))
}, c.otaLowFareSearch = function(t) {
  var n = i.default.searchRequestData;
  return new Promise((function(a, o) {
    t || (t = {}), t.path = "/lfs/otaLowFareSearch", t.method = "POST", t.timeout = 5e3, r.default.set(s.LASTEST_SEARCH_REQUEST_DATA_CACHE_KEY, n), i.default.saveSearchAirportHistory();
    var c = {};
    t.data = c, c.passenger = u(n), t.scenario && (c.scenario = t.scenario, c.flightNo = t.flightNo), null != n && n.scene && (c.scene = n.scene), c.originDestinations = [];
    var d = n.searchAirlines[0];
    console.log(d, "airline airline"), c.originDestinations.push({
      origin: d.orgAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      destination: d.dstAirport.code,
      departureDate: d.depDate
    }), "RT" == n.tripType && (d = n.searchAirlines[1], c.originDestinations.push({
      origin: d.orgAirport.code,
      destination: d.dstAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      departureDate: d.depDate
    })), e.default.request(t).then((function(e) {
      e && "1000" == e.code ? a(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, c.otaAirLowFareSearch = function(e) {
  var n = i.default.searchRequestData;
  return new Promise((function(o, c) {
    var d = {};
    e || (e = {}), d.sign = 1, d.service = "appDomain", d.path = a.default.otaAirLowFareSearch, d.method = "POST", d.needToken = !0, d.data = {}, r.default.set(s.LASTEST_SEARCH_REQUEST_DATA_CACHE_KEY, n), i.default.saveSearchAirportHistory();
    var p = e.data || {};
    p.passenger = u(), null != n && n.scene && (p.scene = n.scene), p.originDestinations = [];
    var f = n.searchAirlines[0];
    p.originDestinations.push({
      origin: f.orgAirport.code,
      originType: 0 != f.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != f.dstAirport.siteType ? "1" : "0",
      destination: f.dstAirport.code,
      departureDate: f.depDate
    }), "RT" == n.tripType && (f = n.searchAirlines[1], p.originDestinations.push({
      origin: f.orgAirport.code,
      destination: f.dstAirport.code,
      originType: 0 != f.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != f.dstAirport.siteType ? "1" : "0",
      departureDate: f.depDate
    })), d.data.data = p, t.default.request(d).then((function(e) {
      e.success ? o(e.data) : c(e.data || e)
    })).catch((function(e) {
      c(e)
    }))
  }))
}, c.otaGuestRule = function(e) {
  return new Promise((function(i, r) {
    var n = {};
    e || (e = {}), n.sign = 1, n.service = "appDomain", n.path = a.default.otaGuestRule, n.method = "POST", n.needToken = !0, n.data = {};
    var o = e || {};
    n.data.data = o, t.default.request(n).then((function(e) {
      e.success && e.data ? i(e.data) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.airLowFareSearch = function(t) {
  var n = i.default.searchRequestData;
  return new Promise((function(a, o) {
    t || (t = {}), t.path = "/lfs/airLowFareSearch", t.method = "POST", t.timeout = 6e4, r.default.set(s.LASTEST_SEARCH_REQUEST_DATA_CACHE_KEY, n), i.default.saveSearchAirportHistory();
    var c = {};
    t.data = c, c.passenger = u(n), t.scenario && (c.scenario = t.scenario, c.flightNo = t.flightNo), null != n && n.scene && (c.scene = n.scene), c.originDestinations = [];
    var d = n.searchAirlines[0];
    console.log(d, "airline airline"), c.originDestinations.push({
      origin: d.orgAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      destination: d.dstAirport.code,
      departureDate: d.depDate
    }), "RT" == n.tripType && (d = n.searchAirlines[1], c.originDestinations.push({
      origin: d.orgAirport.code,
      destination: d.dstAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      departureDate: d.depDate
    })), e.default.request(t).then((function(e) {
      e && "1000" == e.code ? a(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, c.airCtLowFareSearch = function(t) {
  var n = i.default.searchRequestData;
  return new Promise((function(a, o) {
    t || (t = {}), t.path = "/lfs/airCtLowFareSearch", t.method = "POST", t.timeout = 6e4, r.default.set(s.LASTEST_SEARCH_REQUEST_DATA_CACHE_KEY, n), i.default.saveSearchAirportHistory();
    var c = {};
    t.data = c, c.passenger = u(n), null != n && n.scene && (c.scene = n.scene), c.originDestinations = [];
    var d = n.searchAirlines[0];
    console.log(d, "airline airline"), c.originDestinations.push({
      origin: d.orgAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      destination: d.dstAirport.code,
      departureDate: d.depDate
    }), "RT" == n.tripType && (d = n.searchAirlines[1], c.originDestinations.push({
      origin: d.orgAirport.code,
      destination: d.dstAirport.code,
      originType: 0 != d.orgAirport.siteType ? "1" : "0",
      destinationType: 0 != d.dstAirport.siteType ? "1" : "0",
      departureDate: d.depDate
    })), e.default.request(t).then((function(e) {
      e && "1000" == e.code ? a(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, c.rtAirLowFareSearch = function(t) {
  return new Promise((function(i, r) {
    t.path = "/lfs/airRtLowFareSearch", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.getCountryData = function() {
  return new Promise((function(e, t) {
    e({
      data: n.default
    })
  }))
}, c.airFareTrends = function(t) {
  return new Promise((function(i, r) {
    t.path = "/faretrend/airFareTrends", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.ffpPointsSimulateByRevenue = function(t) {
  return new Promise((function(i, r) {
    t.path = "/um/ffpPointsSimulateByRevenue", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.pointsSimulateByRevenue = function(e) {
  return new Promise((function(i, r) {
    var n = {};
    e || (e = {});
    var a = e.data || {};
    n.data = {}, n.data.data = a, n.service = "appDomain", n.path = "/ticket/point/pointsSimulateByRevenue", n.method = "POST", t.default.request(n).then((function(e) {
      e && e.success ? i(e.data) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.priceConfig = function(t) {
  return new Promise((function(i, r) {
    t.path = "/taxfee/priceConfig", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.interPriceSearch = function(t) {
  return new Promise((function(i, r) {
    t.path = "/lfs/interPriceSearch", t.method = "POST", t.timeout = 6e4, e.default.request(t).then((function(e) {
      if (e && "1000" == e.code) {
        if (e.fareFamily)
          for (var t = 0; t < e.fareFamily.length; ++t) e.fareFamily[t].basePoints && (e.fareFamily[t].basePoints = parseInt(e.fareFamily[t].basePoints) + ""), e.fareFamily[t].qpTotal && (e.fareFamily[t].qpTotal = parseInt(e.fareFamily[t].qpTotal) + "");
        i(e)
      } else i(e)
    })).catch((function(e) {
      i(e)
    }))
  }))
}, c.airCouponSearch = function(t) {
  return new Promise((function(i, r) {
    t.path = "/lfs/airCouponSearch", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, c.airActivitySearch = function(t) {
  return new Promise((function(i, r) {
    t.path = "/lfs/airActivitySearch", t.method = "POST", e.default.request(t).then((function(e) {
      e && "1000" == e.code ? i(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
};
var d = c;
exports.default = d;
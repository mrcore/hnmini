Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = r(require("../../utils/aireyeConnection")),
  t = r(require("../../utils/appConnection")),
  n = r(require("./URLS"));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = {
    reservationRetrieveOriginally: function(t, n) {
      return new Promise((function(r, i) {
        t.path = "/reservation/reservationRetrieve", t.method = "POST", t.login = !0, n && (t.seller = n), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? r(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    reservationRetrieve: function(e, r) {
      return new Promise((function(i, a) {
        var o = {};
        e || (e = {});
        var u = e.data || {};
        o.data = {}, o.data.data = u, o.service = "appDomain", o.path = n.default.reservationRetrieve, o.method = "POST", o.login = !0, r && (o.seller = r), t.default.request(o).then((function(e) {
          e && e.success ? i(e) : a(e)
        })).catch((function(e) {
          a(e)
        }))
      }))
    },
    reservationRetrieveTC: function(e, r) {
      return new Promise((function(i, a) {
        var o = {};
        e || (e = {});
        var u = e.data || {};
        o.data = {}, o.data.data = u, o.service = "appDomain", o.path = n.default.reservationRetrieveTC, o.method = "POST", o.login = !0, r && (o.seller = r), t.default.request(o).then((function(e) {
          e && e.success ? i(e) : a(e)
        })).catch((function(e) {
          a(e)
        }))
      }))
    },
    cancelReservation: function(t) {
      return new Promise((function(n, r) {
        t.path = "/refund/cancelReservation", t.method = "POST", t.login = !0, e.default.request(t).then((function(e) {
          e && "1000" == e.code ? n(e) : r(e)
        })).catch((function(e) {
          r(e)
        }))
      }))
    },
    payOrder: function(t) {
      return new Promise((function(n, r) {
        t.path = "/pay/payOrder", t.method = "POST", t.login = !0, e.default.request(t).then((function(e) {
          e && "1000" == e.code ? n(e) : r(e)
        })).catch((function(e) {
          r(e)
        }))
      }))
    },
    cancelOrderTips: function(t) {
      return new Promise((function(n, r) {
        t.path = "/reservation/cancelOrderTips", t.method = "POST", t.login = !0, e.default.request(t).then((function(e) {
          e && "1000" == e.code ? n(e) : r(e)
        })).catch((function(e) {
          r(e)
        }))
      }))
    }
  },
  a = i;
exports.default = a;
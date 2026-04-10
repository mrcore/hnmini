Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, n = (e = require("../../utils/aireyeConnection")) && e.__esModule ? e : {
  default: e
};
var t = {
    insuranceSearch: function(e) {
      return new Promise((function(t, u) {
        e.path = "/insurance/search", e.method = "POST", e.timeout = 3e5, n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : u(e)
        })).catch((function(e) {
          u(e)
        }))
      }))
    },
    insuranceConfirm: function(e) {
      return new Promise((function(t, u) {
        e.path = "/insurance/confirm", e.method = "POST", e.timeout = 3e5, n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : u(e)
        })).catch((function(e) {
          u(e)
        }))
      }))
    },
    insuranceRefund: function(e) {
      return new Promise((function(t, u) {
        e.path = "/refund/refundApply", e.method = "POST", e.timeout = 3e5, n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : u(e)
        })).catch((function(e) {
          u(e)
        }))
      }))
    },
    insuranceRefundOJ: function(e) {
      return new Promise((function(t, u) {
        e.path = "/insurance/refund", e.method = "POST", e.timeout = 3e5, n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : u(e)
        })).catch((function(e) {
          u(e)
        }))
      }))
    },
    calcInsurancePrice: function(e) {
      return new Promise((function(t, u) {
        e.path = "/insurance/calcPrice", e.method = "POST", e.timeout = 3e5, n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : u(e)
        })).catch((function(e) {
          u(e)
        }))
      }))
    }
  },
  u = t;
exports.default = u;
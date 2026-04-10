Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = a(require("../../utils/appConnection")),
  e = a(require("./URLS"));

function a(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var n = {
    xProductSearch: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.xProductSearch, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    xProductDetail: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.xProductDetail, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    xProductPrice: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.xProductPrice, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    xOrderDetail: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.xOrderDetail, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    xOrderRefund: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.xOrderRefund, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    generateQrCode: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.generateQrCode, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    },
    ticketRefund: function(a) {
      return new Promise((function(n, u) {
        var r = {};
        a || (a = {});
        var c = a.data || {};
        r.data = {}, r.data.data = c, r.path = e.default.ticketRefund, r.method = "POST", r.login = !0, t.default.request(r).then((function(t) {
          t && t.success ? n(t) : u(t)
        })).catch((function(t) {
          u(t)
        }))
      }))
    }
  },
  u = n;
exports.default = u;
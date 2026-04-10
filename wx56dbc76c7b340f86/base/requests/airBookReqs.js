Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../@babel/runtime/helpers/asyncToGenerator"),
  n = o(require("../../utils/aireyeConnection")),
  r = o(require("../../utils/CacheUtil"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var u = require("../../utils/constant"),
  i = {
    verifyPrice: function(e) {
      return new Promise((function(t, r) {
        e.path = "/taxfee/price", e.method = "POST", n.default.request(e).then((function(e) {
          e && "1000" == e.code ? t(e) : r(e)
        })).catch((function(e) {
          r(e)
        }))
      }))
    }
  };
i.flightBook = function() {
  var r = t(e().mark((function t(r) {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e, t) {
            r.path = "/book/flightBook", r.method = "POST", r.login = !0, r.timeout = 3e5, n.default.request(r).then((function(n) {
              n && "1000" == n.code ? e(n) : t(n)
            })).catch((function(e) {
              t(e)
            }))
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), t)
  })));
  return function(e) {
    return r.apply(this, arguments)
  }
}(), i.flightBookCheck = function(e) {
  return new Promise((function(t, r) {
    e || (e = {}), e.path = "/book/flightBookCheck", e.method = "POST", e.login = !0, e.timeout = 12e4, n.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : r(e)
    })).catch((function(e) {
      r(e)
    }))
  }))
}, i.queryAreas = function() {
  var o = t(e().mark((function t(o) {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.abrupt("return", new Promise((function(e, t) {
            var i = u.PROVINCE_LIST_DATA_CACHE_KEY,
              c = r.default.getSync(i);
            if (c && c.provinceList) return e(c.provinceList);
            o.path = "/book/queryAreas", o.method = "POST", o.login = !0, o.timeout = 3e5, n.default.request(o).then((function(n) {
              if (n && "1000" == n.code) {
                var o = n.areas || [];
                r.default.setSync(i, {
                  provinceList: o
                }, 72e5), e(o)
              } else t(n)
            })).catch((function(e) {
              t(e)
            }))
          })));
        case 1:
        case "end":
          return e.stop()
      }
    }), t)
  })));
  return function(e) {
    return o.apply(this, arguments)
  }
}();
var c = i;
exports.default = c;
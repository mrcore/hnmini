var e = function(e, t, r, o) {
    return new(r || (r = Promise))((function(n, a) {
      function c(e) {
        try {
          i(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          i(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function i(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(c, u)
      }
      i((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, o, n, a, c = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function u(a) {
      return function(u) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; c;) try {
            if (r = 1, o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) return n;
            switch (o = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return c.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                c.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = c.ops.pop(), c.trys.pop();
                continue;
              default:
                if (!(n = c.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  c = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  c.label = a[1];
                  break
                }
                if (6 === a[0] && c.label < n[1]) {
                  c.label = n[1], n = a;
                  break
                }
                if (n && c.label < n[2]) {
                  c.label = n[2], c.ops.push(a);
                  break
                }
                n[2] && c.ops.pop(), c.trys.pop();
                continue
            }
            a = t.call(e, c)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            r = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.BatchGetProductByBizUin = exports.GetShopUserInfo = exports.GetOfflineStoreInfo = exports.GetAddressInfoOfUserCenter = exports.GetWxaBasicInfo = exports.GetShopCenter = exports.GetUserCenter = exports.ReportOrderPayDetail = exports.WxaProductCommReport = exports.Report = void 0;
var r = require("./index"),
  o = require("../base/cacheData");
exports.Report = function(e) {
  return r.default({
    reqData: {
      method: "Report",
      query: e
    }
  })
};
exports.WxaProductCommReport = function(e) {
  return r.default({
    reqData: {
      method: "WxaProductCommReport",
      query: e
    }
  })
};
exports.ReportOrderPayDetail = function(e) {
  return r.default({
    reqData: {
      method: "WqueueReport",
      query: e
    }
  })
};
exports.GetUserCenter = function() {
  try {
    var e = o.getCacheData("GetUserCenter");
    if (0 === e.ret) return Promise.resolve(e.data)
  } catch (e) {
    console.error(Error)
  }
  return r.default({
    reqData: {
      method: "GetUserCenter"
    },
    options: {
      cache: !0
    }
  })
};
exports.GetShopCenter = function(e) {
  try {
    if (!e) {
      var t = o.getCacheData("GetShopCenter");
      if (0 === t.ret) return Promise.resolve(t.data)
    }
  } catch (e) {
    console.error(Error)
  }
  return r.default({
    reqData: {
      method: "GetShopCenter",
      query: e
    },
    options: {
      cache: !0
    }
  })
};
exports.GetWxaBasicInfo = function() {
  try {
    var e = o.getCacheData("GetWxaBasicInfo");
    if (0 === e.ret) return Promise.resolve(e.data)
  } catch (e) {
    console.error(Error)
  }
  return r.default({
    reqData: {
      method: "GetWxaBasicInfo"
    },
    options: {
      cache: !0,
      cacheTime: 2592e3
    }
  })
};
exports.GetAddressInfoOfUserCenter = function() {
  try {
    var e = o.getCacheData("GetAddressInfoOfUserCenter");
    if (0 === e.ret) return Promise.resolve(e.data)
  } catch (e) {
    console.error(Error)
  }
  return r.default({
    reqData: {
      method: "GetAddressInfoOfUserCenter"
    },
    options: {
      cache: !0,
      cacheTime: 300
    }
  })
};
exports.GetOfflineStoreInfo = function() {
  try {
    var e = o.getCacheData("GetOfflineStoreInfo");
    if (0 === e.ret) return Promise.resolve(e.data)
  } catch (e) {
    console.error(Error)
  }
  return r.default({
    reqData: {
      method: "GetOfflineStoreInfo"
    },
    options: {
      cache: !0,
      cacheTime: 600
    }
  })
};
exports.GetShopUserInfo = function(e) {
  return r.default({
    reqData: {
      method: "GetShopUserInfo",
      query: e
    }
  })
};
exports.BatchGetProductByBizUin = function(o) {
  return e(void 0, void 0, void 0, (function() {
    var e;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return [4, r.default({
            reqData: {
              method: "BatchGetProductByBizUin",
              query: o
            }
          })];
        case 1:
          return 0 === (e = t.sent()).errcode && e.products && e.products.length > 0 && (e.products = e.products.filter((function(e) {
            return !e.info.componentUin || "3906305647" !== e.info.componentUin
          }))), [2, e]
      }
    }))
  }))
};
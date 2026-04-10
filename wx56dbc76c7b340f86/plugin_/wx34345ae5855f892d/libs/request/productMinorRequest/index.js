Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../base/commonOperateWXData"),
  a = require("../base/cacheData"),
  c = require("../base/utils/checkIsRealSuccess");
exports.default = function(t) {
  var r = t.options,
    o = t.reqData,
    n = r && r.reTry ? r.reTry : 0,
    s = r && r.cache || !1,
    u = r && r.cacheTime ? r.cacheTime : 3600,
    i = o.method,
    h = o.query;
  return new Promise((function(t, r) {
    ! function o() {
      e.default({
        apiName: "ProductMinor",
        method: i,
        query: h
      }).then((function(e) {
        s && c.default(i, e) && a.setCacheData(i, e, u), t(e)
      })).catch((function(e) {
        if (0 === n) {
          if (s) try {
            var c = a.getCacheData(i);
            0 === c.ret && t(c.data), console.warn("Get " + i + " cache success", c)
          } catch (e) {
            console.warn("Get " + i + " cache failed", e)
          }
          r(e)
        } else console.warn("[CGI] ReTry " + n, i, h, e), n--, o()
      }))
    }()
  }))
};
var e = require("../@babel/runtime/helpers/typeof"),
  o = function() {
    return (o = Object.assign || function(e) {
      for (var o, r = 1, t = arguments.length; r < t; r++)
        for (var c in o = arguments[r]) Object.prototype.hasOwnProperty.call(o, c) && (e[c] = o[c]);
      return e
    }).apply(this, arguments)
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.hijackAllWxAPI = exports.hijackNecessaryAPI = void 0;
var r = require("./reporter"),
  t = ["canIUse", "nextTick", "reportMonitor", "reportAnalytics", "createWorker"],
  c = ["getFileInfo", "setStorage"],
  n = ["getStorage", "getStorageSync"],
  a = ["reLaunch", "redirectTo", "navigateTo", "navigateBack"],
  i = /^[-+a-zA-Z0-9]+:\/\//;
exports.hijackNecessaryAPI = function() {
  console.log("hijackNecessaryAPI");
  for (var e = function(e) {
      var t = wx[e];
      wx[e] = function(c) {
        console.log("[hijackWxAPI]-" + e + " origin args", c);
        var n = c || {},
          a = n.url,
          s = n.success,
          l = n.fail,
          u = n.complete;
        if (i.test(a)) {
          var f = a.split("?")[0],
            p = a.split("?")[1];
          console.log("[RoutePath]", f, p)
        }
        return new Promise((function(n, a) {
          var i, f = o({}, c);
          f.success = function(o) {
            void 0 === o && (o = {}), console.log("[hijackWxAPI] " + e + " run success"), s && s(o), n(o)
          }, f.fail = function(o) {
            void 0 === o && (o = {}), console.log("[hijackWxAPI] " + e + " run failed");
            var t = Date.now() - i;
            try {
              l && l(o), r.reporter.addReport({
                event_name: "hijackWxApiFail",
                key: "apiFail",
                ext_key: e,
                detail: {
                  data: {
                    api: e,
                    costTime: t + "ms",
                    errmsg: o
                  }
                }
              }), r.reporter.send(), a(o)
            } catch (o) {
              var c = "[Promise exception]API " + e + " fail reject: " + o;
              throw console.error(c), o
            }
          }, f.complete = function(o) {
            void 0 === o && (o = {});
            var t = Date.now() - i;
            u && u(o), r.reporterExtra.addReport({
              event_name: "api_performance",
              key: "usedTime",
              ext_key: e,
              usedtime: t,
              detail: {
                api: e,
                costTime: t + "ms"
              }
            }), r.reporterExtra.send(), console.debug("API " + e + " cost:", t + "ms")
          }, i = Date.now();
          try {
            console.log("[hijackWxAPI]-" + e + " wraped args", f), t.apply(wx, [f])
          } catch (o) {
            console.error("API " + e + " exception:", o)
          }
        }))
      }
    }, t = 0, c = a; t < c.length; t++) {
    e(c[t])
  }
};
exports.hijackAllWxAPI = function(r) {
  console.log("----------hijackWxAPI-----------"), Object.keys(r).forEach((function(a) {
    var i = r[a];
    t.indexOf(a) > -1 || /^on|off|\w+Sync|create\w+Context|get\w+Manager$/.test(a) ? r[a] = function(e) {
      try {
        return i.apply(r, [e])
      } catch (e) {
        return console.error("API " + a + " exception:", e), e
      }
    } : r[a] = function(r) {
      return new Promise((function(t, s) {
        var l, u;
        console.log("[hijackWxAPI] args", r), u.success = function(o) {
          void 0 === o && (o = {}), -1 === c.indexOf(a) && console.debug("API " + a + " success:", o), ["login"].indexOf(a) > -1 && console.debug("API " + a + " success resolve:", e(t), t), console.log("[hijackWxAPI] " + a + " run success"), t(o)
        }, u.fail = function(r) {
          void 0 === r && (r = {}), console.log("[hijackWxAPI] " + a + " run failed"), -1 === a.indexOf("Storage") && console.error("API " + a + " fail:", r), ["login"].indexOf(a) > -1 && console.debug("API " + a + " fail reject:", e(s), s);
          var t = r.errMsg || "";
          if (-1 === n.indexOf(a) && -1 === t.indexOf("cancel")) {
            var c = Date.now() - l,
              i = o({}, u);
            delete i.success, delete i.fail, delete i.complete, console.log(c)
          }
          try {
            s(r)
          } catch (e) {
            var f = "[Promise exception]API " + a + " fail reject: " + e;
            throw console.error(f), e
          }
        }, u.complete = function() {
          -1 === c.indexOf(a) && console.debug("[API " + a + "] complete costTime:", Date.now() - l)
        }, l = Date.now();
        try {
          i(u)
        } catch (e) {
          console.error("API " + a + " exception:", e)
        }
      }))
    }
  }))
};
var e = function() {
    return (e = Object.assign || function(e) {
      for (var r, t = 1, a = arguments.length; t < a; t++)
        for (var o in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, o) && (e[o] = r[o]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, r, t, a) {
    return new(t || (t = Promise))((function(o, n) {
      function i(e) {
        try {
          u(a.next(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        try {
          u(a.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function u(e) {
        var r;
        e.done ? o(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(i, c)
      }
      u((a = a.apply(e, r || [])).next())
    }))
  },
  t = function(e, r) {
    var t, a, o, n, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function c(n) {
      return function(c) {
        return function(n) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, a && (o = 2 & n[0] ? a.return : n[0] ? a.throw || ((o = a.return) && o.call(a), 0) : a.next) && !(o = o.call(a, n[1])).done) return o;
            switch (a = 0, o && (n = [2 & n[0], o.value]), n[0]) {
              case 0:
              case 1:
                o = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, a = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!o || n[1] > o[0] && n[1] < o[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < o[1]) {
                  i.label = o[1], o = n;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(n);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = r.call(e, i)
          } catch (e) {
            n = [6, e], a = 0
          } finally {
            t = o = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("../../util"),
  o = require("./report/reportToClickStream"),
  n = require("./report/reportToCube"),
  i = require("./getHardcodeBizuin"),
  c = require("./getRealAppId"),
  u = require("./getSceneInfo"),
  s = require("./utils/checkIsRealSuccess"),
  l = ["ProductLogic"],
  d = function(o) {
    return r(void 0, void 0, void 0, (function() {
      var r, n, s, d, f;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return r = i.default(), n = c.default(o.query), l.indexOf(o.apiName) > -1 ? [4, u.default()] : [3, 2];
          case 1:
            return d = t.sent(), [3, 3];
          case 2:
            d = {}, t.label = 3;
          case 3:
            return s = d, f = e(e(e({
              method: o.method,
              data: ""
            }, s), r), n), o.query && (f.data = JSON.stringify(a.convertToUnderscoreKey(o.query))), [2, f]
        }
      }))
    }))
  },
  f = function(e) {
    var r, t;
    return void 0 !== e.errcode ? e.errcode : (null == e ? void 0 : e.base_resp) && void 0 !== (null === (r = null == e ? void 0 : e.base_resp) || void 0 === r ? void 0 : r.errcode) ? null === (t = null == e ? void 0 : e.base_resp) || void 0 === t ? void 0 : t.errcode : void 0 !== e.errCode ? e.errCode : -111
  },
  p = 0;
exports.default = function(i) {
  return r(void 0, void 0, void 0, (function() {
    var r, c, u, l;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return r = i.method, [4, d(i)];
        case 1:
          return c = t.sent(), u = ++p, l = {
            apiName: i.apiName,
            reqData: c,
            requestInQueue: !1
          }, console.log("%c [CGI] OperateWXData ReqData", "color:green", "#" + u, l), [2, new Promise((function(t, d) {
            var p = (new Date).getTime(),
              v = e(e({}, l), {
                success: function(e) {
                  var l = (new Date).getTime() - p,
                    d = e,
                    v = "";
                  console.log("[CGI] RequestWXData Response Success", "#" + u, i.method, d);
                  try {
                    e.respData && e.respData.data && (d = Object.assign(d, JSON.parse(e.respData.data)));
                    var m = f(d);
                    console.log("getRespErrcode errcode", m);
                    var h = a.convertToCamelCaseKey(d);
                    v = s.default(r, h) ? "cgiSuccess" : "cgiErrcode", n.default({
                      key: v,
                      reqData: c,
                      respData: {},
                      usedTime: l,
                      errcode: m
                    }), o.default(i.method, {
                      interfaceName: i.method + "_FE",
                      errcode: m,
                      errmsg: d.errmsg || "",
                      extParam: JSON.stringify({
                        reqData: c,
                        resp: d
                      }),
                      costTime: l
                    }), t(h)
                  } catch (r) {
                    console.error("[CGI] RequestWXData Error", "#" + u, c, e), n.default({
                      key: v,
                      reqData: c,
                      respData: {},
                      usedTime: l,
                      errcode: -111
                    }), t(d)
                  }
                },
                fail: function(e) {
                  console.warn("[CGI] RequestWXData Fail", "#" + u, c, e), d(e);
                  var t = (new Date).getTime() - p,
                    a = f(e);
                  n.default({
                    key: "cgiFail",
                    reqData: c,
                    respData: e,
                    usedTime: t,
                    errcode: a
                  }), o.default(r, {
                    interfaceName: r + "_FE",
                    errcode: a,
                    errmsg: e.errMsg || "",
                    extParam: JSON.stringify({
                      reqData: c,
                      res: e
                    }),
                    costTime: t
                  })
                },
                complete: function() {
                  console.info("[CGI] RequestWXData Complete", "#" + u, c), wx.hideNavigationBarLoading()
                }
              });
            wx.operateWXData(v)
          }))]
      }
    }))
  }))
};
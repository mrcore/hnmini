var e = require("../../../@babel/runtime/helpers/typeof"),
  r = function() {
    return (r = Object.assign || function(e) {
      for (var r, t = 1, a = arguments.length; t < a; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, r, t, a) {
    return new(t || (t = Promise))((function(n, o) {
      function i(e) {
        try {
          s(a.next(e))
        } catch (e) {
          o(e)
        }
      }

      function c(e) {
        try {
          s(a.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        var r;
        e.done ? n(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(i, c)
      }
      s((a = a.apply(e, r || [])).next())
    }))
  },
  a = function(e, r) {
    var t, a, n, o, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function c(o) {
      return function(c) {
        return function(o) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, a && (n = 2 & o[0] ? a.return : o[0] ? a.throw || ((n = a.return) && n.call(a), 0) : a.next) && !(n = n.call(a, o[1])).done) return n;
            switch (a = 0, n && (o = [2 & o[0], n.value]), o[0]) {
              case 0:
              case 1:
                n = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, a = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!n || o[1] > n[0] && o[1] < n[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < n[1]) {
                  i.label = n[1], n = o;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(o);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = r.call(e, i)
          } catch (e) {
            o = [6, e], a = 0
          } finally {
            t = n = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("./requestBaseInfo"),
  o = require("../../cgiErrcode"),
  i = require("../../reporter"),
  c = require("../../logger/index"),
  s = require("../../util"),
  u = require("./checkCanStartRequest"),
  l = require("./reportClickStream"),
  d = require("../../realAppIdInfo"),
  f = require("./config/requestBaseConfig"),
  p = require("../../../config/buildConfig"),
  v = o.cgiErrcodeMap,
  g = 0,
  y = function(e) {
    var r = e.reqData,
      t = r.scene_note,
      a = r.request_id || "",
      n = r.mini_scene,
      o = r.method;
    f.ignoreReportCgi.includes(o) || (i.reporter.addReport({
      event_name: "operateWXData",
      key: e.key,
      ext_key: o,
      err_code: e.errcode,
      ext_key2: "" + a,
      ext_key3: t,
      scene: n,
      usedtime: e.usedTime,
      detail: e.respData,
      detail2: r
    }), i.reporter.send())
  },
  m = function(e, r) {
    f.clickStreamReportCgis.includes(e) && l.default(r)
  },
  h = function(o, i) {
    return t(void 0, void 0, void 0, (function() {
      var c, u, l, h;
      return a(this, (function(q) {
        switch (q.label) {
          case 0:
            return c = -1 !== f.cacheList.indexOf(o), u = ++g, [4, t(void 0, void 0, void 0, (function() {
              var e, r;
              return a(this, (function(t) {
                switch (t.label) {
                  case 0:
                    return [4, n.default.getSceneInfo()];
                  case 1:
                    return e = t.sent(), [2, {
                      scene_note: (r = e.sceneInfo).sceneNote,
                      mini_scene: r.scene,
                      request_id: r.requestId
                    }]
                }
              }))
            }))];
          case 1:
            return l = q.sent(), h = r({
              method: o,
              data: ""
            }, l), "develop" === p.default.env && (p.default.fakeAppuin || p.default.fakeAppid) && (p.default.fakeAppuin && (h.fake_appuin = p.default.fakeAppuin), p.default.fakeAppid && (h.fake_appid = p.default.fakeAppid)), (null == i ? void 0 : i.realAppid) && !d.default.getRealAppid() && d.default.setRealAppid(null == i ? void 0 : i.realAppid), h.real_appid = d.default.getRealAppid(), i && (h.data = JSON.stringify(s.convertToUnderscoreKey(i))), console.log("%c [CGI] OperateWXData ReqData", "color:green", "#" + u, h), [2, new Promise((function(r, t) {
              var a = (new Date).getTime(),
                n = function(r, n) {
                  ! function(r) {
                    var t = r.reject,
                      a = r.method,
                      n = r.requestData,
                      o = r.seq,
                      i = r.reportData,
                      c = r.err;
                    console.warn("[CGI] RequestWXData Fail", "#" + o, a, n, c, i);
                    var s = i.errcode;
                    c && "object" === e(c) ? c.errcode || (c.errcode = s) : c = {
                      errcode: s
                    }, t(c)
                  }({
                    reject: t,
                    startTime: a,
                    method: o,
                    requestData: i,
                    seq: u,
                    err: r,
                    reportData: n
                  })
                },
                l = {
                  apiName: "ProductLogic",
                  reqData: h,
                  requestInQueue: !1,
                  currenTime: 0,
                  success: function(e) {
                    var t, n = (new Date).getTime() - a,
                      i = e;
                    e.respData && e.respData.data && (i = Object.assign(i, JSON.parse(e.respData.data)));
                    var l = s.convertToCamelCaseKey(i),
                      d = 0 === i.errcode || v[o] && v[o].includes(i.errcode) || v[o] && i.base_resp && v[o].includes(i.base_resp.errcode);
                    console.log("[CGI] RequestWXData Response", "#" + u, o, i);
                    var p = void 0 !== (null == i ? void 0 : i.errcode) ? null == i ? void 0 : i.errcode : null === (t = null == i ? void 0 : i.base_resp) || void 0 === t ? void 0 : t.errcode,
                      g = "cgiSuccess";
                    if (f.ignoreList.includes(o) || d || i.base_resp && 0 === i.base_resp.errcode) {
                      console.log("[CGI] RequestWXData Response errcode=0", "#" + u, o, i);
                      try {
                        c && (console.log("写入缓存 [" + o + "]", l), wx.setStorageSync(o, l))
                      } catch (e) {
                        console.log("Set " + o + " cache failed", e)
                      } finally {
                        r(l)
                      }
                    } else console.log("[CGI] RequestWXData Response errcode!=0", "#" + u, o, i), g = "cgiErrcode", r(l);
                    y({
                      key: g,
                      reqData: h,
                      respData: {},
                      usedTime: n,
                      errcode: void 0 !== (null == i ? void 0 : i.errcode) ? p : -111
                    }), m(o, {
                      interfaceName: o + "_FE",
                      errcode: void 0 !== (null == i ? void 0 : i.errcode) ? p : -111,
                      errmsg: i.errmsg || "",
                      extParam: JSON.stringify({
                        reqData: h,
                        resp: i
                      }),
                      costTime: n
                    })
                  },
                  fail: function(e) {
                    console.warn("请求失败->进入fail回调", e);
                    var r = s.convertToCamelCaseKey(e),
                      t = (new Date).getTime() - a;
                    return y({
                      key: "cgiFail",
                      reqData: h,
                      respData: r,
                      usedTime: t,
                      errcode: r.errCode || void 0
                    }), m(o, {
                      interfaceName: o + "_FE",
                      errcode: void 0 === e.errCode ? e.errCode : -111,
                      errmsg: e.errMsg || "",
                      extParam: JSON.stringify({
                        reqData: h,
                        res: e
                      }),
                      costTime: t
                    }), n(r, {
                      errcode: r.errCode || -1,
                      method: o
                    })
                  },
                  complete: function() {
                    console.debug("[CGI] RequestWXData Complete", "#" + u), wx.hideNavigationBarLoading()
                  }
                };
              wx.operateWXData(l)
            }))]
        }
      }))
    }))
  };
exports.default = function(e, r, t) {
  if (!u.default(e)) return c.default.log("---HAS NOT INIT PLUGIN, FAIL START REQUEST---"), i.reporter.addReport({
    event_name: "NotInitPlugin",
    key: "catchError",
    ext_key: e
  }), i.reporter.send(), Promise.reject(new Error("Has not init plugin"));
  var a = t && t.reTry ? t.reTry : 0,
    n = -1 !== f.cacheList.indexOf(e);
  return new Promise((function(t, o) {
    ! function i() {
      h(e, r).then(t).catch((function(c) {
        if (0 === a)
          if (n) try {
            var s = wx.getStorageSync(e);
            console.warn("Get " + e + " cache success", s), t(s)
          } catch (r) {
            console.warn("Get " + e + " cache failed", r)
          } else o(c);
          else console.warn("[CGI] ReTry " + a, e, r, c), a--, i()
      }))
    }()
  }))
};
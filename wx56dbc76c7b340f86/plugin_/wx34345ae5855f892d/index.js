require("./@babel/runtime/helpers/Arrayincludes");
var e = require("./@babel/runtime/helpers/typeof"),
  t = function() {
    return (t = Object.assign || function(e) {
      for (var t, n = 1, r = arguments.length; n < r; n++)
        for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  n = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, a) {
      function i(e) {
        try {
          l(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          l(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function l(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, u)
      }
      l((r = r.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var n, r, o, a, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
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
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, r && (o = 2 & a[0] ? r.return : a[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, a[1])).done) return o;
            switch (r = 0, o && (a = [2 & a[0], o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, r = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < o[1]) {
                  i.label = o[1], o = a;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(a);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
          } finally {
            n = o = 0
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
});
var o = require("./libs/eventCenter"),
  a = require("./libs/actionReport/commonReport"),
  i = require("./libs/appWx"),
  u = require("./libs/reporter"),
  l = require("./libs/hijack"),
  s = require("./libs/api"),
  c = require("./config/global"),
  f = require("./libs/logger/index"),
  d = require("./libs/appInfo"),
  p = require("./libs/constant"),
  g = require("./libs/appInfo"),
  h = require("./config/pluginDevConfig");
require("./stores/index");
var b = require("./libs/request/base/requestBaseInfo"),
  y = require("@tencent/wxa-ui-report"),
  v = require("./libs/updateManager/index"),
  m = require("./libs/request/productMinorRequest/cgi"),
  S = require("./viewModels/offlineVM");
o.default.create("onReachBottom"), o.default.create("onPageScroll");
n(void 0, void 0, void 0, (function() {
  var e, t, n, o;
  return r(this, (function(r) {
    switch (r.label) {
      case 0:
        return r.trys.push([0, 2, , 3]), [4, m.GetWxaBasicInfo()];
      case 1:
        return 0 !== (e = r.sent()).errcode ? (u.reporter.addReport({
          event_name: "getWxaBasicInfoError",
          key: "errcode",
          errcode: e.errcode,
          detail: {
            errcode: e.errcode
          }
        }), u.reporter.send()) : (wx.setStorageSync(p.cacheKey.APP_INFO, e), d.default.setAppInfo(e), console.log("AppInfo", d.default)), t = wx.getAccountInfoSync(), f.default.log(">>>minishop-plugin-version:", null === (o = null == t ? void 0 : t.plugin) || void 0 === o ? void 0 : o.version), [3, 3];
      case 2:
        return n = r.sent(), console.log("getAppInfoError", n), [3, 3];
      case 3:
        return [2]
    }
  }))
})), s.hijackNecessaryAPI(), console.log("hijack Page: plugin-index.js", Page), console.log("init user behavior reporter"), y.initLogger({
  bizId: 4433,
  isPlugin: !0
}), module.exports = {
  initApp: function(e, o) {
    return n(this, void 0, void 0, (function() {
      var n, u, s, d;
      return r(this, (function(r) {
        return console.log("执行时机initApp", S.default.isShowOfflinePage(), S.default.isShowOfflineBlock()), i.default.setAppWx(o), n = g.default.initPlugin(e, o), f.default.log(">>>>>hasInitPlugin", n), h.default.isDecoration && (u = o.getUpdateManager(), c.default.updateManager = u, u.onUpdateReady((function() {
          c.default.isUpdateReady = !0, f.default.log("[app updateManager] >>>UpdateReady")
        })), u.onUpdateFailed((function() {
          f.default.log("[app updateManager] >>>UpdateFailed")
        }))), n ? (function(e, n) {
          l.default(e, "onShow", (function(n) {
            return function(r) {
              b.default.init(), r.shareTicket && wx.setStorageSync("shareTicket", r.shareTicket);
              var o = JSON.parse(JSON.stringify(r));
              if (a.default.rememberContext) wx.nextTick((function() {
                a.default.rememberContext = !1
              }));
              else {
                a.default.startTimer();
                var i = wx.getEnterOptionsSync().referrerInfo || "{}";
                try {
                  (0, require("/__wx__/plugin-private-api").getInnerEnterOptions)({
                    success: function(e) {
                      f.default.log("[getInnerEnterOptions]", e.scene);
                      var n = e.sessionid || e.sessionId || "";
                      n !== a.default.innerOptions.sessionId && (console.log("[getInnerEnterOptions]", n, a.default.innerOptions.sessionId), a.default.reset(), e.nativeExtraData ? void 0 === e.nativeExtraData.isPreRender || 0 === e.nativeExtraData.isPreRender ? (a.default.setInnerOptions(t(t({}, e.options), e)), b.default.setSceneNote(t(t({}, e.options), e)), a.default.setIsPreRender(!1)) : a.default.setIsPreRender(!0) : (a.default.setInnerOptions(t(t({}, e.options), e)), b.default.setSceneNote(t(t({}, e.options), e)), a.default.setIsPreRender(!1)))
                    },
                    fail: function() {
                      throw new Error
                    },
                    complete: function() {
                      a.default.setSessionParams({
                        referrerInfo: i
                      })
                    }
                  })
                } catch (e) {
                  a.default.reset(), a.default.setInnerOptions(Object.assign(r, {
                    sessionId: a.default.genSessionId()
                  })), a.default.setSessionParams({
                    referrerInfo: i
                  })
                }
                f.default.log("[getEnterOptionsSync]", wx.getEnterOptionsSync())
              }
              n.call(e, o)
            }
          }))
        }(e), function(e) {
          l.default(e, "onHide", (function(t) {
            return function() {
              t.call(e)
            }
          }))
        }(e), function(e, t) {
          t.loadFontFace.call(e, {
            family: "bitstream vera serif bold",
            global: !0,
            scopes: ["webview", "native"],
            source: 'url("https://res.wx.qq.com/a/wx_fed/cdn_libs/res/WeChatSans/1.1.0/WeChatSansSS-Regular.ttf")'
          }), t.loadFontFace.call(e, {
            family: "WeChatSansStd-Regular",
            global: !0,
            scopes: ["webview", "native"],
            source: 'url("https://res.wx.qq.com/a/wx_fed/cdn_libs/res/WeChatSans/1.1.0/WeChatSansStd-Regular.ttf")'
          })
        }(e, o), s = o.getStorageSync("customSetDebug"), Number(s) > 0 && (d = o.getStorageSync("setDebug") || !1, o.setEnableDebug({
          enableDebug: d,
          fail: function(e) {
            f.default.log("setEnableDebug fail", e), f.default.log("setEnableDebug fail", d)
          }
        }), o.setStorageSync("customSetDebug", s - 1)), [2]) : [2]
      }))
    }))
  },
  initPage: function(e) {
    f.default.log("[page options] " + JSON.stringify(e.options)), a.default.setSessionParams(e.options),
      function(e) {
        l.default(e, "onReachBottom", (function(t) {
          return function(n) {
            o.default.trigger("onReachBottom"), t && t.call(e, n)
          }
        }))
      }(e),
      function(e) {
        l.default(e, "onPageScroll", (function(t) {
          return function(n) {
            o.default.trigger("onPageScroll", -1, n), t && t.call(e, n)
          }
        }))
      }(e)
  },
  initHomePath: function(e) {
    c.default.backHomePath = e
  },
  initProductDetailShare: function(e) {
    e && (!1 === e.showProductDetailShare && (h.default.showProductDetailShare = !1), "function" == typeof e.productDetailShareCb && (h.default.productDetailShareCb = e.productDetailShareCb))
  },
  getPluginVerInfo: v.default,
  setProductDetailShare: function(e) {
    e && (!1 === e.showShareBtn && (h.default.showProductDetailShare = !1), "function" == typeof e.cb && (h.default.productDetailShareCb = e.cb))
  },
  getProductDetailShare: function(e) {
    var t = function() {
      var t = a.default.sessionParams.queryId;
      if (t && -1 !== t.indexOf("pages/productDetail/productDetail")) {
        var n = ["productId", "componentExtraData"],
          r = "";
        t.substring(t.indexOf("?") + 1).split("&").forEach((function(e) {
          var t = e.split("="),
            o = t[0],
            a = t[1];
          n.includes(o) && (r += "&" + o + "=" + a)
        })), "function" == typeof e.success && e.success({
          path: "__plugin__/wx34345ae5855f892d/pages/productDetail/productDetail?" + r.substring(1)
        })
      } else "function" == typeof e.fail && e.fail("no available path");
      "function" == typeof e.complete && e.complete()
    };
    a.default.hasGetInnerOptions ? t() : a.default.addInnerOptionsCbs(t)
  },
  errorReport: function(e) {
    try {
      var t, n = /^wx(?=.*\d)(?=.*[a-z])[\da-z]{16}$/,
        r = JSON.stringify(e),
        o = r.search("plugin-private://"),
        a = r.search("__plugin__/"),
        i = "wx34345ae5855f892d";
      if (o > -1) i = (t = r.substring(o + 17, o + 17 + 18)).match(n) ? t : "wx34345ae5855f892d";
      if (a > -1) i = (t = r.substring(o + 11, o + 11 + 18)).match(n) ? t : "wx34345ae5855f892d";
      f.default.log("[badjs]", i);
      var l = "";
      if ("string" == typeof e) l = e.split("\n")[2] || "";
      u.reporter.addReport({
        event_name: "badjs",
        key: "catchError",
        ext_key: i,
        ext_key2: l,
        detail: e
      }), u.reporter.send()
    } catch (e) {
      console.error(e)
    }
  },
  initPluginDevMode: function(e) {
    h.default.showCategoryTab = e
  },
  isDecorationPlugin: function(e) {
    h.default.isDecoration = e
  },
  usingDecoration: function(t) {
    var n;
    f.default.log(">>>>>usingDecoration config raw", t), !(n = t) || "object" !== e(n) && "function" != typeof n || "function" != typeof n.then ? (t.hasOwnProperty("home") && t.hasOwnProperty("category") && (h.default.decorationPage = t), f.default.log(">>>>>usingDecoration config static", t)) : (h.default.decorationPage = t, h.default.isAsync = !0, f.default.log(">>>>>usingDecoration config async", t))
  },
  reportMemoryWarning: function(e) {
    u.reporter.addReport({
      event_name: "memory_warning",
      key: "performance",
      detail: {
        data: {
          detail: "onMemoryWarning, the level is " + JSON.stringify(e)
        }
      }
    }), u.reporter.send()
  },
  perFormanceInit: function(e) {
    var t = e;
    return function(e) {
      var n, r = e.onLoad,
        o = e.onReady;
      return e.onLoad = function(e) {
        n = Date.now(), r && r.apply(t, [e])
      }, e.onReady = function(e) {
        var r = Date.now() - n;
        o && o.apply(t, [e]), u.reporter.addReport({
          event_name: "page_firstPaint",
          key: "performance",
          page: "home",
          detail: {
            costTime: r + "ms"
          }
        }), u.reporter.send(), console.log("[" + a.default.getPath()[1] + "-首屏加载耗时：]", r + "ms")
      }, t(e)
    }
  },
  pluginVersionReport: function(e) {
    c.default.livePlayerVersion = e, u.reporter.addReport({
      event_name: "livePlayerVersion",
      key: e,
      page: "home",
      detail: {
        livePlayerVersion: e
      }
    }), u.reporter.send()
  },
  reportToCubeForMiniProgram: function(e) {
    u.reporter.addReport(t({
      event_name: "miniProgramReport"
    }, e)), u.reporter.send()
  },
  EventCenter: o.default
};
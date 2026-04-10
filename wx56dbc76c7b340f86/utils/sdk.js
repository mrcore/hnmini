var e = require("../@babel/runtime/helpers/assertThisInitialized");
require("../@babel/runtime/helpers/Arrayincludes"), require("../@babel/runtime/helpers/Objectentries");
var t = require("../@babel/runtime/helpers/get"),
  n = require("../@babel/runtime/helpers/getPrototypeOf"),
  i = require("../@babel/runtime/helpers/inherits"),
  o = require("../@babel/runtime/helpers/createSuper"),
  r = require("../@babel/runtime/helpers/classCallCheck"),
  s = require("../@babel/runtime/helpers/createClass"),
  a = require("../@babel/runtime/helpers/toConsumableArray"),
  u = require("../@babel/runtime/helpers/defineProperty");
require("../@babel/runtime/helpers/Objectvalues");
var c = require("../@babel/runtime/helpers/slicedToArray"),
  g = require("../@babel/runtime/helpers/typeof"),
  l = require("../@babel/runtime/helpers/createForOfIteratorHelper");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var h = {
    devVer: 1,
    guid: function() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(e) {
        var t = 16 * Math.random() | 0;
        return ("x" == e ? t : 3 & t | 8).toString(16)
      }))
    },
    getScreenHeight: function(e) {
      return e.pixelRatio ? Math.round(e.screenHeight * e.pixelRatio) : e.screenHeight
    },
    getScreenWidth: function(e) {
      return e.pixelRatio ? Math.round(e.screenWidth * e.pixelRatio) : e.screenWidth
    },
    getOS: function(e) {
      if (e) {
        var t = e.toLowerCase();
        return -1 != t.indexOf("android") ? "".concat(gioGlobal.platformConfig.name, "-Android") : -1 != t.indexOf("ios") ? "".concat(gioGlobal.platformConfig.name, "-iOS") : e
      }
    },
    getOSV: function(e) {
      return "".concat(gioGlobal.platformConfig.name, " ").concat(e)
    },
    isEmpty: function(e) {
      for (var t in e)
        if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
      return !0
    },
    compareVersion: function(e, t) {
      e = e.split("."), t = t.split(".");
      for (var n = Math.max(e.length, t.length); n > e.length;) e.push("0");
      for (; n > t.length;) t.push("0");
      for (var i = 0; n > i; i++) {
        var o = parseInt(e[i]),
          r = parseInt(t[i]);
        if (o > r) return 1;
        if (r > o) return -1
      }
      return 0
    },
    queryParse: function(e) {
      var t = {};
      if (e) {
        var n, i = e.split("&"),
          o = l(i);
        try {
          for (o.s(); !(n = o.n()).done;) {
            var r = n.value.split("="),
              s = r.length;
            2 == s ? t[r[0]] = r[1] : 1 == s && r[0] && (t[r[0]] = "")
          }
        } catch (e) {
          o.e(e)
        } finally {
          o.f()
        }
      }
      return t
    },
    queryStringify: function(e) {
      for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
      return Object.keys(e).filter((function(e) {
        return !n || !n.includes(e)
      })).map((function(t) {
        return "".concat(t, "=").concat(e[t])
      })).join("&")
    },
    clearShareQuery: function(e) {
      if (e) {
        var t = h.queryParse(e);
        return delete t.shareId, delete t.contentType, h.queryStringify(t)
      }
    }
  },
  f = function() {
    var e = gioGlobal.vdsConfig.taro;
    return !(!e.vue && (e && e.taro && (e = e.taro), !e || e.createApp || !document.getElementById))
  },
  p = function(e) {
    return e.replace(e[0], e[0].toLowerCase())
  },
  d = function(e, t) {
    if (!e) return e;
    for (var n = t.split("."), i = e[n.shift()], o = 0, r = n.length; r > o; o++) {
      var s = n.shift();
      if (!i) return i;
      i = i[s]
    }
    return i
  },
  v = function(e) {
    var t = {
      eventId: void 0,
      properties: {}
    };
    try {
      if (e.hasOwnProperty("gioTrack") && "object" == g(e.gioTrack)) return t.eventId = e.gioTrack.name, t.properties = e.gioTrack.properties, t;
      if (!e.gioImpTrack) return t;
      t.eventId = e.gioImpTrack;
      var n = /^gioTrack(.+)/,
        i = /^\w+$/;
      for (var o in e) {
        var r = void 0,
          s = o.match(n);
        if (s && ("track" === (r = p(s[1])) ? t.eventId = e[o] : t.properties[r] = e[o]), !i.test(t.eventId) || 10 > parseInt(t.eventId[0])) throw t.eventId = null, Error()
      }
    } catch (e) {
      console.warn("半打点IMP格式不正确, 事件名只能包含数字，字母和下划线，且不以数字开头, 请参考文档")
    }
    return t
  },
  y = function(e) {
    var t = e;
    for (var n in e) "string" != typeof e[n] && (t[n] = JSON.stringify(e[n]));
    return t
  },
  m = function(e) {
    return function() {
      try {
        var t = "function" != typeof e ? {} : e.apply(this, arguments);
        return t instanceof Promise ? t : Promise.resolve(t)
      } catch (e) {
        return Promise.reject(e)
      }
    }
  },
  b = ["networkState", "screenHeight", "screenWidth", "deviceBrand", "deviceModel", "deviceType"],
  w = function(e) {
    return e ? (e = Array.isArray(e) ? e : [e]).filter((function(e) {
      return b.includes(e)
    })) : null
  },
  I = function(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) n[i - 1] = arguments[i];
    var o = {};
    return Object.keys(e).forEach((function(t) {
      -1 == n.indexOf(t) && (o[t] = e[t])
    })), o
  },
  _ = ["appChannel", "deviceBrand", "deviceModel", "deviceType", "networkState", "platformVersion", "language", "screenHeight", "screenWidth"],
  k = function(e) {
    return Array.isArray(e) && e.length > 0 ? e.filter((function(e) {
      return _.includes(e)
    })) : []
  },
  C = function(e) {
    var t = {};
    return Object.keys(e).forEach((function(n) {
      ["string", "number"].includes(g(e[n])) && (t[n] = e[n]), Array.isArray(e[n]) && (t[n] = e[n].join("||"))
    })), t
  },
  P = void 0;

function S(e, t, n) {
  var i = e.growingio;
  if (i && i.vdsConfig.followShare) {
    var o = i.info.uid;
    n || (n = {}), n.title || (n.title = e.info.getPageTitle(t));
    var r = Object.prototype.hasOwnProperty.call(n, "path"),
      s = e.currentPage,
      a = function(e) {
        if (e) {
          var t = e.indexOf("?");
          if (-1 !== t) return [e.substring(0, t), e.substring(t + 1)]
        }
        return [e, ""]
      }(r ? n.path : s.path),
      u = c(a, 2),
      g = u[0],
      l = u[1],
      f = h.queryParse(l || (r ? n.query : s.query) || "") || {};
    r || Object.keys(f).forEach((function(e) {
      (["gioPreShareId", "gioShareId", "suid"].includes(e) || e.toLowerCase().startsWith("utm_")) && delete f[e]
    }));
    var p = function(e, t, n) {
        var i = {
            gioShareId: h.guid(),
            suid: t
          },
          o = Object.assign({}, e, i),
          r = n.contentType || o.contentType,
          s = n.contentId || o.contentId;
        return r && (i.contentType = r), s && (i.contentId = s), P && (i.gioPreShareId = P), [h.queryStringify(o), i]
      }(f, o, n),
      d = c(p, 2),
      v = d[0],
      y = d[1];
    n.query = v, n.path = function(e) {
      return /^\//.test(e) ? e : "/" + e
    }(g + "?" + v), n.attributes = y
  }
  return n
}
var O = {};

function x(e) {
  return !e || !e.target || !e.type
}

function E(e, t) {
  if (!x(t)) return e.includes(t.type) && ! function(e) {
    var t = e.target.id,
      n = e.currentTarget.id;
    return !(!n || n === t || !O[t])
  }(t)
}

function j(e) {
  x(e) || e.isPropagationStopped && (O[e.target.id] = e.isPropagationStopped())
}
var T = function(e, t, n) {
    return S(V.observer, e, n)
  },
  A = void 0;

function G(e) {
  var t = (null == e ? void 0 : e[0]) ? e[0] : A;
  return t && t.type && function(e) {
    return "[object Object]" === Object.prototype.toString.apply(e)
  }(t.target) && -1 !== V.actionEventTypes.indexOf(t.type) ? t : A
}
var q, V = {
  defaultPageCallbacks: {},
  defaultAppCallbacks: {},
  appHandlers: null,
  pageHandlers: null,
  actionEventTypes: null,
  originalPage: null,
  originalApp: null,
  originalComponent: null,
  originalBehavior: null,
  observer: null,
  hook: function(e, t, n) {
    return function() {
      var i, o = n || this || {},
        r = G(arguments),
        s = d(V.observer.growingio, "vdsConfig.".concat("octopus")),
        a = function() {
          if (r && (r.currentTarget || r.target) && -1 != V.actionEventTypes.indexOf(r.type) && (n || !f())) try {
            V.observer.actionListener(r, e)
          } catch (e) {
            console.error(e)
          }
        };
      s || a();
      var u = gioGlobal.platformConfig.lisiteners.app,
        c = gioGlobal.platformConfig.lisiteners.page;
      if (gioGlobal.vdsConfig.taro.vue && r && (A = r), o._growing_app_ && e !== u.appShow || o._growing_page_ && -1 === [c.pageShow, c.pageClose, c.pageLoad, c.pageHide, c.tabTap].indexOf(e) ? i = t.apply(this, arguments) : o._growing_app_ || o._growing_page_ || (i = t.apply(this, arguments)), A = void 0, o._growing_app_) {
        if (-1 !== V.appHandlers.indexOf(e)) try {
          V.defaultAppCallbacks[e].apply(this, arguments)
        } catch (e) {
          console.error(e)
        }
        e === u.appShow && (i = t.apply(this, arguments))
      }
      if (o._growing_page_ && -1 !== V.pageHandlers.indexOf(e)) {
        (c.shareTime == e || c.shareApp == e) && (i = T(o, 0, i));
        var g = Array.prototype.slice.call(arguments);
        i && g.push(i);
        try {
          V.defaultPageCallbacks[e].apply(o, g)
        } catch (e) {
          console.error(e)
        } - 1 !== [c.pageShow, c.pageClose, c.pageLoad, c.pageHide, c.tabTap].indexOf(e) && (i = t.apply(this, arguments))
      }
      return s && E(V.actionEventTypes, r) && a(), j(r), i
    }
  },
  hookComponent: function(e, t) {
    return function() {
      var n = arguments ? arguments[0] : void 0;
      if (n && (n.currentTarget || n.target) && -1 != V.actionEventTypes.indexOf(n.type)) try {
        V.observer.actionListener(n, e)
      } catch (e) {
        console.error(e)
      }
      return t.apply(this, arguments)
    }
  },
  hookPage: function(e, t) {
    return function() {
      var n, i = gioGlobal.platformConfig.lisiteners.page;
      [i.shareTime, i.shareApp].includes(e) && (n = t.apply(this, arguments)), (e === gioGlobal.platformConfig.lisiteners.page.shareTime || e === gioGlobal.platformConfig.lisiteners.page.shareApp) && (n = T(this, 0, n));
      var o = Array.prototype.slice.call(arguments);
      return n && o.push(n), V.observer.pageListener(this, e, o), [i.shareTime, i.shareApp].includes(e) || (n = t.apply(this, arguments)), n
    }
  },
  instrument: function(e) {
    var t = this,
      n = {},
      i = function(i) {
        n[i] = "function" == typeof e[i] && "constructor" !== i ? t.hook(i, e[i]) : e[i]
      };
    return Object.getOwnPropertyNames(e).forEach(i), e.__proto__ !== Object.prototype && Object.getOwnPropertyNames(e.__proto__).forEach(i), n._growing_app_ && V.appHandlers.map((function(e) {
      n[e] || (n[e] = V.defaultAppCallbacks[e])
    })), n._growing_page_ && V.pageHandlers.map((function(e) {
      n[e] || e === gioGlobal.platformConfig.lisiteners.page.shareApp || e === gioGlobal.platformConfig.lisiteners.page.shareTime || (n[e] = V.defaultPageCallbacks[e])
    })), n
  },
  instrumentPageComponent: function(e) {
    if (e) return V.pageHandlers.map((function(t) {
      if ("function" == typeof e[t]) e[t] = V.hookPage(t, e[t]);
      else if (t !== gioGlobal.platformConfig.lisiteners.page.shareApp && t !== gioGlobal.platformConfig.lisiteners.page.shareTime) {
        var n = t;
        e[t] = function() {
          V.observer.pageListener(this, n, arguments)
        }
      }
    })), e
  },
  instrumentComponent: function(e) {
    var t = this,
      n = e._growing_aspage_,
      i = e.methods || {};
    return Object.entries(i).forEach((function(e) {
      var o = c(e, 2),
        r = o[0],
        s = o[1];
      "function" == typeof s && (i[r] = function(e) {
        return -1 != V.pageHandlers.indexOf(e)
      }(r) ? n ? t.hookPage(r, s) : s : t.hookComponent(r, s))
    })), n && V.pageHandlers.map((function(e) {
      if (!i[e] && ! function(e) {
          return e == gioGlobal.platformConfig.lisiteners.page.shareApp || e == gioGlobal.platformConfig.lisiteners.page.shareTime
        }(e)) {
        var t = e;
        i[e] = function() {
          V.observer.pageListener(this, t, arguments)
        }
      }
    })), e.methods = i, e
  },
  GrowingPage: function(e) {
    return e._growing_page_ = !0, V.originalPage(V.instrument(e))
  },
  GrowingComponent: function(e) {
    return e._growing_aspage_ = gioGlobal.vdsConfig.comAsPage, V.originalComponent(V.instrumentComponent(e))
  },
  GrowingBehavior: function(e) {
    return V.originalBehavior(V.instrumentComponent(e))
  },
  GrowingApp: function(e) {
    return e._growing_app_ = !0, V.originalApp(V.instrument(e))
  },
  initPlatformInfo: function(e) {
    V.appHandlers = e.appHandlers, V.pageHandlers = e.pageHandlers, V.actionEventTypes = e.actionEventTypes, V.originalApp = e.originalApp, V.originalPage = e.originalPage, V.originalComponent = e.originalComponent, V.originalBehavior = e.originalBehavior
  },
  initInstrument: function(e) {
    if (V.initPlatformInfo(gioGlobal.platformConfig), V.observer = e, V.pageHandlers.forEach((function(e) {
        var t = e;
        V.defaultPageCallbacks[e] = function() {
          V.observer.pageListener(this, t, arguments)
        }
      })), V.appHandlers.forEach((function(e) {
        var t = e;
        V.defaultAppCallbacks[e] = function() {
          V.observer.appListener(this, t, arguments)
        }
      })), gioGlobal.platformConfig.canHook) {
      var t = gioGlobal.platformConfig.hooks;
      if (t.App && !gioGlobal.growingAppInited) {
        if (App = function() {
            return V.GrowingApp(arguments[0])
          }, "swan" === gioGlobal.gio__platform)
          for (var n in V.originalApp) App[n] = V.originalApp[n];
        gioGlobal.growingAppInited = !0
      }
      if (t.Page && !gioGlobal.growingPageInited) {
        if (Page = function() {
            return V.GrowingPage(arguments[0])
          }, "swan" === gioGlobal.gio__platform)
          for (var i in V.originalPage) Page[i] = V.originalPage[i];
        gioGlobal.growingPageInited = !0
      }
      t.Component && !gioGlobal.growingComponentInited && (Component = function() {
        return V.GrowingComponent(arguments[0])
      }, gioGlobal.growingComponentInited = !0), t.Behavior && !gioGlobal.growingBehaviorInited && (Behavior = function() {
        return V.GrowingBehavior(arguments[0])
      }, gioGlobal.growingBehaviorInited = !0)
    }
    gioGlobal.GioPage = V.GrowingPage, gioGlobal.GioApp = V.GrowingApp, gioGlobal.GioComponent = V.GrowingComponent, gioGlobal.GioBehavior = V.GrowingBehavior, gioGlobal.trackApp = function() {
      var e = arguments[0];
      return e._growing_app_ = !0, V.instrument(e)
    }, gioGlobal.trackPage = function() {
      var e = arguments[0];
      return e._growing_page_ = !0, V.instrument(e)
    }, gioGlobal.trackComponent = function() {
      return V.instrument(arguments[0])
    }, gioGlobal.trackBehavior = function() {
      return V.instrument(arguments[0])
    }
  }
};
Object.hasOwnProperty("getOwnPropertyDescriptors") || (q = "object" == ("undefined" == typeof Reflect ? "undefined" : g(Reflect)) && "function" == typeof Reflect.ownKeys ? Reflect.ownKeys : "function" == typeof Object.getOwnPropertySymbols ? function(e) {
  return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))
} : Object.getOwnPropertyNames, Object.defineProperty(Object, "getOwnPropertyDescriptors", {
  configurable: !0,
  writable: !0,
  value: function(e) {
    return q(e).reduce((function(t, n) {
      return Object.defineProperty(t, n, {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Object.getOwnPropertyDescriptor(e, n)
      })
    }), {})
  }
}));
Object.entries || (Object.entries = function(e) {
  for (var t = Object.keys(e), n = t.length, i = Array(n); n--;) i[n] = [t[n], e[t[n]]];
  return i
});
var M = Object.assign(Object.assign({}, {
    name: "Weixin",
    path: "./weixin"
  }), {
    platform: "MinP",
    scnPrefix: "",
    appHandlers: ["onShow", "onHide", "onError"],
    pageHandlers: ["onLoad", "onShow", "onShareAppMessage", "onShareTimeline", "onTabItemTap", "onHide", "onUnload"],
    actionEventTypes: ["onclick", "tap", "longpress", "blur", "change", "submit", "confirm", "getuserinfo", "getphonenumber", "contact"],
    originalApp: App,
    originalPage: Page,
    originalComponent: Component,
    originalBehavior: Behavior,
    canHook: !0,
    hooks: {
      App: !0,
      Page: !0,
      Component: !0,
      Behavior: !0
    },
    lisiteners: {
      app: {
        appShow: "onShow",
        appClose: "onHide",
        appError: "onError"
      },
      page: {
        pageLoad: "onLoad",
        pageShow: "onShow",
        pageHide: "onHide",
        pageClose: "onUnload",
        tabTap: "onTabItemTap",
        shareApp: "onShareAppMessage",
        shareTime: "onShareTimeline"
      },
      actions: {
        click: ["onclick", "tap", "longpress", "getuserinfo", "getphonenumber", "contact"],
        change: ["blur", "change", "confirm"],
        submit: ["submit"]
      }
    }
  }),
  L = Object.assign({}, M),
  K = function(e, t) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
    if (t.__gio__) return t;
    var i = V.hook(n || t.name, t, e);
    return i.__gio__ = !0, "boolean" == typeof t._stop && (i._stop = t._stop), i
  },
  H = function(e) {
    return function() {
      var t = arguments[0],
        n = d(this, "_root.ctx") || {
          _growing_page_: !0
        },
        i = this.__handlers[t.type];
      return Array.isArray(i) && i.forEach((function(e, t) {
        i[t] = K(n, i[t])
      })), e.apply(this, arguments)
    }
  },
  R = function(e, t, n, i) {
    return "function" != typeof n ? n : function() {
      var o = d(e, "$el._root.ctx");
      return o || (o = i.info.getCurrentPage() || {}), K(o, n, t).apply(this, arguments)
    }
  };
var D = function(e, t, n) {
    if (f()) return function(e, t) {
      if (e.vue) e.vue.mixin({
        created: function() {
          var e = this.$options.methods;
          if (e) {
            var n = this;
            Object.keys(e).forEach((function(e) {
              Object.defineProperty(n, e, {
                value: R(n, e, n[e], t),
                configurable: !0,
                writable: !0
              })
            }))
          }
        }
      });
      else {
        var n = document.__proto__.__proto__;
        Object.defineProperty(n, "dispatchEvent", {
          value: H(n.dispatchEvent),
          enumerable: !1,
          configurable: !0
        })
      }
    }(e, t);
    var i = e.createComponent,
      o = n.usePlugin;
    if (i && (e.createComponent = function(e, n) {
        for (var r = e; r && r.prototype;) {
          for (var s = Object.keys(Object.getOwnPropertyDescriptors(r.prototype) || {}), a = 0; s.length > a; a++)
            if (s[a].startsWith("func__")) {
              var u = r.name,
                c = s[a].slice(6);
              t.taroRootVMs[s[a]] = u + "_" + ("" + e.prototype[s[a]]).match(/this\.__triggerPropsFn\("(.+)",/)[1] + "_" + c
            } r = Object.getPrototypeOf(r)
        }
        var g = i(e, n),
          l = -1 !== ["MinP", "qq"].indexOf(L.platform),
          h = l ? g && g.methods : g;
        return o ? n && V.instrumentPageComponent(h) : n && l && V.instrumentPageComponent(h), g
      }), o && e.createApp) {
      var r = e.createApp;
      e.createApp = function(e) {
        var t = r(e);
        return t._growing_app_ = !0, V.instrument(t), t
      }
    }
  },
  U = function(e) {
    var t = e.context;
    return {
      networkState: t.network.type,
      appChannel: t.app.channel,
      appVersion: t.app.version,
      screenWidth: t.screen.width,
      screenHeight: t.screen.height,
      deviceBrand: t.device.brand,
      deviceModel: t.device.model,
      deviceType: t.operationSystem.name,
      language: t.locale.language,
      latitude: t.location.latitude,
      longitude: t.location.longitude,
      sdkVersion: e.version
    }
  },
  N = function(e) {
    var t = e.context;
    return {
      sdkVersion: e.version,
      appVersion: t.app.version,
      timestamp: e.sendTime,
      referralPage: t.referrer ? t.referrer.page : void 0
    }
  },
  $ = function(e) {
    return {
      eventName: e.eventKey,
      pageShowTimestamp: e.context.page.time,
      attributes: e.attributes,
      resourceItem: e.item
    }
  },
  B = function(e) {
    return {
      networkState: e.context.network.type
    }
  },
  Q = function(e) {
    var t = e.attributes || {},
      n = e.profile;
    return n && (t = Object.values(n).reduce((function(e, t) {
      return Object.assign(e, t)
    }), t)), {
      attributes: t
    }
  },
  F = function(e) {
    return function(t) {
      return e ? Object.assign(e, u({}, t, e[t] ? +e[t] + 1 : 1)) : e = u({}, t, 1)
    }
  }(),
  W = [],
  J = function(e, t) {
    var n = function(e) {
        return e ? "CUSTOM_EVENT" == e ? "CUSTOM" : "VISIT_CLOSED" == e ? "APP_CLOSED" : e : "LOGIN_USER_ATTRIBUTES"
      }(t.type),
      i = function(e, t) {
        var n = e.context,
          i = {
            deviceId: e.anonymousId,
            userKey: e.userKey,
            userId: e.userId,
            gioId: e.gioId,
            sessionId: e.session,
            dataSourceId: e.dataSourceId,
            eventType: t,
            globalSequenceId: e.esid,
            timestamp: e.timestamp
          };
        n && n.page && (i = Object.assign(Object.assign({}, i), {
          domain: n.page.domain,
          path: n.page.path,
          query: n.page.query,
          title: n.page.title
        })), n && n.operationSystem && (i = Object.assign(Object.assign({}, i), {
          platform: n.device.platform,
          platformVersion: n.operationSystem.version
        }));
        var o = U(e);
        return Object.assign(Object.assign({}, i), o)
      }(t, n),
      o = F(n);
    switch (n) {
      case "VISIT":
        return [Object.assign(Object.assign({}, i), {
          eventSequenceId: o[n]
        })];
      case "PAGE":
        return [Object.assign(Object.assign(Object.assign({}, i), N(t)), {
          eventSequenceId: o[n]
        })];
      case "CUSTOM":
        return [Object.assign(Object.assign(Object.assign({}, i), $(t)), {
          eventSequenceId: o[n]
        })];
      case "APP_CLOSED":
        return [Object.assign(Object.assign(Object.assign({}, i), B(t)), {
          eventSequenceId: o[n]
        })];
      case "LOGIN_USER_ATTRIBUTES":
        return [Object.assign(Object.assign(Object.assign({}, i), Q(t)), {
          eventSequenceId: o[n]
        })];
      case "VIEW_CLICK":
      case "FORM_SUBMIT":
      case "VIEW_CHANGE":
        return function(e, t, n) {
          var i = t.context.page.time;
          return t.elements.map((function(t) {
            return Object.assign(Object.assign({}, e), {
              pageShowTimestamp: i,
              textValue: t.v,
              xpath: t.x,
              index: t.idx,
              hyperlink: t.h,
              eventSequenceId: n
            })
          }))
        }(i, t, o[n])
    }
  },
  z = function(e, t) {
    return function(e) {
      var t = e.context;
      return t && t.network && t.app && t.screen
    }(t) ? function(e, t) {
      var n = t.context,
        i = W.reduce((function(t, i) {
          return i.context = Object.assign(Object.assign({}, n), i.context), t.concat(J(e, i))
        }), []);
      return W.splice(0, W.length), [].concat(a(i), a(J(e, t)))
    }(e, t) : (W.push(t), [])
  },
  X = String.fromCharCode,
  Y = {
    compressToUTF16: function(e) {
      return null == e ? "" : Y._compress(e, 15, (function(e) {
        return X(e + 32)
      })) + " "
    },
    _compress: function(e, t, n) {
      if (null == e) return "";
      var i, o, r, s = {},
        a = {},
        u = "",
        c = "",
        g = "",
        l = 2,
        h = 3,
        f = 2,
        p = [],
        d = 0,
        v = 0;
      for (r = 0; e.length > r; r += 1)
        if (u = e.charAt(r), Object.prototype.hasOwnProperty.call(s, u) || (s[u] = h++, a[u] = !0), Object.prototype.hasOwnProperty.call(s, c = g + u)) g = c;
        else {
          if (Object.prototype.hasOwnProperty.call(a, g)) {
            if (256 > g.charCodeAt(0)) {
              for (i = 0; f > i; i++) d <<= 1, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++;
              for (o = g.charCodeAt(0), i = 0; 8 > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1
            } else {
              for (o = 1, i = 0; f > i; i++) d = d << 1 | o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o = 0;
              for (o = g.charCodeAt(0), i = 0; 16 > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1
            }
            0 == --l && (l = Math.pow(2, f), f++), delete a[g]
          } else
            for (o = s[g], i = 0; f > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1;
          0 == --l && (l = Math.pow(2, f), f++), s[c] = h++, g = u + ""
        } if ("" !== g) {
        if (Object.prototype.hasOwnProperty.call(a, g)) {
          if (256 > g.charCodeAt(0)) {
            for (i = 0; f > i; i++) d <<= 1, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++;
            for (o = g.charCodeAt(0), i = 0; 8 > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1
          } else {
            for (o = 1, i = 0; f > i; i++) d = d << 1 | o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o = 0;
            for (o = g.charCodeAt(0), i = 0; 16 > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1
          }
          0 == --l && (l = Math.pow(2, f), f++), delete a[g]
        } else
          for (o = s[g], i = 0; f > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1;
        0 == --l && (l = Math.pow(2, f), f++)
      }
      for (o = 2, i = 0; f > i; i++) d = d << 1 | 1 & o, v == t - 1 ? (v = 0, p.push(n(d)), d = 0) : v++, o >>= 1;
      for (;;) {
        if (d <<= 1, v == t - 1) {
          p.push(n(d));
          break
        }
        v++
      }
      return p.join("")
    }
  },
  Z = function() {
    function e(t) {
      r(this, e), this.growingio = t, this.maxRequests = 3, this.requestCount = 0, this.timeout = 5e3, this.messageQueue = [], this.uploadingQueue = [], this.uploadTimer = null, this.projectId = this.growingio.vdsConfig.projectId, this.appId = this.growingio.vdsConfig.appId, this.host = this.growingio.vdsConfig.host, this.compress = this.growingio.vdsConfig.compress, this.url = "".concat(this.host, "/projects/").concat(this.projectId, "/apps/").concat(this.appId, "/collect")
    }
    return s(e, [{
      key: "upload",
      value: function(e) {
        var t = this;
        this.messageQueue.push(e);
        var n = this.messageQueue.length;
        n > 100 && (this.messageQueue = this.messageQueue.slice(n - 100)), this.uploadTimer || (this.uploadTimer = setTimeout((function() {
          t._flush(), t.uploadTimer = null
        }), 1e3))
      }
    }, {
      key: "forceFlush",
      value: function() {
        this.uploadTimer && (clearTimeout(this.uploadTimer), this.uploadTimer = null), this._flush()
      }
    }, {
      key: "_flush",
      value: function() {
        var e = this;
        if (!(this.requestCount >= this.maxRequests)) {
          var t = function() {
            e.messageQueue.length > 0 && e._flush()
          };
          if (this.uploadingQueue = this.messageQueue.slice(), this.messageQueue = [], this.uploadingQueue.length > 0) {
            this.requestCount++;
            var n = this.uploadingQueue,
              i = {
                "content-type": "application/json"
              };
            this.compress && (n = Y.compressToUTF16(JSON.stringify(n)), i["X-Compress-Codec"] = "1"), this.growingio.info.request({
              url: "".concat(this.url, "?stm=").concat(Date.now()),
              method: "POST",
              header: i,
              data: n,
              timeout: this.timeout,
              success: function() {
                e.requestCount--, t()
              },
              fail: function(n) {
                return function(i) {
                  e.requestCount--, 204 !== i.status ? e.messageQueue = n.concat(e.messageQueue) : t()
                }
              }(this.uploadingQueue)
            })
          }
        }
      }
    }]), e
  }(),
  ee = function(e) {
    i(n, Z);
    var t = o(n);

    function n(e) {
      var i;
      return r(this, n), (i = t.call(this, e)).growingio = e, i.url = "".concat(i.growingio.vdsConfig.scheme).concat(i.host, "/v3/projects/").concat(i.projectId, "/collect"), i
    }
    return s(n)
  }(),
  te = function() {
    function e(t) {
      r(this, e), this.growingio = t
    }
    return s(e, [{
      key: "setDataCollect",
      value: function(e) {
        "boolean" == typeof e ? (this.growingio.vdsConfig.dataCollect = e, console.log("GrowingIO：已".concat(e ? "开启" : "关闭", "数据采集"))) : console.log("GrowingIO：开启/关闭数据采集失败，请检查参数")
      }
    }, {
      key: "enableDebug",
      value: function(e) {
        e && console && (this.growingio.vdsConfig.debug = e)
      }
    }, {
      key: "setTrackerScheme",
      value: function(e) {
        var t = (e + "").toLocaleLowerCase();
        "http" !== t && "https" !== t || (this.growingio.vdsConfig.scheme = "".concat(e, "://"))
      }
    }, {
      key: "setTrackerHost",
      value: function(e) {
        (function(e) {
          return e && "string" == typeof e && e.constructor === String
        })(e) && (this.growingio.vdsConfig.host = e)
      }
    }, {
      key: "setAutotrack",
      value: function(e) {
        "boolean" == typeof e ? (this.growingio.vdsConfig.autotrack = e, console.log("GrowingIO：已".concat(e ? "开启" : "关闭", "无埋点事件"))) : console.log("GrowingIO：开启/关闭无埋点事件失败，请检查参数")
      }
    }]), e
  }();

function ne() {}
var ie = ne.prototype,
  oe = exports.EventEmitter;

function re(e, t) {
  for (var n = e.length; n--;)
    if (e[n].listener === t) return n;
  return -1
}

function se(e) {
  return function() {
    return this[e].apply(this, arguments)
  }
}
ie.getListeners = function(e) {
  var t, n, i = this._getEvents();
  if (e instanceof RegExp)
    for (n in t = {}, i) i.hasOwnProperty(n) && e.test(n) && (t[n] = i[n]);
  else t = i[e] || (i[e] = []);
  return t
}, ie.flattenListeners = function(e) {
  var t, n = [];
  for (t = 0; e.length > t; t += 1) n.push(e[t].listener);
  return n
}, ie.getListenersAsObject = function(e) {
  var t, n = this.getListeners(e);
  return n instanceof Array && ((t = {})[e] = n), t || n
}, ie.addListener = function(e, t) {
  if (! function e(t) {
      return "function" == typeof t || t instanceof RegExp || !(!t || "object" != g(t)) && e(t.listener)
    }(t)) throw new TypeError("listener must be a function");
  var n, i = this.getListenersAsObject(e),
    o = "object" == g(t);
  for (n in i) i.hasOwnProperty(n) && -1 === re(i[n], t) && i[n].push(o ? t : {
    listener: t,
    once: !1
  });
  return this
}, ie.on = se("addListener"), ie.addOnceListener = function(e, t) {
  return this.addListener(e, {
    listener: t,
    once: !0
  })
}, ie.once = se("addOnceListener"), ie.defineEvent = function(e) {
  return this.getListeners(e), this
}, ie.defineEvents = function(e) {
  for (var t = 0; e.length > t; t += 1) this.defineEvent(e[t]);
  return this
}, ie.removeListener = function(e, t) {
  var n, i, o = this.getListenersAsObject(e);
  for (i in o) o.hasOwnProperty(i) && -1 !== (n = re(o[i], t)) && o[i].splice(n, 1);
  return this
}, ie.off = se("removeListener"), ie.addListeners = function(e, t) {
  return this.manipulateListeners(!1, e, t)
}, ie.removeListeners = function(e, t) {
  return this.manipulateListeners(!0, e, t)
}, ie.manipulateListeners = function(e, t, n) {
  var i, o, r = e ? this.removeListener : this.addListener,
    s = e ? this.removeListeners : this.addListeners;
  if ("object" != g(t) || t instanceof RegExp)
    for (i = n.length; i--;) r.call(this, t, n[i]);
  else
    for (i in t) t.hasOwnProperty(i) && (o = t[i]) && ("function" == typeof o ? r.call(this, i, o) : s.call(this, i, o));
  return this
}, ie.removeEvent = function(e) {
  var t, n = g(e),
    i = this._getEvents();
  if ("string" === n) delete i[e];
  else if (e instanceof RegExp)
    for (t in i) i.hasOwnProperty(t) && e.test(t) && delete i[t];
  else delete this._events;
  return this
}, ie.removeAllListeners = se("removeEvent"), ie.emitEvent = function(e, t) {
  var n, i, o, r, s = this.getListenersAsObject(e);
  for (r in s)
    if (s.hasOwnProperty(r))
      for (n = s[r].slice(0), o = 0; n.length > o; o++) !0 === (i = n[o]).once && this.removeListener(e, i.listener), i.listener.apply(this, t || []) === this._getOnceReturnValue() && this.removeListener(e, i.listener);
  return this
}, ie.trigger = se("emitEvent"), ie.emit = function(e) {
  var t = Array.prototype.slice.call(arguments, 1);
  return this.emitEvent(e, t)
}, ie.setOnceReturnValue = function(e) {
  return this._onceReturnValue = e, this
}, ie._getOnceReturnValue = function() {
  return !this.hasOwnProperty("_onceReturnValue") || this._onceReturnValue
}, ie._getEvents = function() {
  return this._events || (this._events = {})
}, ne.noConflict = function() {
  return exports.EventEmitter = oe, ne
};
var ae = new ne,
  ue = function() {
    function e(t) {
      r(this, e), this.growing = t, this._uid = void 0, this._esid = void 0, this._gioId = void 0, this._userId = void 0, this._systemInfo = null, this.uidKey = "_growing_uid_", this.esidKey = "_growing_esid_", this.gioIdKey = "_growing_gioId_", this.userIdKey = "_growing_userId_", this.userKeyKey = "_growing_userKey_", this.platform = gioGlobal.platformConfig.platform, this.sdkVer = this.growing.vdsConfig.sdkVer, this.scnPrefix = gioGlobal.platformConfig.scnPrefix, "quickapp" !== gioGlobal.platformConfig.platform && this.initUserInfo()
    }
    return s(e, [{
      key: "enableIdMapping",
      get: function() {
        return d(this.growing, "vdsConfig.enableIdMapping")
      }
    }, {
      key: "esid",
      get: function() {
        return this._esid
      },
      set: function(e) {
        this._esid = e, this.setStorage(this.esidKey, this._esid)
      }
    }, {
      key: "uid",
      get: function() {
        return this._uid
      },
      set: function(e) {
        this._uid = e, this.setStorage(this.uidKey, this._uid)
      }
    }, {
      key: "gioId",
      get: function() {
        return this._gioId
      },
      set: function(e) {
        this._gioId = e, this.setStorage(this.gioIdKey, this._gioId)
      }
    }, {
      key: "userKey",
      get: function() {
        if (this.enableIdMapping) return this._userKey
      },
      set: function(e) {
        this.enableIdMapping && (this._userKey = e, this.setStorage(this.userKeyKey, this._userKey))
      }
    }, {
      key: "userId",
      get: function() {
        return this._userId
      },
      set: function(e) {
        this._userId = e, this.setStorage(this.userIdKey, this._userId), e && (this.gioId = e)
      }
    }, {
      key: "systemInfo",
      get: function() {
        return this._systemInfo
      }
    }, {
      key: "initUserInfo",
      value: function() {
        this.uid = this.getStorageSync(this.uidKey) || h.guid(), this.esid = +this.getStorageSync(this.esidKey), this.gioId = this.getStorageSync(this.gioIdKey), this._userId = this.getStorageSync(this.userIdKey), this.enableIdMapping && (this._userKey = this.getStorageSync(this.userKeyKey))
      }
    }, {
      key: "syncStorage",
      value: function() {
        this.setStorage(this.uidKey, this._uid), this.setStorage(this.esidKey, this._esid), this.setStorage(this.gioIdKey, this._gioId), this.setStorage(this.userIdKey, this._userId), this.enableIdMapping && this.setStorage(this.userKeyKey, this._userKey)
      }
    }, {
      key: "getAppId",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getAppSource",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getPageTitle",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "getPagePath",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "getStorage",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "getStorageSync",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "setStorage",
      value: function(e, t) {
        throw Error("this a interface function")
      }
    }, {
      key: "getSystemInfo",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getNetworkType",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "request",
      value: function(e) {
        e.url, e.header, e.method, e.data, e.timeout, e.success, e.fail;
        throw Error("this a interface function")
      }
    }, {
      key: "collectImp",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "initShareAppMessage",
      value: function(e) {
        throw Error("this a interface function")
      }
    }, {
      key: "getCurrentPage",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getQuery",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getReferrer",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "getInitPath",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "onAppShow",
      value: function(e) {
        throw Error("this is a interdace function")
      }
    }, {
      key: "onAppHide",
      value: function(e) {
        throw Error("this is a interface function")
      }
    }, {
      key: "timeoutAbort",
      value: function(e, t) {
        e && e.abort && setTimeout((function() {
          e.abort()
        }), (t || 1e4) + 10)
      }
    }, {
      key: "navigateToMiniProgram",
      value: function() {
        throw Error("this is a interface function")
      }
    }]), e
  }(),
  ce = function(e) {
    i(u, ue);
    var a = o(u);

    function u(e) {
      var t;
      return r(this, u), (t = a.call(this, e)).growingio = e, t
    }
    return s(u, [{
      key: "getAppId",
      value: function() {
        this._systemInfo || (this._systemInfo = wx.getSystemInfoSync());
        var e = void 0;
        return 0 > h.compareVersion(this._systemInfo.SDKVersion, "2.2.2") || (e = wx.getAccountInfoSync().miniProgram.appId), e
      }
    }, {
      key: "getPagePath",
      value: function() {
        var e = this.getCurrentPage();
        return e && e.route
      }
    }, {
      key: "getCurrentPage",
      value: function() {
        var e = getCurrentPages();
        return e[e.length - 1]
      }
    }, {
      key: "getPageTitle",
      value: function(e) {
        var t = "";
        try {
          if (e.data.title && e.data.title.length > 0 && (t = Array.isArray(e.data.title) ? e.data.title.join(" ") : e.data.title), 0 === t.length && __wxConfig) {
            if (__wxConfig.tabBar) {
              var n = __wxConfig.tabBar.list.find((function(t) {
                return t.pathPath == e.route || t.pagePath == "".concat(e.route, ".html")
              }));
              n && n.text && (t = n.text)
            }
            if (0 == t.length) {
              var i = __wxConfig.page[e.route] || __wxConfig.page["".concat(e.route, ".html")];
              t = i ? i.window.navigationBarTitleText : __wxConfig.global.window.navigationBarTitleText
            }
          }
        } catch (e) {
          return ""
        }
        return t
      }
    }, {
      key: "getStorage",
      value: function(e) {
        return new Promise((function(t) {
          wx.getStorage({
            key: e,
            success: function(e) {
              return t(e.data)
            },
            fail: function() {
              return t("")
            }
          })
        }))
      }
    }, {
      key: "getStorageSync",
      value: function(e) {
        return wx.getStorageSync(e)
      }
    }, {
      key: "setStorage",
      value: function(e, t) {
        wx.setStorage({
          key: e,
          data: t
        })
      }
    }, {
      key: "getSystemInfo",
      value: function() {
        var e = this;
        return new Promise((function(t) {
          wx.getSystemInfo({
            success: function(n) {
              e._systemInfo = n, t(n)
            },
            fail: function() {
              return t(null)
            }
          })
        }))
      }
    }, {
      key: "getNetworkType",
      value: function() {
        return new Promise((function(e) {
          wx.getNetworkType({
            success: function(t) {
              return e(t)
            },
            fail: function() {
              return e(null)
            }
          })
        }))
      }
    }, {
      key: "getSetting",
      value: function() {
        return new Promise((function(e) {
          wx.getSetting({
            success: e,
            fail: e
          })
        }))
      }
    }, {
      key: "request",
      value: function(e) {
        var i = e.url,
          o = e.header,
          r = e.method,
          s = e.data,
          a = e.timeout,
          c = e.success,
          g = e.fail,
          l = e.complete,
          h = wx.request({
            url: i,
            header: o,
            method: r,
            data: s,
            timeout: a,
            success: c,
            fail: g,
            complete: l
          });
        return t(n(u.prototype), "timeoutAbort", this).call(this, h, a), h
      }
    }, {
      key: "getImageInfo",
      value: function(e) {
        return wx.getImageInfo(e)
      }
    }, {
      key: "collectImp",
      value: function(e) {
        var t = this,
          n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.growingio.vdsConfig.vue && (e = e.$mp.page), this.growingio.vdsConfig.taro && (e = e.$scope);
        var i = {};
        this.growingio._observer && this.growingio._observer.disconnect(), this.growingio._observer = e.isComponent ? e.createIntersectionObserver({
          observeAll: !0
        }) : wx.createIntersectionObserver(e, {
          observeAll: !0
        }), (n ? this.growingio._observer.relativeTo(n) : this.growingio._observer.relativeToViewport()).observe(".growing_collect_imp", (function(e) {
          if (e.id && !i[e.id]) {
            var n = v(e.dataset),
              o = n.eventId,
              r = n.properties;
            o && e.id && !i[e.id] && (t.growingio.observer.track(o, r), i[e.id] = !0)
          }
        }))
      }
    }, {
      key: "setStorageSync",
      value: function(e, t) {
        wx.setStorageSync(e, JSON.stringify(t))
      }
    }, {
      key: "removeStorageSync",
      value: function(e) {
        wx.removeStorageSync(e)
      }
    }, {
      key: "navigateTo",
      value: function(e) {
        wx.navigateTo(e)
      }
    }, {
      key: "switchTab",
      value: function(e) {
        wx.switchTab(e)
      }
    }, {
      key: "onAppShow",
      value: function(e) {
        wx.onAppShow(e)
      }
    }, {
      key: "onAppHide",
      value: function(e) {
        wx.onAppHide(e)
      }
    }, {
      key: "navigateToMiniProgram",
      value: function(e) {
        wx.navigateToMiniProgram(e)
      }
    }]), u
  }(),
  ge = function() {
    function e(t) {
      r(this, e), this.growingio = t, this.esid = 0, this.info = t.info
    }
    return s(e, [{
      key: "setUserAttributes",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "setUserId",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "clearUserId",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "updateSessionId",
      value: function() {
        this._sessionId = h.guid()
      }
    }, {
      key: "sendVisitEvent",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "track",
      value: function() {
        throw Error("this a interface function")
      }
    }, {
      key: "_sendEvent",
      value: function() {
        throw Error("this a interface function")
      }
    }]), e
  }(),
  le = function() {
    function e() {
      r(this, e), this.queries = {}, this.pvar = {}, this.title = ""
    }
    return s(e, [{
      key: "touch",
      value: function(e) {
        this.path = e.route || e.__route__, this.time = Date.now(), this.query = this.queries[e.route] ? this.queries[e.route] : void 0
      }
    }, {
      key: "addQuery",
      value: function(e, t) {
        this.queries[e.route] = t ? this._getQuery(t) : null
      }
    }, {
      key: "_getQuery",
      value: function(e) {
        return Object.keys(e || {}).filter((function(e) {
          return "wxShoppingListScene" !== e
        })).map((function(t) {
          return "".concat(t, "=").concat(e[t])
        })).join("&")
      }
    }, {
      key: "touchRelatedPvarData",
      value: function(e) {
        var t = "".concat(e.p, "?").concat(e.q);
        this.pvar[t] ? this.pvar[t].push(e) : this.pvar[t] = [e]
      }
    }, {
      key: "equalsPage",
      value: function(e) {
        return (null == e ? void 0 : e.p) == this.path && (null == e ? void 0 : e.q) == this.query
      }
    }]), e
  }();

function he(e) {
  return null !== e && "[object Object]" === Object.prototype.toString.call(e) && Object.keys(e).length > 0
}
var fe = {
    tap: ["tap", "click"],
    longtap: ["longtap"],
    input: ["input"],
    blur: ["change", "blur"],
    submit: ["submit"],
    focus: ["focus"]
  },
  pe = /^function[^(]*\([^)]+\).*[^.]+\.([^(]+)\(.*/;

function de(e) {
  return e && e.$attrs ? e.$attrs.mpcomid : "0"
}

function ve(e, t, n) {
  return !(!e || !t || t !== e && 0 !== t.indexOf(e + n))
}
var ye = function() {
    function e(t) {
      r(this, e), this.vueVM = t
    }
    return s(e, [{
      key: "getHandle",
      value: function(e) {
        var t = e.type,
          n = e.target;
        void 0 === n && (n = {});
        var i = (e.currentTarget || n).dataset;
        void 0 === i && (i = {});
        var o = i.comkey;
        void 0 === o && (o = "");
        var r = i.eventid,
          s = -1 !== o.indexOf("_") ? "_" : ",",
          a = function(e, t, n) {
            void 0 === t && (t = []);
            var i = t.slice(1);
            if (!i.length) return e;
            var o = i.join(n),
              r = "";
            return i.reduce((function(e) {
              for (var t = e.$children.length, i = 0; t > i; i++) {
                var s = e.$children[i],
                  a = de(s);
                if (r && (a = r + n + a), ve(a, o, n)) return r = a, s
              }
              return e
            }), e)
          }(this.vueVM, o.split(s), s);
        if (a) {
          var u = function e(t, n, i) {
            void 0 === i && (i = []);
            var o = [];
            if (!t || !t.tag) return o;
            var r = t || {},
              s = r.data;
            void 0 === s && (s = {});
            var a = r.children;
            void 0 === a && (a = []);
            var u = r.componentInstance;
            u ? Object.keys(u.$slots).forEach((function(t) {
              var r = u.$slots[t];
              (Array.isArray(r) ? r : [r]).forEach((function(t) {
                o = o.concat(e(t, n, i))
              }))
            })) : a.forEach((function(t) {
              o = o.concat(e(t, n, i))
            }));
            var c = s.attrs,
              g = s.on;
            return c && g && c.eventid === n && i.forEach((function(e) {
              var t = g[e];
              "function" == typeof t ? o.push(t) : Array.isArray(t) && (o = o.concat(t))
            })), o
          }(a._vnode, r, fe[t] || [t]);
          if (u.length) {
            var c = u[0];
            if (c.isProxied) return c.proxiedName;
            try {
              var g = ("" + c).replace("\n", "");
              if (g.match(pe)) {
                var l = pe.exec(g);
                if (l && l.length > 1) return l[1]
              }
            } catch (e) {}
            return c.name
          }
        }
      }
    }, {
      key: "handleEvent",
      value: function(e) {
        var t, n = e.type,
          i = (e.currentTarget || e.target).dataset;
        return (i.eventOpts || i["event-opts"]).forEach((function(e) {
          var i = e[0],
            o = e[1];
          i = "~" === (i = "^" === i.charAt(0) ? i.slice(1) : i).charAt(0) ? i.slice(1) : i, o && function(e, t) {
            return e === t || "regionchange" === t && ("begin" === e || "end" === e)
          }(n, i) && o.forEach((function(e) {
            t = e[0]
          }))
        })), t
      }
    }]), e
  }(),
  me = function(e) {
    i(n, ge);
    var t = o(n);

    function n(e) {
      var i;
      return r(this, n), (i = t.call(this, e)).growingio = e, i.setLocation = function(e, t) {
        var n = {
            latitude: e,
            longitude: t
          },
          o = i.locationData,
          r = function(e) {
            return e >= -180 && 180 >= e
          };
        r(e) && r(t) && (o.latitude !== e || o.longitude !== t) && (i.locationData = n, i.sendVisitEvent(i.lastVisitEvent))
      }, i.getPageContext = function() {
        var e, t, n, o, r, s, a, u, c, g;
        return {
          domain: i.growingio.vdsConfig.appId || i.info.getAppId(),
          path: (null === (e = i.currentPage) || void 0 === e ? void 0 : e.path) ? null === (t = i.currentPage) || void 0 === t ? void 0 : t.path : null === (n = i.lastVisitEvent) || void 0 === n ? void 0 : n.path,
          query: (null === (o = i.currentPage) || void 0 === o ? void 0 : o.path) ? null === (r = i.currentPage) || void 0 === r ? void 0 : r.query : null === (s = i.lastVisitEvent) || void 0 === s ? void 0 : s.query,
          title: (null === (a = i.currentPage) || void 0 === a ? void 0 : a.path) ? null === (u = i.currentPage) || void 0 === u ? void 0 : u.title : null === (c = i.lastVisitEvent) || void 0 === c ? void 0 : c.title,
          time: null === (g = i.currentPage) || void 0 === g ? void 0 : g.time
        }
      }, i.info = e.info, i.currentPage = new le, i._sessionId = null, i.uploadingMessages = [], i.isGettingUid = !1, i.lastSentTime = null, i.lastScene = null, i.keepAlive = 3e5, i.scene = void 0, i.currentScene = void 0, i.esid = i.info.esid ? i.info.esid : 1, i.uid = i.info.uid, i.gioId = i.info.gioId, i.path = null, i.query = null, i.visitEvent = {
        context: void 0
      }, i.isPauseSession = !1, i.lastVisitEvent = null, i.lastPageEvent = null, i.cdpObserver = !0, i.locationData = {}, i
    }
    return s(n, [{
      key: "getDeviceId",
      value: function() {
        return this.info.uid
      }
    }, {
      key: "getGioInfo",
      value: function() {
        var e = this,
          t = this.info.userKey || "",
          n = "giou=".concat(this.info.uid, "&gios=").concat(this.sessionId, "&giocs1=").concat(this.info.userId || "", "&gioid=").concat(this.info.gioId || "", "&gioprojectid=").concat(this.growingio.vdsConfig.projectId, "&gioappid=").concat(this.growingio.vdsConfig.appId, "&gioplatform=").concat(gioGlobal.platformConfig.platform, "&giodatasourceid=").concat(this.growingio.vdsConfig.dataSourceId);
        d(this.growingio, "vdsConfig.enableIdMapping") && (n += "&giouserkey=".concat(t));
        var i = d(this.growingio, "vdsConfig.extraParams");
        return i.length > 0 && (n = n + "&" + i.map((function(t) {
          return "gio".concat(t, "=").concat(e.lastVisitEvent[t])
        })).join("&")), n
      }
    }, {
      key: "appListener",
      value: function(e, t, n) {
        if (this.growingio.vdsConfig.debug && console.log("App.", t, Date.now()), "onShow" === t) {
          this._parseScene(n);
          var i = n[0],
            o = i.path,
            r = i.query;
          if (this.lastVisitEvent || (this.lastVisitEvent = {
              path: o,
              query: this.currentPage._getQuery(r)
            }), this.isPauseSession) return;
          var s = Date.now();
          if (this.keepAlive > s - this.lastSentTime && this.lastScene === this.currentScene) return;
          this._sessionId = null, this.growingio.send({
            path: o,
            query: this.currentPage._getQuery(r)
          })
        } else "onHide" === t && (this.info.esid = this.esid, this.lastSentTime = +Date.now(), this.info.syncStorage(), this.lastScene = this.currentScene, this.sendCloseEvent(), this.info.syncStorage())
      }
    }, {
      key: "pageListener",
      value: function(e, t, n) {
        var i = gioGlobal.platformConfig.lisiteners.page;
        if (e.route || this.info.getPagePath(e), this.growingio.vdsConfig.debug && console.log("Page.", e.route, "#", t, Date.now()), t === i.pageShow) {
          var o = d(e, "__displayReporter.query") || d(e, "$page.query") || d(e, "$wx.__displayReporter.query");
          h.isEmpty(o) || "quickApp" !== gioGlobal.gio__platform || this.currentPage.addQuery(e, o), this.isPauseSession ? this.isPauseSession = !1 : (this.currentPage.touch(e), this.sendPage(e)),
            function(e) {
              var t = h.queryParse(e.query);
              t.gioShareId && (P = t.gioShareId)
            }(this.currentPage)
        } else if (t === i.pageLoad) {
          var r = n[0];
          h.isEmpty(r) || "quickApp" === gioGlobal.gio__platform || this.currentPage.addQuery(e, r)
        } else if (t === i.shareApp || t === i.shareTime) {
          var s = null,
            a = null;
          2 > n.length ? 1 === n.length && (n[0].from ? s = n[0] : n[0].title && (a = n[0])) : (s = n[0], a = n[1]), this.isPauseSession = !0, this.sendPageShare(e, s, a, t)
        } else "onTabItemTap" === t && this.sendTabClick(n[0])
      }
    }, {
      key: "actionListener",
      value: function(e, t) {
        var n, i, o, r;
        if (!d(e, "currentTarget.dataset.growingIgnore") && !d(e, "target.dataset.growingIgnore")) {
          var s = gioGlobal.platformConfig.lisiteners.actions;
          if ("_cmlEventProxy" !== t) {
            if ("handleProxy" === t && this.growingio.vueRootVMs && this.growingio.vueRootVMs[null === (n = this.currentPage) || void 0 === n ? void 0 : n.path]) {
              var a = new ye(this.growingio.vueRootVMs[null === (i = this.currentPage) || void 0 === i ? void 0 : i.path]).getHandle(e);
              a && (t = a)
            }
            if ("__e" === t && this.growingio.vueRootVMs && this.growingio.vueRootVMs[null === (o = this.currentPage) || void 0 === o ? void 0 : o.path]) {
              var u = new ye(this.growingio.vueRootVMs[null === (r = this.currentPage) || void 0 === r ? void 0 : r.path]).handleEvent(e);
              u && (t = u)
            }
            if ("_proxy" === t && this.growingio.wepyRootVMs) {
              var c = e.currentTarget.dataset.wpyEvt,
                g = e.type;
              d(this, "growingio.wepyRootVMs.".concat(c, ".").concat(g)) && (t = this.growingio.wepyRootVMs[c][g])
            }
            d(this, "growingio.taroRootVMs.".concat(t)) && (t = this.growingio.taroRootVMs[t]), this.growingio.vdsConfig.debug && console.log("Click on ", t, Date.now()), -1 !== s.click.indexOf(e.type) ? this.sendClick(e, t) : -1 !== s.change.indexOf(e.type) ? this.sendChange(e, t) : -1 !== s.submit.indexOf(e.type) && this.sendSubmit(e, t), "getuserinfo" === e.type && d(e, "detail.userInfo")
          }
        }
      }
    }, {
      key: "sessionId",
      get: function() {
        return null === this._sessionId && (this._sessionId = h.guid()), this._sessionId
      }
    }, {
      key: "setUserId",
      value: function(e, t) {
        if (null == e || "" === e) return this.clearUserId();
        var n = e + "",
          i = this.growingio.info.gioId;
        n && 100 > n.length && (this.info.userId = n, this.info.gioId = n, this.info.userKey = t, ae.emitEvent("setCs1", [n]), i != n && (i && this.updateSessionId(), this.sendVisitEvent(this.lastVisitEvent)))
      }
    }, {
      key: "clearUserId",
      value: function() {
        this.info.userId = null, this.info.userKey = null, ae.emitEvent("clearCs1")
      }
    }, {
      key: "sendPage",
      value: function(e) {
        var t, n, i, o, r = {
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: null === (t = this.currentPage) || void 0 === t ? void 0 : t.path,
              query: null === (n = this.currentPage) || void 0 === n ? void 0 : n.query,
              title: this.info.getPageTitle(e)
            },
            referrer: {
              page: (null === (i = this.lastPageEvent) || void 0 === i ? void 0 : i.path) || "scn:".concat(this.currentScene ? this.currentScene : "NA")
            }
          },
          s = {
            type: "PAGE",
            sendTime: null === (o = this.currentPage) || void 0 === o ? void 0 : o.time,
            context: Object.assign(Object.assign({}, this.visitEvent.context), r),
            session: this.sessionId,
            version: this.growingio.vdsConfig.sdkVer
          };
        this.currentPage.title = r.page.title, this._sendEvent(s)
      }
    }, {
      key: "setPlatformProfile",
      value: function(e) {
        var t = "$basic_";
        switch (L.platform) {
          case "alip":
            t = "$alipay_";
            break;
          case "MinP":
            t = "$wechat_"
        }
        var n = Object.entries(e).reduce((function(e, n) {
          var i = c(n, 2),
            o = i[0],
            r = i[1];
          return Object.assign(Object.assign({}, e), u({}, t + o, r))
        }), {});
        this.setUserAttributes(n)
      }
    }, {
      key: "setUserAttributes",
      value: function(e) {
        if (he(e)) {
          var t = {
            platform: L.platform,
            session: this.sessionId,
            attributes: y(C(e)),
            context: Object.assign(Object.assign({}, this.visitEvent.context), {
              page: this.getPageContext()
            })
          };
          this._sendEvent(t)
        }
      }
    }, {
      key: "track",
      value: function(e, t, n) {
        var i = this;
        if ("string" != typeof e || null == e || 0 === e.length || !e.match(/^\w+$/) || 10 > parseInt(e[0])) console.warn("埋点格式不正确, 事件名只能包含数字，字母和下划线，且不以数字开头, 请参考文档");
        else {
          var o = {
            type: "CUSTOM_EVENT",
            eventKey: e,
            context: Object.assign(Object.assign({}, this.visitEvent.context), {
              page: this.getPageContext(),
              referrer: {
                from: "scn:".concat(this.currentScene ? this.currentScene : "NA")
              },
              network: {
                type: void 0
              }
            }),
            session: this.sessionId
          };
          he(t) && (o.attributes = C(t));
          var r = function(e) {
            if (!e || "object" != g(e)) return null;
            if (e.id && e.key) {
              var t = {
                id: "string" == typeof e.id ? e.id : JSON.stringify(e.id),
                key: "string" == typeof e.key ? e.key : JSON.stringify(e.key)
              };
              return e.attributes && (t.attributes = C(e.attributes)), t
            }
            return null
          }(n);
          r && (o.item = r), this.info.getNetworkType().then((function(e) {
            e && (o.context.network.type = e.networkType), i._sendEvent(o)
          }))
        }
      }
    }, {
      key: "sendCloseEvent",
      value: function() {
        var e, t, n;
        if (!this.isPauseSession) {
          var i = {
            type: "VISIT_CLOSED",
            context: Object.assign(Object.assign({}, this.visitEvent.context), {
              page: {
                domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
                path: null === (e = this.currentPage) || void 0 === e ? void 0 : e.path,
                query: null === (t = this.currentPage) || void 0 === t ? void 0 : t.query,
                time: null === (n = this.currentPage) || void 0 === n ? void 0 : n.time
              }
            })
          };
          this.currentPage.title && (i.context.page.title = this.currentPage.title), this._sendEvent(i)
        }
      }
    }, {
      key: "sendPageShare",
      value: function(e, t, n) {
        var i, o, r, s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "onShareAppMessage";
        if (this.growingio.vdsConfig.followShare) {
          var a = {
            type: "CUSTOM_EVENT",
            eventKey: s,
            attributes: {
              from: t ? t.from : void 0,
              target: t && t.target ? t.target.id : void 0
            },
            context: Object.assign(Object.assign({}, this.visitEvent.context), {
              page: {
                domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
                path: null === (i = this.currentPage) || void 0 === i ? void 0 : i.path,
                query: null === (o = this.currentPage) || void 0 === o ? void 0 : o.query,
                time: null === (r = this.currentPage) || void 0 === r ? void 0 : r.time
              }
            }),
            session: this.sessionId,
            version: this.growingio.vdsConfig.sdkVer
          };
          n && (a.attributes = Object.assign(Object.assign(Object.assign({}, a.attributes), {
            title: n.title,
            path: n.path ? decodeURI(n.path) : void 0
          }), n.attributes)), this.currentPage.title && (a.context.page.title = this.currentPage.title), this._sendEvent(a)
        }
      }
    }, {
      key: "sendTabClick",
      value: function(e) {
        var t, n, i, o = {
          type: "VIEW_CLICK",
          session: this.sessionId,
          context: Object.assign(Object.assign({}, this.visitEvent.context), {
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: null === (t = this.currentPage) || void 0 === t ? void 0 : t.path,
              query: null === (n = this.currentPage) || void 0 === n ? void 0 : n.query,
              time: null === (i = this.currentPage) || void 0 === i ? void 0 : i.time
            }
          }),
          elements: [{
            x: "#onTabItemTap",
            v: e.text,
            idx: e.index,
            h: "string" == typeof e.pagePath ? e.pagePath : JSON.stringify(e.pagePath)
          }]
        };
        this.currentPage.title && (o.context.page.title = this.currentPage.title), this._sendEvent(o)
      }
    }, {
      key: "sendClick",
      value: function(e, t) {
        var n, i, o, r = {
          type: "VIEW_CLICK",
          session: this.sessionId,
          context: Object.assign(Object.assign({}, this.visitEvent.context), {
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: null === (n = this.currentPage) || void 0 === n ? void 0 : n.path,
              query: null === (i = this.currentPage) || void 0 === i ? void 0 : i.query,
              time: null === (o = this.currentPage) || void 0 === o ? void 0 : o.time
            }
          })
        };
        this.currentPage.title && (r.context.page.title = this.currentPage.title);
        var s = e.currentTarget || e.target,
          a = s.id;
        (!a || "swan" === gioGlobal.gio__platform && /^_[0-9a-f]+/.test(a) || f() && /^_n_[0-9]+$/.test(a)) && (a = "");
        var u = {
          x: "".concat(a, "#").concat(t)
        };
        s.dataset.title && (u.v = s.dataset.title), s.dataset.src && (u.h = s.dataset.src), void 0 !== s.dataset.index && (u.idx = /^[\d]+$/.test(s.dataset.index) ? parseInt(s.dataset.index) : -1), r.elements = [u], this._sendEvent(r)
      }
    }, {
      key: "sendSubmit",
      value: function(e, t) {
        var n, i, o, r = {
          type: "FORM_SUBMIT",
          session: this.sessionId,
          context: Object.assign(Object.assign({}, this.visitEvent.context), {
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: null === (n = this.currentPage) || void 0 === n ? void 0 : n.path,
              query: null === (i = this.currentPage) || void 0 === i ? void 0 : i.query,
              time: null === (o = this.currentPage) || void 0 === o ? void 0 : o.time
            }
          })
        };
        this.currentPage.title && (r.context.page.title = this.currentPage.title);
        var s = (e.currentTarget || e.target).id;
        (!s || "swan" === gioGlobal.gio__platform && /^_[0-9a-f]+/.test(s) || f() && /^_n_[0-9]+$/.test(s)) && (s = ""), r.elements = [{
          x: "".concat(s, "#").concat(t)
        }], this._sendEvent(r)
      }
    }, {
      key: "sendChange",
      value: function(e, t) {
        var n, i, o, r = {
          type: "VIEW_CHANGE",
          session: this.sessionId,
          context: Object.assign(Object.assign({}, this.visitEvent.context), {
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: null === (n = this.currentPage) || void 0 === n ? void 0 : n.path,
              query: null === (i = this.currentPage) || void 0 === i ? void 0 : i.query,
              time: null === (o = this.currentPage) || void 0 === o ? void 0 : o.time
            }
          })
        };
        this.currentPage.title && (r.context.page.title = this.currentPage.title);
        var s = e.currentTarget || e.target,
          a = s.id;
        (!a || "swan" === gioGlobal.gio__platform && /^_[0-9a-f]+/.test(a) || f() && /^_n_[0-9]+$/.test(a)) && (a = "");
        var u = {
            x: "".concat(a, "#").concat(t)
          },
          c = d(e, "detail.value") || d(e, "target.attr.value");
        s.dataset && (s.dataset.growingTrack || s.dataset.growingtrack) && ("boolean" == typeof c || c && 0 !== c.length) && ("[object Array]" === Object.prototype.toString.call(c) ? (c = c.join(",")) && (u.v = c) : u.v = c), "change" === e.type && "autoplay" === d(e, "detail.source") || (r.elements = [u], this._sendEvent(r))
      }
    }, {
      key: "identify",
      value: function(e) {
        null != e && 0 !== e.length && this.growingio.login(e)
      }
    }, {
      key: "sendVisitEvent",
      value: function(e) {
        var t, n, i = this,
          o = e.path,
          r = e.query,
          s = this.info.getSystemInfo(),
          a = this.info.getNetworkType(),
          u = {
            app: {
              id: this.growingio.vdsConfig.appId,
              version: this.growingio.vdsConfig.appVer,
              channel: "scn:".concat(this.currentScene ? this.currentScene : "NA")
            },
            page: {
              domain: this.growingio.vdsConfig.appId || this.info.getAppId(),
              path: o || (null === (t = this.lastVisitEvent) || void 0 === t ? void 0 : t.path),
              query: o ? r : null === (n = this.lastVisitEvent) || void 0 === n ? void 0 : n.query
            },
            location: {
              latitude: void 0,
              longitude: void 0
            }
          };
        if (this.systemInfo && this.networkInfo) {
          var g = {
            type: "VISIT",
            version: this.growingio.vdsConfig.sdkVer,
            context: Object.assign(Object.assign({}, u), {
              screen: {
                width: h.getScreenWidth(this.systemInfo),
                height: h.getScreenHeight(this.systemInfo)
              },
              device: {
                brand: this.systemInfo.brand,
                model: this.systemInfo.model,
                platform: L.platform
              },
              operationSystem: {
                name: h.getOS(this.systemInfo.platform),
                version: L.name + " " + this.systemInfo.version
              },
              locale: {
                language: this.systemInfo.language
              },
              network: {
                type: this.networkInfo.networkType
              }
            }),
            session: this.sessionId
          };
          this._sendEvent(g)
        } else Promise.all([s, a]).then((function(e) {
          var t = c(e, 2),
            n = t[0],
            o = t[1],
            r = n || {},
            s = {
              type: "VISIT",
              version: i.growingio.vdsConfig.sdkVer,
              context: Object.assign(Object.assign({}, u), {
                screen: {
                  width: h.getScreenWidth(r),
                  height: h.getScreenHeight(r)
                },
                device: {
                  brand: r.brand,
                  model: r.model,
                  platform: L.platform
                },
                operationSystem: {
                  name: h.getOS(r.platform),
                  version: L.name + " " + r.version
                },
                locale: {
                  language: r.language
                },
                network: {
                  type: o.networkType
                }
              }),
              session: i.sessionId
            };
          i.systemInfo = r, i.networkInfo = o, i._sendEvent(s)
        }))
      }
    }, {
      key: "_sendEvent",
      value: function(e) {
        var t = this;
        if (this.growingio.vdsConfig.dataCollect && (this.growingio.vdsConfig.autotrack || !["VIEW_CLICK", "VIEW_CHANGE", "FORM_SUBMIT"].includes(e.type))) {
          if (e.version = this.growingio.vdsConfig.sdkVer, e.projectKey = this.growingio.vdsConfig.projectId, e.dataSourceId = this.growingio.vdsConfig.dataSourceId, e.anonymousId = this.info.uid, e.timestamp = +Date.now(), this.lastSentTime = +Date.now(), e.esid = this.esid, e.session = this.sessionId, this.info.userKey && (e.userKey = this.info.userKey), this.info.userId && (e.userId = this.info.userId), this.info.gioId && (e.gioId = this.info.gioId), this.locationData && (e.context.location = this.locationData), this.visitEvent = e, this.uid && this.gioId) this.growingio.upload(e);
          else if (this.isGettingUid) this.uploadingMessages.push(e);
          else {
            this.isGettingUid = !0;
            var n = this.info.getStorage(this.info.uidKey),
              i = this.info.getStorage(this.info.gioIdKey);
            Promise.all([n, i]).then((function(n) {
              var i = c(n, 2),
                o = i[0],
                r = i[1],
                s = t.info.uid || o || h.guid();
              for (r && (t.info.gioId = t.info.gioId || r, e.gioId = e.gioId || r), t.info.uid = s, e.anonymousId = s, t.isGettingUid = !1, t.growingio.upload(e); 0 !== t.uploadingMessages.length;) {
                var a = t.uploadingMessages.shift();
                r && (a.gioId = t.info.gioId || a.gioId || r), a.anonymousId = t.info.uid || a.anonymousId || s, t.growingio.upload(a)
              }
            }))
          }
          this.esid++, this.growingio.vdsConfig.canHide && (this.info.esid = this.esid)
        }
      }
    }, {
      key: "_parseScene",
      value: function(e) {
        if ("quickapp" === this.info.platform) {
          var t = this.info.getAppSource().type || "";
          this.currentScene = t
        } else if (e.length > 0) {
          var n = e[0];
          this.currentScene = n.query && n.query.wxShoppingListScene ? n.query.wxShoppingListScene : n.scene ? n.scene : "NA"
        }
      }
    }]), n
  }(),
  be = function() {
    function e() {
      r(this, e), this.config = new te(this), this.uploadingMessages = [], this.launcher = []
    }
    return s(e, [{
      key: "init",
      value: function(e, t, n, i) {
        this.start || (n && "string" != typeof n && (i = n, n = void 0), n || i || (n = void 0, i = {}), i.host && t && e ? ("alip" === L.platform && (i.vue || i.taro || i.cml || i.wepy) && (L.canHook = !0), i.usePlugin && (L.canHook = !1), this.vdsConfig = {
          projectId: e,
          dataSourceId: t,
          appId: n,
          appVer: i.version || "",
          sdkVer: "3.3.9",
          dataCollect: !1 !== i.dataCollect || i.dataCollect,
          host: i.host,
          gtouchHost: i.gtouchHost,
          scheme: i.scheme || "https://",
          debug: i.debug,
          usePlugin: i.usePlugin || !1,
          vue: i.vue || !1,
          taro: i.taro || !1,
          cml: i.cml || !1,
          wepy: i.wepy || !1,
          getInfoHook: m(i.getInfoHook),
          followShare: void 0 !== i.followShare && i.followShare,
          forceLogin: i.forceLogin || !1,
          comAsPage: i.comAsPage || !1,
          compress: i.compress || !1,
          autotrack: !1 !== i.autotrack || i.autotrack,
          ignoreFields: w(i.ignoreFields),
          enableIdMapping: !0 === i.enableIdMapping,
          enableEventStore: !0 === i.enableEventStore,
          extraParams: k(i.extraParams)
        }, gioGlobal.vdsConfig = this.vdsConfig, gioGlobal.platformConfig = L, this.setTrackerHost(i.host), this.setTrackerScheme(i.scheme), this.info = new ce(this), this.observer = new me(this), this.uploader = new ee(this), n || (this.vdsConfig.appId = this.info.getAppId()), this._start(), this.vdsConfig.ignoreFields && console && console.log("%cGrowingIO 忽略以下字段上报: [" + this.vdsConfig.ignoreFields.join(", ") + "]。", "color: #C2950D")) : console.error("GrowingIO SDK初始化失败，请检查你的dataSourceId, projectId 和 host 是否配置正确"))
      }
    }, {
      key: "setConfig",
      value: function(e) {
        this.init(e.projectId, e.dataSourceId, e.appId, e)
      }
    }, {
      key: "send",
      value: function(e) {
        this.start = !0, this.vdsConfig.host && this.appListener(e)
      }
    }, {
      key: "setTrackerScheme",
      value: function(e) {
        this.config.setTrackerScheme(e)
      }
    }, {
      key: "setTrackerHost",
      value: function(e) {
        this.config.setTrackerHost(e)
      }
    }, {
      key: "enableDebug",
      value: function(e) {
        this.config.enableDebug(e)
      }
    }, {
      key: "setDataCollect",
      value: function(e) {
        var t = this.vdsConfig.dataCollect;
        this.config.setDataCollect(e), !0 !== e || t || this.observer.sendVisitEvent(this.observer.lastVisitEvent)
      }
    }, {
      key: "setAutotrack",
      value: function(e) {
        this.config.setAutotrack(e)
      }
    }, {
      key: "appListener",
      value: function(e) {
        var t = this;
        this.observer.sendVisitEvent(e), this.launcher.length > 0 && this.launcher.map((function(e) {
          t.observer[e[0]].apply(t.observer, e[1])
        }))
      }
    }, {
      key: "proxy",
      value: function(e, t) {
        try {
          if ("login" == e) return;
          if (this[e]) this[e].apply(this, t);
          else if (this.observer && this.observer[e]) {
            if (this.start || ["setUserId", "clearUserId", "getGioInfo", "getDeviceId"].includes(e)) return this.observer[e].apply(this.observer, t);
            this.launcher.push([e, t])
          }
        } catch (e) {
          console && console.error(e)
        }
      }
    }, {
      key: "login",
      value: function(e) {
        if (this.vdsConfig.forceLogin) {
          if (this.info.uid = e, this.vdsConfig.forceLogin = !1, this.vdsConfig.dataCollect) {
            var t, n = l(this.uploadingMessages);
            try {
              for (n.s(); !(t = n.n()).done;) {
                var i = t.value;
                i.anonymousId = e, this.upload(i)
              }
            } catch (e) {
              n.e(e)
            } finally {
              n.f()
            }
          }
        } else console.error("GrowingIO: 无效操作！forceLogin为false。")
      }
    }, {
      key: "upload",
      value: function(e) {
        var t = this;
        if (this.vdsConfig.forceLogin) console.warn("GrowingIO: [ForceLogin] is set to true, but openID is null, data collection has been suspended! Call the [identify] function to report openID to resume data collection."), this.uploadingMessages.push(e);
        else {
          var n = this.vdsConfig.ignoreFields;
          ae.emitEvent("upload", [e]), z(this.info, e).forEach((function(e) {
            n && (e = I.apply(void 0, [e].concat(a(n)))), Object.keys(e).forEach((function(t) {
              ["", void 0, null, "undefined", "null"].includes(e[t]) && delete e[t]
            })), "VISIT" === e.eventType && (t.observer.lastVisitEvent = e), "PAGE" === e.eventType && (t.observer.lastPageEvent = e), t.vdsConfig.debug && console.info("generate new event", JSON.stringify(e, 0, 2)), t.uploader.upload(e)
          }))
        }
      }
    }, {
      key: "_start",
      value: function() {
        this.info.onAppHide || (this.vdsConfig.canHide = !0), this._hookPage()
      }
    }, {
      key: "_hookPage",
      value: function() {
        this.vdsConfig.taro ? (this.taroRootVMs = {}, D(this.vdsConfig.taro, this, this.vdsConfig)) : this.vdsConfig.wepy ? (this.wepyRootVMs = {}, function(e, t, n) {
          var i = e.page,
            o = function(e) {
              for (var i = Object.keys(e), o = 0; i.length > o; o++)
                for (var r = Object.keys(e[i[o]]), s = 0; r.length > s; s++)
                  if ("function" == typeof e[i[o]][r[s]]) {
                    var a = ("" + e[i[o]][r[s]]).match(/_vm\.(.+)\(.*\)/);
                    a && a[1] && (t.wepyRootVMs[i[o]] || (t.wepyRootVMs[i[o]] = {}), t.wepyRootVMs[i[o]][r[s]] = a[1]), n.usePlugin && (e[i[o]][r[s]] = V.hook("_proxy", e[i[o]][r[s]]))
                  }
            };
          e.page = function(e, t) {
            return t.handlers && o(t.handlers), V.instrumentPageComponent(e), i(e, t)
          };
          var r = e.component;
          if (e.component = function(e, t) {
              return t.handlers && o(t.handlers), r(e, t)
            }, n.usePlugin) {
            var s = e.app;
            e.app = function(e, t) {
              return e._growing_app_ = !0, s(V.instrument(e), t)
            }
          }
        }(this.vdsConfig.wepy, this, this.vdsConfig)) : this.vdsConfig.cml ? (gioGlobal.platformConfig.hooks.Component = !1, function(e, t) {
          var n = e.createApp,
            i = e.createComponent;
          e.createApp = function(e) {
            return e._growing_app_ = !0, n(V.instrument(e))
          }, e.createComponent = function(e) {
            return i(e.data && e.data.isComponent ? Object.assign(Object.assign({}, e), {
              methods: V.instrument(e.methods)
            }) : e)
          }
        }(this.vdsConfig.cml)) : this.vdsConfig.vue && (this.vueRootVMs = {}, function(e, t) {
          void 0 !== e.mixin && e.mixin({
            created: function() {
              if (this.$options.methods)
                for (var e = Object.keys(this.$options.methods), t = 0, n = Object.keys(this); t < n.length; t++) {
                  var i = n[t];
                  0 > e.indexOf(i) || "function" != typeof this[i] || (Object.defineProperty(this[i], "proxiedName", {
                    value: i
                  }), Object.defineProperty(this[i], "isProxied", {
                    value: !0
                  }))
                }
            },
            beforeMount: function() {
              var e = this.$root;
              e.$mp && "page" === e.$mp.mpType ? e.$mp.page && (t.vueRootVMs[e.$mp.page.route] = e) : "page" === e.mpType && "page" === this.mpType && e.$mp.page && (t.vueRootVMs[e.$mp.page.route || e.$mp.page.is] = e, -1 !== ["wx", "qq", "tt"].indexOf(gioGlobal.gio__platform) && V.instrumentPageComponent(e.$mp.page))
            }
          }), console.log("prox", t.vueRootVMs)
        }(this.vdsConfig.vue, this)), V.initInstrument(this.observer);
        try {
          gioGlobal && L.canHook && L.hooks.Page && (gioGlobal.Page = Page)
        } catch (e) {}
      }
    }]), e
  }(),
  we = function(e, t) {
    if ("string" == typeof t) {
      "?" !== t[0] && (t = "?" + t), e = e.replace(/[[\]]/g, "\\$&");
      var n = RegExp("[?&]" + e + "(=([^&#]*)|&|#|$)").exec(t);
      return n ? n[2] ? decodeURIComponent(n[2].replace(/\+/g, " ")) : "" : null
    }
  };
var Ie = function() {
    function e(t) {
      r(this, e), this.growingio = t, this.namespace = "push-user-status", this.userTagDuration = 432e7, this.eventTagDuration = 864e5, this.handleCs1 = this.handleCs1.bind(this), this.handleClearCs1 = this.handleClearCs1.bind(this)
    }
    return s(e, [{
      key: "handleCs1",
      value: function(e) {
        e !== this.get("cs1") && (this.set("cs1", e), this.set("bcs", void 0), ae.emit("cs1Refresh"))
      }
    }, {
      key: "handleClearCs1",
      value: function() {
        this.set("cs1", void 0), this.set("bcs", void 0)
      }
    }, {
      key: "setIsPreview",
      value: function(e) {
        if (e.q) {
          var t = we("scene", e.q);
          if (t) {
            var n = we("gioMessageId", t);
            if (n) {
              var i = {
                s: "splash",
                pw: "popupWindow",
                p: "push",
                b: "banner",
                ab: "abTest"
              } [we("mt", t)] || "";
              gioGlobal.__growing__.marketingPreview = {
                messageId: n,
                msgType: i
              }
            }
          }
        }
      }
    }, {
      key: "storeFilters",
      value: function(e, t, n) {
        var i = t(),
          o = this.get(i, this.eventTagDuration) || [],
          r = n.call(this, e);
        if (!this.growingio.vdsConfig.enableEventStore && i.indexOf("triggerAttrs") > -1) this.set(i, []);
        else {
          var s = [].concat(a(o), a(r));
          this.set(i, s)
        }
      }
    }, {
      key: "generateEventKey",
      value: function(e) {
        return "".concat(e, "#").concat(this.get("cs1") || "")
      }
    }, {
      key: "_get",
      value: function(e) {
        return this.growingio.info.getStorageSync("".concat(this.namespace, "#").concat(e))
      }
    }, {
      key: "getUserAttrs",
      value: function() {
        var e = this.generateEventKey("userAttrs");
        return this.get(e) || []
      }
    }, {
      key: "getTriggerAttrs",
      value: function() {
        var e = this.generateEventKey("triggerAttrs");
        return this.get(e) || []
      }
    }, {
      key: "set",
      value: function(e, t) {
        var n = this._get(e),
          i = new Date;
        i.setHours(0), i.setMinutes(0), i.setSeconds(0);
        var o = {
          startAt: i.getTime(),
          value: t
        };
        n && function e(t, n) {
          if (g(t) != g(n)) return !1;
          if ("string" == typeof t || "number" == typeof t || "boolean" == typeof t || "function" == typeof t || null == t || null == n) return Object.is(t, n);
          if (Array.isArray(t) && Array.isArray(n)) return t.length === n.length && t.every((function(t, i) {
            return e(t, n[i])
          }));
          if ("[object Object]" === Object.prototype.toString.call(t) && "[object Object]" === Object.prototype.toString.call(n)) {
            var i = Object.keys(t),
              o = Object.keys(n);
            return !(!i.every((function(i) {
              return n.hasOwnProperty(i) && e(t[i], n[i])
            })) || !o.every((function(i) {
              return t.hasOwnProperty(i) && e(n[i], t[i])
            })))
          }
          return !1
        }(o.value, JSON.parse(n).value) || this.growingio.info.setStorageSync("".concat(this.namespace, "#").concat(e), o)
      }
    }, {
      key: "get",
      value: function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.userTagDuration,
          n = this._get(e);
        if (n) {
          var i = JSON.parse(n);
          return Date.now() > i.startAt + t ? void 0 : i.value
        }
      }
    }, {
      key: "getCs1",
      value: function() {
        return this.get("cs1")
      }
    }]), e
  }(),
  _e = function(t) {
    i(a, Ie);
    var n = o(a);

    function a(t) {
      var i;
      return r(this, a), (i = n.call(this, t)).growingio = t, i.handleEvent = i.handleEvent.bind(e(i)), i.addEventListener(), i
    }
    return s(a, [{
      key: "addEventListener",
      value: function() {
        ae.on("appOpen", this.handleEvent), ae.on("upload", this.handleEvent), ae.on("setCs1", this.handleCs1), ae.on("clearCs1", this.handleClearCs1)
      }
    }, {
      key: "handleEvent",
      value: function(e) {
        if (e) switch (e.type || "USER_EVENT") {
          case "VISIT":
            this.storeFilters(e, this.generateEventKey.bind(this, "userAttrs"), this.formatUserFilterVars);
            break;
          case "CUSTOM_EVENT":
            this.storeFilters(e, this.generateEventKey.bind(this, "triggerAttrs"), this.formatEventFilterVars);
          case "PAGE":
            this.setIsPreview(e);
            break;
          case "USER_EVENT":
            this.storeFilters(e, this.generateEventKey.bind(this, "userAttrs"), this.formatUserFilterVars)
        }
      }
    }, {
      key: "formatUserFilterVars",
      value: function(e) {
        var t = e.attributes;
        return t ? Object.keys(t).map((function(e) {
          return {
            key: e,
            value: t[e]
          }
        })) : []
      }
    }, {
      key: "formatEventFilterVars",
      value: function(e) {
        var t = e.attributes;
        return [{
          key: e.eventKey,
          value: "",
          event_variable: t ? Object.keys(t).map((function(e) {
            return {
              key: e,
              value: t[e]
            }
          })) : []
        }]
      }
    }]), a
  }();
try {
  (function(e) {
    Object.defineProperty(Object.prototype, "gioGlobal", {
      get: function() {
        return "quickApp" === e ? global.__proto__ : "my" === e ? $global : global
      },
      configurable: !1,
      enumerable: !1
    })
  })("wx"), gioGlobal.gio__platform = "wx"
} catch (q) {}
var ke = new be,
  Ce = function() {
    var e = arguments[0];
    if (e) {
      var t = 2 > arguments.length ? [] : [].slice.call(arguments, 1);
      if ("init" === e) {
        if (gioGlobal.vdsConfig) return void console.warn("SDK已经初始化成功，请检查是否加载过其他平台sdk");
        if (1 > t.length) return void console.log('初始化 GrowingIO SDK 失败。请使用 gio("init", "你的GrowingIO项目ID", "你的应用APP_ID", options);');
        var n = t[0],
          i = t[1],
          o = t[2],
          r = t[3];
        r && !1 === r.autotrack && console.log("GrowingIO：已关闭无埋点事件"), ke.init(n, i, o, r)
      } else {
        if ("setConfig" !== e) return ke.proxy(e, t);
        if (!t[0]) return void console.log("初始化 GrowingIO SDK 失败。请检查你的config文件是否引入正确");
        if (!t[0].projectId) return void console.log("初始化 GrowingIO SDK 失败。请检查你的 GrowingIO项目ID, 你的应用APP_ID 是否填写正确");
        ke.setConfig(t[0])
      }
    }
  };
console.log("init growingio...");
var Pe = V.GrowingPage,
  Se = V.GrowingComponent,
  Oe = V.GrowingBehavior,
  xe = ae,
  Ee = new _e(ke);
gioGlobal.__growing__ = {
  gioEmitter: xe,
  gio: Ce,
  growingio: ke,
  userStorage: Ee,
  marketingPreview: void 0,
  entry: "cdp"
}, gioGlobal.gio = Ce, exports.GioBehavior = Oe, exports.GioComponent = Se, exports.GioPage = Pe, exports.default = Ce, exports.gioEmitter = xe, exports.growingio = ke;
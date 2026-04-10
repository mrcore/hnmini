var e, t, r, n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/classCallCheck"),
  i = require("../../../@babel/runtime/helpers/createClass"),
  u = require("../../../@babel/runtime/helpers/typeof");
module.exports = (e = {}, r = function(t, r) {
  if (!e[t]) return require(r);
  if (!e[t].status) {
    var n = e[t].m;
    n._exports = n._tempexports;
    var o = Object.getOwnPropertyDescriptor(n, "exports");
    o && o.configurable && Object.defineProperty(n, "exports", {
      set: function(e) {
        "object" === u(e) && e !== n._exports && (n._exports.__proto__ = e.__proto__, Object.keys(e).forEach((function(t) {
          n._exports[t] = e[t]
        }))), n._tempexports = e
      },
      get: function() {
        return n._tempexports
      }
    }), e[t].status = 1, e[t].func(e[t].req, n, n.exports)
  }
  return e[t].m.exports
}, (t = function(t, r, n) {
  e[t] = {
    status: 0,
    func: r,
    req: n,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
})(1729253429773, (function(e, t, r) {
  var n = this && this.__importDefault || function(e) {
    return e && e.__esModule ? e : {
      default: e
    }
  };
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.useGlobalReport = r.initLogger = r.wrapPageConfigWithReport = r.wrapComponentConfigWithReport = void 0;
  var o = n(e("./report/wrapComponentConfigWithReport"));
  r.wrapComponentConfigWithReport = o.default;
  var i = n(e("./report/wrapPageConfigWithReport"));
  r.wrapPageConfigWithReport = i.default;
  var u = e("./report/logger");
  Object.defineProperty(r, "initLogger", {
    enumerable: !0,
    get: function() {
      return u.initLogger
    }
  });
  var a = n(e("./report/globalReporter"));
  r.useGlobalReport = a.default
}), (function(e) {
  return r({
    "./report/wrapComponentConfigWithReport": 1729253429774,
    "./report/wrapPageConfigWithReport": 1729253429777,
    "./report/logger": 1729253429775,
    "./report/globalReporter": 1729253429778
  } [e], e)
})), t(1729253429774, (function(e, t, r) {
  var n = this && this.__importDefault || function(e) {
    return e && e.__esModule ? e : {
      default: e
    }
  };
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var o = e("./logger"),
    i = n(e("./OpTypeEnum"));
  r.default = function(e) {
    if (e.methods) {
      var t = e.methods;
      Object.keys(t).filter((function(e) {
        return "function" == typeof t[e]
      })).forEach((function(e) {
        var r = t[e];
        t[e] = function() {
          for (var t, n = arguments.length, u = new Array(n), a = 0; a < n; a++) u[a] = arguments[a];
          var p = r.apply(this, u);
          return "tap" === (null === (t = null == u ? void 0 : u[0]) || void 0 === t ? void 0 : t.type) && o.logger.addLoggerEvent({
            op: i.default.Tap,
            componentId: this.is,
            eventId: e
          }), p
        }
      }))
    }
    return e
  }
}), (function(e) {
  return r({
    "./logger": 1729253429775,
    "./OpTypeEnum": 1729253429776
  } [e], e)
})), t(1729253429775, (function(e, t, r) {
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.initLogger = r.logger = void 0;
  var n = function() {
    function e(t, r) {
      var n, i;
      o(this, e), this.appid = "", this.loggerEventQueue = [], this.sendTimer = 0, this.appid = r ? null === (n = wx.getAccountInfoSync().plugin) || void 0 === n ? void 0 : n.appId : null === (i = wx.getAccountInfoSync().miniProgram) || void 0 === i ? void 0 : i.appId, this.bizId = t, this.sendPoller()
    }
    return i(e, [{
      key: "sendPoller",
      value: function() {
        var e = this;
        this.loggerEventQueue.length > 0 && this.sendLoggerEvent(), this.sendTimer = setTimeout((function() {
          e.sendPoller()
        }), 2e3)
      }
    }, {
      key: "sendLoggerEvent",
      value: function() {
        var e = this;
        console.log("Send Logger", this.loggerEventQueue);
        var t = Math.floor(Date.now() / 1e3),
          r = this.loggerEventQueue.map((function(r) {
            return {
              biz_id: e.bizId,
              time: t,
              project_id: r.appid,
              page_id: r.pageId,
              component_id: r.componentId,
              event_id: r.eventId,
              op: r.op
            }
          }));
        this.loggerEventQueue = [], wx.request({
          url: "https://cube.weixinbridge.com/cube/report/reportbizdata?f=json",
          method: "POST",
          header: {
            "content-type": "application/x-www-form-urlencoded"
          },
          data: {
            report_items: JSON.stringify(r)
          },
          complete: function() {},
          fail: function(e) {
            console.error("上报打点失败，err:", JSON.stringify(e))
          }
        })
      }
    }, {
      key: "flushQueueSync",
      value: function() {
        return this.sendLoggerEvent(), !0
      }
    }, {
      key: "addLoggerEvent",
      value: function(t) {
        var r = getCurrentPages(),
          n = r[r.length - 1],
          o = Object.assign(Object.assign({}, t), {
            pageId: n.route,
            appid: this.appid
          });
        this.loggerEventQueue.push(o), this.loggerEventQueue.length >= e.BATCH_MAX_AMOUNT && this.sendLoggerEvent()
      }
    }]), e
  }();
  n.BATCH_MAX_AMOUNT = 10, r.logger = new n(3728), r.initLogger = function(e) {
    var t = e.bizId,
      o = e.isPlugin;
    r.logger = new n(t, o)
  }
}), (function(e) {
  return r({} [e], e)
})), t(1729253429776, (function(e, t, r) {
  var n;
  Object.defineProperty(r, "__esModule", {
      value: !0
    }),
    function(e) {
      e[e.Tap = 1] = "Tap", e[e.PageImpr = 2] = "PageImpr", e[e.ScrollToBottom = 3] = "ScrollToBottom"
    }(n || (n = {})), r.default = n
}), (function(e) {
  return r({} [e], e)
})), t(1729253429777, (function(e, t, r) {
  var o = this && this.__awaiter || function(e, t, r, n) {
      return new(r || (r = Promise))((function(o, i) {
        function u(e) {
          try {
            p(n.next(e))
          } catch (e) {
            i(e)
          }
        }

        function a(e) {
          try {
            p(n.throw(e))
          } catch (e) {
            i(e)
          }
        }

        function p(e) {
          var t;
          e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
            e(t)
          }))).then(u, a)
        }
        p((n = n.apply(e, t || [])).next())
      }))
    },
    i = this && this.__importDefault || function(e) {
      return e && e.__esModule ? e : {
        default: e
      }
    };
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var u = e("./logger"),
    a = i(e("./OpTypeEnum")),
    p = new Set(["onReady", "onReachBottom"]);
  r.default = function(e) {
    var t = e.onReady;
    e.onReady = function() {
      for (var e = arguments.length, r = new Array(e), i = 0; i < e; i++) r[i] = arguments[i];
      return o(this, void 0, void 0, n().mark((function e() {
        return n().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("function" != typeof t) {
                e.next = 3;
                break
              }
              return e.next = 3, t.apply(this, r);
            case 3:
              u.logger.addLoggerEvent({
                op: a.default.PageImpr,
                eventId: "onReady"
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), e, this)
      })))
    };
    var r = e.onReachBottom;
    e.onReachBottom = function() {
      for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
      return o(this, void 0, void 0, n().mark((function e() {
        return n().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("function" != typeof r) {
                e.next = 3;
                break
              }
              return e.next = 3, r.apply(this, t);
            case 3:
              u.logger.addLoggerEvent({
                op: a.default.ScrollToBottom,
                eventId: "onReachBottom"
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), e, this)
      })))
    };
    var i = e.onHide;
    return e.onHide = function() {
      for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
      return o(this, void 0, void 0, n().mark((function e() {
        return n().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("function" != typeof i) {
                e.next = 3;
                break
              }
              return e.next = 3, i.apply(this, t);
            case 3:
              u.logger.flushQueueSync();
            case 4:
            case "end":
              return e.stop()
          }
        }), e, this)
      })))
    }, Object.keys(e).filter((function(t) {
      return "function" == typeof e[t] && !p.has(t)
    })).forEach((function(t) {
      var r = e[t];
      e[t] = function() {
        for (var e, n = arguments.length, o = new Array(n), i = 0; i < n; i++) o[i] = arguments[i];
        var p = r.apply(this, o);
        return "tap" === (null === (e = null == o ? void 0 : o[0]) || void 0 === e ? void 0 : e.type) && u.logger.addLoggerEvent({
          op: a.default.Tap,
          eventId: t
        }), p
      }
    })), e
  }
}), (function(e) {
  return r({
    "./logger": 1729253429775,
    "./OpTypeEnum": 1729253429776
  } [e], e)
})), t(1729253429778, (function(e, t, r) {
  var n = this && this.__importDefault || function(e) {
    return e && e.__esModule ? e : {
      default: e
    }
  };
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var o = n(e("./wrapComponentConfigWithReport")),
    i = n(e("./wrapPageConfigWithReport"));
  r.default = function() {
    var e, t = Component;
    Component = (e = t, function(t) {
      return e(o.default(t))
    });
    var r, n = Page;
    Page = (r = n, function(e) {
      return r(i.default(e))
    })
  }
}), (function(e) {
  return r({
    "./wrapComponentConfigWithReport": 1729253429774,
    "./wrapPageConfigWithReport": 1729253429777
  } [e], e)
})), r(1729253429773));
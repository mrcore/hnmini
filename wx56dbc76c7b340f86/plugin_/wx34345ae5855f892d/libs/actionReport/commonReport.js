var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, n = 1, s = arguments.length; n < s; n++)
        for (var r in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, n, s) {
    return new(n || (n = Promise))((function(r, i) {
      function o(e) {
        try {
          u(s.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
        try {
          u(s.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(o, a)
      }
      u((s = s.apply(e, t || [])).next())
    }))
  },
  n = function(e, t) {
    var n, s, r, i, o = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function a(i) {
      return function(a) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (n = 1, s && (r = 2 & i[0] ? s.return : i[0] ? s.throw || ((r = s.return) && r.call(s), 0) : s.next) && !(r = r.call(s, i[1])).done) return r;
            switch (s = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
                break;
              case 4:
                return o.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                o.label++, s = i[1], i = [0];
                continue;
              case 7:
                i = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(r = o.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  o = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  o.label = i[1];
                  break
                }
                if (6 === i[0] && o.label < r[1]) {
                  o.label = r[1], r = i;
                  break
                }
                if (r && o.label < r[2]) {
                  o.label = r[2], o.ops.push(i);
                  break
                }
                r[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            i = t.call(e, o)
          } catch (e) {
            i = [6, e], s = 0
          } finally {
            n = r = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var s = require("./reportConfig"),
  r = require("./utils"),
  i = require("../appInfo"),
  o = require("../reporter"),
  a = require("../logger/index"),
  u = require("../request/productMinorRequest/cgi"),
  c = 0,
  p = function() {
    function p() {
      this.rememberContext = !1, this.queue = [], this.cached = [], this.pendingForCompleteDataQueue = [], this.loading = !1, this.systemInfo = {}, this.hasGetInnerOptions = !1, this.innerOptions = {}, this.innerOptionsCbs = [], this.sessionParams = {}, this.sceneNoteQuery = {}, this.accountInfo = {}, this.scene = 0, this.isPreRender = !1, this.visitStart = 0;
      var e = wx.getSystemInfoSync(),
        t = e.brand,
        n = e.model,
        s = e.version,
        o = e.system,
        a = e.platform,
        u = e.SDKVersion,
        c = e.benchmarkLevel;
      this.systemInfo = {
        platform: r.getPlatformEnum(a),
        clientVersion: s,
        deviceModel: n,
        deviceBrand: t,
        system: o,
        libVersion: u,
        benchmarkLevel: c
      };
      var p = wx.getAccountInfoSync(),
        h = p.miniProgram.appId,
        l = p.plugin.version,
        d = i.default.info.sourceType;
      this.accountInfo = {
        appId: h,
        pluginVersion: l,
        sourceType: d
      }
    }
    return p.prototype.setInnerOptions = function(e) {
      return t(this, void 0, void 0, (function() {
        var t, s, i;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              this.hasGetInnerOptions = !0, this.innerOptions = Object.assign(this.innerOptions, {
                sessionId: e.sessionid || e.sessionId,
                sceneNote: e.scene_note || "",
                query: e.query || {},
                pagePath: "pages/index/index" !== e.path ? e.path : "__plugin__/wx34345ae5855f892d/pages/home/home",
                scene: e.scene,
                mode: e.mode || "default"
              }), ((t = this.getPath()[1]).indexOf("pages/productDetail/productDetail") > -1 || t.indexOf("pages/cpsProductDetail/cpsProductDetail") > -1) && this.setSessionParams({
                queryId: t
              }), s = r.getSceneNoteByScene(e.scene, e.scene_note), this.sceneNoteQuery = Object.assign(this.sceneNoteQuery, s), this.scene = e.scene, i = 0, n.label = 1;
            case 1:
              return i < this.innerOptionsCbs.length ? [4, this.innerOptionsCbs[i]()] : [3, 4];
            case 2:
              n.sent(), n.label = 3;
            case 3:
              return i++, [3, 1];
            case 4:
              return this.innerOptionsCbs = [], this.flushPendingForCompleteDataQueue(), console.log("[setinneroptions]", this.innerOptions), [2]
          }
        }))
      }))
    }, p.prototype.setIsPreRender = function(e) {
      this.isPreRender = e
    }, p.prototype.addInnerOptionsCbs = function(e) {
      this.innerOptionsCbs.push(e)
    }, p.prototype.getPath = function() {
      var e, t, n, s, i = ["", ""],
        o = getCurrentPages(),
        a = o.length;
      return i[1] = r.getPath(null === (e = o[a - 1]) || void 0 === e ? void 0 : e.route, null === (t = o[a - 1]) || void 0 === t ? void 0 : t.options), a > 1 && (i[0] = r.getPath(null === (n = o[a - 2]) || void 0 === n ? void 0 : n.route, null === (s = o[a - 2]) || void 0 === s ? void 0 : s.options)), this.innerOptions.pagePath = i[1], i
    }, p.prototype.reset = function() {
      this.innerOptions = {}, this.pendingForCompleteDataQueue = [], this.sceneNoteQuery = {}, this.hasGetInnerOptions = !1, this.rememberContext = !1, this.sessionParams = {}
    }, p.prototype.getLogidReporter = function(e) {
      var t = this;
      return function(n) {
        t.send(e, n)
      }
    }, p.prototype.setSessionParams = function(e) {
      var t = this;
      s.sessionParamsConfig.forEach((function(n) {
        e[n] && (t.sessionParams[n] = e[n])
      }))
    }, p.prototype.getSessionParams = function() {
      return "{}" !== JSON.stringify(this.sessionParams) ? JSON.stringify(this.sessionParams) : ""
    }, p.prototype.getOrderPayDetailExtraInfo = function() {
      this._checkInitInnerOptions();
      var e = this.getSessionParams();
      return JSON.stringify({
        scene: this.innerOptions.scene,
        sessionid: this.innerOptions.sessionId,
        session_params: e,
        sceneNote: this.innerOptions.sceneNote,
        sourceType: this.accountInfo.sourceType
      })
    }, p.prototype.send = function(s, i) {
      return t(this, void 0, void 0, (function() {
        var t, o;
        return n(this, (function(n) {
          return this.hasGetInnerOptions ? (t = this.getPath(), o = e(e(e(e(e(e({
            pagePath: t[1],
            lastPage: i.lastPage ? i.lastPage : t[0],
            sessionParams: this.getSessionParams()
          }, this.sessionParams), this.systemInfo), this.innerOptions), this.accountInfo), i), this.sceneNoteQuery), this.addQueue(r.getCommonReqDataFromQuery(s, o)), [2]) : (this.pendingForCompleteDataQueue.push({
            logid: s,
            data: i
          }), [2])
        }))
      }))
    }, p.prototype.startTimer = function() {
      var e = this;
      this.resetTimer(), c = setTimeout((function() {
        return t(e, void 0, void 0, (function() {
          return n(this, (function(e) {
            switch (e.label) {
              case 0:
                return [4, this.flushQueue()];
              case 1:
                return e.sent(), this.startTimer(), [2]
            }
          }))
        }))
      }), 3e3)
    }, p.prototype.resetTimer = function() {
      c && clearTimeout(Number(c))
    }, p.prototype.genSessionId = function() {
      return +new Date + "" + Math.floor(100 * Math.random() * 1e3)
    }, p.prototype.flushQueue = function() {
      return t(this, void 0, void 0, (function() {
        var e;
        return n(this, (function(t) {
          switch (t.label) {
            case 0:
              if (!this.queue.length) return [2];
              this.loading = !0, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, u.WxaProductCommReport({
                data: this.queue
              })];
            case 2:
              return t.sent(), [3, 4];
            case 3:
              return e = t.sent(), console.log("[Common Action Report Error]", e), [3, 4];
            case 4:
              return this.loading = !1, this.queue = this.cached, this.cached = [], [2]
          }
        }))
      }))
    }, p.prototype.addQueue = function(e) {
      this.loading ? this.cached.push(e) : this.queue.push(e)
    }, p.prototype.flushPendingForCompleteDataQueue = function() {
      var e = this;
      this.pendingForCompleteDataQueue.forEach((function(t) {
        e.send(t.logid, t.data)
      })), this.pendingForCompleteDataQueue = []
    }, p.prototype._checkInitInnerOptions = function() {
      try {
        if (this.innerOptions.scene) return;
        var e = wx.getEnterOptionsSync();
        this.innerOptions.scene = e.scene, new Promise((function(e) {
          try {
            (0, require("/__wx__/plugin-private-api").getInnerEnterOptions)({
              success: function(t) {
                return e(t)
              },
              fail: function(t) {
                return e(t)
              }
            })
          } catch (t) {
            e(t)
          }
        })).then((function(t) {
          o.reporter.addReport({
            event_name: "CommonReportInitError",
            key: "catchError",
            page: "CommonReport",
            detail: {
              data: {
                launchOptions: e,
                innerOptionsMsg: t
              }
            }
          }), o.reporter.send(), a.default.log("[_checkInitInnerOptions]", {
            launchOptions: e
          })
        }))
      } catch (e) {
        o.reporter.addReport({
          event_name: "CommonReportInitError",
          key: "catchError",
          page: "CommonReport",
          detail: {
            data: {
              e: e
            }
          }
        }), o.reporter.send(), a.default.log("[_checkInitInnerOptions]", {
          e: e
        })
      }
    }, p
  }();
exports.default = new p;
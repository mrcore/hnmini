var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(i, s) {
      function o(e) {
        try {
          c(r.next(e))
        } catch (e) {
          s(e)
        }
      }

      function a(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          s(e)
        }
      }

      function c(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(o, a)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, i, s, o = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function a(s) {
      return function(a) {
        return function(s) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (n = 1, r && (i = 2 & s[0] ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
            switch (r = 0, i && (s = [2 & s[0], i.value]), s[0]) {
              case 0:
              case 1:
                i = s;
                break;
              case 4:
                return o.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                o.label++, r = s[1], s = [0];
                continue;
              case 7:
                s = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(i = o.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  o = 0;
                  continue
                }
                if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                  o.label = s[1];
                  break
                }
                if (6 === s[0] && o.label < i[1]) {
                  o.label = i[1], i = s;
                  break
                }
                if (i && o.label < i[2]) {
                  o.label = i[2], o.ops.push(s);
                  break
                }
                i[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            s = t.call(e, o)
          } catch (e) {
            s = [6, e], r = 0
          } finally {
            n = i = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../logger/index"),
  r = require("../../reporter"),
  i = require("../../util"),
  s = require("./reportClickStream"),
  o = function(e) {
    r.reporter.addReport(e), r.reporter.send()
  },
  a = function() {
    function r() {
      this.miniScene = 0, this.sceneNote = "", this.requestId = "", this._getSceneNoteJsApiFailTimes = 0, this._maxFailTime = 5, this._sessionId = "", this._isPreRender = !1
    }
    return r.prototype.init = function() {
      var e = wx.getEnterOptionsSync();
      n.default.log("getEnterOptionsSync in apponshow", e);
      var t = (null == e ? void 0 : e.sessionId) || "",
        r = "",
        a = 0,
        c = !1,
        u = !1;
      if (this._isPreRender = !!e.prerender, n.default.log("apponshow _isPreRender", this._isPreRender), this._isPreRender) this.reset();
      else {
        if (a = e.scene, e.query && e.query.requestId && (r = e.query.requestId || ""), i.checkInLive(a)) {
          var l = e.nativeExtraData;
          if (l && l.extraData) r = JSON.parse(l.extraData).requestId || ""
        }
        c = t === this._sessionId, u = !!(r.length > 0), (!c || c && u) && (n.default.log("apponshow setrequestid"), this.reset(), this.miniScene = a, this.requestId = r), c && u && o({
          event_name: "SameSessionError",
          key: t,
          ext_key: r,
          detail: {
            isSameSession: c,
            hasRequestId: u
          },
          scene: a
        })
      }
      this._sessionId = t, o({
        event_name: "InitRequestBaseInfo",
        key: "" + a,
        ext_key: r,
        detail: {
          enterOptions: e,
          isSameSession: c,
          hasRequestId: u
        },
        scene: a
      }), s.default({
        extParam: JSON.stringify({
          enterOptions: e,
          scene: a,
          requestId: r
        }),
        interfaceName: "appShow"
      })
    }, r.prototype.reset = function() {
      this.miniScene = 0, this.sceneNote = "", this.requestId = ""
    }, r.prototype.setSceneNote = function(e) {
      this.sceneNote = e.scene_note || ""
    }, r.prototype.setRequestIdInHalfPage = function(n) {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return !this.requestId && n && (this.requestId = n), [2]
        }))
      }))
    }, r.prototype.getSceneInfo = function() {
      return e(this, void 0, void 0, (function() {
        var e, n, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return this.miniScene || this._isPreRender || this.init(), e = function(e) {
                for (var t = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_=-", n = "", r = e; r > 0; --r) n += t[Math.floor(Math.random() * t.length)];
                return n
              }(15), !i.checkInLive(this.miniScene) || this.sceneNote || this._isPreRender ? [3, 2] : [4, this._getSceneNoteByInnerOptions()];
            case 1:
              n = t.sent(), this.sceneNote = n.sceneNote, r = {
                event_name: "GetSceneNoteInfo",
                key: this.sceneNote ? "getSceneNoteSuccess" : "getSceneNoteFail",
                ext_key: e,
                detail: n
              }, o(r), t.label = 2;
            case 2:
              return [2, {
                sceneInfo: {
                  scene: this.miniScene,
                  sceneNote: this.sceneNote,
                  requestId: this.requestId
                },
                reqRandomStr: e
              }]
          }
        }))
      }))
    }, r.prototype._getSceneNoteByInnerOptions = function() {
      var e = this;
      return new Promise((function(t) {
        var r = {
          res: null,
          type: "default",
          sceneNote: ""
        };
        try {
          if (e._getSceneNoteJsApiFailTimes > e._maxFailTime) throw r.type = "maxTimesFail", new Error("maxFail");
          (0, require("/__wx__/plugin-private-api").getInnerEnterOptions)({
            success: function(e) {
              r.sceneNote = e.scene_note || "", r.type = "success", r.res = e, t(r)
            },
            fail: function(t) {
              throw n.default.log("getInnerEnterOptions fail:", t), r.type = "fail", r.res = t, e._getSceneNoteJsApiFailTimes += 1, new Error("fail")
            },
            complete: function() {}
          })
        } catch (e) {
          t(r)
        }
      }))
    }, r
  }();
exports.default = new a;
var t = function(t, e, n, o) {
    return new(n || (n = Promise))((function(r, u) {
      function i(t) {
        try {
          c(o.next(t))
        } catch (t) {
          u(t)
        }
      }

      function s(t) {
        try {
          c(o.throw(t))
        } catch (t) {
          u(t)
        }
      }

      function c(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(i, s)
      }
      c((o = o.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var n, o, r, u, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return u = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function() {
      return this
    }), u;

    function s(u) {
      return function(s) {
        return function(u) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, o && (r = 2 & u[0] ? o.return : u[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, u[1])).done) return r;
            switch (o = 0, r && (u = [2 & u[0], r.value]), u[0]) {
              case 0:
              case 1:
                r = u;
                break;
              case 4:
                return i.label++, {
                  value: u[1],
                  done: !1
                };
              case 5:
                i.label++, o = u[1], u = [0];
                continue;
              case 7:
                u = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                  i = 0;
                  continue
                }
                if (3 === u[0] && (!r || u[1] > r[0] && u[1] < r[3])) {
                  i.label = u[1];
                  break
                }
                if (6 === u[0] && i.label < r[1]) {
                  i.label = r[1], r = u;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(u);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            u = e.call(t, i)
          } catch (t) {
            u = [6, t], o = 0
          } finally {
            n = r = 0
          }
          if (5 & u[0]) throw u[1];
          return {
            value: u[0] ? u[1] : void 0,
            done: !0
          }
        }([u, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("./reporter"),
  o = 1,
  r = 2,
  u = new(function() {
    function u() {
      this.hasAuth = !1, this.initAuth = !1, this.initAuth = !1, this.hasAuth = !1, console.log("Authorize init")
    }
    return u.prototype.checkHasAuth = function() {
      return t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("initAuth", this.initAuth), [4, this.getAuth()];
            case 1:
              return t.sent(), [2, this.hasAuth]
          }
        }))
      }))
    }, u.prototype.getAuth = function() {
      return t(this, void 0, void 0, (function() {
        var t, n, o;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, this.getAuthInfo()];
            case 1:
              if (t = e.sent(), this.initAuth = !0, t.respData) {
                if (n = JSON.parse(t.respData.data), !(o = n.auth_item_list.find((function(t) {
                    return "scope.eCommercePluginAuths" === t.scope
                  })))) return this.hasAuth = !1, [2];
                1 === o.state ? this.hasAuth = !0 : this.hasAuth = !1
              } else this.hasAuth = !1;
              return [2]
          }
        }))
      }))
    }, u.prototype.setAuth = function() {
      return t(this, void 0, void 0, (function() {
        var t;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, this.setAuthFactory(o)];
            case 1:
              return (t = e.sent()).err_code && t.err_code > 0 ? (wx.showToast({
                title: "授权失败，请稍后再试",
                icon: "none",
                duration: 2e3
              }), n.reporter.addReport({
                event_name: "setPluginAuthScopeFail",
                key: "errcode",
                err_code: t.err_code,
                detail: t
              }), n.reporter.send(), [2, !1]) : (this.hasAuth = !0, [2, !0])
          }
        }))
      }))
    }, u.prototype.cancelAuth = function() {
      return this.setAuthFactory(r)
    }, u.prototype.setAuthFail = function() {
      wx.showToast({
        title: "授权失败，请稍后再试",
        icon: "none",
        duration: 2e3
      })
    }, u.prototype.setAuthSuccess = function() {
      this.hasAuth = !0
    }, u.prototype.setAuthFactory = function(t) {
      return new Promise((function(e) {
        var o = {
          scope_list: ["scope.eCommercePluginAuths"],
          type: t
        };
        wx.operateWXData({
          apiName: "SetPluginAuthScope",
          reqData: o,
          success: function(t) {
            n.reporter.addReport({
              event_name: "setPluginAuthScopeSuccess",
              key: "cgiSuccess",
              ext_key: "SetPluginAuthScope"
            }), e(t)
          },
          fail: function(t) {
            n.reporter.addReport({
              event_name: "setPluginAuthScopeFail",
              key: "cgiFail",
              ext_key: "SetPluginAuthScope",
              detail: {
                query: o,
                res: t
              }
            }), n.reporter.send(), e(t)
          },
          complete: function() {
            console.log("setAuthFactory complete")
          }
        })
      }))
    }, u.prototype.getAuthInfo = function() {
      return new Promise((function(t, e) {
        wx.operateWXData({
          apiName: "GetPluginAuthScope",
          reqData: {
            scope_list: ["scope.eCommercePluginAuths"]
          },
          success: function(e) {
            console.log("getAuthInfo success", e), t(e)
          },
          fail: function(t) {
            console.log("getAuthInfo fail", t), e(t)
          },
          complete: function() {
            console.log("getAuthInfo complete")
          }
        })
      }))
    }, u
  }());
exports.default = u;
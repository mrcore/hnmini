var t, e, n, o = require("../../../@babel/runtime/helpers/typeof");
module.exports = (t = {}, n = function(e, n) {
  if (!t[e]) return require(n);
  if (!t[e].status) {
    var r = t[e].m;
    r._exports = r._tempexports;
    var i = Object.getOwnPropertyDescriptor(r, "exports");
    i && i.configurable && Object.defineProperty(r, "exports", {
      set: function(t) {
        "object" === o(t) && t !== r._exports && (r._exports.__proto__ = t.__proto__, Object.keys(t).forEach((function(e) {
          r._exports[e] = t[e]
        }))), r._tempexports = t
      },
      get: function() {
        return r._tempexports
      }
    }), t[e].status = 1, t[e].func(t[e].req, r, r.exports)
  }
  return t[e].m.exports
}, (e = function(e, n, o) {
  t[e] = {
    status: 0,
    func: n,
    req: o,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
})(1729253429768, (function(t, e, n) {
  Object.defineProperty(n, "__esModule", {
    value: !0
  }), n.StoreBehavior = n.Storex = void 0;
  var o = t("./storex");
  n.Storex = o.default;
  var r = t("./storeBehavior");
  n.StoreBehavior = r.default, n.default = o.default
}), (function(t) {
  return n({
    "./storex": 1729253429769,
    "./storeBehavior": 1729253429772
  } [t], t)
})), e(1729253429769, (function(t, e, n) {
  var o, r = this && this.__extends || (o = function(t, e) {
    return (o = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(t, e) {
        t.__proto__ = e
      } || function(t, e) {
        for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
      })(t, e)
  }, function(t, e) {
    function n() {
      this.constructor = t
    }
    o(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
  });
  Object.defineProperty(n, "__esModule", {
    value: !0
  }), n.Storex = void 0;
  var i = function(t) {
    function e(e) {
      return t.call(this, e.name || "root", e) || this
    }
    return r(e, t), e
  }(t("./storexModule").StorexModule);
  n.Storex = i, n.default = i
}), (function(t) {
  return n({
    "./storexModule": 1729253429770
  } [t], t)
})), e(1729253429770, (function(t, e, n) {
  var o = this && this.__awaiter || function(t, e, n, o) {
      return new(n || (n = Promise))((function(r, i) {
        function a(t) {
          try {
            u(o.next(t))
          } catch (t) {
            i(t)
          }
        }

        function s(t) {
          try {
            u(o.throw(t))
          } catch (t) {
            i(t)
          }
        }

        function u(t) {
          var e;
          t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
            t(e)
          }))).then(a, s)
        }
        u((o = o.apply(t, e || [])).next())
      }))
    },
    r = this && this.__generator || function(t, e) {
      var n, o, r, i, a = {
        label: 0,
        sent: function() {
          if (1 & r[0]) throw r[1];
          return r[1]
        },
        trys: [],
        ops: []
      };
      return i = {
        next: s(0),
        throw: s(1),
        return: s(2)
      }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
        return this
      }), i;

      function s(i) {
        return function(s) {
          return function(i) {
            if (n) throw new TypeError("Generator is already executing.");
            for (; a;) try {
              if (n = 1, o && (r = 2 & i[0] ? o.return : i[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, i[1])).done) return r;
              switch (o = 0, r && (i = [2 & i[0], r.value]), i[0]) {
                case 0:
                case 1:
                  r = i;
                  break;
                case 4:
                  return a.label++, {
                    value: i[1],
                    done: !1
                  };
                case 5:
                  a.label++, o = i[1], i = [0];
                  continue;
                case 7:
                  i = a.ops.pop(), a.trys.pop();
                  continue;
                default:
                  if (!((r = (r = a.trys).length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                    a = 0;
                    continue
                  }
                  if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                    a.label = i[1];
                    break
                  }
                  if (6 === i[0] && a.label < r[1]) {
                    a.label = r[1], r = i;
                    break
                  }
                  if (r && a.label < r[2]) {
                    a.label = r[2], a.ops.push(i);
                    break
                  }
                  r[2] && a.ops.pop(), a.trys.pop();
                  continue
              }
              i = e.call(t, a)
            } catch (t) {
              i = [6, t], o = 0
            } finally {
              n = r = 0
            }
            if (5 & i[0]) throw i[1];
            return {
              value: i[0] ? i[1] : void 0,
              done: !0
            }
          }([i, s])
        }
      }
    };
  Object.defineProperty(n, "__esModule", {
    value: !0
  }), n.StorexModule = void 0;
  var i = t("./stateHandler"),
    a = function() {
      function t(t, e) {
        if (this._modules = {}, this._namespace = "", this.name = t, this.namespaced = !!e.namespaced, this.state = e.state || {}, this.actions = new i.default(e.actions || {}), this.mutations = new i.default(e.mutations || {}), this.namespace = t, this._rootModule = this, e.modules)
          for (var n in e.modules) this.addModule(n, e.modules[n])
      }
      return Object.defineProperty(t.prototype, "rootModule", {
        get: function() {
          return this._rootModule
        },
        set: function(t) {
          for (var e in this._rootModule = t, this._modules) this._modules[e].rootModule = t
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(t.prototype, "parentModule", {
        get: function() {
          return this._parentModule
        },
        set: function(t) {
          this._parentModule = t || void 0, this.namespace = this.name
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(t.prototype, "namespace", {
        get: function() {
          return this._namespace
        },
        set: function(t) {
          var e = this.parentModule ? this.parentModule.namespace : "/";
          for (var n in this.namespaced ? this._namespace = "" + e + t : this._namespace = e, this._modules) this._modules[n].namespace = n;
          this.actions.namespace = this.namespace, this.mutations.namespace = this.namespace
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(t.prototype, "wxComponent", {
        get: function() {
          return this._wxComponent
        },
        set: function(t) {
          this._wxComponent = t
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.addModule = function(e, n) {
        return this._modules[e] ? (console.warn("[Storex] Module name exists:", e), this._modules[e]) : (this._modules[e] = new t(e, n), this._modules[e].rootModule = this, this._modules[e].parentModule = this, this._modules[e])
      }, t.prototype.getModule = function(t) {
        return this._modules[t] || void 0
      }, t.prototype.commit = function(t, e) {
        var n = "string" == typeof t ? [t, e] : [t.type, t],
          o = n[0],
          r = n[1];
        console.debug("[Storex] commit", "" + this.namespace + o), this.rootModule._walkMutation("" + this.namespace + o, r)
      }, t.prototype.dispatch = function(t, e) {
        return o(this, void 0, void 0, (function() {
          var n, o, i;
          return r(this, (function(r) {
            return n = "string" == typeof t ? [t, e] : [t.type, t], o = n[0], i = n[1], console.debug("[Storex] dispatch", "" + this.namespace + o), [2, this.rootModule._walkAction("" + this.namespace + o, i)]
          }))
        }))
      }, t.prototype._walkAction = function(t, e) {
        return o(this, void 0, void 0, (function() {
          var n, o, i, a;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return [4, this.actions.execAsync(this, t, {
                  state: this.state,
                  dispatch: this.dispatch,
                  commit: this.commit,
                  rootState: this.rootModule.state
                }, e)];
              case 1:
                for (o in r.sent(), n = [], this._modules) n.push(o);
                i = 0, r.label = 2;
              case 2:
                return i < n.length ? (a = n[i], [4, this._modules[a]._walkAction(t, e)]) : [3, 5];
              case 3:
                r.sent(), r.label = 4;
              case 4:
                return i++, [3, 2];
              case 5:
                return [2]
            }
          }))
        }))
      }, t.prototype._walkMutation = function(t, e) {
        for (var n in this.mutations.exec(this, t, {
            state: this.state
          }, e), this._modules) this._modules[n]._walkMutation(t, e)
      }, t
    }();
  n.StorexModule = a, n.default = a
}), (function(t) {
  return n({
    "./stateHandler": 1729253429771
  } [t], t)
})), e(1729253429771, (function(t, e, n) {
  var o = this && this.__awaiter || function(t, e, n, o) {
      return new(n || (n = Promise))((function(r, i) {
        function a(t) {
          try {
            u(o.next(t))
          } catch (t) {
            i(t)
          }
        }

        function s(t) {
          try {
            u(o.throw(t))
          } catch (t) {
            i(t)
          }
        }

        function u(t) {
          var e;
          t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
            t(e)
          }))).then(a, s)
        }
        u((o = o.apply(t, e || [])).next())
      }))
    },
    r = this && this.__generator || function(t, e) {
      var n, o, r, i, a = {
        label: 0,
        sent: function() {
          if (1 & r[0]) throw r[1];
          return r[1]
        },
        trys: [],
        ops: []
      };
      return i = {
        next: s(0),
        throw: s(1),
        return: s(2)
      }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
        return this
      }), i;

      function s(i) {
        return function(s) {
          return function(i) {
            if (n) throw new TypeError("Generator is already executing.");
            for (; a;) try {
              if (n = 1, o && (r = 2 & i[0] ? o.return : i[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, i[1])).done) return r;
              switch (o = 0, r && (i = [2 & i[0], r.value]), i[0]) {
                case 0:
                case 1:
                  r = i;
                  break;
                case 4:
                  return a.label++, {
                    value: i[1],
                    done: !1
                  };
                case 5:
                  a.label++, o = i[1], i = [0];
                  continue;
                case 7:
                  i = a.ops.pop(), a.trys.pop();
                  continue;
                default:
                  if (!((r = (r = a.trys).length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                    a = 0;
                    continue
                  }
                  if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                    a.label = i[1];
                    break
                  }
                  if (6 === i[0] && a.label < r[1]) {
                    a.label = r[1], r = i;
                    break
                  }
                  if (r && a.label < r[2]) {
                    a.label = r[2], a.ops.push(i);
                    break
                  }
                  r[2] && a.ops.pop(), a.trys.pop();
                  continue
              }
              i = e.call(t, a)
            } catch (t) {
              i = [6, t], o = 0
            } finally {
              n = r = 0
            }
            if (5 & i[0]) throw i[1];
            return {
              value: i[0] ? i[1] : void 0,
              done: !0
            }
          }([i, s])
        }
      }
    };
  Object.defineProperty(n, "__esModule", {
    value: !0
  }), n.StateHandler = void 0;
  var i = function() {
    function t(t) {
      this._namespace = "", this._original = {}, this._namespaced = {}, this.original = t
    }
    return Object.defineProperty(t.prototype, "namespace", {
      get: function() {
        return this._namespace
      },
      set: function(t) {
        this._namespace = t, this._updateNamespacedFuntion()
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(t.prototype, "namespaced", {
      get: function() {
        return this._namespaced
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(t.prototype, "original", {
      get: function() {
        return this._original
      },
      set: function(t) {
        this._original = t, this._updateNamespacedFuntion()
      },
      enumerable: !1,
      configurable: !0
    }), t.prototype.exec = function(t, e, n, o) {
      "function" == typeof this._namespaced[e] && (this._namespaced[e].call(t, n, o), t.wxComponent && t.wxComponent.setData({
        state: n.state
      }))
    }, t.prototype.execAsync = function(t, e, n, i) {
      return o(this, void 0, void 0, (function() {
        return r(this, (function(o) {
          switch (o.label) {
            case 0:
              return "function" != typeof this._namespaced[e] ? [2] : [4, this._namespaced[e].call(t, n, i)];
            case 1:
              return o.sent(), t.wxComponent && t.wxComponent.setData({
                state: n.state
              }), [2]
          }
        }))
      }))
    }, t.prototype._updateNamespacedFuntion = function() {
      var t = this.namespace ? "" + this.namespace : "";
      for (var e in this._namespaced = {}, this._original) this._namespaced["" + t + e] = this._original[e]
    }, t
  }();
  n.StateHandler = i, n.default = i
}), (function(t) {
  return n({} [t], t)
})), e(1729253429772, (function(t, e, n) {
  Object.defineProperty(n, "__esModule", {
    value: !0
  }), n.default = Behavior({
    data: {
      state: {}
    },
    lifetimes: {
      attached: function() {
        if ("function" == typeof this.store) {
          var t = this.store();
          if (!t.parentModule) {
            var e = this;
            do {
              if ((e = e.selectOwnerComponent()) && "function" == typeof e.store) {
                var n = e.store();
                n && (t.parentModule = n);
                break
              }
            } while (e && e.selectOwnerComponent)
          }
        } else console.warn('[Storex] Missing "store()" function in component methods.')
      }
    },
    methods: {
      store: function() {}
    }
  })
}), (function(t) {
  return n({} [t], t)
})), n(1729253429768));
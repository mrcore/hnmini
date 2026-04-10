function t(r) {
  return (t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
    return typeof t
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
  })(r)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r, e = function(r) {
  function e(t, r, e) {
    return Object.defineProperty(t, r, {
      value: e,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[r]
  }

  function n(t, r, e, n) {
    var a = r && r.prototype instanceof i ? r : i,
      c = Object.create(a.prototype),
      u = new p(n || []);
    return c._invoke = function(t, r, e) {
      var n = L;
      return function(i, a) {
        if (n === _) throw new Error("Generator is already running");
        if (n === j) {
          if ("throw" === i) throw a;
          return {
            value: void 0,
            done: !0
          }
        }
        for (e.method = i, e.arg = a;;) {
          var c = e.delegate;
          if (c) {
            var u = h(c, e);
            if (u) {
              if (u === O) continue;
              return u
            }
          }
          if ("next" === e.method) e.sent = e._sent = e.arg;
          else if ("throw" === e.method) {
            if (n === L) throw n = j, e.arg;
            e.dispatchException(e.arg)
          } else "return" === e.method && e.abrupt("return", e.arg);
          n = _;
          var f = o(t, r, e);
          if ("normal" === f.type) {
            if (n = e.done ? j : E, f.arg === O) continue;
            return {
              value: f.arg,
              done: e.done
            }
          }
          "throw" === f.type && (n = j, e.method = "throw", e.arg = f.arg)
        }
      }
    }(t, e, u), c
  }

  function o(t, r, e) {
    try {
      return {
        type: "normal",
        arg: t.call(r, e)
      }
    } catch (t) {
      return {
        type: "throw",
        arg: t
      }
    }
  }

  function i() {}

  function a() {}

  function c() {}

  function u(t) {
    ["next", "throw", "return"].forEach((function(r) {
      e(t, r, (function(t) {
        return this._invoke(r, t)
      }))
    }))
  }

  function f(r, e) {
    var n;
    this._invoke = function(i, a) {
      function c() {
        return new e((function(n, c) {
          ! function n(i, a, c, u) {
            var f = o(r[i], r, a);
            if ("throw" !== f.type) {
              var h = f.arg,
                l = h.value;
              return l && "object" === t(l) && g.call(l, "__await") ? e.resolve(l.__await).then((function(t) {
                n("next", t, c, u)
              }), (function(t) {
                n("throw", t, c, u)
              })) : e.resolve(l).then((function(t) {
                h.value = t, c(h)
              }), (function(t) {
                return n("throw", t, c, u)
              }))
            }
            u(f.arg)
          }(i, a, n, c)
        }))
      }
      return n = n ? n.then(c, c) : c()
    }
  }

  function h(t, r) {
    var e = t.iterator[r.method];
    if (void 0 === e) {
      if (r.delegate = null, "throw" === r.method) {
        if (t.iterator.return && (r.method = "return", r.arg = void 0, h(t, r), "throw" === r.method)) return O;
        r.method = "throw", r.arg = new TypeError("The iterator does not provide a 'throw' method")
      }
      return O
    }
    var n = o(e, t.iterator, r.arg);
    if ("throw" === n.type) return r.method = "throw", r.arg = n.arg, r.delegate = null, O;
    var i = n.arg;
    return i ? i.done ? (r[t.resultName] = i.value, r.next = t.nextLoc, "return" !== r.method && (r.method = "next", r.arg = void 0), r.delegate = null, O) : i : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, O)
  }

  function l(t) {
    var r = {
      tryLoc: t[0]
    };
    1 in t && (r.catchLoc = t[1]), 2 in t && (r.finallyLoc = t[2], r.afterLoc = t[3]), this.tryEntries.push(r)
  }

  function s(t) {
    var r = t.completion || {};
    r.type = "normal", delete r.arg, t.completion = r
  }

  function p(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(l, this), this.reset(!0)
  }

  function y(t) {
    if (t) {
      var r = t[w];
      if (r) return r.call(t);
      if ("function" == typeof t.next) return t;
      if (!isNaN(t.length)) {
        var e = -1,
          n = function r() {
            for (; ++e < t.length;)
              if (g.call(t, e)) return r.value = t[e], r.done = !1, r;
            return r.value = void 0, r.done = !0, r
          };
        return n.next = n
      }
    }
    return {
      next: d
    }
  }

  function d() {
    return {
      value: void 0,
      done: !0
    }
  }
  var v = Object.prototype,
    g = v.hasOwnProperty,
    m = "function" == typeof Symbol ? Symbol : {},
    w = m.iterator || "@@iterator",
    b = m.asyncIterator || "@@asyncIterator",
    x = m.toStringTag || "@@toStringTag";
  try {
    e({}, "")
  } catch (t) {
    e = function(t, r, e) {
      return t[r] = e
    }
  }
  r.wrap = n;
  var L = "suspendedStart",
    E = "suspendedYield",
    _ = "executing",
    j = "completed",
    O = {},
    S = {};
  S[w] = function() {
    return this
  };
  var k = Object.getPrototypeOf,
    G = k && k(k(y([])));
  G && G !== v && g.call(G, w) && (S = G);
  var N = c.prototype = i.prototype = Object.create(S);
  return a.prototype = N.constructor = c, c.constructor = a, a.displayName = e(c, x, "GeneratorFunction"), r.isGeneratorFunction = function(t) {
    var r = "function" == typeof t && t.constructor;
    return !!r && (r === a || "GeneratorFunction" === (r.displayName || r.name))
  }, r.mark = function(t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, c) : (t.__proto__ = c, e(t, x, "GeneratorFunction")), t.prototype = Object.create(N), t
  }, r.awrap = function(t) {
    return {
      __await: t
    }
  }, u(f.prototype), f.prototype[b] = function() {
    return this
  }, r.AsyncIterator = f, r.async = function(t, e, o, i, a) {
    void 0 === a && (a = Promise);
    var c = new f(n(t, e, o, i), a);
    return r.isGeneratorFunction(e) ? c : c.next().then((function(t) {
      return t.done ? t.value : c.next()
    }))
  }, u(N), e(N, x, "Generator"), N[w] = function() {
    return this
  }, N.toString = function() {
    return "[object Generator]"
  }, r.keys = function(t) {
    var r = [];
    for (var e in t) r.push(e);
    return r.reverse(),
      function e() {
        for (; r.length;) {
          var n = r.pop();
          if (n in t) return e.value = n, e.done = !1, e
        }
        return e.done = !0, e
      }
  }, r.values = y, p.prototype = {
    constructor: p,
    reset: function(t) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = !1, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(s), !t)
        for (var r in this) "t" === r.charAt(0) && g.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = void 0)
    },
    stop: function() {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval
    },
    dispatchException: function(t) {
      function r(r, n) {
        return i.type = "throw", i.arg = t, e.next = r, n && (e.method = "next", e.arg = void 0), !!n
      }
      if (this.done) throw t;
      for (var e = this, n = this.tryEntries.length - 1; 0 <= n; --n) {
        var o = this.tryEntries[n],
          i = o.completion;
        if ("root" === o.tryLoc) return r("end");
        if (o.tryLoc <= this.prev) {
          var a = g.call(o, "catchLoc"),
            c = g.call(o, "finallyLoc");
          if (a && c) {
            if (this.prev < o.catchLoc) return r(o.catchLoc, !0);
            if (this.prev < o.finallyLoc) return r(o.finallyLoc)
          } else if (a) {
            if (this.prev < o.catchLoc) return r(o.catchLoc, !0)
          } else {
            if (!c) throw new Error("try statement without catch or finally");
            if (this.prev < o.finallyLoc) return r(o.finallyLoc)
          }
        }
      }
    },
    abrupt: function(t, r) {
      for (var e, n = this.tryEntries.length - 1; 0 <= n; --n)
        if ((e = this.tryEntries[n]).tryLoc <= this.prev && g.call(e, "finallyLoc") && this.prev < e.finallyLoc) {
          var o = e;
          break
        } o && ("break" === t || "continue" === t) && o.tryLoc <= r && r <= o.finallyLoc && (o = null);
      var i = o ? o.completion : {};
      return i.type = t, i.arg = r, o ? (this.method = "next", this.next = o.finallyLoc, O) : this.complete(i)
    },
    complete: function(t, r) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && r && (this.next = r), O
    },
    finish: function(t) {
      for (var r, e = this.tryEntries.length - 1; 0 <= e; --e)
        if ((r = this.tryEntries[e]).finallyLoc === t) return this.complete(r.completion, r.afterLoc), s(r), O
    },
    catch: function(t) {
      for (var r, e = this.tryEntries.length - 1; 0 <= e; --e)
        if ((r = this.tryEntries[e]).tryLoc === t) {
          var n = r.completion;
          if ("throw" === n.type) {
            var o = n.arg;
            s(r)
          }
          return o
        } throw new Error("illegal catch attempt")
    },
    delegateYield: function(t, r, e) {
      return this.delegate = {
        iterator: y(t),
        resultName: r,
        nextLoc: e
      }, "next" === this.method && (this.arg = void 0), O
    }
  }, r
}("object" === ("undefined" == typeof module ? "undefined" : t(module)) ? module.exports : {});
try {
  r = e
} catch (t) {
  Function("r", "regeneratorRuntime = r")(e)
}
var n = r;
exports.default = n;
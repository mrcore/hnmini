var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, i) {
      function a(e) {
        try {
          u(r.next(e))
        } catch (e) {
          i(e)
        }
      }

      function c(e) {
        try {
          u(r.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(a, c)
      }
      u((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, o, i, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function c(i) {
      return function(c) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
            switch (r = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < o[1]) {
                  a.label = o[1], o = i;
                  break
                }
                if (o && a.label < o[2]) {
                  a.label = o[2], a.ops.push(i);
                  break
                }
                o[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = t.call(e, a)
          } catch (e) {
            i = [6, e], r = 0
          } finally {
            n = o = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = function() {
  function n() {
    this.center = {}
  }
  return n.prototype.create = function(e) {
    this.center[e] || (this.center[e] = [])
  }, n.prototype.listen = function(e, t) {
    this.center[e] || this.create(e);
    var n = this.center[e];
    return n.push(t), n.length - 1
  }, n.prototype.trigger = function(n, r) {
    void 0 === r && (r = -1);
    for (var o = [], i = 2; i < arguments.length; i++) o[i - 2] = arguments[i];
    return e(this, void 0, void 0, (function() {
      var e, i;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            if (!(e = this.center[n])) return [2];
            if (-1 !== r) return [3, 5];
            i = 0, t.label = 1;
          case 1:
            return i < e.length ? e[i] ? [4, e[i].apply(e, o)] : [3, 3] : [3, 4];
          case 2:
            t.sent(), t.label = 3;
          case 3:
            return i++, [3, 1];
          case 4:
            return [3, 7];
          case 5:
            return this._validId(e, r) ? [4, e[r].apply(e, o)] : [3, 7];
          case 6:
            t.sent(), t.label = 7;
          case 7:
            return [2]
        }
      }))
    }))
  }, n.prototype.remove = function(e, t) {
    if (void 0 === t && (t = -1), -1 !== t) {
      var n = this.center[e];
      n && this._validId(n, t) && (n[t] = null)
    } else this.center[e] = []
  }, n.prototype.once = function(e, t) {
    var n = this,
      r = this.listen(e, (function() {
        for (var o = [], i = 0; i < arguments.length; i++) o[i] = arguments[i];
        t.apply(void 0, o), n.remove(e, r)
      }))
  }, n.prototype.hasHandler = function(e, t) {
    var n = this.center[e];
    return !(!n || t < 0 || !n[t])
  }, n.prototype._validId = function(e, t) {
    return t >= 0 && t < e.length && e[t]
  }, n
}();
exports.default = new n;
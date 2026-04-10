var t = function(t, e, n, r) {
    return new(n || (n = Promise))((function(o, c) {
      function u(t) {
        try {
          a(r.next(t))
        } catch (t) {
          c(t)
        }
      }

      function i(t) {
        try {
          a(r.throw(t))
        } catch (t) {
          c(t)
        }
      }

      function a(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(u, i)
      }
      a((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var n, r, o, c, u = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return c = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (c[Symbol.iterator] = function() {
      return this
    }), c;

    function i(c) {
      return function(i) {
        return function(c) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (n = 1, r && (o = 2 & c[0] ? r.return : c[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, c[1])).done) return o;
            switch (r = 0, o && (c = [2 & c[0], o.value]), c[0]) {
              case 0:
              case 1:
                o = c;
                break;
              case 4:
                return u.label++, {
                  value: c[1],
                  done: !1
                };
              case 5:
                u.label++, r = c[1], c = [0];
                continue;
              case 7:
                c = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(o = u.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== c[0] && 2 !== c[0])) {
                  u = 0;
                  continue
                }
                if (3 === c[0] && (!o || c[1] > o[0] && c[1] < o[3])) {
                  u.label = c[1];
                  break
                }
                if (6 === c[0] && u.label < o[1]) {
                  u.label = o[1], o = c;
                  break
                }
                if (o && u.label < o[2]) {
                  u.label = o[2], u.ops.push(c);
                  break
                }
                o[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            c = e.call(t, u)
          } catch (t) {
            c = [6, t], r = 0
          } finally {
            n = o = 0
          }
          if (5 & c[0]) throw c[1];
          return {
            value: c[0] ? c[1] : void 0,
            done: !0
          }
        }([c, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../libs/cgi"),
  r = function() {
    function r() {
      this.cache = null
    }
    return r.prototype.getAcctInfo = function() {
      return t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          return this.cache ? [2, this.cache] : [2, this.fetchAcctInfo()]
        }))
      }))
    }, r.prototype.fetchAcctInfo = function() {
      return t(this, void 0, void 0, (function() {
        var t, r, o;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 2, , 3]), [4, n.default.GetAcctCloseInfo({})];
            case 1:
              return t = e.sent(), r = (null == t ? void 0 : t.acctCloseInfo) || {}, this.cache = r, [2, r];
            case 2:
              return o = e.sent(), console.error("getAcctInfo err", o), [2, {}];
            case 3:
              return [2]
          }
        }))
      }))
    }, r
  }();
exports.default = new r;
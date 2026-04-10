var e = function(e, n, t, r) {
    return new(t || (t = Promise))((function(o, u) {
      function i(e) {
        try {
          a(r.next(e))
        } catch (e) {
          u(e)
        }
      }

      function l(e) {
        try {
          a(r.throw(e))
        } catch (e) {
          u(e)
        }
      }

      function a(e) {
        var n;
        e.done ? o(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
          e(n)
        }))).then(i, l)
      }
      a((r = r.apply(e, n || [])).next())
    }))
  },
  n = function(e, n) {
    var t, r, o, u, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return u = {
      next: l(0),
      throw: l(1),
      return: l(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function() {
      return this
    }), u;

    function l(u) {
      return function(l) {
        return function(u) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, r && (o = 2 & u[0] ? r.return : u[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, u[1])).done) return o;
            switch (r = 0, o && (u = [2 & u[0], o.value]), u[0]) {
              case 0:
              case 1:
                o = u;
                break;
              case 4:
                return i.label++, {
                  value: u[1],
                  done: !1
                };
              case 5:
                i.label++, r = u[1], u = [0];
                continue;
              case 7:
                u = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                  i = 0;
                  continue
                }
                if (3 === u[0] && (!o || u[1] > o[0] && u[1] < o[3])) {
                  i.label = u[1];
                  break
                }
                if (6 === u[0] && i.label < o[1]) {
                  i.label = o[1], o = u;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(u);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            u = n.call(e, i)
          } catch (e) {
            u = [6, e], r = 0
          } finally {
            t = o = 0
          }
          if (5 & u[0]) throw u[1];
          return {
            value: u[0] ? u[1] : void 0,
            done: !0
          }
        }([u, l])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../request/productMinorRequest/index");
exports.default = function() {
  return e(void 0, void 0, void 0, (function() {
    var e, r, o, u;
    return n(this, (function(n) {
      switch (n.label) {
        case 0:
          return [4, t.default({
            reqData: {
              method: "GetPluginVerInfo"
            }
          })];
        case 1:
          if (e = n.sent(), console.log("getPluginVerInfo resp:", e), r = {}, 0 === e.errcode && e.info) {
            try {
              (o = JSON.parse(e.info)).length > 0 && (u = o[o.length - 1], console.log("versionInfo", u), "wx34345ae5855f892d" === u.pluginId && "string" == typeof u.version && void 0 !== u.relaunch && (r = u))
            } catch (e) {
              console.log(e)
            }
            return [2, r]
          }
          return [2, r]
      }
    }))
  }))
};
var e = function(e, n, t, r) {
    return new(t || (t = Promise))((function(o, u) {
      function a(e) {
        try {
          i(r.next(e))
        } catch (e) {
          u(e)
        }
      }

      function c(e) {
        try {
          i(r.throw(e))
        } catch (e) {
          u(e)
        }
      }

      function i(e) {
        var n;
        e.done ? o(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
          e(n)
        }))).then(a, c)
      }
      i((r = r.apply(e, n || [])).next())
    }))
  },
  n = function(e, n) {
    var t, r, o, u, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return u = {
      next: c(0),
      throw: c(1),
      return: c(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function() {
      return this
    }), u;

    function c(u) {
      return function(c) {
        return function(u) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (t = 1, r && (o = 2 & u[0] ? r.return : u[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, u[1])).done) return o;
            switch (r = 0, o && (u = [2 & u[0], o.value]), u[0]) {
              case 0:
              case 1:
                o = u;
                break;
              case 4:
                return a.label++, {
                  value: u[1],
                  done: !1
                };
              case 5:
                a.label++, r = u[1], u = [0];
                continue;
              case 7:
                u = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                  a = 0;
                  continue
                }
                if (3 === u[0] && (!o || u[1] > o[0] && u[1] < o[3])) {
                  a.label = u[1];
                  break
                }
                if (6 === u[0] && a.label < o[1]) {
                  a.label = o[1], o = u;
                  break
                }
                if (o && a.label < o[2]) {
                  a.label = o[2], a.ops.push(u);
                  break
                }
                o[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            u = n.call(e, a)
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
        }([u, c])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("./requestBaseInfo");
exports.default = function() {
  return e(void 0, void 0, void 0, (function() {
    var e, r;
    return n(this, (function(n) {
      switch (n.label) {
        case 0:
          return [4, t.default.getSceneInfo()];
        case 1:
          return e = n.sent(), [2, {
            scene_note: (r = e.sceneInfo).sceneNote,
            mini_scene: r.scene,
            request_id: r.requestId
          }]
      }
    }))
  }))
};
var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, i) {
      function a(e) {
        try {
          s(r.next(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        try {
          s(r.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(a, u)
      }
      s((r = r.apply(e, t || [])).next())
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
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function u(i) {
      return function(u) {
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
        }([i, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../libs/cgi"),
  r = require("../libs/reporter"),
  o = !1,
  i = !1;
exports.default = Behavior({
  data: {
    canUseComment: !1
  },
  methods: {
    checkEvaluationPermission: function(a) {
      return e(this, void 0, void 0, (function() {
        var e, u;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, n.default.CheckEvaluationPermission({
                realWxaproductAppid: a
              })];
            case 1:
              if (0 !== (e = t.sent()).errcode) throw new Error;
              return o = !0, i = e.canBeDisplayed, [3, 3];
            case 2:
              return u = t.sent(), r.reporter.addReport({
                eventName: "getServerEnv1Err",
                detail: {
                  resp: e,
                  e: u
                }
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getCanUseComment: function(n) {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return console.log("getCanUseComment", o, i), !n && o ? [2, i] : [4, this.checkEvaluationPermission(n)];
            case 1:
              return e.sent(), [2, i]
          }
        }))
      }))
    },
    setCanUseComment: function(n) {
      return void 0 === n && (n = ""), e(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, this.getCanUseComment(n)];
            case 1:
              return e = t.sent(), this.setData({
                canUseComment: e
              }), [2]
          }
        }))
      }))
    }
  }
});
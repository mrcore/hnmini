var t = function(t, n, e, r) {
    return new(e || (e = Promise))((function(o, u) {
      function a(t) {
        try {
          c(r.next(t))
        } catch (t) {
          u(t)
        }
      }

      function i(t) {
        try {
          c(r.throw(t))
        } catch (t) {
          u(t)
        }
      }

      function c(t) {
        var n;
        t.done ? o(t.value) : (n = t.value, n instanceof e ? n : new e((function(t) {
          t(n)
        }))).then(a, i)
      }
      c((r = r.apply(t, n || [])).next())
    }))
  },
  n = function(t, n) {
    var e, r, o, u, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return u = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function() {
      return this
    }), u;

    function i(u) {
      return function(i) {
        return function(u) {
          if (e) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (e = 1, r && (o = 2 & u[0] ? r.return : u[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, u[1])).done) return o;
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
            u = n.call(t, a)
          } catch (t) {
            u = [6, t], r = 0
          } finally {
            e = o = 0
          }
          if (5 & u[0]) throw u[1];
          return {
            value: u[0] ? u[1] : void 0,
            done: !0
          }
        }([u, i])
      }
    }
  };
Component({
  data: {
    title: "该店铺已升级为微信小店",
    desc: "欢迎新老顾客前往新店铺购买，如在小商店有遗留交易，请尽快处理。"
  },
  attached: function() {
    return t(this, void 0, void 0, (function() {
      return n(this, (function(t) {
        return [2]
      }))
    }))
  },
  methods: {}
});
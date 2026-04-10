var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, a) {
      function i(e) {
        try {
          c(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, u)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, o, a, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function u(a) {
      return function(u) {
        return function(a) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, r && (o = 2 & a[0] ? r.return : a[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, a[1])).done) return o;
            switch (r = 0, o && (a = [2 & a[0], o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, r = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < o[1]) {
                  i.label = o[1], o = a;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(a);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
          } finally {
            n = o = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../libs/cgi");
Component({
  options: {
    addGlobalClass: !0
  },
  properties: {
    productData: {
      type: Object
    }
  },
  data: {
    upShoppingCartLoading: !1
  },
  observers: {
    productData: function(e) {
      console.log("dataaaaaaaaaaaaaaa", e)
    }
  },
  methods: {
    upShoppingCart: function(r) {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, n.default.upShoppingCart(r)];
            case 1:
              if (0 !== (e = t.sent()).errcode && 1e5 !== e.errcode && 108001 !== e.errcode) throw wx.showToast({
                title: "操作失败",
                icon: "none",
                duration: 2e3
              }), new Error(e.errmsg);
              return 1e5 === e.errcode ? (wx.showToast({
                title: "暂无购买权限",
                icon: "none",
                duration: 2e3
              }), [2, !1]) : (108001 === e.errcode && wx.showToast({
                title: "库存不足，添加失败",
                icon: "none",
                duration: 2e3
              }), [2, !0]);
            case 2:
              return o = t.sent(), console.error(o), [2, !1];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _showToast: function(e, t, n) {
      void 0 === t && (t = "none"), void 0 === n && (n = 2e3), wx.showToast({
        title: e,
        icon: t,
        duration: n
      })
    }
  }
});
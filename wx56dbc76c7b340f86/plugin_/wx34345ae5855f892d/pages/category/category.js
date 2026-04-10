var e = function(e, t, r, o) {
    return new(r || (r = Promise))((function(a, n) {
      function i(e) {
        try {
          c(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          c(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, o, a, n, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, o && (a = 2 & n[0] ? o.return : n[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, n[1])).done) return a;
            switch (o = 0, a && (n = [2 & n[0], a.value]), n[0]) {
              case 0:
              case 1:
                a = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!a || n[1] > a[0] && n[1] < a[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < a[1]) {
                  i.label = a[1], a = n;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(n);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            r = a = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("@tencent/storex"),
  o = require("../../libs/cgi"),
  a = require("../../viewModels/categoryVM"),
  n = require("../../libs/reporter"),
  i = require("../../behaviors/commonBehavior"),
  s = new r.Storex({
    name: "homeCategory",
    state: {
      homeCategoryVM: {
        categorys: [],
        categorysOrder: []
      },
      loading: !1
    },
    mutations: {
      updateHomeCategoryVM: function(e, t) {
        e.state.homeCategoryVM = t
      },
      loading: function(e, t) {
        e.state.loading = t
      }
    }
  }),
  c = new a.default;
Component({
  options: {
    styleIsolation: "isolated"
  },
  behaviors: [r.StoreBehavior, i.default],
  data: {
    categorys: [],
    categorysOrder: [],
    initError: !1,
    loading: !0,
    _pageName: "category"
  },
  lifetimes: {
    attached: function() {
      console.log("[Category] attached"), this.loadCategory()
    }
  },
  methods: {
    store: function() {
      return s
    },
    loadCategory: function() {
      return e(this, void 0, void 0, (function() {
        var e, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              c.view = s.state.homeCategoryVM, c.view.categorys.length && this.setData({
                categorys: c.view.categorys,
                categorysOrder: c.view.categorysOrder,
                loading: !1
              }), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.getShopCat()];
            case 2:
              if (0 !== (e = t.sent()).errcode && 100002 !== e.errcode && 400001 !== e.errcode) throw n.reporter.addReport({
                event_name: "getCategoryError",
                key: "errcode",
                detail: {
                  errcode: e.errcode
                }
              }), n.reporter.send(), new Error(e.errmsg);
              return c.reset(), c.updateCategory(e.shopCats), c.view.categorys.length ? this.setData({
                categorys: c.view.categorys,
                categorysOrder: c.view.categorysOrder,
                initError: !1,
                loading: !1
              }) : this.setData({
                categorys: [],
                initError: !1,
                loading: !1
              }), s.commit("loading", !1), s.commit("updateHomeCategoryVM", c.view), [3, 4];
            case 3:
              return r = t.sent(), this.data.categorys.length || (wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                initError: !0,
                loading: !1
              })), console.error(r), s.commit("loading", !1), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapCategory: function(e) {
      console.log("onTapCategory", e);
      var t = e.target.dataset,
        r = t.catid,
        o = t.level;
      void 0 !== r && void 0 !== o && (console.log(r, o), this._handleTapCategory(r, o))
    },
    _handleTapCategory: function(r, o) {
      return e(this, void 0, void 0, (function() {
        var e, a;
        return t(this, (function(t) {
          return e = c.view.categorys, (a = e[o][r]).isLeaf ? (console.log("no children"), wx.navigateTo({
            url: "plugin-private://wx34345ae5855f892d/pages/categoryProductList/categoryProductList?productId=" + a.productId
          })) : (a.expand = !a.expand, this.setData({
            categorys: e
          })), [2]
        }))
      }))
    }
  }
});
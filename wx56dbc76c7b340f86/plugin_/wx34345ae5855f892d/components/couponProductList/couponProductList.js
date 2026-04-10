var t = function(t, e, n, o) {
    return new(n || (n = Promise))((function(r, a) {
      function u(t) {
        try {
          c(o.next(t))
        } catch (t) {
          a(t)
        }
      }

      function i(t) {
        try {
          c(o.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function c(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(u, i)
      }
      c((o = o.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var n, o, r, a, u = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function i(a) {
      return function(i) {
        return function(a) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (n = 1, o && (r = 2 & a[0] ? o.return : a[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, a[1])).done) return r;
            switch (o = 0, r && (a = [2 & a[0], r.value]), a[0]) {
              case 0:
              case 1:
                r = a;
                break;
              case 4:
                return u.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                u.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(r = u.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  u = 0;
                  continue
                }
                if (3 === a[0] && (!r || a[1] > r[0] && a[1] < r[3])) {
                  u.label = a[1];
                  break
                }
                if (6 === a[0] && u.label < r[1]) {
                  u.label = r[1], r = a;
                  break
                }
                if (r && u.label < r[2]) {
                  u.label = r[2], u.ops.push(a);
                  break
                }
                r[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            a = e.call(t, u)
          } catch (t) {
            a = [6, t], o = 0
          } finally {
            n = r = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../viewModels/product/productListVM"),
  o = require("../../behaviors/reachBottom"),
  r = require("../../libs/cgi"),
  a = new n.default;
Component({
  behaviors: [o.default],
  properties: {
    addCartIcon: {
      type: Boolean,
      value: !1
    },
    couponTpl: {
      type: Object,
      value: {}
    },
    filterCps: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isLoadingTop: !1,
    isLoadingBottom: !1,
    productList: [],
    pageNum: 1,
    productIdArr: []
  },
  lifetimes: {
    created: function() {},
    attached: function() {},
    detached: function() {},
    ready: function() {}
  },
  observers: {
    couponTpl: function(t) {
      var e = t.couponInfo.couponInfo.discountInfo.discountCondition.productIds;
      this.setData({
        productIdArr: e
      }), this.loadData()
    }
  },
  methods: {
    onReachBottom: function() {
      return t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, this.loadData()];
            case 1:
              return t.sent(), [2]
          }
        }))
      }))
    },
    loadData: function() {
      return t(this, void 0, void 0, (function() {
        var t, n, o, u, i, c;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return t = 8 * (this.data.pageNum - 1), n = 8 * this.data.pageNum, t > this.data.productIdArr.length ? [2] : (o = {
                productKeys: this.data.productIdArr.slice(t, n).map((function(t) {
                  return {
                    productId: t
                  }
                })),
                needProductSkus: 1
              }, [4, r.default.batchGetSPUInfo(o)]);
            case 1:
              return u = e.sent(), (i = a).update(u.products), c = i.data, this.setData({
                productList: this.data.productList.concat(c || []),
                pageNum: this.data.pageNum + 1
              }), [2]
          }
        }))
      }))
    },
    onAddCart: function(t) {
      this.triggerEvent("addCart", t.detail)
    }
  }
});
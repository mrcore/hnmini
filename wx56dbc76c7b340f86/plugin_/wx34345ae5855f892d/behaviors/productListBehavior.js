var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, o = arguments.length; r < o; r++)
        for (var i in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, o) {
    return new(r || (r = Promise))((function(i, s) {
      function n(t) {
        try {
          u(o.next(t))
        } catch (t) {
          s(t)
        }
      }

      function a(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          s(t)
        }
      }

      function u(t) {
        var e;
        t.done ? i(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(n, a)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, o, i, s, n = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function a(s) {
      return function(a) {
        return function(s) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (r = 1, o && (i = 2 & s[0] ? o.return : s[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, s[1])).done) return i;
            switch (o = 0, i && (s = [2 & s[0], i.value]), s[0]) {
              case 0:
              case 1:
                i = s;
                break;
              case 4:
                return n.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                n.label++, o = s[1], s = [0];
                continue;
              case 7:
                s = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(i = n.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  n = 0;
                  continue
                }
                if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                  n.label = s[1];
                  break
                }
                if (6 === s[0] && n.label < i[1]) {
                  n.label = i[1], i = s;
                  break
                }
                if (i && n.label < i[2]) {
                  n.label = i[2], n.ops.push(s);
                  break
                }
                i[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            s = e.call(t, n)
          } catch (t) {
            s = [6, t], o = 0
          } finally {
            r = i = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../libs/actionReport/commonReport"),
  i = require("../viewModels/product/limitedDiscountProductVM"),
  s = require("../helpers/getProductSource"),
  n = require("../viewModels/product/productListVM"),
  a = require("../libs/request/productMinorRequest/cgi"),
  u = o.default.getLogidReporter(21119),
  c = {
    0: "default",
    1: "new",
    2: "sales",
    3: "price"
  },
  d = new n.default;
exports.default = Behavior({
  data: {
    products: [],
    isLoadingBottom: !1
  },
  ready: function() {},
  attached: function() {},
  methods: {
    test: function() {},
    loadFirstPageProductList: function() {
      var o, s;
      return e(this, void 0, void 0, (function() {
        var e, n, d, l, p, h, f, g, y, m;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              console.log("[loadFirstPageProductList]"), 0 === this.data.products.length && this.setData({
                isLoadingTop: !0
              }), e = this._getQuery(), r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, a.BatchGetProductByBizUin(e)];
            case 2:
              if (n = r.sent(), console.log("[loadFirstPageProductList]", n), this.setData({
                  isLoadingTop: !1
                }), 0 !== n.errcode) throw this.setData({
                "reportQuery.result": 0,
                "reportQuery.sortScene": c[this.data.currentTab]
              }), u(t({}, this.data.reportQuery)), new Error(n.errmsg);
              if (!n.products || n.products.length <= 0) this.setData({
                products: [],
                initError: !1
              });
              else {
                for ((d = this._getViewModel()).update(n.products), l = {
                    nextKey: n.nextKey,
                    pageNum: 2
                  }, this._setLastProductInfo(l), this._startLimitedDiscountProductTimer(), p = [], h = [], f = 0, g = n.products; f < g.length; f++) y = g[f], p.push(y.productKey.productId), i.default.isLimitedDiscountProduct(y) && h.push(null === (o = y.limitedDiscountInfo) || void 0 === o ? void 0 : o.limitedDiscountTask.taskId);
                this.setData({
                  products: d.data,
                  initError: !1,
                  "reportQuery.result": 1,
                  "reportQuery.sortScene": c[this.data.currentTab],
                  "reportQuery.productId": p,
                  "reportQuery.limitedDiscount": h.length ? h : ""
                }), u(t({}, this.data.reportQuery))
              }
              return [3, 4];
            case 3:
              return m = r.sent(), wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoadingTop: !1,
                initError: !0
              }), console.error(m), [3, 4];
            case 4:
              return this.triggerEvent("loading", {
                productListLoading: !1,
                hasProductList: (null === (s = this.data.products) || void 0 === s ? void 0 : s.length) > 0
              }), [2]
          }
        }))
      }))
    },
    loadNextPageProductList: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, i, s, n, d, l, p, h;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if ((e = this._getViewModel()).isBottom) return [2];
              this.setData({
                isLoadingBottom: !0
              }), o = this._getQuery(!0), r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, a.BatchGetProductByBizUin(o)];
            case 2:
              if (i = r.sent(), this.setData({
                  isLoadingBottom: !1
                }), 0 !== i.errcode) this.setData({
                "reportQuery.result": 0,
                "reportQuery.sortScene": c[this.data.currentTab]
              }), u(t({}, this.data.reportQuery)), this._showLoadFailToast(i.errmsg);
              else {
                if (!i.products || i.products.length <= 0) e.isBottom = !0;
                else {
                  for (s = [], n = 0, d = i.products; n < d.length; n++) l = d[n], s.push(l.productKey.productId);
                  p = {
                    nextKey: i.nextKey,
                    pageNum: o.pageNum + 1
                  }, this._setLastProductInfo(p), e.update(i.products, !0), this._startLimitedDiscountProductTimer(), this.setData({
                    products: e.data,
                    "reportQuery.result": 1,
                    "reportQuery.sortScene": c[this.data.currentTab],
                    "reportQuery.productId": s
                  }), u(t({}, this.data.reportQuery))
                }
                this.setData({
                  isBottomEnd: e.isBottom
                })
              }
              return [3, 4];
            case 3:
              return h = r.sent(), this.setData({
                isLoadingBottom: !1
              }), this._showLoadFailToast("加载失败"), console.error(h), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _getQuery: function(t) {
      var e = {
        pageSize: this.data.pageSize || 8,
        sortType: this.data.sortType || 12,
        status: 5,
        productSources: s.default()
      };
      return t ? Object.assign(this._getLastProductInfo(), e) : e
    },
    _showLoadFailToast: function(t) {
      wx.showToast({
        title: t,
        icon: "none",
        duration: 2e3
      })
    },
    _setLastProductInfo: function(t) {
      var e = this._getViewModel();
      e.nextKey = t.nextKey, e.pageNum = t.pageNum
    },
    _getLastProductInfo: function() {
      var t = this._getViewModel();
      return {
        nextKey: t.nextKey,
        pageNum: t.pageNum
      }
    },
    _getViewModel: function() {
      return d
    },
    _startLimitedDiscountProductTimer: function() {
      var t = this,
        e = this._getViewModel();
      e.limitedDiscountInfo.hasLimitedDiscountProduct && !e.limitedDiscountInfo.timer && e.startLimitedDiscountTimer((function() {
        t.setData({
          products: e.data
        })
      })), e.groupBuyInfo.hasGroupBuyProduct && !e.groupBuyInfo.timer && e.startGroupBuyTimer((function() {
        t.setData({
          products: e.data
        })
      }))
    }
  }
});
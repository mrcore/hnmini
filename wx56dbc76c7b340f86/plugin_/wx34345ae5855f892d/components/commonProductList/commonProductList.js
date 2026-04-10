var t = function(t, e, o, r) {
    return new(o || (o = Promise))((function(a, s) {
      function n(t) {
        try {
          u(r.next(t))
        } catch (t) {
          s(t)
        }
      }

      function i(t) {
        try {
          u(r.throw(t))
        } catch (t) {
          s(t)
        }
      }

      function u(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(n, i)
      }
      u((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var o, r, a, s, n = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function i(s) {
      return function(i) {
        return function(s) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (o = 1, r && (a = 2 & s[0] ? r.return : s[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, s[1])).done) return a;
            switch (r = 0, a && (s = [2 & s[0], a.value]), s[0]) {
              case 0:
              case 1:
                a = s;
                break;
              case 4:
                return n.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                n.label++, r = s[1], s = [0];
                continue;
              case 7:
                s = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(a = n.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  n = 0;
                  continue
                }
                if (3 === s[0] && (!a || s[1] > a[0] && s[1] < a[3])) {
                  n.label = s[1];
                  break
                }
                if (6 === s[0] && n.label < a[1]) {
                  n.label = a[1], a = s;
                  break
                }
                if (a && n.label < a[2]) {
                  n.label = a[2], n.ops.push(s);
                  break
                }
                a[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            s = e.call(t, n)
          } catch (t) {
            s = [6, t], r = 0
          } finally {
            o = a = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../viewModels/product/productListVM"),
  r = require("../../behaviors/reachBottom"),
  a = require("../../helpers/getProductSource"),
  s = require("../../libs/request/productMinorRequest/cgi"),
  n = new o.default;
Component({
  behaviors: [r.default],
  properties: {
    addCartIcon: {
      type: Boolean,
      value: !1
    },
    filterCps: {
      type: Boolean,
      value: !1
    },
    isMoreProduct: {
      type: Boolean,
      value: !1
    },
    pageName: {
      type: String,
      value: ""
    }
  },
  data: {
    isLoadingTop: !1,
    isLoadingBottom: !1,
    productList: []
  },
  lifetimes: {
    created: function() {},
    attached: function() {
      this.loadFirstPageProductList()
    },
    detached: function() {},
    ready: function() {}
  },
  methods: {
    onReachBottom: function() {
      console.log("[searchProduct] onReachBottom"), this._isLocked() || this._getViewModel().isBottom || this.loadNextPageProductList()
    },
    loadFirstPageProductList: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, r, i, u, c;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              this.setData({
                isLoadingTop: !0
              }), t = {
                pageSize: 8,
                sortType: 6,
                status: 5,
                productSources: a.default(this.data.filterCps)
              }, e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, s.BatchGetProductByBizUin(t)];
            case 2:
              return o = e.sent(), this.setData({
                isLoadingTop: !1
              }), 0 !== o.errcode ? (r = o.errmsg || "加载商品失败，errcode:" + o.errcode, this._showToast(r)) : !o.products || o.products.length <= 0 ? this.setData({
                products: []
              }) : ((i = n).update(o.products), u = i.data, c = {
                nextKey: o.nextKey,
                pageNum: 2
              }, this._setLastProductInfo(c), this.setData({
                productList: u
              })), [3, 4];
            case 3:
              return e.sent(), this.setData({
                isLoadingTop: !1
              }), this._showToast("加载商品失败"), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    loadNextPageProductList: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, r, i, u, c;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              if ((t = n).isBottom) return [2];
              this.setData({
                isLoadingBottom: !0
              }), o = Object.assign(this._getLastProductInfo(), {
                pageSize: 8,
                sortType: 6,
                status: 5,
                productSources: a.default(this.data.filterCps)
              }), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, s.BatchGetProductByBizUin(o)];
            case 2:
              return r = e.sent(), this.setData({
                isLoadingBottom: !1
              }), 0 !== r.errcode ? (i = r.errmsg || "加载商品失败，errcode:" + r.errcode, this._showToast(i)) : (!r.products || r.products.length <= 0 ? t.isBottom = !0 : (u = {
                nextKey: r.nextKey,
                pageNum: o.pageNum + 1
              }, this._setLastProductInfo(u), t.update(r.products, !0), c = t.data, this.setData({
                productList: c
              })), this.setData({
                isBottomEnd: t.isBottom
              })), [3, 4];
            case 3:
              return e.sent(), this.setData({
                isLoadingBottom: !1
              }), this._showToast("加载商品失败"), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onAddCart: function(t) {
      this.triggerEvent("addCart", t.detail)
    },
    _isLocked: function() {
      return this.data.isLoadingTop || this.data.isLoadingBottom
    },
    _getViewModel: function() {
      return n
    },
    _getLastProductInfo: function() {
      var t = this._getViewModel();
      return {
        nextKey: t.nextKey,
        pageNum: t.pageNum
      }
    },
    _setLastProductInfo: function(t) {
      n.nextKey = t.nextKey, n.pageNum = t.pageNum
    }
  }
});
var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, o = arguments.length; r < o; r++)
        for (var i in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, o) {
    return new(r || (r = Promise))((function(i, s) {
      function a(t) {
        try {
          u(o.next(t))
        } catch (t) {
          s(t)
        }
      }

      function n(t) {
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
        }))).then(a, n)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, o, i, s, a = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: n(0),
      throw: n(1),
      return: n(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function n(s) {
      return function(n) {
        return function(s) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (r = 1, o && (i = 2 & s[0] ? o.return : s[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, s[1])).done) return i;
            switch (o = 0, i && (s = [2 & s[0], i.value]), s[0]) {
              case 0:
              case 1:
                i = s;
                break;
              case 4:
                return a.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                a.label++, o = s[1], s = [0];
                continue;
              case 7:
                s = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(i = a.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  a = 0;
                  continue
                }
                if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                  a.label = s[1];
                  break
                }
                if (6 === s[0] && a.label < i[1]) {
                  a.label = i[1], i = s;
                  break
                }
                if (i && a.label < i[2]) {
                  a.label = i[2], a.ops.push(s);
                  break
                }
                i[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            s = e.call(t, a)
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
        }([s, n])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("@tencent/storex"),
  i = require("../../libs/cgi"),
  s = require("../../viewModels/product/productListVM"),
  a = require("../../viewModels/coupon/couponBaseVM"),
  n = require("../../behaviors/reachBottom"),
  u = require("../../libs/eventCenter"),
  d = require("./productListConfig"),
  c = require("../../libs/reporter"),
  p = require("../../libs/actionReport/commonReport"),
  l = require("../../viewModels/product/limitedDiscountProductVM"),
  h = require("../../behaviors/commonBehavior"),
  m = require("../../libs/report/basic"),
  f = require("../../libs/urlUtil"),
  g = require("../../enums/AmsReportPageIdEnum"),
  y = require("../../helpers/getProductSource"),
  T = require("../../libs/request/productMinorRequest/cgi"),
  v = p.default.getLogidReporter(21119),
  P = p.default.getLogidReporter(23162),
  L = new o.Storex({
    name: "homeProductList",
    state: {
      currentTab: "0",
      sortType: d.SortType.PRODUCT_SORT_TYPE_CUSTOM_WEIGHT_DESC
    },
    mutations: {
      updateHomeProductList: function(t, e) {
        var r = t.state;
        if (console.log("updateHomeProductList", e), e)
          for (var o in e) r[o] = e[o]
      }
    }
  }),
  b = {
    0: "default",
    1: "new",
    2: "sales",
    3: "price"
  },
  _ = {
    price_asc: 1,
    price_desc: 2,
    time_asc: 3,
    time_desc: 4,
    sales_asc: 5,
    sales_desc: 6
  },
  S = {
    0: new s.default,
    1: new s.default,
    2: new s.default,
    3: new s.default
  };
Component({
  behaviors: [h.default, o.StoreBehavior, n.default],
  data: {
    navtab: [{
      id: "0",
      text: "默认"
    }, {
      id: "1",
      text: "新品"
    }, {
      id: "2",
      text: "销量"
    }, {
      id: "3",
      text: "价格",
      sort: !0
    }],
    currentTab: L.state.currentTab,
    sortType: L.state.sortType,
    sortTypeString: d.SortTypeString[L.state.sortType],
    isLoadingTop: !0,
    isLoadingBottom: !1,
    initError: !1,
    products: [],
    pageShowLoad: !1,
    reportQuery: {
      widgetId: "",
      result: 1,
      sortScene: "",
      productId: "",
      limitedDiscountProductId: null,
      action: 2,
      tempType: 0
    },
    pageSize: 8,
    _pageName: "homeProductList",
    isLoadingNext: !1
  },
  properties: {
    showFilterTab: {
      type: Boolean,
      value: !0
    },
    show: {
      type: Boolean,
      value: !0
    },
    productListExtClass: {
      type: String,
      value: ""
    },
    openComponent: {
      type: Boolean,
      value: !1
    },
    pageSize: {
      type: Number,
      value: 0
    },
    isOffset: {
      type: Boolean,
      value: !1
    },
    openSortType: {
      type: String,
      value: ""
    },
    navbarHeight: {
      type: Number,
      value: 0
    }
  },
  observers: {
    "currentTab, sortType": function(t, e) {
      L.commit("updateHomeProductList", {
        currentTab: t,
        sortType: e
      })
    }
  },
  pageLifetimes: {
    show: function() {
      this._startLimitedDiscountProductTimer()
    },
    hide: function() {
      this._clearLimitedDiscountProductTimer()
    }
  },
  lifetimes: {
    created: function() {
      var t = this;
      this.data.openComponent || u.default.listen("loadHomeProductList", (function() {
        return e(t, void 0, void 0, (function() {
          return r(this, (function(t) {
            switch (t.label) {
              case 0:
                return this.setData({
                  currentTab: L.state.currentTab,
                  sortType: L.state.sortType
                }), this._resetBottom(), [4, this.loadFirstPageProductList()];
              case 1:
                return t.sent(), [2]
            }
          }))
        }))
      }))
    },
    attached: function() {
      var t;
      this.setData({
        currentTab: L.state.currentTab,
        sortType: L.state.sortType
      });
      var e = this._getViewModel();
      e.data.length && (this.setData({
        products: e.data,
        isBottomEnd: e.isBottom,
        isLoadingTop: !1
      }), this.triggerEvent("loading", {
        productListLoading: !1,
        hasProductList: (null === (t = this.data.products) || void 0 === t ? void 0 : t.length) > 0
      }), this._startLimitedDiscountProductTimer()), this.data.openComponent && (this._resetBottom(), this.loadFirstPageProductList())
    },
    detached: function() {
      this._clearLimitedDiscountProductTimer(), this.data.openComponent || u.default.remove("loadHomeProductList")
    }
  },
  methods: {
    passProductListTop: function(t) {
      this.triggerEvent("passProductListTop", t)
    },
    store: function() {
      return L
    },
    onReachBottom: function() {
      console.log("[homeProductList] onReachBottom"), this.data.openComponent && !this.data.isOffset || this._isLocked() || this._getViewModel().isBottom || (this.setData({
        isLoadingNext: !0
      }), this.loadNextPageProductList())
    },
    onSelectTab: function(t) {
      var o = this;
      if (!this._isLocked()) {
        var i = t.detail.tab,
          s = i.id,
          a = d.TabSortType[s];
        if (this._resetBottom(), s === this.data.currentTab) {
          if (!i.sort) return void P({
            widgetId: d.SortTypeString[a]
          });
          a = this._processSortType(i, s)
        }
        var n = this.data.currentTab;
        this.setData({
          currentTab: s,
          sortType: a,
          sortTypeString: d.SortTypeString[a]
        }, (function() {
          return e(o, void 0, void 0, (function() {
            return r(this, (function(t) {
              switch (t.label) {
                case 0:
                  return [4, this.loadFirstPageProductList()];
                case 1:
                  return t.sent(), this._clearLimitedDiscountProductTimer(n), [2]
              }
            }))
          }))
        })), P({
          widgetId: d.SortTypeString[a]
        })
      }
    },
    onTapProduct: function(t) {
      var e = t.detail.product;
      if (e.amsClickReportUrl) try {
        m.send({
          url: f.default.addQuery(e.amsClickReportUrl, {
            page_id: g.default.HomePage
          }),
          type: "report"
        })
      } catch (t) {}
      P({
        widgetId: "product_" + (e.isCpsProduct ? "cps" : "minishop")
      })
    },
    onItemImpr: function(t) {
      var e = t.detail.product;
      if (e.amsImprReportUrl) try {
        m.send({
          url: f.default.addQuery(e.amsImprReportUrl, {
            page_id: g.default.HomePage
          }),
          type: "report"
        })
      } catch (t) {}
    },
    _resetBottom: function() {
      var t = this;
      this.data.navtab.forEach((function(e) {
        t._getViewModel(e.id).isBottom = !1
      })), this.triggerEvent("resetbottom")
    },
    loadFirstPageProductList: function() {
      var o, i;
      return e(this, void 0, void 0, (function() {
        var e, s, a, n, u, d, p, h, m, f, g, P;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              console.log("[loadFirstPageProductList]"), 0 === this.data.products.length && this.setData({
                isLoadingTop: !0
              }), e = {
                pageSize: this.data.openComponent && this.data.pageSize || 10,
                sortType: this.data.openComponent && _[this.data.openSortType] || this.data.sortType,
                status: 5,
                productSources: y.default(),
                needSku: !1
              }, r.label = 1;
            case 1:
              return r.trys.push([1, 7, , 8]), [4, T.BatchGetProductByBizUin(e)];
            case 2:
              if (s = r.sent(), this.setData({
                  isLoadingTop: !1
                }), 0 === s.errcode) return [3, 3];
              throw c.reporter.addReport({
                event_name: "homeProductListError",
                key: "errcode",
                detail: {
                  errcode: s.errcode
                }
              }), c.reporter.send(), g = Object.assign(this.data.reportQuery, {
                reuslt: 0,
                sortScene: b[this.data.currentTab]
              }), this.setData({
                reportQuery: g
              }), v(t({}, this.data.reportQuery)), new Error(s.errmsg);
            case 3:
              return !s.products || s.products.length <= 0 ? (this.setData({
                products: [],
                initError: !1
              }), [3, 6]) : [3, 4];
            case 4:
              return a = this._getViewModel(), [4, this.getBatchCoupons(s.products)];
            case 5:
              for (n = r.sent(), a.update(n), u = {
                  nextKey: s.nextKey,
                  pageNum: 2
                }, this._setLastProductInfo(u), this._startLimitedDiscountProductTimer(), d = [], p = [], h = 0, m = s.products; h < m.length; h++) f = m[h], d.push(f.productKey.productId), l.default.isLimitedDiscountProduct(f) && p.push(null === (o = f.limitedDiscountInfo) || void 0 === o ? void 0 : o.limitedDiscountTask.taskId);
              g = Object.assign(this.data.reportQuery, {
                reuslt: 1,
                sortScene: b[this.data.currentTab],
                productId: d,
                limitedDiscount: p.length ? p : ""
              }), this.setData({
                reportQuery: g
              }), this.setDataPro({
                products: a.data,
                initError: !1,
                reportQuery: g
              }), v(t({}, this.data.reportQuery)), r.label = 6;
            case 6:
              return [3, 8];
            case 7:
              return P = r.sent(), wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoadingTop: !1,
                initError: !0
              }), console.error(P), [3, 8];
            case 8:
              return this.triggerEvent("loading", {
                productListLoading: !1,
                hasProductList: (null === (i = this.data.products) || void 0 === i ? void 0 : i.length) > 0
              }), [2]
          }
        }))
      }))
    },
    loadNextPageProductList: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, i, s, a, n, u, d, p, l;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if ((e = this._getViewModel()).isBottom) return [2];
              this.setData({
                isLoadingBottom: !0
              }), o = Object.assign(this._getLastProductInfo(), {
                pageSize: this.data.openComponent && this.data.pageSize || 8,
                sortType: this.data.openComponent && _[this.data.openSortType] || this.data.sortType,
                status: 5,
                productSources: y.default(),
                needSku: !1
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 8, , 9]), [4, T.BatchGetProductByBizUin(o)];
            case 2:
              return i = r.sent(), this.setData({
                isLoadingBottom: !1
              }), 0 === i.errcode ? [3, 3] : (c.reporter.addReport({
                event_name: "homeProductListError",
                key: "errcode",
                detail: {
                  errcode: i.errcode,
                  query: o
                }
              }), c.reporter.send(), this.setData({
                "reportQuery.result": 0,
                "reportQuery.sortScene": b[this.data.currentTab],
                isLoadingNext: !1
              }), v(t({}, this.data.reportQuery)), wx.showToast({
                title: i.errmsg,
                icon: "none",
                duration: 2e3
              }), [3, 7]);
            case 3:
              return !i.products || i.products.length <= 0 ? (e.isBottom = !0, this.setData({
                isLoadingNext: !1
              }), [3, 6]) : [3, 4];
            case 4:
              for (s = [], a = 0, n = i.products; a < n.length; a++) u = n[a], s.push(u.productKey.productId);
              return d = {
                nextKey: i.nextKey,
                pageNum: o.pageNum + 1
              }, this._setLastProductInfo(d), [4, this.getBatchCoupons(i.products)];
            case 5:
              p = r.sent(), e.update(p, !0), this._startLimitedDiscountProductTimer(), this.setDataPro({
                products: e.data,
                "reportQuery.result": 1,
                "reportQuery.sortScene": b[this.data.currentTab],
                "reportQuery.productId": s,
                isLoadingNext: !1
              }), v(t({}, this.data.reportQuery)), r.label = 6;
            case 6:
              this.setData({
                isBottomEnd: e.isBottom
              }), r.label = 7;
            case 7:
              return [3, 9];
            case 8:
              return l = r.sent(), wx.showToast({
                title: "加载失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                isLoadingBottom: !1,
                isLoadingNext: !1
              }), console.error(l), [3, 9];
            case 9:
              return [2]
          }
        }))
      }))
    },
    _processSortType: function(t, e) {
      var r = 0;
      return "1" === e ? r = d.SortType.PRODUCT_SORT_TYPE_TIME_DESC : "2" === e ? r = d.SortType.PRODUCT_SORT_TYPE_SALES_DESC : "3" === e && (r = "asc" === t.orderby ? d.SortType.PRODUCT_SORT_TYPE_PRICE_ASC : d.SortType.PRODUCT_SORT_TYPE_PRICE_DESC), r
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
    _getViewModel: function(t) {
      return S[t || this.data.currentTab]
    },
    _isLocked: function() {
      return this.data.isLoadingTop || this.data.isLoadingBottom
    },
    _clearLimitedDiscountProductTimer: function(t) {
      var e = this._getViewModel(t);
      e.clearLimitedDiscountInfo(), e.clearGroupBuyInfo()
    },
    _startLimitedDiscountProductTimer: function(t) {
      var e = this,
        r = this._getViewModel(t);
      r.limitedDiscountInfo.hasLimitedDiscountProduct && !r.limitedDiscountInfo.timer && r.startLimitedDiscountTimer((function() {
        e.setData({
          products: r.data
        })
      })), r.groupBuyInfo.hasGroupBuyProduct && !r.groupBuyInfo.timer && r.startGroupBuyTimer((function() {
        e.setData({
          products: r.data
        })
      }))
    },
    getBatchCoupons: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, o, s, n;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = {
                products: a.default.getProductCouponQuery(t),
                promoteTypeList: [1, 7, 8]
              }, [4, i.default.getProductCoupons(e)];
            case 1:
              return 0 !== (o = r.sent()).errcode ? (c.reporter.addReport({
                event_name: "homeProductCouponListError",
                key: "errcode",
                detail: {
                  errcode: o.errcode
                }
              }), c.reporter.send(), [2, t]) : (s = new a.default, n = s.getProductId2CouponObj(o.cwpList), [2, t.map((function(t) {
                return t.coupons = n[t.productKey.productId], t
              }))])
          }
        }))
      }))
    }
  }
});
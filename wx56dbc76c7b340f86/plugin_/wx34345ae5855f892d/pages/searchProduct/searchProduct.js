var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, o = arguments.length; r < o; r++)
        for (var a in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, o) {
    return new(r || (r = Promise))((function(a, s) {
      function i(t) {
        try {
          d(o.next(t))
        } catch (t) {
          s(t)
        }
      }

      function n(t) {
        try {
          d(o.throw(t))
        } catch (t) {
          s(t)
        }
      }

      function d(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(i, n)
      }
      d((o = o.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, o, a, s, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
          for (; i;) try {
            if (r = 1, o && (a = 2 & s[0] ? o.return : s[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, s[1])).done) return a;
            switch (o = 0, a && (s = [2 & s[0], a.value]), s[0]) {
              case 0:
              case 1:
                a = s;
                break;
              case 4:
                return i.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                i.label++, o = s[1], s = [0];
                continue;
              case 7:
                s = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  i = 0;
                  continue
                }
                if (3 === s[0] && (!a || s[1] > a[0] && s[1] < a[3])) {
                  i.label = s[1];
                  break
                }
                if (6 === s[0] && i.label < a[1]) {
                  i.label = a[1], a = s;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(s);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            s = e.call(t, i)
          } catch (t) {
            s = [6, t], o = 0
          } finally {
            r = a = 0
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
var o = require("../../libs/cgi"),
  a = require("../../viewModels/product/productListVM"),
  s = require("../../behaviors/reachBottom"),
  i = require("../../behaviors/commonBehavior"),
  n = require("../homeProductList/productListConfig"),
  d = require("../../viewModels/product/offlineTplProductVM"),
  c = require("../../libs/actionReport/commonReport"),
  u = require("../../libs/reporter"),
  l = require("../../viewModels/shoppingCartVM"),
  h = require("../../helpers/getProductSource"),
  p = require("../../libs/eventCenter"),
  f = require("../../libs/util"),
  g = require("../../libs/request/productMinorRequest/cgi"),
  S = new a.default,
  y = new d.default,
  w = new d.default,
  v = c.default.getLogidReporter(23162),
  P = c.default.getLogidReporter(23284),
  m = c.default.getLogidReporter(24477),
  _ = null,
  L = {
    0: new a.default,
    1: new a.default,
    2: new a.default,
    3: new a.default
  };
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [s.default, i.default],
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
    sortType: 6,
    currentTab: "0",
    showSearchRecord: !0,
    searchRecords: [],
    keyword: "",
    showNoResTips: !1,
    showDefaultProducts: !1,
    searchProductIds: [],
    defaultProducts: [],
    isLoadingTop: !1,
    isLoadingBottom: !1,
    isSearching: !1,
    buyListLen: 0,
    sku: {
      skuPopOpen: !1,
      productId: null,
      title: "",
      productSkus: null,
      selectedSku: []
    },
    isOfflineStore: !1,
    isShowBuyBar: !1,
    isFromComp: !1,
    bottom: 0,
    tabBarHeight: 0,
    showTopComp: !1,
    scrollTop: 0,
    nowUid: ""
  },
  lifetimes: {
    created: function() {
      try {
        var t = wx.getAccountInfoSync().miniProgram.appId;
        t && this.setData({
          appId: t,
          storageKey: t + "_mini_shop_search_records"
        })
      } catch (t) {
        console.error("getAccountInfoSync", t)
      }
    },
    attached: function() {
      var t, e, r, o;
      try {
        var a = wx.getStorageSync("SHOP_ADDRESS_INFO");
        a ? this.setData({
          isOfflineStore: !!a.useOffline
        }) : this.setData({
          isOfflineStore: !1
        }), a.useOffline && (_ = this.selectComponent("#shopBarWithCart"), this.setData({
          isShowBuyBar: !(!(null === (e = null === (t = _.data) || void 0 === t ? void 0 : t.buyList) || void 0 === e ? void 0 : e.length) && !(null === (o = null === (r = _.data) || void 0 === r ? void 0 : r.banList) || void 0 === o ? void 0 : o.length))
        }));
        var s = wx.getSystemInfoSync(),
          i = s.system,
          n = s.statusBarHeight,
          d = s.windowWidth,
          c = n + (!!(i.toLowerCase().search("ios") + 1) ? 44 : 48),
          u = 188 * (d / 750);
        this.setData({
          bottom: c,
          tabBarHeight: u
        }), p.default.listen("doubleTaptoTop", (function() {
          console.log("double tap home"), wx.pageScrollTo && wx.pageScrollTo({
            scrollTop: 0
          })
        })), this.data.nowUid = f.uuid(), m({
          widgetId: "recommand_product",
          action: 3,
          pageSessionId: this.data.nowUid
        })
      } catch (t) {
        this.setData({
          isOfflineStore: !1
        })
      }
      this.getSearchRecordsStorage(), v({
        widgetId: "search"
      })
    },
    detached: function() {}
  },
  methods: {
    onLoad: function(t) {
      console.log("onload>>>>>>", t);
      var e = t.keyword,
        r = void 0 === e ? "" : e,
        o = this._trim(decodeURIComponent(r));
      o && 0 !== o.length && (this.setData({
        isFromComp: !0
      }), this.search(o), this.data.nowUid = f.uuid(), m({
        widgetId: "recommand_product",
        action: 3,
        pageSessionId: this.data.nowUid
      }))
    },
    onReachBottom: function() {
      console.log("[searchProduct] onReachBottom"), this.data.showDefaultProducts && (this._isLocked() || this._getViewModel().isBottom || this.loadNextPageProductList())
    },
    onSelectTab: function(t) {
      var e = this;
      if (!this._isLocked()) {
        console.log("[searchProduct] onSelectTab", t);
        var r = t.detail.tab,
          o = r.id,
          a = n.TabSortType[o];
        if (this._resetBottom(), o === this.data.currentTab) {
          if (!r.sort) return;
          a = this._processSortType(r, o)
        }
        this.setData({
          currentTab: o,
          sortType: a
        }, (function() {
          e.search(e.data.keyword)
        }))
      }
    },
    onPageScroll: function(t) {
      console.log("page scroll", t);
      var e = t.scrollTop,
        r = this.data.showTopComp;
      console.log("show scroll search", e), e >= 800 ? r || this.setData({
        showTopComp: !0
      }) : r && this.setData({
        showTopComp: !1
      })
    },
    search: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, a, s, i, n, d;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data.isSearching) return [2];
              r.label = 1;
            case 1:
              return r.trys.push([1, 3, 4, 5]), this.setData({
                isSearching: !0,
                showDefaultProducts: !1
              }), wx.showLoading({
                title: "加载中"
              }), e = {
                title: t,
                page: 1,
                pageSize: 100,
                productSource: [1, 2, 4, 8, 32],
                needProductSkus: this.data.isOfflineStore ? 1 : 0
              }, [4, o.default.searchProduct(e)];
            case 2:
              return a = r.sent(), this.setData({
                isSearching: !1
              }), console.log("resp", a), a.productList ? (s = void 0, i = [], this.data.isOfflineStore ? y.updateCategoryProductList(a.productList) && (s = y.productList, y.productList.forEach((function(t) {
                i.push(t.productId)
              }))) : ((n = this._getSearchProductViewModel()).update(a.productList), (s = n.data).forEach((function(t) {
                i.push(t.productId)
              }))), this.setData({
                searchProducts: s,
                searchProductIds: i,
                showSearchRecord: !1,
                showNoResTips: !1,
                keyword: t
              }), this.loadFirstPageProductList(), this.setSearchRecordsStorage(t)) : (this.setData({
                showSearchRecord: !1,
                searchProductIds: [],
                searchProducts: [],
                showNoResTips: !0
              }), this.loadFirstPageProductList()), P({
                action: 3,
                query: t
              }), [3, 5];
            case 3:
              return d = r.sent(), this.setData({
                isSearching: !1
              }), u.reporter.addReport({
                event_name: "searchProductWithBizUinError",
                key: "catchError",
                detail: {
                  error: d
                }
              }), u.reporter.send(), [3, 5];
            case 4:
              return wx.hideLoading(), [7];
            case 5:
              return [2]
          }
        }))
      }))
    },
    searchInputClear: function() {
      this.setData({
        keyword: "",
        searchProducts: [],
        searchProductIds: [],
        showSearchRecord: !0,
        showNoResTips: !1,
        showDefaultProducts: !1
      })
    },
    getSearchRecordsStorage: function() {
      var t = this.data.storageKey;
      if (t) {
        var e = wx.getStorageSync(t);
        if (e) {
          var r = e.split(";;");
          this.setData({
            searchRecords: r
          })
        }
      }
    },
    setSearchRecordsStorage: function(t) {
      var e = this.data.storageKey;
      if (e) try {
        var r = this.data.searchRecords,
          o = r.length > 0 ? r : [],
          a = o.indexOf(t),
          s = this;
        if (o.length > 0 && a > -1) {
          if (a === o.length - 1) return;
          o.splice(a, 1), o.push(t)
        } else o.push(t);
        var i = o.join(";;");
        wx.setStorage({
          key: e,
          data: i,
          success: function(t) {
            s.getSearchRecordsStorage(), console.log("set search records success", t)
          },
          fail: function(t) {
            u.reporter.addReport({
              event_name: "setSearchRecordStorageFail",
              key: "apiFail",
              detail: {
                key: e,
                data: i,
                res: t
              }
            }), u.reporter.send()
          }
        })
      } catch (t) {
        u.reporter.addReport({
          event_name: "setSearchRecordStorageFail",
          key: "catchError",
          detail: {
            key: e,
            errcode: t
          }
        }), u.reporter.send()
      }
    },
    onTapDeleteBtn: function() {
      var t = this.data.storageKey;
      if (t) try {
        var e = this;
        wx.setStorage({
          key: t,
          data: "",
          success: function() {
            e.setData({
              searchRecords: [],
              showSearchRecord: !1
            })
          },
          fail: function(e) {
            u.reporter.addReport({
              event_name: "clearSearchRecordStorageFail",
              key: "apiFail",
              detail: {
                key: t,
                res: e
              }
            }), u.reporter.send()
          }
        })
      } catch (e) {
        wx.showToast({
          title: "清除历史记录失败，请稍后重试",
          icon: "none",
          duration: 2e3
        }), u.reporter.addReport({
          event_name: "clearSearchRecordStorageFail",
          key: "catchError",
          detail: {
            key: t,
            error: e
          }
        }), u.reporter.send()
      }
    },
    onTapKeyWord: function(t) {
      var e = t.currentTarget.dataset.keyword;
      e && (this.setData({
        keyword: e
      }), this.search(e))
    },
    searchInputBlur: function(t) {
      var e = t.detail.value;
      if (e) {
        var r = this._trim(e);
        r.length > 0 && this.search(r)
      }
    },
    loadFirstPageProductList: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, o, a, s, i, n, d = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              this.setData({
                isLoadingTop: !0
              }), t = {
                pageSize: 8,
                sortType: 6,
                status: 5,
                productSources: h.default(),
                needSku: !!this.data.isOfflineStore
              }, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, g.BatchGetProductByBizUin(t)];
            case 2:
              return e = r.sent(), this.setData({
                isLoadingTop: !1
              }), 0 !== e.errcode ? (wx.showToast({
                title: e.errmsg || "获取其它商品失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }), this.setData({
                showDefaultProducts: !1
              }), u.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  query: t,
                  resp: e
                }
              }), u.reporter.send()) : !e.products || e.products.length <= 0 ? this.setData({
                products: [],
                showDefaultProducts: !1
              }) : (o = void 0, a = [], this.data.isOfflineStore ? w.updateCategoryProductList(e.products) && (o = w.productList) : ((s = this._getViewModel()).update(e.products), o = s.data), o.forEach((function(t) {
                -1 === d.data.searchProductIds.indexOf(t.productId) && a.push(t)
              })), i = {
                nextKey: e.nextKey,
                pageNum: 2
              }, this._setLastProductInfo(i), this.setData({
                defaultProducts: a,
                showDefaultProducts: !0
              })), this._updateShopCart(), [3, 4];
            case 3:
              return n = r.sent(), console.error("loadFirstPageProductList Err", n), this.setData({
                isLoadingTop: !1,
                showDefaultProducts: !1
              }), wx.showToast({
                title: "获取其它商品失败",
                icon: "none",
                duration: 2e3
              }), u.reporter.addReport({
                event_name: "getProductError",
                key: "catchError",
                detail: {
                  query: t,
                  errcode: n
                }
              }), u.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _updateShopCart: function() {
      this.data.isOfflineStore && _.updateCart()
    },
    loadNextPageProductList: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, o, a, s, i, n, d = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if ((t = this._getViewModel()).isBottom) return [2];
              this.setData({
                isLoadingBottom: !0
              }), e = Object.assign(this._getLastProductInfo(), {
                pageSize: 8,
                sortType: 6,
                status: 5,
                productSources: h.default()
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, g.BatchGetProductByBizUin(e)];
            case 2:
              return o = r.sent(), this.setData({
                isLoadingBottom: !1
              }), 0 !== o.errcode ? (wx.showToast({
                title: o.errmsg || "获取其它商品失败，errcode:" + o.errcode,
                icon: "none",
                duration: 2e3
              }), u.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                err_code: o.errcode,
                detail: {
                  query: e,
                  resp: o
                }
              }), u.reporter.send()) : (!o.products || o.products.length <= 0 ? t.isBottom = !0 : (a = {
                nextKey: o.nextKey,
                pageNum: e.pageNum + 1
              }, this._setLastProductInfo(a), s = void 0, i = [], this.data.isOfflineStore ? w.updateCategoryProductList(o.products) && (s = this.data.defaultProducts.concat(w.productList), w.productList = s) : (t.update(o.products, !0), s = t.data), s.forEach((function(t) {
                -1 === d.data.searchProductIds.indexOf(t.productId) && i.push(t)
              })), this.setData({
                defaultProducts: i
              })), this.setData({
                isBottomEnd: t.isBottom
              })), [3, 4];
            case 3:
              return n = r.sent(), this.setData({
                isLoadingBottom: !1
              }), wx.showToast({
                title: "获取其它商品失败",
                icon: "none",
                duration: 2e3
              }), u.reporter.addReport({
                event_name: "getProductError",
                key: "catchError",
                detail: {
                  query: e,
                  errcode: n
                }
              }), u.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _resetBottom: function() {
      var t = this;
      this.data.navtab.forEach((function(e) {
        t._getViewModel(e.id).isBottom = !1
      }))
    },
    _processSortType: function(t, e) {
      var r = 0;
      return "1" === e ? r = n.SortType.PRODUCT_SORT_TYPE_TIME_DESC : "2" === e ? r = n.SortType.PRODUCT_SORT_TYPE_SALES_DESC : "3" === e && (r = "asc" === t.orderby ? n.SortType.PRODUCT_SORT_TYPE_PRICE_ASC : n.SortType.PRODUCT_SORT_TYPE_PRICE_DESC), r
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
      return S
    },
    _isLocked: function() {
      return this.data.isLoadingTop || this.data.isLoadingBottom
    },
    _trim: function(t) {
      return t.trim()
    },
    _getSearchProductViewModel: function(t) {
      return L[t || this.data.currentTab]
    },
    onTapNavBack: function() {
      P({
        widgetId: "search_back",
        action: 1,
        query: ""
      })
    },
    onTapProduct: function() {},
    onCartListUpdate: function(t) {
      var e, r, o, a, s, i;
      console.log("onCartListUpdate>>>", _.data);
      var n = t.detail.cartList;
      this.setData({
        isShowBuyBar: !(!(null === (r = null === (e = _.data) || void 0 === e ? void 0 : e.buyList) || void 0 === r ? void 0 : r.length) && !(null === (a = null === (o = _.data) || void 0 === o ? void 0 : o.banList) || void 0 === a ? void 0 : a.length))
      }), console.log("onCartListUpdate >>here", !!n.length), n.length || _.setOpen(!1), this.setData({
        buyListLen: t.detail.buyListLen
      }), (null === (s = this.data.searchProducts) || void 0 === s ? void 0 : s.length) && (y.updateProductCartMap(n), this.setData({
        searchProducts: y.productList
      })), (null === (i = this.data.defaultProducts) || void 0 === i ? void 0 : i.length) && (console.log("defaultProducts before", this.data.defaultProducts), w.updateProductCartMap(n), console.log("defaultProducts after", w.productList), this.setData({
        defaultProducts: w.productList
      }))
    },
    onUpdateProductInCart: function(t) {
      console.log("onUpdateProductInCart", t), _.updateCart()
    },
    _checkSkuBuyLimit: function() {
      return !(_.data.buyList.length >= l.MAX_SKU_NUM) || (wx.showToast({
        title: "最多选择" + l.MAX_SKU_NUM + "个商品",
        icon: "none",
        duration: 2e3
      }), !1)
    },
    onOpenSkuPop: function(e) {
      if (this._checkSkuBuyLimit()) {
        var r = e.detail.productId,
          o = this.data.searchProducts.filter((function(t) {
            return t.productKey.productId === r
          }))[0] || this.data.defaultProducts.filter((function(t) {
            return t.productKey.productId === r
          }))[0],
          a = e.detail.productSkus,
          s = e.detail.selectedSku;
        this.setData({
          sku: t(t({}, this.data.sku), {
            skuPopOpen: !0,
            productSkus: a,
            selectedSku: s,
            productId: r,
            title: o.title
          })
        }), console.log("[onOpenSkuPop]", this.data.sku)
      }
    },
    onSkuDialogUpdate: function() {
      console.log("onSkuDialogUpdate"), this._updateShopCart()
    },
    onSkuPopLoadProduct: function(t) {
      return e(this, void 0, void 0, (function() {
        var e, a, s, i;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              e = t.detail.productId, r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), a = {
                productKey: {
                  productId: e
                }
              }, [4, o.default.getProduct(a)];
            case 2:
              if (0 !== (s = r.sent()).errcode) throw u.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                page: "offlineStore",
                err_code: s.errcode,
                detail: {
                  productId: e,
                  errcode: s.errcode
                }
              }), new Error(s.errmsg);
              return s.product && this.setData({
                "sku.productSkus": s.product.productSkus
              }), [3, 4];
            case 3:
              return i = r.sent(), console.log(i), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    }
  }
});
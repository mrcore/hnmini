var t = function(t, e, o, r) {
    return new(o || (o = Promise))((function(n, a) {
      function i(t) {
        try {
          d(r.next(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        try {
          d(r.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function d(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(i, s)
      }
      d((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var o, r, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (o = 1, r && (n = 2 & a[0] ? r.return : a[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, a[1])).done) return n;
            switch (r = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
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
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = e.call(t, i)
          } catch (t) {
            a = [6, t], r = 0
          } finally {
            o = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/cgi"),
  r = require("../../viewModels/product/productListVM"),
  n = require("../../behaviors/commonBehavior"),
  a = require("../../behaviors/navigateData"),
  i = require("../../libs/eventCenter"),
  s = require("../../libs/format"),
  d = require("../../libs/actionReport/commonReport"),
  u = require("../../libs/reporter"),
  c = d.default.getLogidReporter(20719),
  p = new r.default;
Component({
  behaviors: [n.default, a.default],
  data: {
    addOnInfo: {},
    selectedCartList: [],
    products: [],
    showAllProduct: !1,
    isLoadingTop: !0,
    initError: !1,
    skuDialog: {
      open: !1,
      btnSkuDisabled: !0,
      productSkus: null,
      defaultImg: null
    },
    shoppingCart: {
      buyCount: 1,
      productId: null,
      selectedSku: null,
      salePrice: 0
    },
    couponTips: {
      meetCouponConditioin: !1,
      needMoreFee: 0,
      needMoreFeeText: "0",
      currentFee: 0,
      currentFeeText: "0",
      initTotalFee: 0
    },
    addedShoppingCart: [],
    upShoppingCartLoading: !1,
    topBarExtClass: "relative",
    couponInfo: null,
    _pageName: "addOnOrder"
  },
  methods: {
    onLoad: function() {
      var t = this.getNavigateData();
      if (t) {
        console.log("====", t);
        var e = t.addOnInfo,
          o = t.selectedCartList,
          r = t.coupon,
          n = o.reduce((function(t, e) {
            return t + Number(e.salePrice) * e.cnt
          }), 0);
        this.setData({
          selectedCartList: o,
          addOnInfo: e,
          "couponTips.needMoreFee": e.discountConditionNeedPrice,
          "couponTips.needMoreFeeText": e.discountConditionNeedPriceText,
          "couponTips.currentFee": n,
          "couponTips.currentFeeText": s.normalizedPrice(n),
          "couponTips.initTotalFee": n,
          coupon: r,
          productId: []
        }), this.initPage()
      } else this._showToast("加载商品列表失败");
      var a = this;
      wx.getSystemInfo({
        success: function(t) {
          var e = !!(t.system.toLowerCase().search("ios") + 1);
          a.setData({
            ios: e,
            statusBarHeight: t.statusBarHeight
          }), console.log(t.statusBarHeight)
        }
      })
    },
    onPageScroll: function(t) {
      t.scrollTop < 100 ? "relative" !== this.data.topBarExtClass && this.setData({
        topBarExtClass: "relative"
      }) : "fixed" !== this.data.topBarExtClass && this.setData({
        topBarExtClass: "fixed"
      })
    },
    onTapNaviBack: function() {
      i.default.trigger("addOnOrder", -1, {
        selectedCartList: this.data.selectedCartList,
        addedShoppingCart: this.data.addedShoppingCart
      })
    },
    onReachBottom: function() {
      i.default.trigger("onReachBottom")
    },
    onAddCart: function(t) {
      console.log("[add cart]", t);
      var e = t.detail.productId;
      this.setData({
        "shoppingCart.productId": e
      }), this._handleAddCart()
    },
    onBuyCntChange: function(t) {
      this.setData({
        "shoppingCart.buyCount": t.detail.count
      })
    },
    onBuyCntUnvalidate: function(t) {
      "EXCEED_LIMIT" === t.detail.type && (this.setData({
        "shoppingCart.buyCount": t.detail.limit
      }), this._showToast("库存不足, 剩余" + t.detail.limit + "件"))
    },
    onSelectAllSku: function(t) {
      var e = t.detail.sku;
      this.setData({
        "shoppingCart.selectedSku": e[e.length - 1],
        "skuDialog.btnSkuDisabled": !1
      })
    },
    onTapAddShoppingCart: function() {
      this.data.upShoppingCartLoading || this._handleUpShoppingCart()
    },
    initPage: function() {
      var t = this.data.addOnInfo;
      if (t.productIds) {
        var e = t.productIds;
        console.log("productIds", e), e.length ? this.loadCouponProducts(e) : this._showToast("获取优惠券商品数据失败")
      } else this.setData({
        showAllProduct: !0,
        isLoadingTop: !1
      })
    },
    loadCouponProducts: function(r) {
      return t(this, void 0, void 0, (function() {
        var t, n, a, i;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              this.setData({
                isLoadingTop: !0
              }), t = {
                productKeys: r.map((function(t) {
                  return {
                    productId: t
                  }
                })),
                needOn: 1,
                needStock: 1
              }, e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, o.default.batchGetSPUInfo(t)];
            case 2:
              if (0 !== (n = e.sent()).errcode) throw new Error(n.errmsg);
              return !n.products || n.products.length <= 0 ? this.setData({
                products: [],
                isLoadingTop: !1,
                initError: !1
              }) : (console.log(n.products), p.update(n.products), a = p.data.filter((function(t) {
                return !t.isLimitedDiscountProduct
              })), this.setData({
                products: a,
                isLoadingTop: !1,
                initError: !1
              })), [3, 4];
            case 3:
              return i = e.sent(), this._showToast("加载失败"), this.setData({
                isLoadingTop: !1,
                initError: !0
              }), console.error(i), u.reporter.addReport({
                event_name: "addOnOrderCouponProductListError",
                key: "errcode",
                page: "addOnOrder",
                detail: {
                  e: i,
                  productIds: r
                }
              }), u.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    loadProduct: function(r) {
      return t(this, void 0, void 0, (function() {
        var t, n;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return e.trys.push([0, 2, , 3]), [4, o.default.getProduct({
                productKey: {
                  productId: r
                }
              })];
            case 1:
              if (0 !== (t = e.sent()).errcode) throw u.reporter.addReport({
                event_name: "getProductError",
                key: "errcode",
                detail: {
                  productId: r,
                  errcode: t.errcode
                }
              }), u.reporter.send(), new Error(t.errmsg);
              return [2, t.product];
            case 2:
              return n = e.sent(), console.error(n), this._showToast("加载失败"), [2, null];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _handleAddCart: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, r;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return (t = this.data.shoppingCart.productId) ? [4, this.loadProduct(t)] : (this._showToast("商品参数缺失"), [2]);
            case 1:
              return o = e.sent(), r = {
                open: !0,
                btnSkuDisabled: !0,
                productSkus: o.productSkus,
                defaultImg: o.info.headImg
              }, this.setData({
                skuDialog: r
              }), [2]
          }
        }))
      }))
    },
    _handleUpShoppingCart: function() {
      return t(this, void 0, void 0, (function() {
        var t, r, n, a, i, s, d, c;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              this.setData({
                upShoppingCartLoading: !0
              }), t = this.data.shoppingCart, r = t.productId, n = t.selectedSku, a = t.buyCount, i = {
                shoppingCartKey: {},
                shoppingCartInfo: {
                  productInfo: [{
                    productId: String(r),
                    skuId: String(n.skuKey.skuId),
                    productCnt: a
                  }]
                }
              }, e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, o.default.upShoppingCart({
                addShoppingCart: i
              })];
            case 2:
              if (s = e.sent(), console.log("shopping cart resp", s), 0 !== s.errcode && 108001 !== s.errcode && 1e5 !== s.errcode) throw u.reporter.addReport({
                event_name: "upShoppingCartError",
                key: "errcode",
                detail: {
                  query: i,
                  errcode: s.errcode
                }
              }), u.reporter.send(), this._addCartReport(i, 0), new Error(s.errmsg);
              return 0 === s.errcode ? (this._showToast("", "success"), (d = this.data.addedShoppingCart).push({
                productId: Number(r),
                skuId: Number(n.skuKey.skuId),
                buyCount: a,
                salePrice: Number(n.salePrice)
              }), this.setData({
                addedShoppingCart: d
              }), this._updateCouponTips(), this._addCartReport(i, 1)) : 108001 === s.errcode ? (this._addCartReport(i, 0), this._showToast("添加失败，库存不足")) : 1e5 === s.errcode && (this._addCartReport(i, 0), this._showToast("暂无购买权限")), this.setData({
                "skuDialog.open": !1
              }), [3, 4];
            case 3:
              return c = e.sent(), this.setData({
                "skuDialog.open": !1
              }), this._showToast("添加失败"), console.log("add shopping cart err", c), [3, 4];
            case 4:
              return this.setData({
                upShoppingCartLoading: !1
              }), [2]
          }
        }))
      }))
    },
    _updateCouponTips: function() {
      var t = this.data.addedShoppingCart.reduce((function(t, e) {
          return t + e.salePrice * e.buyCount
        }), 0),
        e = t + this.data.couponTips.initTotalFee,
        o = this.data.addOnInfo.discountConditionNeedPrice;
      if (t >= o) this.setData({
        "couponTips.meetCouponConditioin": !0,
        "couponTips.currentFee": e,
        "couponTips.currentFeeText": s.normalizedPrice(e)
      });
      else {
        var r = o - t;
        this.setData({
          "couponTips.needMoreFee": r,
          "couponTips.needMoreFeeText": s.normalizedPrice(r),
          "couponTips.currentFee": e,
          "couponTips.currentFeeText": s.normalizedPrice(e)
        })
      }
    },
    _showToast: function(t, e) {
      void 0 === e && (e = "none"), wx.showToast({
        title: t,
        icon: e,
        duration: 2e3
      })
    },
    _getAddOnOrderReportQuery: function() {
      var t, e, o, r = this.data.coupon;
      return {
        couponId: null === (t = null == r ? void 0 : r.couponKey) || void 0 === t ? void 0 : t.couponId,
        userCouponId: null === (o = null === (e = null == r ? void 0 : r.couponInfo) || void 0 === e ? void 0 : e.userExpiredInfo) || void 0 === o ? void 0 : o.userCouponId,
        actionType: 1
      }
    },
    _addCartReport: function(t, e) {
      var o = t.shoppingCartInfo.productInfo[0];
      c({
        result: e,
        actionScene: 2,
        productId: o.productId,
        skuId: o.skuId,
        couponPrice: 0,
        productSource: 1,
        tempType: 0
      })
    }
  }
});
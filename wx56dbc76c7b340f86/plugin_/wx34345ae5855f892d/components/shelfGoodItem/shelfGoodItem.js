var t = function(t, e, n, o) {
    return new(n || (n = Promise))((function(a, i) {
      function r(t) {
        try {
          s(o.next(t))
        } catch (t) {
          i(t)
        }
      }

      function u(t) {
        try {
          s(o.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(r, u)
      }
      s((o = o.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var n, o, a, i, r = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
          for (; r;) try {
            if (n = 1, o && (a = 2 & i[0] ? o.return : i[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, i[1])).done) return a;
            switch (o = 0, a && (i = [2 & i[0], a.value]), i[0]) {
              case 0:
              case 1:
                a = i;
                break;
              case 4:
                return r.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                r.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = r.ops.pop(), r.trys.pop();
                continue;
              default:
                if (!(a = r.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  r = 0;
                  continue
                }
                if (3 === i[0] && (!a || i[1] > a[0] && i[1] < a[3])) {
                  r.label = i[1];
                  break
                }
                if (6 === i[0] && r.label < a[1]) {
                  r.label = a[1], a = i;
                  break
                }
                if (a && r.label < a[2]) {
                  r.label = a[2], r.ops.push(i);
                  break
                }
                a[2] && r.ops.pop(), r.trys.pop();
                continue
            }
            i = e.call(t, r)
          } catch (t) {
            i = [6, t], o = 0
          } finally {
            n = a = 0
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
}), exports.ShelfGoodItemComponent = void 0;
var n = require("../../libs/cgi"),
  o = require("../../viewModels/shoppingCartVM"),
  a = require("../../libs/actionReport/commonReport"),
  i = require("../../pages/offlineStore/typed"),
  r = a.default.getLogidReporter(23162),
  u = [],
  s = i.CreateComponent({
    options: {
      addGlobalClass: !0
    },
    properties: {
      productData: {
        type: Object,
        value: {}
      },
      extClass: {
        type: String,
        value: ""
      },
      buyListLen: {
        type: Number,
        value: 0
      },
      positionId: {
        type: String,
        value: "0"
      }
    },
    data: {
      productData: void 0,
      upShoppingCartLoading: !1,
      singleSkuCartInfo: {
        showCtrl: !1,
        locked: !1,
        cnt: 0,
        ctrlTip: "",
        stockNum: 0,
        updateCountCtrlCachedValue: 0,
        hideCntUnvalidate: !0,
        isOffShelf: !1
      },
      selectedSkus: [],
      loadingSkuInfo: !1
    },
    observers: {
      productData: function(t) {
        var e = this;
        if (t.hasSaleParam) {
          var n = t.cartInfo.cartList,
            o = [];
          n.length > 0 && n.forEach((function(t) {
            if (!t.isOffShelf) {
              var n = e._getSelectSaleParam(t);
              n && o.push({
                cnt: t.cnt,
                saleParam: n,
                skuId: t.skuId
              })
            }
          })), this.setData({
            selectedSkus: o
          })
        } else {
          var a = !1;
          if (t.cartInfo && t.cartInfo.cartList.length) {
            a = !0;
            var i = t.cartInfo.cartList[0];
            this.setData({
              singleSkuCartInfo: {
                locked: !1,
                showCtrl: a,
                cnt: i.cnt,
                ctrlTip: i.ctrlTip,
                stockNum: i.stockNum,
                updateCountCtrlCachedValue: i.updateCountCtrlCachedValue,
                hideCntUnvalidate: !0,
                isOffShelf: i.isOffShelf
              }
            })
          } else this.setData({
            singleSkuCartInfo: {
              showCtrl: !1,
              locked: !1,
              cnt: 0,
              ctrlTip: "",
              stockNum: 0,
              updateCountCtrlCachedValue: 0,
              hideCntUnvalidate: !0,
              isOffShelf: !1
            }
          })
        }
      }
    },
    methods: {
      repoetMmdata: function(t, e) {
        r({
          widgetId: e,
          sceneNote: "",
          tempType: 1,
          skuNum: t
        })
      },
      onTapOpenSku: function() {
        var n, a, i, r;
        return t(this, void 0, void 0, (function() {
          return e(this, (function(t) {
            switch (t.label) {
              case 0:
                return this.repoetMmdata("plural", "offlineTemp_selectSku"), this.data.buyListLen >= o.MAX_SKU_NUM ? (this._showToast("最多选择" + o.MAX_SKU_NUM + "个商品"), [2]) : this.data.loadingSkuInfo ? [2] : (null === (a = null === (n = this.data.productData) || void 0 === n ? void 0 : n.productSkus) || void 0 === a ? void 0 : a.length) ? [3, 2] : [4, this.batchGetSKUInfo(null === (i = this.data.productData) || void 0 === i ? void 0 : i.info)];
              case 1:
                t.sent(), t.label = 2;
              case 2:
                return this.triggerEvent("openSkuPop", {
                  productId: this.data.productData.productKey.productId,
                  selectedSku: this.data.selectedSkus,
                  productSkus: (null === (r = this.data.productData) || void 0 === r ? void 0 : r.productSkus) || u
                }), [2]
            }
          }))
        }))
      },
      batchGetSKUInfo: function(o) {
        var a, i;
        return void 0 === o && (o = {}), t(this, void 0, void 0, (function() {
          var t, r, s, l, d, c, h, p, f, g, v, C, S;
          return e(this, (function(e) {
            switch (e.label) {
              case 0:
                if (t = null === (a = null == o ? void 0 : o.skuIdList) || void 0 === a ? void 0 : a.skuIds, r = {}, ((null === (i = null == o ? void 0 : o.skuList) || void 0 === i ? void 0 : i.skuInfo) || []).forEach((function(t) {
                    r[t.skuId] = t.skuSnapId
                  })), !t || 0 === t.length) return [2];
                for (this.data.loadingSkuInfo = !0, 50, s = Math.ceil(t.length / 50), l = [], d = [], c = 0; c < s; c++) h = 50 * c, p = 50 * (c + 1), f = t.slice(h, p), g = f.map((function(t) {
                  return {
                    skuId: t
                  }
                })), v = f.map((function(t) {
                  return {
                    skuId: t,
                    snapId: r[t]
                  }
                })), d.push({
                  skuKeys: g
                }), C = n.default.batchGetSKUInfo({
                  skuKeys: g,
                  skuSnapKeys: v
                }), l.push(C);
                return u = [], [4, Promise.all(l)];
              case 1:
                return S = e.sent(), this.data.loadingSkuInfo = !1, S.forEach((function(t) {
                  u = u.concat(t.productSkus || [])
                })), [2]
            }
          }))
        }))
      },
      onTapAddCart: function() {
        var n, a;
        return t(this, void 0, void 0, (function() {
          var t, i, r;
          return e(this, (function(e) {
            switch (e.label) {
              case 0:
                return t = this.data.productData, this.repoetMmdata("single", "offlineTemp_add"), t.offShelf || t.stockNum ? t.offShelf ? t.stockNum ? (this._showToast("商品已下架"), [2]) : (this._showToast("来晚了，商品已售罄"), [2]) : this.data.buyListLen >= o.MAX_SKU_NUM ? (this._showToast("最多选择" + o.MAX_SKU_NUM + "个商品"), [2]) : (i = this._getUpShoppingCartQuery(), [4, this.upShoppingCart(i)]) : (this._showToast("活动太火爆，请稍后再试"), [2]);
              case 1:
                return e.sent() && (r = null === (a = null === (n = this.data.productData) || void 0 === n ? void 0 : n.info) || void 0 === a ? void 0 : a.totalStockNum, this.setData({
                  "singleSkuCartInfo.cnt": 1,
                  "singleSkuCartInfo.showCtrl": !0,
                  "singleSkuCartInfo.stockNum": Number(r)
                })), [2]
            }
          }))
        }))
      },
      onClickCntChange: function(t) {
        var e = (null == t ? void 0 : t.detail).type;
        console.log("onClickCntChange", e);
        var n = "sub" === e ? "offlineTemp_minus" : "offlineTemp_add";
        this.repoetMmdata("single", n)
      },
      onProductCntChange: function(t) {
        console.log("onClickCntChange onProductCntChange");
        var e = this.data.singleSkuCartInfo.cnt,
          n = t.detail.count,
          o = t.detail.limit;
        if (!(n === e || n > o || this.data.singleSkuCartInfo.locked)) {
          this.setData({
            "singleSkuCartInfo.cnt": n
          }), console.log("onProductCntChange", n, e);
          var a = this._getUpShoppingCartQuery({
            count: n,
            oldCount: e
          });
          this.upShoppingCart(a)
        }
      },
      onProductCntUnvalidate: function(t) {
        var e = this,
          n = t.detail,
          o = n.type,
          a = n.limit,
          i = this.data.singleSkuCartInfo.cnt;
        if (console.log("onClickCntChange validate>", o, a, this.data.singleSkuCartInfo.hideCntUnvalidate), "LOWER_ZERO" === o) {
          if (this.data.upShoppingCartLoading) return;
          this.setData({
            "singleSkuCartInfo.showCtrl": !1
          });
          var r = this._getUpShoppingCartQuery({
            count: 0,
            oldCount: i
          });
          return console.log("onClickCntChange validate", r), void this.upShoppingCart(r)
        }
        var u = this.data.singleSkuCartInfo.cnt;
        "EXCEED_LIMIT" === o && (u !== a && this.setData({
          "singleSkuCartInfo.cnt": a
        }, (function() {
          var t = e._getUpShoppingCartQuery({
            count: a,
            oldCount: i
          });
          e.upShoppingCart(t)
        })), wx.showToast({
          title: "库存不足, 剩余" + a + "件",
          icon: "none",
          duration: 2e3
        }))
      },
      _getUpShoppingCartQuery: function(t) {
        var e, n, o, a, i, r, u, s = void 0 === t ? {
            count: 1,
            oldCount: 0
          } : t,
          l = s.count,
          d = s.oldCount,
          c = {
            shoppingCartKey: {},
            shoppingCartInfo: {
              productInfo: [{
                productId: this.data.productData.productId,
                skuId: null === (a = null === (o = null === (n = null === (e = this.data.productData) || void 0 === e ? void 0 : e.info) || void 0 === n ? void 0 : n.skuIdList) || void 0 === o ? void 0 : o.skuIds) || void 0 === a ? void 0 : a[0],
                productCnt: Math.abs(l - d)
              }]
            }
          },
          h = this.data.productData;
        if (h.isLimitedDiscountProduct && (null === (i = h.limitedDiscountProductView) || void 0 === i ? void 0 : i.isDuringValidTime)) {
          var p = null === (u = null === (r = h.limitedDiscountProductView) || void 0 === r ? void 0 : r.task) || void 0 === u ? void 0 : u.taskId;
          c.shoppingCartInfo.productInfo[0].limitedDiscountTaskId = p
        }
        return l > d ? {
          addShoppingCart: c
        } : {
          delShoppingCart: c
        }
      },
      upShoppingCart: function(o) {
        return t(this, void 0, void 0, (function() {
          var t, a;
          return e(this, (function(e) {
            switch (e.label) {
              case 0:
                if (this.data.upShoppingCartLoading) return [2];
                this.setData({
                  upShoppingCartLoading: !0,
                  "singleSkuCartInfo.locked": !0
                }), t = !1, e.label = 1;
              case 1:
                return e.trys.push([1, 3, , 4]), [4, n.default.upShoppingCart(o)];
              case 2:
                if (0 !== (a = e.sent()).errcode && 108001 !== a.errcode && 1e5 !== a.errcode) throw new Error(String(a.errcode));
                return 0 === a.errcode ? t = !0 : 108001 === a.errcode ? this._showToast("添加失败，库存不足") : 1e5 === a.errcode && this._showToast("暂无购买权限"), [3, 4];
              case 3:
                return e.sent(), this._showToast("操作失败"), [3, 4];
              case 4:
                return this.setData({
                  upShoppingCartLoading: !1,
                  "singleSkuCartInfo.locked": !1
                }), this.triggerEvent("update", {
                  notTriggerUpdate: t
                }), [2, t]
            }
          }))
        }))
      },
      _getSelectSaleParam: function(t) {
        return t.saleParam ? t.rawSaleParam.map((function(t) {
          return {
            key: t.categorys[0].name,
            val: t.categorys[t.categorys.length - 1].name
          }
        })) : null
      },
      _showToast: function(t, e, n) {
        void 0 === e && (e = "none"), void 0 === n && (n = 2e3), wx.showToast({
          title: t,
          icon: e,
          duration: n
        })
      }
    }
  });
exports.ShelfGoodItemComponent = s.component;
var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, i = arguments.length; r < i; r++)
        for (var s in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, i) {
    return new(r || (r = Promise))((function(s, a) {
      function o(e) {
        try {
          d(i.next(e))
        } catch (e) {
          a(e)
        }
      }

      function n(e) {
        try {
          d(i.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function d(e) {
        var t;
        e.done ? s(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(o, n)
      }
      d((i = i.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, i, s, a, o = {
      label: 0,
      sent: function() {
        if (1 & s[0]) throw s[1];
        return s[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: n(0),
      throw: n(1),
      return: n(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function n(a) {
      return function(n) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (r = 1, i && (s = 2 & a[0] ? i.return : a[0] ? i.throw || ((s = i.return) && s.call(i), 0) : i.next) && !(s = s.call(i, a[1])).done) return s;
            switch (i = 0, s && (a = [2 & a[0], s.value]), a[0]) {
              case 0:
              case 1:
                s = a;
                break;
              case 4:
                return o.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                o.label++, i = a[1], a = [0];
                continue;
              case 7:
                a = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(s = o.trys, (s = s.length > 0 && s[s.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  o = 0;
                  continue
                }
                if (3 === a[0] && (!s || a[1] > s[0] && a[1] < s[3])) {
                  o.label = a[1];
                  break
                }
                if (6 === a[0] && o.label < s[1]) {
                  o.label = s[1], s = a;
                  break
                }
                if (s && o.label < s[2]) {
                  o.label = s[2], o.ops.push(a);
                  break
                }
                s[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            a = t.call(e, o)
          } catch (e) {
            a = [6, e], i = 0
          } finally {
            r = s = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, n])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i, s = require("../../libs/cgi"),
  a = require("../../viewModels/shoppingCartVM"),
  o = require("./helper/product"),
  n = require("../../viewModels/order/Constants"),
  d = require("../../libs/format"),
  u = require("../../libs/reporter"),
  c = require("../../libs/actionReport/commonReport"),
  l = require("../../libs/authorize"),
  h = require("../../viewModels/order/genOrderVM"),
  p = require("../../viewModels/coupon/couponBaseVM"),
  f = require("../../viewModels/product/checkProductVM"),
  k = require("../../libs/logger/index"),
  g = require("../../enums/ShippingMethodEnum"),
  v = require("../../enums/GetExpressFeeErrorCodeEnum"),
  m = require("../../helpers/getEarliestStartTimetamp"),
  y = require("../../helpers/genChooseTimeDialogConfig"),
  I = require("../../libs/format"),
  T = require("../../libs/wxReport/index"),
  S = require("../../libs/wxReport/order/index"),
  P = require("../../libs/wxReport/constant"),
  x = require("../../viewModels/coupon/config"),
  D = require("../../libs/request/base/requestBaseInfo"),
  b = require("../../behaviors/commonBehavior"),
  _ = require("../../libs/request/halfPageRequest/index"),
  O = require("../../helpers/genPickupTimestamp"),
  w = require("../../libs/request/productMinorRequest/cgi"),
  C = require("../../libs/request/base/reportClickStream"),
  E = require("../../libs/payment/index"),
  M = new h.default,
  A = new p.default,
  N = new f.default,
  L = c.default.getLogidReporter(21047),
  R = c.default.getLogidReporter(21050),
  B = c.default.getLogidReporter(20873),
  Q = c.default.getLogidReporter(21376),
  K = c.default.getLogidReporter(20716),
  q = !1,
  F = 1e3;
Page({
  shoppingCartVm: new a.default,
  behaviors: [b.default],
  data: {
    genOrderLocked: !1,
    isLoading: !0,
    salePriceText: [],
    marketPriceText: [],
    product: void 0,
    headSwiper: [],
    selectedSku: null,
    offShelf: !1,
    skuKey: "",
    skuKeyText: "",
    btnBuy: {
      disabled: !0,
      show: !0
    },
    productSkus: null,
    initError: !1,
    deleted: !1,
    handlingBuy: !1,
    chargeDetail: {
      productPrice: "0",
      typeCoupon: "0",
      shopCoupon: "0",
      rawProductPrice: "0"
    },
    errTxt: "活动太火爆，请稍候再试",
    sku: {
      productSkus: {},
      defaultImg: "",
      cnt: 1,
      cntLimit: null,
      ctnUnvalidate: !1,
      selectedSku: null,
      autoSelectSku: !0,
      skuGroup: null,
      defaultSkuGroup: null,
      skuKeyNames: [],
      skuKeyNum: 0,
      allProductSkus: [],
      haveStockSkuValue: [],
      selectedSkuValue: [],
      invertedIndex: {},
      selectedSkuValueText: "",
      skuPreviewData: null,
      skus: null,
      defualtSku: null,
      disableType: {
        EMPTY_STOCK: 1,
        NO_SKU_TYPE: 2,
        AVAILABLE: 3,
        OFF_SHELF: 4
      },
      previewImage: [],
      skuKeyValuePriority: {},
      type: "btn",
      skuList: [],
      isSingleSku: !1,
      freightText: ""
    },
    shopInfo: {
      name: "",
      headImg: ""
    },
    addressInfo: {},
    hasChooseAddressInfo: !1,
    addressText: {},
    headerShopOpacity: 1,
    headerProductOpacity: 0,
    appId: 0,
    isPush: !1,
    businessId: 0,
    shopWindowId: 0,
    showStatusChangeTips: !1,
    checkProductInfo: {
      cntErr: !1,
      hideCntErr: !0,
      skuAvailable: !0,
      spuAvailable: !0,
      soldOut: !1
    },
    customerNotes: "",
    reportQuery: {
      productId: "",
      skuId: "",
      roomId: "",
      liveId: "",
      finderUin: "",
      orderId: "",
      refundId: "",
      actionScene: "half_minishop",
      result: 1
    },
    prerenderReportQuery: {
      eventTime: 0,
      isPreRender: 0
    },
    addressError: !1,
    coupons: [],
    userCouponId: 0,
    curUseCouponId: 0,
    showSelectedMethod: !1,
    showSelectedMethodAnimate: !1,
    availableDeliveryMethodList: [],
    selectedDeliveryMethod: 0,
    isAddressTooFar: !1,
    selectedDeliveryTime: 0,
    selectedPickupTime: 0,
    pickupDistance: void 0,
    pickupAddress: "",
    pickupAddressId: "",
    pickupAddressList: [],
    pickupContactTel: void 0,
    choosePickupAddressDialog: !1,
    pickupTimeStatus: !1,
    pickupTimeWord: "",
    chooseTimeDialogOptionConfig: void 0,
    merchantAddressInfo: null,
    chooseTimeDialogOpen: !1,
    chooseDateDialogOpen: !1,
    orderPriceNotQualified: !1,
    previewData: {
      title: "",
      imgUrl: "",
      priceText: "",
      init: !1
    },
    initGenOrderInfo: !1,
    limitBuyCnt: 0,
    showDistance: !0,
    inBlackList: !1,
    userTelPhone: void 0,
    reloadCnt: 0,
    loadProductData: !1
  },
  observers: {
    "buyProductInfo.productCnt": function(e) {
      console.log(">>>>>>>>>> buyProductInfo.productCnt", e)
    }
  },
  onLoad: function(e) {
    k.default.log("Page onLoad, query:", e), this.checkProductId(e.productId) && (console.log("get productid", e.productId), u.reporter.addReport({
      event_name: "passProductIdInPath",
      detail: {
        productId: e.productId,
        query: e
      }
    }), u.reporter.send(), C.default({
      extParam: JSON.stringify(e),
      interfaceName: "channelsBuy_load"
    }), this.initByPathQuery(e));
    var t = wx.getAccountInfoSync().miniProgram.appId,
      r = wx.getLaunchOptionsSync();
    k.default.log("wx.getLaunchOptionsSync res:", r);
    var i = r.prerender ? 1 : 0;
    this.setData({
      appId: t,
      "prerenderReportQuery.isPreRender": i
    })
  },
  initByPathQuery: function(e) {
    var t = this,
      r = e.productId,
      i = Boolean(e.openMode && "push" === e.openMode),
      s = e.businessId ? Number(e.businessId) : 0,
      a = {
        productId: r,
        skuId: null,
        productCnt: 1,
        salePrice: "0",
        text: ""
      };
    this.setData({
      productId: r,
      businessId: s,
      isPush: i,
      buyProductInfo: a,
      "reportQuery.productId": r,
      hasInitData: !0
    }, (function() {
      t.getShopCenter(), t.loadProduct(), t.getSupportedShippingMethods(), e.ticket && (k.default.log("pass ticket, value: " + e.ticket), t.setData({
        "reportQuery.ticket": e.ticket
      }), t.reportGuideTicket(e.ticket, r))
    }))
  },
  onShow: function() {
    var t = this;
    k.default.log("Page onShow");
    var r = Math.floor((new Date).getTime()),
      i = wx.getEnterOptionsSync();
    if (k.default.log("GetEnterOptionsSync res:", i), i && i.nativeExtraData) {
      k.default.log("get nativeExtraData success,data:", i.nativeExtraData);
      var s = i.nativeExtraData;
      this.initPage(s, r), this.getSupportedShippingMethods(), c.default.setIsPreRender(1 === s.isPreRender)
    } else {
      var a = require("/__wx__/plugin-private-api").getInnerEnterOptions;
      a ? a({
        success: function(e) {
          k.default.log("getInnerEnterOptions success,res:", e), e.nativeExtraData && (t.initPage(e.nativeExtraData, r), t.getSupportedShippingMethods())
        },
        fail: function(e) {
          k.default.log("getInnerEnterOptions fail,res:", e)
        }
      }) : k.default.log("getInnerEnterOptions is undefined")
    }
    c.default.addInnerOptionsCbs((function() {
      var i = c.default.sceneNoteQuery;
      t.setData({
        reportQuery: Object.assign(t.data.reportQuery, i),
        prerenderReportQuery: Object.assign(t.data.prerenderReportQuery, i)
      }), k.default.log("report data", c.default.isPreRender), c.default.isPreRender || (k.default.log("report data"), L(e({}, t.data.reportQuery)), Q(e(e({}, t.data.prerenderReportQuery), {
        eventTime: r
      })))
    }))
  },
  initPage: function(e, i) {
    return t(this, void 0, void 0, (function() {
      return r(this, (function(t) {
        return console.log("hasInitdata", this.data.hasInitData), this.getShopCenter(), this.initByPreviewData(e), [2]
      }))
    }))
  },
  initByPreviewData: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, i, s, a, o, n, d, c, l, h, p = this;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            t = e.extraData;
            try {
              C.default({
                extParam: t,
                interfaceName: "channelsBuy_show"
              })
            } catch (e) {}
            return "string" == typeof t && e.extraData.length > 5 && !e.isPreRender ? (i = e.openMode && "push" === e.openMode, s = JSON.parse(e.extraData), a = s.businessId ? 1 * s.businessId : 0, o = s.productId, n = s.requestId, D.default.setRequestIdInHalfPage(n), k.default.log("productId is " + o), d = {
              title: "",
              imgUrl: "",
              priceText: "",
              init: !1
            }, s.product_data ? (c = JSON.parse(s.product_data), l = this._processPreviewPriceText(c), d.title = c.title, d.imgUrl = c.img_url, d.priceText = l, d.init = !0) : k.default.log("extraData.product_data is undefined"), this.checkProductId(o) ? (h = {
              productId: o,
              isPush: i,
              businessId: a,
              buyProductInfo: {
                productId: o,
                skuId: null,
                productCnt: 1,
                salePrice: "0",
                text: ""
              },
              "reportQuery.productId": o,
              previewData: d
            }, this.setData(h, (function() {
              p.loadProduct()
            })), s.ticket ? (k.default.log("pass ticket, value: " + s.ticket), this.setData({
              "reportQuery.ticket": s.ticket
            }), [4, this.reportGuideTicket(s.ticket, o)]) : [3, 2]) : (this.setData({
              initError: !0
            }), [2])) : [3, 3];
          case 1:
            r.sent(), r.label = 2;
          case 2:
            return u.reporter.addReport({
              event_name: "reportAllGuideTicket",
              key: "channels",
              ext_key: o ? o + "" : "",
              detail: {
                data: {
                  ticket: s.ticket,
                  nativeExtraData: e
                }
              }
            }), u.reporter.send(), [3, 4];
          case 3:
            k.default.log("nativeExtraData.extraData is undefined"), r.label = 4;
          case 4:
            return [2]
        }
      }))
    }))
  },
  onReady: function() {},
  onTapOpenMap: function() {
    var e = this.data.merchantAddressInfo;
    e.lat && e.lng ? wx.openLocation({
      latitude: e.lat,
      longitude: e.lng,
      name: this.data.shopInfo.name,
      address: this.data.pickupAddress,
      scale: 18
    }) : wx.showToast({
      title: "获取店家位置失败",
      icon: "none",
      duration: 2e3
    })
  },
  checkProductId: function(e) {
    if (console.log("checkProductId " + e), "string" != typeof e) return !1;
    e.replace(/\s/g, "");
    return !(e.length < 2)
  },
  onTapChooseDate: function(e) {
    this.setData({
      chooseDateDialogOpen: !1
    }), this.setPickupTime(Number(e.detail.ts))
  },
  onTapChooseTime: function(e) {
    return t(this, void 0, void 0, (function() {
      var t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return this.setData({
              chooseTimeDialogOpen: !1
            }), this.data.selectedDeliveryMethod !== g.default.ShippingMethodSameCity ? [3, 5] : (this.setData({
              selectedDeliveryTime: Number(e.detail.ts)
            }), (t = this._getGenOrderBaseQuery()) && t.productInfos && t.productInfos[0] && t.productInfos[0].skuId ? [4, this.genOrder(t)] : [3, 2]);
          case 1:
            return r.sent(), [3, 4];
          case 2:
            return [4, this.updateExpressUIData()];
          case 3:
            r.sent(), r.label = 4;
          case 4:
            return [2];
          case 5:
            return this.data.selectedDeliveryMethod === g.default.ShippingMethodPickup && this.setPickupTime(Number(e.detail.ts)), this.setData({
              selectedPickupTime: Number(e.detail.ts)
            }), [2]
        }
      }))
    }))
  },
  onTapChooseDeliveryTime: function() {
    var e, t, r;
    if ((this.data.selectedDeliveryMethod !== g.default.ShippingMethodSameCity || this.data.selectedDeliveryTime > 0) && (this.data.selectedDeliveryMethod !== g.default.ShippingMethodPickup || this.data.selectedPickupTime > 0 && this.data.pickupTimeStatus)) {
      if (this.data.selectedDeliveryMethod === g.default.ShippingMethodPickup)
        if (0 === (null !== (r = null === (t = null === (e = null == i ? void 0 : i.pickupTemplate) || void 0 === e ? void 0 : e.pickupTime) || void 0 === t ? void 0 : t.timeAccuracy) && void 0 !== r ? r : 0)) return void this.setData({
          chooseDateDialogOpen: !0
        });
      this.setData({
        chooseTimeDialogOpen: !0
      })
    }
  },
  updateExpressUIData: function() {
    var s, a, o, n, d;
    return t(this, void 0, void 0, (function() {
      var t, u, c, l, h, p, f, I, T, S, P, x, D, b, _, O;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), this.data.couponCodeInfo && this.data.couponCodeInfo.isCouponCodeProduct ? [2] : (k.default.log("=======updateExpressUIData"), [4, this.updateDeliveryExpressDetail()]);
          case 1:
            if (r.sent(), t = this.data, u = t.selectedDeliveryMethod, c = t.addressInfo, l = t.pickupContactTel, h = void 0 === l ? "" : l, f = (p = i).deliveryExpressFee.find((function(e) {
                return e.shippingMethod === u
              })), u === g.default.ShippingMethodSameCity) {
              if (this.data.currentExpressErrorCode === v.default.AddressTooFar) return this.setData({
                isAddressTooFar: !0
              }), [2];
              I = [], (null === (s = p.sameCityTemplate) || void 0 === s ? void 0 : s.deliveryTime) && (T = null === (a = p.sameCityTemplate) || void 0 === a ? void 0 : a.deliveryTime, S = T.startBusinessHour, P = T.startBusinessMinute, x = T.endBusinessHour, D = T.endBusinessMinute, I = {
                startBusinessHour: S,
                startBusinessMinute: P,
                endBusinessHour: x,
                endBusinessMinute: D
              }, S > x && (I = {
                startBusinessHour: [0, S],
                startBusinessMinute: [0, P],
                endBusinessHour: [x, 23],
                endBusinessMinute: [D, 59]
              })), b = m.default(null === (o = p.sameCityTemplate) || void 0 === o ? void 0 : o.deliveryTime, f, I, new Date, !1), console.log("SameCity>>>", I, new Date(b)), _ = y.default(null === (n = p.sameCityTemplate) || void 0 === n ? void 0 : n.deliveryTime, f, null === (d = p.sameCityTemplate) || void 0 === d ? void 0 : d.specialTime), this.setData({
                isAddressTooFar: !1,
                selectedDeliveryTime: this.data.selectedDeliveryTime ? this.data.selectedDeliveryTime : b,
                chooseTimeDialogOptionConfig: _
              })
            }
            return u === g.default.ShippingMethodPickup && (console.log("pickup", i), O = i.pickupAddressList.map((function(t, r) {
              var s = (i.pickupAddressDistanceList || [])[r] || 0,
                a = "";
              return a = !s || s < 1e3 ? s + "米" : s && s < 1e4 ? (s / 1e3).toFixed(1) + "公里" : ">10公里", e(e({}, t), {
                distanceTxt: a,
                distance: s
              })
            })) || [], this.setData({
              pickupContactTel: u === g.default.ShippingMethodPickup && h ? h : null == c ? void 0 : c.telNumber,
              pickupAddressList: O
            }), this.updatePickupAddress(this.data.pickupAddressId)), [3, 3];
          case 2:
            return r.sent(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  updatePickupAddress: function(e) {
    var t = this.getPickupAddressById(e),
      r = t.pickupAddressId,
      i = t.data,
      s = null == i ? void 0 : i.addressInfo;
    this.setData({
      pickupDistance: null == i ? void 0 : i.distanceTxt,
      pickupAddress: "" + (null == s ? void 0 : s.provinceName) + (null == s ? void 0 : s.cityName) + (null == s ? void 0 : s.countyName) + (null == s ? void 0 : s.detailInfo) + ((null == s ? void 0 : s.houseNumber) || ""),
      pickupAddressId: r || "",
      pickupAddressName: (null == i ? void 0 : i.name) || "",
      selectedPickupTime: 0
    }), this.updatePickupTime()
  },
  getPickupAddressById: function(e) {
    var t = this.data.pickupAddressList || [];
    if (t.length <= 0) return {};
    var r = t.filter((function(t) {
      return t.addressId === e
    }))[0];
    return r || (r = t[0], e = r.addressId), {
      pickupAddressId: e,
      data: r
    }
  },
  onTapChoosePickupDialog: function() {
    this.setData({
      choosePickupAddressDialog: !0
    })
  },
  onPickupAddressChange: function(e) {
    this.updatePickupAddress(e.detail.id), this.setData({
      choosePickupAddressDialog: !1
    })
  },
  updatePickupTime: function() {
    var e = function(e) {
        return "number" == typeof e
      },
      t = null == i ? void 0 : i.pickupTemplate,
      r = null == t ? void 0 : t.pickupTime;
    if (console.log("pickup time:", t), r) {
      var s = (null == r ? void 0 : r.bookType) || 0;
      if (0 === s) {
        var a = r.bookTime,
          o = r.promiseDeliveryMinutes,
          n = r.timeAccuracy,
          d = void 0 === n ? 0 : n;
        if (!e(a) || !e(o) || !e(d)) return;
        var u = Date.now(),
          c = u + 60 * o * 1e3,
          l = O.getEndDayTime(u) + 60 * a * 1e3,
          h = this.getPickupAddressById(this.data.pickupAddressId).data,
          p = O.transPickupBusiData(null == h ? void 0 : h.businessHour),
          f = p.startBusiTime,
          k = p.endBusiTime;
        if (!e(f) || !e(k)) return;
        var g = O.genPickupTimestamp(c, l, f || 0, k || 24, 12e5),
          v = this.data.selectedPickupTime || 0;
        g.length > 0 && g[0].optionItemList.length > 0 ? (!v || v < g[0].optionItemList[0].timestamp) && (v = g[0].optionItemList[0].timestamp) : v = 0, this.setPickupTime(v), console.log("pickup time:", c, l, f, k, h, g, O.getTimeDayStr(v));
        var m = {
          dialogTitle: "选择预计到店时间",
          options: g
        };
        this.setData({
          chooseTimeDialogOptionConfig: m
        })
      } else if (1 === s) {
        var y = r.pickupMerchantSetTimeList;
        if (!y || 0 === y.length) return;
        var I = O.getPickupMerchantSetTimestamp(y),
          T = (v = I.selectedPickupTime, I.pickupTimeWord);
        this.setData({
          selectedPickupTime: v,
          pickupTimeStatus: !1,
          pickupTimeWord: T
        })
      } else this.setData({
        pickupTimeWord: "提货时间请询问商家客服",
        selectedPickupTime: 0,
        pickupTimeStatus: !1
      })
    }
  },
  setPickupTime: function(e) {
    var t, r, s;
    if (e) {
      var a = null !== (s = null === (r = null === (t = null == i ? void 0 : i.pickupTemplate) || void 0 === t ? void 0 : t.pickupTime) || void 0 === r ? void 0 : r.timeAccuracy) && void 0 !== s ? s : 0,
        o = O.getTimeDayStr(e);
      a && (o += " " + O.getTimeTickStr(e)), this.setData({
        selectedPickupTime: e,
        pickupTimeWord: o,
        pickupTimeStatus: !0
      })
    } else this.setData({
      selectedPickupTime: 0,
      pickupTimeWord: "商家已打烊",
      pickupTimeStatus: !1
    })
  },
  updateDeliveryExpressDetail: function() {
    var e, a;
    return t(this, void 0, void 0, (function() {
      var t, o, n, d, u, c;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            if (t = {
                addressInfo: this.data.addressInfo,
                expressProductInfo: this.data.currentExpressProductInfos,
                scene: 1
              }, this.data.selectedDeliveryMethod !== g.default.ShippingMethodPickup && this.data.hasChooseAddressInfo) return [3, 4];
            delete t.addressInfo, r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), [4, new Promise((function(e, t) {
              wx.getLocation({
                type: "gcj02",
                success: function(t) {
                  e(t)
                },
                fail: function(e) {
                  t(e)
                }
              })
            }))];
          case 2:
            return o = r.sent(), t.lat = o.latitude, t.lng = o.longitude, [3, 4];
          case 3:
            return n = r.sent(), console.log("getLocationErr>>>", n), this.setData({
              showDistance: !1
            }), [3, 4];
          case 4:
            return r.trys.push([4, 6, , 7]), [4, s.default.getExpressFeeDetail(t)];
          case 5:
            return d = r.sent(), [3, 7];
          case 6:
            return u = r.sent(), d = u, [3, 7];
          case 7:
            return d.baseResp.errcode && d.baseResp.errcode !== v.default.AddressTooFar && d.baseResp.errcode !== v.default.OrderPriceNotQualified ? (this._showToast("获取运费信息失败，请稍后重试"), [2]) : ((c = (i = d).deliveryExpressFee.find((function(e) {
              return e.shippingMethod === g.default.ShippingMethodPickup
            }))) && (c.deliveryMinutes = (null === (a = null === (e = null == i ? void 0 : i.pickupTemplate) || void 0 === e ? void 0 : e.pickupTime) || void 0 === a ? void 0 : a.promiseDeliveryMinutes) || 20), [2])
        }
      }))
    }))
  },
  onTapSwitchDeliveryMethod: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, i, s;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return t = e.currentTarget.dataset.item, this.setData(((s = {
              selectedDeliveryMethod: t
            })["priceText.freightText"] = "", s)), this.hideSelectedMethodTap(), (i = this._getGenOrderBaseQuery()) && i.productInfos && i.productInfos[0] && i.productInfos[0].skuId ? [4, this.genOrder(i)] : [3, 2];
          case 1:
            return r.sent(), [3, 4];
          case 2:
            return [4, this.updateExpressUIData()];
          case 3:
            r.sent(), r.label = 4;
          case 4:
            return [2]
        }
      }))
    }))
  },
  getSupportedShippingMethods: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, s.default.getSupportedShippingMethods()];
          case 1:
            return e = r.sent(), t = [], e.supportedShippingMethods.express && t.push(g.default.ShippingMethodExpress), e.supportedShippingMethods.sameCity && t.push(g.default.ShippingMethodSameCity), e.supportedShippingMethods.pickup && t.push(g.default.ShippingMethodPickup), 0 === t.length ? (this._showToast("获取运费信息失败，请稍后重试"), [2]) : (console.log("availableDeliveryMethodList:", t), this.setData({
              selectedDeliveryMethod: t[0],
              availableDeliveryMethodList: t
            }), 1 === t.length && t[0] === g.default.ShippingMethodExpress || this.updateExpressUIData(), [2])
        }
      }))
    }))
  },
  updatePhoneForPickup: function(e) {
    var t = this.data,
      r = t.selectedDeliveryMethod,
      i = t.pickupContactTel,
      s = void 0 === i ? "" : i;
    r === g.default.ShippingMethodPickup && (e.deliveryInfo.addressInfo.telNumber = s)
  },
  _processPreviewPriceText: function(e) {
    if (e.min_price && e.max_price) {
      var t = d.formatNormalizedPrice(d.normalizedPrice(e.min_price)),
        r = d.formatNormalizedPrice(d.normalizedPrice(e.max_price));
      return t !== r ? "￥" + t + "-" + r : "￥" + t
    }
    return ""
  },
  reportGuideTicket: function(e, i) {
    return t(this, void 0, void 0, (function() {
      var t, a;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, s.default.reportGuideTicketClick({
              ticket: e
            })];
          case 1:
            return t = r.sent(), this.setData({
              "reportQuery.source": t.type
            }), c.default.setSessionParams({
              source: t.type
            }), k.default.log("reportTicket success, resp:", t), u.reporter.addReport({
              event_name: "reportGuideTicket",
              key: "channels",
              ext_key: i ? i + "" : "",
              detail: {
                data: {
                  ticket: e,
                  resp: t
                }
              }
            }), u.reporter.send(), [3, 3];
          case 2:
            return a = r.sent(), k.default.log("reportGuideTicket error: " + a), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onContentScroll: function(e) {
    var t = e.detail.scrollTop;
    if (t < 16 && this.setData({
        headerShopOpacity: 1,
        headerProductOpacity: 0
      }), t >= 16 && t <= 32) {
      var r = -1 * ((t - 16) / 16 - 1);
      this.setData({
        headerShopOpacity: r,
        headerProductOpacity: 0
      })
    }
    if (t > 32 && t <= 48) {
      var i = (t - 32) / 16;
      this.setData({
        headerShopOpacity: 0,
        headerProductOpacity: i
      })
    }
    t > 48 && this.setData({
      headerShopOpacity: 0,
      headerProductOpacity: 1
    })
  },
  getShopCenter: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, w.GetShopCenter()];
          case 1:
            return 0 !== (e = r.sent()).errcode ? (u.reporter.addReport({
              event_name: "getShopCenterError_channel",
              key: "errcode",
              detail: {
                resp: e
              }
            }), u.reporter.send()) : this.setData({
              "shopInfo.headImg": e.headImg,
              "shopInfo.name": e.name
            }), [3, 3];
          case 2:
            return t = r.sent(), u.reporter.addReport({
              event_name: "getShopCenterError_channel",
              key: "catchError",
              detail: {
                error: t
              }
            }), u.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapShopName: function() {
    console.log(">>>>>>> enter onTapShopName");
    R(e({}, Object.assign(this.data.reportQuery, {
      widgetId: "minishop"
    }))), this._backToFullScreen("/pages/index/index")
  },
  onTapBtnDeatail: function() {
    var t = "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + this.data.productId + "&requestId=" + D.default.requestId;
    k.default.log("reportQuery !!!!! ", this.data.reportQuery), this.data.reportQuery.ticket && (t = t + "&unionTicket=" + this.data.reportQuery.ticket), R(e({}, Object.assign(this.data.reportQuery, {
      widgetId: "detail"
    }))), this._backToFullScreen(t)
  },
  close: function() {
    this._navigateBackNative(), R(e({}, Object.assign(this.data.reportQuery, {
      widgetId: "back"
    })))
  },
  getAddressInfoOfUserCenter: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, w.GetAddressInfoOfUserCenter()];
          case 1:
            return e = r.sent(), console.log("getAddressInfoOfUserCenter res:", e), 0 === e.errcode && e.hasAddress && e.addressInfo && this._setAddressInfo(e.addressInfo), [3, 3];
          case 2:
            return t = r.sent(), console.log("getAddressInfoOfUserCenter error:", t), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  loadProduct: function(e) {
    return void 0 === e && (e = !0), t(this, void 0, void 0, (function() {
      var t, i, s, a, n, d, c, l, h, p, f, k, g;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.setData({
              isLoading: e
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), t = this.data.productId, this.checkProductId(t) ? (i = {
              productKey: {
                productId: t
              },
              businessId: this.data.businessId
            }, [4, _.default(i)]) : (this._showToast("商品数据异常，请退出重试"), u.reporter.addReport({
              event_name: "productId0Channel",
              key: "errcode",
              page: "channel"
            }), u.reporter.send(), [2]);
          case 2:
            if (0 !== (s = r.sent()).errcode && 108e3 !== s.errcode && 104e3 !== s.errcode) throw u.reporter.addReport({
              event_name: "loadProductErrorChannel",
              key: "errcode",
              page: "channel",
              detail: {
                productId: this.data.productId,
                errcode: s.errcode
              }
            }), u.reporter.send(), new Error(s.errmsg);
            if (s.product) {
              if (this._resetSku(), this._resetBuyProductInfo(), a = o.default(s), n = a.skuKey, d = a.offShelf, c = a.stockNum, this.setData({
                  isLoading: !1,
                  product: a,
                  salePriceText: a.salePriceText,
                  marketPriceText: a.marketPriceText,
                  hasSaleParam: a.hasSaleParam,
                  "sku.productSkus": a.hasSaleParam ? s.product.productSkus : null,
                  "sku.defaultImg": s.product.info.headImg.length && s.product.info.headImg[0],
                  skuKey: n,
                  skuKeyText: n,
                  offShelf: d || 108e3 === s.errcode,
                  "checkProductInfo.soldOut": d || 108e3 === s.errcode,
                  initError: !1,
                  selectedSku: null,
                  btnBuy: {
                    disabled: !0,
                    show: !0
                  },
                  couponCodeInfo: a.couponCodeInfo,
                  loadProductData: !0,
                  title: null == a ? void 0 : a.info.title
                }), this.data.hasSaleParam || (l = this.data.product, h = Object.assign(this.data.buyProductInfo, {
                  skuId: l.productSkus[0].skuKey.skuId,
                  salePrice: l.productSkus[0].productSkuInfo.salePrice
                }), console.log("!!! sku", l.productSkus[0]), this.setData({
                  "btnBuy.disabled": !1,
                  "sku.cntLimit": c,
                  "sku.skuPreviewData": {
                    thumbImg: this.data.sku.defaultImg,
                    salePriceText: l.salePriceText
                  },
                  buyProductInfo: h,
                  "reportQuery.skuId": l.productSkus[0].skuKey.skuId
                }), String(this.data.buyProductInfo.productId) !== String(l.productSkus[0].skuKey.productKey.productId) && this._report108002({
                  currentProductId: this.data.buyProductInfo.productId,
                  returnProductId: l.productSkus[0].skuKey.productKey.productId
                }), this.genOrder()), this.data.sku.productSkus) {
                for (p = this.data.sku.productSkus, f = 0; f < p.length; f++) {
                  for (k = 0; k < p[f].productSkuInfo.saleParam.length; k++)
                    if (!(g = p[f].productSkuInfo.saleParam[k]).categorys[g.categorys.length - 1].name) {
                      this.setData({
                        "sku.type": "list"
                      });
                      break
                    } if ("list" === this.data.sku.type) break
                }
                console.log("test sku.type", this.data.sku.type), "btn" === this.data.sku.type ? this._initBtnSku() : this._initListSku()
              }
            } else this.setData({
              deleted: !0,
              initError: !0,
              isLoading: !1
            });
            return [3, 4];
          case 3:
            return r.sent(), this.setData({
              isLoading: !1,
              initError: !0
            }), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  _getGenOrderBaseQuery: function() {
    var e = {
      productInfos: [this.data.buyProductInfo],
      isUseCoupon: !0,
      couponMode: 2,
      checkPayMchid: !0,
      autoReceive: !0,
      promoteTypeList: [1, 5]
    };
    return this.data.hasChooseAddressInfo && (e.addressInfo = this.data.addressInfo), this.data.userCouponId && (e.userCouponId = this.data.userCouponId), e.extExpressInfo = {
      shippingMethod: this.data.selectedDeliveryMethod
    }, this.data.selectedDeliveryTime && (e.extExpressInfo.offlineDeliveryTime = Math.floor((this.data.selectedDeliveryTime > 0 ? this.data.selectedDeliveryTime : Date.now()) / 1e3)), this.data.selectedPickupTime && (e.extExpressInfo.offlinePickupTime = Math.floor((this.data.selectedPickupTime > 0 ? this.data.selectedPickupTime : Date.now()) / 1e3)), 1177 === c.default.scene && (e.promoteTypeList = [1, 5]), e
  },
  genOrder: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, i, a;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            if (console.log("enter genOrder"), this.data.genOrderLocked) return [2];
            this.setData({
              genOrderLocked: !0
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 7, , 8]), t = this._copy(e || this._getGenOrderBaseQuery()), this._addTicketToQuery(t), k.default.log("genOrder request params:", t), [4, s.default.genOrder(t)];
          case 2:
            return i = r.sent(), this.setData({
              genOrderLocked: !1
            }), 0 === i.errcode ? [3, 4] : (this._processCgiErrCode(t, i, "GenOrder"), [4, this.updateExpressUIData()]);
          case 3:
            return r.sent(), [3, 6];
          case 4:
            return this.setData({
              currentExpressErrorCode: i.errcode,
              orderPriceNotQualified: 400003 === i.errcode
            }), this._processOrderInfo(i), this._checkProduct(i), [4, this.updateExpressUIData()];
          case 5:
            r.sent(), r.label = 6;
          case 6:
            return [3, 8];
          case 7:
            return a = r.sent(), console.log(a), wx.hideLoading(), this._showToast("活动太火爆，请稍候再试。"), this.setData({
              genOrderLocked: !1
            }), u.reporter.addReport({
              event_name: "genOrderError",
              key: "catchError",
              detail: {
                data: this.data.productInfos,
                error: a
              }
            }), u.reporter.send(), [3, 8];
          case 8:
            return [2]
        }
      }))
    }))
  },
  _addTicketToQuery: function(e) {
    this.data.reportQuery.ticket && (e.receiveExtinfo = {
      value: this.data.reportQuery.ticket,
      type: x.CouponReceiveExtType.COUPON_RECEIVE_EXT_GUIDE_TICKET
    })
  },
  _processCgiErrCode: function(e, t, r) {
    k.default.log(r + " error,errcode: " + t.errcode);
    var i = {
        query: e,
        resp: t
      },
      s = "GenOrder" === r ? "活动太火爆，请稍候再试。" : "下单失败，请检查网络或请稍候再试";
    if (400003 === t.errcode ? this.setData({
        orderPriceNotQualified: !0
      }) : this.setData({
        orderPriceNotQualified: !1
      }), n.SPECIAL_ERRCODE.indexOf(t.errcode) > -1 || 400003 === t.errcode) return this._processOrderInfo(t), this._checkProduct(t), void this._reportCgiRtnErr("PayOrderCgiRtnErr", r, t.errcode, i);
    var a = n.ERRMSG[t.errcode] || s;
    104e3 === t.errcode && (F = 3e3, "GenOrder" === r && this.setData({
      initLimitRequest: !0
    })), this.data.initGenOrderInfo ? 400003 !== t.errcode && this._showToast(a) : this.setData({
      initError: !0,
      initErrMsg: a
    }), this._reportCgiRtnErr("PayOrderCgiRtnErr", r, t.errcode, i)
  },
  _reportCgiRtnErr: function(e, t, r, i) {
    u.reporter.addReport({
      event_name: e,
      key: t,
      ext_key: "errcode",
      err_code: r,
      detail: i || {}
    }), u.reporter.send()
  },
  _report108002: function(e) {
    var t = JSON.stringify(this.data.product);
    u.reporter.addReport({
      event_name: "GenOrder108002",
      key: String(this.data.productId),
      ext_key: "errcode",
      err_code: 108002,
      detail: {
        data: e,
        product: t,
        ts: Date.now()
      }
    }), u.reporter.send()
  },
  _processOrderInfo: function(e) {
    var t = JSON.parse(JSON.stringify(e));
    M.getGenOrderView(t.order, t.rightOrder);
    var r = t.errcode;
    108013 === r ? this._showToast("订单总额变化了，请确认后下单") : 108012 === r ? this._showToast("运费变化了，请确认后下单") : 108011 === r ? this._showToast("部分商品价格变化，请确认后下单") : 108014 === r ? this._showToast("所选优惠券已失效") : 400004 === r || 400002 === r || 202e3 === t.errcode && this.setData({
      inBlackList: !0
    });
    var i = t.similarOrderId || 0,
      s = {};
    t.similarOrderId && t.similarOrderInfo && !this.data.cancelCheckSimilarOrder && (s = M.getSimilarOrderInfo(t.similarOrderInfo), i = t.similarOrderId);
    var a = {
        initGenOrderInfo: !0,
        priceText: M.view.priceText,
        productList: M.view.productList,
        addressText: M.view.addressText,
        deliveryText: M.view.deliveryText,
        orderInfo: t.order.orderInfo,
        totalCnt: M.view.totalCnt,
        allSoldOut: M.view.allProductDisabled,
        showStatusChangeTips: M.view.orderStatuschange,
        rightOrder: t.rightOrder,
        submitOrderLoading: !1,
        freightText: this._getCureFreightText(d.formatNormalizedPrice(M.view.priceText.freightText)),
        addressError: 400004 === r || 400002 === r,
        showCouponChangeTips: 108014 === r,
        similarOrderInfo: s,
        similarOrderId: i,
        limitBuyCnt: M.view.limitBuyNum,
        exceedBuyLimit: M.view.exceedBuyLimit,
        storeInfo: M.view.storeInfo
      },
      o = null;
    if (t.couponInfo) {
      var n = this._processCouponInfo(t);
      o = Object.assign(a, n)
    } else {
      a.coupons = [];
      a.useCouponInfo = {
        hasCoupon: !1
      }, a.curUseCouponId = 0, a.userCouponId = 0, o = a
    }
    switch (this.data.selectedDeliveryMethod) {
      case g.default.ShippingMethodExpress:
        o.deliveryText = {
          deliveryMethod: "邮费"
        }, 0 === Number(a.priceText.freightText) ? o.deliveryText.deliveryFreeText = "包邮" : o.deliveryText.deliveryFeeText = a.priceText.freightText;
        break;
      case g.default.ShippingMethodPickup:
        o.deliveryText = {
          deliveryMethod: ""
        };
        break;
      case g.default.ShippingMethodSameCity:
        o.deliveryText = {
          deliveryMethod: "配送费"
        }, 0 === Number(a.priceText.freightText) ? o.deliveryText.deliveryFreeText = "免配送费" : o.deliveryText.deliveryFeeText = a.priceText.freightText
    }
    this.setData(o), t.order.orderInfo.deliveryInfo && t.order.orderInfo.deliveryInfo.addressInfo && 109115 !== t.errcode && this._setAddressInfo(t.order.orderInfo.deliveryInfo.addressInfo)
  },
  _showSimilarOrderInfo: function(e, t) {
    var r = this;
    wx.showModal({
      title: "你已有一笔包含相同商品的待付款订单，金额" + t + "元",
      confirmText: "前往查看",
      cancelText: "取消",
      success: function(t) {
        t.confirm ? r._redirectToOrderDetailPage(e) : t.cancel && (r.setData({
          cancelCheckSimilarOrder: !0
        }), r._realSubmitOrder(), console.log("用户点击取消"))
      }
    })
  },
  _redirectToOrderDetailPage: function(e) {
    var t = "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + e + "&fromPayOrder=true";
    this._backToFullScreen(t)
  },
  _processCouponInfo: function(t) {
    console.log("enter _processCouponInfo");
    var r = {},
      i = t.couponInfo,
      s = t.couponInfo.useCoupon;
    if (i.autoReceive && (this._showToast("已为你领取一张优惠券"), this._reportReciveCoupon(s)), s && s.checkCoupon.cCanUse) {
      var a = A.getUseCouponInfo(t.couponInfo.useCoupon),
        o = a[0],
        n = a[1];
      if (o) k.default.log("GetUseCouponInfo error:", o);
      else {
        var d = e({
          hasCoupon: !0
        }, n);
        r.useCouponInfo = d, r.curUseCouponId = null == n ? void 0 : n.userCouponId
      }
    } else {
      d = {
        hasCoupon: !1
      };
      r.useCouponInfo = d, r.curUseCouponId = 0
    }
    if (t.couponInfo && t.couponInfo.canUseCoupons && t.couponInfo.canUseCoupons.length) {
      var u = A.getCanUseCoupons(t.couponInfo.canUseCoupons),
        c = (o = u[0], u[1]);
      if (o) k.default.log("GetCanUseCoupons error:", o);
      else(n = JSON.parse(JSON.stringify(c))).forEach((function(e) {
        e.selected = !1, r.curUseCouponId === e.userCouponId && (e.selected = !0)
      })), r.coupons = n
    } else r.coupons = [];
    return r
  },
  _reportReciveCoupon: function(e) {
    try {
      var t = e.couponKey.couponId,
        r = e.couponInfo.userExpiredInfo.userCouponId;
      K({
        couponId: t,
        userCouponId: r,
        result: 1,
        actionScene: 4
      })
    } catch (e) {
      console.log(e)
    }
  },
  showAllCoupon: function() {
    this.setData({
      couponDialogOpen: !0
    })
  },
  doNotUseCoupon: function() {
    var e = this._getGenOrderBaseQuery();
    e.isUseCoupon = !1, this.genOrder(e)
  },
  selectCoupon: function(e) {
    console.log(">>>>>>>>>>>selectCoupon", e);
    var t = e.detail.couponId,
      r = this._getGenOrderBaseQuery();
    t > 0 ? r.userCouponId = t : r.isUseCoupon = !1, this.genOrder(r), this.setData({
      couponDialogOpen: !1,
      userCouponId: t
    })
  },
  _checkProduct: function(e) {
    var t;
    console.log("_checkProduct", e), this.setData({
      "checkProductInfo.hideCntErr": !0,
      "checkProductInfo.skuAvailable": !0
    });
    try {
      var r = null === (t = e.order.orderInfo.orderProductInfo[0]) || void 0 === t ? void 0 : t.checkProduct;
      if (N.isSoldOut(r)) return this.setData({
        "checkProductInfo.soldOut": !0
      }), void console.log("商品售罄");
      if (!N.isSpuAvailable(r)) return this.setData({
        "checkProductInfo.spuAvailable": !1
      }), void console.log("商品下架");
      if (!N.isSkuAvailable(r)) return this.setData({
        "checkProductInfo.skuAvailable": !1
      }), void console.log("sku失效");
      if (!r.isEnough) {
        var i = r.stockNum;
        return this.setData({
          "checkProductInfo.cntErr": !0,
          "checkProductInfo.hideCntErr": !1,
          "sku.cnt": i,
          "sku.cntLimit": i,
          "buyProductInfo.productCnt": i
        }), void console.log("sku库存不足")
      }
    } catch (e) {
      console.log("checkProduct err", e)
    }
  },
  onTapResetUserTelPhone: function() {
    this.setData({
      userTelPhone: ""
    })
  },
  onTapBtnBuy: function() {
    var t, r;
    if (this.data.loadProductData) {
      if (this.data.isLoading || this.data.genOrderLocked) this._showToast("数据加载中，请稍候再试。");
      else if (this.data.inBlackList) this._showToast("你已被商家限制购买本店商品");
      else if (this.data.initLimitRequest || this.data.previewData.init && this.data.initError) this._showToast("活动太火爆，请稍候再试。");
      else if (!q) {
        q = !0, setTimeout((function() {
          q = !1
        }), F);
        var s = e(e({}, this.data.reportQuery), {
            result: 0,
            widgetId: "buy_order",
            productId: [{
              spu: this.data.reportQuery.productId,
              sku: this.data.reportQuery.skuId
            }],
            skuId: ""
          }),
          a = this.data,
          o = a.userTelPhone,
          n = void 0 === o ? "" : o,
          d = a.pickupContactTel,
          u = void 0 === d ? "" : d,
          c = /\D/g;
        if (!this.data.checkProductInfo.spuAvailable || this.data.checkProductInfo.soldOut) return B(s), void this._showToast(this.data.checkProductInfo.spuAvailable ? "商品已售罄" : "商品已下架");
        if (this.data.btnBuy.disabled) {
          if (B(s), "list" === this.data.sku.type) return void this._showToast("请选择规格");
          var l = "请选择",
            h = this.data.skuKey.split(" ");
          if (this.data.selectedSkuValue && this.data.selectedSkuValue.length) {
            var p = this.data.selectedSkuValue.filter((function(e) {
              return e.value
            })).map((function(e) {
              return e.key
            }));
            l += h.filter((function(e) {
              return p.indexOf(e) < 0
            })).join(",")
          } else l += h.join(",");
          this._showToast(l)
        } else if (this.data.exceedBuyLimit) this._showToast("商品超出限购范围");
        else if (this.data.buyProductInfo.productCnt > this.data.limitBuyCnt) this._showToast("该商品限购" + this.data.limitBuyCnt + "件");
        else {
          if (this.data.couponCodeInfo.isCouponCodeProduct) {
            if (this.data.userTelPhone = n.replace(c, ""), !/^[0-9]{11}$/.test(this.data.userTelPhone)) return void this._showToast("请填写有效的预留电话")
          } else {
            if (!this.data.hasChooseAddressInfo && this.data.selectedDeliveryMethod !== g.default.ShippingMethodPickup) return B(s), void this._showToast("请先选择收货地址");
            if (this.data.addressError) return B(s), void this._showToast("地址超出配送范围");
            switch (this.data.selectedDeliveryMethod) {
              case g.default.ShippingMethodSameCity:
                if (this.data.currentExpressErrorCode === v.default.AddressTooFar) return void this._showToast("该地址超出配送范围");
                if (this.data.orderPriceNotQualified) {
                  var f = i.sameCityTemplate.sameCityValuation;
                  try {
                    k.default.log("======", JSON.parse(JSON.stringify(f)));
                    var m = 1 === f.type ? f.conditionFreeValuation.minFreePrice : f.tieredBillingValuation.minSendPrice;
                    k.default.log("======3", this.data.priceText.orderPriceText);
                    var y = parseFloat(I.formatPrice(m)) - parseFloat(this.data.priceText.orderPriceText);
                    k.default.log("======11111", y), "function" == typeof y.toFixed && String(y).indexOf(".") > -1 && String(y).indexOf(".") < String(y).length - 3 && (y = Number(y.toFixed(2))), this._showToast("本单还差" + y + "元起送")
                  } catch (e) {
                    this._showToast("当前订单未达到起送金额")
                  }
                  return
                }
                if (this.data.isAddressTooFar) return void this._showToast("该地址超出配送范围");
                if (!(this.data.selectedDeliveryTime > 0)) return void this._showToast("当前时间无法配送");
                break;
              case g.default.ShippingMethodPickup:
                if (this.data.pickupContactTel = u.replace(c, ""), !/^[0-9]{11}$/.test(this.data.pickupContactTel)) return void this._showToast("请填写有效的预留电话");
                if (!(this.data.selectedPickupTime > 0) && 2 !== (null === (r = null === (t = null == i ? void 0 : i.pickupTemplate) || void 0 === t ? void 0 : t.pickupTime) || void 0 === r ? void 0 : r.bookType)) return void this._showToast("当前时间无法自提")
            }
          }
          this.data.submitOrderLoading && B(s), this.data.similarOrderInfo && this.data.similarOrderId && !this.data.cancelCheckSimilarOrder ? this._showSimilarOrderInfo(this.data.similarOrderId, this.data.similarOrderInfo.orderPrice) : this._realSubmitOrder(), console.log(this.data.buyProductInfo)
        }
      }
    } else this._showToast("商品数据加载中，请稍候再试。")
  },
  checkCanSubmit: function() {},
  _realSubmitOrder: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, s.default.getUniqueID()];
          case 1:
            return 0 === (e = r.sent()).errcode && e.stringSeqNo ? (t = e.stringSeqNo, this.submitOrder(t)) : this.submitOrder(), [2]
        }
      }))
    }))
  },
  _getSubmitOrderQuery: function(e) {
    var t, r, s, a, o = this.data.rightOrder.orderInfo;
    o.deliveryInfo.addressInfo = this.data.addressInfo, this.updatePhoneForPickup(o), o.orderCouponcodeInfo && (o.orderCouponcodeInfo.phoneNumber = "" + this.data.userTelPhone), o.customerNotes = this.data.customerNotes;
    var n = {
      order: {
        orderInfo: o
      },
      fromShoppingCart: this.data.fromShoppingCart
    };
    if (e && (n.stringUniqueId = e), this.data.curUseCouponId > 0 && (n.userCouponId = this.data.curUseCouponId), n.extExpressInfo = {
        shippingMethod: this.data.selectedDeliveryMethod
      }, this.data.selectedDeliveryTime && (n.extExpressInfo.offlineDeliveryTime = Math.floor(this.data.selectedDeliveryTime / 1e3)), this.data.selectedPickupTime && (n.extExpressInfo.offlinePickupTime = Math.floor(this.data.selectedPickupTime / 1e3)), this.data.pickupAddressId) {
      n.extExpressInfo.pickupAddressId = this.data.pickupAddressId;
      var d = (null === (r = null === (t = null == i ? void 0 : i.pickupTemplate) || void 0 === t ? void 0 : t.pickupTime) || void 0 === r ? void 0 : r.timeAccuracy) || 0,
        u = (null === (a = null === (s = null == i ? void 0 : i.pickupTemplate) || void 0 === s ? void 0 : s.pickupTime) || void 0 === a ? void 0 : a.bookType) || 0;
      n.extExpressInfo.pickupBookType = 0 === u ? d : 1 === u ? 1 : 2
    }
    return 1177 === c.default.scene && (n.srcInfo = {
      src: 3
    }), n
  },
  submitOrder: function(i) {
    return t(this, void 0, void 0, (function() {
      var t, a, o, d, l, h;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            if (this.data.submitOrderLoading || this.data.allSoldOut || !this.data.initGenOrderInfo || this.data.hasPay || this.data.isFreeOrder || !this.data.initGenOrderInfo) return [2];
            r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), this.setData({
              submitOrderLoading: !0
            }), wx.showLoading({
              title: "提交中"
            }), t = this._getSubmitOrderQuery(i), [4, s.default.submitOrder(t)];
          case 2:
            if (a = r.sent(), o = {
                query: t,
                resp: a
              }, 0 !== a.errcode) {
              if (wx.hideLoading(), d = a.errmsg ? a.errmsg : "下单失败，请检查网络或稍候重试", n.SPECIAL_ERRCODE.indexOf(a.errcode) > -1) return this._processOrderInfo(a), this._reportCgiRtnErr("PayOrderCgiRtnErr", "SubmitOrder", a.errcode, o), this._checkProduct(a), [2];
              108003 === a.errcode ? d = "下单失败,请稍候重试。" : 1e5 === a.errcode ? d = "暂无购买权限。" : 500105 === a.errcode ? d = "服务器出小差，请返回上一页再重新进入。" : 104e3 === a.errcode ? (F = 3e3, d = "活动太火爆，请稍候重试。") : 108025 === a.errcode ? d = "下单缺失地址，请稍候重试。" : 108038 === a.errcode ? d = "商品超出限购范围" : 108001 === a.errcode && (d = "库存不足"), this._showToast(d), this.setData({
                submitOrderLoading: !1
              }), this._reportCgiRtnErr("PayOrderCgiRtnErr", "SubmitOrder", a.errcode, o), B(e(e({}, this.data.reportQuery), {
                result: 0,
                widgetId: "buy_order",
                productId: [{
                  spu: this.data.reportQuery.productId,
                  sku: this.data.reportQuery.skuId
                }],
                skuId: ""
              }))
            } else console.log("orderKey", this.data.orderKey), l = {
              type: 2,
              infos: [c.default.getOrderPayDetailExtraInfo() + "|3"],
              orderIds: [a.orderId]
            }, w.ReportOrderPayDetail({
              reportInfos: [l]
            }), this._wxReporOrder({
              order: a.rightOrder,
              order_status: 3,
              order_id: a.orderId
            }), a.isFree ? (this.setData({
              isFreeOrder: !0
            }), this._showToast("购买成功", "success", 1500), setTimeout((function() {
              wx.navigateBackNative()
            }), 1500)) : this.payOrder(a.orderId), B(e(e({}, this.data.reportQuery), {
              result: 1,
              widgetId: "buy_order",
              productId: [{
                spu: this.data.reportQuery.productId,
                sku: this.data.reportQuery.skuId
              }],
              skuId: "",
              orderId: a.orderId
            }));
            return [3, 4];
          case 3:
            return h = r.sent(), this.setData({
              submitOrderLoading: !1
            }), wx.hideLoading(), wx.showToast({
              title: "下单失败，请检查网络或稍候重试",
              icon: "none",
              duration: 2e3
            }), u.reporter.addReport({
              event_name: "submitOrderError",
              key: "catchError",
              detail: {
                data: this.data.orderInfo,
                error: h
              }
            }), u.reporter.send(), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  payOrder: function(i) {
    return t(this, void 0, void 0, (function() {
      var t, a, o, n, d = this;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, s.default.payOrder({
              orderId: String(i)
            })];
          case 1:
            return t = r.sent(), wx.hideLoading(), 0 !== t.errcode ? (a = t.errmsg ? t.errmsg : "拉起收银台失败，请稍后重试", this._showToast(a), this.setData({
              submitOrderLoading: !1
            }), this._reportCgiRtnErr("payOrderError", "payOrder", t.errcode, {
              orderId: i,
              resp: t
            })) : (o = c.default.getOrderPayDetailExtraInfo(), E.default(e(e({}, t.paymentParams), {
              success: function(e) {
                var t = {
                  type: 2,
                  infos: [o + "|1"],
                  orderIds: [i]
                };
                w.ReportOrderPayDetail({
                  reportInfos: [t]
                }), d._wxReporOrder({
                  order: d.data.rightOrder,
                  order_status: 11,
                  order_id: i
                })
              },
              fail: function(e) {
                "requestPayment:fail cancel" === e.errMsg && d._wxReporOrder({
                  order: d.data.rightOrder,
                  order_status: 9001,
                  order_id: i
                })
              },
              complete: function() {
                d._navigateBackNative(), d.setData({
                  submitOrderLoading: !1,
                  orderId: i
                }, (function() {
                  console.log("pay complete")
                }));
                var e = {
                  type: 2,
                  infos: [o + "|2"],
                  orderIds: [i]
                };
                w.ReportOrderPayDetail({
                  reportInfos: [e]
                })
              }
            }))), [3, 3];
          case 2:
            return n = r.sent(), this.setData({
              submitOrderLoading: !1
            }), wx.showToast({
              title: "拉起收银台失败，请稍后重试",
              icon: "none",
              duration: 2e3
            }), console.error(n), u.reporter.addReport({
              event_name: "payOrderError",
              key: "catchError",
              detail: {
                orderId: i,
                errcode: n
              }
            }), u.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapSku: function(e) {
    var t, r = this,
      i = e.currentTarget.dataset.key,
      s = e.currentTarget.dataset.value,
      a = this.data.sku.skuGroup,
      o = a[i][s];
    console.log("onTapSku", i, s, o);
    var n = this.data.sku.skuKeyNames.indexOf(i);
    if ((1 !== this.data.sku.haveStockSkuValue[n].length || !o.selected) && o.disabled === this.data.sku.disableType.AVAILABLE) {
      var d = !o.selected;
      for (var u in a)
        if (u === i) {
          var c = a[u];
          for (var l in c) c[l].selected = !1
        } o.selected = d;
      var h = this.data.sku.skuKeyNames.indexOf(i);
      this.setData(((t = {})["sku.selectedSkuValue[" + h + "]"] = d ? s : "", t)), console.log("onTapSku", this.data.sku.selectedSkuValue), this.setData({
        "sku.skuGroup": a
      }, (function() {
        r._updateSelectedSku()
      }))
    }
  },
  onTapSkuList: function(e) {
    var t = this,
      r = e.currentTarget.dataset.param,
      i = e.currentTarget.dataset.idx,
      s = this.data.sku.skuList,
      a = s[i];
    if (console.log("onTapSku", r, a), (1 !== s.filter((function(e) {
        return e.disabled === t.data.sku.disableType.AVAILABLE
      })).length || !a.selected) && a.disabled === this.data.sku.disableType.AVAILABLE) {
      var o = !a.selected;
      s.forEach((function(e) {
        e.selected = !1
      })), a.selected = o, this.setData({
        "sku.skuList": s
      }, (function() {
        t._updateSelectedSkuList()
      }))
    }
  },
  onCntChange: function(e) {
    var t = this.data.checkProductInfo,
      r = t.cntErr,
      i = t.hideCntErr;
    console.log("cntChange", r, i), r && i && this.setData({
      "checkProductInfo.cntErr": !1
    });
    var s = e.detail.count;
    s === this.data.sku.cnt || s > this.data.sku.cntLimit || this.data.genOrderLocked || (this.setData({
      "buyProductInfo.productCnt": s,
      "sku.cnt": s
    }), this.data.btnBuy.disabled || this.genOrder())
  },
  onCtnUnvalidate: function(e) {
    var t = this;
    this.data.checkProductInfo.cntErr && this.setData({
      "checkProductInfo.cntErr": !1
    });
    var r = e.detail,
      i = r.type,
      s = r.limit;
    "EXCEED_LIMIT" === i && (this.data.sku.cnt === s || this.data.genOrderLocked || this.setData({
      "buyProductInfo.productCnt": e.detail.limit,
      "sku.cnt": s
    }), this.setData({
      "sku.ctnUnvalidate": !0
    }), setTimeout((function() {
      t.setData({
        "sku.ctnUnvalidate": !1
      })
    }), 2500))
  },
  onCntCtrlClick: function(t) {
    var r = t.detail.type;
    R(e({}, Object.assign(this.data.reportQuery, {
      widgetId: r
    })))
  },
  onTapAddContactInfo: function() {
    wx.openAddressWithLightMode ? this._openAddressWithLightMode() : this._chooseAddressForPlugin(), R(e({}, Object.assign(this.data.reportQuery, {
      widgetId: "adress"
    })))
  },
  onTapAddText: function() {
    var e = this;
    wx.editTextWithPopForm({
      text: this.data.customerNotes,
      success: function(t) {
        e.setData({
          customerNotes: t.text
        })
      },
      fail: function(e) {
        console.log("edit text fail", e)
      },
      complete: function() {
        console.log("edit text complete")
      }
    })
  },
  _initBtnSku: function() {
    var e = {},
      t = this.data.sku.productSkus,
      r = 0,
      i = [],
      s = t[0].productSkuInfo.saleParam.map((function(e) {
        return e.categorys[0].name
      })),
      a = {};
    s.forEach((function(e) {
      a[e] = []
    }));
    var o = s.length,
      n = new Array(s.length).fill(""),
      u = this._getMinMaxPrice(t, "salePrice"),
      c = {};
    t.forEach((function(e, t) {
      var a = e.productSkuInfo;
      e.salePriceText = d.formatNormalizedPrice(d.normalizedPrice(a.salePrice)), e.marketPriceText = d.formatNormalizedPrice(d.normalizedPrice(a.marketPrice));
      var o = a.stockInfo.stockNum;
      r += o;
      var n = [],
        u = [];
      a.saleParam.forEach((function(e) {
        var t = e.categorys[0].name;
        n[s.indexOf(t)] = e.categorys[e.categorys.length - 1].name, u[s.indexOf(t)] = e.categorys[e.categorys.length - 1].priority || 0
      })), n.forEach((function(t) {
        c[t] ? c[t].push(e.skuKey.skuId) : c[t] = [e.skuKey.skuId]
      })), n.push({
        stock: o,
        img: a.thumbImg,
        salePrice: a.salePrice,
        salePriceText: e.salePriceText,
        skuKey: e.skuKey,
        id: t,
        priority: u
      }), i.push(n)
    })), console.log("[allProductSkus]", i);
    for (var l = [], h = 0; h < o; h++) {
      l.push([]);
      for (var p = 0; p < i.length; p++)
        if (!(i[p][o].stock <= 0)) {
          var f = i[p][h]; - 1 === l[h].indexOf(f) && l[h].push(f)
        }
    }
    var k = this.data.sku.disableType.AVAILABLE,
      g = this.data.sku.disableType.EMPTY_STOCK;
    s.forEach((function(t, r) {
      e[t] = {}, i.forEach((function(i) {
        var s = i[r];
        e[t][s] || (e[t][s] = {
          selected: !1,
          disabled: g,
          priority: i[o].priority[r]
        })
      })), l[r].forEach((function(r) {
        e[t][r].disabled = k
      })), a[t] = Object.keys(e[t]).sort((function(r, i) {
        return e[t][r].priority - e[t][i].priority
      }))
    }));
    var v = {
        thumbImg: this.data.sku.defaultImg,
        stockNum: r,
        salePriceText: u
      },
      m = Object.assign(this.data.sku, {
        skuGroup: e,
        defaultSkuGroup: this._copy(e),
        allProductSkus: i,
        haveStockSkuValue: l,
        skuKeyNames: s,
        skuKeyNum: o,
        selectedSkuValue: n,
        skus: t,
        defualtSku: v,
        skuPreviewData: this._copy(v),
        previewImage: [this.data.sku.defaultImg],
        skuKeyValuePriority: a,
        invertedIndex: c,
        cntLimit: r,
        isSingleSku: 1 === i.length
      });
    if (this.setData({
        sku: m
      }), console.log("sku", this.data.sku), this.data.sku.autoSelectSku) {
      var y = l.map((function(e, t) {
        return 1 === e.length ? {
          key: s[t],
          val: e[0]
        } : null
      })).filter((function(e) {
        return null !== e
      }));
      console.log("autoSelectSku", y);
      var I = this.data.sku.selectedSku || y;
      I && I.length && (I.forEach((function(t) {
        var r = s.indexOf(t.key);
        r > -1 && (n[r] = t.val, e[t.key][t.val].selected = !0)
      })), this.setData({
        "sku.selectedSkuValue": n,
        "sku.skuGroup": e
      }), console.log("selectedSkuValue", n), this._updateSelectedSku())
    }
  },
  _updateSelectedSku: function() {
    var e = this.data.sku,
      t = e.selectedSkuValue,
      r = e.allProductSkus,
      i = e.skuKeyNames,
      s = e.skuKeyNum,
      a = e.invertedIndex,
      o = t.filter((function(e) {
        return "" !== e
      }));
    if (!o.length) {
      var n = Object.assign(this.data.sku, {
        skuGroup: this._copy(this.data.sku.defaultSkuGroup),
        skuPreviewData: this._copy(this.data.sku.defualtSku),
        selectedSkuValueText: "",
        cntLimit: this.data.sku.defualtSku.stockNum
      });
      this.setData({
        sku: n
      });
      var u = i.map((function(e) {
        return {
          key: e,
          value: ""
        }
      }));
      return console.log("change", {
        selectedSku: u
      }), void this._handleSelectSkuChange({
        selectedSku: u
      })
    }
    var c = this._copy(this.data.sku.defaultSkuGroup),
      l = this.data.sku.disableType.NO_SKU_TYPE;
    t.forEach((function(e, o) {
      var n = t.reduce((function(t, r) {
        return r && r !== e ? t.length ? t = t.filter((function(e) {
          return a[r].indexOf(e) > -1
        })) : a[r] : t
      }), []);
      console.log("sku overLayingSkuIds", n);
      var d = i[o];
      for (var u in c[d])
        if (u === e && (c[d][u].selected = !0, console.log("SKUGROUP trurtrue", u, e)), n.length) {
          var h = a[u].filter((function(e) {
              return n.indexOf(e) > -1
            })),
            p = h.filter((function(e) {
              var t = r.find((function(t) {
                return t[s].skuKey.skuId === e
              }));
              return console.log(t), t[s].stock > 0
            }));
          console.log("skuIds", h, p), p.length || (c[d][u].disabled = l)
        }
    })), this.setData({
      "sku.skuGroup": c,
      "sku.selectedSkuValueText": this.data.sku.selectedSkuValue.join(" ")
    });
    var h = i.map((function(e, r) {
      return {
        key: e,
        value: t[r]
      }
    }));
    this._handleSelectSkuChange({
      selectedSku: h
    });
    var p = t.reduce((function(e, t, r) {
      return e.filter((function(e) {
        return t ? e[r] === t && e[s].stock > 0 : e[s].stock > 0
      }))
    }), r);
    if (o.length === s) {
      var f = p[0],
        k = f[s],
        g = k.stock,
        v = k.salePriceText,
        m = {
          thumbImg: k.img || this.data.sku.defaultImg,
          stockNum: g,
          salePriceText: [v, v]
        };
      this.setData({
        "sku.skuPreviewData": m,
        "sku.cntLimit": g
      }), console.log("selectAll", {
        sku: f,
        selectedSku: h
      }), this._handleSelectAllSku({
        sku: f,
        selectedSku: h
      })
    } else {
      var y = 0,
        I = "",
        T = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER];
      p.forEach((function(e) {
        var t = e[s],
          r = t.img,
          i = t.stock,
          a = t.salePrice;
        I = r, y += i, T[0] = Math.min(T[0], a), T[1] = Math.max(T[1], a)
      }));
      m = {
        thumbImg: t[0] && I || this.data.sku.defaultImg,
        stockNum: y,
        salePriceText: [d.formatNormalizedPrice(d.normalizedPrice(T[0])), d.formatNormalizedPrice(d.normalizedPrice(T[1]))]
      };
      this.setData({
        "sku.skuPreviewData": m,
        "sku.cntLimit": y
      })
    }
  },
  _initListSku: function() {
    var e = [],
      t = this.data.sku.productSkus,
      r = this._getMinMaxPrice(t, "salePrice"),
      i = this.data.sku.disableType.AVAILABLE,
      s = this.data.sku.disableType.EMPTY_STOCK,
      a = 0;
    t.forEach((function(t, r) {
      var o = t.productSkuInfo;
      t.salePriceText = d.formatNormalizedPrice(d.normalizedPrice(o.salePrice)), t.marketPriceText = d.formatNormalizedPrice(d.normalizedPrice(o.marketPrice));
      var n = o.stockInfo.stockNum;
      a += n;
      var u = o.saleParam.map((function(e) {
          return {
            key: e.categorys[0].name,
            val: e.categorys[e.categorys.length - 1].name
          }
        })).filter((function(e) {
          return e.val
        })),
        c = o.saleParam.reduce((function(e, t) {
          return t.categorys[t.categorys.length - 1].name ? e + "/" + t.categorys[t.categorys.length - 1].name : e
        }), ""),
        l = {
          stock: n,
          img: o.thumbImg,
          salePrice: o.salePrice,
          salePriceText: t.salePriceText,
          skuKey: t.skuKey,
          id: r,
          paramText: c.substring(1),
          skuKeyValue: u,
          disabled: n > 0 ? i : s,
          selected: !1
        };
      e.push(l)
    })), console.log("[skuList]", e);
    var o = {
        thumbImg: this.data.sku.defaultImg,
        stockNum: a,
        salePriceText: r
      },
      n = Object.assign(this.data.sku, {
        skuList: e,
        skus: t,
        defualtSku: o,
        skuPreviewData: this._copy(o),
        previewImage: [this.data.sku.defaultImg],
        cntLimit: a,
        isSingleSku: 1 === e.length
      });
    if (this.setData({
        sku: n
      }), console.log("sku", this.data.sku), this.data.sku.autoSelectSku) {
      var u = 1 === e.length ? e[0].skuKeyValue : null;
      console.log("autoSelectSku", u);
      var c = this.data.sku.selectedSku || u;
      if (c && c.length) {
        for (var l = 0; l < e.length; l++) this._isSelectedSkuSame(e[l].skuKeyValue, c) && (e[l].selected = !0);
        this.setData({
          "sku.skuList": e
        }), this._updateSelectedSkuList()
      }
    }
  },
  _updateSelectedSkuList: function() {
    var e = this.data.sku.skuList.filter((function(e) {
      return e.selected
    }));
    if (0 === e.length) {
      var t = Object.assign(this.data.sku, {
        skuPreviewData: this._copy(this.data.sku.defualtSku),
        selectedSkuValueText: "",
        cntLimit: this.data.sku.defualtSku.stockNum
      });
      return this.setData({
        sku: t
      }), console.log("change", {
        selectedSku: [{
          key: "",
          value: ""
        }]
      }), void this._handleSelectSkuChange({
        selectedSku: [{
          key: "",
          value: ""
        }]
      })
    }
    var r = e[0].skuKeyValue.map((function(e) {
        return {
          key: e.key,
          value: e.val
        }
      })),
      i = {
        thumbImg: e[0].img,
        stockNum: e[0].stock,
        salePriceText: [e[0].salePriceText, e[0].salePriceText]
      },
      s = Object.assign(this.data.sku, {
        skuPreviewData: i,
        selectedSkuValueText: e[0].paramText,
        cntLimit: e[0].stock
      });
    this.setData({
      sku: s
    }), console.log("change", {
      selectedSku: r
    }), console.log("selectAll", {
      sku: e
    }), this._handleSelectSkuChange({
      selectedSku: r
    }), this._handleSelectAllSku({
      sku: e
    })
  },
  _handleSelectSkuChange: function(e) {
    for (var t = e.selectedSku, r = !1, i = 0; i < t.length && t[i].value; i++) i === t.length - 1 && (r = !0);
    var s = t.filter((function(e) {
      return "" !== e.value
    }));
    this.setData({
      "btnBuy.disabled": !r,
      selectedSkuValue: s
    }), r || this.setData({
      "reportQuery.skuId": ""
    })
  },
  _handleSelectAllSku: function(e) {
    var t = e.sku[e.sku.length - 1],
      r = Object.assign(this.data.buyProductInfo, {
        skuId: t.skuKey.skuId,
        salePrice: t.salePrice
      });
    this.setData({
      buyProductInfo: r,
      "btnBuy.disabled": !1,
      "reportQuery.skuId": t.skuKey.skuId
    }), String(r.productId) !== String(t.skuKey.productKey.productId) && this._report108002({
      currentProductId: r.productId,
      returnProductId: t.skuKey.productKey.productId
    }), this.genOrder()
  },
  _resetChargeDetail: function() {
    this.setData({
      chargeDetail: {
        productPrice: "0",
        typeCoupon: "0",
        shopCoupon: "0",
        rawProductPrice: "0"
      }
    })
  },
  _showToast: function(e, t, r) {
    void 0 === t && (t = "none"), void 0 === r && (r = 2e3), wx.showToast({
      title: e,
      icon: t,
      duration: r
    })
  },
  _copy: function(e) {
    return JSON.parse(JSON.stringify(e))
  },
  _getMinMaxPrice: function(e, t) {
    var r = Number.MAX_SAFE_INTEGER,
      i = Number.MIN_SAFE_INTEGER;
    return e.forEach((function(e) {
      r = Math.min(r, e.productSkuInfo[t]), i = Math.max(i, e.productSkuInfo[t])
    })), [d.formatNormalizedPrice(d.normalizedPrice(r)), d.formatNormalizedPrice(d.normalizedPrice(i))]
  },
  _isSelectedSkuSame: function(e, t) {
    if (e.length !== t.length) return !1;
    for (var r = e.map((function(e) {
        return e.key + "_" + e.val
      })), i = t.map((function(e) {
        return e.key + "_" + e.val
      })), s = 0; s < r.length; s++)
      if (i.indexOf(r[s]) < 0) return !1;
    return !0
  },
  _openAddressWithLightMode: function() {
    console.log(">>>>>>>enter _openAddressWithLightMode");
    var e = this;
    wx.openAddressWithLightMode({
      forceLightMode: !0,
      success: function(t) {
        e._setAddressInfo(t), e.data.btnBuy.disabled || e.genOrder()
      },
      fail: function(e) {
        console.log("openAddressWithLightMode fail", e);
        var t = e.errMsg,
          r = "unknown";
        t.indexOf("no permission") > -1 ? r = "noPermission" : t.indexOf("cancel") > -1 ? r = "cancel" : wx.showToast({
          title: "获取地址失败，请重试",
          icon: "none",
          duration: 2e3
        }), "cancel" !== r && (u.reporter.addReport({
          event_name: "openAddressWithLightModeFail",
          key: "catchError",
          ext_key: r,
          detail: e
        }), u.reporter.send())
      }
    })
  },
  _chooseAddressForPlugin: function() {
    var e = this;
    wx.chooseAddressForPlugin({
      success: function(t) {
        console.log("chooseAddressForPlugin success", t), e._setAddressInfo(t), e.data.btnBuy.disabled || e.genOrder()
      },
      fail: function(e) {
        console.log("chooseAddressForPlugin fail", e);
        var t = e.errMsg,
          r = "unknown";
        t.indexOf("fail auth") > -1 ? (r = "failAuth", wx.showToast({
          title: "请在设置中打开通讯地址授权",
          icon: "none",
          duration: 2e3
        })) : t.indexOf("cancel") > -1 ? r = "cancel" : wx.showToast({
          title: "获取地址失败，请重试",
          icon: "none",
          duration: 2e3
        }), "cancel" !== r && (u.reporter.addReport({
          event_name: "chooseAddressForPluginFail",
          key: "apiFail",
          ext_key: r,
          detail: e,
          page: "channels_buy"
        }), u.reporter.send())
      }
    })
  },
  _setAddressInfo: function(e) {
    try {
      if (k.default.log("-=-=-=-=-=-=-=", e), !e.userName || !e.telNumber) return;
      var t = {
        cityName: e.cityName,
        countyName: e.countyName,
        detailInfo: e.detailInfo,
        nationalCode: e.nationalCode,
        postalCode: e.postalCode,
        provinceName: e.provinceName,
        telNumber: e.telNumber,
        userName: e.userName
      };
      M.updateAddressText(t), this.setData({
        addressInfo: t,
        hasChooseAddressInfo: !0,
        addressText: M.view.addressText,
        userTelPhone: e.telNumber || ""
      })
    } catch (t) {
      wx.showToast({
        title: "设置收货地址失败",
        icon: "none",
        duration: 2e3
      }), u.reporter.addReport({
        event_name: "setAddressInfoError_channels",
        key: "catchError",
        detail: {
          data: e,
          errcode: t
        }
      }), u.reporter.send(), console.error(t)
    }
  },
  _backToFullScreen: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, i;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return [4, this._getSceneInfo()];
          case 1:
            return t = r.sent(), i = {
              appId: this.data.appId,
              path: e,
              scene: 1,
              shopWindowId: this.data.shopWindowId,
              shareMode: 1,
              sceneNote: t,
              productId: this.data.productId
            }, wx.navigateBackNative({
              extraData: i,
              success: function(e) {
                console.log("navigateBackNative success", e)
              },
              fail: function(e) {
                console.log("navigateBackNative fail", e)
              }
            }), [2]
        }
      }))
    }))
  },
  _getSceneInfo: function() {
    return t(this, void 0, void 0, (function() {
      var e, t, i, s, a;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, D.default.getSceneInfo()];
          case 1:
            return e = r.sent(), t = e.sceneInfo, i = e.reqRandomStr, s = t.sceneNote ? "success" : "fail", a = {
              event_name: "liveHalfDetailGetSceneInfo",
              key: s,
              ext_key: i,
              detail: e
            }, u.reporter.addReport(a), u.reporter.send(), [2, t.sceneNote];
          case 2:
            return r.sent(), [2, ""];
          case 3:
            return [2]
        }
      }))
    }))
  },
  _navigateBackNative: function() {
    wx.navigateBackNative({
      success: function(e) {
        console.log("navigateBackNative success", e)
      },
      fail: function(e) {
        console.log("navigateBackNative fail", e)
      }
    })
  },
  _checkHasAuth: function() {
    return t(this, void 0, void 0, (function() {
      return r(this, (function(e) {
        switch (e.label) {
          case 0:
            return [4, l.default.checkHasAuth()];
          case 1:
            return e.sent() || this.setData({
              authDialogOpen: !0
            }), [2]
        }
      }))
    }))
  },
  _getCureFreightText: function(e) {
    return "0" === e ? "包邮" : "￥" + e
  },
  _resetSku: function() {
    this.setData({
      sku: {
        productSkus: {},
        defaultImg: "",
        cnt: 1,
        cntLimit: null,
        ctnUnvalidate: !1,
        selectedSku: null,
        autoSelectSku: !0,
        skuGroup: null,
        defaultSkuGroup: null,
        skuKeyNames: [],
        skuKeyNum: 0,
        allProductSkus: [],
        haveStockSkuValue: [],
        selectedSkuValue: [],
        selectedSkuValueText: "",
        skuPreviewData: null,
        skus: null,
        defualtSku: null,
        disableType: {
          EMPTY_STOCK: 1,
          NO_SKU_TYPE: 2,
          AVAILABLE: 3,
          OFF_SHELF: 4
        },
        previewImage: [],
        skuKeyValuePriority: {},
        type: "btn",
        skuList: [],
        isSingleSku: !1,
        freightText: ""
      }
    })
  },
  _resetBuyProductInfo: function() {
    this.setData({
      "buyProductInfo.skuId": null,
      "buyProductInfo.productCnt": 1,
      "reportQuery.skuId": null
    })
  },
  showSelectedMethodTap: function() {
    var e = this;
    this.setData({
      showSelectedMethod: !0
    }, (function() {
      e.setData({
        showSelectedMethodAnimate: !0
      })
    }))
  },
  hideSelectedMethodTap: function() {
    var e = this;
    this.setData({
      showSelectedMethodAnimate: !1
    }, (function() {
      setTimeout((function() {
        e.setData({
          showSelectedMethod: !1
        })
      }), 500)
    }))
  },
  _wxReporOrder: function(t) {
    var r = t.order,
      i = t.order_status,
      s = t.order_id;
    try {
      r.orderInfo.orderProductInfo.forEach((function(t) {
        T.default(P.default.EVENT_NAME.WXDATA_ORDER_STATUS, e(e({}, S.default.getBaseOrderInfo(r, t)), {
          order_status: i,
          order_id: s + ""
        }))
      }))
    } catch (e) {
      console.log(e.message)
    }
  }
});
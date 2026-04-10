require("../../@babel/runtime/helpers/Objectvalues");
var t = function(t, e, r, o) {
    return new(r || (r = Promise))((function(u, a) {
      function i(t) {
        try {
          s(o.next(t))
        } catch (t) {
          a(t)
        }
      }

      function n(t) {
        try {
          s(o.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        var e;
        t.done ? u(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(i, n)
      }
      s((o = o.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var r, o, u, a, i = {
      label: 0,
      sent: function() {
        if (1 & u[0]) throw u[1];
        return u[1]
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
          for (; i;) try {
            if (r = 1, o && (u = 2 & a[0] ? o.return : a[0] ? o.throw || ((u = o.return) && u.call(o), 0) : o.next) && !(u = u.call(o, a[1])).done) return u;
            switch (o = 0, u && (a = [2 & a[0], u.value]), a[0]) {
              case 0:
              case 1:
                u = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(u = i.trys, (u = u.length > 0 && u[u.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!u || a[1] > u[0] && a[1] < u[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < u[1]) {
                  i.label = u[1], u = a;
                  break
                }
                if (u && i.label < u[2]) {
                  i.label = u[2], i.ops.push(a);
                  break
                }
                u[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = e.call(t, i)
          } catch (t) {
            a = [6, t], o = 0
          } finally {
            r = u = 0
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
var r = require("../../libs/cgi"),
  o = require("../../libs/logger/index"),
  u = require("./tpl"),
  a = require("../../behaviors/commonBehavior"),
  i = require("../../viewModels/groupPurchase/groupPurchaseBaseVM"),
  n = require("../../viewModels/product/productDetailVM"),
  s = require("../../libs/authorize"),
  d = require("../../behaviors/navigateData"),
  l = require("../../libs/actionReport/commonReport"),
  c = require("../../libs/request/productMinorRequest/cgi"),
  p = new i.default,
  h = new n.default,
  f = l.default.getLogidReporter(22301);
Page({
  behaviors: [d.default, a.default],
  data: {
    groupbuyId: "",
    userGroupId: "",
    productId: "",
    navBgColor: "rgba(255,255,255,0)",
    userType: 1,
    shopInfo: {
      headImg: "",
      name: ""
    },
    productInfo: {
      title: "",
      headImg: "",
      salePrice: "",
      groupPrice: ""
    },
    groupbuyInfo: {},
    product: {},
    userGroupbuyInfo: {},
    isJoin: !1,
    userOrderId: "",
    countDownText: "",
    shareImg: "",
    paintInfo: {},
    buyType: "1",
    skuList: [],
    spuLimitData: {
      spuLimitNum: -1,
      hasBuyNum: 0
    },
    buyCount: 1,
    hasSaleParam: !1,
    selectedSku: null,
    isLimited: !1,
    offShelf: !1,
    _deliveryExpressFee: null,
    handlingBuy: !1,
    btnBuy: {
      disabled: !0,
      show: !0
    },
    navigatorBarInfo: {},
    notSelectedSkuTip: "",
    skuKey: "",
    skuKeyText: "",
    showHomeIcon: !1,
    isLoading: !0,
    initError: !1,
    errTxt: "活动太火爆,请稍后再试"
  },
  onLoad: function(t) {
    var e = t.gid,
      r = t.uid,
      u = wx.getMenuButtonBoundingClientRect();
    if (o.default.log("==========onload query==========" + JSON.stringify(t)), !r) return o.default.log("非法参数，请查证后再试"), void this.showError("非法参数，请查证后再试");
    this.setData({
      userGroupId: r,
      groupbuyId: e,
      navigatorBarInfo: u
    }), this.initData()
  },
  initData: function() {
    var r, u;
    return t(this, void 0, void 0, (function() {
      var t, a, i, n, s;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return o.default.log("==========initData start=========="), this.showLoading(), t = [this.getShopCenter(), this.loadGroupBuy(), this.loadUserGroupBuy()], [4, Promise.all(t)];
          case 1:
            return a = e.sent(), n = (i = a).push, [4, this.loadProduct()];
          case 2:
            return n.apply(i, [e.sent()]), s = a.every((function(t) {
              return 0 === t
            })), this.isShowHomeIcon(), this.hideLoading(), s ? (this.setUserList(this.data.userGroupbuyInfo), this.initTimer(), this.initReport(), console.log("==========key data==========", null === (r = this.data.groupbuyInfo) || void 0 === r ? void 0 : r.status, null === (u = this.data.userGroupbuyInfo) || void 0 === u ? void 0 : u.status, this.data.userType)) : this.showError(), console.log("==========initData end==========", a, s), [2]
        }
      }))
    }))
  },
  initReport: function() {
    var t = this;
    this.report("", 3), this.report("skudetail_top_pintuan_middle", 2), this.createSelectorQuery().selectAll(".report").fields({
      dataset: !0,
      node: !0
    }).exec((function(e) {
      if (o.default.log("==========initReport==========", e), e && e.length > 0 && null !== e[0]) {
        var r = e[0];
        r && r.length > 1 && r.forEach((function(e) {
          var r = e.dataset.r;
          t.report(r, 2)
        }))
      } else o.default.log("==========initReport========== no res")
    }))
  },
  initTimer: function() {
    var t = this,
      e = Math.floor(Date.now() / 1e3),
      r = this.data.userGroupbuyInfo,
      o = r.endTime || 0;
    console.log("==========initTimer==========", e, o), 1 === r.status && e < o && (this.setData({
      countDownText: p.getCountDownText(o, 3)
    }), p.startTimer((function() {
      p.view.stopCountDown ? (t.setData({
        countDownText: ""
      }), t.initData()) : t.setData({
        countDownText: p.view.countDownText
      })
    }), o || e, 3))
  },
  loadGroupBuy: function() {
    return t(this, void 0, void 0, (function() {
      var t, u, a, i;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), o.default.log("==========loadGroupBuy req==========", this.data.groupbuyId), t = {
              groupbuyId: this.data.groupbuyId
            }, [4, r.default.GetGroupBuy(t)];
          case 1:
            return u = e.sent(), o.default.log("==========loadGroupBuy resp==========", u), 0 !== u.errcode ? this.showError() : (a = p.getGroupBuyMinPrice(u.groupbuyInfo.skuList), this.setData({
              groupbuyInfo: u.groupbuyInfo,
              skuList: u.groupbuyInfo.skuList,
              "productInfo.groupPrice": a
            })), [2, u.errcode];
          case 2:
            return i = e.sent(), o.default.log("==========loadGroupBuy error==========", JSON.stringify(i)), [2, -1];
          case 3:
            return [2]
        }
      }))
    }))
  },
  loadUserGroupBuy: function() {
    return t(this, void 0, void 0, (function() {
      var t, u, a, i;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), o.default.log("==========loadUserGroupBuy req==========", this.data.userGroupId), t = {
              userGroupbuyId: this.data.userGroupId
            }, [4, r.default.GetUserGroupBuy(t)];
          case 1:
            return u = e.sent(), o.default.log("==========loadUserGroupBuy resp==========", u), 0 !== u.errcode ? this.showError() : (a = u.userGroupbuyInfo, this.setData({
              userGroupbuyInfo: a,
              productId: a.productId,
              userOrderId: u.userOrderId
            }), this.setUserType(u.status)), [2, u.errcode];
          case 2:
            return i = e.sent(), o.default.log("==========loadUserGroupBuy error==========", JSON.stringify(i)), [2, -1];
          case 3:
            return [2]
        }
      }))
    }))
  },
  loadProduct: function() {
    var u, a;
    return t(this, void 0, void 0, (function() {
      var t, i, n, s, d, l, c, f, g, y, I, v, m;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            o.default.log("==========getProductInfo req==========", this.data.productId), t = {
              productKey: {
                productId: this.data.productId
              }
            }, e.label = 1;
          case 1:
            return e.trys.push([1, 3, , 4]), [4, r.default.getProduct(t)];
          case 2:
            return i = e.sent(), o.default.log("==========getProductInfo resp==========", i), 0 !== i.errcode && 108e3 !== i.errcode && 104e3 !== i.errcode ? (this.showError((null == i ? void 0 : i.errmsg) || ""), [2, i.errcode]) : (i.product ? (n = i.product, s = n.info.title, d = [], n.info.headImg && n.info.headImg.length && (d = n.info.headImg[0]), l = p.getMinPrice(n.productSkus, "salePrice"), c = p.getGroupBuySkuList(n.productSkus, this.data.skuList), this.drawPoster(d, this.data.productInfo.groupPrice, l), this.setData({
              "productInfo.title": s,
              "productInfo.headImg": d,
              "productInfo.salePrice": l,
              defaultImg: i.product.info.headImg,
              productSkus: c
            }), h.update(i), f = h.view.product, g = f.skuKey, y = f.offShelf, I = f.saleParam, v = (null == I ? void 0 : I.length) <= 7, this.setDataPro({
              product: h.view.product,
              hasSaleParam: h.view.hasSaleParam,
              notSelectedSkuTip: h.view.notSelectedSkuTip,
              skuKey: g,
              skuKeyText: g,
              offShelf: y || 108e3 === i.errcode,
              showAllSaleParam: v,
              initError: !1,
              couponInfo: h.view.couponInfo,
              selectedSku: null,
              btnBuy: {
                disabled: !0,
                show: !0
              },
              btnCart: {
                disabled: !0,
                show: !0
              },
              insuranceInfo: h.view.insuranceInfo,
              headVideo: i.product.info.headVideoInfo && i.product.info.headVideoInfo.length ? i.product.info.headVideoInfo[0] : "",
              limitedDiscountProductInfo: h.view.limitedDiscountProductInfo,
              groupBuyInfo: h.view.groupBuyInfo,
              isLimited: 104e3 === i.errcode,
              spuLimitData: {
                spuLimitNum: (null === (a = null === (u = i.product.info) || void 0 === u ? void 0 : u.spuLimited) || void 0 === a ? void 0 : a.limitedBuyNum) || -1,
                hasBuyNum: i.hasBuyNum
              }
            })) : 104e3 === i.errcode ? this.showError() : this.showError("你访问的商品已下架"), [2, i.errcode]);
          case 3:
            return m = e.sent(), o.default.log("==========GetProdcut Error==========", m), this.showError(), [2, -1];
          case 4:
            return [2]
        }
      }))
    }))
  },
  getShopCenter: function() {
    return t(this, void 0, void 0, (function() {
      var t, r;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 2, , 3]), [4, c.GetShopCenter()];
          case 1:
            return 0 !== (t = e.sent()).errcode ? wx.showToast({
              title: t.errmsg || "获取店铺信息失败，errcode:" + t.errcode,
              icon: "none",
              duration: 2e3
            }) : this.setData({
              shopInfo: {
                headImg: t.headImg,
                name: t.name
              }
            }), [2, t.errcode];
          case 2:
            return r = e.sent(), o.default.log("==========getShopCenter error==========", JSON.stringify(r)), [2, -1];
          case 3:
            return [2]
        }
      }))
    }))
  },
  hideLoading: function() {
    this.setData({
      isLoading: !1
    })
  },
  showLoading: function() {
    this.setData({
      isLoading: !0
    })
  },
  showError: function(t) {
    this.setData({
      isLoading: !1,
      errTxt: t || "活动太火爆，请稍后再试",
      initError: !0
    })
  },
  setUserList: function(t) {
    var e = t.maxUserCount,
      r = new Array(e).fill(""),
      o = (null == t ? void 0 : t.userList) || [];
    (null == o ? void 0 : o.length) > 0 && o.forEach((function(t, e) {
      r[e] = t.headimgUrl
    })), this.setData({
      userList: r
    }), console.log("==========setUserList==========", e, r)
  },
  setUserType: function(t) {
    var e = !1;
    2 !== t && 3 !== t || (e = !0), this.setData({
      isJoin: e,
      userType: t
    })
  },
  drawPoster: function(t, e, r) {
    console.log("==========drawPoster==========", t, e, r), this.setData({
      paintInfo: u.getTpl(t, e, r),
      shareImg: t
    })
  },
  onTapHomeBtn: function() {
    this.report("shopdetail_pintuan_middle", 1), wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapOrder: function(t) {
    var e = t.currentTarget.dataset.oid;
    this.report("orderdetail_pintuan_middle", 1), o.default.log("==========onTapOrder order==========" + e), e && wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + e
    })
  },
  onShareAppMessage: function() {
    var t, e = "和我一起拼" + this.data.productInfo.title + "！";
    return 1 === (null === (t = this.data.userGroupbuyInfo) || void 0 === t ? void 0 : t.status) && (e += "只差" + this.data.userGroupbuyInfo.leftUserCount + "人就成团了！"), this.report("invite_pintuan_middle", 1), {
      title: e,
      imageUrl: this.data.shareImg
    }
  },
  onImgOK: function(r) {
    return t(this, void 0, void 0, (function() {
      return e(this, (function(t) {
        return console.log("==========onImgOK==========", r.detail.path), this.setData({
          shareImg: r.detail.path
        }), [2]
      }))
    }))
  },
  onTapBuy: function(t) {
    var e = t.currentTarget.dataset.type;
    "1" === e ? this.report("participage_pintuan_middle", 1) : this.report("lanch_pintuan_middle", 1), this.data.hasSaleParam ? this.setData({
      skuDialogOpen: !0,
      buyType: e
    }) : (this.setData({
      buyType: e
    }), this.onTapBtnBuy())
  },
  onTapBtnBuy: function() {
    return t(this, void 0, void 0, (function() {
      var t, r, o, u;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return this.data.isLimited ? (wx.showToast({
              title: "活动太火爆，请稍后再试",
              icon: "none",
              duration: 2e3
            }), [2]) : this.data.offShelf || this.data.product.stockNum ? (t = this.data.spuLimitData, r = t.hasBuyNum, o = t.spuLimitNum, console.log("----限购判断hasBuyNum, spuLimitNum, this.data.buyCount----", r, o, this.data.buyCount), u = o - r, o > -1 && (r === o || u < this.data.buyCount) ? (this.showSpuLimitToast(), [2]) : this._canHandleBuy() ? (this.setData({
              handlingBuy: !0
            }), [4, s.default.checkHasAuth()]) : [2]) : (wx.showToast({
              title: "活动太火爆，请稍后再试",
              icon: "none",
              duration: 2e3
            }), [2]);
          case 1:
            return e.sent() ? this._handleBtnBuy() : this.setData({
              authDialogOpen: !0,
              currentAuth: 1,
              handlingBuy: !1
            }), [2]
        }
      }))
    }))
  },
  isShowHomeIcon: function() {
    var t = !1,
      e = getCurrentPages();
    1 === e.length && e[0] === this && (this.report("shopdetail_top_pintuan_middle", 2), t = !0), this.setData({
      showHomeIcon: t
    })
  },
  _handleBtnBuy: function() {
    var t, e, r = this;
    if (this.data.hasSaleParam) {
      var o = this.data.selectedSku,
        u = {
          productId: o.skuKey.productKey.productId,
          skuId: i = o.skuKey.skuId,
          productCnt: this.data.buyCount,
          salePrice: o.salePrice
        };
      this.setNavigateData({
        expressProductInfos: [{
          templateId: (null === (t = this.data.product) || void 0 === t ? void 0 : t.info).expressInfo.templateId,
          productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
        }],
        productInfos: [u],
        fromShoppingCart: !1,
        groupBuyInfo: this.getPayOrderInfo()
      }), this.setData({
        "reportQuery.skuId": i
      })
    } else {
      var a = this.data.product,
        i = a.productSkus[0].skuKey.skuId,
        n = this.data.groupbuyInfo.skuList[0].price;
      u = {
        productId: a.productKey.productId,
        skuId: i,
        productCnt: 1,
        salePrice: n
      };
      this.setNavigateData({
        expressProductInfos: [{
          templateId: (null === (e = this.data.product) || void 0 === e ? void 0 : e.info).expressInfo.templateId,
          productId: this.data.product && this.data.product.productKey.productId ? this.data.product.productKey.productId : 0
        }],
        productInfos: [u],
        fromShoppingCart: !1,
        groupBuyInfo: this.getPayOrderInfo()
      }), this.setData({
        "reportQuery.skuId": i
      })
    }
    this.setData({
      skuDialogOpen: !1
    }), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/payOrder/payOrder",
      complete: function() {
        r.setData({
          handlingBuy: !1
        })
      }
    })
  },
  _canHandleBuy: function() {
    return this.data.btnBuy.disabled && this.data.notSelectedSkuTip ? (wx.showToast({
      title: this.data.notSelectedSkuTip,
      icon: "none",
      duration: 2e3
    }), !1) : !this.data.offShelf && !this.data.handlingBuy
  },
  onSelectSkuChange: function(t) {
    for (var e = t.detail.selectedSku, r = !1, o = 0; o < e.length && e[o].value; o++) o === e.length - 1 && (r = !0);
    var u = e.filter((function(t) {
      return "" !== t.value
    }));
    if (console.log("onSelectSkuChange", e), u.length) {
      var a = "已选 " + u.map((function(t) {
          return t.value
        })).join(" "),
        i = e.filter((function(t) {
          return "" === t.value
        }));
      n = "";
      i.length && (n = "请选择 " + i.map((function(t) {
        return 0 === t.key.indexOf("选择") ? t.key.replace("选择", "") : t.key
      })).slice(0, 3).join(" ")), this.setData({
        skuKeyText: a,
        notSelectedSkuTip: n
      })
    } else {
      var n = "请选择 " + this.data.skuKey.split(" ").map((function(t) {
        return 0 === t.indexOf("选择") ? t.replace("选择", "") : t
      })).slice(0, 3).join(" ");
      this.setData({
        skuKeyText: this.data.skuKey,
        notSelectedSkuTip: n
      })
    }
    r ? this.setData({
      "btnCart.disabled": !1,
      "btnBuy.disabled": !1,
      notSelectedSkuTip: ""
    }) : this.setData({
      selectedSku: null,
      "btnCart.disabled": !0,
      "btnBuy.disabled": !0
    })
  },
  onBuyCntChange: function(t) {
    this.setData({
      buyCount: t.detail.count
    })
  },
  onBuyCntUnvalidate: function(t) {
    console.log("onBuyCntUnvalidate", t.detail);
    var e = t.detail,
      r = e.type,
      o = e.limit,
      u = e.value,
      a = this.data.spuLimitData,
      i = a.hasBuyNum,
      n = a.spuLimitNum;
    if ("EXCEED_LIMIT" === r && (this.data.buyCount !== o && this.setData({
        buyCount: t.detail.limit
      }), wx.showToast({
        title: "拼团购商品限购一件",
        icon: "none",
        duration: 2e3
      })), "SPU_LIMIT" === r) {
      if (i >= n) return this.setData({
        buyCount: 0
      }), void this.showSpuLimitToast();
      var s = n - i;
      s > 0 && s < u && (this.setData({
        buyCount: s
      }), this.showSpuLimitToast(u))
    }
  },
  onSelectAllSku: function(t) {
    var e = t.detail.sku;
    this.setData({
      selectedSku: e[e.length - 1]
    })
  },
  showSpuLimitToast: function(t) {
    var e = this.data.spuLimitData,
      r = e.hasBuyNum,
      o = e.spuLimitNum,
      u = "",
      a = o - r,
      i = t || this.data.buyCount;
    r === o || a < 0 ? u = "限购" + o + "件 已达到购买上限" : a > 0 && a < i && (u = "限购" + a + "件"), u && wx.showToast({
      title: u,
      icon: "none",
      duration: 2e3
    })
  },
  report: function(t, e) {
    var r = {
      widgetId: t,
      pageName: "page_wxminishop_yingxiao_pintuan2c_group_middle",
      action: e,
      groupbuyInfo: this.getReportInfo()
    };
    f(r), o.default.log("==========groupbuy report==========", r)
  },
  getReportInfo: function() {
    var t = this.data,
      e = t.groupbuyId,
      r = t.userGroupId,
      o = t.groupbuyInfo,
      u = t.userGroupbuyInfo,
      a = {
        groupbuyId: e,
        userGroupId: r,
        userType: t.userType,
        status: o.status,
        userStuats: u.status
      };
    return Object.values(a).join("#@#")
  },
  getPayOrderInfo: function() {
    var t = {
      groupbuyId: this.data.groupbuyId || "",
      userGroupbuyId: this.data.userGroupId || ""
    };
    return "2" === this.data.buyType && (t.userGroupbuyId = ""), t
  },
  goProduct: function(t) {
    var e = t.currentTarget.dataset.id;
    this.report("skudetail_top_pintuan_middle", 1), wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + e
    })
  },
  handlePageBack: function() {
    wx.navigateBack({
      delta: 1
    })
  }
});
var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, o = 1, r = arguments.length; o < r; o++)
        for (var n in t = arguments[o]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, o, r) {
    return new(o || (o = Promise))((function(n, a) {
      function i(e) {
        try {
          u(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          u(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(i, s)
      }
      u((r = r.apply(e, t || [])).next())
    }))
  },
  o = function(e, t) {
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
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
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
var r = require("../../libs/cgi"),
  n = require("../../viewModels/comment/commentVm"),
  a = require("../../libs/actionReport/commonReport"),
  i = require("../../libs/reporter"),
  s = require("../../libs/request/productMinorRequest/cgi"),
  u = a.default.getLogidReporter(24677);
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  data: {
    loading: !0,
    orderCommentInfo: {},
    productCommentInfo: [],
    showOrderComment: !1,
    showProductComment: !1,
    showHomeIcon: !1,
    shopInfo: {
      headImg: "",
      name: ""
    },
    bottomHeight: 0,
    productInfoDialogOpen: !1,
    submitDoneDialogOpen: !1,
    isAnonymous: !1,
    navBarHeight: 48,
    footerHeight: 0,
    scrollViewHeight: 0,
    scrollTop: "",
    orderId: "",
    realAppid: "",
    source: "order",
    productKey: "",
    submitting: !1,
    baseReportQuery: {},
    orderScore: !1,
    submitBtnDisabled: !0
  },
  pageLifetimes: {
    show: function() {
      if (!this.data.orderId) {
        var e = this.options,
          t = e.orderId,
          o = e.source || "order";
        this.setData({
          orderId: t,
          source: o
        }), e.productKey && this.setData({
          productKey: e.productKey
        }), e.confirmReceipt && this.setData({
          confirmReceipt: !0
        }), e.realAppid && this.setData({
          realAppid: e.realAppid
        }), this.getOrderEvaluation()
      }
    }
  },
  lifetimes: {
    attached: function() {
      this.isShowHomeIcon(), this.getShopCenter()
    },
    ready: function() {
      this.setFixedHeight()
    }
  },
  methods: {
    getShopCenter: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              return o.trys.push([0, 2, , 3]), [4, s.GetShopCenter()];
            case 1:
              return 0 !== (e = o.sent()).errcode ? (wx.showToast({
                title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }), i.reporter.addReport({
                event_name: "getShopCenterError",
                key: "errcode",
                detail: {
                  resp: e
                }
              }), i.reporter.send()) : (this.setData({
                "shopInfo.headImg": e.headImg,
                "shopInfo.name": e.name
              }), console.log(this.data.shopInfo)), [3, 3];
            case 2:
              return t = o.sent(), i.reporter.addReport({
                event_name: "getShopCenterError",
                key: "catchError",
                detail: {
                  error: t
                }
              }), i.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getOrderEvaluation: function() {
      return t(this, void 0, void 0, (function() {
        var t, a, s, d, c, l, h, p, m, f, g = this;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              return o.trys.push([0, 2, , 3]), wx.showLoading({
                title: ""
              }), a = {
                orderId: this.data.orderId,
                realWxaproductAppid: this.data.realAppid
              }, this.data.confirmReceipt && (a.initIfNotExist = !0), [4, r.default.GetOrderEvaluation(a)];
            case 1:
              if (t = o.sent(), s = {
                  order_id: this.data.orderId
                }, 0 !== t.errcode) throw new Error;
              if (d = n.default.getEvaluationInfoSummary(t), c = d.orderCommentInfo, l = d.showOrderComment, h = d.productCommentInfo, p = !l, "product" === this.data.source && this.data.productKey) {
                if (!(h = h.filter((function(e) {
                    return e.productId + "_" + e.skuId === g.data.productKey && !e.inAftersale
                  }))).length) return this._tipsUnableComment(), [2];
                p = !0
              }
              return (h = h.filter((function(e) {
                return !e.inAftersale
              }))).length ? (this.setData({
                orderCommentInfo: c,
                productCommentInfo: h,
                showProductComment: p,
                showOrderComment: l
              }), m = l ? 1 : 2, s.order_rating_status = m, s.product_rating_status = h.map((function(e) {
                return e.productId + ":" + e.skuId + ":" + m
              })).join("#"), wx.hideLoading(), this.setData({
                baseReportQuery: s
              }), this.data.showOrderComment && u(e(e({}, s), {
                section_name: 1,
                event_id: 2
              })), this.data.showProductComment ? u(e(e({}, s), {
                section_name: 4,
                event_id: 2
              })) : u(e(e({}, s), {
                section_name: 3,
                event_id: 2
              })), [3, 3]) : (this._tipsUnableComment(), [2]);
            case 2:
              return f = o.sent(), console.error("getOrderEvaluation", f), wx.hideLoading(), wx.showToast({
                title: (null == t ? void 0 : t.errmsg) || "获取订单评价信息失败" + ((null == t ? void 0 : t.errcode) ? "，errcode:" + t.errcode : ""),
                icon: "none",
                duration: 2e3
              }), i.reporter.addReport({
                event_name: "GetOrderEvaluationError",
                key: "errcode",
                detail: {
                  resp: t,
                  errcode: null == t ? void 0 : t.errcode
                }
              }), i.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onOpenProductInfos: function() {
      console.log("[addComment] onOpenProductInfos"), this.setData({
        productInfoDialogOpen: !0
      })
    },
    onOrderScoreChange: function(e) {
      console.log("[addComment] onUpdateOrderScore", e.detail.allSelected), this.setData({
        orderScore: e.detail.allSelected
      });
      var t = !this._checkSubmitBtnStatus();
      this.setData({
        submitBtnDisabled: t
      })
    },
    onTapShowProductComment: function() {
      this.setData({
        showProductComment: !0
      }), u(e(e({}, this.data.baseReportQuery), {
        section_name: 4,
        event_id: 2
      })), u(e(e({}, this.data.baseReportQuery), {
        button_name: 3,
        event_id: 1
      }))
    },
    onFoucsProductComment: function(e) {
      var t = this;
      console.log("!!!!!!!!!!!!!!!!!1");
      var o = e.detail.idx,
        r = 0,
        n = this.data.scrollTop ? Number(this.data.scrollTop.split("_")[1]) : -1;
      o < n ? this.setData({
        scrollTop: "productComment_" + o
      }) : (this.setData({
        bottomHeight: 600
      }), r = setTimeout((function() {
        clearTimeout(r), t.setData({
          scrollTop: "productComment_" + o
        })
      }), 200))
    },
    onBlurProductComment: function() {
      console.log("!!!!!!!!!!!!!!!!!2"), this.setData({
        bottomHeight: 0
      });
      var e = !this._checkSubmitBtnStatus();
      this.setData({
        submitBtnDisabled: e
      })
    },
    onTapShopIcon: function() {
      wx.reLaunch({
        url: "/pages/index/index"
      })
    },
    onCheckBoxChange: function(t) {
      this.setData({
        isAnonymous: t.detail.value.length > 0
      }), u(e(e({}, this.data.baseReportQuery), {
        button_name: 4,
        event_id: 1
      }))
    },
    onSubmit: function() {
      return t(this, void 0, void 0, (function() {
        var t, n, a;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              if (this.data.submitting || this.data.submitBtnDisabled) return [2];
              wx.showLoading({
                title: "提交中"
              }), this.setData({
                submitting: !0
              }), t = {}, o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), n = this.getBuyerEvaluateReq(), console.log("buyerEvaluateReq", n), [4, r.default.BuyerEvaluate(n)];
            case 2:
              if (0 !== (t = o.sent()).errcode) throw new Error(t.errcode + "");
              return this.setData({
                submitDoneDialogOpen: !0
              }), [3, 4];
            case 3:
              return a = o.sent(), wx.hideLoading(), wx.showToast({
                title: "提交评价失败，errcode:" + a.message,
                icon: "none",
                duration: 2e3
              }), i.reporter.addReport({
                event_name: "BuyerEvaluateError",
                key: "errcode",
                detail: {
                  resp: t,
                  errcode: null == t ? void 0 : t.errcode
                }
              }), i.reporter.send(), [3, 4];
            case 4:
              return wx.hideLoading(), this.setData({
                submitting: !1
              }), u(e(e({}, this.data.baseReportQuery), {
                button_name: 5,
                event_id: 1
              })), [2]
          }
        }))
      }))
    },
    onTapClosePage: function() {
      this.data.showHomeIcon ? this.onTapShopIcon() : wx.navigateBack()
    },
    isShowHomeIcon: function() {
      var e = getCurrentPages();
      this.setData({
        showHomeIcon: 1 === e.length
      })
    },
    setFixedHeight: function() {
      var e = this,
        t = wx.getSystemInfoSync().screenHeight,
        o = this.createSelectorQuery();
      o.select("#navbar").boundingClientRect(), o.select("#footer").boundingClientRect(), o.exec((function(o) {
        console.log("#navbar height", o);
        var r = o[0].height,
          n = o[1].height,
          a = t - r - n;
        e.setData({
          navBarHeight: r,
          footerHeight: n,
          scrollViewHeight: a
        }), console.log("#fixed height", r, n, a)
      }))
    },
    getShopEvaluationInfo: function() {
      return this.selectComponent("#orderComment")._getShopEvaluationInfo()
    },
    getBuyerEvaluationInfos: function() {
      var e = this;
      return this.data.showProductComment ? this.data.productCommentInfo.map((function(t, o) {
        return e.selectComponent("#productComment_" + o)._getBuyerEvaluationInfos()
      })) : []
    },
    getBuyerEvaluateReq: function() {
      var e = this.getBuyerEvaluationInfos().filter((function(e) {
          return e.content.trim() || e.imgUrl.length
        })),
        t = this.data.orderCommentInfo.orderId;
      return this.data.showOrderComment ? {
        orderId: t,
        shopEvaluationInfo: this.getShopEvaluationInfo(),
        buyerEvaluationInfos: e,
        realWxaproductAppid: this.data.realAppid
      } : {
        orderId: t,
        buyerEvaluationInfos: e,
        realWxaproductAppid: this.data.realAppid
      }
    },
    _checkSubmitBtnStatus: function() {
      if (this.data.showOrderComment) return this.data.orderScore;
      var e = this.getBuyerEvaluationInfos();
      return console.log("buyerEvaluationInfos", e), 0 !== e.filter((function(e) {
        return e.content.trim() || e.imgUrl.length
      })).length
    },
    _tipsUnableComment: function() {
      wx.showToast({
        title: "售后流程中的商品暂不支持评价",
        icon: "none",
        duration: 2e3
      });
      var e = setTimeout((function() {
        clearTimeout(e), wx.navigateBack()
      }), 2e3)
    }
  }
});
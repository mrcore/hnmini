var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, a = 1, r = arguments.length; a < r; a++)
        for (var n in t = arguments[a]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, a, r) {
    return new(a || (a = Promise))((function(n, o) {
      function i(e) {
        try {
          d(r.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          d(r.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function d(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
          e(t)
        }))).then(i, s)
      }
      d((r = r.apply(e, t || [])).next())
    }))
  },
  a = function(e, t) {
    var a, r, n, o, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function s(o) {
      return function(s) {
        return function(o) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (a = 1, r && (n = 2 & o[0] ? r.return : o[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, o[1])).done) return n;
            switch (r = 0, n && (o = [2 & o[0], n.value]), o[0]) {
              case 0:
              case 1:
                n = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, r = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!n || o[1] > n[0] && o[1] < n[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < n[1]) {
                  i.label = n[1], n = o;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(o);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], r = 0
          } finally {
            a = n = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/cgi"),
  n = require("./refundConfig"),
  o = require("./amountCtrl"),
  i = require("../../enums/OrderTypeEnum"),
  s = require("../../libs/reporter"),
  d = require("../../behaviors/commonBehavior"),
  u = require("../../libs/wxReport/index"),
  c = require("../../libs/wxReport/constant"),
  l = require("../../libs/wxReport/refund/index"),
  p = new o.default;
Component({
  options: {
    pureDataPattern: /^_/
  },
  behaviors: [d.default],
  data: {
    navbar: {
      title: "仅退款",
      left: {
        text: "取消",
        css: "no-border"
      }
    },
    _baseInfo: {},
    _productBaseInfo: {},
    details: {
      num: 0,
      desc: "",
      receiveProduct: 0,
      telNumber: ""
    },
    openId: "",
    maxAmount: 0,
    maxAmountYuan: "",
    productInfo: {},
    refundType: 0,
    refundReason: 0,
    refundReasonText: "请选择",
    receiveProductText: "请选择",
    refundTypeText: "请选择",
    canEditAmount: !1,
    _isUpdate: !1,
    reasonList: [],
    submitLoading: !1,
    submitBtnDisabled: !0,
    submitErrMsg: "",
    amountDetails: {
      amount: 0,
      amountYuan: "",
      maxAmount: 0,
      maxAmountYuan: "",
      errMsg: ""
    },
    phoneNumberText: "",
    _pageName: "addRefund",
    uniqueId: Date.now() + "",
    realAppid: ""
  },
  observers: {
    refundType: function(e) {
      var t = "",
        a = n.RefundType.find((function(t) {
          return t.id === e
        }));
      t = a ? a.text : "请选择", this.setData({
        refundTypeText: t
      })
    }
  },
  methods: {
    onLoad: function() {
      var e, r = this;
      this._setOpenId();
      var n = function(e) {
          return t(r, void 0, void 0, (function() {
            var t, r, n;
            return a(this, (function(a) {
              switch (a.label) {
                case 0:
                  return console.log("initData", e, "data.details", e.details), t = this.data.details, e.isUpdate ? e.details ? (t = e.details, r = this._checkCanEditAmount(e.orderStatus, e.refundType, t.receiveProduct, e.orderType), p.initAmount(null === (n = e.refundInfo) || void 0 === n ? void 0 : n.amount), this.setData({
                    _isUpdate: e.isUpdate,
                    _productBaseInfo: e.productBaseInfo,
                    _baseInfo: e.orderBaseInfo,
                    "navbar.title": 1 === e.refundType ? "仅退款" : "退货退款",
                    productInfo: e.productDetail,
                    refundType: e.refundType,
                    details: t,
                    amountDetails: p.details,
                    canEditAmount: r,
                    submitBtnDisabled: !1,
                    phoneNumberText: e.phoneNumber,
                    realAppid: e.realAppid
                  }), [4, this.getMaxAfterSaleAmount()]) : [3, 2] : [3, 3];
                case 1:
                  a.sent(), this.initRefundReason(), this._updateRefundReason(e.reason), this._updateReceiveStatus(t.receiveProduct, !0), a.label = 2;
                case 2:
                  return [3, 4];
                case 3:
                  t.num = e.productBaseInfo.count, t.receiveProduct = e.receiveStatus, t.telNumber = e.phoneNumber, r = this._checkCanEditAmount(e.orderStatus, e.refundType, t.receiveProduct, e.orderType), this._updateReceiveStatus(t.receiveProduct, !0), this.setData({
                    _isUpdate: e.isUpdate,
                    _productBaseInfo: e.productBaseInfo,
                    _baseInfo: e.orderBaseInfo,
                    "navbar.title": 1 === e.refundType ? "仅退款" : "退货退款",
                    productInfo: e.productDetail,
                    refundType: e.refundType,
                    details: t,
                    canEditAmount: r,
                    phoneNumberText: e.phoneNumber,
                    realAppid: e.realAppid
                  }), a.label = 4;
                case 4:
                  return console.log("data", this.data), this.getMaxAfterSaleAmount(), [2]
              }
            }))
          }))
        },
        o = wx.getEnterOptionsSync(),
        i = (null === (e = null == o ? void 0 : o.referrerInfo) || void 0 === e ? void 0 : e.extraData) || {};
      if (console.log("launchExtraData", o), i.navigateMiniProgramMsg) {
        var s = i.navigateMiniProgramMsg,
          d = s.path,
          u = s.method,
          c = s.data;
        "pages/addRefund/addRefund" === d && "init" === u && n(c)
      }
      var l = this.getOpenerEventChannel();
      l.on && l.on("init", n)
    },
    initUniqueId: function() {
      var e = (new Date).getTime() / 3e3;
      return e = parseInt(e, 10) + "", console.log("openId", this.data.openId, "uniqueId", this.data.openId + "_" + e), this.data.openId + "_" + e
    },
    getMaxAfterSaleAmount: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, n, o, i, d, u, c, l, f;
        return a(this, (function(a) {
          switch (a.label) {
            case 0:
              return a.trys.push([0, 2, , 3]), e = this.data._productBaseInfo, t = e.productId, n = e.skuId, o = e.count, i = this.data._baseInfo.afterSaleOrderId, d = void 0 === i ? "" : i, u = {
                orderId: this.data._baseInfo.originOrderId,
                productId: t,
                skuId: n,
                cnt: o,
                realWxaproductAppid: this.data.realAppid
              }, d && (u.aftersaleOrderId = Number(d)), [4, r.default.getMaxAfterSaleAmount(u)];
            case 1:
              return 0 !== (c = a.sent()).baseResp.errcode ? (wx.showToast({
                title: c.baseResp.errmsg || "获取最大可退款金额异常,errcode:" + c.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "getMaxAfterSaleAmountError",
                key: "errcode",
                detail: {
                  query: u,
                  resp: c
                }
              }), s.reporter.send()) : (l = c.amount, p.initMaxAmount(l, this.data._isUpdate), console.log("amountCtrl.details", p.details), this.setData({
                amountDetails: p.details
              })), [3, 3];
            case 2:
              return f = a.sent(), console.log("getMaxAfterSaleAmount123", f), wx.showToast({
                title: "获取最大可退款金额异常",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "getMaxAfterSaleAmountError",
                key: "catchError",
                detail: {
                  error: f
                }
              }), s.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    genAfterSaleOrder: function() {
      return t(this, void 0, void 0, (function() {
        var t, n, o, i, d, u, c, l, p, f;
        return a(this, (function(a) {
          switch (a.label) {
            case 0:
              if (t = this.data, n = t.uniqueId, o = void 0 === n ? "" : n, i = t.realAppid, d = void 0 === i ? "" : i, this.data.submitLoading) return [2];
              a.label = 1;
            case 1:
              return a.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), u = {
                originalOrderId: this.data._baseInfo.originOrderId,
                productInfo: {
                  afterSaleProductInfos: this.data._productBaseInfo
                },
                details: this.data.details,
                refundInfo: {
                  amount: this.data.amountDetails.amount
                },
                reason: this.data.refundReason,
                type: this.data.refundType
              }, wx.hideLoading(), (c = JSON.parse(JSON.stringify(u))).details.proveImgs && (l = c.details.proveImgs).length > 0 && (c.details.proveImgs = this._processProveImgs(l)), console.log("sendData", c), [4, r.default.genAfterSaleOrder({
                afterSaleOrder: c,
                uniqueId: o,
                realWxaproductAppid: d
              })];
            case 2:
              return 0 !== (p = a.sent()).baseResp.errcode ? (wx.showToast({
                title: p.baseResp.errmsg || "生成售后单失败,errcode:" + p.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), this.setData({
                submitLoading: !1
              }), s.reporter.addReport({
                event_name: "genAfterSaleOrderError",
                key: "errcode",
                detail: {
                  baseInfo: c,
                  resp: p
                }
              }), s.reporter.send()) : (wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 1e3,
                success: function() {
                  wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + p.orderId + "&realAppid=" + d
                  })
                }
              }), this._wxReporOrder(e(e({}, u), {
                orderId: p.orderId
              }))), [3, 4];
            case 3:
              return f = a.sent(), wx.hideLoading(), this.setData({
                submitLoading: !1
              }), wx.showToast({
                title: "提交失败,请稍后重试",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "genAfterSaleOrderError",
                key: "catchError",
                detail: {
                  error: f
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    updateAfterSaleOrder: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, n, o, i, d = this;
        return a(this, (function(a) {
          switch (a.label) {
            case 0:
              if (this.data.submitLoading) return [2];
              a.label = 1;
            case 1:
              return a.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), e = {
                orderId: this.data._baseInfo.afterSaleOrderId,
                originalOrderId: this.data._baseInfo.originOrderId,
                details: this.data.details,
                refundInfo: {
                  amount: this.data.amountDetails.amount
                },
                reason: this.data.refundReason,
                realWxaproductAppid: this.data.realAppid
              }, wx.hideLoading(), (t = JSON.parse(JSON.stringify(e))).details.proveImgs && (n = t.details.proveImgs).length > 0 && (t.details.proveImgs = this._processProveImgs(n)), console.log("sendData", t), [4, r.default.updateAfterSaleOrder({
                afterSaleOrder: t,
                realWxaproductAppid: this.data.realAppid
              })];
            case 2:
              return 0 !== (o = a.sent()).baseResp.errcode ? (wx.showToast({
                title: o.baseResp.errmsg || "修改申请失败,errcode:" + o.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), this.setData({
                submitLoading: !1
              }), s.reporter.addReport({
                event_name: "updateAfterSaleOrderError",
                key: "errcode",
                detail: {
                  baseInfo: t,
                  resp: o
                }
              }), s.reporter.send()) : wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 1e3,
                success: function() {
                  wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + d.data._baseInfo.afterSaleOrderId + "&realAppid=" + d.data.realAppid
                  })
                }
              }), [3, 4];
            case 3:
              return i = a.sent(), wx.hideLoading(), this.setData({
                submitLoading: !1
              }), wx.showToast({
                title: "提交失败",
                icon: "none",
                duration: 2e3
              }), s.reporter.addReport({
                event_name: "updateAfterSaleOrderError",
                key: "catchError",
                detail: {
                  error: i
                }
              }), s.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onUpdatePicList: function(e) {
      var t = e.detail.list;
      console.log("onUpdatePicList", t), this.setData({
        "details.proveImgs": t
      })
    },
    onBlurPhoneInput: function(e) {
      var t = e.detail.value;
      this.setData({
        phoneNumberText: t,
        "details.telNumber": t
      }), this._updateSubmitBtnStatus()
    },
    onBlurAmountInput: function(e) {
      console.log("onBlurAmountInput", e);
      var t = e.detail.value;
      p.checkAmount(t), this.setData({
        amountDetails: p.details
      }), this._updateSubmitBtnStatus()
    },
    onProductCntChange: function(e) {
      var t = e.detail.count;
      this.setData({
        "details.num": t
      })
    },
    onTapSubmitBtn: function() {
      var e = this._checkForm();
      e.length > 0 ? this.setData({
        submitErrMsg: e[0],
        submitBtnDisabled: !0
      }) : this.data._isUpdate ? this.updateAfterSaleOrder() : this.genAfterSaleOrder()
    },
    onTapChangeProductStatus: function() {
      this.setData({
        productStatusDialog: {
          open: !0,
          title: "选择货品状态",
          list: n.ReceiveStatus
        }
      })
    },
    initRefundReason: function() {
      var e = this._getRefundReason();
      this.setData({
        reasonList: e
      })
    },
    onTapChangeRefundReason: function() {
      var e = this._getRefundReason();
      this.setData({
        reasonList: e,
        refundReasonDialog: {
          open: !0,
          title: "选择退款原因",
          list: e
        }
      })
    },
    selectRefundReason: function(e) {
      var t = e.detail.selectedValue;
      this._updateRefundReason(t)
    },
    selectProductStatus: function(e) {
      var t = e.detail.selectedValue;
      this._updateReceiveStatus(t)
    },
    onInputRefundDesc: function(e) {
      var t = e.detail.value;
      t.length > 500 || (this.setData({
        "details.desc": t
      }), this._updateSubmitBtnStatus())
    },
    _checkForm: function() {
      var e = [];
      return this.data.refundReason || e.push("请选择原因"), this.data.details.desc.length > 500 && e.push("描述字数不得超过500字"), this.data.details.desc.length > 500 && e.push("描述字数不得超过500字"), this.data.phoneNumberText || e.push("请输入联系电话"), /^\d+$/.test(this.data.phoneNumberText) || e.push("请输入正确的联系电话"), p.checkAmount(this.data.amountDetails.amountYuan), p.details.isErr && e.push(p.details.errMsg), e
    },
    _updateSubmitBtnStatus: function() {
      var e = this._checkForm();
      e.length > 0 ? this.setData({
        submitErrMsg: e[0],
        submitBtnDisabled: !0
      }) : this.setData({
        submitErrMsg: "",
        submitBtnDisabled: !1
      })
    },
    _processProveImgs: function(e) {
      var t = [];
      return e.forEach((function(e) {
        e.mediaId && (e.url.indexOf("open.weixin.qq.com") > 1 ? t.push(e) : t.push({
          mediaId: e.mediaId
        }))
      })), t
    },
    _checkCanEditAmount: function(e, t, a, r) {
      var n = !1;
      return e < 100 ? (n = 2 === t, 2 === t && (n = !0), 1 === t && (n = 2 === a)) : (2 === t && (n = !0), 1 === t && (n = 2 === a), Number(r) === Number(i.default.ORDER_TYPE_COUPON_CODE) && (n = !0)), n
    },
    _getRefundReason: function() {
      var e = this.data.refundType,
        t = this.data.details.receiveProduct;
      return 1 === e && 0 === t ? n.RefundReason : n.ReturnReason
    },
    _updateReceiveStatus: function(e, t) {
      void 0 === t && (t = !1);
      var a = Number(e),
        r = n.ReceiveStatus.find((function(e) {
          return e.id === a
        }));
      r && (t && this.setData({
        "details.receiveProduct": a,
        receiveProductText: r.text,
        "productStatusDialog.open": !1
      }), this.data.details.receiveProduct !== a && this.setData({
        "details.receiveProduct": a,
        receiveProductText: r.text,
        refundReason: 0,
        refundReasonText: "请选择",
        "productStatusDialog.open": !1
      }))
    },
    _updateRefundReason: function(e) {
      var t = Number(e),
        a = this.data.reasonList.find((function(e) {
          return e.id === t
        }));
      a && (this.setData({
        refundReason: t,
        refundReasonText: a.text,
        "refundReasonDialog.open": !1
      }), this._updateSubmitBtnStatus())
    },
    _setOpenId: function() {
      try {
        var e = this;
        wx.operateWXData({
          apiName: "ProductMinor",
          reqData: {
            method: "GetUserCenter"
          },
          success: function(t) {
            if (console.log("openid success", t.respData), t.respData) {
              var a = JSON.parse(t.respData.data);
              e.data.openId = a.user_info.openid;
              var r = e.initUniqueId();
              e.setData({
                uniqueId: r
              })
            }
          },
          fail: function(e) {
            console.debug("[cube-reporter] get openid fail, res:", e)
          }
        })
      } catch (e) {
        console.error("[cube-reporter] set openid error, error:", e)
      }
    },
    _wxReporOrder: function(t) {
      try {
        u.default(c.default.EVENT_NAME.WXDATA_REFUND, e({}, l.default.getBaseRefundInfo(t, this.data.productInfo)))
      } catch (e) {
        console.log(e.message)
      }
    }
  }
});
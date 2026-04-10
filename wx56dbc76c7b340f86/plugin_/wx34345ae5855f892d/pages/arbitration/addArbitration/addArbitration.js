var e = function(e, t, a, n) {
    return new(a || (a = Promise))((function(r, o) {
      function i(e) {
        try {
          u(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          u(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
          e(t)
        }))).then(i, s)
      }
      u((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var a, n, r, o, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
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
            if (a = 1, n && (r = 2 & o[0] ? n.return : o[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, o[1])).done) return r;
            switch (n = 0, r && (o = [2 & o[0], r.value]), o[0]) {
              case 0:
              case 1:
                r = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, n = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!r || o[1] > r[0] && o[1] < r[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < r[1]) {
                  i.label = r[1], r = o;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(o);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], n = 0
          } finally {
            a = r = 0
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
var a = require("../../../libs/cgi"),
  n = require("../../addRefund/refundConfig"),
  r = require("../../addRefund/amountCtrl"),
  o = require("../../../libs/reporter"),
  i = require("../../../behaviors/commonBehavior"),
  s = new r.default;
Component({
  options: {
    pureDataPattern: /^_/
  },
  behaviors: [i.default],
  data: {
    navbar: {
      title: "客服介入",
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
    allowComplaintType: 0,
    phoneNumberText: "",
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
      var a = this;
      this._setOpenId();
      var n = this.getOpenerEventChannel();
      n.on && n.on("init", (function(n) {
        return e(a, void 0, void 0, (function() {
          var e, a, r;
          return t(this, (function(t) {
            switch (t.label) {
              case 0:
                return console.log("initData", n), e = "退款" === n.refundType ? 1 : 2, a = this._checkCanEditAmount(n.status, e, n.details.receiveProduct), s.initAmount(null === (r = n.refundInfo) || void 0 === r ? void 0 : r.amount), this.setData({
                  productInfo: n.refundProductInfo,
                  _productBaseInfo: n._productBaseInfo,
                  amountDetails: s.details,
                  canEditAmount: a,
                  details: n.details,
                  refundType: e,
                  receiveProduct: n.receiveProduct,
                  refundReasonText: n.reasonText,
                  receiveProductText: n.receiveProductText,
                  refundReason: n.reason,
                  allowComplaintType: n.allowComplaintType,
                  _baseInfo: {
                    originOrderId: n.originalOrderId,
                    afterSaleOrderId: n.orderId
                  },
                  phoneNumberText: n.details.telNumber,
                  realAppid: n.realAppid
                }), [4, this.getMaxAfterSaleAmount()];
              case 1:
                return t.sent(), this.initRefundReason(), this._updateRefundReason(n.reason), this._updateReceiveStatus(n.details.receiveProduct, !0), [2]
            }
          }))
        }))
      }))
    },
    onBlurPhoneInput: function(e) {
      var t = e.detail.value;
      this.setData({
        phoneNumberText: t,
        "details.telNumber": t
      }), this._updateSubmitBtnStatus()
    },
    getMaxAfterSaleAmount: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, r, i, u, d, c, l;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), e = this.data.productInfo, n = e.productId, r = e.skuId, i = e.productCnt, u = {
                orderId: String(this.data._baseInfo.originOrderId),
                productId: null == n ? void 0 : n.toString(),
                skuId: null == r ? void 0 : r.toString(),
                cnt: i,
                realWxaproductAppid: this.data.realAppid
              }, [4, a.default.getMaxAfterSaleAmount(u)];
            case 1:
              return 0 !== (d = t.sent()).baseResp.errcode ? (wx.showToast({
                title: d.baseResp.errmsg || "获取最大可退款金额异常,errcode:" + d.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), o.reporter.addReport({
                event_name: "getMaxAfterSaleAmountError",
                key: "errcode",
                detail: {
                  query: u,
                  resp: d
                }
              }), o.reporter.send()) : (c = d.amount, s.initMaxAmount(c, this.data._isUpdate), console.log("amountCtrl.details", s.details), this.setData({
                amountDetails: s.details
              })), [3, 3];
            case 2:
              return l = t.sent(), wx.showToast({
                title: "获取最大可退款金额异常",
                icon: "none",
                duration: 2e3
              }), o.reporter.addReport({
                event_name: "getMaxAfterSaleAmountError",
                key: "catchError",
                detail: {
                  error: l
                }
              }), o.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onUpdatePicList: function(e) {
      var t = e.detail.list;
      this.setData({
        "details.proveImgs": t
      }), this._updateSubmitBtnStatus()
    },
    onBlurAmountInput: function(e) {
      console.log("onBlurAmountInput", e);
      var t = e.detail.value;
      s.checkAmount(t), this.setData({
        amountDetails: s.details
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
      }) : this.genComplaint()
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
    genComplaint: function() {
      var n;
      return e(this, void 0, void 0, (function() {
        var e, r, o, i, s;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (this.data.submitLoading) return [2];
              t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), this.setData({
                submitLoading: !0
              }), wx.showLoading({
                title: "操作中"
              }), e = {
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
              }, (r = JSON.parse(JSON.stringify(e))).details.proveImgs && (o = r.details.proveImgs).length > 0 && (r.details.proveImgs = this._processProveImgs(o, "refund")), console.log("sendData", r), i = {
                type: this.data.allowComplaintType,
                orderId: null === (n = this.data._baseInfo.originOrderId) || void 0 === n ? void 0 : n.toString(),
                afterSaleOrderId: this.data._baseInfo.afterSaleOrderId,
                afterSaleOrder: r,
                customerMaterial: {
                  content: this.data.details.desc,
                  mediaIdList: this._processProveImgs(r.details.proveImgs, "complaint"),
                  time: Date.now()
                },
                realWxaproductAppid: this.data.realAppid
              }, console.log("sendData", i), [4, a.default.addComplaint(i)];
            case 2:
              return s = t.sent(), wx.hideLoading(), 0 !== s.baseResp.errcode ? (wx.showToast({
                title: s.baseResp.errmsg || "生成售后单失败,errcode:" + s.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), this.setData({
                submitLoading: !1
              })) : wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 1e3,
                success: function() {
                  wx.navigateBack()
                }
              }), [3, 4];
            case 3:
              return t.sent(), wx.hideLoading(), this.setData({
                submitLoading: !1
              }), wx.showToast({
                title: "提交失败,请稍后重试",
                icon: "none",
                duration: 2e3
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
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
      this.setData({
        "details.desc": t.substring(0, 500)
      }), this._updateSubmitBtnStatus()
    },
    _checkForm: function() {
      var e = [];
      return this.data.refundReason || e.push("请选择原因"), this.data.details.desc.length < 20 && e.push("原因不少于20字"), this.data.details.desc.length > 500 && e.push("描述字数不得超过500字"), s.checkAmount(this.data.amountDetails.amountYuan), s.details.isErr && e.push(s.details.errMsg), this.data.phoneNumberText || e.push("请输入联系电话"), /^\d+$/.test(this.data.phoneNumberText) || e.push("请输入正确的联系电话"), this.data.details.proveImgs && this.data.details.proveImgs.length || e.push("证据截图不少于两张"), this.data.details.proveImgs && this.data.details.proveImgs.length < 2 && e.push("证据截图不少于两张"), e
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
    _processProveImgs: function(e, t) {
      var a = [];
      return "refund" === t ? e.forEach((function(e) {
        e.mediaId && (e.url.indexOf("open.weixin.qq.com") > 1 ? a.push(e) : a.push({
          mediaId: e.mediaId
        }))
      })) : "complaint" === t && e.forEach((function(e) {
        e.mediaId && a.push(e.mediaId)
      })), a
    },
    _checkCanEditAmount: function(e, t, a) {
      var n = !1;
      return e < 100 ? (n = 2 === t, 2 === t && (n = !0), 1 === t && (n = 2 === a)) : (2 === t && (n = !0), 1 === t && (n = 2 === a)), n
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
              e.data.openId = a.user_info.openid
            }
          },
          fail: function(e) {
            console.debug("[cube-reporter] get openid fail, res:", e)
          }
        })
      } catch (e) {
        console.error("[cube-reporter] set openid error, error:", e)
      }
    }
  }
});
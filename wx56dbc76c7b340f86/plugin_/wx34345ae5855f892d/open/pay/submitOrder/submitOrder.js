var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, n = arguments.length; r < n; r++)
        for (var i in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, n) {
    return new(r || (r = Promise))((function(i, o) {
      function s(e) {
        try {
          u(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function a(e) {
        try {
          u(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(s, a)
      }
      u((n = n.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, n, i, o, s = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function a(o) {
      return function(a) {
        return function(o) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, n && (i = 2 & o[0] ? n.return : o[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, o[1])).done) return i;
            switch (n = 0, i && (o = [2 & o[0], i.value]), o[0]) {
              case 0:
              case 1:
                i = o;
                break;
              case 4:
                return s.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                s.label++, n = o[1], o = [0];
                continue;
              case 7:
                o = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(i = s.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  s = 0;
                  continue
                }
                if (3 === o[0] && (!i || o[1] > i[0] && o[1] < i[3])) {
                  s.label = o[1];
                  break
                }
                if (6 === o[0] && s.label < i[1]) {
                  s.label = i[1], i = o;
                  break
                }
                if (i && s.label < i[2]) {
                  s.label = i[2], s.ops.push(o);
                  break
                }
                i[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            o = t.call(e, s)
          } catch (e) {
            o = [6, e], n = 0
          } finally {
            r = i = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../../libs/cgi"),
  i = require("../../../enums/ProductTypeEnum"),
  o = require("../../../logic/payOrder/model/express"),
  s = require("../../../libs/logger/index"),
  a = require("../../../libs/reporter"),
  u = require("../helper/genProcessId"),
  d = require("../enums/submitOrderStatus");
Component({
  behaviors: ["wx://component-export"],
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _genOrderReqLocked: !1,
    _processId: "",
    _genOrderStatus: d.GenOrderStatus.INIT,
    _submitOrderStatus: d.SubmitOrderStatus.INIT,
    _jumpStatus: d.JumpStatus.INIT,
    btnDisabled: !1,
    rightOrder: void 0,
    isCouponProduct: !1,
    payParams: null,
    orderId: 0
  },
  properties: {
    shopAppId: {
      type: String
    },
    products: {
      type: Array,
      value: []
    },
    phoneNumber: {
      type: Number
    },
    btnStyle: {
      type: Object
    },
    productType: {
      type: Number
    }
  },
  observers: {},
  lifetimes: {
    created: function() {},
    attached: function() {
      console.log("attached")
    },
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    handleTapSubmitOrderBtn: function() {
      if (!this.data.btnDisabled) {
        var e = this.data;
        console.log("handleTapSubmitOrderBtn params", e);
        var t = e.products,
          r = e.shopAppId || "",
          n = e.productType || 0,
          o = u.default(r);
        if (this.setData({
            _processId: o,
            btnDisabled: !0,
            payParams: {
              products: t,
              shopAppId: r,
              productType: n,
              phoneNumber: this.data.phoneNumber,
              _genOrderStatus: d.GenOrderStatus.INIT,
              _submitOrderStatus: d.SubmitOrderStatus.INIT,
              _jumpStatus: d.JumpStatus.INIT
            }
          }), a.reporter.addReport({
            event_name: "openPaySubmitOrderStart",
            key: r,
            ext_key: o,
            ext_key2: "" + n,
            detail: e
          }), a.reporter.send(), n)
          if (r) {
            if (this._checkProductInfo(t)) {
              n === i.default.Default && this.checkExpressMethod();
              var c = this._getGenOrderBaseQuery();
              this.genOrder(c)
            }
          } else s.default.error("missing field shopAppId");
        else s.default.error("missing field productType")
      }
    },
    _triggerCompleteEvent: function(t) {
      this.setData({
        btnDisabled: !1
      });
      var r = this.data._jumpStatus,
        n = this.data._submitOrderStatus,
        i = this.data._genOrderStatus,
        o = n === d.SubmitOrderStatus.SUC ? "success" : "fail",
        u = {
          result: o,
          params: this.data.payParams,
          code: t && t.errcode || 0,
          msg: t && t.errmsg || "",
          detail: e({
            statusCode: [i, n, r],
            orderId: "success" === o ? this.data.orderId : 0
          }, t)
        };
      a.reporter.addReport({
        event_name: "openPaySubmitOrderStartComplete",
        key: o,
        ext_key: this.data._processId,
        ext_key2: "" + n,
        ext_key3: "" + r,
        detail: u
      }), a.reporter.send(), s.default.log("component<minishop-order-create> trigger_complete_event,", u), this.triggerEvent("complete", u)
    },
    checkExpressMethod: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, o.default()];
            case 1:
              return 0 === e.sent().length && this._showToast("获取运费信息失败，请稍后重试"), [2]
          }
        }))
      }))
    },
    _checkProductInfo: function(e) {
      return !!e || (s.default.error("missing field products"), !1)
    },
    _getGenOrderBaseQuery: function() {
      return {
        productInfos: this.data.products,
        isUseCoupon: !1,
        checkPayMchid: !0,
        autoReceive: !1,
        couponMode: 2,
        isInsuranceBuy: !1,
        realAppid: this.data.shopAppId
      }
    },
    showLoading: function(e) {
      void 0 === e && (e = ""), wx.showLoading({
        title: e
      })
    },
    genOrder: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, i, o, s, a = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.data._genOrderReqLocked) return [2];
              this.setData({
                _genOrderLocked: !0
              }), this.showLoading(), r.label = 1;
            case 1:
              return r.trys.push([1, 3, , 4]), [4, n.default.genOrder(e)];
            case 2:
              return t = r.sent(), this._resetGenOrderReq(), 0 === t.errcode ? (i = t.rightOrder, o = !!(null == i ? void 0 : i.orderInfo.orderCouponcodeInfo), this.setData({
                _genOrderStatus: d.GenOrderStatus.SUC,
                isCouponProduct: o,
                rightOrder: t.rightOrder
              }, (function() {
                a.handleSubmitOrder()
              }))) : this.setData({
                _genOrderStatus: d.GenOrderStatus.FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE
              }, (function() {
                a._triggerCompleteEvent({
                  errcode: t.errcode,
                  errmsg: t.errmsg
                })
              })), [3, 4];
            case 3:
              return s = r.sent(), this.setData({
                _genOrderStatus: d.GenOrderStatus.FAIL_GET_DATA_ERROR
              }, (function() {
                a._triggerCompleteEvent({
                  err: s
                })
              })), this._resetGenOrderReq(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    realSubmitOrder: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, i, o, s = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), this.showLoading(), [4, n.default.submitOrder(e)];
            case 1:
              return t = r.sent(), wx.hideLoading(), 0 === t.errcode && t.orderId ? (i = t.orderId, this.setData({
                _submitOrderStatus: d.SubmitOrderStatus.SUC,
                orderId: i
              }), this._jumpToMiniShop(i)) : this.setData({
                _submitOrderStatus: d.SubmitOrderStatus.FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE
              }, (function() {
                s._triggerCompleteEvent({
                  errcode: t.errcode,
                  errmsg: t.errmsg
                })
              })), [3, 3];
            case 2:
              return o = r.sent(), this.setData({
                _submitOrderStatus: d.SubmitOrderStatus.FAIL_GET_DATA_ERROR
              }, (function() {
                s._triggerCompleteEvent({
                  err: o
                })
              })), wx.hideLoading(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _resetGenOrderReq: function() {
      this.setData({
        _genOrderLocked: !1
      }), wx.hideLoading()
    },
    _getSubmitOrderQuery: function() {
      var e;
      return t(this, void 0, void 0, (function() {
        var t, n;
        return r(this, (function(r) {
          return t = null === (e = this.data.rightOrder) || void 0 === e ? void 0 : e.orderInfo, n = {
            order: {
              orderInfo: t
            },
            fromShoppingCart: !1,
            realAppid: this.data.shopAppId
          }, (null == t ? void 0 : t.orderCouponcodeInfo) && (t.orderCouponcodeInfo.phoneNumber = "" + this.data.phoneNumber), [2, n]
        }))
      }))
    },
    handleSubmitOrder: function() {
      return t(this, void 0, void 0, (function() {
        var e;
        return r(this, (function(t) {
          switch (t.label) {
            case 0:
              return this._checkCanSubmit() ? [4, this._getSubmitOrderQuery()] : (this.setData({
                btnDisabled: !1
              }), [2]);
            case 1:
              return e = t.sent(), this.realSubmitOrder(e), [2]
          }
        }))
      }))
    },
    _checkCanSubmit: function() {
      var e = !0;
      return this.data.isCouponProduct && (/^[0-9]{11}$/.test("" + this.data.phoneNumber) || (this._showToast("请填写有效的预留电话"), e = !1)), e
    },
    _showToast: function(e, t) {
      void 0 === t && (t = 2e3), wx.showToast({
        title: e,
        icon: "none",
        duration: t
      })
    },
    getUniqueID: function() {
      return t(this, void 0, void 0, (function() {
        var e;
        return r(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, n.default.getUniqueID()];
            case 1:
              return 0 === (e = t.sent()).errcode && e.stringSeqNo ? [2, e.stringSeqNo] : [2, ""]
          }
        }))
      }))
    },
    _jumpToMiniShop: function(e) {
      var t = this.data.shopAppId,
        r = {
          realAppid: this.data.shopAppId,
          orderId: e,
          source: "openPay",
          _processId: this.data._processId
        },
        n = this;
      wx.navigateToMiniProgramDirectly({
        appId: t,
        path: "__plugin__/wx34345ae5855f892d/open/pay/payOrder/payOrder",
        extraData: r,
        success: function(e) {
          s.default.log("navigateToMiniProgram: " + t + " success", e), n._handleJumpResult(r, "success", e)
        },
        fail: function(e) {
          s.default.error("navigateToMiniProgram: " + t + " fail", e), n._handleJumpResult(r, "fail", e)
        },
        complete: function() {}
      })
    },
    _handleJumpResult: function(e, t, r) {
      var n = this,
        i = "success" === t ? d.JumpStatus.SUC : d.JumpStatus.FAIL;
      this.setData({
        _jumpStatus: i
      }, (function() {
        n._triggerCompleteEvent({
          naviToMiniShopResult: t,
          naviToMiniShopDetail: r
        })
      })), a.reporter.addReport({
        event_name: "openPayJumpToMiniProgram",
        key: this.data.shopAppId,
        ext_key: this.data._processId,
        ext_key2: t,
        detail: {
          data: e,
          jumpResp: r
        }
      }), a.reporter.send()
    }
  }
});
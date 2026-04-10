require("../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../@babel/runtime/helpers/typeof"),
  t = function() {
    return (t = Object.assign || function(e) {
      for (var t, r = 1, o = arguments.length; r < o; r++)
        for (var i in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, t, r, o) {
    return new(r || (r = Promise))((function(i, n) {
      function s(e) {
        try {
          u(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function a(e) {
        try {
          u(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function u(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(s, a)
      }
      u((o = o.apply(e, t || [])).next())
    }))
  },
  o = function(e, t) {
    var r, o, i, n, s = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function a(n) {
      return function(a) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, o && (i = 2 & n[0] ? o.return : n[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, n[1])).done) return i;
            switch (o = 0, i && (n = [2 & n[0], i.value]), n[0]) {
              case 0:
              case 1:
                i = n;
                break;
              case 4:
                return s.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                s.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(i = s.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  s = 0;
                  continue
                }
                if (3 === n[0] && (!i || n[1] > i[0] && n[1] < i[3])) {
                  s.label = n[1];
                  break
                }
                if (6 === n[0] && s.label < i[1]) {
                  s.label = i[1], i = n;
                  break
                }
                if (i && s.label < i[2]) {
                  s.label = i[2], s.ops.push(n);
                  break
                }
                i[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            n = t.call(e, s)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            r = i = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("number-precision"),
  n = require("../../libs/cgi"),
  s = require("../../libs/format"),
  a = require("./enum"),
  u = require("../../libs/reporter"),
  c = require("../../libs/logger/index"),
  d = require("./helpers/logger"),
  p = require("../../libs/request/productMinorRequest/cgi"),
  l = ["message", "code", "currentStepLevel"];
Component({
  behaviors: ["wx://component-export"],
  export: function() {
    return {
      submitOrder: this.submitOrder.bind(this)
    }
  },
  options: {
    pureDataPattern: /^_/
  },
  properties: {},
  data: {
    _locked: !1,
    _hasGoToPayMiniprogram: !1,
    _checkPermissonStatus: a.CheckPermissonStatus.INIT,
    _groupJoinStatus: a.GroupJoinStatus.INIT,
    _groupCompletedStatus: a.GroupCompletedStatus.INIT,
    _getOrderStatus: a.GetOrderStatus.INIT,
    _checkPermissioning: !1,
    orderId: "",
    userActivityId: "",
    shopInfo: {
      name: "",
      headImg: ""
    },
    activityType: 0,
    discountType: 0,
    oneStepActivityInfo: {},
    stepActivityInfo: [],
    products: [],
    showConfirmOrderDialog: !1,
    showFailTipsDialog: !1,
    showProductInfoDialog: !1,
    _submitingOrder: !1,
    _processid: 0,
    failDialogInfo: {
      title: "你的微信支付分暂未满足团购要求",
      desc: ""
    },
    contentHeight: 0,
    onLoading: !1
  },
  observers: {
    showConfirmOrderDialog: function(e) {
      e && (d.logEvent({
        widgetId: 0,
        pathtype: 1,
        action: 0
      }), d.logEvent({
        widgetId: 1,
        pathtype: 1,
        action: 0
      }), this.data.products.length > 1 && d.logEvent({
        widgetId: 2,
        pathtype: 1,
        action: 0
      }))
    },
    showProductInfoDialog: function(e) {
      e && d.logEvent({
        widgetId: 1,
        pathtype: 2,
        action: 0
      })
    }
  },
  lifetimes: {
    created: function() {
      this._getShopCenter()
    },
    attached: function() {
      console.log("attached")
    },
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {
      this.data._hasGoToPayMiniprogram && this._getPermisson()
    },
    hide: function() {},
    resize: function() {}
  },
  methods: {
    submitOrder: function(e) {
      if (this._isObject(e)) {
        var t = e.orderId,
          r = e.userActivityId;
        this._checkField("orderId", t) && this._checkField("userActivityId", r) && (d.setCurrentOrderId(t), this._init(t, r))
      } else c.default.error("请传入正确格式的参数")
    },
    _init: function(e, t) {
      var r = this,
        o = this._genProcessid(e);
      this.setData({
        orderId: e,
        userActivityId: t,
        _hasGoToPayMiniprogram: !1,
        _processid: o,
        _locked: !0,
        showConfirmOrderDialog: !1,
        showFailTipsDialog: !1,
        showProductInfoDialog: !1
      }, (function() {
        u.reporter.addReport({
          event_name: "groupbyComponentSubmitOrder",
          key: t,
          ext_key: e,
          ext_key2: o
        }), u.reporter.send(), r._getPermisson()
      }))
    },
    _genProcessid: function(e) {
      return e + ":" + (new Date).getTime() + ":" + Math.floor(1e4 * Math.random())
    },
    _isObject: function(t) {
      var r = e(t);
      return null != t && "object" === r
    },
    _checkField: function(e, t) {
      return t ? "string" == typeof t || (c.default.error(e + " must be a string"), !1) : (c.default.error("missing field " + e), !1)
    },
    _getShopCenter: function() {
      return r(this, void 0, void 0, (function() {
        var e, t;
        return o(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, p.GetShopCenter()];
            case 1:
              return 0 === (e = r.sent()).errcode && this.setData({
                "shopInfo.headImg": e.headImg,
                "shopInfo.name": e.name
              }), [3, 3];
            case 2:
              return t = r.sent(), console.log(t), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    _getPermisson: function() {
      var e = this;
      if (!this.data._checkPermissioning) {
        this.setData({
          _checkPermissioning: !0
        }), console.log("_checkPermissioning............", this.data._processid);
        var t = this._getQuery();
        try {
          this.setData({
            onLoading: !0
          }), n.default.getAuthorizeToken(t).then((function(t) {
            e.setData({
              onLoading: !1
            }), 0 === t.errcode ? (e.setData({
              _checkPermissonStatus: a.CheckPermissonStatus.SUC,
              _checkPermissioning: !1
            }), e._getOpenGroupBuyOrder()) : 1200007 === t.errcode ? e._handleNoPermisson(t) : e._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_GET_PEMISSON_DATA_ERROR_OUT_OFF_RANGE, {
              errcode: t.errcode,
              errmsg: t.errmsg
            })
          }), (function(t) {
            e.setData({
              onLoading: !1
            }), e._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_GET_PEMISSON_DATA_FAIL, t)
          }))
        } catch (e) {
          this.setData({
            onLoading: !1
          }), this._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_GET_PEMISSON_DATA_ERROR, {
            err: e
          })
        }
      }
    },
    _handleNoPermisson: function(e) {
      if (e.applyPermissionsToken) {
        var t = this,
          r = e.applyPermissionsToken;
        this.data._hasGoToPayMiniprogram ? t._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_APPLY_FAIL) : wx.showModal({
          title: "跳转提示",
          content: "请先进行支付分授权",
          success: function(e) {
            e.confirm ? t._applyPermissions(r) : e.cancel && (t._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_NAVI_USER_CANCEL, {
              errmsg: "user cancel"
            }), console.log("用户点击取消"))
          }
        })
      } else this._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_GET_PEMISSON_DATA_TOKEN_NOT_EXIST)
    },
    _handleGetPermissonFail: function(e, t) {
      var r = this;
      this.setData({
        _checkPermissonStatus: e,
        _checkPermissioning: !1
      }, (function() {
        r._triggerGroupByCompleteEvent(t)
      }))
    },
    handleCloseConfirmDialog: function() {
      d.logEvent({
        widgetId: 1,
        pathtype: 1,
        action: 1
      }), this._triggerGroupByCompleteEvent({
        msg: "user cancel"
      })
    },
    _triggerGroupByCompleteEvent: function(e) {
      var r = this.data._checkPermissonStatus === a.CheckPermissonStatus.SUC ? 1 : 0,
        o = this.data._groupJoinStatus === a.GroupJoinStatus.SUC ? 1 : 0,
        i = this.data._groupCompletedStatus === a.GroupCompletedStatus.SUC ? 1 : 0,
        n = o ? "success" : "fail",
        s = e ? t({}, this._processExtraData(e)) : {},
        d = {
          result: n,
          params: {
            orderId: this.data.orderId,
            userActivityId: this.data.userActivityId
          },
          code: e && e.errcode || 0,
          msg: e && e.errmsg || "",
          detail: t({
            checkPermissonStatus: r,
            groupJoinStatus: o,
            groupCompletedStatus: i,
            statusCode: [this.data._checkPermissonStatus, this.data._groupJoinStatus, this.data._groupCompletedStatus, this.data._getOrderStatus]
          }, s)
        };
      u.reporter.addReport({
        event_name: "groupbyComponentProcessComplete",
        key: n,
        err_code: s.errcode || 0,
        ext_key: "" + i,
        ext_key2: "" + r,
        ext_key3: "" + this.data._processid,
        detail: d
      }), u.reporter.send(), c.default.log("component<groupby-pay> trigger_complete_event,", d), this.triggerEvent("complete", d)
    },
    _processExtraData: function(e) {
      var t = {};
      return Object.keys(e).filter((function(e) {
        return l.includes(e)
      })).forEach((function(r) {
        t[r] = e[r]
      })), t
    },
    _applyPermissions: function(e) {
      console.log("applyPermissions");
      var t = this;
      wx.navigateToMiniProgramDirectly({
        appId: "wxd8f3793ea3b935b8",
        path: "pages/use/enable",
        extraData: {
          apply_permissions_token: e
        },
        success: function(e) {
          t.setData({
            _hasGoToPayMiniprogram: !0,
            _checkPermissioning: !1
          }), console.log("applyPermissions success", e)
        },
        fail: function(e) {
          console.error("navigate to pay miniprogram fail", e), t._handleGetPermissonFail(a.CheckPermissonStatus.FAIL_NAVI_PAY_FAIL, e)
        },
        complete: function() {}
      })
    },
    handleShowProductInfoDialog: function() {
      this.setData({
        showProductInfoDialog: !0
      }), d.logEvent({
        widgetId: 2,
        pathtype: 1,
        action: 1
      })
    },
    closeGoodInfo: function() {
      this.setData({
        showProductInfoDialog: !1
      }), d.logEvent({
        widgetId: 1,
        pathtype: 2,
        action: 1
      })
    },
    _getOpenGroupBuyOrder: function() {
      var e = this;
      this.setData({
        onLoading: !0
      });
      var t = this._getQuery();
      try {
        n.default.getOpenGroupBuyOrder(t).then((function(t) {
          if (e.setData({
              onLoading: !1
            }), 0 === t.errcode && t.orderInfo && t.activityInfo) {
            var r = e._getProductInfo(t.orderInfo);
            console.log("productInfo", r);
            var o = r.productCnts,
              i = r.products,
              n = t.activityInfo.activityType,
              s = t.activityInfo.stepGroupbuy,
              u = s.discountType,
              c = e._getFreightText(t.orderInfo),
              d = e._getOneStepActivityInfo(s),
              p = {
                discountType: u,
                stepList: e._getStepActivityInfo(s),
                firstStep: d
              };
            e.setData({
              discountType: u,
              products: i,
              productCnts: o,
              activityType: n,
              stepInfo: p,
              freightText: c,
              showConfirmOrderDialog: !0,
              _getOrderStatus: a.GetOrderStatus.SUC
            })
          } else e._handleGetOrderFail(a.GetOrderStatus.FAIL_GET_DATA_ERROR_OUT_OFF_RANGE, t)
        }), (function(t) {
          e._handleGetOrderFail(a.GetOrderStatus.FAIL_GET_DATA_FAIL, t)
        }))
      } catch (e) {
        this._handleGetOrderFail(a.GetOrderStatus.FAIL_GET_DATA_ERROR)
      }
    },
    _handleGetOrderFail: function(e, t) {
      var r = this;
      this.setData({
        onLoading: !1
      }), this.setData({
        _getOrderStatus: e
      }, (function() {
        r._triggerGroupByCompleteEvent(t)
      }))
    },
    _getFreightText: function(e) {
      var t = "",
        r = e.orderDetail.priceInfo;
      return r && r.freight && (t = s.normalizedPrice(r.freight)), t
    },
    _getStepActivityInfo: function(e) {
      var t = this,
        r = [],
        o = e.stepType,
        i = e.stepList,
        n = e.discountType;
      return i.forEach((function(e) {
        var i = "",
          u = "",
          c = s.normalizedPrice(e.stepPrice),
          d = e.stepLevel;
        n === a.DiscountType.DISCOUNT && e.stepDiscount ? (i = "(¥" + c + ")", u = t._clacDiscount(e.stepDiscount) + "折") : i = "¥" + c;
        var p = t._getStepQuatoDesc(o, e),
          l = p[0],
          h = p[1];
        r.push({
          stepPriceDesc: i,
          stepDiscountDesc: u,
          stepQuotaDesc: l,
          stepQuotaPrice: h,
          stepType: o,
          stepLevel: d
        })
      })), r
    },
    _clacDiscount: function(e) {
      return i.default.divide(parseFloat(e), 10)
    },
    _getStepQuatoDesc: function(e, t) {
      var r = t.stepQuota,
        o = "",
        i = "";
      switch (e) {
        case a.StepType.STEP_TYPE_COUNT:
          o = r + "人";
          break;
        case a.StepType.STEP_TYPE_PRODUCT_CNT:
          o = r + "件";
          break;
        case a.StepType.STEP_TYPE_AMOUNT:
          i = "¥" + s.normalizedPrice(r), o = "本团总额"
      }
      return [o, i]
    },
    _getOneStepActivityInfo: function(e) {
      var t = "",
        r = e.stepType,
        o = e.stepList[0],
        i = o.stepQuota,
        n = o.stepPrice,
        u = e.discountType;
      switch (r) {
        case a.StepType.STEP_TYPE_COUNT:
          t = "团购成员达到" + i + "人";
          break;
        case a.StepType.STEP_TYPE_PRODUCT_CNT:
          t = "团购总件数达到" + i + "件";
          break;
        case a.StepType.STEP_TYPE_AMOUNT:
          t = "团购总金额达到"
      }
      var c = "",
        d = "",
        p = s.normalizedPrice(n);
      u === a.DiscountType.DISCOUNT && o.stepDiscount ? (c = "(¥" + p + ")", d = this._clacDiscount(o.stepDiscount) + "折") : c = "¥" + p;
      return {
        stepConditionDesc: t,
        stepPriceDesc: c,
        stepDiscountDesc: d
      }
    },
    innerSubmitOpenGroupBuyOrder: function() {
      var e = this;
      if (!this.data._submitingOrder) {
        d.logEvent({
          widgetId: 0,
          pathtype: 1,
          action: 1
        }), this.setData({
          _submitingOrder: !0,
          onLoading: !0
        });
        var t = this._getQuery();
        try {
          n.default.submitOpenGroupBuyOrder(t).then((function(t) {
            var r = t.errcode;
            if (console.log("errcode", r), 0 !== r) 1200022 === r ? (console.log("1200022"), e._showFailDialog("存在未完成的微信支付分订单")) : 1200021 === r && e._showFailDialog("微信支付分综合评估不通过"), e._handleSubmitOrderEnd(a.GroupJoinStatus.FAIL_GET_DATA_ERROR_OUT_OFF_RANGE, t);
            else {
              var o = 3 === t.userActivityStatus ? a.GroupCompletedStatus.SUC : a.GroupCompletedStatus.FAIL,
                i = t.currentStepLevel ? {
                  currentStepLevel: t.currentStepLevel
                } : {};
              e._handleSubmitOrderEnd(a.GroupJoinStatus.SUC, i, o)
            }
          }), (function(t) {
            e._handleSubmitOrderEnd(a.GroupJoinStatus.FAIL_GET_DATA_FAIL, t)
          }))
        } catch (e) {
          this._handleSubmitOrderEnd(a.GroupJoinStatus.FAIL_GET_DATA_ERROR)
        }
      }
    },
    _showFailDialog: function(e) {
      this.setData({
        "failDialogInfo.desc": e,
        showFailTipsDialog: !0
      })
    },
    _handleSubmitOrderEnd: function(e, t, r) {
      var o = this;
      void 0 === t && (t = {}), void 0 === r && (r = a.GroupCompletedStatus.FAIL), this.setData({
        onLoading: !1
      }), this.setData({
        _groupJoinStatus: e,
        _groupCompletedStatus: r,
        _submitingOrder: !1,
        showConfirmOrderDialog: !1
      }, (function() {
        o._triggerGroupByCompleteEvent(t)
      }))
    },
    _getProductInfo: function(e) {
      var r, o = [],
        i = null === (r = null == e ? void 0 : e.orderDetail) || void 0 === r ? void 0 : r.productInfos,
        n = 0;
      return i && i.forEach((function(e) {
        var r = "";
        if (e.skuAttrs) {
          var i = e.skuAttrs.map((function(e) {
            return e.attrValue
          })).join(";");
          r = i.substring(0, i.length)
        }
        n += Number(e.productCnt), o.push(t(t({}, e), {
          attrDesc: r,
          headImg: e.headImg || "",
          title: e.title || "数据异常",
          productCnt: e.productCnt || "数据异常"
        }))
      })), {
        products: o,
        productCnts: n
      }
    },
    _getQuery: function() {
      return {
        orderId: this.data.orderId,
        userActivityId: this.data.userActivityId
      }
    }
  }
});
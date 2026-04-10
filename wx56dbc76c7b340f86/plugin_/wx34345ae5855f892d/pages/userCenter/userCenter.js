var e = function(e, t, r, n) {
    return new(r || (r = Promise))((function(o, a) {
      function s(e) {
        try {
          c(n.next(e))
        } catch (e) {
          a(e)
        }
      }

      function i(e) {
        try {
          c(n.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(s, i)
      }
      c((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, n, o, a, s = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function i(a) {
      return function(i) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, n && (o = 2 & a[0] ? n.return : a[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, a[1])).done) return o;
            switch (n = 0, o && (a = [2 & a[0], o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return s.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                s.label++, n = a[1], a = [0];
                continue;
              case 7:
                a = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(o = s.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  s = 0;
                  continue
                }
                if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                  s.label = a[1];
                  break
                }
                if (6 === a[0] && s.label < o[1]) {
                  s.label = o[1], o = a;
                  break
                }
                if (o && s.label < o[2]) {
                  s.label = o[2], s.ops.push(a);
                  break
                }
                o[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            a = t.call(e, s)
          } catch (e) {
            a = [6, e], n = 0
          } finally {
            r = o = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/cgi"),
  n = require("../../libs/authorize"),
  o = require("../../libs/reporter"),
  a = require("../../viewModels/coupon/couponBaseVM"),
  s = require("../../libs/util"),
  i = require("../../behaviors/commonBehavior"),
  c = require("../../behaviors/commentBehavior"),
  u = require("../../behaviors/wholeStoreOpenBehavior"),
  d = require("../../libs/request/productMinorRequest/cgi"),
  l = new a.default;
Component({
  options: {
    styleIsolation: "isolated"
  },
  behaviors: [i.default, c.default, u.default],
  data: {
    tabs: [{
      id: "all",
      text: "全部订单",
      icon: "tab-icon__all",
      action: 26
    }, {
      id: "pendingPay",
      text: "待付款",
      icon: "tab-icon__pay",
      action: 27
    }, {
      id: "pendingRecevied",
      text: "待收货",
      icon: "tab-icon__road",
      action: 28
    }, {
      id: "pendingComment",
      text: "待评价",
      icon: "tab-icon__comment"
    }, {
      id: "afterSale",
      text: "退款/售后",
      icon: "tab-icon__cancel",
      action: 29
    }],
    pendingPayNum: 0,
    pendingReceviedNum: 0,
    pendingCommentNum: 0,
    hasAuth: !1,
    authDialogOpen: !1,
    coupons: [],
    toBMiniProgramInfo: {
      appId: "wx4aedf8c9edf9fd72",
      path: "/common/pages/index/index"
    },
    reportQuery: {
      widgetId: "",
      result: 1
    },
    _pageName: "userCenter",
    hasRecomend: !1,
    recommemdData: {},
    isRBGNearToWhite: !1,
    colorInfo: {
      red: 237,
      green: 237,
      blue: 237
    },
    hsl: {
      h: 0,
      s: "0%",
      l: "100.00%"
    },
    bgColorHeight: "488rpx",
    topHeight: "-84px",
    showBgColor: !0
  },
  properties: {
    offlineStoreInfo: {
      type: Object,
      value: {
        showBgColor: !1
      }
    },
    headImg: {
      type: String
    },
    nickName: {
      type: String
    },
    isOffline: {
      type: Boolean,
      value: !1
    }
  },
  pageLifetimes: {
    show: function() {
      this.getNum(), this.loadUserCouponsData()
    }
  },
  lifetimes: {
    created: function() {},
    attached: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, this.setTabs()];
            case 1:
              return e.sent(), this.getNum(), this.loadUserCouponsData(), this.getColorInfo(), this.setBGColorHeight(), this.loadRecommendChannelData(), [4, n.default.checkHasAuth()];
            case 2:
              return e.sent() && this.setData({
                hasAuth: !0
              }), [2]
          }
        }))
      }))
    },
    detached: function() {}
  },
  methods: {
    stopDrag: function() {
      return !1
    },
    getNum: function() {
      return e(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, Promise.all([this.getPendingPayNum(), this.getPendingReceviedNum(), this.getPendingCommentNum()]).catch((function(e) {
                console.log("getOrderNum err", e)
              }))];
            case 1:
              return (e = t.sent()) && e[0] && 0 === e[0].errcode && this.setData({
                pendingPayNum: e[0].totalNum
              }), e && e[1] && 0 === e[1].errcode && this.setData({
                pendingReceviedNum: e[1].totalNum
              }), e && e[2] && 0 === e[2].errcode && this.setData({
                pendingCommentNum: e[2].totalNum
              }), [2]
          }
        }))
      }))
    },
    getPendingReceviedNum: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              e = {
                pageSize: 1,
                sortType: 2,
                needTotalNum: !0,
                pageNum: 1,
                orderStatus: 40
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, r.default.scanOrder(e)];
            case 2:
              return 0 !== (n = t.sent()).errcode && (o.reporter.addReport({
                event_name: "scanOrderError",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  queryPendingRecevied: e,
                  respPendingRecevied: n
                }
              }), o.reporter.send()), [2, n];
            case 3:
              return a = t.sent(), o.reporter.addReport({
                event_name: "scanOrderError",
                key: "catchError",
                detail: {
                  queryPendingRecevied: e,
                  errcode: a
                }
              }), o.reporter.send(), [2, a];
            case 4:
              return [2]
          }
        }))
      }))
    },
    getPendingPayNum: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              e = {
                pageSize: 1,
                sortType: 2,
                needTotalNum: !0,
                pageNum: 1,
                orderStatus: 10
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, r.default.scanOrder(e)];
            case 2:
              return 0 !== (n = t.sent()).errcode && (o.reporter.addReport({
                event_name: "scanOrderError",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  queryPendingPay: e,
                  respPendingPay: n
                }
              }), o.reporter.send()), [2, n];
            case 3:
              return a = t.sent(), o.reporter.addReport({
                event_name: "scanOrderError",
                key: "catchError",
                detail: {
                  queryPendingPay: e,
                  errcode: a
                }
              }), o.reporter.send(), [2, a];
            case 4:
              return [2]
          }
        }))
      }))
    },
    getPendingCommentNum: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              e = {
                pageSize: 1,
                sortType: 2,
                needTotalNum: !0,
                pageNum: 1,
                evaluationStatus: 1
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, r.default.scanOrder(e)];
            case 2:
              return 0 !== (n = t.sent()).errcode && o.reporter.addReport({
                event_name: "getPendingCommentNumErr",
                key: "errcode",
                err_code: n.errcode,
                detail: {
                  query: e,
                  resp: n
                }
              }), [2, n];
            case 3:
              return a = t.sent(), console.error(a), o.reporter.addReport({
                event_name: "getPendingCommentNum",
                key: "catchError",
                detail: {
                  query: e,
                  errcode: a
                }
              }), o.reporter.send(), [2, a];
            case 4:
              return [2]
          }
        }))
      }))
    },
    loadUserCouponsData: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.getUserCoupons()];
            case 1:
              return 0 === (e = t.sent()).errcode && e.coupons && (n = l.getUserCouponInfo(e), this.setData({
                coupons: n
              })), [3, 3];
            case 2:
              return o = t.sent(), console.error(o), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapOrderTabs: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return this._checkHasAuth(), [2]
        }))
      }))
    },
    setAuthSuccess: function() {
      this.setData({
        hasAuth: !0
      })
    },
    onTapOrder: function(e) {
      var t = {
        all: "all_order",
        pendingPay: "not_pay",
        pendingRecevied: "not_received",
        afterSale: "refund"
      };
      console.log("onTapOrder", t[e.currentTarget.dataset.id]), this.setData({
        "reportQuery.result": 1,
        "reportQuery.widgetId": t[e.currentTarget.dataset.id]
      })
    },
    _checkHasAuth: function() {
      return e(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return this.data.hasAuth ? [3, 2] : [4, n.default.checkHasAuth()];
            case 1:
              e = t.sent(), console.log("check hasAuth in userCenter ontap order", e), e ? this.setData({
                hasAuth: !0
              }) : this.setData({
                authDialogOpen: !0
              }), t.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    onTapBtnAddressManager: function() {
      wx.chooseAddressDirectly ? this._chooseAddressDirectly() : this._chooseAddressForPlugin(), this.setData({
        "reportQuery.result": 1,
        "reportQuery.widgetId": "address"
      })
    },
    _chooseAddressDirectly: function() {
      var e = this;
      wx.chooseAddressDirectly({
        fail: function(t) {
          if (console.log("chooseAddressDirectly fail", t), t.errMsg.indexOf("no permission") > -1) return e._checkHasAuth(), o.reporter.addReport({
            event_name: "chooseAddressDirectlyFail",
            key: "noPermission",
            detail: t
          }), void o.reporter.send();
          t.errMsg.indexOf("cancel") > -1 || (wx.showToast({
            title: "获取地址失败，请重试",
            icon: "none",
            duration: 2e3
          }), o.reporter.addReport({
            event_name: "chooseAddressDirectlyFail",
            key: "apiFail",
            detail: t
          }), o.reporter.send())
        }
      })
    },
    _chooseAddressForPlugin: function() {
      wx.chooseAddressForPlugin({
        fail: function(e) {
          console.log("chooseAddressForPlugin fail", e);
          var t = "获取地址失败，请重试";
          e.errMsg.indexOf("cancel") > -1 || (e.errMsg.indexOf("fail auth") > -1 && (t = "请在设置中打开通讯地址授权"), wx.showToast({
            title: t,
            icon: "none",
            duration: 2e3
          }), o.reporter.addReport({
            event_name: "chooseAddressForPluginFail",
            key: "apiFail",
            detail: e
          }), o.reporter.send())
        }
      })
    },
    onTapBtnContact: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a, s, i, c, u;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), wx.enterContactForPlugin ? [4, r.default.getKFInfo()] : (wx.showToast({
                title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
                icon: "none",
                duration: 2e3
              }), u = wx.getAccountInfoSync(), o.reporter.addReport({
                event_name: "openKfError",
                key: "apiFail",
                detail: u
              }), o.reporter.send(), this.setData({
                "reportQuery.result": 0,
                "reportQuery.widgetId": "customer_msg"
              }), [2]);
            case 1:
              return (e = t.sent()).isKf ? (n = e.username, a = e.appid, s = e.title, i = e.subtitle, wx.enterContactForPlugin({
                appId: a,
                sessionFrom: a,
                userName: n + "@app",
                title: s,
                subTitle: i,
                success: function(e) {
                  console.log("enterContact suc", e)
                },
                fail: function(t) {
                  o.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: t,
                      kfData: e
                    }
                  }), o.reporter.send()
                }
              }), this.setData({
                "reportQuery.result": 1,
                "reportQuery.widgetId": "customer_msg"
              }), [3, 3]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 2:
              return c = t.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), u = wx.getAccountInfoSync(), o.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: u,
                  error: c
                }
              }), o.reporter.send(), this.setData({
                "reportQuery.result": 0,
                "reportQuery.widgetId": "customer_msg"
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapOpenShop: function() {
      this.setData({
        "reportQuery.result": 1,
        "reportQuery.widgetId": "open_shop"
      })
    },
    onTapGoOrder: function() {},
    getColorInfo: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, o, a, i, c, u, d = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.getColorInfo({})];
            case 1:
              return e = t.sent(), 0 !== (n = e.baseResp.errcode) ? (o = "加载背景色失败，errcode:" + n, wx.showToast({
                title: o
              })) : (a = e.colorInfo, console.log("===================================="), console.log("getColorInfo123", e), console.log("===================================="), "{}" === JSON.stringify(a) && (a = this.data.colorInfo), i = s.rgbToHsl(a.red, a.green, a.blue, !0), c = Boolean(s.isRBGNearToWhite(a.red, a.green, a.blue)), this.setData({
                isNearToWhite: c,
                hsl: i,
                colorInfo: a
              }, (function() {
                console.log("===================================="), console.log("this.data.hsl", d.data.hsl), console.log("====================================")
              }))), [3, 3];
            case 2:
              return u = t.sent(), console.log("===================================="), console.log("getColorInfo err", u), console.log("===================================="), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    setBGColorHeight: function() {
      var e = this;
      wx.getSystemInfo({
        success: function(t) {
          var r = !!(t.system.toLowerCase().search("ios") + 1),
            n = t.statusBarHeight + Number(r ? 64 : 68);
          e.setData({
            topHeight: "-" + n + "px"
          })
        }
      }), this.createSelectorQuery().select(".order-box").boundingClientRect((function(t) {
        t && t.top && t.height && e.setData({
          bgColorHeight: t.top + t.height / 2 + "px"
        })
      })).exec()
    },
    loadRecommendChannelData: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, o, a, s, i, c = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.getMarketPlanList({
                page: 1,
                pageSize: 10,
                channelNeed: 2,
                channelShow: !0
              })];
            case 1:
              return e = t.sent(), o = (n = e || {}).baseResp.errcode, a = n.item, s = void 0 === a ? [] : a, 0 === o && (this.getShopCenter(), s.forEach((function(e) {
                var t = Number(e.channelShow);
                return !([10, 11, 110, 111].indexOf(t) > -1 && 2 === e.status) || (c.setData({
                  hasRecomend: !0,
                  planId: e.planId
                }), !1)
              }))), [3, 3];
            case 2:
              return i = t.sent(), console.log("===================================="), console.log("loadRecommendChannelData123 err", i), console.log("===================================="), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getShopCenter: function() {
      return e(this, void 0, void 0, (function() {
        var e, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, d.GetShopCenter()];
            case 1:
              return 0 !== (e = t.sent()).errcode ? (wx.showToast({
                title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }), o.reporter.addReport({
                event_name: "getShopCenterError",
                key: "errcode",
                err_code: e.errcode,
                detail: {
                  resp: e
                }
              }), o.reporter.send()) : this.setData({
                storeHeadImg: e.headImg
              }), [3, 3];
            case 2:
              return r = t.sent(), o.reporter.addReport({
                event_name: "getShopCenterError",
                key: "catchError",
                detail: {
                  error: r
                }
              }), o.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    setTabs: function() {
      return e(this, void 0, void 0, (function() {
        var e, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, this.getCanUseComment()];
            case 1:
              return t.sent() || (e = this.data.tabs, r = e.findIndex((function(e) {
                return "pendingComment" === e.id
              })), e.splice(r, 1), this.setData({
                tabs: e
              })), [2]
          }
        }))
      }))
    }
  }
});
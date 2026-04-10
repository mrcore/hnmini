var e = function() {
    return (e = Object.assign || function(e) {
      for (var r, t = 1, o = arguments.length; t < o; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, r, t, o) {
    return new(t || (t = Promise))((function(n, a) {
      function i(e) {
        try {
          d(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          d(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function d(e) {
        var r;
        e.done ? n(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(i, s)
      }
      d((o = o.apply(e, r || [])).next())
    }))
  },
  t = function(e, r) {
    var t, o, n, a, i = {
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
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) return n;
            switch (o = 0, n && (a = [2 & a[0], n.value]), a[0]) {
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
                i.label++, o = a[1], a = [0];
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
            a = r.call(e, i)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            t = n = 0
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
  n = require("../../viewModels/order/orderListVM"),
  a = require("../../viewModels/order/afterSaleOrderListVM"),
  i = require("./orderListConfig"),
  s = require("../../libs/actionReport/commonReport"),
  d = require("../../libs/reporter"),
  c = require("../../behaviors/commonBehavior"),
  u = require("../../behaviors/reachBottom"),
  l = require("../../behaviors/commentBehavior"),
  p = require("../../libs/wxReport/index"),
  h = require("../../libs/wxReport/order/index"),
  f = require("../../libs/wxReport/constant"),
  v = require("../../libs/appWx"),
  g = require("../../libs/mpClose"),
  m = require("../../libs/request/productMinorRequest/cgi"),
  b = require("../../stores/acctInfoStore"),
  y = require("../../libs/payment/index"),
  T = {
    all: new n.default,
    pendingPay: new n.default,
    pendingRecevied: new n.default,
    pendingComment: new n.default,
    afterSale: new a.default
  },
  w = ["all", "pendingPay", "pendingRecevied", "afterSale", "pendingComment"],
  _ = s.default.getLogidReporter(23924),
  x = !1,
  O = {
    all: "1",
    pendingPay: "2",
    pendingRecevied: "3",
    afterSale: "4",
    pendingComment: "5"
  },
  P = {};
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [c.default, u.default, l.default],
  properties: {
    isComponent: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    navbar: {
      title: "我的订单",
      backgroundColor: "var(--weui-BG-0)"
    },
    navtab: [{
      id: "all",
      text: "全部",
      action: 63
    }, {
      id: "pendingPay",
      text: "待付款",
      action: 64
    }, {
      id: "pendingRecevied",
      text: "待收货",
      action: 65
    }, {
      id: "pendingComment",
      text: "待评价"
    }, {
      id: "afterSale",
      text: "退款/售后",
      action: 66
    }],
    dialog: {},
    orders: [],
    afterSaleOrders: [],
    showTopLoading: !1,
    showBottomLoading: !1,
    currentTab: "all",
    isBottomEnd: !1,
    isGroupBuyOrder: !1,
    cancelReasonDialogOpen: !1,
    cancelReasons: i.CancelReasons,
    cancelOrderId: 0,
    _pageName: "orderList",
    retailerAddressInfo: {},
    baseReportQuery: {},
    canUseComment: !1,
    pickupAddressListMap: {},
    acct: !1
  },
  observers: {
    orders: function() {
      var r = this;
      wx.nextTick((function() {
        r.data.orders.forEach((function(t) {
          var o = wx.createIntersectionObserver(r, {
            thresholds: [1]
          });
          o.relativeToViewport().observe(".order_list_item_" + t.orderId, (function(r) {
            var n, a, i, s, d, c;
            if (1 === r.intersectionRatio) {
              console.log("订单 " + t.orderId + " 出现");
              var u = null === (n = t.productList) || void 0 === n ? void 0 : n.map((function(e) {
                return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
              })).join(":#:");
              _(e(e({}, P), {
                event_id: "5",
                order_id: t.orderId,
                status: t.status,
                skus: u,
                create_time: null !== (i = null === (a = t.createTime) || void 0 === a ? void 0 : a.toString()) && void 0 !== i ? i : "",
                amount: null !== (d = null === (s = t.priceText) || void 0 === s ? void 0 : s.orderPriceText) && void 0 !== d ? d : "",
                source: t.productList && (null === (c = t.productList[0]) || void 0 === c ? void 0 : c.productType),
                order_rating_status: t.evaluationStatus || -1
              })), o.disconnect()
            }
          }))
        }))
      }))
    }
  },
  lifetimes: {
    attached: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("attached", this.data.isComponent), [4, this.setTabs()];
            case 1:
              return t.sent(), [4, b.default.getAcctInfo()];
            case 2:
              return e = t.sent(), this.setData({
                acct: 1 === e.acctClose
              }), this.data.isComponent ? (r = this.data.currentTab, o = !1, "afterSale" === r ? this.data.afterSaleOrders.length > 0 && (o = !0) : this.data.orders.length > 0 && (o = !0), this.loadFirstPageData(o), this.getOrderNum(), [2]) : [2]
          }
        }))
      }))
    }
  },
  methods: {
    onLoad: function(r) {
      console.log("[orderlist] onLoad"), g.checkMpClose(g.pageMap.orderList), r && r.tabId && (w.indexOf(r.tabId) > -1 ? this.setData({
        currentTab: r.tabId
      }) : wx.showToast({
        title: "初始化参数错误,tabid只能是all/pendingPay/pendingRecevied/afterSale" + (this.data.canUseComment ? "/pendingComment}" : ""),
        icon: "none",
        duration: 2e3
      }));
      var t = wx.getLaunchOptionsSync().scene;
      P = {
        scene: (void 0 === t ? "" : t).toString(),
        scene_note: "",
        tab_name: O[this.data.currentTab]
      }, _(e(e({}, P), {
        event_id: "1"
      }))
    },
    onShow: function() {
      console.log("[orderlist] onShow");
      var e = !1;
      "afterSale" === this.data.currentTab ? this.data.afterSaleOrders.length > 0 && (e = !0) : this.data.orders.length > 0 && (e = !0), this.loadFirstPageData(e), this.getOrderNum(), this.getAddress(), this.getPickupAddress()
    },
    onPullDownRefresh: function() {
      this.isLocked() || this.loadFirstPageOrderList()
    },
    onReachBottom: function() {
      console.log("reachbootom"), this.isLocked() || this._getTabView().isBottom || ("afterSale" === this.data.currentTab ? this.loadNextPageAfterSaleOrderList() : this.loadNextPageOrderList())
    },
    onSelectTab: function(r) {
      var t = this;
      if (!this.isLocked()) {
        var o = r.detail.id;
        o !== this.data.currentTab && (this.setData({
          currentTab: o,
          isBottomEnd: !1,
          orders: [],
          afterSaleOrders: []
        }, (function() {
          wx.pageScrollTo({
            scrollTop: 0
          }), t.loadFirstPageData()
        })), P.tab_name = O[o], _(e(e({}, P), {
          event_id: "2",
          tab_name: O[o]
        })), console.log("====BaseReportQuery: ", P))
      }
    },
    loadFirstPageData: function(e) {
      void 0 === e && (e = !1), console.log("loadFirstPageData", this.data.currentTab), "afterSale" === this.data.currentTab ? this.loadFirstPageAfterSaleOrderList(e) : this.loadFirstPageOrderList(e)
    },
    loadFirstPageAfterSaleOrderList: function(e) {
      return void 0 === e && (e = !1), r(this, void 0, void 0, (function() {
        var r, n, a, s;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              e || this.setData({
                showTopLoading: !0
              }), (r = this._getTabView()).reset(), n = {
                pageSize: i.PageSize,
                pageNum: 1,
                needTotalNum: !0,
                sortType: 2
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.batchGetAfterSaleOrder(n)];
            case 2:
              if (a = t.sent(), this.setData({
                  showTopLoading: !1
                }), 0 !== a.baseResp.errcode) wx.showToast({
                title: a.baseResp.errmsg || "获取售后单失败，errcode:" + a.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "batchGetAfterSaleOrderError",
                key: "errcode",
                err_code: a.baseResp.errcode,
                detail: {
                  query: n,
                  resp: a
                }
              }), d.reporter.send();
              else {
                if (!a.afterSaleOrder || a.afterSaleOrder.length <= 0) return [2];
                r.update(a), this.setDataPro({
                  afterSaleOrders: r.orderList,
                  isBottomEnd: r.isBottom
                })
              }
              return [3, 4];
            case 3:
              return s = t.sent(), wx.showToast({
                title: "加载售后单失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                showTopLoading: !1
              }), d.reporter.addReport({
                event_name: "batchGetAfterSaleOrderError",
                key: "catchError",
                detail: {
                  query: n,
                  errcode: s
                }
              }), d.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    loadNextPageAfterSaleOrderList: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, n, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (this.setData({
                  showBottomLoading: !0
                }), (e = this._getTabView()).isBottom) return [2];
              r = {
                pageSize: i.PageSize,
                pageNum: e.pageNum,
                needTotalNum: !0,
                sortType: 2
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.batchGetAfterSaleOrder(r)];
            case 2:
              return n = t.sent(), this.setData({
                showBottomLoading: !1
              }), 0 !== n.baseResp.errcode ? (wx.showToast({
                title: n.baseResp.errmsg || "获取售后单失败，errcode:" + n.baseResp.errcode,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "batchGetAfterSaleOrderError",
                key: "errcode",
                err_code: n.baseResp.errcode,
                detail: {
                  query: r,
                  resp: n
                }
              }), d.reporter.send()) : ((!n.afterSaleOrder || n.afterSaleOrder.length <= 0) && (e.isBottom = !0, this.setData({
                isBottomEnd: e.isBottom
              })), e.update(n, !0), this.setDataPro({
                afterSaleOrders: e.orderList,
                isBottomEnd: e.isBottom
              })), [3, 4];
            case 3:
              return a = t.sent(), wx.showToast({
                title: "加载售后单失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                showBottomLoading: !1
              }), console.error(a), d.reporter.addReport({
                event_name: "batchGetAfterSaleOrderError",
                key: "catchError",
                detail: {
                  query: r,
                  errcode: a
                }
              }), d.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    loadFirstPageOrderList: function(e) {
      return void 0 === e && (e = !1), r(this, void 0, void 0, (function() {
        var r, n, a, i, s, c, u, l = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              console.log("loadFirstPageData loadFirstPageOrderList", this.data.currentTab), e || this.setData({
                showTopLoading: !0
              }), r = this.data.currentTab, (n = this._getTabView(r)).reset(), a = this._getScanOrderBaseParam(r), t.label = 1;
            case 1:
              return t.trys.push([1, 6, , 7]), [4, o.default.scanOrder(a)];
            case 2:
              return i = t.sent(), this.setData({
                showTopLoading: !1
              }), 0 === i.errcode ? [3, 3] : (wx.showToast({
                title: i.errmsg || "加载订单失败，errcode:" + i.errmsg,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "scanOrderError",
                key: "errcode",
                err_code: i.errcode,
                detail: {
                  query: a,
                  resp: i
                }
              }), d.reporter.send(), [3, 5]);
            case 3:
              return !i.orders || i.orders.length <= 0 ? ("pendingPay" === r || "pendingRecevied" === r ? (s = "pendingPay" === r ? 1 : 2, this.setData(((u = {})["navtab[" + s + "].count"] = 0, u.orders = [], u))) : this.setData({
                orders: []
              }), [2]) : [4, n.update(i, {
                isSilent: e
              })];
            case 4:
              t.sent(), this.setDataPro({
                orders: n.orderList,
                isBottomEnd: n.isBottom
              }, (function() {
                for (var e = function(e) {
                    var t = setTimeout((function() {
                      clearTimeout(t), l.data.currentTab === r && (l.setData({
                        orders: n.orderList
                      }), console.log("update..."))
                    }), 1e3 * (e + 1))
                  }, t = 0; t < 3; t++) e(t)
              })), ("pendingPay" === r || "pendingRecevied" === r) && n.totalNum > 0 && this._setPendingPayTabCount(n.totalNum, r), t.label = 5;
            case 5:
              return [3, 7];
            case 6:
              return c = t.sent(), console.log("loadFirstPageOrderList error", c), wx.showToast({
                title: "加载订单失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                showTopLoading: !1
              }), d.reporter.addReport({
                event_name: "scanOrderError",
                key: "catchError",
                detail: {
                  query: a,
                  errcode: c
                }
              }), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    loadNextPageOrderList: function() {
      return r(this, void 0, void 0, (function() {
        var r, n, a, i, s, c;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (r = this.data.currentTab, (n = this._getTabView()).isBottom) return [2];
              this.setData({
                showBottomLoading: !0
              }), a = this._getScanOrderBaseParam(r, n.pageNum), i = e({
                nextKey: n.nextKey
              }, a), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.scanOrder(i)];
            case 2:
              return s = t.sent(), this.setData({
                showBottomLoading: !1
              }), 0 !== s.errcode ? (wx.showToast({
                title: s.errmsg || "加载订单失败，errcode:" + s.errmsg,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "scanOrderError",
                key: "errcode",
                err_code: s.errcode,
                detail: {
                  query: i,
                  resp: s
                }
              }), d.reporter.send()) : !s.orders || s.orders.length <= 0 ? (n.isBottom = !0, this.setData({
                isBottomEnd: n.isBottom
              })) : (n.update(s, {
                nextPage: !0
              }), this.setDataPro({
                orders: n.orderList,
                isBottomEnd: n.isBottom
              }), ("pendingPay" === r || "pendingRecevied" === r) && n.totalNum > 0 && this._setPendingPayTabCount(n.totalNum, r)), [3, 4];
            case 3:
              return c = t.sent(), wx.showToast({
                title: "加载订单失败",
                icon: "none",
                duration: 2e3
              }), this.setData({
                showBottomLoading: !1
              }), d.reporter.addReport({
                event_name: "scanOrderError",
                key: "catchError",
                detail: {
                  query: i,
                  errcode: c
                }
              }), d.reporter.send(), console.error(c), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _setPendingPayTabCount: function(e, r) {
      var t = this;
      this.data.navtab.forEach((function(o, n) {
        var a;
        o.id === r && t.setData(((a = {})["navtab[" + n + "].count"] = e, a))
      }))
    },
    getOrderNum: function() {
      return r(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(r) {
          switch (r.label) {
            case 0:
              return [4, Promise.all([this.getUnpayNum(), this.getUnRecivedNum(), this.getPendingCommentNum()]).catch((function(e) {
                console.log("getOrderNum err", e)
              }))];
            case 1:
              return (e = r.sent()) && e[0] && 0 === e[0].errcode && this._setPendingPayTabCount(e[0].totalNum, "pendingPay"), e && e[1] && 0 === e[1].errcode && this._setPendingPayTabCount(e[1].totalNum, "pendingRecevied"), e && e[2] && 0 === e[2].errcode && this._setPendingPayTabCount(e[2].totalNum, "pendingComment"), [2]
          }
        }))
      }))
    },
    getUnpayNum: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              "pendingPay", e = this._getScanOrderBaseParam("pendingPay"), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.scanOrder(e)];
            case 2:
              return 0 !== (r = t.sent()).errcode && d.reporter.addReport({
                event_name: "getUnpayNumError",
                key: "errcode",
                err_code: r.errcode,
                detail: {
                  query: e,
                  resp: r
                }
              }), [2, r];
            case 3:
              return n = t.sent(), console.error(n), d.reporter.addReport({
                event_name: "getUnpayNumError",
                key: "catchError",
                detail: {
                  query: e,
                  errcode: n
                }
              }), d.reporter.send(), [2, n];
            case 4:
              return [2]
          }
        }))
      }))
    },
    getUnRecivedNum: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              "pendingRecevied", e = this._getScanOrderBaseParam("pendingRecevied"), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.scanOrder(e)];
            case 2:
              return 0 !== (r = t.sent()).errcode && d.reporter.addReport({
                event_name: "getUnRecivedNumError",
                key: "errcode",
                err_code: r.errcode,
                detail: {
                  query: e,
                  resp: r
                }
              }), [2, r];
            case 3:
              return n = t.sent(), console.error(n), d.reporter.addReport({
                event_name: "getUnRecivedNumError",
                key: "catchError",
                detail: {
                  query: e,
                  errcode: n
                }
              }), d.reporter.send(), [2, n];
            case 4:
              return [2]
          }
        }))
      }))
    },
    getPendingCommentNum: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              "pendingComment", e = this._getScanOrderBaseParam("pendingComment"), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.scanOrder(e)];
            case 2:
              return 0 !== (r = t.sent()).errcode && d.reporter.addReport({
                event_name: "getPendingCommentNumErr",
                key: "errcode",
                err_code: r.errcode,
                detail: {
                  query: e,
                  resp: r
                }
              }), [2, r];
            case 3:
              return n = t.sent(), console.error(n), d.reporter.addReport({
                event_name: "getPendingCommentNum",
                key: "catchError",
                detail: {
                  query: e,
                  errcode: n
                }
              }), d.reporter.send(), [2, n];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapBtnPay: function(n) {
      return r(this, void 0, void 0, (function() {
        var r, a, i, c, u = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (x) return [2];
              x = !0, r = n.target.dataset.orderid + "", t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.payOrder({
                orderId: String(r)
              })];
            case 2:
              if (a = t.sent(), x = !1, 0 !== a.errcode) {
                if (202e3 === a.errcode) return wx.showToast({
                  title: "你已被商家限制购买本店商品",
                  icon: "none",
                  duration: 2e3
                }), [2];
                if (108001 === a.errcode) return wx.showToast({
                  title: "商品库存不足",
                  icon: "none",
                  duration: 2e3
                }), [2];
                wx.showToast({
                  title: a.errmsg || "获取支付参数失败，errcode:" + a.errcode,
                  icon: "none",
                  duration: 2e3
                }), d.reporter.addReport({
                  event_name: "payOrderError",
                  key: "errcode",
                  err_code: a.errcode,
                  detail: {
                    orderId: r,
                    resp: a
                  }
                }), d.reporter.send()
              } else i = s.default.getOrderPayDetailExtraInfo(), s.default.rememberContext = !0, y.default(e(e({}, a.paymentParams), {
                success: function() {
                  var e = {
                    type: 2,
                    infos: [i + "|1"],
                    orderIds: [Number(r)]
                  };
                  m.ReportOrderPayDetail({
                    reportInfos: [e]
                  }), u._navigateTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + r
                  }), u._wxReporOrder({
                    orderId: r,
                    order_status: 11
                  })
                },
                fail: function(e) {
                  s.default.rememberContext = !1, "requestPayment:fail cancel" === e.errMsg && u._wxReporOrder({
                    orderId: r,
                    order_status: 9001
                  })
                },
                complete: function() {
                  var e = {
                    type: 2,
                    infos: [i + "|2"],
                    orderIds: [Number(r)]
                  };
                  m.ReportOrderPayDetail({
                    reportInfos: [e]
                  })
                }
              }));
              return [3, 4];
            case 3:
              return c = t.sent(), x = !1, d.reporter.addReport({
                event_name: "payOrderError",
                key: "catchError",
                detail: {
                  orderId: r,
                  errcode: c
                }
              }), d.reporter.send(), [3, 4];
            case 4:
              return _(e(e({}, P), {
                event_id: "6",
                button_name: "10"
              })), [2]
          }
        }))
      }))
    },
    onExpendProduct: function(e) {
      var r, t = e.currentTarget.dataset.order,
        o = e.currentTarget.dataset.orderidx;
      if (null !== t) {
        for (var n = 0, a = t.productList; n < a.length; n++) {
          a[n].hideProduct = !1
        }
        this.setData(((r = {})["orders[" + o + "]"] = t, r["orders[" + o + "].hideProductNum"] = !1, r))
      }
    },
    onTapOrder: function(r) {
      var t, o, n, a, i, s, d = r.currentTarget.dataset.order;
      if (console.log("====orderData: ", d), d.isCpsOrder) wx.navigateToMiniProgramDirectly({
        appId: d.amsOrderDetail.wxMiniprogramAppid,
        path: d.amsOrderDetail.wxMiniprogramLink
      });
      else {
        var c = {
          url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail",
          success: function(e) {
            e.eventChannel.emit("init", {
              order: d
            })
          },
          fail: function(e) {
            console.error("AppWx navigateTo err", e)
          }
        };
        this._navigateTo(c)
      }
      var u = null === (t = d.productList) || void 0 === t ? void 0 : t.map((function(e) {
        return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
      })).join(":#:");
      _(e(e({}, P), {
        event_id: "6",
        order_id: d.orderId,
        status: d.status,
        skus: u,
        create_time: null !== (n = null === (o = d.createTime) || void 0 === o ? void 0 : o.toString()) && void 0 !== n ? n : "",
        amount: null !== (i = null === (a = d.priceText) || void 0 === a ? void 0 : a.orderPriceText) && void 0 !== i ? i : "",
        button_name: "2",
        source: d.productList && (null === (s = d.productList[0]) || void 0 === s ? void 0 : s.productType)
      }))
    },
    _navigateTo: function(e) {
      this.data.isComponent ? v.default.getAppWx().navigateTo(e) : wx.navigateTo(e)
    },
    onTapAfterSaleOrder: function(e) {
      var r = e.currentTarget.dataset.order;
      this._navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + r.orderId
      })
    },
    onTapBtnLogistic: function(o) {
      return r(this, void 0, void 0, (function() {
        var r, n, a, i, s, c;
        return t(this, (function(t) {
          return r = o.currentTarget.dataset.orderid, n = this.data.orders.find((function(e) {
            return e.orderId === r
          })), a = n.multiPkgStatus, i = void 0 === a ? 0 : a, s = n.hasExpressInfo, i > 0 ? (c = {
            url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
            events: {},
            success: function(e) {
              e.eventChannel.emit("initByOrder", {
                order: n
              })
            },
            fail: function(e) {
              d.reporter.addReport({
                event_name: "jumpExpressDetailFail",
                key: "apiFail",
                detail: e
              }), d.reporter.send()
            }
          }, this._navigateTo(c)) : s ? this.jumpNewExpressQueryMP(n) : wx.showToast({
            title: "暂无物流信息",
            icon: "none",
            duration: 2e3
          }), _(e(e({}, P), {
            event_id: "6",
            button_name: "7"
          })), [2]
        }))
      }))
    },
    jumpNewExpressQueryMP: function(e) {
      return r(this, void 0, void 0, (function() {
        var r, o, n, a, i, s, d, c;
        return t(this, (function(t) {
          return r = e.expressInfoList, o = (void 0 === r ? [] : r)[0], n = (void 0 === o ? {} : o).pathInfo, i = (a = void 0 === n ? {} : n).jumpAppid, s = void 0 === i ? "" : i, d = a.jumpPath, c = void 0 === d ? "" : d, s && c && wx.navigateToMiniProgramDirectly({
            appId: s,
            path: c
          }), [2]
        }))
      }))
    },
    onTapBtnReceive: function(o) {
      var n, a;
      return r(this, void 0, void 0, (function() {
        var r, i, s = this;
        return t(this, (function(t) {
          return r = o.target.dataset.orderid, i = null !== (a = null === (n = o.target.dataset) || void 0 === n ? void 0 : n.shippingmethod) && void 0 !== a ? a : 0, this.setData({
            dialog: {
              open: !0,
              title: "确认收货",
              content: "是否确认收货",
              buttons: [{
                text: "取消",
                type: "default",
                success: function() {
                  s.setData({
                    "dialog.open": !1
                  })
                }
              }, {
                text: "确认",
                type: "primary",
                success: function() {
                  s.setData({
                    "dialog.open": !1
                  }), s.confirmReceipt(r)
                }
              }]
            }
          }), _(e(e({}, P), {
            event_id: "6",
            button_name: 2 === i ? "11" : "8"
          })), [2]
        }))
      }))
    },
    hideCancelDialog: function() {
      this.setData({
        cancelReasonDialogOpen: !1
      })
    },
    onTapBtnCancel: function(r) {
      var t = r.target.dataset,
        o = t.orderid,
        n = t.is;
      this.setData({
        isGroupBuyOrder: n,
        cancelOrderId: o,
        cancelReasonDialogOpen: !0
      }), _(e(e({}, P), {
        event_id: "6",
        button_name: "9"
      }))
    },
    selectCancelReason: function(e) {
      var r = Number(e.target.dataset.id);
      this.setData({
        cancelReason: r
      })
    },
    confirmReceipt: function(e) {
      return r(this, void 0, void 0, (function() {
        var r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (x) return [2];
              x = !0, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.confirmReceipt({
                orderId: String(e)
              })];
            case 2:
              return 0 !== (r = t.sent()).errcode ? (x = !1, wx.showToast({
                title: r.errmsg || "确认收货失败，errcode:" + r.errcode,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "errcode",
                err_code: r.errcode,
                detail: {
                  orderId: e,
                  resp: r
                }
              }), d.reporter.send()) : (wx.showToast({
                title: "确认收货成功",
                icon: "none",
                duration: 1500
              }), "all" === this.data.currentTab ? this._changeStatus(e, "receive") : "pendingRecevied" === this.data.currentTab && this._deleteOrderFromList(e), x = !1, this.data.canUseComment), [3, 4];
            case 3:
              return n = t.sent(), x = !1, wx.showToast({
                title: "确认收货失败，请重试",
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "confirmReceiptError",
                key: "catchError",
                detail: {
                  orderId: e,
                  errcode: n
                }
              }), d.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    cancelOrder: function(e) {
      return r(this, void 0, void 0, (function() {
        var r, n, a, i, s;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (x) return [2];
              x = !0, r = e.detail.reasonId, n = this.data.cancelOrderId, a = this.data.isGroupBuyOrder, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, o.default.cancelOrder({
                orderId: String(n),
                cancelReason: r,
                isGroupbuyOrder: a
              })];
            case 2:
              return 0 !== (i = t.sent()).errcode ? (x = !1, wx.showToast({
                title: i.errmsg || "取消订单失败，errcode:" + i.errcode,
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "cancelOrderError",
                key: "errcode",
                err_code: i.errcode,
                detail: {
                  orderId: n,
                  resp: i
                }
              }), d.reporter.send()) : (wx.showToast({
                title: "取消成功",
                icon: "none",
                duration: 2e3
              }), this.setData({
                cancelReasonDialogOpen: !1
              }), this._wxReporOrder({
                orderId: n,
                order_status: 250
              }), "all" === this.data.currentTab ? this._changeStatus(n, "cancel") : "pendingPay" === this.data.currentTab && this._deleteOrderFromList(n), x = !1, this.getOrderNum()), [3, 4];
            case 3:
              return s = t.sent(), x = !1, wx.showToast({
                title: "取消失败，请重试",
                icon: "none",
                duration: 2e3
              }), d.reporter.addReport({
                event_name: "cancelOrderError",
                key: "catchError",
                detail: {
                  orderId: n,
                  errcode: s
                }
              }), d.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _getScanOrderBaseParam: function(e, r) {
      void 0 === r && (r = 1);
      var t = {
        pageSize: i.PageSize,
        sortType: 2,
        needTotalNum: !0,
        pageNum: r
      };
      return "all" !== e && "pendingComment" !== e && (t.orderStatus = i.TabStatus[e]), "pendingComment" === e && (t.evaluationStatus = 1), t
    },
    _getTabView: function(e) {
      return T[e || this.data.currentTab]
    },
    onTapBtnDelete: function(e) {
      var r = Number(e.target.dataset.orderid);
      this.setData({
        "dialog.dialogOpen": !0,
        deleteOrderId: r
      })
    },
    _deleteOrderFromList: function(e) {
      var r = this._getTabView();
      r.deleteOrder(e), this.setData({
        orders: r.orderList
      })
    },
    _changeStatus: function(e, r) {
      var t = this._getTabView();
      t.changeToNextStatus(e, r), this.setData({
        orders: t.orderList
      })
    },
    isLocked: function() {
      return this.data.showTopLoading || this.data.showBottomLoading
    },
    _wxReporOrder: function(r) {
      var t = r.orderId,
        o = r.order_status;
      try {
        var n = this.data.orders.find((function(e) {
          return Number(e.orderKey.orderId) === Number(t)
        }));
        if (!n) return;
        n.orderInfo.orderProductInfo.forEach((function(r) {
          p.default(f.default.EVENT_NAME.WXDATA_ORDER_STATUS, e(e({}, h.default.getBaseOrderInfo(n, r)), {
            order_status: o
          }))
        }))
      } catch (e) {
        console.log(e.message)
      }
    },
    onTapShowCouponCode: function(e) {
      var r = e.target.dataset.orderid,
        t = this.data.orders.find((function(e) {
          return e.orderId === r
        })) || {};
      console.log("order: ", t);
      var o = t.orderInfo.orderCouponcodeInfo,
        n = void 0 === o ? {} : o,
        a = {
          url: "plugin-private://wx34345ae5855f892d/pages/qrcodeVerify/qrcodeVerify?orderId=" + r,
          success: function(e) {
            console.log("redirectTo suc", e), e.eventChannel.emit("init", {
              orderCouponcodeInfo: n
            })
          },
          fail: function(e) {
            console.log("redirectTo fail", e)
          }
        };
      this._navigateTo(a)
    },
    onTapComment: function(r) {
      var t, o, n, a, i, s, d = r.target.dataset.orderid,
        c = this.data.orders.find((function(e) {
          return e.orderId === d
        }));
      wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/addComment/addComment?orderId=" + d
      });
      var u = null === (t = c.productList) || void 0 === t ? void 0 : t.map((function(e) {
        return e.productId + ":" + e.skuId + ":" + e.productPriceText + ":" + e.productCnt
      })).join(":#:");
      _(e(e({}, P), {
        event_id: "6",
        order_id: c.orderId,
        status: c.status,
        skus: u,
        create_time: null !== (n = null === (o = c.createTime) || void 0 === o ? void 0 : o.toString()) && void 0 !== n ? n : "",
        amount: null !== (i = null === (a = c.priceText) || void 0 === a ? void 0 : a.orderPriceText) && void 0 !== i ? i : "",
        button_name: "14",
        source: c.productList && (null === (s = c.productList[0]) || void 0 === s ? void 0 : s.productType),
        order_rating_status: c.evaluationStatus
      }))
    },
    onTapExpressInfo: function(e) {
      var r = this.data.orders[e.currentTarget.dataset.idx];
      r && (r.expressInfoSummary.showList ? wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/expressInfoList/expressInfoList",
        events: {},
        success: function(e) {
          e.eventChannel.emit("init", {
            expressInfoList: r.expressInfoList,
            productListToDeliver: r.productListToDeliver
          })
        },
        fail: function(e) {
          d.reporter.addReport({
            event_name: "jumpExpressDetailFail",
            key: "apiFail",
            detail: e
          }), d.reporter.send()
        }
      }) : this.jumpNewExpressQueryMP(r))
    },
    getAddress: function() {
      var e;
      return r(this, void 0, void 0, (function() {
        var r, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, o.default.getAddress()];
            case 1:
              return r = t.sent(), (n = null === (e = r.addressList) || void 0 === e ? void 0 : e.find((function(e) {
                var r;
                return 1 === (null === (r = e.addressType) || void 0 === r ? void 0 : r.pickup)
              }))) && this.setData({
                retailerAddressInfo: n
              }), [3, 3];
            case 2:
              return t.sent(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getPickupAddress: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, n, a, i;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, o.default.getPickupAddress({})];
            case 1:
              return e = t.sent(), console.log("addressResp: ", e), r = e.errcode, n = e.pickupAddressList, a = void 0 === n ? [] : n, 0 === r && (i = {}, a.forEach((function(e) {
                var r = e.addressId;
                i[void 0 === r ? "" : r] = e
              })), this.setData({
                pickupAddressListMap: i
              })), [3, 3];
            case 2:
              return t.sent(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onRetailerAddressTap: function(e) {
      return r(this, void 0, void 0, (function() {
        var r, o, n, a, i, s, d, c, u, l, p, h;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (r = this.data, o = r.orders, n = r.pickupAddressListMap, a = void 0 === n ? {} : n, i = r.retailerAddressInfo, s = e.currentTarget.dataset.idx, d = o[s] || {}, c = d.orderInfo, u = (void 0 === c ? {} : c).deliveryInfo, l = (void 0 === u ? {} : u).pickupAddressId, !(p = a[l] || i).addressInfo) return [2];
              t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, wx.openLocation({
                latitude: p.addressInfo.lat,
                longitude: p.addressInfo.lng,
                name: p.name,
                address: p.addressInfo.detailInfo
              })];
            case 2:
              return t.sent(), [3, 4];
            case 3:
              return h = t.sent(), console.error(h), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    setTabs: function() {
      return r(this, void 0, void 0, (function() {
        var e, r, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, this.getCanUseComment()];
            case 1:
              return e = t.sent(), this.setData({
                canUseComment: e
              }), e || (r = this.data.navtab, o = r.findIndex((function(e) {
                return "pendingComment" === e.id
              })), r.splice(o, 1), this.setData({
                navtab: r
              })), [2]
          }
        }))
      }))
    }
  }
});
var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, a = arguments.length; r < a; r++)
        for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, a) {
    return new(r || (r = Promise))((function(o, n) {
      function i(e) {
        try {
          c(a.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          c(a.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((a = a.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, a, o, n, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, a && (o = 2 & n[0] ? a.return : n[0] ? a.throw || ((o = a.return) && o.call(a), 0) : a.next) && !(o = o.call(a, n[1])).done) return o;
            switch (a = 0, o && (n = [2 & n[0], o.value]), n[0]) {
              case 0:
              case 1:
                o = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, a = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!o || n[1] > o[0] && n[1] < o[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < o[1]) {
                  i.label = o[1], o = n;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(n);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], a = 0
          } finally {
            r = o = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("../../libs/cgi"),
  o = require("../../libs/reporter"),
  n = require("../../viewModels/cps/baseVM"),
  i = require("../../libs/logger/index"),
  s = require("../../libs/util"),
  c = require("../../libs/actionReport/commonReport"),
  d = require("../../behaviors/commonBehavior"),
  u = require("../../libs/request/productMinorRequest/cgi"),
  p = c.default.getLogidReporter(20874),
  l = (c.default.getLogidReporter(21047), c.default.getLogidReporter(21376));
Page({
  productVm: new n.default,
  behaviors: [d.default],
  data: {
    navbar: {
      title: ""
    },
    navBgColor: "rgba(255,255,255,0)",
    navClass: "",
    headSwiper: [{
      src: ""
    }],
    shopInfo: {
      name: "",
      headImg: ""
    },
    productId: "",
    appId: "",
    shopWindowId: "",
    productInfo: {},
    amsProductAppId: "",
    amsProductDetailPage: "",
    prerenderReportQuery: {
      eventTime: 0,
      isPreRender: 0
    },
    canNaviDirectly: 0,
    reportQuery: {
      productId: "",
      productSource: 2,
      result: 1,
      actionScene: "halfpage_cps"
    },
    isLoading: !1,
    businessId: 0
  },
  onLoad: function(e) {
    this.getShopCenter();
    var t = !1;
    if (e.openMode && "push" === e.openMode && (t = !0), e.productId) {
      var r = e.productId,
        a = e.shopWindowId ? e.shopWindowId : "",
        n = e.businessId ? Number(e.businessId) : 0;
      this.setData({
        productId: r,
        isPush: t,
        shopWindowId: a,
        "reportQuery.productId": r,
        businessId: n
      }), this.loadProduct();
      var i = wx.getAccountInfoSync().miniProgram.appId,
        d = s.compareVersion(c.default.systemInfo.libVersion, "2.13.0");
      this.setData({
        appId: i,
        canNaviDirectly: d
      })
    } else wx.showToast({
      title: "初始化失败，缺少必要参数",
      icon: "none",
      duration: 2e3
    }), o.reporter.addReport({
      event_name: "initProductDetailErrorChannel",
      key: "catchError",
      page: "productDetail",
      detail: {
        data: {
          query: e
        }
      }
    }), o.reporter.send()
  },
  onShow: function() {
    var t = this;
    i.default.log("page onshow");
    var r = wx.getEnterOptionsSync();
    i.default.log("wx.getEnterOptionsSync res:", r);
    var a = wx.getLaunchOptionsSync();
    i.default.log("wx.getLaunchOptionsSync res:", a);
    var o = a.prerender ? 1 : 0,
      n = Math.floor((new Date).getTime());
    this.setData({
      "prerenderReportQuery.eventTime": n,
      "prerenderReportQuery.isPreRender": o
    }), r && r.nativeExtraData && 0 === r.nativeExtraData.isPreRender && l(e({}, this.data.prerenderReportQuery)), c.default.addInnerOptionsCbs((function() {
      var e = c.default.sceneNoteQuery;
      t.setData({
        prerenderReportQuery: Object.assign(t.data.prerenderReportQuery, e)
      })
    }))
  },
  loadProduct: function(e) {
    var n;
    return void 0 === e && (e = !0), t(this, void 0, void 0, (function() {
      var t, i, s, c, d, u;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            this.setData({
              isLoading: e
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), t = {
              productKey: {
                productId: this.data.productId
              },
              businessId: this.data.businessId
            }, [4, a.default.getProduct(t)];
          case 2:
            if (0 !== (i = r.sent()).errcode && 108e3 !== i.errcode) throw o.reporter.addReport({
              event_name: "loadProductErrorChannel",
              key: "errcode",
              page: "channel",
              detail: {
                productId: this.data.productId,
                errcode: i.errcode
              }
            }), o.reporter.send(), new Error(i.errmsg);
            return i.product ? (console.log("productDetail", i.product), s = this.productVm.getProductInfo(i.product), c = null === (n = s.info.amsProductInfo) || void 0 === n ? void 0 : n.detailPage, d = c.path, u = c.appid, this.setData({
              productInfo: s,
              initError: !1,
              isLoading: !1,
              amsProductAppId: u,
              amsProductDetailPage: d
            })) : this.setData({
              initError: !1,
              isLoading: !1
            }), [3, 4];
          case 3:
            return r.sent(), this._showToast("加载失败"), this.setData({
              isLoading: !1,
              initError: !0
            }), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  navigateToAmsProductAppFail: function() {
    o.reporter.addReport({
      event_name: "navigateToAmsProductAppFail",
      key: "catchError",
      detail: {
        productId: this.data.productId,
        amsProductDetailPage: this.data.amsProductDetailPage,
        amsProductAppId: this.data.amsProductAppId
      }
    }), o.reporter.send()
  },
  getShopCenter: function() {
    return t(this, void 0, void 0, (function() {
      var e, t;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, u.GetShopCenter()];
          case 1:
            return 0 !== (e = r.sent()).errcode ? (wx.showToast({
              title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
              icon: "none",
              duration: 2e3
            }), o.reporter.addReport({
              event_name: "getShopCenterError_channel",
              key: "errcode",
              detail: {
                resp: e
              }
            }), o.reporter.send()) : (this.setData({
              "shopInfo.headImg": e.headImg,
              "shopInfo.name": e.name
            }), console.log(this.data.shopInfo)), [3, 3];
          case 2:
            return t = r.sent(), o.reporter.addReport({
              event_name: "getShopCenterError_channel",
              key: "catchError",
              detail: {
                error: t
              }
            }), o.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapBtnBuy: function() {
    var e = this;
    this.data.isLoading ? this._showToast("数据加载中，请稍后再试") : (0, require("/__wx__/plugin-private-api").navigateToMiniProgramDirectly)({
      appId: this.data.amsProductAppId,
      path: this.data.amsProductDetailPage,
      fail: function() {
        e._reportNaviFail()
      },
      success: function() {
        e._reportNaviSuccess()
      }
    })
  },
  onTapShopName: function() {
    var e = this.data.appId;
    this._backToFullScreen(e, "/pages/index/index")
  },
  close: function() {
    this._navigateBackNative()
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
  naviToAmsProductAppFail: function() {
    this._reportNaviFail()
  },
  naviToAmsProductAppSuccess: function() {
    this._reportNaviSuccess()
  },
  _backToFullScreen: function(e, t) {
    var r = {
      appId: e,
      path: t,
      scene: 1,
      shopWindowId: this.data.shopWindowId
    };
    console.log(">>>>backToFullScreen extraData", r), wx.navigateBackNative({
      extraData: r,
      success: function(e) {
        console.log("navigateBackNative success", e)
      },
      fail: function(e) {
        console.log("navigateBackNative fail", e)
      }
    })
  },
  _reportNaviSuccess: function() {
    p(e({}, Object.assign(this.data.reportQuery, {
      result: 1,
      widgetId: "cps_buy",
      productSource: 2
    })))
  },
  _reportNaviFail: function() {
    p(e({}, Object.assign(this.data.reportQuery, {
      result: 0,
      widgetId: "cps_buy",
      productSource: 2
    }))), o.reporter.addReport({
      event_name: "navigateToAmsProductAppFail",
      key: "catchError",
      detail: {
        productId: this.data.productId,
        amsProductDetailPage: this.data.amsProductDetailPage,
        amsProductAppId: this.data.amsProductAppId
      }
    }), o.reporter.send()
  },
  _showToast: function(e, t, r) {
    void 0 === t && (t = "none"), void 0 === r && (r = 2e3), wx.showToast({
      title: e,
      icon: t,
      duration: r
    })
  }
});
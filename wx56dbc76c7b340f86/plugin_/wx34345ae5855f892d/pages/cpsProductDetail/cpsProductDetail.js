var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, o = arguments.length; r < o; r++)
        for (var a in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, o) {
    return new(r || (r = Promise))((function(a, n) {
      function i(e) {
        try {
          c(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          c(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function c(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      c((o = o.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, o, a, n, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
            if (r = 1, o && (a = 2 & n[0] ? o.return : n[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, n[1])).done) return a;
            switch (o = 0, a && (n = [2 & n[0], a.value]), n[0]) {
              case 0:
              case 1:
                a = n;
                break;
              case 4:
                return i.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                i.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  i = 0;
                  continue
                }
                if (3 === n[0] && (!a || n[1] > a[0] && n[1] < a[3])) {
                  i.label = n[1];
                  break
                }
                if (6 === n[0] && i.label < a[1]) {
                  i.label = a[1], a = n;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(n);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            n = t.call(e, i)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            r = a = 0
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
var o = require("@tencent/wxa-ui-report"),
  a = require("../../libs/cgi"),
  n = require("../../libs/reporter"),
  i = require("../../viewModels/cps/baseVM"),
  s = require("../../libs/actionReport/commonReport"),
  c = require("../../libs/util"),
  d = require("../../behaviors/commonBehavior"),
  u = s.default.getLogidReporter(20874),
  p = s.default.getLogidReporter(20720);
Page(o.wrapPageConfigWithReport({
  options: {
    styleIsolation: "page-apply-shared"
  },
  productVm: new i.default,
  behaviors: [d.default],
  data: {
    navbar: {
      title: ""
    },
    navBgColor: "rgba(255,255,255,1)",
    navClass: "",
    headSwiper: [{
      src: ""
    }],
    productId: "",
    appId: "",
    shopWindowId: "",
    productInfo: {},
    amsProductAppId: "",
    amsProductDetailPage: "",
    currentHeadSwiperIndex: 0,
    canNaviDirectly: 0,
    isLoading: !0,
    isOffShelf: !1,
    reportQuery: {
      productId: "",
      productSource: 2,
      result: 1,
      requestId: "",
      scene: 1e3
    },
    showHomeIcon: !1,
    _pageName: "cpsProductDetail",
    enterOptionScene: 0,
    goodsRecommendScrollHeight: 0,
    goodsRecommendInVisibleArea: !1
  },
  onLoad: function(e) {
    return t(this, void 0, void 0, (function() {
      var t, o, a, i, d, u, p;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return t = wx.getLaunchOptionsSync(), o = wx.getEnterOptionsSync(), a = o.scene, console.log(">>>>cps detail enterOptionScene>>>>", a, o), this.setData({
              enterOptionScene: a
            }), e.productId ? (i = e.productId, this.setData({
              productId: i,
              "reportQuery.productId": i,
              "reportQuery.scene": t.scene
            }), [4, this.loadProduct()]) : [3, 2];
          case 1:
            return r.sent(), this.getRecommendPosition(), [3, 3];
          case 2:
            wx.showToast({
              title: "初始化失败，缺少必要参数",
              icon: "none",
              duration: 2e3
            }), n.reporter.addReport({
              event_name: "initProductDetailError",
              key: "catchError",
              page: "cpsProductDetail",
              detail: {
                data: {
                  query: e
                }
              }
            }), n.reporter.send(), r.label = 3;
          case 3:
            return d = !1, 1 === (u = getCurrentPages()).length && u[0] === this && (d = !0), p = c.compareVersion(s.default.systemInfo.libVersion, "2.13.0"), this.setData({
              showHomeIcon: d,
              canNaviDirectly: p
            }), s.default.sessionParams.queryId || s.default.setSessionParams({
              queryId: s.default.getPath()[1]
            }), this._reportPageImpr(), [2]
        }
      }))
    }))
  },
  onShow: function() {
    s.default.sessionParams.queryId || s.default.setSessionParams({
      queryId: s.default.getPath()[1]
    }), this.data.isLoading || this._reportPageImpr()
  },
  onTapHomeBtn: function() {
    wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapNavBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  onShareAppMessage: function() {
    var e, t, r;
    return (null === (e = this.data.productInfo) || void 0 === e ? void 0 : e.info.title) ? {
      title: null === (t = this.data.productInfo) || void 0 === t ? void 0 : t.info.title,
      imageUrl: null === (r = this.data.productInfo) || void 0 === r ? void 0 : r.info.headImg[0]
    } : {}
  },
  loadProduct: function(e) {
    return void 0 === e && (e = !0), t(this, void 0, void 0, (function() {
      var t, o, i, s, c;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            t = wx.getLaunchOptionsSync(), this.setData({
              isLoading: e
            }), r.label = 1;
          case 1:
            return r.trys.push([1, 3, , 4]), o = {
              productKey: {
                productId: this.data.productId
              },
              scene: t.scene
            }, [4, a.default.getProduct(o)];
          case 2:
            if (0 !== (i = r.sent()).errcode && 108e3 !== i.errcode && 104e3 !== i.errcode) throw n.reporter.addReport({
              event_name: "getCpsProductError",
              key: "errcode",
              page: "cpsProductDetail",
              detail: {
                productId: this.data.productId,
                errcode: i.errcode
              }
            }), n.reporter.send(), new Error(i.errmsg);
            if (!i.product) throw new Error;
            return (s = this.productVm.getProductInfo(i.product)).isOffShelf ? (this.setData({
              isLoading: !1,
              isOffShelf: !0
            }), [2]) : (s.isMovie && this.setData({
              navBgColor: "#3A4F64"
            }), this.setData({
              productInfo: s,
              initError: !1,
              isLoading: !1,
              amsProductAppId: s.detailPageAppid,
              amsProductDetailPage: s.detailPagePath,
              "navbar.title": "商品详情",
              "reportQuery.requestId": i.requestId
            }), [3, 4]);
          case 3:
            return c = r.sent(), console.error("init page error:", c), n.reporter.addReport({
              event_name: "getCpsProductError",
              key: "catchError",
              page: "cpsProductDetail",
              detail: {
                productId: this.data.productId,
                errcode: c
              }
            }), n.reporter.send(), this.setData({
              isLoading: !1,
              initError: !0
            }), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  getRecommendPosition: function() {
    var e = this;
    this.createSelectorQuery().select("#goodsRecommendId").boundingClientRect((function(t) {
      var r = wx.getSystemInfoSync().windowHeight,
        o = t.top;
      (r || o) && (e.data.goodsRecommendScrollHeight = o + 56 - r + 92 + 88, e.data.goodsRecommendScrollHeight <= 0 && e.setData({
        goodsRecommendInVisibleArea: !0
      }))
    })).exec()
  },
  onPageScroll: function(e) {
    var t = e.scrollTop || 0,
      r = this.data.goodsRecommendScrollHeight,
      o = this.data.goodsRecommendInVisibleArea;
    0 !== r && t >= r && !o && this.setData({
      goodsRecommendInVisibleArea: !0
    })
  },
  onHeadSwiperChange: function(e) {
    this.setData({
      currentHeadSwiperIndex: e.detail.current
    })
  },
  naviToAmsProductAppFail: function() {
    this._reportNaviFail()
  },
  naviToAmsProductAppSuccess: function() {
    this._reportNaviSuccess()
  },
  onTapBtnBuy: function() {
    return t(this, void 0, void 0, (function() {
      var e = this;
      return r(this, (function(t) {
        return this.data.isLoading ? (this._showToast("数据加载中，请稍后再试"), [2]) : ((0, require("/__wx__/plugin-private-api").navigateToMiniProgramDirectly)({
          appId: this.data.amsProductAppId,
          path: this.data.amsProductDetailPage,
          fail: function() {
            e._reportNaviFail()
          },
          success: function() {
            e._reportNaviSuccess()
          }
        }), [2])
      }))
    }))
  },
  _reportNaviSuccess: function() {
    u(e({}, Object.assign(this.data.reportQuery, {
      result: 1,
      widgetId: "cps_buy",
      productSource: 2
    })))
  },
  _reportNaviFail: function() {
    u(e({}, Object.assign(this.data.reportQuery, {
      result: 0,
      widgetId: "cps_buy",
      productSource: 2
    }))), n.reporter.addReport({
      event_name: "navigateToAmsProductAppFail",
      key: "catchError",
      detail: {
        productId: this.data.productId,
        amsProductDetailPage: this.data.amsProductDetailPage,
        amsProductAppId: this.data.amsProductAppId
      }
    }), n.reporter.send()
  },
  _showToast: function(e, t, r) {
    void 0 === t && (t = "none"), void 0 === r && (r = 2e3), wx.showToast({
      title: e,
      icon: t,
      duration: r
    })
  },
  _reportPageImpr: function() {
    p(Object.assign(this.data.reportQuery, {
      productSource: 2
    }))
  }
}));
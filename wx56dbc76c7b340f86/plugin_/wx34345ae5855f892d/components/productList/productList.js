Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../behaviors/reachBottom"),
  e = require("../../libs/wxReport/index"),
  o = require("../../libs/wxReport/product/index"),
  r = require("../../libs/wxReport/constant"),
  a = require("../../libs/actionReport/commonReport"),
  d = require("../../stores/globalStore"),
  i = require("../../libs/util"),
  s = a.default.getLogidReporter(23164),
  n = null,
  c = !1,
  p = a.default.getLogidReporter(24477),
  u = [];
Component({
  options: {
    pureDataPattern: /^_/
  },
  behaviors: [t.default],
  properties: {
    products: {
      type: Array
    },
    loading: {
      type: Boolean,
      value: !1
    },
    extClass: {
      type: String,
      value: ""
    },
    addCartIcon: {
      type: Boolean,
      value: !1
    },
    showLimitedDiscount: {
      type: Boolean,
      value: !1
    },
    positionId: {
      type: String,
      value: "0"
    },
    pageName: {
      type: String,
      value: ""
    },
    nowProductCnt: {
      type: Number,
      value: 0
    },
    isMoreProduct: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    _observerMap: new Map,
    _viewPort: void 0,
    _systemInfo: void 0,
    justSeeProdctId: "",
    showTopHeight: 0,
    nowUid: ""
  },
  observers: {
    products: function(t) {
      var e = this;
      if (t && t.length > 0) {
        if ((null == t ? void 0 : t.length) === (null == n ? void 0 : n.length) && c) return;
        n = t, c = !0, this.createSelectorQuery().select("#listWrapperBox").boundingClientRect((function(t) {
          var o, r;
          t && (e.setData({
            _viewPort: {
              top: -1 * Math.max(t.top, 0),
              bottom: -1 * Math.max((null === (o = e.data._systemInfo) || void 0 === o ? void 0 : o.screenHeight) - t.bottom, 0),
              left: -1 * Math.max(t.left, 0),
              right: -1 * Math.max((null === (r = e.data._systemInfo) || void 0 === r ? void 0 : r.screenWidth) - t.right, 0)
            }
          }), e.updateObserverMap(), e.triggerEvent("passProductListTop", {
            top: t.top
          }))
        })).exec()
      }
    }
  },
  lifetimes: {
    created: function() {
      this.setData({
        _observerMap: new Map,
        _systemInfo: wx.getSystemInfoSync()
      }), this.data.nowUid = i.uuid()
    },
    attached: function() {
      this.setData({
        justSeeProdctId: d.default.justSeeProdctId
      })
    },
    detached: function() {
      this.data._observerMap.forEach((function(t) {
        t.reported || t.observer.disconnect()
      })), this.data._observerMap = void 0, u.length && p({
        pageName: this.data.pageName,
        widgetId: "recommand_product",
        action: 2,
        pageSessionId: this.data.nowUid,
        content: JSON.stringify(u)
      }), u = []
    }
  },
  pageLifetimes: {
    show: function() {
      this.setData({
        justSeeProdctId: d.default.justSeeProdctId
      })
    }
  },
  methods: {
    updateObserverMap: function() {
      var t = this,
        e = new Set;
      this.data.products && this.data.products.length > 0 && this.data.products.forEach((function(o) {
        if (e.add(o.productId), !t.data._observerMap.has(o.productId)) {
          var r = t.createIntersectionObserver({
            thresholds: [1]
          });
          t.data._observerMap.set(o.productId, {
            reported: !1,
            observer: r
          }), r.relativeToViewport(t.data._viewPort).observe("#listItem" + o.productId, (function(e) {
            1 === e.intersectionRatio && t.onProductImpr(o)
          }))
        }
      })), this.data._observerMap.forEach((function(o, r) {
        e.has(r) || (o.observer.disconnect(), t.data._observerMap.delete(r))
      }))
    },
    onProductImpr: function(t) {
      this.triggerEvent("itemImpr", {
        product: t
      });
      var e = this.data,
        o = e.isMoreProduct,
        r = e.nowUid;
      o ? (u.push({
        productId: t.productId,
        productSource: t.isCpsProduct ? "cps" : "minishop"
      }), (null == u ? void 0 : u.length) > 7 && (p({
        pageName: this.data.pageName,
        widgetId: "recommand_product",
        action: 2,
        pageSessionId: r,
        content: JSON.stringify(u)
      }), u = [])) : this.data.pageName && s({
        pageName: this.data.pageName,
        productId: t.productId,
        action: 1,
        result: 1,
        productSource: t.isCpsProduct ? "cps" : "minishop"
      });
      var a = this.data._observerMap.get(t.productId);
      a && (a.reported = !0, a.observer.disconnect())
    },
    onReachBottom: function() {
      this.triggerEvent("bottom")
    },
    onTapProduct: function(t) {
      var a = this.data.products.find((function(e) {
        return e.productId === t.currentTarget.dataset.id
      }));
      this.triggerEvent("tapProduct", {
        id: t.currentTarget.dataset.id,
        product: a
      }), e.default(r.default.EVENT_NAME.WXDATA_CLICK_GOODS, o.default.getBaseProductInfo(a.productObj));
      var d = this.data,
        i = d.isMoreProduct,
        n = d.nowUid;
      i ? p({
        pageName: this.data.pageName,
        widgetId: "recommand_product",
        action: 1,
        pageSessionId: n,
        content: JSON.stringify({
          click_product_id: a.productId,
          click_product_source: a.isCpsProduct ? "cps" : "minishop"
        })
      }) : this.data.pageName && s({
        pageName: this.data.pageName,
        productId: a.productId,
        action: 2,
        result: 1,
        productSource: a.isCpsProduct ? "cps" : "minishop"
      })
    },
    onTapAddCart: function(t) {
      var e = t.target.dataset.id;
      this.triggerEvent("addCart", {
        productId: e
      })
    }
  }
});
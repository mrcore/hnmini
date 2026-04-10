var t = function(t, e, o, r) {
    return new(o || (o = Promise))((function(n, i) {
      function c(t) {
        try {
          a(r.next(t))
        } catch (t) {
          i(t)
        }
      }

      function d(t) {
        try {
          a(r.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function a(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(c, d)
      }
      a((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var o, r, n, i, c = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: d(0),
      throw: d(1),
      return: d(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function d(i) {
      return function(d) {
        return function(i) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; c;) try {
            if (o = 1, r && (n = 2 & i[0] ? r.return : i[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, i[1])).done) return n;
            switch (r = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return c.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                c.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = c.ops.pop(), c.trys.pop();
                continue;
              default:
                if (!(n = c.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  c = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  c.label = i[1];
                  break
                }
                if (6 === i[0] && c.label < n[1]) {
                  c.label = n[1], n = i;
                  break
                }
                if (n && c.label < n[2]) {
                  c.label = n[2], c.ops.push(i);
                  break
                }
                n[2] && c.ops.pop(), c.trys.pop();
                continue
            }
            i = e.call(t, c)
          } catch (t) {
            i = [6, t], r = 0
          } finally {
            o = n = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, d])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/cgi"),
  r = require("../../libs/actionReport/commonReport"),
  n = require("../../libs/reporter"),
  i = require("../../stores/globalStore"),
  c = r.default.getLogidReporter(24069),
  d = {
    0: "小商店",
    1: "麦宝",
    2: "京东",
    3: "拼多多",
    4: "有赞",
    5: "唯品会",
    6: "魔筷",
    7: "当当",
    8: "寺库"
  };
Component({
  options: {
    addGlobalClass: !0
  },
  properties: {
    productId: {
      type: String
    },
    source: {
      type: Number
    },
    inVisibleArea: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    hasGetData: !1,
    hasVisibleReport: !1,
    recommendGoodsList: [],
    recommendProducts: "",
    recommendBackendProducts: "",
    nowUuid: ""
  },
  observers: {
    productId: function(t) {
      this.getGoodsRecommend(t)
    },
    inVisibleArea: function(t) {
      t && this.visibleReport()
    }
  },
  lifetimes: {
    created: function() {
      this.data.nowUuid = function() {
        for (var t = [], e = 0; e < 36; e++) t[e] = "0123456789abcdef".substr(Math.floor(16 * Math.random()), 1);
        return t[14] = "4", t[19] = "0123456789abcdef".substr(3 & t[19] | 8, 1), t[8] = "-", t[13] = "-", t[18] = "-", t[23] = "-", t.join("")
      }()
    }
  },
  methods: {
    getContent: function(t, e) {
      void 0 === t && (t = ""), void 0 === e && (e = "");
      var o = this.properties,
        r = o.productId,
        n = o.source,
        i = this.data,
        c = i.recommendProducts,
        d = {
          product_id: r,
          product_source: n,
          recommend_backend_products: i.recommendBackendProducts,
          recommend_products: c,
          click_product_id: t,
          click_product_source: e
        };
      return JSON.stringify(d)
    },
    visibleReport: function() {
      var t = this.data,
        e = t.inVisibleArea,
        o = t.hasVisibleReport,
        r = t.recommendGoodsList,
        n = t.nowUuid;
      e && r.length && !o && (this.data.hasVisibleReport = !0, c({
        widgetId: "recommand_section",
        action: 2,
        pageSessionId: n,
        content: this.getContent()
      }))
    },
    loadReport: function() {
      var t = this.data.nowUuid;
      c({
        widgetId: "recommand_section",
        action: 4,
        pageSessionId: t,
        content: this.getContent()
      })
    },
    loadPageReport: function() {
      var t = this.data.nowUuid;
      c({
        widgetId: "",
        action: 3,
        pageSessionId: t,
        content: this.getContent()
      })
    },
    clickProductReport: function(t, e) {
      this.reportData("点击商品", {
        content: this.getContent(String(t), String(e))
      });
      var o = this.data.nowUuid;
      c({
        widgetId: "recommand_product",
        action: 1,
        pageSessionId: o,
        content: this.getContent(String(t), String(e))
      })
    },
    clickAllProductReport: function() {
      this.reportData("点击全部", {
        content: this.getContent()
      });
      var t = this.data.nowUuid;
      c({
        widgetId: "recommand_more",
        action: 1,
        pageSessionId: t,
        content: this.getContent()
      })
    },
    reportByPage: function(t) {
      var e = this.data.nowUuid;
      c({
        widgetId: t,
        action: 1,
        pageSessionId: e,
        content: this.getContent()
      })
    },
    reportData: function(o, r) {
      return void 0 === r && (r = {}), t(this, void 0, void 0, (function() {
        var t, i, c, d, a;
        return e(this, (function(e) {
          return t = this.properties.productId, i = this.data, c = i.recommendProducts, d = i.recommendBackendProducts, a = {
            productId: t,
            recommendProducts: c,
            recommendBackendProducts: d,
            info: r
          }, n.reporter.addReport({
            event_name: "goodsRecommend",
            key: o,
            detail: a
          }), n.reporter.send(), [2]
        }))
      }))
    },
    getGoodsRecommend: function(r) {
      return t(this, void 0, void 0, (function() {
        var t, n, i, c, a;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              if (this.data.hasGetData) return [2];
              this.reportData("总量"), this.data.hasGetData = !0, this.loadPageReport(), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), t = {
                productKey: {
                  productId: r
                },
                returnnum: 3
              }, console.log("GetRecommProduct params", t), [4, o.default.GetRecommProduct(t)];
            case 2:
              return n = e.sent(), console.log("GetRecommProduct success", n), (i = (null == n ? void 0 : n.product) || []).length > 0 && (this.data.recommendBackendProducts = i.map((function(t) {
                var e;
                return (null === (e = null == t ? void 0 : t.productKey) || void 0 === e ? void 0 : e.productId) + ":" + t.source + ":" + t.productScore
              })).join("|")), console.log("productList", i), (null == i ? void 0 : i.length) >= 3 ? (c = i.slice(0, 3).map((function(t) {
                var e, o, r, n, i = t.info || {},
                  c = (null === (e = null == i ? void 0 : i.amsProductInfo) || void 0 === e ? void 0 : e.platformId) || 0;
                return {
                  productId: null === (o = null == t ? void 0 : t.productKey) || void 0 === o ? void 0 : o.productId,
                  src: null === (r = null == i ? void 0 : i.headImg) || void 0 === r ? void 0 : r[0],
                  title: null == i ? void 0 : i.title,
                  price: Number((null === (n = null == i ? void 0 : i.skuList) || void 0 === n ? void 0 : n.minPrice) || 0) / 100,
                  source: t.source,
                  productScore: t.productScore,
                  platformId: c,
                  platformTitle: d[c]
                }
              })), this.data.recommendProducts = c.map((function(t) {
                return t.productId + ":" + t.source + ":" + t.productScore
              })).join("|"), this.reportData("成功"), this.setData({
                recommendGoodsList: c
              }), this.loadReport(), this.visibleReport(), [2]) : (this.loadReport(), 108044 === (null == n ? void 0 : n.errcode) ? (this.reportData("可推荐商品不足", n), [2]) : (this.reportData("未知失败", n), [3, 4]));
            case 3:
              return a = e.sent(), this.reportData("失败", a), console.log("GetRecommProduct err", a), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    navigateRecommend: function(t) {
      var e, o, r = (null === (o = null === (e = null == t ? void 0 : t.currentTarget) || void 0 === e ? void 0 : e.dataset) || void 0 === o ? void 0 : o.data) || {},
        n = null == r ? void 0 : r.productId,
        i = (null == r ? void 0 : r.source) || 1;
      if (n && i) {
        var c = "plugin-private://wx34345ae5855f892d" + (1 === Number(i) ? "/pages/productDetail/productDetail" : "/pages/cpsProductDetail/cpsProductDetail") + "?productId=" + n;
        this.clickProductReport(n, i), 7 !== getCurrentPages().length ? wx.navigateTo({
          url: c,
          success: function(t) {
            console.log("redirectTo success", t)
          }
        }) : wx.redirectTo({
          url: c,
          success: function(t) {
            console.log("redirectTo success", t)
          }
        })
      }
    },
    navigateHome: function() {
      i.default.handleChangeJustSeeProdctId(this.properties.productId);
      this.clickAllProductReport(), wx.reLaunch({
        url: "/pages/index/index",
        fail: function(t) {
          console.log("reLaunch fail", t)
        }
      })
    }
  }
});
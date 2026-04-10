var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, o = 1, r = arguments.length; o < r; o++)
        for (var n in e = arguments[o]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, o, r) {
    return new(o || (o = Promise))((function(n, a) {
      function i(t) {
        try {
          c(r.next(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        try {
          c(r.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function c(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(i, s)
      }
      c((r = r.apply(t, e || [])).next())
    }))
  },
  o = function(t, e) {
    var o, r, n, a, i = {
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (o = 1, r && (n = 2 & a[0] ? r.return : a[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, a[1])).done) return n;
            switch (r = 0, n && (a = [2 & a[0], n.value]), a[0]) {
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
                i.label++, r = a[1], a = [0];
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
            a = e.call(t, i)
          } catch (t) {
            a = [6, t], r = 0
          } finally {
            o = n = 0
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
var r = require("../../libs/cgi"),
  n = require("../../viewModels/product/productListVM"),
  a = require("../../behaviors/reachBottom"),
  i = require("../../libs/actionReport/commonReport"),
  s = require("../../libs/reporter"),
  c = require("../../behaviors/commonBehavior"),
  u = require("../../libs/eventCenter"),
  d = new n.default,
  l = i.default.getLogidReporter(23284);
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default, c.default],
  data: {
    navbar: {
      title: ""
    },
    navBgColor: "rgba(255,255,255,0)",
    isLoading: !0,
    isLoadingNext: !1,
    initError: !1,
    productId: [],
    _pageName: "categoryProductList",
    products: [],
    pageInfo: {
      offset: 0
    },
    showHomeIcon: !1,
    _categoryName: "",
    showTopComp: !1
  },
  onLoad: function(t) {
    console.log("productDetail onLoad", t, decodeURIComponent(t.productId), decodeURIComponent(t.categoryName));
    var e = getCurrentPages();
    if (1 === e.length && e[0] === this && (console.log("category pages>>>"), this.setData({
        showHomeIcon: !0
      })), t.productId) {
      var o = decodeURIComponent(t.productId).split(",").map((function(t) {
        return Number(t)
      }));
      this.setData({
        productId: o,
        _categoryName: decodeURIComponent(t.categoryName) || ""
      }), this.loadList()
    } else this.setData({
      isLoading: !1
    });
    l({
      widgetId: "category_" + decodeURIComponent(t.categoryName),
      action: 1,
      query: ""
    }), l({
      widgetId: "category_product_page",
      action: 0,
      query: ""
    }), u.default.listen("doubleTaptoTop", (function() {
      console.log("double tap home"), wx.pageScrollTo && wx.pageScrollTo({
        scrollTop: 0
      })
    }))
  },
  onPageScroll: function(t) {
    console.log("page scroll", t);
    var e = t.scrollTop,
      o = this.data.showTopComp;
    console.log("show scroll search", e), e >= 800 ? o || this.setData({
      showTopComp: !0
    }) : o && this.setData({
      showTopComp: !1
    })
  },
  onTapHomeBtn: function() {
    wx.reLaunch({
      url: "/pages/index/index",
      fail: function(t) {
        console.log("reLaunch fail", t)
      }
    })
  },
  onShareAppMessage: function() {
    return {
      title: this.data._categoryName
    }
  },
  onTapRetry: function() {
    this.loadList()
  },
  onReachBottom: function() {
    console.log("[categoryProductList] onReachBottom"), this._isLocked() || this.loadList()
  },
  getBatchGetSPUInfo: function() {
    var n = this,
      a = [];
    return new Promise((function(i, s) {
      return e(n, void 0, void 0, (function() {
        var e, n, c, u;
        return o(this, (function(o) {
          switch (o.label) {
            case 0:
              if (!(a.length <= 10)) return [3, 5];
              if (e = this.data.pageInfo.offset, !(n = this._getNextPageProductIds()).length) return i({
                errcode: 0,
                products: a
              }), [3, 5];
              o.label = 1;
            case 1:
              return o.trys.push([1, 3, , 4]), [4, r.default.batchGetSPUInfo({
                productKeys: n
              })];
            case 2:
              return 0 !== (c = o.sent()).errcode ? (i(c), [3, 5]) : (this.setData({
                "pageInfo.offset": e + 10
              }), a.push.apply(a, c.products), a.length >= 10 ? (i(t(t({}, c), {
                products: a
              })), [3, 5]) : [3, 4]);
            case 3:
              return u = o.sent(), s(u), [3, 5];
            case 4:
              return [3, 0];
            case 5:
              return [2]
          }
        }))
      }))
    }))
  },
  loadList: function() {
    return e(this, void 0, void 0, (function() {
      var t, e, r;
      return o(this, (function(o) {
        switch (o.label) {
          case 0:
            this.setData({
              isLoading: !0,
              isLoadingNext: !0
            }), t = this.data.pageInfo.offset, o.label = 1;
          case 1:
            return o.trys.push([1, 3, , 4]), [4, this.getBatchGetSPUInfo()];
          case 2:
            if (0 !== (e = o.sent()).errcode) throw s.reporter.addReport({
              event_name: "categoryProductListError",
              key: "errcode",
              detail: {
                productId: this.data.productId,
                errcode: e.errcode
              }
            }), s.reporter.send(), new Error(e.errmsg);
            return this.setData({
              isLoading: !1,
              initError: !1
            }), !e.products || e.products.length <= 0 ? this.data.products.length || this.setData({
              products: []
            }) : (console.log(e.products), d.update(e.products, t > 0), this.setData({
              products: d.data
            })), this.setData({
              isLoadingNext: !1
            }), [3, 4];
          case 3:
            return r = o.sent(), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            }), this.setData({
              isLoading: !1,
              initError: !0,
              isLoadingNext: !1
            }), console.error(r), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  onTapNavBack: function() {
    l({
      widgetId: "category_product_back",
      action: 1,
      query: ""
    })
  },
  _getNextPageProductIds: function() {
    var t = this.data,
      e = t.pageInfo,
      o = t.productId,
      r = e.offset;
    return r >= o.length ? [] : o.slice(r, r + 10).filter((function(t) {
      return t
    })).map((function(t) {
      return {
        productId: t
      }
    }))
  },
  _isLocked: function() {
    return this.data.isLoading
  }
});
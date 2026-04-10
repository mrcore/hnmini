var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, a = 1, r = arguments.length; a < r; a++)
        for (var n in e = arguments[a]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, a, r) {
    return new(a || (a = Promise))((function(n, i) {
      function u(t) {
        try {
          s(r.next(t))
        } catch (t) {
          i(t)
        }
      }

      function o(t) {
        try {
          s(r.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(u, o)
      }
      s((r = r.apply(t, e || [])).next())
    }))
  },
  a = function(t, e) {
    var a, r, n, i, u = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: o(0),
      throw: o(1),
      return: o(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function o(i) {
      return function(o) {
        return function(i) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (a = 1, r && (n = 2 & i[0] ? r.return : i[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, i[1])).done) return n;
            switch (r = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return u.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                u.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(n = u.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  u = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  u.label = i[1];
                  break
                }
                if (6 === i[0] && u.label < n[1]) {
                  u.label = n[1], n = i;
                  break
                }
                if (n && u.label < n[2]) {
                  u.label = n[2], u.ops.push(i);
                  break
                }
                n[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            i = e.call(t, u)
          } catch (t) {
            i = [6, t], r = 0
          } finally {
            a = n = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, o])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/format"),
  n = require("../../libs/cgi"),
  i = require("../../libs/actionReport/commonReport"),
  u = require("../../libs/reporter"),
  o = i.default.getLogidReporter(20719);
Component({
  options: {
    addGlobalClass: !0
  },
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    productId: {
      type: Number
    },
    productSkus: {
      type: Object
    },
    title: {
      type: String
    },
    defaultImg: {
      type: String
    },
    cnt: {
      type: Number,
      default: 0
    },
    cntLimit: {
      type: Number
    },
    selectedSku: {
      type: Object
    },
    autoSelectSku: {
      type: Boolean,
      value: !0
    },
    limitedDiscountSkus: {
      type: Object
    },
    addShoppingCartButtonType: {
      type: Number,
      value: 0
    }
  },
  data: {
    open: !1,
    skuGroup: null,
    defaultSkuGroup: null,
    skuKeyNames: [],
    skuKeyNum: 0,
    allProductSkus: [],
    haveStockSkuValue: [],
    selectedSkuValue: [],
    invertedIndex: {},
    selectedSkuValueText: "",
    skuPreviewData: null,
    skus: null,
    defualtSku: null,
    disableType: {
      EMPTY_STOCK: 1,
      NO_SKU_TYPE: 2,
      AVAILABLE: 3,
      OFF_SHELF: 4
    },
    cntCtrlOption: {
      count: 0,
      limit: 0,
      msg: "",
      hideCntUnvalidate: !1,
      updateCountCtrlCachedValue: !1
    },
    previewImage: [],
    skuKeyValuePriority: {},
    type: "btn",
    skuList: [],
    isGetStockSuccess: !0,
    buyProductInfo: {
      productId: null,
      skuId: null,
      productCnt: 1,
      salePrice: "0"
    },
    upShoppingCartLoading: !1,
    addShoppingCartButtonClass: ""
  },
  observers: {
    productSkus: function(t) {
      if (t) {
        this._reset();
        for (var e = 0; e < t.length; e++) {
          for (var a = 0; a < t[e].productSkuInfo.saleParam.length; a++) {
            var r = t[e].productSkuInfo.saleParam[a];
            if (!r.categorys[r.categorys.length - 1].name) {
              this.setData({
                type: "list"
              });
              break
            }
          }
          if ("list" === this.data.type) break
        }
        console.log("onOpenSkuPop productSkus", this.data.type), "btn" === this.data.type ? this._init() : this._listInit()
      }
    },
    show: function(t) {
      this.setData({
        open: t
      })
    },
    cnt: function(t) {
      t && this.setData({
        "cntCtrlOption.count": t
      })
    },
    cntLimit: function(t) {
      t && this.setData({
        "cntCtrlOption.limit": t
      })
    },
    selectedSkuValue: function(t) {
      this.setData({
        selectedSkuValueText: t.join(" ")
      })
    },
    addShoppingCartButtonType: function(t) {
      0 === t ? this.setData({
        addShoppingCartButtonClass: ""
      }) : 1 === t && this.setData({
        addShoppingCartButtonClass: "circle"
      })
    }
  },
  methods: {
    close: function() {
      this.setData({
        open: !1
      }), this.triggerEvent("close")
    },
    preventScroll: function() {
      return !1
    },
    onTapSku: function(t) {
      var e, a = this,
        r = t.currentTarget.dataset.key,
        n = t.currentTarget.dataset.value,
        i = this.data.skuGroup,
        u = i[r][n],
        o = this.data.skuKeyNames.indexOf(r);
      if ((1 !== this.data.haveStockSkuValue[o].length || !u.selected) && u.disabled === this.data.disableType.AVAILABLE) {
        var s = !u.selected;
        for (var l in i)
          if (l === r) {
            var c = i[l];
            for (var d in c) c[d].selected = !1
          } u.selected = s;
        var h = this.data.skuKeyNames.indexOf(r);
        this.setData(((e = {})["selectedSkuValue[" + h + "]"] = s ? n : "", e)), this.setData({
          skuGroup: i
        }, (function() {
          a._updateSelectedSku()
        }))
      }
    },
    onTapSkuList: function(t) {
      var e = this,
        a = t.currentTarget.dataset.param,
        r = t.currentTarget.dataset.idx,
        n = this.data.skuList,
        i = n[r];
      if (console.log("onTapSku", a, i), 1 !== n.filter((function(t) {
          return t.disabled === e.data.disableType.AVAILABLE
        })).length && i.disabled === this.data.disableType.AVAILABLE) {
        var u = !i.selected;
        n.forEach((function(t) {
          t.selected = !1
        })), i.selected = u, this.setData({
          skuList: n
        }, (function() {
          e._updateSelectedSkuList()
        }))
      }
    },
    onCntChange: function(t) {
      var e = this.data.cntCtrlOption,
        a = t.detail.count,
        r = e.count;
      if (!(a === r || a > e.limit)) {
        this.setData({
          "cntCtrlOption.count": a
        });
        var n = this._getUpShoppingCartQuery({
          count: a,
          oldCount: r
        });
        this.upShoppingCart(n)
      }
    },
    onCtnUnvalidate: function(t) {
      var e = this,
        a = t.detail,
        r = a.type,
        n = a.limit;
      console.log("onProductCntUnvalidate", r, n);
      var i = this.data.cntCtrlOption,
        u = i.count;
      if (i.hideCntUnvalidate) this.setData({
        "cntCtrlOption.hideCntUnvalidate": !1
      });
      else if ("LOWER_ZERO" !== r) "EXCEED_LIMIT" === r && (u !== n && this.setData({
        "cntCtrlOption.count": n,
        "cntCtrlOption.updateCountCtrlCachedValue": !1,
        "cntCtrlOption.msg": ""
      }, (function() {
        var t = e._getUpShoppingCartQuery({
          count: n,
          oldCount: u
        });
        e.upShoppingCart(t)
      })), wx.showToast({
        title: "库存不足, 剩余" + n + "件",
        icon: "none",
        duration: 2e3
      }));
      else {
        if (this.data.upShoppingCartLoading) return;
        this.setData({
          "cntCtrlOption.count": 0
        });
        var o = this._getUpShoppingCartQuery({
          count: 0,
          oldCount: u
        });
        this.upShoppingCart(o)
      }
    },
    onDialogClose: function() {
      this.triggerEvent("close")
    },
    onTapAddShoppingCart: function() {
      return e(this, void 0, void 0, (function() {
        var t, e;
        return a(this, (function(a) {
          switch (a.label) {
            case 0:
              return this.data.upShoppingCartLoading ? [2] : (t = this.data.buyProductInfo.skuId) ? (e = this._getUpShoppingCartQuery(), [4, this.upShoppingCart(e, !1)]) : (wx.showToast({
                title: "请完整选择属性",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 1:
              return a.sent() && this.setData({
                "cntCtrlOption.count": 1
              }), o({
                result: 1,
                actionScene: 2,
                productId: t,
                skuId: "",
                couponPrice: 0,
                productSource: "",
                tempType: 1,
                skuNum: "plural"
              }), [2]
          }
        }))
      }))
    },
    onTapPic: function() {
      i.default.rememberContext = !0;
      var t = this.data.skuPreviewData.thumbImg;
      wx.previewImage({
        current: t,
        urls: [t]
      })
    },
    _init: function() {
      var e, a = this;
      try {
        var n = {},
          i = this.data.productSkus,
          o = this.data.limitedDiscountSkus,
          s = 0,
          l = [],
          c = i[0].productSkuInfo.saleParam.map((function(t) {
            return t.categorys[0].name
          })),
          d = {};
        c.forEach((function(t) {
          d[t] = []
        }));
        var h = c.length,
          p = new Array(c.length).fill(""),
          k = (null == o ? void 0 : o.length) ? this._getLimitMinMaxPrice(o, "salePrice") : this._getMinMaxPrice(i, "salePrice"),
          f = {};
        i.forEach((function(e, n) {
          var i, u, d = (null == o ? void 0 : o.length) && o.filter((function(t) {
              return t.skuId === e.skuKey.skuId
            })),
            h = e.editStatus,
            p = t(t({}, e.productSkuInfo), {
              salePrice: (null === (i = null == d ? void 0 : d[0]) || void 0 === i ? void 0 : i.salePrice) || e.productSkuInfo.salePrice
            });
          e.salePriceText = r.formatNormalizedPrice(r.normalizedPrice(p.salePrice)), e.marketPriceText = r.formatNormalizedPrice(r.normalizedPrice(p.marketPrice)), 5 !== h || p.stockInfo || a.setData({
            isGetStockSuccess: !1
          });
          var k = p.stockInfo && (null === (u = p.stockInfo) || void 0 === u ? void 0 : u.stockNum) ? p.stockInfo.stockNum : 0;
          s += k;
          var g = [],
            v = [];
          p.saleParam.forEach((function(t) {
            var e = t.categorys[0].name;
            g[c.indexOf(e)] = t.categorys[t.categorys.length - 1].name, v[c.indexOf(e)] = t.categorys[t.categorys.length - 1].priority || 0
          })), g.forEach((function(t) {
            f[t] ? f[t].push(e.skuKey.skuId) : f[t] = [e.skuKey.skuId]
          })), g.push({
            stock: k,
            img: p.thumbImg,
            salePrice: p.salePrice,
            salePriceText: e.salePriceText,
            skuKey: e.skuKey,
            id: n,
            priority: v,
            saleParam: p.saleParam
          }), l.push(g)
        })), console.log("[allProductSkus]", l), console.log("[sku invertedIndex]", f);
        for (var g = [], v = 0; v < h; v++) {
          g.push([]);
          for (var S = 0; S < l.length; S++)
            if (!((null === (e = l[S][h]) || void 0 === e ? void 0 : e.stock) <= 0)) {
              var m = l[S][v]; - 1 === g[v].indexOf(m) && g[v].push(m)
            }
        }
        console.log("haveStockSkuValue", g);
        var y = this.data.disableType.AVAILABLE,
          I = this.data.disableType.EMPTY_STOCK;
        c.forEach((function(t, e) {
          n[t] = {}, l.forEach((function(a) {
            var r, i = a[e];
            n[t][i] || (n[t][i] = {
              selected: !1,
              disabled: I,
              priority: null === (r = a[h]) || void 0 === r ? void 0 : r.priority[e]
            })
          })), g[e].forEach((function(e) {
            n[t][e].disabled = y
          })), d[t] = Object.keys(n[t]).sort((function(e, a) {
            return n[t][e].priority - n[t][a].priority
          }))
        }));
        var P = {
          thumbImg: this.data.defaultImg,
          stockNum: s,
          salePriceText: k
        };
        if (this.setData({
            skuGroup: n,
            defaultSkuGroup: this._copy(n),
            allProductSkus: l,
            haveStockSkuValue: g,
            skuKeyNames: c,
            skuKeyNum: h,
            selectedSkuValue: p,
            skus: i,
            defualtSku: P,
            skuPreviewData: this._copy(P),
            "cntCtrlOption.limit": s,
            previewImage: [this.data.defaultImg],
            skuKeyValuePriority: d,
            invertedIndex: f
          }), this.data.autoSelectSku) {
          var C = l.filter((function(t) {
              var e;
              return (null === (e = t[h]) || void 0 === e ? void 0 : e.stock) > 0
            })),
            b = 1 === C.length ? C[0][h] : null,
            _ = void 0;
          this.data.selectedSku && this.data.selectedSku.length && (_ = this.data.selectedSku[0]), console.log(">>>>>>>>>>>> sku", _, b);
          var T = (null == _ ? void 0 : _.skuId) || (null == b ? void 0 : b.skuKey.skuId);
          if (!T) return;
          var E = this._getSkuInfoBySkuId(T);
          E.saleParam.map((function(t) {
            return {
              key: t.categorys[0].name,
              val: t.categorys[t.categorys.length - 1].name
            }
          })).forEach((function(t) {
            var e = c.indexOf(t.key);
            e > -1 && (p[e] = t.val, n[t.key][t.val].selected = !0)
          })), (null == _ ? void 0 : _.skuId) && (_.cnt > (null == E ? void 0 : E.stock) && this.setData({
            "cntCtrlOption.hideCntUnvalidate": !0,
            "cntCtrlOption.updateCountCtrlCachedValue": !0,
            "cntCtrlOption.msg": "库存仅剩" + E.stock + "件"
          }), this.setData({
            "cntCtrlOption.count": _.cnt,
            "cntCtrlOption.limit": null == E ? void 0 : E.stock
          })), this.setData({
            selectedSkuValue: p,
            skuGroup: n
          }), this._updateSelectedSku(), console.log("[done init sku]", this.data)
        }
      } catch (t) {
        console.log(t), u.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "btn",
            error: t
          }
        }), u.reporter.send()
      }
    },
    _updateSelectedSku: function() {
      var t = this.data,
        e = t.selectedSkuValue,
        a = t.allProductSkus,
        n = t.skuKeyNames,
        i = t.skuKeyNum,
        u = t.invertedIndex,
        o = e.filter((function(t) {
          return "" !== t
        }));
      if (!o.length) {
        this.setData({
          skuGroup: this._copy(this.data.defaultSkuGroup),
          skuPreviewData: this._copy(this.data.defualtSku),
          "cntCtrlOption.limit": this.data.defualtSku.stockNum,
          selectedSkuValueText: ""
        });
        var s = n.map((function(t) {
          return {
            key: t,
            value: ""
          }
        }));
        return this.triggerEvent("change", {
          selectedSku: s
        }), void this._handleSelectSkuChange({
          selectedSku: s
        })
      }
      var l = this._copy(this.data.defaultSkuGroup),
        c = this.data.disableType.NO_SKU_TYPE;
      e.forEach((function(t, r) {
        var o = e.reduce((function(e, a) {
          return a && a !== t ? e.length ? e = e.filter((function(t) {
            return u[a].indexOf(t) > -1
          })) : u[a] : e
        }), []);
        console.log("sku overLayingSkuIds", o);
        var s = n[r];
        for (var d in l[s])
          if (d === t && (l[s][d].selected = !0, console.log("SKUGROUP trurtrue", d, t)), o.length) {
            var h = u[d].filter((function(t) {
                return o.indexOf(t) > -1
              })),
              p = h.filter((function(t) {
                var e, r = a.find((function(e) {
                  return e[i].skuKey.skuId === t
                }));
                return console.log(r), (null === (e = r[i]) || void 0 === e ? void 0 : e.stock) > 0
              }));
            console.log("skuIds", h, p), p.length || (l[s][d].disabled = c)
          }
      })), this.setData({
        skuGroup: l,
        selectedSkuValueText: this.data.selectedSkuValue.join(" ")
      });
      var d = n.map((function(t, a) {
        return {
          key: t,
          value: e[a]
        }
      }));
      this.triggerEvent("change", {
        selectedSku: d
      }), this._handleSelectSkuChange({
        selectedSku: d
      });
      var h = e.reduce((function(t, e, a) {
        return t.filter((function(t) {
          var r, n;
          return e ? t[a] === e && (null === (r = t[i]) || void 0 === r ? void 0 : r.stock) > 0 : (null === (n = t[i]) || void 0 === n ? void 0 : n.stock) > 0
        }))
      }), a);
      if (o.length === i) {
        var p = h[0],
          k = p[i],
          f = k.stock,
          g = k.salePriceText,
          v = {
            thumbImg: k.img || this.data.defaultImg,
            stockNum: f,
            salePriceText: [g, g]
          };
        this.setData({
          skuPreviewData: v,
          "cntCtrlOption.limit": f
        }), this.triggerEvent("selectAll", {
          sku: p,
          selectedSku: d
        }), this._handleSelectAllSku({
          sku: p,
          selectedSku: d
        })
      } else {
        var S = 0,
          m = "",
          y = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER];
        h.forEach((function(t) {
          var e = t[i],
            a = e.img,
            r = e.stock,
            n = e.salePrice;
          m = a, S += r, y[0] = Math.min(y[0], n), y[1] = Math.max(y[1], n)
        }));
        v = {
          thumbImg: e[0] && m || this.data.defaultImg,
          stockNum: S,
          salePriceText: [r.formatNormalizedPrice(r.normalizedPrice(y[0])), r.formatNormalizedPrice(r.normalizedPrice(y[1]))]
        };
        this.setData({
          skuPreviewData: v,
          "cntCtrlOption.limit": S
        })
      }
    },
    _listInit: function() {
      var e = this;
      try {
        var a = [],
          n = this.data.productSkus,
          i = this.data.limitedDiscountSkus,
          o = this._getMinMaxPrice(n, "salePrice"),
          s = this.data.disableType.AVAILABLE,
          l = this.data.disableType.EMPTY_STOCK,
          c = 0;
        n.forEach((function(n, u) {
          var o, d = (null == i ? void 0 : i.length) && i.filter((function(t) {
              return t.skuId === n.skuKey.skuId
            })),
            h = n.editStatus,
            p = t(t({}, n.productSkuInfo), {
              salePrice: (null === (o = null == d ? void 0 : d[0]) || void 0 === o ? void 0 : o.salePrice) || n.productSkuInfo.salePrice
            });
          n.salePriceText = r.formatNormalizedPrice(r.normalizedPrice(p.salePrice)), n.marketPriceText = r.formatNormalizedPrice(r.normalizedPrice(p.marketPrice)), 5 !== h || p.stockInfo || e.setData({
            isGetStockSuccess: !1
          });
          var k = p.stockInfo && p.stockInfo.stockNum ? p.stockInfo.stockNum : 0;
          c += k;
          var f = p.saleParam.map((function(t) {
              return {
                key: t.categorys[0].name,
                val: t.categorys[t.categorys.length - 1].name
              }
            })).filter((function(t) {
              return t.val
            })),
            g = p.saleParam.reduce((function(t, e) {
              return e.categorys[e.categorys.length - 1].name ? t + "/" + e.categorys[e.categorys.length - 1].name : t
            }), ""),
            v = {
              stock: k,
              img: p.thumbImg,
              salePrice: p.salePrice,
              salePriceText: n.salePriceText,
              skuKey: n.skuKey,
              id: u,
              paramText: g.substring(1),
              skuKeyValue: f,
              disabled: k > 0 ? s : l,
              selected: !1
            };
          a.push(v)
        }));
        var d = {
          thumbImg: this.data.defaultImg,
          stockNum: c,
          salePriceText: o
        };
        if (this.setData({
            skuList: a,
            skus: n,
            defualtSku: d,
            skuPreviewData: this._copy(d),
            "cntCtrlOption.limit": c,
            previewImage: [this.data.defaultImg]
          }), this.data.autoSelectSku) {
          var h = a.filter((function(t) {
              return t.disabled === s
            })),
            p = 1 === h.length ? h[0].skuKey.skuId : null;
          console.log(p);
          var k = void 0;
          this.data.selectedSku && this.data.selectedSku.length && (k = this.data.selectedSku[0]);
          var f = (null == k ? void 0 : k.skuId) || p;
          if (a.forEach((function(t) {
              t.skuKey.skuId === f && (t.selected = !0)
            })), null == k ? void 0 : k.skuId) {
            var g = this._getSkuInfoBySkuId(f);
            k.cnt > (null == g ? void 0 : g.stock) && this.setData({
              "cntCtrlOption.hideCntUnvalidate": !0,
              "cntCtrlOption.updateCountCtrlCachedValue": !0,
              "cntCtrlOption.msg": "库存仅剩" + g.stock + "件"
            }), this.setData({
              "cntCtrlOption.count": k.cnt,
              "cntCtrlOption.limit": null == g ? void 0 : g.stock
            })
          }
          this.setData({
            skuList: a
          }), this._updateSelectedSkuList()
        }
      } catch (t) {
        console.log(t), u.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "list",
            error: t
          }
        }), u.reporter.send()
      }
    },
    _updateSelectedSkuList: function() {
      var t = this.data.skuList.filter((function(t) {
        return t.selected
      }));
      if (0 === t.length) return this.setData({
        skuPreviewData: this._copy(this.data.defualtSku),
        "cntCtrlOption.limit": this.data.defualtSku.stockNum,
        selectedSkuValueText: ""
      }), this.triggerEvent("change", {
        selectedSku: [{
          key: "",
          value: ""
        }]
      }), void this._handleSelectSkuChange({
        selectedSku: [{
          key: "",
          value: ""
        }]
      });
      var e = t[0].skuKeyValue.map((function(t) {
          return {
            key: t.key,
            value: t.val
          }
        })),
        a = {
          thumbImg: t[0].img,
          stockNum: t[0].stock,
          salePriceText: [t[0].salePriceText, t[0].salePriceText]
        };
      this.setData({
        skuPreviewData: a,
        "cntCtrlOption.limit": t[0].stock,
        selectedSkuValueText: t[0].paramText
      }), this.triggerEvent("change", {
        selectedSku: e
      }), this.triggerEvent("selectAll", {
        selectedSku: e
      }), this._handleSelectAllSku({
        sku: t
      })
    },
    _getMinMaxPrice: function(t, e) {
      var a = Number.MAX_SAFE_INTEGER,
        n = Number.MIN_SAFE_INTEGER;
      return t.forEach((function(t) {
        a = Math.min(a, t.productSkuInfo[e]), n = Math.max(n, t.productSkuInfo[e])
      })), [r.formatNormalizedPrice(r.normalizedPrice(a)), r.formatNormalizedPrice(r.normalizedPrice(n))]
    },
    _getLimitMinMaxPrice: function(t) {
      var e = Number.MAX_SAFE_INTEGER,
        a = Number.MIN_SAFE_INTEGER;
      return t.forEach((function(t) {
        e = Math.min(e, t.salePrice), a = Math.max(a, t.salePrice)
      })), [r.formatNormalizedPrice(r.normalizedPrice(e)), r.formatNormalizedPrice(r.normalizedPrice(a))]
    },
    _copy: function(t) {
      return JSON.parse(JSON.stringify(t))
    },
    _isProductOffShelf: function(t) {
      return t >= 11 && t <= 20
    },
    _isSelectedSkuSame: function(t, e) {
      if (t.length !== e.length) return !1;
      for (var a = t.map((function(t) {
          return t.key + "_" + t.val
        })), r = e.map((function(t) {
          return t.key + "_" + t.val
        })), n = 0; n < a.length; n++)
        if (r.indexOf(a[n]) < 0) return !1;
      return !0
    },
    _handleSelectAllSku: function(t) {
      var e = t.sku[t.sku.length - 1];
      console.log(">>>>>>>>>>>>>> sku", e);
      var a = Object.assign(this.data.buyProductInfo, {
          skuId: e.skuKey.skuId,
          salePrice: e.salePrice,
          productId: this.data.productId
        }),
        r = this._getAddedSkuInfoBySkuId(e.skuKey.skuId),
        n = r ? r.cnt : 0;
      this.setData({
        buyProductInfo: a,
        "cntCtrlOption.count": n
      })
    },
    _handleSelectSkuChange: function(t) {
      var e = t.selectedSku,
        a = !1;
      console.log(">>>>>>>>>>>>>> selectedSku", e);
      for (var r = 0; r < e.length && e[r].value; r++) r === e.length - 1 && (a = !0);
      a || this.setData({
        "buyProductInfo.skuId": ""
      })
    },
    _getSkuInfoBySkuId: function(t) {
      var e = this;
      return "btn" === this.data.type ? this.data.allProductSkus.filter((function(a) {
        return a[e.data.skuKeyNum].skuKey.skuId === t
      }))[0][this.data.skuKeyNum] : this.data.skuList.filter((function(e) {
        return e.skuKey.skuId === t
      }))[0]
    },
    _getAddedSkuInfoBySkuId: function(t) {
      var e = this.data.selectedSku;
      return e && e.length ? e.filter((function(e) {
        return e.skuId === t
      }))[0] : null
    },
    _reset: function() {
      this.setData({
        cntCtrlOption: {
          count: 0,
          limit: 0,
          hideCntUnvalidate: !1,
          updateCountCtrlCachedValue: !1,
          msg: ""
        },
        type: "btn",
        buyProductInfo: {
          productId: null,
          skuId: null,
          productCnt: 1,
          salePrice: "0"
        }
      })
    },
    _getUpShoppingCartQuery: function(t) {
      var e = void 0 === t ? {
          count: 1,
          oldCount: 0
        } : t,
        a = e.count,
        r = e.oldCount,
        n = this.data.buyProductInfo,
        i = {
          shoppingCartKey: {},
          shoppingCartInfo: {
            productInfo: [{
              productId: n.productId,
              skuId: n.skuId,
              productCnt: Math.abs(a - r)
            }]
          }
        };
      return a > r ? {
        addShoppingCart: i
      } : {
        delShoppingCart: i
      }
    },
    upShoppingCart: function(t, r) {
      return void 0 === r && (r = !0), e(this, void 0, void 0, (function() {
        var e, i, o;
        return a(this, (function(a) {
          switch (a.label) {
            case 0:
              this.setData({
                upShoppingCartLoading: !0
              }), e = !1, a.label = 1;
            case 1:
              return a.trys.push([1, 3, , 4]), [4, n.default.upShoppingCart(t)];
            case 2:
              if (0 !== (i = a.sent()).errcode && 108001 !== i.errcode && 1e5 !== i.errcode) throw u.reporter.addReport({
                event_name: "upShoppingCartError",
                key: "errcode",
                detail: {
                  query: t,
                  errcode: i.errcode
                }
              }), u.reporter.send(), new Error(String(i.errcode));
              return 0 === i.errcode ? (r || wx.showToast({
                title: "已加入购物袋",
                icon: "success",
                duration: 2e3
              }), e = !0) : 108001 === i.errcode ? wx.showToast({
                title: "添加失败，库存不足",
                icon: "none",
                duration: 2e3
              }) : 1e5 === i.errcode && wx.showToast({
                title: "暂无购买权限",
                icon: "none",
                duration: 2e3
              }), [3, 4];
            case 3:
              return o = a.sent(), wx.showToast({
                title: "操作失败, errcode: " + o.message,
                icon: "none",
                duration: 2e3
              }), [3, 4];
            case 4:
              return this.setData({
                upShoppingCartLoading: !1
              }), e ? this.triggerEvent("update") : this.triggerEvent("reload", {
                productId: this.data.buyProductInfo.productId
              }), [2, e]
          }
        }))
      }))
    }
  }
});
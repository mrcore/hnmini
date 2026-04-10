var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, a = 1, i = arguments.length; a < i; a++)
      for (var r in e = arguments[a]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/format"),
  a = require("../../libs/actionReport/commonReport"),
  i = require("../../libs/reporter"),
  r = a.default.getLogidReporter(23165);
Component({
  options: {
    styleIsolation: "apply-shared",
    multipleSlots: !0,
    pureDataPattern: /^productSkus$/
  },
  properties: {
    skuDialogOpen: {
      type: Boolean,
      value: !0
    },
    productSkus: {
      type: Object
    },
    defaultImg: {
      type: String
    },
    cnt: {
      type: Number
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
    productId: {
      type: Number,
      value: 0
    },
    positionId: {
      type: String,
      value: "0"
    },
    spuLimitData: {
      type: Object
    },
    isAddCart: {
      type: Boolean,
      value: !1
    },
    isGroupBuyProduct: {
      type: Boolean,
      value: !1
    },
    extraInfo: {
      type: Object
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
    currentSelectedSkuKey: "",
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
      count: 1,
      limit: null
    },
    previewImage: [],
    skuKeyValuePriority: {},
    type: "btn",
    skuList: [],
    isGetStockSuccess: !0,
    limitStr: "",
    canBuySpuLimit: -1
  },
  observers: {
    productSkus: function(t) {
      var e, a, i, r;
      if (t && t.length && (1 !== t.length || (null === (e = t[0].productSkuInfo) || void 0 === e ? void 0 : e.saleParam))) {
        this.setData({
          type: "btn"
        });
        for (var u = 0; u < t.length; u++) {
          for (var s = 0; s < (null === (i = null === (a = t[u].productSkuInfo) || void 0 === a ? void 0 : a.saleParam) || void 0 === i ? void 0 : i.length); s++) {
            var n = null === (r = t[u].productSkuInfo) || void 0 === r ? void 0 : r.saleParam[s];
            if (!n.categorys[n.categorys.length - 1].name) {
              this.setData({
                type: "list"
              });
              break
            }
          }
          if ("list" === this.data.type) break
        }
        "btn" === this.data.type ? this._init() : this._listInit()
      }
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
    spuLimitData: function(t) {
      var e = t.hasBuyNum,
        a = t.spuLimitNum,
        i = this.data.skuPreviewData,
        r = a - e;
      i && (null == i ? void 0 : i.stockNum) < 10 && this.setData({
        limitStr: "库存紧张"
      }), -1 !== a && (+e >= +a ? this.setData({
        limitStr: "限购" + a + "件 已达购买上限",
        canBuySpuLimit: 0
      }) : this.setData({
        limitStr: "限购" + r + "件",
        canBuySpuLimit: r
      }))
    }
  },
  methods: {
    onTapSku: function(t) {
      var e, a = this,
        i = t.currentTarget.dataset.key,
        r = t.currentTarget.dataset.value,
        u = this.data.skuGroup,
        s = u[i][r],
        n = this.data.skuKeyNames.indexOf(i);
      if (this._reportClick("sku"), (1 !== this.data.haveStockSkuValue[n].length || !s.selected) && s.disabled === this.data.disableType.AVAILABLE) {
        var o = !s.selected;
        for (var l in u)
          if (l === i) {
            var c = u[l];
            for (var d in c) c[d].selected = !1
          } s.selected = o;
        var k = this.data.skuKeyNames.indexOf(i);
        this.setData(((e = {})["selectedSkuValue[" + k + "]"] = o ? r : "", e.currentSelectedSkuKey = o ? i : "", e)), this.setData({
          skuGroup: u
        }, (function() {
          a._updateSelectedSku()
        }))
      }
    },
    onTapSkuList: function(t) {
      var e = this,
        a = t.currentTarget.dataset.param,
        i = t.currentTarget.dataset.idx,
        r = this.data.skuList,
        u = r[i];
      if (console.log("onTapSku", a, u), 1 !== r.filter((function(t) {
          return t.disabled === e.data.disableType.AVAILABLE
        })).length && u.disabled === this.data.disableType.AVAILABLE) {
        var s = !u.selected;
        r.forEach((function(t) {
          t.selected = !1
        })), u.selected = s, this.setData({
          skuList: r
        }, (function() {
          e._updateSelectedSkuList()
        })), this._reportClick("sku")
      }
    },
    onCntChange: function(t) {
      this.triggerEvent("cntChange", t.detail)
    },
    onCtnUnvalidate: function(t) {
      this.triggerEvent("cntUnvalidate", t.detail)
    },
    onCntClick: function(t) {
      this._reportClick(t.detail.type)
    },
    onDialogClose: function() {
      this.triggerEvent("close"), this._reportClick("close")
    },
    _init: function() {
      var t, a, r = this;
      try {
        var u = {},
          s = this.data.productSkus,
          n = 0,
          o = [],
          l = null === (a = null === (t = s[0]) || void 0 === t ? void 0 : t.productSkuInfo) || void 0 === a ? void 0 : a.saleParam.map((function(t) {
            return t.categorys[0].name
          })),
          c = {};
        l.forEach((function(t) {
          c[t] = []
        }));
        var d = l.length,
          k = new Array(l.length).fill(""),
          h = this._getMinMaxPrice(s, "salePrice"),
          f = {};
        s.forEach((function(t, a) {
          var i = t.editStatus,
            u = t.productSkuInfo;
          t.salePriceText = e.formatNormalizedPrice(e.normalizedPrice(u.salePrice)), t.marketPriceText = e.formatNormalizedPrice(e.normalizedPrice(u.marketPrice)), 5 !== i || u.stockInfo || r.setData({
            isGetStockSuccess: !1
          });
          var s = u.stockInfo && u.stockInfo.stockNum ? u.stockInfo.stockNum : 0;
          n += s;
          var c = [],
            d = [];
          u.saleParam.forEach((function(t) {
            var e = t.categorys[0].name;
            c[l.indexOf(e)] = t.categorys[t.categorys.length - 1].name, d[l.indexOf(e)] = t.categorys[t.categorys.length - 1].priority || 0
          })), c.forEach((function(e) {
            f[e] ? f[e].push(t.skuKey.skuId) : f[e] = [t.skuKey.skuId]
          })), c.push({
            stock: s,
            img: u.thumbImg,
            salePrice: u.salePrice,
            salePriceText: t.salePriceText,
            skuKey: t.skuKey,
            id: a,
            priority: d
          }), o.push(c)
        }));
        for (var p = [], m = 0; m < d; m++) {
          p.push([]);
          for (var v = 0; v < o.length; v++)
            if (!(o[v][d].stock <= 0)) {
              var S = o[v][m]; - 1 === p[m].indexOf(S) && p[m].push(S)
            }
        }
        var g = this.data.disableType.AVAILABLE,
          y = this.data.disableType.EMPTY_STOCK;
        l.forEach((function(t, e) {
          u[t] = {}, o.forEach((function(a) {
            var i = a[e];
            u[t][i] || (u[t][i] = {
              selected: !1,
              disabled: y,
              priority: a[d].priority[e]
            })
          })), p[e].forEach((function(e) {
            u[t][e].disabled = g
          })), c[t] = Object.keys(u[t]).sort((function(e, a) {
            return u[t][e].priority - u[t][a].priority
          }))
        }));
        var P = {
          thumbImg: this.data.defaultImg,
          stockNum: n,
          salePriceText: h
        };
        if (this.setData({
            skuGroup: u,
            defaultSkuGroup: this._copy(u),
            allProductSkus: o,
            haveStockSkuValue: p,
            skuKeyNames: l,
            skuKeyNum: d,
            selectedSkuValue: k,
            skus: s,
            defualtSku: P,
            skuPreviewData: this._copy(P),
            "cntCtrlOption.limit": n,
            previewImage: [this.data.defaultImg],
            skuKeyValuePriority: c,
            invertedIndex: f
          }), this.data.autoSelectSku) {
          var I = p.map((function(t, e) {
              return 1 === t.length ? {
                key: l[e],
                val: t[0]
              } : null
            })).filter((function(t) {
              return null !== t
            })),
            b = this.data.selectedSku || I;
          b && b.length && (b.forEach((function(t) {
            var e = l.indexOf(t.key);
            e > -1 && (k[e] = t.val, u[t.key][t.val].selected = !0)
          })), this.setData({
            selectedSkuValue: k,
            skuGroup: u
          }), this._updateSelectedSku())
        }
      } catch (t) {
        console.log(t), i.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "btn",
            error: t
          }
        }), i.reporter.send()
      }
    },
    _updateSelectedSku: function() {
      var t = this.data,
        a = t.selectedSkuValue,
        i = t.allProductSkus,
        r = t.skuKeyNames,
        u = t.skuKeyNum,
        s = t.invertedIndex,
        n = a.filter((function(t) {
          return "" !== t
        }));
      if (n.length) {
        var o = this.data.disableType.NO_SKU_TYPE,
          l = this._copy(this.data.defaultSkuGroup);
        a.forEach((function(t, e) {
          var n = a.reduce((function(e, a) {
            return a && a !== t ? e.length ? e = e.filter((function(t) {
              return s[a].indexOf(t) > -1
            })) : s[a] : e
          }), []);
          console.log("sku overLayingSkuIds", n);
          var c = r[e];
          for (var d in l[c])
            if (d === t && (l[c][d].selected = !0, console.log("SKUGROUP trurtrue", d, t)), n.length) {
              var k = s[d].filter((function(t) {
                  return n.indexOf(t) > -1
                })),
                h = k.filter((function(t) {
                  var e = i.find((function(e) {
                    return e[u].skuKey.skuId === t
                  }));
                  return console.log(e), e[u].stock > 0
                }));
              console.log("skuIds", k, h), h.length || (l[c][d].disabled = o)
            }
        })), this.setData({
          skuGroup: l,
          selectedSkuValueText: this.data.selectedSkuValue.join(" ")
        });
        var c = r.map((function(t, e) {
          return {
            key: t,
            value: a[e]
          }
        }));
        this.triggerEvent("change", {
          selectedSku: c,
          skuGroup: l
        });
        var d = a.reduce((function(t, e, a) {
          return t.filter((function(t) {
            return e ? t[a] === e && t[u].stock > 0 : t[u].stock > 0
          }))
        }), i);
        if (n.length === u) {
          var k = d[0],
            h = k[u],
            f = h.stock,
            p = h.salePriceText,
            m = {
              thumbImg: h.img || this.data.defaultImg,
              stockNum: f,
              salePriceText: [p, p]
            };
          this.setData({
            skuPreviewData: m,
            "cntCtrlOption.limit": f
          }), this.triggerEvent("selectAll", {
            sku: k,
            selectedSku: c
          }), this.updateLimitStr(m)
        } else {
          var v = 0,
            S = "",
            g = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER];
          d.forEach((function(t) {
            var e = t[u],
              a = e.img,
              i = e.stock,
              r = e.salePrice;
            S = a, v += i, g[0] = Math.min(g[0], r), g[1] = Math.max(g[1], r)
          }));
          m = {
            thumbImg: a[0] && S || this.data.defaultImg,
            stockNum: v,
            salePriceText: [e.formatNormalizedPrice(e.normalizedPrice(g[0])), e.formatNormalizedPrice(e.normalizedPrice(g[1]))]
          };
          this.setData({
            skuPreviewData: m,
            "cntCtrlOption.limit": v
          }), this.updateLimitStr(m)
        }
      } else {
        this.setData({
          skuGroup: this._copy(this.data.defaultSkuGroup),
          skuPreviewData: this._copy(this.data.defualtSku),
          "cntCtrlOption.limit": this.data.defualtSku.stockNum,
          selectedSkuValueText: ""
        });
        var y = r.map((function(t) {
          return {
            key: t,
            value: ""
          }
        }));
        this.triggerEvent("change", {
          selectedSku: y,
          skuGroup: this.data.skuGroup
        })
      }
    },
    updateLimitStr: function(t) {
      var e = this.data.spuLimitData,
        a = e.hasBuyNum,
        i = e.spuLimitNum;
      console.log("updateLimitStr", t, a, i), -1 === i && (t && (null == t ? void 0 : t.stockNum) < 10 ? this.setData({
        limitStr: "库存紧张"
      }) : this.setData({
        limitStr: ""
      }))
    },
    _listInit: function() {
      var t = this;
      try {
        var a = [],
          r = this.data.productSkus,
          u = this._getMinMaxPrice(r, "salePrice"),
          s = this.data.disableType.AVAILABLE,
          n = this.data.disableType.EMPTY_STOCK,
          o = 0;
        r.forEach((function(i, r) {
          var u = i.editStatus,
            l = i.productSkuInfo;
          i.salePriceText = e.formatNormalizedPrice(e.normalizedPrice(l.salePrice)), i.marketPriceText = e.formatNormalizedPrice(e.normalizedPrice(l.marketPrice)), 5 !== u || l.stockInfo || t.setData({
            isGetStockSuccess: !1
          });
          var c = l.stockInfo && l.stockInfo.stockNum ? l.stockInfo.stockNum : 0;
          o += c;
          var d = l.saleParam.map((function(t) {
              return {
                key: t.categorys[0].name,
                val: t.categorys[t.categorys.length - 1].name
              }
            })).filter((function(t) {
              return t.val
            })),
            k = l.saleParam.reduce((function(t, e) {
              return e.categorys[e.categorys.length - 1].name ? t + "/" + e.categorys[e.categorys.length - 1].name : t
            }), ""),
            h = {
              stock: c,
              img: l.thumbImg,
              salePrice: l.salePrice,
              salePriceText: i.salePriceText,
              skuKey: i.skuKey,
              id: r,
              paramText: k.substring(1),
              skuKeyValue: d,
              disabled: c > 0 ? s : n,
              selected: !1
            };
          a.push(h)
        }));
        var l = {
          thumbImg: this.data.defaultImg,
          stockNum: o,
          salePriceText: u
        };
        if (this.setData({
            skuList: a,
            skus: r,
            defualtSku: l,
            skuPreviewData: this._copy(l),
            "cntCtrlOption.limit": o,
            previewImage: [this.data.defaultImg]
          }), this.data.autoSelectSku) {
          var c = a.filter((function(t) {
              return t.disabled === s
            })),
            d = 1 === c.length ? c[0].skuKeyValue : null,
            k = this.data.selectedSku || d;
          if (k && k.length) {
            for (var h = 0; h < a.length; h++) this._isSelectedSkuSame(a[h].skuKeyValue, k) && (a[h].selected = !0);
            this.setData({
              skuList: a
            }), this._updateSelectedSkuList()
          }
        }
      } catch (t) {
        i.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "list",
            error: t
          }
        }), i.reporter.send()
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
      }), void this.triggerEvent("change", {
        selectedSku: [{
          key: "",
          value: ""
        }],
        skuGroup: this.data.skuGroup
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
        selectedSku: e,
        skuGroup: this.data.skuGroup
      }), this.triggerEvent("selectAll", {
        sku: t
      })
    },
    onTapPic: function() {
      a.default.rememberContext = !0;
      var t = this.data.skuPreviewData.thumbImg;
      wx.previewImage({
        current: t,
        urls: [t]
      }), this._reportClick("banner")
    },
    _getMinMaxPrice: function(t, a) {
      var i = Number.MAX_SAFE_INTEGER,
        r = Number.MIN_SAFE_INTEGER;
      return t.forEach((function(t) {
        i = Math.min(i, t.productSkuInfo[a]), r = Math.max(r, t.productSkuInfo[a])
      })), [e.formatNormalizedPrice(e.normalizedPrice(i)), e.formatNormalizedPrice(e.normalizedPrice(r))]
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
        })), i = e.map((function(t) {
          return t.key + "_" + t.val
        })), r = 0; r < a.length; r++)
        if (i.indexOf(a[r]) < 0) return !1;
      return !0
    },
    _reportClick: function(e) {
      r(t({
        widgetId: e,
        productId: this.data.productId,
        action: 2,
        productSource: 1,
        result: 1
      }, this.data.extraInfo))
    }
  }
});
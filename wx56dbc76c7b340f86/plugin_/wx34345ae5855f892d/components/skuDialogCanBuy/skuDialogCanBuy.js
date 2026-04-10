Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/format"),
  t = require("../../libs/actionReport/commonReport"),
  a = require("../../libs/reporter");
Component({
  options: {
    styleIsolation: "apply-shared",
    multipleSlots: !0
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
    productSkus: function(e) {
      if (e) {
        this.setData({
          type: "btn"
        });
        for (var t = 0; t < e.length; t++) {
          for (var a = 0; a < e[t].productSkuInfo.saleParam.length; a++) {
            var i = e[t].productSkuInfo.saleParam[a];
            if (!i.categorys[i.categorys.length - 1].name) {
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
    cnt: function(e) {
      e && this.setData({
        "cntCtrlOption.count": e
      })
    },
    cntLimit: function(e) {
      e && this.setData({
        "cntCtrlOption.limit": e
      })
    },
    selectedSkuValue: function(e) {
      this.setData({
        selectedSkuValueText: e.join(" ")
      })
    },
    spuLimitData: function(e) {
      var t = e.hasBuyNum,
        a = e.spuLimitNum,
        i = a - t; - 1 !== a && (+t >= +a ? this.setData({
        limitStr: "限购" + a + "件 已达购买上限",
        canBuySpuLimit: 0
      }) : this.setData({
        limitStr: "限购" + i + "件",
        canBuySpuLimit: i
      }))
    }
  },
  methods: {
    onTapSku: function(e) {
      var t, a = this,
        i = e.currentTarget.dataset.key,
        r = e.currentTarget.dataset.value,
        s = this.data.skuGroup,
        u = s[i][r],
        o = this.data.skuKeyNames.indexOf(i);
      if ((1 !== this.data.haveStockSkuValue[o].length || !u.selected) && u.disabled === this.data.disableType.AVAILABLE) {
        var l = !u.selected;
        for (var n in s)
          if (n === i) {
            var c = s[n];
            for (var d in c) c[d].selected = !1
          } u.selected = l;
        var k = this.data.skuKeyNames.indexOf(i);
        this.setData(((t = {})["selectedSkuValue[" + k + "]"] = l ? r : "", t)), this.setData({
          skuGroup: s
        }, (function() {
          a._updateSelectedSku()
        }))
      }
    },
    onTapSkuList: function(e) {
      var t = this,
        a = e.currentTarget.dataset.param,
        i = e.currentTarget.dataset.idx,
        r = this.data.skuList,
        s = r[i];
      if (console.log("onTapSku", a, s), 1 !== r.filter((function(e) {
          return e.disabled === t.data.disableType.AVAILABLE
        })).length && s.disabled === this.data.disableType.AVAILABLE) {
        var u = !s.selected;
        r.forEach((function(e) {
          e.selected = !1
        })), s.selected = u, this.setData({
          skuList: r
        }, (function() {
          t._updateSelectedSkuList()
        }))
      }
    },
    onCntChange: function(e) {
      this.triggerEvent("cntChange", e.detail)
    },
    onCtnUnvalidate: function(e) {
      this.triggerEvent("cntUnvalidate", e.detail)
    },
    onDialogClose: function() {
      this.triggerEvent("close")
    },
    _init: function() {
      var t = this;
      try {
        var i = {},
          r = this.data.productSkus,
          s = 0,
          u = [],
          o = r[0].productSkuInfo.saleParam.map((function(e) {
            return e.categorys[0].name
          })),
          l = {};
        o.forEach((function(e) {
          l[e] = []
        }));
        var n = o.length,
          c = new Array(o.length).fill(""),
          d = this._getMinMaxPrice(r, "salePrice");
        r.forEach((function(a, i) {
          var r = a.editStatus,
            l = a.productSkuInfo;
          a.salePriceText = e.formatNormalizedPrice(e.normalizedPrice(l.salePrice)), a.marketPriceText = e.formatNormalizedPrice(e.normalizedPrice(l.marketPrice)), 5 !== r || l.stockInfo || t.setData({
            isGetStockSuccess: !1
          });
          var n = l.stockInfo && l.stockInfo.stockNum ? l.stockInfo.stockNum : 0;
          s += n;
          var c = [],
            d = [];
          l.saleParam.forEach((function(e) {
            var t = e.categorys[0].name;
            c[o.indexOf(t)] = e.categorys[e.categorys.length - 1].name, d[o.indexOf(t)] = e.categorys[e.categorys.length - 1].priority || 0
          })), c.push({
            stock: n,
            img: l.thumbImg,
            salePrice: l.salePrice,
            salePriceText: a.salePriceText,
            skuKey: a.skuKey,
            id: i,
            priority: d
          }), u.push(c)
        })), console.log("[allProductSkus]", u);
        for (var k = [], f = 0; f < n; f++) {
          k.push([]);
          for (var h = 0; h < u.length; h++)
            if (!(u[h][n].stock <= 0)) {
              var m = u[h][f]; - 1 === k[f].indexOf(m) && k[f].push(m)
            }
        }
        console.log("haveStockSkuValue", k), console.log("skuGroup", i);
        var p = this.data.disableType.AVAILABLE,
          S = this.data.disableType.EMPTY_STOCK;
        o.forEach((function(e, t) {
          i[e] = {}, u.forEach((function(a) {
            var r = a[t];
            i[e][r] || (i[e][r] = {
              selected: !1,
              disabled: S,
              priority: a[n].priority[t]
            })
          })), k[t].forEach((function(t) {
            i[e][t].disabled = p
          })), l[e] = Object.keys(i[e]).sort((function(t, a) {
            return i[e][t].priority - i[e][a].priority
          }))
        }));
        var g = {
          thumbImg: this.data.defaultImg,
          stockNum: s,
          salePriceText: d
        };
        if (this.setData({
            skuGroup: i,
            defaultSkuGroup: this._copy(i),
            allProductSkus: u,
            haveStockSkuValue: k,
            skuKeyNames: o,
            skuKeyNum: n,
            selectedSkuValue: c,
            skus: r,
            defualtSku: g,
            skuPreviewData: this._copy(g),
            "cntCtrlOption.limit": s,
            previewImage: [this.data.defaultImg],
            skuKeyValuePriority: l
          }), console.log("sku", this.data), this.data.autoSelectSku) {
          var v = k.map((function(e, t) {
            return 1 === e.length ? {
              key: o[t],
              val: e[0]
            } : null
          })).filter((function(e) {
            return null !== e
          }));
          console.log("autoSelectSku", v);
          var y = this.data.selectedSku || v;
          y && y.length && (y.forEach((function(e) {
            var t = o.indexOf(e.key);
            t > -1 && (c[t] = e.val, i[e.key][e.val].selected = !0)
          })), this.setData({
            selectedSkuValue: c,
            skuGroup: i
          }), console.log("selectedSkuValue", c), this._updateSelectedSku())
        }
      } catch (e) {
        console.log(e), a.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "btn",
            error: e
          }
        }), a.reporter.send()
      }
    },
    _updateSelectedSku: function() {
      var t = this,
        a = this.data,
        i = a.selectedSkuValue,
        r = a.allProductSkus,
        s = a.skuKeyNames,
        u = a.skuKeyNum,
        o = i.filter((function(e) {
          return "" !== e
        }));
      if (o.length) {
        var l = this._copy(this.data.defaultSkuGroup),
          n = this.data.disableType.NO_SKU_TYPE;
        i.forEach((function(e, a) {
          if ("" !== e) {
            for (var o = i.map((function() {
                return []
              })), c = 0; c < u; c++)
              if (c !== a)
                for (var d = 0; d < r.length; d++)
                  if (r[d][a] === e && !(r[d][u].stock < 1)) {
                    var k = r[d][c];
                    o[c].indexOf(k) < 0 && o[c].push(k)
                  } for (var f in console.log("[availableSkuValueForSelectedSkuKey]", JSON.stringify(o)), l)
              if (f === s[a]) l[f][e].selected = !0;
              else {
                var h = t.data.skuKeyNames.indexOf(f);
                for (var m in l[f]) o[h].indexOf(m) < 0 && (l[f][m].disabled = n)
              } console.log("[sku group]", JSON.stringify(l))
          }
        })), this.setData({
          skuGroup: l,
          selectedSkuValueText: this.data.selectedSkuValue.join(" ")
        });
        var c = s.map((function(e, t) {
          return {
            key: e,
            value: i[t]
          }
        }));
        this.triggerEvent("change", {
          selectedSku: c
        });
        var d = i.reduce((function(e, t, a) {
          return e.filter((function(e) {
            return t ? e[a] === t && e[u].stock > 0 : e[u].stock > 0
          }))
        }), r);
        if (console.log("availableProductSkus", d), o.length === u) {
          var k = d[0],
            f = k[u],
            h = f.stock,
            m = f.salePriceText,
            p = {
              thumbImg: f.img || this.data.defaultImg,
              stockNum: h,
              salePriceText: [m, m]
            };
          this.setData({
            skuPreviewData: p,
            "cntCtrlOption.limit": h
          }), this.triggerEvent("selectAll", {
            sku: k,
            selectedSku: c
          })
        } else {
          var S = 0,
            g = "",
            v = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER];
          d.forEach((function(e) {
            var t = e[u],
              a = t.img,
              i = t.stock,
              r = t.salePrice;
            g = a, S += i, v[0] = Math.min(v[0], r), v[1] = Math.max(v[1], r)
          }));
          p = {
            thumbImg: i[0] && g || this.data.defaultImg,
            stockNum: S,
            salePriceText: [e.formatNormalizedPrice(e.normalizedPrice(v[0])), e.formatNormalizedPrice(e.normalizedPrice(v[1]))]
          };
          this.setData({
            skuPreviewData: p,
            "cntCtrlOption.limit": S
          })
        }
      } else {
        this.setData({
          skuGroup: this._copy(this.data.defaultSkuGroup),
          skuPreviewData: this._copy(this.data.defualtSku),
          "cntCtrlOption.limit": this.data.defualtSku.stockNum,
          selectedSkuValueText: ""
        });
        var y = s.map((function(e) {
          return {
            key: e,
            value: ""
          }
        }));
        this.triggerEvent("change", {
          selectedSku: y
        })
      }
    },
    _listInit: function() {
      var t = this;
      try {
        var i = [],
          r = this.data.productSkus,
          s = this._getMinMaxPrice(r, "salePrice"),
          u = this.data.disableType.AVAILABLE,
          o = this.data.disableType.EMPTY_STOCK,
          l = 0;
        r.forEach((function(a, r) {
          var s = a.editStatus,
            n = a.productSkuInfo;
          a.salePriceText = e.formatNormalizedPrice(e.normalizedPrice(n.salePrice)), a.marketPriceText = e.formatNormalizedPrice(e.normalizedPrice(n.marketPrice)), 5 !== s || n.stockInfo || t.setData({
            isGetStockSuccess: !1
          });
          var c = n.stockInfo && n.stockInfo.stockNum ? n.stockInfo.stockNum : 0;
          l += c;
          var d = n.saleParam.map((function(e) {
              return {
                key: e.categorys[0].name,
                val: e.categorys[e.categorys.length - 1].name
              }
            })).filter((function(e) {
              return e.val
            })),
            k = n.saleParam.reduce((function(e, t) {
              return t.categorys[t.categorys.length - 1].name ? e + "/" + t.categorys[t.categorys.length - 1].name : e
            }), ""),
            f = {
              stock: c,
              img: n.thumbImg,
              salePrice: n.salePrice,
              salePriceText: a.salePriceText,
              skuKey: a.skuKey,
              id: r,
              paramText: k.substring(1),
              skuKeyValue: d,
              disabled: c > 0 ? u : o,
              selected: !1
            };
          i.push(f)
        }));
        var n = {
          thumbImg: this.data.defaultImg,
          stockNum: l,
          salePriceText: s
        };
        if (this.setData({
            skuList: i,
            skus: r,
            defualtSku: n,
            skuPreviewData: this._copy(n),
            "cntCtrlOption.limit": l,
            previewImage: [this.data.defaultImg]
          }), this.data.autoSelectSku) {
          var c = i.filter((function(e) {
              return e.disabled === u
            })),
            d = 1 === c.length ? c[0].skuKeyValue : null,
            k = this.data.selectedSku || d;
          if (k && k.length) {
            for (var f = 0; f < i.length; f++) console.log(i[f].skuKeyValue, k), this._isSelectedSkuSame(i[f].skuKeyValue, k) && (i[f].selected = !0);
            this.setData({
              skuList: i
            }), this._updateSelectedSkuList()
          }
        }
      } catch (e) {
        a.reporter.addReport({
          event_name: "skuDialogError",
          key: "errcode",
          detail: {
            productSkus: this.data.productSkus,
            type: "list",
            error: e
          }
        }), a.reporter.send()
      }
    },
    _updateSelectedSkuList: function() {
      var e = this.data.skuList.filter((function(e) {
        return e.selected
      }));
      if (0 === e.length) return this.setData({
        skuPreviewData: this._copy(this.data.defualtSku),
        "cntCtrlOption.limit": this.data.defualtSku.stockNum,
        selectedSkuValueText: ""
      }), void this.triggerEvent("change", {
        selectedSku: [{
          key: "",
          value: ""
        }]
      });
      var t = e[0].skuKeyValue.map((function(e) {
          return {
            key: e.key,
            value: e.val
          }
        })),
        a = {
          thumbImg: e[0].img,
          stockNum: e[0].stock,
          salePriceText: [e[0].salePriceText, e[0].salePriceText]
        };
      this.setData({
        skuPreviewData: a,
        "cntCtrlOption.limit": e[0].stock,
        selectedSkuValueText: e[0].paramText
      }), this.triggerEvent("change", {
        selectedSku: t
      }), this.triggerEvent("selectAll", {
        sku: e
      })
    },
    onTapPic: function() {
      t.default.rememberContext = !0;
      var e = this.data.skuPreviewData.thumbImg;
      wx.previewImage({
        current: e,
        urls: [e]
      })
    },
    _getMinMaxPrice: function(t, a) {
      var i = Number.MAX_SAFE_INTEGER,
        r = Number.MIN_SAFE_INTEGER;
      return t.forEach((function(e) {
        i = Math.min(i, e.productSkuInfo[a]), r = Math.max(r, e.productSkuInfo[a])
      })), [e.formatNormalizedPrice(e.normalizedPrice(i)), e.formatNormalizedPrice(e.normalizedPrice(r))]
    },
    _copy: function(e) {
      return JSON.parse(JSON.stringify(e))
    },
    _isProductOffShelf: function(e) {
      return e >= 11 && e <= 20
    },
    _isSelectedSkuSame: function(e, t) {
      if (e.length !== t.length) return !1;
      for (var a = e.map((function(e) {
          return e.key + "_" + e.val
        })), i = t.map((function(e) {
          return e.key + "_" + e.val
        })), r = 0; r < a.length; r++)
        if (i.indexOf(a[r]) < 0) return !1;
      return !0
    }
  }
});
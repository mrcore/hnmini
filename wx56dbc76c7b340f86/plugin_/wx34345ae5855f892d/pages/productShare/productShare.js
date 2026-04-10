var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(a, o) {
      function i(e) {
        try {
          u(r.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          u(r.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, s)
      }
      u((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, a, o, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function s(o) {
      return function(s) {
        return function(o) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
            switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
              case 0:
              case 1:
                a = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, r = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < a[1]) {
                  i.label = a[1], a = o;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(o);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], r = 0
          } finally {
            n = a = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../common/utils/enmu"),
  r = require("../../libs/actionReport/commonReport"),
  a = require("../../libs/util"),
  o = require("../../common/utils/cgi"),
  i = require("./store/shareStore"),
  s = require("../../behaviors/commonBehavior"),
  u = r.default.getLogidReporter(21693),
  c = function(e) {
    e.source = 5, u(e)
  },
  d = {
    1: "tapWord",
    2: "tapPoster",
    3: "tapVideo"
  };
Page({
  behaviors: [s.default],
  data: {
    productId: "",
    imageId: "",
    tabList: [{
      value: "图文",
      index: 1,
      hasRender: !1
    }, {
      value: "海报",
      index: 2,
      hasRender: !1
    }, {
      value: "视频",
      index: 3,
      hasRender: !1
    }],
    currentTabIndex: 1,
    showPaint: !1,
    fromCps: !1,
    homeIcon: !0,
    drawType: "node",
    appId: "",
    drawImgHeight: 0
  },
  onUnload: function() {
    i.default.setIsVideoShouldUpdate(!0)
  },
  localDraw: function() {
    this.setData({
      drawType: "cpp",
      showPaint: !0
    })
  },
  onLoad: function(n) {
    return e(this, void 0, void 0, (function() {
      var e, r, a, o, s, u, l, h;
      return t(this, (function(t) {
        return e = wx.getSystemInfoSync().windowHeight, r = wx.getAccountInfoSync(), a = r.miniProgram, o = a.appId, console.log("----windowHeight", e), console.log("----accountInfo", r), s = Math.floor(e - 184 - 34), u = Number(n.source || 1), 2 !== (l = this._getCurrentTab()) || this._canUsePoster(!0) || (l = 1, this._setCurrentTab(l)), this.setData({
          homeIcon: this._isFirstPage(),
          appId: o,
          drawImgHeight: s
        }), i.default.setFormTypeInfo(1, u), (h = n.activeImageId || "") || ("", h = n.productId + ""), this._renderTab(), this.setData({
          productId: n.productId + "",
          imageId: h + "",
          currentTabIndex: l,
          showPaint: !0,
          drawType: "node",
          fromCps: "1" === n.fromCps
        }), this.transformImg2C2c(), c({
          pageName: "tapPic",
          widgetId: d[l],
          action: 2,
          result: 1
        }), [2]
      }))
    }))
  },
  _isFirstPage: function() {
    var e = getCurrentPages();
    return 1 === e.length && e[0] === this
  },
  onSelectTab: function(e) {
    var t = e.detail;
    2 !== t.index || this._canUsePoster() ? (c({
      pageName: "tapPic",
      widgetId: d[t.index],
      result: 1,
      action: 1
    }), t.index !== this.data.currentTabIndex && (this.setData({
      currentTabIndex: t.index
    }), this._setCurrentTab(), this._renderTab())) : c({
      pageName: "tapPic",
      widgetId: "tapPoster",
      result: 0,
      action: 1
    })
  },
  _getCurrentTab: function() {
    return wx.getStorageSync(n.cacheKey.shareCurrentTab) || this.data.currentTabIndex
  },
  _setCurrentTab: function(e) {
    var t = e || this.data.currentTabIndex;
    wx.setStorageSync(n.cacheKey.shareCurrentTab, t)
  },
  _renderTab: function() {
    var e = this._getCurrentTab(),
      t = this.data.tabList;
    t[e - 1].hasRender || (t[e - 1].hasRender = !0, console.log(t, e), this.setData({
      tabList: t
    }))
  },
  _canUsePoster: function(e) {
    return !!a.largerThanVersion("2.11.0") || (e || wx.showModal({
      title: "提示",
      content: "当前微信版本不支持分享海报功能，请升级至最新版本。",
      showCancel: !1
    }), !1)
  },
  saveImgReport: function() {
    c({
      pageName: "tapPic",
      widgetId: "saveProductPoster",
      result: 1,
      action: 1
    })
  },
  transformImg2C2c: function() {
    return e(this, void 0, void 0, (function() {
      return t(this, (function(e) {
        switch (e.label) {
          case 0:
            return [4, o.post("wxatrade/api/shareLink/asyncConvertProductImg", {
              productId: this.data.productId
            })];
          case 1:
            return e.sent(), [2]
        }
      }))
    }))
  },
  onTapNavBack: function() {
    i.default.setIsVideoShouldUpdate(!0)
  }
});
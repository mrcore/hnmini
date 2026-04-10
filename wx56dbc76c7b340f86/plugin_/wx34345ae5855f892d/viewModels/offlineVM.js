var e, t = function(e, t, i, n) {
    return new(i || (i = Promise))((function(o, r) {
      function s(e) {
        try {
          h(n.next(e))
        } catch (e) {
          r(e)
        }
      }

      function a(e) {
        try {
          h(n.throw(e))
        } catch (e) {
          r(e)
        }
      }

      function h(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof i ? t : new i((function(e) {
          e(t)
        }))).then(s, a)
      }
      h((n = n.apply(e, t || [])).next())
    }))
  },
  i = function(e, t) {
    var i, n, o, r, s = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function a(r) {
      return function(a) {
        return function(r) {
          if (i) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (i = 1, n && (o = 2 & r[0] ? n.return : r[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, r[1])).done) return o;
            switch (n = 0, o && (r = [2 & r[0], o.value]), r[0]) {
              case 0:
              case 1:
                o = r;
                break;
              case 4:
                return s.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                s.label++, n = r[1], r = [0];
                continue;
              case 7:
                r = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(o = s.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  s = 0;
                  continue
                }
                if (3 === r[0] && (!o || r[1] > o[0] && r[1] < o[3])) {
                  s.label = r[1];
                  break
                }
                if (6 === r[0] && s.label < o[1]) {
                  s.label = o[1], o = r;
                  break
                }
                if (o && s.label < o[2]) {
                  s.label = o[2], s.ops.push(r);
                  break
                }
                o[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            r = t.call(e, s)
          } catch (e) {
            r = [6, e], n = 0
          } finally {
            i = o = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n, o = require("../libs/cgi"),
  r = require("../libs/reporter");
! function(e) {
  e[e.OPEN_WXSHOP = 0] = "OPEN_WXSHOP", e[e.BAN_ORDER = 1] = "BAN_ORDER", e[e.BAN_SHOP_TO_WX_SHOP = 2] = "BAN_SHOP_TO_WX_SHOP", e[e.BAN_SHOP = 3] = "BAN_SHOP"
}(n || (n = {}));
var s = ((e = {})[n.OPEN_WXSHOP] = {
    title: "已经升级为微信小店",
    desc: "欢迎新老顾客前往新店铺购买，如在小商店有遗留交易，请尽快处理。"
  }, e[n.BAN_ORDER] = {
    title: "已无法下单",
    desc: "因平台运营策略调整，微信小商店已停止新商品下单，已有订单的发货和售后不受影响。"
  }, e[n.BAN_SHOP_TO_WX_SHOP] = {
    title: "已注销",
    desc: "欢迎新老顾客前往新店铺购买，如在小商店有遗留交易，请尽快处理。"
  }, e[n.BAN_SHOP] = {
    title: "已注销",
    desc: ""
  }, e),
  a = new(function() {
    function e() {
      this.view = {
        wxShopName: "AIRMETER空刻",
        wxShopCategory: "食品饮料",
        wxShopAppId: "wxf3473ef5493cea7a",
        wxShopHeadImgUrl: "https://res.wx.qq.com/shop/public/2024-09-29/0d5f98c5-43f3-47b7-bf16-97a00a8c2d7b.png",
        status: 0,
        miniShopName: "jeremy的测试",
        hasUpGradeWxShop: !1,
        wxShopIsOpen: !1,
        miniShopIsBanShop: !1
      }, this.showOfflineBlock = !1, this.showOfflinePage = !1
    }
    return e.prototype.getOfflineInfo = function() {
      return t(this, void 0, void 0, (function() {
        var e, t, s, a, h, p, l, f, u, c, S, w, O, d;
        return i(this, (function(i) {
          switch (i.label) {
            case 0:
              return i.trys.push([0, 2, , 3]), e = wx.getAccountInfoSync(), t = e.miniProgram.appId, [4, o.default.miniShopGetWxShopInfo({
                appid: t
              })];
            case 1:
              if (s = i.sent(), a = s.wxShopAppid, h = s.wxShopCategory, p = s.wxShopHeadImgUrl, l = s.wxShopNickname, f = s.bindWxShopBizuin, u = s.miniShopCloseStatus, c = s.miniShopNickname, S = s.miniShopIsBanOrder, w = s.miniShopIsBanShop, O = s.wxShopIsOpen, console.log(s, "miniShopGetWxShopInfo1111", f, u, O), this.view.miniShopName = c || "该店铺", this.view.wxShopIsOpen = !!O || !1, this.view.miniShopIsBanShop = !!w || !1, console.log(this.view.wxShopIsOpen, O, "是否升级", s), this.view.wxShopIsOpen) {
                if (this.view.wxShopName = l || "", this.view.wxShopAppId = a || "", this.view.wxShopCategory = h || "", this.view.wxShopHeadImgUrl = p || "", w) return this.showOfflinePage = !0, this.view.status = n.BAN_SHOP_TO_WX_SHOP, [2];
                S ? (this.showOfflinePage = !0, this.view.status = n.OPEN_WXSHOP) : (this.showOfflineBlock = !0, this.view.status = n.OPEN_WXSHOP)
              } else S && (this.view.status = n.BAN_ORDER, this.showOfflinePage = !0), w && (this.showOfflinePage = !0, this.view.status = n.BAN_SHOP);
              return r.reporter.addReport({
                event_name: "miniShopGetWxShopInfo_resp",
                key: t,
                detail: JSON.stringify(s)
              }), [3, 3];
            case 2:
              return d = i.sent(), console.log(d, "触发error"), r.reporter.addReport({
                event_name: "miniShopGetWxShopInfo_err",
                detail: JSON.stringify(d)
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    }, e.prototype.isShowOfflinePage = function() {
      return this.showOfflinePage
    }, e.prototype.isShowOfflineBlock = function() {
      return this.showOfflineBlock
    }, e.prototype.getOfflineDetail = function() {
      var e = s[this.view.status],
        t = e.title,
        i = e.desc;
      return {
        offlineTitle: this.view.miniShopName + t,
        offlineDesc: i
      }
    }, e
  }());
exports.default = a;
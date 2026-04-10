var e = function(e, t, r, n) {
    return new(r || (r = Promise))((function(o, i) {
      function a(e) {
        try {
          s(n.next(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        try {
          s(n.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(a, u)
      }
      s((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, n, o, i, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function u(i) {
      return function(u) {
        return function(i) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
            switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < o[1]) {
                  a.label = o[1], o = i;
                  break
                }
                if (o && a.label < o[2]) {
                  a.label = o[2], a.ops.push(i);
                  break
                }
                o[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = t.call(e, a)
          } catch (e) {
            i = [6, e], n = 0
          } finally {
            r = o = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/reporter"),
  n = require("../../libs/cgi"),
  o = require("../../viewModels/offlineVM");
Component({
  data: {
    title: "该店铺已升级为微信小店",
    desc: "欢迎新老顾客前往新店铺购买，如在小商店有遗留交易，请尽快处理。",
    miniShopIsBanShop: !1
  },
  attached: function() {
    return e(this, void 0, void 0, (function() {
      var e, r, n, i;
      return t(this, (function(t) {
        return console.log("offline attached", o.default.view), e = o.default.view.miniShopIsBanShop, r = o.default.getOfflineDetail(), n = r.offlineTitle, i = r.offlineDesc, this.setData({
          title: n,
          desc: i,
          miniShopIsBanShop: e
        }), [2]
      }))
    }))
  },
  methods: {
    gotoOrder: function() {},
    onTapBtnContact: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, i, a, u, s, c;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), wx.enterContactForPlugin ? [4, n.default.getKFInfo()] : (wx.showToast({
                title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
                icon: "none",
                duration: 2e3
              }), c = wx.getAccountInfoSync(), r.reporter.addReport({
                event_name: "openKfError",
                key: "apiFail",
                detail: c
              }), r.reporter.send(), this.setData({
                "reportQuery.result": 0,
                "reportQuery.widgetId": "customer_msg"
              }), [2]);
            case 1:
              return (e = t.sent()).isKf ? (o = e.username, i = e.appid, a = e.title, u = e.subtitle, wx.enterContactForPlugin({
                appId: i,
                sessionFrom: i,
                userName: o + "@app",
                title: a,
                subTitle: u,
                success: function(e) {
                  console.log("enterContact suc", e)
                },
                fail: function(t) {
                  r.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: t,
                      kfData: e
                    }
                  }), r.reporter.send()
                }
              }), this.setData({
                "reportQuery.result": 1,
                "reportQuery.widgetId": "customer_msg"
              }), [3, 3]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 2:
              return s = t.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), c = wx.getAccountInfoSync(), r.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: c,
                  error: s
                }
              }), r.reporter.send(), this.setData({
                "reportQuery.result": 0,
                "reportQuery.widgetId": "customer_msg"
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    }
  }
});
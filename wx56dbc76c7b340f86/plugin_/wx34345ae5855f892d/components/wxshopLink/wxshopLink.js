var e = function(e, t, n, o) {
    return new(n || (n = Promise))((function(r, a) {
      function i(e) {
        try {
          c(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function l(e) {
        try {
          c(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, l)
      }
      c((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, o, r, a, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: l(0),
      throw: l(1),
      return: l(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function l(a) {
      return function(l) {
        return function(a) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, o && (r = 2 & a[0] ? o.return : a[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, a[1])).done) return r;
            switch (o = 0, r && (a = [2 & a[0], r.value]), a[0]) {
              case 0:
              case 1:
                r = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!r || a[1] > r[0] && a[1] < r[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < r[1]) {
                  i.label = r[1], r = a;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(a);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            n = r = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, l])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../viewModels/offlineVM");
Component({
  properties: {
    width: {
      type: String,
      value: "310px"
    }
  },
  data: {
    title: "AIRMETE",
    desc: "食品饮料11",
    imageUrl: "https://res.wx.qq.com/shop/public/2024-09-29/0d5f98c5-43f3-47b7-bf16-97a00a8c2d7b.png",
    url: "",
    realAppId: "wxf3473ef5493cea7a",
    show: !1
  },
  observers: {},
  attached: function() {
    console.log("wxshop link attached");
    var e = n.default.view,
      t = e.wxShopName,
      o = e.wxShopCategory,
      r = e.wxShopHeadImgUrl,
      a = e.wxShopAppId,
      i = e.wxShopIsOpen;
    this.setData({
      title: t,
      desc: o,
      imageUrl: r,
      realAppId: a,
      show: i
    })
  },
  methods: {
    gotoWeixinShop: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return console.log("跳转小店C店"), wx.navigateToMiniProgramDirectly({
            appId: "wxca8d4b8e8feedc2a",
            path: "/subpackages/shopWindow/pages/wxShopHome/index?realappid=" + this.data.realAppId + "&from=minishop",
            envVersion: "release",
            success: function(e) {
              console.log("跳转成功: ", e)
            },
            fail: function(e) {
              console.log("跳转失败: ", e)
            }
          }), [2]
        }))
      }))
    }
  }
});
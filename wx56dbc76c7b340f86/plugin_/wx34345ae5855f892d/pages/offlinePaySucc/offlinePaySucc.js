var e = function() {
    return (e = Object.assign || function(e) {
      for (var r, t = 1, o = arguments.length; t < o; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, r, t, o) {
    return new(t || (t = Promise))((function(n, i) {
      function a(e) {
        try {
          s(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        try {
          s(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        var r;
        e.done ? n(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(a, u)
      }
      s((o = o.apply(e, r || [])).next())
    }))
  },
  t = function(e, r) {
    var t, o, n, i, a = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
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
          if (t) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (t = 1, o && (n = 2 & i[0] ? o.return : i[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, i[1])).done) return n;
            switch (o = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(n = a.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < n[1]) {
                  a.label = n[1], n = i;
                  break
                }
                if (n && a.label < n[2]) {
                  a.label = n[2], a.ops.push(i);
                  break
                }
                n[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = r.call(e, a)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            t = n = 0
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
var o = require("dateformat"),
  n = require("../../libs/cgi"),
  i = require("../../libs/actionReport/commonReport"),
  a = require("../../behaviors/commonBehavior"),
  u = i.default.getLogidReporter(23711);
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    groupInfo: {},
    shopName: "",
    showOrderInfo: !0
  },
  onLoad: function(e) {
    var r = e.shopName,
      t = e.orderId,
      o = void 0 === t ? "" : t;
    this.setData({
      shopName: r
    }), this.getOrderInfo(o), this.getGroupInfo(), u({
      Page: 2,
      ActionType: 2,
      UserType: 0,
      Widget_id: 0,
      BizUin: "0"
    })
  },
  getOrderInfo: function(i) {
    return r(this, void 0, void 0, (function() {
      var r, a, u, s, c, l, d, f, p, h, y, g, v, m, b;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return [4, n.default.getOrder({
              orderType: 2,
              orderKey: {
                orderId: i.toString()
              }
            })];
          case 1:
            return 0 !== (r = t.sent()).errcode ? this.setData({
              showOrderInfo: !1
            }) : (a = r.order, s = (u = void 0 === a ? {} : a).orderInfo, c = void 0 === s ? {} : s, l = u.orderKey, d = void 0 === l ? {} : l, f = u.createTime, p = void 0 === f ? 0 : f, h = c.payInfo, y = void 0 === h ? {} : h, g = c.priceInfo, v = (void 0 === g ? {} : g).orderPrice, m = y.payTime, b = void 0 === m ? 0 : m, this.setData({
              orderInfo: e(e(e(e({}, c), d), y), {
                orderPrice: (+(null != v ? v : 0) / 100).toFixed(2),
                createTimeText: o(1e3 * p, "yyyy/mm/dd HH:MM:ss"),
                payTimeText: o(1e3 * b, "yyyy/mm/dd HH:MM:ss")
              })
            })), console.log("===resp: ", r), [2]
        }
      }))
    }))
  },
  getGroupInfo: function() {
    return r(this, void 0, void 0, (function() {
      var e, r, o, i, a, u, s, c, l;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, n.default.getGroupQrCodeInfo()];
          case 1:
            return (e = t.sent()).info && "{}" !== JSON.stringify(e.info) && (r = e.info, o = r.groupNickname, i = r.groupRemark, a = r.expired, u = r.qrUrl, s = wx.getStorageSync("GetShopCenter").name || "", c = wx.getStorageSync("GetShopCenter").headImg || "", this.setData({
              groupInfo: {
                name: o,
                desc: i,
                qrcode: u,
                expired: a,
                title: s + "邀你进群",
                headImg: c
              }
            })), [3, 3];
          case 2:
            return l = t.sent(), console.log(l), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapJoinGroup: function() {
    var e = this;
    wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/groupDetail/groupDetail",
      success: function(r) {
        r.eventChannel.emit("init", {
          groupInfo: e.data.groupInfo
        })
      }
    }), u({
      Page: 2,
      ActionType: 1,
      UserType: 0,
      Widget_id: 8,
      BizUin: "0"
    })
  }
});
require("../../../@babel/runtime/helpers/Arrayincludes");
var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, n = 1, r = arguments.length; n < r; n++)
        for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, i) {
      function a(e) {
        try {
          c(r.next(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(a, s)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  n = function(e, t) {
    var n, r, o, i, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function s(i) {
      return function(s) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
            switch (r = 0, o && (i = [2 & i[0], o.value]), i[0]) {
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
                a.label++, r = i[1], i = [0];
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
            i = [6, e], r = 0
          } finally {
            n = o = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../../libs/cgi"),
  o = require("../../../libs/actionReport/commonReport").default.getLogidReporter(24677);
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  properties: {
    orderInfo: {
      type: Object
    },
    baseReportQuery: {
      type: Object
    }
  },
  data: {
    files: [],
    serviceScores: [{
      name: "服务",
      id: "serviceStar",
      score: 0
    }, {
      name: "物流",
      id: "logisticsStar",
      score: 0
    }, {
      name: "商品",
      id: "productStar",
      score: 0
    }],
    productImgs: [],
    showKf: !1
  },
  lifetimes: {
    attached: function() {
      console.log("123", this.data.orderInfo)
    }
  },
  methods: {
    onTapKf: function() {
      return t(this, void 0, void 0, (function() {
        var t, i, a, s, c, u;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              o(e(e({}, this.data.baseReportQuery), {
                button_name: 2,
                event_id: 1
              })), n.label = 1;
            case 1:
              return n.trys.push([1, 3, , 4]), wx.enterContactForPlugin ? [4, r.default.getKFInfo()] : (wx.showToast({
                title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 2:
              return (t = n.sent()).isKf ? (i = t.username, a = t.appid, s = t.title, c = t.subtitle, wx.enterContactForPlugin({
                appId: a,
                sessionFrom: a,
                userName: i + "@app",
                title: s,
                subTitle: c,
                success: function(e) {
                  console.log("enterContact suc", e)
                },
                fail: function(e) {
                  console.log("enterContact fail", e), wx.showToast({
                    title: "获取客服信息失败",
                    icon: "none",
                    duration: 2e3
                  })
                }
              }), [3, 4]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 3:
              return u = n.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), console.error(u), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    bindTapOpenProductInfos: function() {
      this.triggerEvent("openProductInfos"), o(e(e({}, this.data.baseReportQuery), {
        button_name: 1,
        event_id: 1
      }))
    },
    bindScoreChange: function(t) {
      var n = t.currentTarget.dataset.idx,
        r = t.detail.score,
        i = this.data.serviceScores;
      i[n].score = r;
      var a = void 0 !== i.find((function(e) {
        return [1, 2].includes(e.score)
      }));
      this.setData({
        serviceScores: i,
        showKf: a
      }), a && o(e(e({}, this.data.baseReportQuery), {
        section_name: 2,
        event_id: 2
      }));
      var s = 0 === this.data.serviceScores.filter((function(e) {
        return 0 === e.score
      })).length;
      this.triggerEvent("change", {
        allSelected: s
      })
    },
    _getShopEvaluationInfo: function() {
      return this.data.serviceScores.reduce((function(e, t) {
        return e[t.id] = t.score, e
      }), {})
    }
  }
});
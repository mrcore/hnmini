var e = function(e, t, i, n) {
    return new(i || (i = Promise))((function(o, r) {
      function s(e) {
        try {
          u(n.next(e))
        } catch (e) {
          r(e)
        }
      }

      function a(e) {
        try {
          u(n.throw(e))
        } catch (e) {
          r(e)
        }
      }

      function u(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof i ? t : new i((function(e) {
          e(t)
        }))).then(s, a)
      }
      u((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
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
var i = require("../../libs/actionReport/commonReport").default.getLogidReporter(21119);
Component({
  options: {
    styleIsolation: "apply-shared",
    multipleSlots: !0
  },
  properties: {
    shopInfo: {
      type: Object,
      value: {}
    },
    offlineStoreInfo: {
      type: Object,
      value: {}
    },
    showStoreInfo: {
      type: Boolean,
      value: !0
    },
    payScoreAuth: {
      type: Boolean,
      value: !1
    },
    payscorePath: {
      type: String,
      value: ""
    },
    offlineTemplate: {
      type: Object,
      value: {}
    },
    announcement: {
      type: String,
      value: ""
    },
    checkResult: {
      type: Number,
      value: 0
    }
  },
  data: {
    showExpressInfo: !1,
    showPickupTime: !1,
    showDeliveryTime: !1,
    pickupTime: "",
    deliveryTime: ""
  },
  lifetimes: {
    attached: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return this.initExpressTime(), [2]
        }))
      }))
    }
  },
  methods: {
    onTapOpenMap: function() {
      var e = this.data.offlineStoreInfo,
        t = e.addressInfo,
        i = e.name,
        n = e.addressDesc,
        o = t.lat,
        r = t.lng;
      console.log("onTapOpenMap>>>", t), o && r && wx.openLocation({
        latitude: o,
        longitude: r,
        name: i,
        address: n,
        scale: 18
      })
    },
    initExpressTime: function() {
      try {
        var e = this.data.offlineTemplate;
        console.log("offlineTmpResp comp>>>", e);
        var t = e.pickupTemplate,
          i = void 0 === t ? {} : t,
          n = e.sameCityTemplate,
          o = void 0 === n ? {} : n,
          r = "{}" !== JSON.stringify(i),
          s = "{}" !== JSON.stringify(o);
        if (this.setData({
            showExpressInfo: r || s
          }), this.data.showExpressInfo) {
          var a = i.pickupTime,
            u = void 0 === a ? {} : a,
            l = o.deliveryTime,
            c = void 0 === l ? {} : l;
          if ("{}" !== JSON.stringify(u)) {
            var p = u,
              f = p.startBusinessHour,
              d = void 0 === f ? 0 : f,
              h = p.startBusinessMinute,
              m = void 0 === h ? 0 : h,
              v = p.endBusinessHour,
              y = void 0 === v ? 0 : v,
              T = p.endBusinessMinute,
              S = void 0 === T ? 0 : T,
              g = d > y || d === y && m > S,
              w = this.getTimeStr(d) + ":" + this.getTimeStr(m),
              b = this.getTimeStr(y) + ":" + this.getTimeStr(S);
            this.setData({
              showPickupTime: !0,
              pickupTime: w + "-" + (g ? "次日" : "") + b
            })
          }
          if ("{}" !== JSON.stringify(c)) {
            var x = c,
              I = x.startBusinessHour,
              k = (d = void 0 === I ? 0 : I, x.startBusinessMinute),
              B = (m = void 0 === k ? 0 : k, x.endBusinessHour),
              O = (y = void 0 === B ? 0 : B, x.endBusinessMinute);
            S = void 0 === O ? 0 : O, w = this.getTimeStr(d) + ":" + this.getTimeStr(m), b = this.getTimeStr(y) + ":" + this.getTimeStr(S), g = d > y || d === y && m > S;
            this.setData({
              showDeliveryTime: !0,
              deliveryTime: w + "-" + (g ? "次日" : "") + b
            })
          }
        }
      } catch (e) {
        console.error("initExpressTime Error", e)
      }
    },
    getTimeStr: function(e) {
      return e >= 10 ? e + "" : "0" + e
    },
    onTapPayScoreSuccess: function() {
      console.log("onTapPayScoreSuccess>>>"), i({
        widgetId: "payScore",
        result: 1,
        action: 1
      })
    },
    onTapPayScoreFail: function() {
      console.log("onTapPayScoreFail>>>"), i({
        widgetId: "payScore",
        result: 0,
        action: 1
      })
    },
    onTapCall: function() {
      this.data.offlineStoreInfo.telNum && wx.makePhoneCall({
        phoneNumber: this.data.offlineStoreInfo.telNum
      })
    }
  }
});
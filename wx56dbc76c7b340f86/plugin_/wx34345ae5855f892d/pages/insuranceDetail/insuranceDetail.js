var e = function(e, t, r, n) {
    return new(r || (r = Promise))((function(a, o) {
      function i(e) {
        try {
          u(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        try {
          u(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      u((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, n, a, o, i = {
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
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, n && (a = 2 & o[0] ? n.return : o[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, o[1])).done) return a;
            switch (n = 0, a && (o = [2 & o[0], a.value]), o[0]) {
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
                i.label++, n = o[1], o = [0];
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
            o = [6, e], n = 0
          } finally {
            r = a = 0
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
var r = require("../../libs/cgi"),
  n = require("../../viewModels/insurance/insuranceBaseVM"),
  a = require("../../behaviors/commonBehavior"),
  o = require("../../libs/reporter"),
  i = new n.default;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    navbar: {
      title: "运费险",
      loading: !1,
      left: {
        text: "",
        css: "icon_back"
      },
      delta: 1
    },
    realAppid: "",
    orderId: "",
    insuranceData: {},
    steps: [{
      text: "买家发起退/换货申请"
    }, {
      text: "卖家同意申请"
    }, {
      text: "买家退货并上传物流信息"
    }, {
      text: "卖家确认收货后系统自动发起理赔"
    }, {
      text: "72小时后保险理赔到账"
    }],
    insureWxaAppid: "wx2e37236ce74c77a8",
    insureWxaPath: "chat/pages/chat/chat",
    showHomeIcon: !1
  },
  onLoad: function(e) {
    console.log("query", e);
    var t = getCurrentPages(),
      r = !1;
    if (1 === t.length && t[0] === this && (r = !0), this.setData({
        showHomeIcon: r
      }), e) {
      var n = e.orderId || "",
        a = e.realAppid || "";
      this.setData({
        orderId: n,
        realAppid: a
      })
    }
  },
  onShow: function() {
    this.data.orderId && this.getInsuranceItemStatus()
  },
  getInsuranceItemStatus: function() {
    return e(this, void 0, void 0, (function() {
      var e, n, a, s, u, c;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            wx.showLoading({
              title: "加载中"
            }), e = this.data.orderId, n = this.data.realAppid, t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), a = n ? {
              orderId: e,
              realWxaproductAppid: n
            } : {
              orderId: e
            }, [4, r.default.getInsuranceItemStatus(a)];
          case 2:
            return s = t.sent(), wx.hideLoading(), 0 === s.baseResp.errcode ? (u = i.getInsuranceItemStatus(s), this.setData({
              insuranceData: u
            })) : (this._showErrMsg(), o.reporter.addReport({
              event_name: "getInsuranceItemStatusError",
              key: "errcode",
              detail: {
                orderId: e,
                resp: s
              }
            }), o.reporter.send()), [3, 4];
          case 3:
            return c = t.sent(), wx.hideLoading(), this._showErrMsg(), o.reporter.addReport({
              event_name: "getInsuranceItemStatusError",
              key: "catchError",
              detail: {
                orderId: e,
                error: c
              }
            }), o.reporter.send(), console.error(c), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  tapCallPhone: function() {
    this.data.insuranceData.insurePhone && wx.makePhoneCall({
      phoneNumber: this.data.insuranceData.insurePhone
    })
  },
  _showErrMsg: function(e) {
    wx.showToast({
      title: e || "获取数据失败",
      icon: "none",
      duration: 2e3
    })
  },
  onTapHomeBtn: function() {
    console.log("[整店点击home返回]"), wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  onTapEditExpressInfo: function() {
    this.data.orderId ? wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/refundExpressInfo/refundExpressInfo?orderId=" + this.data.orderId + "&originOrderId=" + this.data.orderId + "&realAppid=&from=insuranceDetail"
    }) : wx.showToast({
      title: "获取数据失败",
      icon: "none",
      duration: 2e3
    })
  }
});
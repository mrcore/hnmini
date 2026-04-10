var e = function(e, t, r, o) {
    return new(r || (r = Promise))((function(n, i) {
      function s(e) {
        try {
          u(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
        try {
          u(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(s, a)
      }
      u((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, o, n, i, s = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function a(i) {
      return function(a) {
        return function(i) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, o && (n = 2 & i[0] ? o.return : i[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, i[1])).done) return n;
            switch (o = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return s.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                s.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(n = s.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  s = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  s.label = i[1];
                  break
                }
                if (6 === i[0] && s.label < n[1]) {
                  s.label = n[1], n = i;
                  break
                }
                if (n && s.label < n[2]) {
                  s.label = n[2], s.ops.push(i);
                  break
                }
                n[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            i = t.call(e, s)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            r = n = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/cgi"),
  o = require("../../behaviors/commonBehavior"),
  n = require("../../libs/authorize"),
  i = require("../../viewModels/offlineTmp/offlineTmp"),
  s = require("../../libs/reporter"),
  a = require("../../libs/actionReport/commonReport"),
  u = require("../../stores/acctInfoStore"),
  l = require("../../libs/request/productMinorRequest/cgi"),
  c = require("../../viewModels/offlineVM"),
  f = a.default.getLogidReporter(21119);
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [o.default],
  data: {
    shopInfo: {
      name: "",
      headImg: ""
    },
    userInfo: {
      headImg: "",
      nickName: ""
    },
    authDialogOpen: !1,
    hasAuth: !1,
    showOfflineStore: !1,
    init: !1,
    isFirstRelaunch: !0,
    payScoreAuth: !1,
    mchId: "",
    authCode: "",
    payscorePath: "",
    offlineTemplate: {},
    showCouponDialog: !0,
    billboardsInfo: {},
    showOfflinePage: !1
  },
  attached: function() {
    return e(this, void 0, void 0, (function() {
      return t(this, (function(e) {
        switch (e.label) {
          case 0:
            return console.log("[home] attached"), this._checkHasAuth(), [4, c.default.getOfflineInfo()];
          case 1:
            return e.sent(), console.log("执行时机showOfflinePage", c.default.isShowOfflinePage()), this.setData({
              showOfflinePage: c.default.isShowOfflinePage()
            }), [2]
        }
      }))
    }))
  },
  pageLifetimes: {
    show: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          try {
            console.log("[home] attached"), this.getOfflineStoreInfo(), this.getPayScoreStatus(), this.getOfflineTemplate(), this.getBillboardsInfo()
          } catch (e) {
            console.error("[home] show error", e), this.setData({
              showOfflineStore: !1,
              init: !0
            })
          }
          return [2]
        }))
      }))
    },
    hide: function() {}
  },
  methods: {
    onShareAppMessage: function() {},
    getOfflineStoreInfo: function() {
      return e(this, void 0, void 0, (function() {
        var e, r, o, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 5, , 6]), [4, l.GetOfflineStoreInfo()];
            case 1:
              return 0 !== (e = t.sent()).baseResp.errcode ? [3, 3] : (r = {
                useOffline: !1
              }, e.offlineStoreInfo && (r = i.default(e.offlineStoreInfo)), this.setData({
                offlineStoreInfo: r
              }), wx.setStorageSync("SHOP_ADDRESS_INFO", r), console.log("offlineStoreInfo>>>", r), [4, u.default.getAcctInfo()]);
            case 2:
              return o = t.sent(), this.setData({
                showOfflineStore: 1 !== o.acctClose && r.useOffline,
                init: !0
              }), [3, 4];
            case 3:
              this.setData({
                showOfflineStore: !1,
                init: !0
              }), t.label = 4;
            case 4:
              return [3, 6];
            case 5:
              return n = t.sent(), console.error(n), this.setData({
                showOfflineStore: !1,
                init: !0
              }), s.reporter.addReport({
                event_name: "getOfflineStoreInfo",
                key: "catchError",
                detail: {
                  e: n
                }
              }), s.reporter.send(), [3, 6];
            case 6:
              return [2]
          }
        }))
      }))
    },
    setAuthSuccess: function() {
      this.setData({
        hasAuth: !0
      })
    },
    _checkHasAuth: function() {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.data.hasAuth ? [3, 2] : [4, n.default.checkHasAuth()];
            case 1:
              e.sent() || this.setData({
                authDialogOpen: !0
              }), e.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    getPayScoreStatus: function() {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.getPayScoreStatus()];
            case 1:
              return (e = t.sent()).subMchid ? (1 === e.status && f({
                widgetId: "payScore",
                result: 1,
                action: 2
              }), this.setData({
                payScoreAuth: 1 === e.status,
                mchId: e.subMchid,
                authCode: e.authCode,
                payscorePath: "/pages/detail/detail?auth_mch_id=1800009120&from_mch_id=" + e.subMchid + "&out_code=" + e.authCode
              })) : (s.reporter.addReport({
                event_name: "GetPayScorePermissionsStatus",
                key: "errcode",
                detail: {
                  resp: e
                }
              }), s.reporter.send()), [3, 3];
            case 2:
              return o = t.sent(), s.reporter.addReport({
                event_name: "GetPayScorePermissionsStatus",
                key: "catchError",
                detail: {
                  err: o
                }
              }), s.reporter.send(), console.error("getPayScoreStatus error", o), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getOfflineTemplate: function() {
      return e(this, void 0, void 0, (function() {
        var e, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.GetOfflineTemplate()];
            case 1:
              return e = t.sent(), console.log("offlineTmpResp>>>", e), this.setData({
                offlineTemplate: e
              }), [3, 3];
            case 2:
              return o = t.sent(), console.error("getOfflineTemplate error", o), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getBillboardsInfo: function() {
      var o, n;
      return e(this, void 0, void 0, (function() {
        var e, i, s;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.GetBillboardsInfo()];
            case 1:
              if (e = t.sent(), console.log("GetBillboardsInfo", e), 0 !== (null === (o = null == e ? void 0 : e.baseResp) || void 0 === o ? void 0 : o.errcode)) throw new Error((null === (n = null == e ? void 0 : e.baseResp) || void 0 === n ? void 0 : n.errcode) + "");
              return i = e.billboardsInfo, this.setData({
                billboardsInfo: i
              }), [3, 3];
            case 2:
              return s = t.sent(), console.error("getBillboardsInfo", s), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    }
  }
});
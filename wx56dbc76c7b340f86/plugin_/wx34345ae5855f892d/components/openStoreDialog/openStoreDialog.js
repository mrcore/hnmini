var e = function(e, n, t, o) {
    return new(t || (t = Promise))((function(r, i) {
      function a(e) {
        try {
          s(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function l(e) {
        try {
          s(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        var n;
        e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
          e(n)
        }))).then(a, l)
      }
      s((o = o.apply(e, n || [])).next())
    }))
  },
  n = function(e, n) {
    var t, o, r, i, a = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: l(0),
      throw: l(1),
      return: l(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function l(i) {
      return function(l) {
        return function(i) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (t = 1, o && (r = 2 & i[0] ? o.return : i[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, i[1])).done) return r;
            switch (o = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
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
                if (!(r = a.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < r[1]) {
                  a.label = r[1], r = i;
                  break
                }
                if (r && a.label < r[2]) {
                  a.label = r[2], a.ops.push(i);
                  break
                }
                r[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = n.call(e, a)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            t = r = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, l])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../libs/reporter"),
  o = require("../../libs/request/productMinorRequest/cgi");
Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !1
    },
    bussineName: {
      type: String,
      value: ""
    },
    planId: {
      type: String,
      value: "",
      required: !1
    }
  },
  data: {
    appId: "",
    checked: !0,
    openStoreDisable: !1,
    userInfo: {
      nickName: ""
    }
  },
  pageLifetimes: {
    show: function() {
      var e = wx.getAccountInfoSync().miniProgram.appId;
      this.setData({
        appId: e
      })
    }
  },
  methods: {
    onClose: function() {
      this.triggerEvent("closeAuth")
    },
    onTapAgreement: function() {
      this.setData({
        agreementDialog: !0
      })
    },
    handleOpenStoreClick: function() {
      var t;
      return e(this, void 0, void 0, (function() {
        var e, o, r, i;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return e = this.data, o = e.openStoreDisable, r = e.appId, i = wx.getAccountInfoSync(), [4, this.getUserCenter()];
            case 1:
              return n.sent(), console.log("===================================="), console.log("handleOpenStoreClick123", this.data.userInfo.nickName, "appId", r), console.log("===================================="), o ? [2] : r ? (wx.navigateToMiniProgramDirectly({
                appId: "wx4aedf8c9edf9fd72",
                path: "/wxa/pages/register/quickopen/quickopen",
                envVersion: "develop" === (null === (t = null == i ? void 0 : i.miniProgram) || void 0 === t ? void 0 : t.envVersion) ? "develop" : "release",
                extraData: {
                  appId: r,
                  openStore: !0,
                  fromRecommend: !0,
                  bussineName: this.properties.bussineName,
                  planId: this.properties.planId,
                  nickName: this.data.userInfo.nickName
                },
                complete: function() {
                  console.log("===================================="), console.log("handleOpenStoreClick wx.navigateToMiniProgramDirectly compomlete", "this.properties.bussineName", this.properties.bussineName, "planId", this.properties.planId, "accountInfo", i.miniProgram, "appId", r), console.log("====================================")
                }
              }), [2]) : (wx.showToast({
                title: "系统异常，请刷新小程序后重试",
                icon: "none",
                duration: 2e3
              }), [2])
          }
        }))
      }))
    },
    getUserCenter: function() {
      return e(this, void 0, void 0, (function() {
        var e;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 2, , 3]), [4, o.GetUserCenter()];
            case 1:
              return 0 !== (e = n.sent()).errcode ? wx.showToast({
                title: e.errmsg || "获取个人信息失败，errcode:" + e.errcode,
                icon: "none",
                duration: 2e3
              }) : this.setData({
                "userInfo.headImg": e.userInfo.headImg,
                "userInfo.nickName": e.userInfo.nickName
              }), [3, 3];
            case 2:
              return n.sent(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onCheck: function(e) {
      var n = this,
        t = e.target.value,
        o = void 0 === t ? "" : t;
      console.log("===================================="), console.log("handleChange value ", o), console.log("===================================="), this.setData({
        checked: !this.data.checked
      }, (function() {
        n.setData({
          openStoreDisable: !n.data.checked
        })
      }))
    },
    handleQuesClick: function() {
      console.log("===================================="), console.log("handleQuesClick"), console.log("====================================");
      wx.openUrl && wx.openUrl({
        url: "https://developers.weixin.qq.com/doc/ministore/minishopquickstart/introduction.html#wechat_redirect",
        fail: function(e) {
          console.log("handleQuesClick fail", e), t.reporter.addReport({
            event_name: "openIntroductionLinkFail",
            key: "apiFail",
            detail: {
              data: e
            }
          }), t.reporter.send()
        }
      })
    },
    handleLinkClick: function() {
      console.log("===================================="), console.log("handleProtocolClick"), console.log("===================================="), wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/agreement/agreement"
      })
    }
  }
});
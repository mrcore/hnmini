require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  a = c(require("../../../base/requests/umReqs")),
  o = c(require("../../../utils/loginUtils")),
  n = c(require("../../../utils/log.js")),
  s = require("../../../base/requests/cmsReqs"),
  i = require("../../../utils/commonLogin"),
  r = c(require("vant-weapp/toast/toast")),
  u = c(require("../../../utils/riskBehavior"));

function c(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var l, d = getApp();
Page({
  behaviors: [u.default],
  data: {
    opice: "rgba(255,255,255,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    userName: "",
    password: "",
    globalData: "",
    weakPasswordTips: "",
    forceChangePwdTips: "",
    activeType: "",
    showPassword: !1,
    currentPasswordValue: ""
  },
  focusedInputs: new Set,
  riskCloseCallback: function() {
    console.log("用户关闭了弹框，设置页面")
  },
  onLoad: (l = t(e().mark((function t(a) {
    var o, n, i, r, u, c, l, f, p, g;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, (0, s.getBookingProcessTips)();
        case 2:
          u = e.sent, c = null === (o = u.find((function(e) {
            return "WEAK_PASSWORD_TIPS" == e.val
          }))) || void 0 === o ? void 0 : o.richText, l = null === (n = u.find((function(e) {
            return "FORCE_CHANGE_PWD_TIPS" == e.val
          }))) || void 0 === n ? void 0 : n.richText, f = d.globalData.systemInfo.windowWidth, p = 750 / f, g = d.globalData.tabbarH * p, this.setData({
            tabTop: d.globalData.tabTop,
            tabbarH: d.globalData.tabbarH,
            tabbarHRpx: g,
            globalData: d.globalData,
            sourcePlatform: (null == a || null === (i = a.query) || void 0 === i ? void 0 : i.sourcePlatform) || (null === (r = d.globalData.query) || void 0 === r ? void 0 : r.sourcePlatform) || "mp_mini",
            weakPasswordTips: c,
            forceChangePwdTips: l
          });
        case 9:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e) {
    return l.apply(this, arguments)
  }),
  onInputFocus: function(e) {
    var t = e.currentTarget.dataset.type;
    this.focusedInputs.add(t), this.setData({
      activeType: t || ""
    })
  },
  onInputPasswordFocus: function(e) {
    var t = e.currentTarget.dataset.type;
    this.focusedInputs.add(t), this.setData({
      activeType: t || ""
    })
  },
  onInputBlur: function(e) {
    var t = e.currentTarget.dataset.type;
    this.focusedInputs.delete(t), this.focusedInputs.length || this.setData({
      activeType: ""
    })
  },
  onInputPasswordBlur: function(e) {
    var t = e.currentTarget.dataset.type,
      a = d.globalData.systemInfo,
      o = a.platform,
      n = a.system;
    o = o.toLowerCase(), n = n.toLowerCase();
    var s = "";
    e && e.detail && e.detail.value && n.includes("ios") && (s = e.detail.value), this.focusedInputs.delete(t), this.focusedInputs.length || this.setData({
      activeType: "",
      currentPasswordValue: s
    })
  },
  phoneLogin: function() {
    wx.navigateTo({
      url: "/pages/login/phoneNLogin/login"
    })
  },
  pwdback: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
    })
  },
  findmembercard: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=findMemberCard"
    })
  },
  userReg: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=userReg"
    })
  },
  inputChange: function(e) {
    var t = this,
      a = e.currentTarget.dataset.type;
    if ("userName" == a) this.setData({
      userName: (e.detail.value || "").replace(/\s+/g, "")
    });
    else if ("password" == a) {
      var o = "";
      this.data.currentPasswordValue && !this.data.showPassword && (o = this.data.currentPasswordValue + e.detail.value), this.setData({
        password: o || e.detail.value
      }, (function() {
        t.setData({
          currentPasswordValue: ""
        })
      }))
    }
  },
  showErrorDialog: function(e) {
    this.selectComponent("#error-dialog").show(e)
  },
  login: function() {
    var e = this,
      t = this,
      o = {
        loginName: this.data.userName,
        pin: this.data.password,
        channelSource: this.data.sourcePlatform
      };
    if ("" != o.loginName)
      if ("" != o.pin) {
        var s = d.globalData.pointReport;
        wx.showLoading({
          title: "正在登录...",
          mask: !0
        }), a.default.accountLogin({
          data: o
        }).then((function(t) {
          wx.hideLoading(), console.log(t, "test login"), s.setLoginUserData(t.data), (0, i.commonLogin)(t, e, e.showErrorDialog.bind(e))
        })).catch((function(e) {
          console.error(e), n.default.error("accountLogin error: " + JSON.stringify(e)), wx.hideLoading(), t.loginFail(e)
        }))
      } else wx.showToast({
        icon: "none",
        title: "密码不能为空"
      });
    else wx.showToast({
      icon: "none",
      title: "用户名不能为空"
    })
  },
  afterLoginSuccess: function(e) {
    var t, a;
    if (this.data.globalData.isH5Login) o.default.pageH5Return(this.data.globalData);
    else if ("HAWKING_ORDER" == (null === (t = this.data.globalData) || void 0 === t || null === (a = t.query) || void 0 === a ? void 0 : a.type)) {
      o.default.pageReturn("/subpackages/common/middlePage/index?type=HAWKING_ORDER", "reLaunch")
    } else o.default.pageReturn()
  },
  loginFail: function(e) {
    if (e && e.errorCode) {
      var t = this.selectComponent("#error-dialog"),
        a = this,
        o = e.errorCode,
        n = e.errorMessage;
      "200020001" == o || "200020004" == o || "200020005" == o || "200020006" == o || "200020008" == o || "2000200013" == o ? (n = "抱歉，账号或密码错误，您可尝试忘记密码或重新输入等操作", t.show({
        text: n,
        btns: {
          noBtn: {
            text: "忘记卡号",
            icon: !1,
            cbk: function() {
              a.findmembercard()
            }
          },
          okBtn: {
            text: "忘记密码",
            cbk: function() {
              a.pwdback()
            }
          }
        }
      })) : "200020002" == o || "100010108" == o ? t.show({
        text: n,
        btns: {
          noBtn: {
            text: "取消",
            cbk: function() {}
          },
          okBtn: {
            text: "忘记密码",
            icon: !1,
            cbk: function() {
              a.pwdback()
            }
          }
        }
      }) : "200020003" == o ? t.show({
        text: n,
        btns: {
          okBtn: {
            text: "我知道了",
            icon: !1,
            cbk: function() {}
          }
        }
      }) : ["100010112", "QULG0062"].indexOf(o) > -1 ? (n = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>", t.show({
        text: n,
        btns: {
          okBtn: {
            text: "知道了",
            cbk: function() {}
          }
        }
      })) : ["100010111", "QULG0064"].indexOf(o) > -1 ? (n = "非常抱歉，您的登录密码出错已达上限，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码", t.show({
        text: n,
        btns: {
          okBtn: {
            text: "忘记密码",
            icon: !1,
            cbk: function() {
              a.pwdback()
            }
          }
        }
      })) : ["100010113", "QULG0065"].indexOf(o) > -1 ? (n = "非常抱歉，您的登录密码出错已达上限，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", t.show({
        text: n,
        btns: {
          okBtn: {
            text: "忘记密码",
            icon: !1,
            cbk: function() {
              a.pwdback()
            }
          }
        }
      })) : ["100010114", "QULG0063"].indexOf(o) > -1 ? (n = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>。", t.show({
        text: n,
        btns: {
          okBtn: {
            text: "知道了",
            cbk: function() {}
          }
        }
      })) : ["100010080", "QULG0056", "100010094", "100010090"].indexOf(o) > -1 ? (n = "由于您的账号异常，无法登录。请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>进行处理", t.show({
        text: n,
        btns: {
          okBtn: {
            text: "知道了",
            cbk: function() {}
          }
        }
      })) : "20026" == o || "100010110" == o ? t.show({
        text: n,
        btns: {
          okBtn: {
            text: "金鹏账户登录",
            icon: !1,
            cbk: function() {}
          }
        }
      }) : ["E000163"].indexOf(o) > -1 ? (0, r.default)({
        duration: 3e3,
        forbidClick: !0,
        message: n
      }) : ["UE0003"].indexOf(o) > -1 ? ((0, r.default)({
        duration: 3e3,
        forbidClick: !0,
        message: n
      }), wx.navigateTo({
        url: "/subpackages/realname/pages/accountSafeVerify/verify?type=phoneVerify&data=" + encodeURIComponent(JSON.stringify(e))
      })) : ("PW_E02" == o && (n = a.data.forceChangePwdTips), t.show({
        text: n,
        btns: {
          okBtn: {
            text: "忘记密码",
            icon: !1,
            cbk: function() {
              a.pwdback()
            }
          }
        }
      }))
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  },
  showClosePassword: function() {
    this.setData({
      showPassword: !this.data.showPassword
    })
  }
});
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  o = l(require("../../../utils/bookUtils")),
  n = l(require("../../../utils/log.js")),
  a = l(require("../../../base/requests/umReqs")),
  i = l(require("../../../utils/loginUtils")),
  s = require("../../../base/requests/cmsReqs"),
  r = require("../../../utils/commonLogin"),
  u = l(require("vant-weapp/toast/toast")),
  c = l(require("../../../utils/riskBehavior"));

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var d = getApp();
Page({
  behaviors: [c.default],
  data: {
    opice: "rgba(255,255,255,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    smsSendTime: 6e4,
    smsSendBtnEnable: !0,
    phoneNumber: "",
    smsCode: "",
    showSmsCodeTip: !1,
    weakPasswordTips: "",
    forceChangePwdTips: ""
  },
  focusedInputs: new Set,
  riskCloseCallback: function() {
    console.log("用户关闭了弹框，设置页面")
  },
  onLoad: function(o) {
    var n = this;
    return t(e().mark((function t() {
      var a, i, r, u, c, l, f, g, h, p;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, s.getBookingProcessTips)();
          case 2:
            c = e.sent, l = null === (a = c.find((function(e) {
              return "WEAK_PASSWORD_TIPS" == e.val
            }))) || void 0 === a ? void 0 : a.richText, f = null === (i = c.find((function(e) {
              return "FORCE_CHANGE_PWD_TIPS" == e.val
            }))) || void 0 === i ? void 0 : i.richText, g = d.globalData.systemInfo.windowWidth, h = 750 / g, p = d.globalData.tabbarH * h, n.setData({
              tabTop: d.globalData.tabTop,
              tabbarH: d.globalData.tabbarH,
              tabbarHRpx: p,
              sourcePlatform: (null == o || null === (r = o.query) || void 0 === r ? void 0 : r.sourcePlatform) || (null === (u = d.globalData.query) || void 0 === u ? void 0 : u.sourcePlatform) || "mp_mini",
              weakPasswordTips: l,
              forceChangePwdTips: f
            });
          case 9:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  onInputFocus: function(e) {
    var t = e.currentTarget.dataset.type;
    this.focusedInputs.add(t), this.setData({
      activeType: t || ""
    })
  },
  navigateCustomer: function() {
    wx.navigateTo({
      url: "/pages/user/service/index"
    })
  },
  onInputBlur: function(e) {
    var t = e.currentTarget.dataset.type;
    this.focusedInputs.delete(t), this.focusedInputs.length || this.setData({
      activeType: ""
    })
  },
  accountLogin: function() {
    wx.navigateTo({
      url: "/pages/login/accountLogin/login"
    })
  },
  userReg: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=userReg"
    })
  },
  getPhoneNumber: function(e) {
    this.setData({
      phoneNumber: e.detail.value
    })
  },
  smsCodeSend: function() {
    var e = this.data.phoneNumber;
    if (e)
      if (o.default.mobileValidate(e)) {
        var t = {
            account: e
          },
          i = this;
        wx.showLoading({
          title: "正在发送...",
          mask: !0
        }), a.default.getQuickLoginVerifyCode({
          data: t
        }).then((function(e) {
          wx.hideLoading(), wx.showToast({
            title: "验证码已发送",
            icon: "none"
          }), i.setData({
            smsSendBtnEnable: !1
          })
        })).catch((function(e) {
          n.default.error("smsCodeSend error: " + JSON.stringify(e)), wx.hideLoading(), null != e && e.errorMessage ? (0, u.default)({
            duration: 3e3,
            forbidClick: !0,
            message: e.errorMessage
          }) : wx.showToast({
            title: "验证码发送失败，请您稍后重试",
            icon: "none",
            duration: 2e3
          })
        }))
      } else wx.showToast({
        title: "请输入正确的手机号码",
        icon: "none"
      });
    else wx.showToast({
      title: "请输入手机号码",
      icon: "none"
    })
  },
  smsSendTimeFinish: function() {
    this.setData({
      smsSendBtnEnable: !0
    })
  },
  showSmsCodeTip: function() {
    this.setData({
      showSmsCodeTip: !0
    })
  },
  closeSmsCodeTip: function() {
    this.setData({
      showSmsCodeTip: !1
    })
  },
  showErrorDialog: function(e) {
    this.selectComponent("#error-dialog").show(e)
  },
  pwdback: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
    })
  },
  login: function() {
    var e = this,
      t = this,
      i = {
        loginName: this.data.phoneNumber,
        pin: this.data.smsCode,
        channelSource: this.data.sourcePlatform
      };
    if ("" != i.loginName)
      if (o.default.mobileValidate(i.loginName))
        if ("" != i.pin) {
          var s = d.globalData.pointReport;
          wx.showLoading({
            title: "正在登录...",
            mask: !0
          }), a.default.phoneNumberLogin({
            data: i
          }).then((function(t) {
            wx.hideLoading(), s.setLoginUserData(null == t ? void 0 : t.data), (0, r.commonLogin)(t, e, e.showErrorDialog.bind(e))
          })).catch((function(e) {
            console.error(e), n.default.error("phoneNumberLogin error: " + JSON.stringify(e)), wx.hideLoading(), t.LoginFail(e)
          }))
        } else wx.showToast({
          icon: "none",
          title: "验证码不能为空"
        });
    else wx.showToast({
      title: "请输入正确的手机号码",
      icon: "none"
    });
    else wx.showToast({
      icon: "none",
      title: "手机号不能为空"
    })
  },
  afterLoginSuccess: function() {
    var e, t;
    if ("HAWKING_ORDER" == (null === (e = d.globalData) || void 0 === e || null === (t = e.query) || void 0 === t ? void 0 : t.type)) {
      i.default.pageReturn("/subpackages/common/middlePage/index?type=HAWKING_ORDER", "reLaunch")
    } else i.default.pageReturn()
  },
  LoginFail: function(e) {
    if (e && e.errorCode) {
      var t = e.errorCode,
        o = e.errorMessage;
      if ("0406" != t && "0132" != t)
        if (["QULG0050", "QULG0058", "QULG0051", "QULG0054"].indexOf(t) > -1) {
          (0, u.default)({
            duration: 3e3,
            forbidClick: !0,
            message: o
          });
          var n = this.data.phoneNumber;
          e.loginSwitch ? wx.navigateTo({
            url: "/subpackages/realname/pages/accountSafeVerify/verify?data=" + encodeURIComponent(JSON.stringify(e))
          }) : n && (e.data.account = n, wx.navigateTo({
            url: "/subpackages/realname/pages/accountSafeVerify/index?data=" + encodeURIComponent(JSON.stringify(e))
          }))
        } else {
          var a = this.selectComponent("#error-dialog"),
            i = this;
          ["100010111", "QULG0064"].indexOf(t) > -1 ? (o = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", a.show({
            text: o,
            btns: {
              okBtn: {
                text: "忘记密码",
                icon: !1,
                cbk: function() {
                  i.pwdback()
                }
              }
            }
          })) : ["100010112", "QULG0062"].indexOf(t) > -1 ? (o = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>", a.show({
            text: o,
            btns: {
              okBtn: {
                text: "知道了",
                cbk: function() {}
              }
            }
          })) : ["100010113", "QULG0065"].indexOf(t) > -1 ? (o = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", a.show({
            text: o,
            btns: {
              okBtn: {
                text: "忘记密码",
                icon: !1,
                cbk: function() {
                  i.pwdback()
                }
              }
            }
          })) : ["100010114", "QULG0063"].indexOf(t) > -1 ? (o = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>。", a.show({
            text: o,
            btns: {
              okBtn: {
                text: "知道了",
                cbk: function() {}
              }
            }
          })) : ["100010066", "QULG0057", "100010072", "100010080", "QULG0056", "200090001"].indexOf(t) > -1 ? (o = "由于您的账号异常，暂时无法使用此方式登录。如您是金鹏会员，请尝试使用密码登录，并及时修改手机号，如有其它疑问，请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>处理。", a.show({
            text: o,
            btns: {
              okBtn: {
                text: "金鹏账户登录",
                icon: !1,
                cbk: function() {
                  wx.redirectTo({
                    url: "/pages/login/accountLogin/login"
                  })
                }
              }
            }
          })) : "0031" == t ? a.show({
            text: e.message,
            btns: {
              okBtn: {
                text: "我知道了",
                icon: !1
              }
            }
          }) : "PW_E02" == t ? a.show({
            text: i.data.forceChangePwdTips,
            btns: {
              okBtn: {
                text: "忘记密码",
                icon: !1,
                cbk: function() {
                  i.pwdback()
                }
              }
            }
          }) : ["E000163"].indexOf(t) > -1 ? (0, u.default)({
            duration: 3e3,
            forbidClick: !0,
            message: o
          }) : a.show({
            text: o,
            btns: {
              okBtn: {
                text: "金鹏账户登录",
                icon: !1,
                cbk: function() {
                  wx.redirectTo({
                    url: "/pages/login/accountLogin/login"
                  })
                }
              }
            }
          })
        }
      else wx.showToast({
        title: "抱歉，获取微信授权异常，请重试",
        icon: "none",
        duration: 2e3
      })
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});
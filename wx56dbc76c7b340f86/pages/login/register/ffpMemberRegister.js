var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  a = c(require("../../../utils/bookUtils")),
  i = c(require("../../../utils/log.js")),
  o = c(require("../../../base/requests/umReqs")),
  n = c(require("../../../utils/loginUtils")),
  s = require("../../../base/requests/cmsReqs"),
  r = c(require("../../../utils/LocusReport")),
  d = c(require("vant-weapp/toast/toast")),
  u = c(require("../../../utils/riskBehavior"));

function c(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var l, h = getApp();
Page({
  behaviors: [u.default],
  data: {
    smsSendTime: 6e4,
    smsSendBtnEnable: !0,
    auth_code: "",
    firstName: "",
    lastName: "",
    idNo: "",
    maskIdNo: "",
    phoneNumber: "",
    wechatPhoneNumber: "",
    smsCode: "",
    clauseChecked: !1,
    subscribePromotionalInfo: !0,
    topTipRichText: "您提交的资料已通过微信实名认证，但未找到与您资料匹配的海航会员。补充验证手机信息，即可为您快捷注册海航金鹏会员。",
    downTipRichText: "",
    specialCheckd: !1,
    showTipPop: !1,
    clauseList: [{
      name: "金鹏俱乐部入会隐私条款",
      link: "https://m.hnair.com/cms/hy/memberRegisterConfirm/"
    }, {
      name: "会员手册",
      shortLink: "manual"
    }]
  },
  onLoad: function(e) {
    var t, i, o = this;
    (0, s.getMemberRegisterInfo)().then((function(e) {
      var t, a, i = null === (t = e.find((function(e) {
          return "realname_member_register" === e.name && "top" === e.type
        }))) || void 0 === t ? void 0 : t.richText,
        n = null === (a = e.find((function(e) {
          return "realname_member_register" === e.name && "down" === e.type
        }))) || void 0 === a ? void 0 : a.richText;
      n = n.replaceAll("<a", '<a style="color:#e1514c;text-decoration:underline;"'), o.setData({
        topTipRichText: i,
        downTipRichText: n
      })
    }));
    var n = e.idNo;
    n && (n = a.default.idNoMask(n)), this.setData({
      auth_code: e.auth_code,
      lastName: e.lastName,
      firstName: e.firstName,
      idNo: e.idNo,
      wechatPhoneNumber: e.wechatPhoneNumber,
      maskIdNo: n,
      sourcePlatform: (null == e || null === (t = e.query) || void 0 === t ? void 0 : t.sourcePlatform) || (null === (i = h.globalData.query) || void 0 === i ? void 0 : i.sourcePlatform) || "mp_mini",
      utm_source: e.utm_source ? decodeURIComponent(e.utm_source) : ""
    })
  },
  onChange: function(e) {
    var t, a;
    e.detail && "·" != (null === (t = this.data.firstName) || void 0 === t ? void 0 : t.charAt(0)) && this.data.firstName && (this.data.firstName = "·" + this.data.firstName), e.detail || "·" != (null === (a = this.data.firstName) || void 0 === a ? void 0 : a.charAt(0)) || (this.data.firstName = this.data.firstName.slice(1)), this.setData({
      firstName: this.data.firstName,
      specialCheckd: e.detail
    })
  },
  closeTipPop: function() {
    this.setData({
      showTipPop: !1
    })
  },
  showTip: function() {
    this.setData({
      showTipPop: !0
    })
  },
  tipLinkTap: function(e) {
    var t = e.detail.href;
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + t
    })
  },
  smsCodeSend: function() {
    var e = this.data.wechatPhoneNumber;
    if (e || (e = this.data.phoneNumber), e)
      if (a.default.mobileValidate(e)) {
        var t = {
            type: "register",
            mob: e
          },
          n = this;
        wx.showLoading({
          title: "正在发送...",
          mask: !0
        }), o.default.sendSmsCodes({
          data: t
        }).then((function(e) {
          wx.hideLoading(), wx.showToast({
            title: "验证码已发送",
            icon: "none"
          }), n.setData({
            smsSendBtnEnable: !1
          })
        })).catch((function(e) {
          console.error(e), i.default.error("smsCodeSend error: " + JSON.stringify(e)), wx.hideLoading(), null != e && e.errorMessage ? (0, d.default)({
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
  sendSmsCodeVerifiy: function(e, t) {
    return new Promise((function(a, i) {
      var n = {
        type: "register",
        mob: e,
        smscode: t
      };
      o.default.sendSmsCodeVerifiy({
        data: n
      }).then((function(e) {
        a(!0)
      })).catch((function(e) {
        console.log(e, "sendSmsCodeVerifiy-err"), wx.showToast({
          title: "验证码校验失败",
          icon: "none",
          mask: !0
        }), a(!1)
      }))
    }))
  },
  smsSendTimeFinish: function() {
    this.setData({
      smsSendBtnEnable: !0
    })
  },
  navToWebView: function(e) {
    var t = e.currentTarget.dataset.link || "",
      a = e.currentTarget.dataset.shortlink || "",
      i = e.currentTarget.dataset.title || "";
    t ? wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + t
    }) : a && wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=" + a + "&title" + i
    })
  },
  clauseCheckChange: function(e) {
    console.log(e), this.setData({
      clauseChecked: e.detail
    })
  },
  subscribePromotionalChange: function(e) {
    this.setData({
      subscribePromotionalInfo: e.detail
    })
  },
  smsCodeInput: function(e) {
    this.setData({
      smsCode: (e.detail.value || "").replace(/\s+/g, "")
    })
  },
  phoneNumberInput: function(e) {
    this.setData({
      phoneNumber: (e.detail.value || "").replace(/\s+/g, "")
    })
  },
  getWechatPhoneNumber: function(e) {
    if (e.detail.encryptedData || e.detail.code) {
      var t = {
        encryptedData: e.detail.encryptedData,
        iv: e.detail.iv
      };
      e.detail.code && (t.encryptedData = e.detail.code, t.iv = ""), wx.showLoading({
        title: "加载中...",
        mask: !0
      });
      var a = this;
      o.default.decodePhone({
        data: t
      }).then((function(e) {
        wx.hideLoading(), a.setData({
          phoneNumber: e.data.phoneNumber
        })
      })).catch((function(e) {
        wx.hideLoading(), wx.showToast({
          title: "获取微信手机号失败，请您手动输入",
          icon: "none"
        }), console.error(e)
      }))
    } else wx.showToast({
      title: "微信手机号授权失败",
      icon: "none"
    })
  },
  subscribePromotionalInformationAPM: function() {
    var e = getCurrentPages(),
      t = e && e.length ? e[e.length - 1] : {},
      a = "关闭订阅促销信息",
      i = "CLOSE_SUBSCRIBE_PROMOTIONAL_INFORMATION";
    this.data.subscribePromotionalInfo && (a = "开启订阅促销信息", i = "OPEN_SUBSCRIBE_PROMOTIONAL_INFORMATION"), r.default.addData([a, t.route, "订阅促销信息"], i)
  },
  memberRegistrationPageAPM: function() {
    var e = getCurrentPages(),
      t = e && e.length ? e[e.length - 1] : {};
    r.default.addData(["金鹏会员注册页阅读条款勾选框埋点", t.route, ["金鹏俱乐部入会隐私条款", "会员手册"].toString()], "MEMBER_REGISTRATION_PAGE", JSON.stringify(this.data.clauseList))
  },
  register: (l = t(e().mark((function t() {
    var a;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if ((a = this.data.wechatPhoneNumber) || (a = this.data.phoneNumber), a) {
            e.next = 6;
            break
          }
          return wx.showToast({
            title: "请输入手机号码",
            icon: "none"
          }), e.abrupt("return");
        case 6:
          if (this.data.smsCode) {
            e.next = 9;
            break
          }
          return wx.showToast({
            title: "请输入验证码",
            icon: "none"
          }), e.abrupt("return");
        case 9:
          if (this.data.clauseChecked) {
            e.next = 12;
            break
          }
          return wx.showToast({
            title: "请您确认已阅读并同意隐私条款",
            icon: "none"
          }), e.abrupt("return");
        case 12:
          return e.next = 14, this.sendSmsCodeVerifiy(a, this.data.smsCode);
        case 14:
          if (e.sent) {
            e.next = 17;
            break
          }
          return e.abrupt("return");
        case 17:
          this.registerReal(a);
        case 18:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function() {
    return l.apply(this, arguments)
  }),
  registerReal: function(e) {
    var t = {};
    t.firstName = this.data.firstName.replace("·", ""), t.lastName = this.data.lastName, t.idNo = this.data.idNo, t.mobile = e, t.mobileValiCode = this.data.smsCode, t.authCode = this.data.auth_code, t.channelSource = this.data.sourcePlatform, t.specialSymbolFlag = this.data.specialCheckd ? 1 : 0, t.verifyType = "cityService", this.data.utm_source && (t.promotionCode = this.data.utm_source), this.data.subscribePromotionalInfo ? t.allowProm = "Y" : t.allowProm = "N";
    var a = this;
    wx.showLoading({
      title: "正在注册...",
      mask: !0
    }), o.default.realNameRegisterFfp({
      data: t
    }).then((function(e) {
      wx.hideLoading();
      var t = e.data.user.cid,
        i = a.selectComponent("#error-dialog"),
        o = "注册金鹏会员成功，金鹏会员卡号为：" + t + ",随机密码已发送至您注册预留的手机号。为了您的帐户安全，请及时修改密码并妥善保管。";
      a.subscribePromotionalInformationAPM(), a.memberRegistrationPageAPM(), i.show({
        text: o,
        btns: {
          okBtn: {
            text: "立即登录",
            icon: !1,
            cbk: function() {
              n.default.saveLoginStatus(e.data), wx.switchTab({
                url: "/pages/index/index"
              })
            }
          }
        }
      })
    })).catch((function(e) {
      wx.hideLoading(), console.error(e), a.registerFail(e)
    }))
  },
  close: function() {
    wx.switchTab({
      url: "/pages/index/index"
    })
  },
  registerFail: function(e) {
    if (e && e.errorCode) {
      var t = this.selectComponent("#error-dialog"),
        a = e.errorMessage;
      a = "注册失败，原因：" + e.errorMessage, t.show({
        text: a,
        btns: {
          noBtn: {
            text: "关闭",
            icon: !1,
            cbk: function() {}
          },
          okBtn: {
            text: "重新注册",
            icon: !1,
            cbk: function() {
              wx.navigateTo({
                url: "/pages/common/pageH5/pageH5?shortLink=userReg"
              })
            }
          }
        }
      })
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  }
});
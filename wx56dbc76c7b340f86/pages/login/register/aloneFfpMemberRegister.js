var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  a = h(require("../../../utils/bookUtils")),
  i = h(require("../../../base/requests/umReqs")),
  n = h(require("../../../utils/loginUtils")),
  o = h(require("../../../utils/log.js")),
  r = h(require("../../../utils/realnameUtils")),
  s = h(require("../../../utils/constant")),
  c = h(require("../../../utils/cmsUtil")),
  u = require("../../../base/requests/cmsReqs"),
  d = h(require("../../../utils/LocusReport")),
  l = h(require("vant-weapp/toast/toast")),
  f = h(require("../../../utils/riskBehavior"));

function h(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var m, g = getApp();
Page({
  behaviors: [f.default],
  data: {
    smsSendTime: 6e4,
    smsSendBtnEnable: !0,
    authCode: "",
    authCodeInfo: "",
    firstName: "",
    lastName: "",
    idNo: "",
    phoneNumber: "",
    smsCode: "",
    clauseChecked: !1,
    subscribePromotionalInfo: !0,
    realnameType: "city",
    navType: "",
    isShowVipBtn: !1,
    topTipRichText: "为您快捷注册海航金鹏会员。",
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
    var t, a, i = this;
    (0, u.getMemberRegisterInfo)().then((function(e) {
      var t, a, n = null === (t = e.find((function(e) {
          return "new_member_register" === e.name && "top" === e.type
        }))) || void 0 === t ? void 0 : t.richText,
        o = null === (a = e.find((function(e) {
          return "new_member_register" === e.name && "down" === e.type
        }))) || void 0 === a ? void 0 : a.richText;
      o = o.replaceAll("<a", '<a style="color:#e1514c;text-decoration:underline;"'), i.setData({
        topTipRichText: n,
        downTipRichText: o
      })
    }));
    var o = e.from,
      r = void 0 === o ? "" : o,
      d = e.navType;
    if (((void 0 === d ? "" : d) || r) && this.setData({
        navType: e.navType,
        isShowVipBtn: "fsj" != r
      }), e.realnameType) this.setData({
      realnameType: e.realnameType ? e.realnameType : "city"
    });
    else {
      var l = this;
      c.default.getAppletCmsConfig(s.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.type, s.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.name.REALNAME_REGISTER_TYPE).then((function(t) {
        var a, n;
        l.setData({
          realnameType: t || "city"
        }), "face" == t && l.onReady(), i.setData({
          sourcePlatform: (null == e || null === (a = e.query) || void 0 === a ? void 0 : a.sourcePlatform) || (null === (n = g.globalData.query) || void 0 === n ? void 0 : n.sourcePlatform) || "mp_mini"
        })
      })).catch((function(e) {
        console.error(e)
      }))
    }
    this.setData({
      sourcePlatform: (null == e || null === (t = e.query) || void 0 === t ? void 0 : t.sourcePlatform) || (null === (a = g.globalData.query) || void 0 === a ? void 0 : a.sourcePlatform) || "mp_mini"
    }), "fsj" != r && (wx.showLoading({
      mask: !0
    }), n.default.checkLoginStatus().then((function(t) {
      wx.hideLoading(), n.default.isLogin() && wx.showToast({
        title: "您已经登录,正在跳转...",
        icon: "none",
        duration: 2e3,
        mask: !0,
        success: function() {
          setTimeout((function() {
            "back" == e.navType ? wx.navigateBack() : wx.switchTab({
              url: "/pages/index/index"
            })
          }), 2e3)
        }
      })
    })).catch((function(e) {
      wx.hideLoading()
    })))
  },
  onChange: function(e) {
    e.detail && "·" != this.data.firstName.charAt(0) && this.data.firstName && (this.data.firstName = "·" + this.data.firstName), e.detail || "·" != this.data.firstName.charAt(0) || (this.data.firstName = this.data.firstName.slice(1)), this.setData({
      firstName: this.data.firstName,
      specialCheckd: e.detail
    })
  },
  firstNameInput: function(e) {
    var t = e.detail.value;
    this.data.specialCheckd && "·" !== t.charAt(0) ? t = "·" + t : "·" == t && (t = ""), this.setData({
      firstName: (t || "").replace(/\s+/g, "")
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
  onReady: function() {
    var e = this;
    "face" == this.data.realnameType && (wx.showLoading({
      title: "加载中...",
      mask: !0
    }), this.checkIsSupportFacialRecognition().then((function(t) {
      r.default.faceFailVerify().then((function() {
        wx.hideLoading()
      })).catch((function() {
        wx.hideLoading();
        var t = e.selectComponent("#error-dialog");
        r.default.faceFailVerifyFail(t, s.default.SSO_SOURCE_CODES.HUWechatMini, "")
      }))
    })).catch((function(t) {
      wx.hideLoading();
      var a = "抱歉，您的设备暂不支持人脸采集";
      t && t.errMsg && (a = t.errMsg);
      var i = e.selectComponent("#error-dialog");
      r.default.isNotSupportFacialRecognition(i, s.default.SSO_SOURCE_CODES.HUWechatMini, "", a)
    })))
  },
  tipLinkTap: function(e) {
    var t = e.detail.href;
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + t
    })
  },
  checkIsSupportFacialRecognition: function() {
    return new Promise((function(e, t) {
      wx.checkIsSupportFacialRecognition({
        checkAliveType: 2,
        success: function(t) {
          e(t)
        },
        fail: function(e) {
          var a = "";
          a = e.errCode ? 10001 == e.errCode ? "设备不支持人脸采集：设备没有前置摄像头" : 10002 == e.errCode ? "设备不支持人脸采集：没有下载到必要模型" : 10003 == e.errCode ? "设备不支持人脸采集：后台控制不支持" : "抱歉，您的设备暂不支持人脸采集" : "抱歉，您的设备暂不支持人脸采集", t({
            errMsg: a
          })
        }
      })
    }))
  },
  smsCodeSend: function() {
    var e = this.data.phoneNumber;
    if (e)
      if (a.default.mobileValidate(e)) {
        var t = {
            type: "register",
            mob: e
          },
          n = this;
        wx.showLoading({
          title: "正在发送...",
          mask: !0
        }), i.default.sendSmsCodes({
          data: t
        }).then((function(e) {
          wx.hideLoading(), wx.showToast({
            title: "验证码已发送",
            icon: "none"
          }), n.setData({
            smsSendBtnEnable: !1
          })
        })).catch((function(e) {
          console.error(e), o.default.error("smsCodeSend error: " + JSON.stringify(e)), wx.hideLoading(), null != e && e.errorMessage ? (0, l.default)({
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
    return new Promise((function(a, n) {
      var o = {
        type: "register",
        mob: e,
        smscode: t
      };
      i.default.sendSmsCodeVerifiy({
        data: o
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
  getPhoneNumber: function(e) {
    this.setData({
      phoneNumber: e.detail.value
    })
  },
  subscribePromotionalInformationAPM: function() {
    var e = getCurrentPages(),
      t = e && e.length ? e[e.length - 1] : {},
      a = "关闭订阅促销信息",
      i = "CLOSE_SUBSCRIBE_PROMOTIONAL_INFORMATION";
    this.data.subscribePromotionalInfo && (a = "开启订阅促销信息", i = "OPEN_SUBSCRIBE_PROMOTIONAL_INFORMATION"), d.default.addData([a, t.route, "订阅促销信息"], i)
  },
  memberRegistrationPageAPM: function() {
    var e = getCurrentPages(),
      t = e && e.length ? e[e.length - 1] : {};
    d.default.addData(["金鹏会员注册页阅读条款勾选框埋点", t.route, ["金鹏俱乐部入会隐私条款", "会员手册"].toString()], "MEMBER_REGISTRATION_PAGE", JSON.stringify(this.data.clauseList))
  },
  register: (m = t(e().mark((function t() {
    var a, i, n, o;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (a = this.data.navType, i = void 0 === a ? "" : a, this.data.firstName && this.data.lastName) {
            e.next = 4;
            break
          }
          return wx.showToast({
            icon: "none",
            title: "请输入姓名"
          }), e.abrupt("return");
        case 4:
          if (this.data.idNo) {
            e.next = 7;
            break
          }
          return wx.showToast({
            icon: "none",
            title: "请输入正确的身份证号码"
          }), e.abrupt("return");
        case 7:
          if (n = this.data.phoneNumber) {
            e.next = 11;
            break
          }
          return wx.showToast({
            title: "请输入手机号码",
            icon: "none"
          }), e.abrupt("return");
        case 11:
          if (this.data.smsCode) {
            e.next = 14;
            break
          }
          return wx.showToast({
            title: "请输入验证码",
            icon: "none"
          }), e.abrupt("return");
        case 14:
          if (this.data.clauseChecked) {
            e.next = 17;
            break
          }
          return wx.showToast({
            title: "请您确认已阅读并同意隐私条款",
            icon: "none"
          }), e.abrupt("return");
        case 17:
          return e.next = 19, this.sendSmsCodeVerifiy(n, this.data.smsCode);
        case 19:
          if (e.sent) {
            e.next = 22;
            break
          }
          return e.abrupt("return");
        case 22:
          o = this, this.realnameLogin().then((function() {
            o.subscribePromotionalInformationAPM(), o.memberRegistrationPageAPM(), wx.showToast({
              title: "您已是金鹏用户，正在登录...",
              icon: "none",
              duration: 2e3,
              mask: !0,
              success: function() {
                setTimeout((function() {
                  "back" == i ? wx.navigateBack() : wx.switchTab({
                    url: "/pages/index/index"
                  })
                }), 2e3)
              }
            })
          })).catch((function(e) {
            console.error(e), o.realnameLoginFail(e)
          }));
        case 24:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function() {
    return m.apply(this, arguments)
  }),
  realnameLogin: function() {
    var e = this;
    return new Promise((function(t, a) {
      "face" == e.data.realnameType ? r.default.faceFailVerify().then((function() {
        e.getWechatFaceRealNameAuthCode().then((function(i) {
          return e.realnameLoginCheck(t, a)
        })).catch((function(t) {
          if ("90100" == t);
          else {
            var a = e.selectComponent("#error-dialog");
            r.default.fail(a, s.default.SSO_SOURCE_CODES.HUWechatMini, "", "", "微信实名认证失败，请确认信息是否正确")
          }
        }))
      })).catch((function() {
        var t = e.selectComponent("#error-dialog");
        r.default.faceFailVerifyFail(t, s.default.SSO_SOURCE_CODES.HUWechatMini, "")
      })) : e.getWechatCityRealNameAuthCode().then((function(i) {
        return e.realnameLoginCheck(t, a)
      })).catch((function(t) {
        var a = e.selectComponent("#error-dialog");
        r.default.fail(a, s.default.SSO_SOURCE_CODES.HUWechatMini, "", "", "微信实名信息验证授权失败")
      }))
    }))
  },
  getWechatCityRealNameAuthCode: function() {
    var e = this,
      t = getCurrentPages(),
      a = null != t && t.length ? t[t.length - 1] : {};
    return d.default.addData(["获取微信城市认证授权码", a.route, "注册"], "CITY_REAL_NAME_START"), new Promise((function(t, i) {
      if (e.data.authCode && e.data.authCodeInfo == e.getAuthCodeInfo()) return t(e.data.authCode);
      wx.navigateToMiniProgram({
        appId: s.default.CHECKREALNAMEAPPID,
        path: s.default.CHECKREALNAMEPATH,
        success: function(n) {
          wx.onAppShow((function(n) {
            var o = n.referrerInfo.extraData;
            wx.offAppShow(), o && o.code && o.code.auth_code ? (e.setData({
              authCode: encodeURIComponent(o.code.auth_code),
              authCodeInfo: e.getAuthCodeInfo()
            }), d.default.addData(["微信城市认证成功", a.route, "注册"], "CITY_REAL_NAME_SUCCESS", JSON.stringify(o)), t(e.data.authCode)) : (d.default.addData(["微信城市认证失败", a.route, "注册"], "CITY_REAL_NAME_FAIL", JSON.stringify(o)), i())
          }))
        },
        fail: function(e) {
          d.default.addData(["取消微信城市认证", a.route, "注册"], "CITY_REAL_NAME_CANCEL", JSON.stringify(e)), i()
        }
      })
    }))
  },
  getWechatFaceRealNameAuthCode: function() {
    var e = this,
      t = getCurrentPages(),
      a = null != t && t.length ? t[t.length - 1] : {};
    return d.default.addData(["获取人脸核身授权码", a.route, "注册"], "FACE_REAL_NAME_START"), new Promise((function(t, i) {
      wx.startFacialRecognitionVerify({
        name: e.data.lastName + e.data.firstName,
        idCardNumber: e.data.idNo,
        checkAliveType: 2,
        success: function(n) {
          n && n.verifyResult ? (d.default.addData(["人脸核身校验成功", a.route, "注册"], "FACE_REAL_NAME_SUCCESS", n.verifyResult), e.setData({
            authCode: n.verifyResult,
            authCodeInfo: e.getAuthCodeInfo()
          }), t(n.verifyResult)) : i()
        },
        fail: function(e) {
          e && "90100" == e.errCode ? (d.default.addData(["取消人脸核身", a.route, "注册"], "FACE_REAL_NAME_CANCEL", JSON.stringify(e)), i(e.errCode)) : (d.default.addData(["人脸核身失败", a.route, "注册"], "FACE_REAL_NAME_FAIL", JSON.stringify(e)), r.default.addFaceFailCount(), i())
        }
      })
    }))
  },
  realnameLoginCheck: function(e, t) {
    var a = {};
    a.idNo = this.data.idNo, a.firstName = this.data.firstName.replace("·", ""), a.lastName = this.data.lastName, a.authCode = this.data.authCode, a.channelSource = this.data.sourcePlatform, a.specialSymbolFlag = this.data.specialCheckd ? 1 : 0, "face" == this.data.realnameType ? a.verifyType = "faceVerify" : a.verifyType = "cityService", wx.showLoading({
      mask: !0
    }), i.default.wechatCheckRealnameLogin({
      data: a
    }).then((function(t) {
      wx.hideLoading(), e(t)
    })).catch((function(e) {
      wx.hideLoading(), t(e)
    }))
  },
  realNameRegisterFfp: function() {
    var e = {};
    e.firstName = this.data.firstName.replace("·", ""), e.lastName = this.data.lastName, e.idNo = this.data.idNo, e.mobile = this.data.phoneNumber, e.mobileValiCode = this.data.smsCode, e.authCode = this.data.authCode, e.channelSource = this.data.sourcePlatform, e.specialSymbolFlag = this.data.specialCheckd ? 1 : 0, "face" == this.data.realnameType ? e.verifyType = "faceVerify" : e.verifyType = "cityService", this.data.subscribePromotionalInfo ? e.allowProm = "Y" : e.allowProm = "N";
    var t = this,
      a = this.data.navType,
      o = void 0 === a ? "" : a;
    wx.showLoading({
      title: "正在注册...",
      mask: !0
    }), i.default.realNameRegisterFfp({
      data: e
    }).then((function(e) {
      wx.hideLoading();
      var a = "注册金鹏会员成功，金鹏会员卡号为：" + e.data.user.cid + ",随机密码已发送至您注册预留的手机号。为了您的帐户安全，请及时修改密码并妥善保管。";
      t.selectComponent("#error-dialog").show({
        isShowClose: !1,
        text: a,
        btns: {
          okBtn: {
            text: "我知道了",
            icon: !1,
            cbk: function() {
              n.default.saveLoginStatus(e.data), "back" == o ? wx.navigateBack() : wx.switchTab({
                url: "/pages/index/index"
              })
            }
          }
        }
      }), setTimeout((function() {
        n.default.saveLoginStatus(e.data), "back" == o ? wx.navigateBack() : wx.switchTab({
          url: "/pages/index/index"
        })
      }), 5e3)
    })).catch((function(e) {
      wx.hideLoading(), console.error(e), t.registerFail(e)
    }))
  },
  getAuthCodeInfo: function() {
    return this.data.lastName + "_" + this.data.firstName + "_" + this.data.idNo
  },
  close: function() {
    wx.redirectTo({
      url: "/pages/login/index"
    })
  },
  registerFail: function(e) {
    if (e && e.errorCode) {
      this.setData({
        smsCode: ""
      });
      var t = this.selectComponent("#error-dialog"),
        a = e.errorMessage;
      e.errorCode;
      a = "注册失败，原因：" + e.errorMessage, t.show({
        text: a,
        btns: {
          okBtn: {
            text: "我知道了",
            icon: !1,
            cbk: function() {}
          }
        }
      })
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  },
  realnameLoginFail: function(e) {
    var t = this;
    if (e && e.errorCode) {
      var a = e.errorCode,
        i = e.message;
      if ("100010130" != a) {
        var n = t.selectComponent("#error-dialog");
        if (["100010111", "QULG0064"].indexOf(a) > -1) i = "您的信息已注册过金鹏会员。该会员账号暂被锁定，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                t.pwdback()
              }
            }
          }
        });
        else if (["100010112", "QULG0062"].indexOf(a) > -1) i = "您的信息已注册过金鹏会员。但此账户存在安全风险。请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>咨询处理。", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        });
        else if (["100010113", "QULG0065"].indexOf(a) > -1) i = "您的信息已注册过金鹏会员。该会员账号暂被锁定，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                t.pwdback()
              }
            }
          }
        });
        else if (["100010114", "QULG0063"].indexOf(a) > -1) i = "您的信息已注册过金鹏会员。但此会员账号目前异常。请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>咨询处理。", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        });
        else if (["100010066", "QULG0057", "100010072", "100010080", "QULG0056", "200090001"].indexOf(a) > -1) i = "您的信息已注册过金鹏会员。但此会员账号目前异常。请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>咨询处理。", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        });
        else if ("0196" == a) i = "您未通过微信实名校验，请核实资料确保信息与微信信息一致后重新提交注册", n.show({
          text: i,
          btns: {
            okBtn: {
              text: "我知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        });
        else {
          if ("AE00016" != a && "AE00002" != a && "AE00015" != a) return void wx.showToast({
            title: "系统异常，请重试",
            icon: "none"
          });
          i += "，您未通过微信实名校验，请核实资料确保信息与微信信息一致后重新提交注册", n.show({
            text: i,
            btns: {
              okBtn: {
                text: "我知道了",
                icon: !1,
                cbk: function() {}
              }
            }
          })
        }
      } else this.realNameRegisterFfp()
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  },
  pwdback: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
    })
  },
  onShareAppMessage: function() {
    return {
      promise: c.default.pageShareSetting()
    }
  },
  onShareTimeline: function() {
    return c.default.getPageShareTimelineSetting()
  }
});
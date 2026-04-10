var t = r(require("../../../utils/util")),
  e = r(require("../../../utils/constant")),
  a = r(require("../../../base/requests/umReqs")),
  o = r(require("../../../utils/loginUtils")),
  i = r(require("../../../utils/log.js")),
  n = r(require("../../../utils/LocusReport")),
  s = r(require("../../../utils/riskBehavior"));

function r(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Page({
  behaviors: [s.default],
  data: {
    auth_code: "",
    firstName: "",
    lastName: "",
    idNo: "",
    globalData: "",
    specialCheckd: !1,
    showTipPop: !1,
    from: ""
  },
  riskCloseCallback: function() {
    console.log("用户关闭了弹框，设置页面")
  },
  onLoad: function(t) {
    var e, a, o = getApp(),
      i = t.utm_source ? decodeURIComponent(t.utm_source) : "";
    this.setData({
      globalData: o.globalData,
      sourcePlatform: (null == t || null === (e = t.query) || void 0 === e ? void 0 : e.sourcePlatform) || (null === (a = o.globalData.query) || void 0 === a ? void 0 : a.sourcePlatform) || "mp_mini",
      from: null == t ? void 0 : t.from,
      utm_source: i
    })
  },
  onChange: function(t) {
    t.detail && "·" != this.data.firstName.charAt(0) && this.data.firstName && (this.data.firstName = "·" + this.data.firstName), t.detail || "·" != this.data.firstName.charAt(0) || (this.data.firstName = this.data.firstName.slice(1)), this.setData({
      firstName: this.data.firstName,
      specialCheckd: t.detail
    })
  },
  getWechatRealNameAuthCode: function() {
    var t = this;
    return new Promise((function(a, o) {
      if (t.data.auth_code) return a(t.data.auth_code);
      var i = t,
        s = getCurrentPages(),
        r = null != s && s.length ? s[s.length - 1] : {};
      n.default.addData(["获取微信城市认证授权码", r.route, "实名认证"], "CITY_REAL_NAME_START"), wx.navigateToMiniProgram({
        appId: e.default.CHECKREALNAMEAPPID,
        path: e.default.CHECKREALNAMEPATH,
        success: function(t) {
          wx.onAppShow((function(t) {
            var e = t.referrerInfo.extraData;
            wx.offAppShow(), e && e.code && e.code.auth_code ? (i.setData({
              auth_code: encodeURIComponent(e.code.auth_code)
            }), n.default.addData(["微信城市认证成功", r.route, "实名认证"], "CITY_REAL_NAME_SUCCESS", JSON.stringify(e)), a(encodeURIComponent(e.code.auth_code))) : (n.default.addData(["微信城市认证失败", r.route, "实名认证"], "CITY_REAL_NAME_FAIL", JSON.stringify(e)), i.getAuthCodeFail(), o())
          }))
        },
        fail: function(t) {
          i.getAuthCodeFail(), o()
        }
      })
    }))
  },
  getAuthCodeFail: function() {
    wx.showModal({
      content: "微信实名信息验证授权失败",
      showCancel: !1,
      confirmText: "我知道了",
      success: function(t) {}
    })
  },
  checkRealname: function() {
    var e = this;
    if (this.data.firstName && this.data.lastName)
      if (this.data.idNo && t.default.validateIdNo(this.data.idNo)) {
        var n = this;
        this.getWechatRealNameAuthCode().then((function(t) {
          var s = {};
          s.idNo = e.data.idNo, s.firstName = e.data.firstName.replace("·", ""), s.lastName = e.data.lastName, s.authCode = t, s.channelSource = e.data.sourcePlatform, s.specialSymbolFlag = e.data.specialCheckd ? 1 : 0, wx.showLoading({
            title: "正在认证...",
            mask: !0
          }), a.default.wechatCheckRealnameLogin({
            data: s
          }).then((function(t) {
            wx.hideLoading(), "hawking" != n.data.from ? n.data.globalData.isH5Login ? o.default.pageH5Return(n.data.globalData) : o.default.pageReturn() : wx.switchTab({
              url: "/pages/user/index/index"
            })
          })).catch((function(t) {
            wx.hideLoading(), i.default.error("wechatCheckRealnameLogin error: " + JSON.stringify(t)), n.loginFail(t)
          }))
        })).catch((function(t) {}))
      } else wx.showToast({
        icon: "none",
        title: "请输入正确的身份证号码"
      });
    else wx.showToast({
      icon: "none",
      title: "请输入姓名"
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
  firstNameInput: function(t) {
    var e = t.detail.value;
    this.data.specialCheckd && "·" !== e.charAt(0) ? e = "·" + e : "·" == e && (e = ""), this.setData({
      firstName: (e || "").replace(/\s+/g, "")
    })
  },
  lastNameInput: function(t) {
    this.setData({
      lastName: (t.detail.value || "").replace(/\s+/g, "")
    })
  },
  idNoInput: function(t) {
    var e = (t.detail.value || "").replace(/\s+/g, "");
    this.setData({
      idNo: e
    })
  },
  pwdback: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
    })
  },
  loginFail: function(t) {
    if (t && t.errorCode) {
      var e = t.errorCode,
        a = t.errorMessage;
      if ("100010130" != e) {
        var o = this.selectComponent("#error-dialog"),
          i = this;
        if (["100010111", "QULG0064"].indexOf(e) > -1) a = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", o.show({
          text: a,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                i.pwdback()
              }
            }
          }
        });
        else if (["100010112", "QULG0062"].indexOf(e) > -1) a = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>", o.show({
          text: a,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        });
        else if (["100010113", "QULG0065"].indexOf(e) > -1) a = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", o.show({
          text: a,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                i.pwdback()
              }
            }
          }
        });
        else if (["100010114", "QULG0063"].indexOf(e) > -1) a = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>。", o.show({
          text: a,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        });
        else if (["100010066", "QULG0057", "100010072", "100010080", "QULG0056", "200090001"].indexOf(e) > -1) a = "由于您的账号异常，暂时无法使用此方式登录。如您是金鹏会员，请尝试使用密码登录。如有其它疑问，请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>处理。", o.show({
          text: a,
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
        });
        else if ("0196" == e) a = "您未通过实名校验，您可尝试重新实名登录或采用其他登录方式", o.show({
          text: a,
          btns: {
            noBtn: {
              text: "重新实名登录",
              icon: !1,
              cbk: function() {}
            },
            okBtn: {
              text: "金鹏帐户登录",
              icon: !1,
              cbk: function() {
                wx.redirectTo({
                  url: "/pages/login/accountLogin/login"
                })
              }
            }
          }
        });
        else {
          if ("AE00016" != e && "AE00002" != e && "AE00015" != e) return void o.show({
            text: a,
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
          });
          a += "，您未通过实名校验，您可尝试重新实名登录或采用其他登录方式", o.show({
            text: a,
            btns: {
              noBtn: {
                text: "重新实名登录",
                icon: !1,
                cbk: function() {}
              },
              okBtn: {
                text: "金鹏帐户登录",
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
      } else this.register()
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  },
  register: function() {
    var t = "/pages/login/register/ffpMemberRegister?auth_code=" + this.data.auth_code + "&lastName=" + this.data.lastName + "&firstName=" + this.data.firstName + "&idNo=" + this.data.idNo;
    this.data.utm_source && (t = t + "&utm_source=" + encodeURIComponent(this.data.utm_source)), wx.redirectTo({
      url: t
    })
  }
});
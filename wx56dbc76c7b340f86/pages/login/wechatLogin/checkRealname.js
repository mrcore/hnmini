var t = n(require("../../../utils/util")),
  e = n(require("../../../utils/constant")),
  a = n(require("../../../base/requests/umReqs")),
  o = n(require("../../../utils/loginUtils")),
  i = n(require("../../../utils/LocusReport"));

function n(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var r = getApp();
Page({
  data: {
    auth_code: "",
    firstName: "",
    lastName: "",
    idNo: "",
    verifyType: "",
    phoneNumber: "",
    globalData: "",
    specialCheckd: !1,
    showTipPop: !1
  },
  onLoad: function(t) {
    var e, a, o = this;
    this.setData({
      encryptedData: decodeURIComponent(t.encryptedData),
      iv: decodeURIComponent(t.iv),
      phoneNumber: t.mobile,
      verifyType: t.verifyType,
      sourcePlatform: (null == t || null === (e = t.query) || void 0 === e ? void 0 : e.sourcePlatform) || (null === (a = r.globalData.query) || void 0 === a ? void 0 : a.sourcePlatform) || "mp_mini",
      globalData: r.globalData
    }, (function() {
      o.getWechatPhoneNumber().then((function(t) {
        console.log(t)
      })).catch((function(t) {
        console.log(t)
      }))
    }))
  },
  getWechatPhoneNumber: function() {
    var t = this;
    return new Promise((function(e, o) {
      if (t.data.phoneNumber) return e(t.data.phoneNumber);
      var i = {
        encryptedData: t.data.encryptedData,
        iv: t.data.iv
      };
      a.default.decodePhone({
        data: i
      }).then((function(a) {
        t.setData({
          phoneNumber: a.data.phoneNumber
        }), e(t.data.phoneNumber)
      })).catch((function(t) {
        console.error(t), o(t)
      }))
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
  getWechatRealNameAuthCode: function() {
    var t = this;
    return new Promise((function(a, o) {
      if (t.data.auth_code) return a(t.data.auth_code);
      var n = t,
        r = getCurrentPages(),
        s = null != r && r.length ? r[r.length - 1] : {};
      i.default.addData(["获取微信城市认证授权码", s.route, "实名认证"], "CITY_REAL_NAME_START"), wx.navigateToMiniProgram({
        appId: e.default.CHECKREALNAMEAPPID,
        path: e.default.CHECKREALNAMEPATH,
        success: function(t) {
          wx.onAppShow((function(t) {
            var e = t.referrerInfo.extraData;
            wx.offAppShow(), e && e.code && e.code.auth_code ? (n.setData({
              auth_code: encodeURIComponent(e.code.auth_code)
            }), i.default.addData(["微信城市认证成功", s.route, "实名认证"], "CITY_REAL_NAME_SUCCESS", JSON.stringify(e)), a(n.data.auth_code)) : (i.default.addData(["微信城市认证失败", s.route, "实名认证"], "CITY_REAL_NAME_FAIL", JSON.stringify(e)), o())
          }))
        },
        fail: function(t) {
          o()
        }
      })
    }))
  },
  checkRealname: function() {
    if (this.data.firstName && this.data.lastName)
      if (this.data.idNo && "" !== this.data.idNo.trim() && t.default.validateIdNo(this.data.idNo)) {
        var e = this;
        this.getWechatRealNameAuthCode().then((function(t) {
          var i = {};
          i.type = e.data.verifyType, i.idNo = e.data.idNo, i.lastName = e.data.lastName, i.firstName = e.data.firstName.replace("·", ""), i.authCode = e.data.auth_code, i.mobile = e.data.phoneNumber, i.channelSource = e.data.sourcePlatform, i.specialSymbolFlag = e.data.specialCheckd ? 1 : 0, wx.showLoading({
            title: "正在认证...",
            mask: !0
          }), e.getWechatPhoneNumber().then((function(t) {
            return i.mobile = t, a.default.wechatCheckRealnameVerifyLogin({
              data: i
            })
          })).then((function(t) {
            wx.hideLoading(), e.data.globalData.isH5Login ? o.default.pageH5Return(e.data.globalData) : o.default.pageReturn()
          })).catch((function(t) {
            wx.hideLoading(), e.loginFail(t)
          }))
        })).catch((function(t) {
          e.getAuthCodeFail()
        }))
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
  onChange: function(t) {
    t.detail && "·" != this.data.firstName.charAt(0) && this.data.firstName && (this.data.firstName = "·" + this.data.firstName), t.detail || "·" != this.data.firstName.charAt(0) || (this.data.firstName = this.data.firstName.slice(1)), this.setData({
      firstName: this.data.firstName,
      specialCheckd: t.detail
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
    this.setData({
      idNo: (t.detail.value || "").replace(/\s+/g, "")
    })
  },
  loginFail: function(t) {
    if (t && t.errorCode) {
      var e = t.errorCode,
        a = t.errorMessage;
      if (this.data.phoneNumber && "100010130" == e) wx.redirectTo({
        url: "/pages/login/register/ffpMemberRegister?auth_code=" + this.data.auth_code + "&lastName=" + this.data.lastName + "&firstName=" + this.data.firstName + "&idNo=" + this.data.idNo + "&wechatPhoneNumber=" + this.data.phoneNumber
      });
      else {
        var o = this.selectComponent("#error-dialog");
        "100010080" == e || "100010083" == e || "100010106" == e || "200011001" == e ? (a = "未找到与您实名认证信息相匹配的金鹏帐户或帐户异常。请您更换其他方式登录或注册金鹏会员。如有其它疑问，请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>处理。", o.show({
          text: a,
          btns: {
            noBtn: {
              text: "取消",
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
        })) : "0196" == e ? (a = "您未通过实名校验，您可尝试重新实名认证或采用其他登录方式", o.show({
          text: a,
          btns: {
            noBtn: {
              text: "重新实名认证",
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
        })) : "AE00016" == e || "AE00002" == e || "AE00015" == e ? (a += "，您未通过实名校验，您可尝试重新实名认证或采用其他登录方式", o.show({
          text: a,
          btns: {
            noBtn: {
              text: "重新实名认证",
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
        })) : o.show({
          text: a,
          btns: {
            noBtn: {
              text: "关闭",
              icon: !1,
              cbk: function() {}
            }
          }
        })
      }
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  }
});
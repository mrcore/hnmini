var t = s(require("../../../utils/util")),
  a = s(require("../../../utils/constant")),
  e = s(require("../../../base/requests/umReqs")),
  i = s(require("../../../utils/loginUtils")),
  o = s(require("../../../utils/LocusReport"));

function s(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var n = getApp();
Page({
  data: {
    auth_code: "",
    firstName: "",
    lastName: "",
    idNo: "",
    crnFor: "",
    specialCheckd: !1,
    showTipPop: !1,
    ssoCode: "",
    activityParam: "",
    nameInputDisabled: !1,
    idNoInputDisabled: !1
  },
  onLoad: function(t) {
    var a, e, o, s = (null === (a = i.default.getUserInfo()) || void 0 === a ? void 0 : a.user) || null,
      d = s.lastNameCn,
      r = void 0 === d ? "" : d,
      c = s.firstNameCn,
      l = void 0 === c ? "" : c,
      u = s.idCard,
      h = void 0 === u ? "" : u,
      f = s.idType,
      m = void 0 === f ? "" : f,
      N = this.data.idNoInputDisabled,
      p = this.data.nameInputDisabled;
    "NI" == m && h ? N = !0 : p = !(!r || !l), this.setData({
      crnFor: t.crnFor,
      ssoCode: t.ssoCode || "",
      activityParam: t.activityParam ? decodeURIComponent(t.activityParam) : "",
      sourcePlatform: (null == t || null === (e = t.query) || void 0 === e ? void 0 : e.sourcePlatform) || (null === (o = n.globalData.query) || void 0 === o ? void 0 : o.sourcePlatform) || "mp_mini",
      nameInputDisabled: p,
      idNoInputDisabled: N,
      firstName: l,
      lastName: r,
      idNo: h
    })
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
    return new Promise((function(e, i) {
      if (t.data.auth_code) return e(t.data.auth_code);
      var s = t,
        n = getCurrentPages(),
        d = null != n && n.length ? n[n.length - 1] : {};
      o.default.addData(["获取微信城市认证授权码", d.route, "实名认证"], "CITY_REAL_NAME_START"), wx.navigateToMiniProgram({
        appId: a.default.CHECKREALNAMEAPPID,
        path: a.default.CHECKREALNAMEPATH,
        success: function(t) {
          wx.onAppShow((function(t) {
            var a = t.referrerInfo.extraData;
            wx.offAppShow(), a && a.code && a.code.auth_code ? (s.setData({
              auth_code: encodeURIComponent(a.code.auth_code)
            }), o.default.addData(["微信城市认证成功", d.route, "实名认证"], "CITY_REAL_NAME_SUCCESS", JSON.stringify(a)), e(s.data.auth_code)) : (s.getAuthCodeFail(), o.default.addData(["微信城市认证失败", d.route, "实名认证"], "CITY_REAL_NAME_FAIL", JSON.stringify(a)), i())
          }))
        },
        fail: function(t) {
          s.getAuthCodeFail(), i()
        }
      })
    }))
  },
  checkRealname: function() {
    if (this.data.firstName && this.data.lastName)
      if (this.data.idNo && "" !== this.data.idNo.trim() && t.default.validateIdNo(this.data.idNo)) {
        var o = this;
        this.getWechatRealNameAuthCode().then((function(t) {
          var s = {};
          s.login = i.default.isLogin();
          var n = {
            verifyType: "cityService"
          };
          n.idNo = o.data.idNo, n.lastName = o.data.lastName, n.firstName = o.data.firstName.replace("·", ""), n.authCode = o.data.auth_code, n.ssoCode = o.data.ssoCode, n.activityParam = o.data.activityParam, n.channelSource = o.data.sourcePlatform, n.specialSymbolFlag = o.data.specialCheckd ? 1 : 0, s.data = n, wx.showLoading({
            title: "正在认证...",
            mask: !0
          }), e.default.checkRealname(s).then((function(t) {
            wx.hideLoading();
            var s = getCurrentPages();
            s[s.length - 2].setData({
              isBackFromCheckRealName: !0,
              isRefreshing: !0
            });
            var n = {
              isCheckedRealName: !0,
              idNo: o.data.idNo
            };
            wx.setStorageSync(a.default.CHECK_REALNAME_KEY, n), e.default.queryUserInfo(), wx.setStorageSync(a.default.USER_FFPINFO_REFRESH_KEY, !0), i.default.pageReturn()
          })).catch((function(t) {
            console.log(t, "checkRealname-error"), wx.hideLoading(), o.checkRealnameFail(t)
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
  onChange: function(t) {
    t.detail && "·" != this.data.firstName.charAt(0) && this.data.firstName && (this.data.firstName = "·" + this.data.firstName), t.detail || "·" != this.data.firstName.charAt(0) || (this.data.firstName = this.data.firstName.slice(1)), this.setData({
      firstName: this.data.firstName,
      specialCheckd: t.detail
    })
  },
  firstNameInput: function(t) {
    var a = t.detail.value;
    this.data.specialCheckd && "·" !== a.charAt(0) ? a = "·" + a : "·" == a && (a = ""), this.setData({
      firstName: (a || "").replace(/\s+/g, "")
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
  checkRealnameFail: function(t) {
    if (t && t.errorCode) {
      var a = this.selectComponent("#error-dialog");
      if (this.data.crnFor && "0401" == this.data.crnFor) a.show({
        text: "抱歉，您未通过实名校验，您可尝试重新输入正确的实名信息以获取行程，或使用金鹏账号登录后获取行程信息。",
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {}
          }
        }
      });
      else {
        var e = t.errorCode,
          i = t.errorMessage;
        "100010106" == e || "200011001" == e ? (i = "实名认证失败，您的实名信息与当前帐户的会员资料不一致或会员资料中缺失身份证信息。", a.show({
          text: i,
          btns: {
            okBtn: {
              text: "我知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        })) : "0196" == e ? (i = "实名认证未通过，请检查您输入的实名认证信息是否正确。", a.show({
          text: i,
          btns: {
            okBtn: {
              text: "我知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        })) : (i = "实名认证失败，原因：" + i, a.show({
          text: i,
          btns: {
            okBtn: {
              text: "我知道了",
              icon: !1,
              cbk: function() {}
            }
          }
        }))
      }
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 3e3
    })
  }
});
var e = i(require("../../utils/loginUtils")),
  t = i(require("../../utils/config")),
  a = i(require("../../base/requests/umReqs")),
  o = i(require("../../utils/cmsUtil")),
  n = i(require("../../utils/LocusReport"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Page({
  data: {
    opice: "rgba(255,255,255,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    clauseChecked: !1,
    isH5Login: !1,
    mobileEncryptedRes: null,
    globalData: "",
    sourcePlatform: "",
    clauses: {
      name: "《隐私条款》",
      url: "https://m.hnair.com/cms/config/standard/gdpr/privateInfo/"
    }
  },
  onLoad: function(a) {
    var o, n, i = getApp(),
      l = this;
    console.log("options", a);
    var r = !!a.isH5Login && decodeURIComponent(a.isH5Login),
      s = a.returnUrl ? decodeURIComponent(a.returnUrl) : "",
      c = a.channel ? decodeURIComponent(a.channel) : "",
      u = a.loginMode ? a.loginMode : "4",
      d = a.utm_source ? decodeURIComponent(a.utm_source) : "";
    if (s) {
      if (0 !== s.indexOf("http")) {
        "/" === s.slice(0, 1) && (s = s.slice(1));
        var g = t.default.profile.site.split("/");
        s = g[0] + "/" + g[1] + "/" + g[2] + "/" + s
      }
      s = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(s)
    }
    var h = 750 / i.globalData.systemInfo.windowWidth,
      p = i.globalData.tabbarH * h;
    this.setData({
      tabTop: i.globalData.tabTop,
      tabbarH: i.globalData.tabbarH,
      tabbarHRpx: p,
      loginMode: u,
      isH5Login: r,
      globalData: i.globalData,
      sourcePlatform: (null == a || null === (o = a.query) || void 0 === o ? void 0 : o.sourcePlatform) || (null === (n = i.globalData.query) || void 0 === n ? void 0 : n.sourcePlatform) || "mp_mini",
      utm_source: d
    }), r && (i.globalData.isH5Login = r, i.globalData.h5ReturnUrl = s), "special" != c && "irregular" != c || "2" != u ? (e.default.checkLoginStatus().then((function(t) {
      t.isLogin && wx.showToast({
        title: "您已经登录,正在跳转...",
        icon: "none",
        duration: 1500,
        mask: !0,
        complete: function() {
          setTimeout((function() {
            if (1 == getCurrentPages().length) return wx.switchTab({
              url: "/pages/index/index"
            });
            l.data.isH5Login ? e.default.pageH5Return(l.data.globalData) : wx.navigateBack()
          }), 1500)
        }
      })
    })).catch((function(e) {
      console.error(e)
    })), wx.showToast({
      icon: "loading",
      title: "加载中...",
      mask: !0,
      duration: 5e3
    }), i.globalData.appHide ? (i.globalData.appHide = !1, e.default.refreshWechatSessionKey().then((function(e) {
      wx.hideToast()
    })).catch((function(e) {
      console.error(e), wx.hideToast()
    }))) : e.default.getWechatSessionKey().then((function(e) {
      wx.hideToast()
    })).catch((function(e) {
      console.error(e), wx.hideToast()
    }))) : i.globalData.channel = c
  },
  onShareAppMessage: function() {
    return {
      promise: o.default.pageShareSetting()
    }
  },
  onShareTimeline: function() {
    return o.default.getPageShareTimelineSetting()
  },
  clauseCheckChange: function(e) {
    console.log(e);
    var t = e.detail ? "已勾选" : "取消勾选",
      a = e.detail ? "CHECKED_CLAUSE" : "CANCEL_CHECKED_CLAUSE",
      o = getCurrentPages(),
      i = o && o.length ? o[o.length - 1] : {};
    n.default.addData([t, i.route, "勾选阅读并同意隐私条款"], a, JSON.stringify(this.data.clauses)), this.setData({
      clauseChecked: e.detail
    })
  },
  navToWebView: function(e) {
    var t = e.currentTarget.dataset.url;
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?link=" + t
    })
  },
  wechatLogin: function(t) {
    if (console.log(t), this.clauseValidate())
      if (t.detail.encryptedData || t.detail.code) {
        var o = this;
        wx.showLoading({
          title: "正在登录...",
          mask: !0
        });
        var n = {};
        n.encryptedData = t.detail.encryptedData, n.iv = t.detail.iv, t.detail.code && (n.encryptedData = t.detail.code, n.iv = ""), o.setData({
          mobileEncryptedRes: n
        }), n.channelSource = this.data.sourcePlatform, a.default.wechatMobileLogin({
          data: n
        }).then((function(t) {
          wx.hideLoading(), o.data.isH5Login ? e.default.pageH5Return(o.data.globalData) : e.default.pageReturn()
        })).catch((function(e) {
          console.error(e), wx.hideLoading(), o.wetcahtLoginFail(e)
        }))
      } else wx.showToast({
        title: "手机号授权失败",
        icon: "none"
      })
  },
  phoneLogin: function() {
    this.clauseValidate() && wx.navigateTo({
      url: "/pages/login/phoneNLogin/login"
    })
  },
  accountLogin: function() {
    this.clauseValidate() && wx.navigateTo({
      url: "/pages/login/accountLogin/login"
    })
  },
  realnameLogin: function() {
    if (this.clauseValidate()) {
      var e = "/pages/login/checkRealname/login";
      this.data.utm_source && (e = e + "?utm_source=" + encodeURIComponent(this.data.utm_source)), wx.navigateTo({
        url: e
      })
    }
  },
  clauseValidate: function() {
    return !!this.data.clauseChecked || (wx.showToast({
      title: "请您确认已阅读并同意隐私条款",
      icon: "none"
    }), !1)
  },
  pwdback: function() {
    wx.navigateTo({
      url: "/pages/common/pageH5/pageH5?shortLink=pwdback"
    })
  },
  wetcahtLoginFail: function(e) {
    if (e && e.errorCode) {
      var t = e.errorCode,
        a = e.errorMessage;
      if ("0406" != t && "0132" != t) {
        if (["20014", "QULG0058", "QULG0050", "20010", "QULG0051", "20025", "QULG0054", "QULG0053"].indexOf(t) > -1) {
          var o = this.data.mobileEncryptedRes.encryptedData ? encodeURIComponent(this.data.mobileEncryptedRes.encryptedData) : "",
            n = this.data.mobileEncryptedRes.iv ? encodeURIComponent(this.data.mobileEncryptedRes.iv) : "",
            i = e.mobile,
            l = "11";
          return ["20014", "QULG0058", "QULG0050"].indexOf(t) > -1 ? l = "11" : ["20010", "QULG0051"].indexOf(t) > -1 ? l = "12" : ["20025", "QULG0054", "QULG0053"].indexOf(t) > -1 && (l = "13"), void(i ? wx.navigateTo({
            url: "/pages/login/wechatLogin/safe?verifyType=" + l + "&mobile=" + i
          }) : wx.navigateTo({
            url: "/pages/login/wechatLogin/safe?verifyType=" + l + "&encryptedData=" + o + "&iv=" + n
          }))
        }
        var r = this.selectComponent("#error-dialog"),
          s = this;
        ["100010111", "QULG0064"].indexOf(t) > -1 ? (a = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", r.show({
          text: a,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                s.pwdback()
              }
            }
          }
        })) : ["100010112", "QULG0062"].indexOf(t) > -1 ? (a = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>", r.show({
          text: a,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        })) : ["100010113", "QULG0065"].indexOf(t) > -1 ? (a = "非常抱歉，该账号暂被锁定，零点之后可重新登录。如需立即登录，请点击“忘记密码”根据提示更新密码，或者联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>解锁及修改密码。", r.show({
          text: a,
          btns: {
            okBtn: {
              text: "忘记密码",
              icon: !1,
              cbk: function() {
                s.pwdback()
              }
            }
          }
        })) : ["100010114", "QULG0063"].indexOf(t) > -1 ? (a = "您的账户存在安全风险，不能正常登录。如有疑问，请咨询<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>。", r.show({
          text: a,
          btns: {
            okBtn: {
              text: "知道了",
              cbk: function() {}
            }
          }
        })) : ["100010066", "QULG0057", "100010072", "100010080", "QULG0056", "200090001"].indexOf(t) > -1 ? (a = "由于您的账号异常，暂时无法使用此方式登录。如您是金鹏会员，请尝试使用密码登录，并及时修改手机号，如有其它疑问，请联系<a style='color:#E33B35' href='/pages/user/service/index'>在线客服</a>处理。", r.show({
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
        })) : r.show({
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
        })
      } else wx.showToast({
        title: "抱歉，获取微信授权异常，请重试",
        icon: "none",
        duration: 2e3
      })
    } else wx.showToast({
      title: "抱歉，系统繁忙，请您稍后重试",
      icon: "none",
      duration: 2e3
    })
  }
});
var t, e, n = (t = require("../../utils/LocusReport")) && t.__esModule ? t : {
  default: t
};
var o = new Set,
  i = new Set,
  a = function(t) {
    i.forEach((function(e) {
      t !== e && e()
    }))
  };
Component({
  properties: {
    isListenerMode: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    privacyContractName: "",
    innerShow: !1
  },
  lifetimes: {
    created: function() {},
    ready: function() {
      this.properties.isListenerMode && wx.onNeedPrivacyAuthorization && wx.onNeedPrivacyAuthorization((function(t) {
        "function" == typeof e && e(t)
      }))
    },
    attached: function() {
      var t = this,
        n = function() {
          t.disPopUp()
        };
      e = function(e) {
        o.add(e), t.popUp(), a(n)
      }, this.closePopUp = n, i.add(this.closePopUp)
    },
    detached: function() {
      i.delete(this.closePopUp)
    }
  },
  pageLifetimes: {
    show: function() {
      var t = this,
        n = this;
      wx.getPrivacySetting && wx.getPrivacySetting({
        success: function(t) {
          t.needAuthorization && (n.setData({
            privacyContractName: t.privacyContractName
          }), n.properties.isListenerMode || n.setData({
            innerShow: !0
          }))
        }
      }), this.closePopUp && (e = function(e) {
        o.add(e), t.popUp(), a(t.closePopUp)
      })
    }
  },
  methods: {
    handleAgree: function(t) {
      var e = getCurrentPages(),
        i = e && e.length ? e[e.length - 1] : {},
        a = " 请您在使用海南航空小程序相关服务前，仔细阅读".concat(this.data.privacyContractName, "，充分知悉海南航空对您个人信息的收集、使用和分享规则。点击“同意”按钮即代表您同意这些规则条款，开始使用海南航空微信小程序服务。");
      n.default.addData(["登录隐私条款提醒弹窗埋点", i.route, this.data.privacyContractName], "PRIVACY_CLAUSE_DIALOG", a), this.disPopUp(), o.forEach((function(t) {
        t({
          event: "agree",
          buttonId: "agree-btn"
        })
      })), o.clear()
    },
    handleDisagree: function(t) {
      this.disPopUp(), o.forEach((function(t) {
        t({
          event: "disagree"
        })
      })), o.clear(), wx.exitMiniProgram()
    },
    popUp: function() {
      !1 === this.data.innerShow && this.setData({
        innerShow: !0
      })
    },
    disPopUp: function() {
      !0 === this.data.innerShow && this.setData({
        innerShow: !1
      })
    },
    openPrivacyContract: function() {
      wx.openPrivacyContract({
        success: function(t) {
          console.log("openPrivacyContract success")
        },
        fail: function(t) {
          console.error("openPrivacyContract fail", t)
        }
      })
    }
  }
});
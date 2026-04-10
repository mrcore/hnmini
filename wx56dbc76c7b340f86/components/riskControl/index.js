var t, e = (t = require("../../utils/LocusReport")) && t.__esModule ? t : {
  default: t
};
Component({
  properties: {},
  data: {},
  pageLifetimes: {},
  methods: {
    show: function() {
      var t = this.selectComponent("#td-captcha");
      if (t) {
        if (!t.captcha || "function" != typeof t.captcha.triggerCaptcha) return console.error("td.captcha 未初始化或 triggerCaptcha 不存在"), void console.log("td.captcha:", t.captcha);
        var a = getCurrentPages(),
          o = a && a.length ? a[a.length - 1] : {};
        e.default.addData(["同盾风控", o.route, "触发同盾风控API验证码弹出"], "TDFK_CAPTCHA_OPEN"), t.captcha.triggerCaptcha({
          partnerCode: "hainanair",
          appName: "hnair_xcx",
          blackBox: wx.getStorageSync("tdfkblackBox") || "",
          onSuccess: this.onSuccess.bind(this),
          onFail: this.onError.bind(this),
          onClose: this.onClose.bind(this)
        })
      } else console.error("未找到 #td-captcha 节点，请检查 WXML")
    },
    onSuccess: function(t) {
      var a = getCurrentPages(),
        o = a && a.length ? a[a.length - 1] : {};
      e.default.addData(["同盾风控", o.route, "同盾风控验证码验证成功"], "TDFK_CAPTCHA_VERIFY_SUCCESS"), console.log("triggerCaptcha-onSuccess", t), this.triggerEvent("riskSuccess", {
        validateToken: t
      })
    },
    onError: function(t, a) {
      var o = getCurrentPages(),
        r = o && o.length ? o[o.length - 1] : {};
      e.default.addData(["同盾风控", r.route, "同盾风控验证码验证失败"], "TDFK_CAPTCHA_VERIFY_FAIL"), console.log("triggerCaptcha-onFail", t, a), "opFail" == t && console.log("validate seqId:", a), this.triggerEvent("riskError", {
        msg: t,
        seqId: a
      })
    },
    onClose: function() {
      console.log("triggerCaptcha-onClose"), this.triggerEvent("riskClose")
    }
  }
});
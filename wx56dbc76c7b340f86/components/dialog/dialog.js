require("../../@babel/runtime/helpers/Arrayincludes"), Component({
  behaviors: [],
  properties: {
    isShow: {
      type: Boolean,
      value: !1
    },
    text: {
      type: String,
      value: ""
    },
    isShowHead: {
      type: Boolean,
      value: !1
    },
    isShowClose: {
      type: Boolean,
      value: !0
    },
    title: {
      type: String,
      value: "温馨提示"
    },
    dialogCls: {
      type: String,
      value: ""
    },
    btns: {
      type: Object,
      value: {
        okBtn: {
          text: "确认",
          icon: !1,
          autoClose: !0,
          cbk: function() {},
          countdown: 0
        },
        noBtn: {
          text: "取消",
          icon: !1,
          cbk: function() {}
        }
      }
    },
    showRemindCheck: {
      type: Boolean,
      value: !1
    },
    isRemindChecked: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    slotMaxHeightRpx: 200,
    countdown: 0,
    countdownInterval: null
  },
  lifetimes: {
    attached: function() {},
    moved: function() {},
    detached: function() {}
  },
  attached: function() {},
  ready: function() {
    var t = getApp().globalData.windowHeightRpx - 650;
    t < 200 && (t = 200), this.setData({
      slotMaxHeightRpx: t
    })
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    _hide: function() {
      this.setData({
        isShow: !1
      }), this.triggerEvent("confirmno")
    },
    onClose: function() {
      this._hide(), this.setData({
        isShow: !1
      })
    },
    onNo: function() {
      this._hide(), this.data.btns.noBtn.cbk && this.data.btns.noBtn.cbk(this.data.isRemindChecked)
    },
    onOk: function() {
      if (!(this.data.countdown > 0)) {
        var t = !0;
        if (this.data.btns.okBtn.hasOwnProperty("autoClose") && (t = this.data.btns.okBtn.autoClose), t && this._hide(), this.triggerEvent("confirmyes"), this.data.btns.okBtn.cbk) {
          var n = this.data.btns.okBtn.cbk(this.data.isRemindChecked);
          !t && n && this._hide()
        }
      }
    },
    onReturnApp: function() {
      var t = !0;
      if (this.data.btns.returnAppBtn.hasOwnProperty("autoClose") && (t = this.data.btns.returnAppBtn.autoClose), t && this._hide(), this.triggerEvent("returnApp"), this.data.btns.returnAppBtn.cbk) {
        var n = this.data.btns.returnAppBtn.cbk();
        !t && n && this._hide()
      }
    },
    returnAppError: function(t) {
      this.triggerEvent("returnAppError", t), this.data.btns.returnAppBtn.returnAppError && this.data.btns.returnAppBtn.returnAppError(t)
    },
    show: function(t) {
      var n = this;
      t.success && t.success(), this.data.countdownInterval && (clearInterval(this.data.countdownInterval), this.setData({
        countdownInterval: null
      })), this.setData(Object.assign({
        isShow: !0
      }, t)), t.btns && t.btns.okBtn && t.btns.okBtn.countdown && (this.setData({
        countdown: t.btns.okBtn.countdown
      }), this.data.countdownInterval = setInterval((function() {
        var t = n.data.countdown - 1;
        n.setData({
          countdown: t
        }), t <= 0 && (clearInterval(n.data.countdownInterval), n.setData({
          countdownInterval: null
        }))
      }), 1e3))
    },
    onRemindCheck: function() {
      this.setData({
        isRemindChecked: !this.data.isRemindChecked
      })
    },
    linktap: function(t) {
      var n = t.detail.href;
      n.includes("http") && (n = "/pages/common/pageH5/pageH5?link=" + n, wx.navigateTo({
        url: n
      }))
    }
  }
});
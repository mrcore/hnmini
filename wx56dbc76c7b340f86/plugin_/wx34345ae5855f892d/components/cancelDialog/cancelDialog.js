Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    },
    isUsingComponent: {
      type: Boolean,
      value: !1
    },
    showCancelBtn: {
      type: Boolean,
      value: !0
    },
    isFromChannels: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    reasons: [{
      id: 1,
      text: "款式、尺码等选择错误",
      selected: !1
    }, {
      id: 2,
      text: "收货地址填写错误",
      selected: !1
    }, {
      id: 3,
      text: "价格较贵",
      selected: !1
    }, {
      id: 4,
      text: "不想要了",
      selected: !1
    }, {
      id: 5,
      text: "其他",
      selected: !1
    }],
    reasonId: 0
  },
  observers: {},
  methods: {
    hideDialog: function() {
      this.setData({
        dialogOpen: !1
      })
    },
    selectReason: function(e) {
      var t = e.detail.value;
      console.log("selectReason", t), t && this.setData({
        reasonId: t
      })
    },
    confirmSubmit: function() {
      var e = this.data.reasonId;
      e && this.triggerEvent("update", {
        reasonId: e
      })
    }
  }
});
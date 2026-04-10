Component({
  properties: {},
  data: {
    dataText: "default content",
    iconType: "",
    showToast: !1
  },
  methods: {
    showDialog: function(t) {
      var o = this;
      o.setData({
        showToast: !0,
        dataText: t.content,
        iconType: t.icon
      }), setTimeout((function() {
        o.setData({
          showToast: !1
        })
      }), 2e3)
    }
  }
});
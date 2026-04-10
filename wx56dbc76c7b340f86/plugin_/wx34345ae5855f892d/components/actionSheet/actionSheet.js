Component({
  options: {
    multipleSlots: !0,
    addGlobalClass: !0
  },
  properties: {
    title: {
      type: String
    },
    showCancel: {
      type: Boolean,
      value: !0
    },
    cancelText: {
      type: String,
      value: "取消"
    },
    maskClass: {
      type: String
    },
    extClass: {
      type: String
    },
    maskClosable: {
      type: Boolean,
      value: !0
    },
    mask: {
      type: Boolean,
      value: !0
    },
    open: {
      type: Boolean,
      value: !1
    },
    actions: {
      type: Array,
      value: [],
      observer: "_groupChange"
    }
  },
  methods: {
    _groupChange: function(t) {
      if (t.length > 0 && "string" != typeof t[0] && !(t[0] instanceof Array)) {
        for (var e = [], a = 0; a < t.length; a++) {
          var s = t[a],
            n = {
              text: s.text,
              type: s.type,
              value: a,
              success: s.success
            };
          e.push(n)
        }
        this.setData({
          actions: [e]
        })
      }
    },
    buttonTap: function(t) {
      var e = t.currentTarget.dataset,
        a = e.groupindex,
        s = e.index;
      this.triggerEvent("actiontap", {
        index: s
      });
      var n = this.data.actions[a][s];
      n && "function" == typeof n.success && n.success(), this.setData({
        open: !1
      })
    },
    closeActionSheet: function(t) {
      var e = t.currentTarget.dataset.type;
      (this.data.maskClosable || e) && (this.setData({
        open: !1
      }), this.triggerEvent("close"))
    }
  }
});
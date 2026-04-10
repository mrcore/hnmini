var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, a = 1, s = arguments.length; a < s; a++)
      for (var n in e = arguments[a]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t
  }).apply(this, arguments)
};
Component({
  options: {
    multipleSlots: !0,
    addGlobalClass: !0
  },
  properties: {
    title: {
      type: String
    },
    content: {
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
      value: !1,
      observer: "_showChange"
    },
    buttons: {
      type: Array,
      value: []
    }
  },
  data: {
    innerShow: !1,
    btns: []
  },
  ready: function() {
    var t = this.data.buttons,
      e = t.length;
    t.forEach((function(t, a) {
      t.className = 1 === e ? "weui-dialog__btn_primary" : 0 === a ? "weui-dialog__btn_default" : "weui-dialog__btn_primary"
    })), this.setData({
      btns: t
    })
  },
  observers: {
    buttons: function(e) {
      for (var a = [], s = 0, n = e; s < n.length; s++) {
        var o = n[s],
          i = t({}, o),
          r = "";
        switch (i.type) {
          case "primary":
            r = "weui-dialog__btn_primary";
            break;
          case "default":
          default:
            r = "weui-dialog__btn_default"
        }
        i.extClass = i.extClass ? i.extClass + " " + r : r, a.push(i)
      }
      this.setData({
        btns: a
      })
    }
  },
  methods: {
    buttonTap: function(t) {
      var e = t.currentTarget.dataset.index,
        a = this.data.btns[e];
      this.triggerEvent("buttontap", {
        index: e,
        item: a
      }, {}), a.success && "function" == typeof a.success && a.success()
    },
    close: function() {
      this.data.maskClosable && (this.setData({
        open: !1
      }), this.triggerEvent("close", {}, {}))
    },
    stopEvent: function() {}
  }
});
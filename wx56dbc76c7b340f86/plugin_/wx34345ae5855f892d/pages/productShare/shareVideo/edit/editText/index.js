var t = function(t) {
  if ("string" != typeof t) return 0;
  t = t || "";
  for (var e = 0, n = 0; n < t.length; n++) {
    var r = t.charCodeAt(n);
    r >= 1 && r <= 126 || r >= 65376 && r <= 65439 ? e++ : e += 2
  }
  return e
};
Component({
  properties: {
    showEditText: Boolean,
    productAdList: Array
  },
  data: {
    reason: "",
    showText: !0,
    textLen: 0,
    preValue: ""
  },
  options: {
    styleIsolation: "shared"
  },
  observers: {
    productAdList: function(e) {
      var n = e.join("\n");
      this.setData({
        reason: n,
        preValue: n,
        textLen: t(n)
      })
    },
    showEditText: function(t) {
      t && this.setData({
        showText: !0
      })
    }
  },
  methods: {
    formInputChange: function(e) {
      var n = this.data.preValue,
        r = n,
        a = e.detail.value,
        s = t(a),
        o = t(n);
      if (s > 32) {
        var i = 0;
        o >= 32 && (i = o - 32), a = n.substring(0, o - i)
      } else r = a;
      return this.setData({
        reason: a,
        preValue: r,
        textLen: t(a)
      }), a
    },
    handleConfirm: function() {
      this.data.reason && this.triggerEvent("handleConfirmText", {
        ads: this.data.reason
      })
    },
    handleClose: function() {
      var t = this;
      setTimeout((function() {
        t.triggerEvent("closeEditText")
      }), 0)
    }
  }
});
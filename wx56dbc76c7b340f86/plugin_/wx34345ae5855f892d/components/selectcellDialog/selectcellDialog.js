Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    },
    title: {
      type: String
    },
    needGoBack: {
      type: Boolean,
      value: !1
    },
    list: {
      type: Array,
      value: []
    },
    type: {
      type: String,
      value: ""
    }
  },
  data: {},
  observers: {},
  methods: {
    selectChange: function(e) {
      var t = e.detail.value,
        a = this.properties,
        i = a.type,
        s = void 0 === i ? "" : i,
        l = a.list;
      if (console.log("123selectChange", t, "type", s), t && (this.setData({
          selectedValue: t
        }), this.triggerEvent("update", {
          selectedValue: t
        })), "hiddenCheck" === s) {
        var n = JSON.parse(JSON.stringify(l));
        n.forEach((function(e) {
          e.checked = !1
        })), this.setData({
          list: n
        })
      }
    },
    onTapItem: function() {}
  }
});
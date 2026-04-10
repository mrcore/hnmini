Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    },
    scene: {
      type: Number,
      value: 0
    }
  },
  data: {},
  observers: {},
  methods: {
    cancelShare: function() {
      this.triggerEvent("cancelShare")
    },
    handleShare: function(e) {
      var t, a;
      this.triggerEvent("handleShare", {
        type: +(null === (a = null === (t = e.currentTarget) || void 0 === t ? void 0 : t.dataset) || void 0 === a ? void 0 : a.type)
      })
    }
  }
});
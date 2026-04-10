(0, require("../common/component").VantComponent)({
  props: {
    zIndex: {
      type: Number,
      value: 99
    },
    offsetTop: {
      type: Number,
      value: 0
    },
    disabled: Boolean
  },
  data: {
    wrapStyle: "",
    containerStyle: ""
  },
  methods: {
    setStyle: function() {
      var t = this.data,
        e = t.offsetTop,
        o = t.height,
        n = t.fixed,
        i = t.zIndex;
      n ? this.setData({
        wrapStyle: "top: ".concat(e, "px;"),
        containerStyle: "height: ".concat(o, "px; z-index: ").concat(i, ";")
      }) : this.setData({
        wrapStyle: "",
        containerStyle: ""
      })
    },
    observerContentScroll: function() {
      var t = this,
        e = this.data.offsetTop,
        o = this.createIntersectionObserver({
          thresholds: [0, 1]
        });
      this.intersectionObserver = o, o.relativeToViewport({
        top: -e
      }), o.observe(".van-sticky", (function(o) {
        if (!t.data.disabled) {
          var n = o.boundingClientRect,
            i = n.top,
            s = n.height,
            r = i <= e;
          t.$emit("scroll", {
            scrollTop: i,
            isFixed: r
          }), t.setData({
            fixed: r,
            height: s
          }), wx.nextTick((function() {
            t.setStyle()
          }))
        }
      }))
    }
  },
  mounted: function() {
    this.observerContentScroll()
  },
  destroyed: function() {
    this.intersectionObserver.disconnect()
  }
});
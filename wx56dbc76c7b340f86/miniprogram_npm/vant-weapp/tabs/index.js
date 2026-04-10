var t = require("../../../@babel/runtime/helpers/slicedToArray"),
  e = require("../common/component"),
  i = require("../mixins/touch"),
  a = require("../common/utils");
(0, e.VantComponent)({
  mixins: [i.touch],
  classes: ["nav-class", "tab-class", "tab-active-class", "line-class"],
  relation: {
    name: "tab",
    type: "descendant",
    linked: function(t) {
      t.index = this.children.length, this.children.push(t), this.updateTabs(this.data.tabs.concat(t.data))
    },
    unlinked: function(t) {
      var e = this.children.indexOf(t),
        i = this.data.tabs;
      i.splice(e, 1), this.children.splice(e, 1);
      for (var a = e; a >= 0 && a < this.children.length;) {
        this.children[a].index--, a++
      }
      this.updateTabs(i)
    }
  },
  props: {
    color: {
      type: String,
      observer: "setLine"
    },
    sticky: Boolean,
    animated: {
      type: Boolean,
      observer: "setTrack"
    },
    swipeable: Boolean,
    lineWidth: {
      type: [String, Number],
      value: -1,
      observer: "setLine"
    },
    lineHeight: {
      type: [String, Number],
      value: -1,
      observer: "setLine"
    },
    active: {
      type: [String, Number],
      value: 0,
      observer: function(t) {
        this.currentName = t, this.setActiveTab()
      }
    },
    type: {
      type: String,
      value: "line"
    },
    border: {
      type: Boolean,
      value: !0
    },
    duration: {
      type: Number,
      value: .3
    },
    zIndex: {
      type: Number,
      value: 1
    },
    swipeThreshold: {
      type: Number,
      value: 4,
      observer: function() {
        this.setData({
          scrollable: this.children.length > this.data.swipeThreshold
        })
      }
    },
    offsetTop: {
      type: Number,
      value: 0
    }
  },
  data: {
    tabs: [],
    lineStyle: "",
    scrollLeft: 0,
    scrollable: !1,
    trackStyle: "",
    wrapStyle: "",
    position: "",
    currentIndex: 0
  },
  beforeCreate: function() {
    this.children = []
  },
  mounted: function() {
    this.setLine(!0), this.setTrack(), this.scrollIntoView()
  },
  methods: {
    updateTabs: function(t) {
      t = t || this.data.tabs, this.setData({
        tabs: t,
        scrollable: t.length > this.data.swipeThreshold
      }), this.setActiveTab()
    },
    trigger: function(t, e) {
      var i = this.data,
        a = i.tabs,
        n = i.currentIndex;
      this.$emit(t, {
        name: e,
        title: a[n].title
      })
    },
    onTap: function(t) {
      var e = t.currentTarget.dataset.index,
        i = this.children[e].getComputedName();
      this.data.tabs[e].disabled ? this.trigger("disabled", i) : (this.trigger("click", i), this.setActive(i))
    },
    setActive: function(t) {
      t !== this.currentName && (this.currentName = t, this.trigger("change", t), this.setActiveTab())
    },
    setLine: function(t) {
      var e = this;
      if ("line" === this.data.type) {
        var i = this.data,
          n = i.color,
          s = i.duration,
          r = i.currentIndex,
          c = i.lineWidth,
          o = i.lineHeight;
        this.getRect(".van-tab", !0).then((function(i) {
          var h = i[r],
            l = -1 !== c ? c : h.width / 2,
            d = -1 !== o ? "height: ".concat((0, a.addUnit)(o), "; border-radius: ").concat((0, a.addUnit)(o), ";") : "",
            u = i.slice(0, r).reduce((function(t, e) {
              return t + e.width
            }), 0);
          u += (h.width - l) / 2;
          var v = t ? "" : "transition-duration: ".concat(s, "s; -webkit-transition-duration: ").concat(s, "s;");
          e.setData({
            lineStyle: "\n            ".concat(d, "\n            width: ").concat((0, a.addUnit)(l), ";\n            background-color: ").concat(n, ";\n            -webkit-transform: translateX(").concat(u, "px);\n            transform: translateX(").concat(u, "px);\n            ").concat(v, "\n          ")
          })
        }))
      }
    },
    setTrack: function() {
      var t = this,
        e = this.data,
        i = e.animated,
        a = e.duration,
        n = e.currentIndex;
      if (!i) return "";
      this.getRect(".van-tabs__content").then((function(e) {
        var s = e.width;
        t.setData({
          trackStyle: "\n              width: ".concat(s * t.children.length, "px;\n              left: ").concat(-1 * n * s, "px;\n              transition: left ").concat(a, "s;\n              display: -webkit-box;\n              display: flex;\n            ")
        });
        var r = {
          width: s,
          animated: i
        };
        t.children.forEach((function(t) {
          t.setData(r)
        }))
      }))
    },
    setActiveTab: function() {
      var t = this;
      if (!(0, a.isDef)(this.currentName)) {
        var e = this.data.active,
          i = this.children,
          n = void 0 === i ? [] : i;
        this.currentName = "" === e && n.length ? n[0].getComputedName() : e
      }
      this.children.forEach((function(e, i) {
        var a = {
          active: e.getComputedName() === t.currentName
        };
        a.active && (t.setData({
          currentIndex: i
        }), a.inited = !0), a.active !== e.data.active && e.setData(a)
      })), (0, a.nextTick)((function() {
        t.setLine(), t.setTrack(), t.scrollIntoView()
      }))
    },
    scrollIntoView: function() {
      var e = this,
        i = this.data,
        a = i.currentIndex;
      i.scrollable && Promise.all([this.getRect(".van-tab", !0), this.getRect(".van-tabs__nav")]).then((function(i) {
        var n = t(i, 2),
          s = n[0],
          r = n[1],
          c = s[a],
          o = s.slice(0, a).reduce((function(t, e) {
            return t + e.width
          }), 0);
        e.setData({
          scrollLeft: o - (r.width - c.width) / 2
        })
      }))
    },
    onTouchStart: function(t) {
      this.data.swipeable && this.touchStart(t)
    },
    onTouchMove: function(t) {
      this.data.swipeable && this.touchMove(t)
    },
    onTouchEnd: function() {
      if (this.data.swipeable) {
        var t = this.data,
          e = t.tabs,
          i = t.currentIndex,
          a = this.direction,
          n = this.deltaX,
          s = this.offsetX;
        if ("horizontal" === a && s >= 50)
          if (n > 0 && 0 !== i) {
            var r = this.children[i - 1];
            this.setActive(r.getComputedName())
          } else if (n < 0 && i !== e.length - 1) {
          var c = this.children[i - 1];
          this.setActive(c.getComputedName())
        }
      }
    }
  }
});
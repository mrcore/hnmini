Component({
  data: {
    show: 1,
    length: 0,
    move: 56
  },
  properties: {
    groupbuyId: {
      type: String
    },
    list: {
      type: Array
    }
  },
  lifetimes: {
    attached: function() {
      console.log("attached start")
    }
  },
  observers: {
    list: function(t) {
      var e = this,
        a = t.length;
      if (!(this.data.length > 0)) {
        var n = wx.getSystemInfoSync(),
          s = Math.floor(112 / 750 * n.windowWidth);
        a > 1 && setTimeout((function() {
          e.startAnimate(a)
        }), 4e3), this.setData({
          length: a,
          move: s
        })
      }
    }
  },
  methods: {
    onTapGroupBuy: function(t) {
      console.log("==========onTapGroupBuy req==========", t.currentTarget.dataset), this.triggerEvent("buy", t.currentTarget.dataset)
    },
    startAnimate: function(t) {
      var e = this,
        a = this.data,
        n = a.show,
        s = a.move,
        o = -(n - 1) * s;
      this.animate(".group-container", [{
        translateY: o,
        ease: "ease"
      }, {
        translateY: o - s,
        ease: "ease"
      }], 300, (function() {
        var a = n + 1;
        a === t && (a = 0), e.setData({
          show: a
        }), setTimeout((function() {
          e.startAnimate(t)
        }), 4e3)
      }))
    }
  }
});
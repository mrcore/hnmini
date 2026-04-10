Component({
  properties: {
    idx: String
  },
  data: {},
  methods: {},
  ready: function() {
    var t = this,
      e = this.data.idx,
      i = wx.getSystemInfoSync().windowHeight;
    this._observer = wx.createIntersectionObserver(this, {
      initialRatio: 0,
      thresholds: [0, .2, .8, .9]
    }), this._observer.relativeToViewport({
      bottom: 100 - i,
      top: 100
    }).observe("#index-".concat(e), (function(e) {
      var i = e.intersectionRatio,
        o = e.intersectionRect,
        r = e.id,
        n = (void 0 === r ? "" : r).replace(/index-/, "");
      i > 0 && o.top > 0 && o.top < 100 && t.triggerEvent("setLetterId", {
        idx: n
      })
    }))
  },
  detached: function() {
    this._observer && this._observer.disconnect()
  }
});
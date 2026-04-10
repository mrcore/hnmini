Component({
  properties: {
    total: {
      type: Number,
      value: 5
    },
    score: {
      type: Number,
      value: 0
    },
    interact: {
      type: Boolean,
      value: !1
    },
    scoreTextMap: {
      type: Array,
      value: ["很差", "不满", "一般", "满意", "很满意"]
    }
  },
  data: {
    scoreValue: 0,
    scoreText: ""
  },
  lifetimes: {
    attached: function() {
      this.setData({
        scoreValue: this.data.score
      })
    }
  },
  observers: {
    scoreValue: function(t) {
      this.data.interact && 0 !== t && this.setData({
        scoreText: this.data.scoreTextMap[t - 1]
      })
    }
  },
  methods: {
    onTapStar: function(t) {
      if (this.data.interact) {
        var e = t.target.dataset.idx + 1;
        this.setData({
          scoreValue: e
        }), this.triggerEvent("change", {
          score: e
        })
      }
    }
  }
});
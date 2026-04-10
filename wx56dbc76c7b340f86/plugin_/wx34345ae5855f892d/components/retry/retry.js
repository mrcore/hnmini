Component({
  properties: {
    height: {
      type: Number,
      value: 800
    },
    wording: {
      type: String,
      value: "重新加载"
    }
  },
  data: {},
  observers: {},
  methods: {
    onTapRetry: function() {
      this.triggerEvent("retry")
    }
  }
});
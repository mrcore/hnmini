Component({
  data: {},
  methods: {
    toHomePage: function() {
      wx.navigateTo({
        url: "/pages/index/index",
        complete: function() {}
      })
    }
  }
});
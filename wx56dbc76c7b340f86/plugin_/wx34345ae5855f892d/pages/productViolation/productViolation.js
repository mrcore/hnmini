Page({
  data: {
    type: "",
    data: {}
  },
  onLoad: function(t) {
    var a = t.type || "productViolation",
      e = JSON.parse(decodeURIComponent(t.data || "{}"));
    this.setData({
      type: a,
      data: e
    })
  }
});
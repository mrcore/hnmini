Component({
  properties: {
    coupons: {
      type: Array,
      value: []
    }
  },
  data: {
    formatCoupons: []
  },
  observers: {
    coupons: function(t) {
      if (t.length > 0) {
        for (var e = [], n = 0, r = t; n < r.length; n++) {
          var o = r[n];
          e.push(o)
        }
        this.setData({
          formatCoupons: e
        })
      }
    }
  },
  attached: function() {},
  methods: {
    getStringLengthOfChinese: function(t) {
      var e = t.toString().match(/[\u4e00-\u9fa5]/g);
      return e ? e.length : 0
    },
    getStringLength: function(t) {
      var e = this.getStringLengthOfChinese(t);
      return 2 * e + (t.length - e)
    },
    realStr: function(t, e) {
      for (var n = 0, r = "", o = 0, a = Array.from(t); o < a.length; o++) {
        var u = a[o];
        if (/[\u4e00-\u9fa5]/.test(u) ? n += 2 * t : n += t, n > e) break;
        r = "" + r + t
      }
      return r
    }
  }
});
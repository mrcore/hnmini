module.exports = {
  getConfig: function(e, o, p, t) {
    wx.request({
      url: e + "/sphinx/config/v1?partnerCode=" + o.partnerCode + "&appName=" + o.appName + "&callback=configCall",
      method: "GET",
      dataType: "jsonp",
      header: {
        "content-type": "application/x-www-form-urlencoded"
      },
      timeout: 1e4,
      success: function(e) {
        p(e.data, t)
      }
    })
  },
  validateCode: function(e, o, p, t, n) {
    wx.request({
      url: e + "/sphinx/validatecode/v1?p1=" + encodeURIComponent(o.p1) + "&p2=" + encodeURIComponent(o.p2),
      method: "POST",
      header: {
        "content-type": "application/x-www-form-urlencoded"
      },
      data: {
        p3: o.p3,
        p4: o.p4,
        p5: o.p5,
        p6: o.p6,
        p7: o.p7,
        p8: o.p8,
        mode: o.mode
      },
      timeout: 1e4,
      success: function(e) {
        p(e, n)
      },
      fail: function(e) {
        t(e, n)
      }
    })
  }
};
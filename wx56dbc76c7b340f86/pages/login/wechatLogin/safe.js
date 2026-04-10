var a = getApp();
Page({
  data: {
    opice: "rgba(255,255,255,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0,
    loginErrorCode: "",
    verifyType: "",
    encryptedData: "",
    iv: ""
  },
  onLoad: function(t) {
    var b = 750 / a.globalData.systemInfo.windowWidth,
      e = a.globalData.tabbarH * b;
    this.setData({
      tabTop: a.globalData.tabTop,
      tabbarH: a.globalData.tabbarH,
      tabbarHRpx: e,
      verifyType: t.verifyType,
      encryptedData: t.encryptedData,
      iv: t.iv,
      mobile: t.mobile
    })
  }
});
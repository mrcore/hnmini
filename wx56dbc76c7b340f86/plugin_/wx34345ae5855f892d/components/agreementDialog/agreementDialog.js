Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/reporter"),
  n = {
    1: "https://weixin.qq.com/agreement?lang=zh_CN",
    2: "https://mp.weixin.qq.com/cgi-bin/announce?action=getannouncement&key=1503979103&version=1&lang=zh_CN&platform=2",
    3: "https://developers.weixin.qq.com/miniprogram/product/service/",
    4: "https://weixin.qq.com/cgi-bin/readtemplate?&t=page/agreement/personal_account&lang=zh_CN"
  };
Component({
  properties: {
    dialogOpen: {
      type: Boolean,
      value: !0
    }
  },
  data: {},
  observers: {},
  methods: {
    openLink: function(t) {
      var o = t.target.dataset.linkid;
      wx.openUrl && wx.openUrl({
        url: n[o],
        fail: function(n) {
          console.log("fail", n), e.reporter.addReport({
            event_name: "openAgreementLinkFail",
            key: "apiFail",
            detail: {
              data: n
            }
          }), e.reporter.send()
        }
      })
    }
  }
});
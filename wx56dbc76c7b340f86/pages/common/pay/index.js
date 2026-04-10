var e = require("../../../base/requests/PayReqs.js"),
  t = r(require("../../../utils/loginUtils")),
  a = r(require("../../../utils/config.js")),
  o = r(require("../../../utils/log"));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
getApp();
Page({
  data: {
    orderData: {},
    remainTime: 0,
    timeout: !1,
    checkWay: "wepay",
    hideCountDown: !1,
    returnUrl: ""
  },
  timeFinish: function() {
    this.setData({
      timeout: !0
    })
  },
  timeChange: function(e) {
    var t = e.detail;
    t.hoursText = t.hours.toString().padStart(2, "0"), t.minutesText = t.minutes.toString().padStart(2, "0"), t.secondsText = t.seconds.toString().padStart(2, "0"), this.setData({
      timeData: t
    })
  },
  onLoad: function(e) {
    if (e.orderData) {
      var a = JSON.parse(decodeURIComponent(e.orderData));
      o.default.info(a), console.log("orderData>>>>>:", a), a.userInfo && t.default.setAppUserInfo(a.userInfo);
      var r = a.remainTime;
      "hide" == r ? this.setData({
        orderData: a,
        hideCountDown: !0
      }) : this.setData({
        orderData: a,
        remainTime: 1e3 * r
      }), a.returnUrl && this.setData({
        returnUrl: a.returnUrl
      }), a.wechatPayData && this.setData({
        wechatPayData: a.wechatPayData
      }), r > 0 || "hide" == r ? this.data.wechatPayData && this.data.wechatPayData.packageValue ? this.callWechatPay(this.data.wechatPayData) : this.pay() : this.setData({
        timeout: !0
      })
    }
  },
  pay: function() {
    if (this.data.timeout) return wx.showToast({
      title: "已超时，请重新下单！",
      icon: "none"
    });
    if (this.data.wechatPayData && this.data.wechatPayData.packageValue) return this.callWechatPay(this.data.wechatPayData);
    var a = this.data.orderData,
      o = {
        ordOrderNo: a.orderNo,
        optype: "WECHATMA",
        orderType: a.orderType,
        openId: t.default.getOpenId(),
        returnUrl: this.data.returnUrl ? this.data.returnUrl : "http://m.hnair.com"
      };
    a.paymentNo && (o.paymentNo = a.paymentNo), wx.showLoading({
      mask: !0,
      title: "发起支付..."
    });
    var r = this;
    (0, e.getPayData)(o).then((function(e) {
      wx.hideLoading();
      var t = e.weiXinMaPay;
      r.callWechatPay(t)
    })).catch((function(e) {
      wx.hideLoading(), console.error("rrrr", e), wx.showToast({
        title: "发起支付失败，请稍后再试",
        icon: "none"
      })
    }))
  },
  callWechatPay: function(e) {
    var t = this,
      r = this.data.orderData;
    console.log(e), wx.requestPayment({
      timeStamp: e.timeStamp,
      package: e.packageValue,
      paySign: e.paySign,
      appId: e.appId,
      signType: e.signType,
      nonceStr: e.nonceStr,
      success: function() {
        wx.showToast({
          title: "支付成功",
          icon: "none"
        }), setTimeout((function() {
          var e = "";
          e = t.data.returnUrl ? "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(t.data.returnUrl) : "TUIPIAO" == r.orderType ? "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(a.default.profile.site + "?from=xcx&clearhash=false/#/order/detail/ " + encodeURIComponent(JSON.stringify({
            orderNo: r.orderNo,
            isFree: !0,
            isOld: !1
          }))) : "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(a.default.profile.site + "?from=xcx&clearhash=false/#/order/paymentCompleted/ " + encodeURIComponent(JSON.stringify({
            orderNo: r.orderNo,
            isFree: "XIANJIN" !== r.orderType,
            isOld: !1,
            from: "GAISHENG" == r.orderType ? "change" : "xcx",
            paymentNo: r.paymentNo
          }))), wx.reLaunch({
            url: e
          })
        }), 3e3)
      },
      fail: function(e) {
        console.error(e), wx.showToast({
          title: "支付失败",
          icon: "none"
        }), o.default.error("h5 pay error", e)
      }
    })
  },
  onReady: function() {},
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {}
});
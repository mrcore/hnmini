var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, r = 1, i = arguments.length; r < i; r++)
      for (var s in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, s) && (t[s] = e[s]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("dateformat"),
  r = require("./statusCode"),
  i = wx.getSystemInfoSync().screenWidth,
  s = function() {
    function s() {
      this.productMap = {}, this.finishOrderCnt = 0, this.errorOrderCnt = 0, this.productListToDeliver = [], this.lastUpdateTime = 0, this.oneLineProductCount = 0, this.oneLineProductCount = Math.floor((i - 48) / 72) - 1
    }
    return s.prototype.getExpressInfoView = function(t, e) {
      var r = {
        title: "",
        content: [],
        hasDetail: !1,
        showList: !1,
        navi: !1,
        invalidDelivery: !1
      };
      if (0 === t.length) {
        r.title = "暂无物流信息";
        var i = [];
        return e[0] && e[0].deliveryName && i.push(e[0].deliveryName), e[0] && e[0].waybillId && i.push(e[0].waybillId), i.length > 0 && r.content.push(i.join("：")), r
      }
      if (1 === t.length && (!t[0].traces || 0 === t[0].traces.length)) {
        r.title = "暂无物流详情";
        i = [];
        return t[0].deliveryName && i.push(t[0].deliveryName), t[0].waybillId && i.push(t[0].waybillId), i.length > 0 && r.content.push(i.join("：")), r
      }
      if (1 === t.length && 0 === this.productListToDeliver.length) {
        i = t[0];
        r.title = i.statusText, r.content.push(i.traces[0].acceptAddress), r.content.push(i.traces[0].acceptTime), r.hasDetail = !0, r.showList = !1, r.jumpPath = t[0].jumpPath, r.waybillTokenJumpPath = i.traces[0].jumpPath, r.navi = !0, r.invalidDelivery = !i.waybillId && !i.deliveryId
      } else {
        r.title = "运输中";
        var s = ["已发" + t.length + "个包裹"];
        this.productListToDeliver.length > 0 && (s.push("部分商品未发货"), r.title = "部分已发货"), this.errorOrderCnt > 0 && s.splice(1, 0, this.errorOrderCnt + "个签收异常"), this.finishOrderCnt > 0 && (s.splice(1, 0, this.finishOrderCnt + "个已签收"), r.title = "部分已签收"), 0 === this.productListToDeliver.length && t.length === this.finishOrderCnt && (r.title = "已签收"), this.errorOrderCnt > 0 && (r.title = "部分商品签收异常"), r.content.push(s.join("，") + "。"), r.hasDetail = !0, r.showList = !0
      }
      return r
    }, s.prototype.resetExpressInfoData = function() {
      this.finishOrderCnt = 0, this.errorOrderCnt = 0, this.productListToDeliver = [], this.lastUpdateTime = 0, this.productMap = {}
    }, s.prototype.convertProductMap = function(t) {
      var e = {};
      t.forEach((function(t) {
        var r = t.productId + "_" + t.skuId;
        e[r] = {
          data: t,
          cnt: t.productCnt
        }
      })), this.productMap = e
    }, s.prototype.getProductListToDeliver = function() {
      var t = [];
      for (var e in this.productMap)
        if (this.productMap[e].cnt > 0) {
          var r = JSON.parse(JSON.stringify(this.productMap[e].data));
          r.productCnt = this.productMap[e].cnt, t.push(r)
        } return t
    }, s.prototype.processExpressOrder = function(e, i) {
      var s = this,
        a = t(t({}, i), {
          hideProductNum: 0,
          statusText: "",
          jumpPath: ""
        });
      a.statusText = i.orderStatus ? r.StatusText[i.orderStatus] : "暂无信息", a.statusClass = i.orderStatus ? r.StatusClass[i.orderStatus] : "gray", a.jumpPath = i.waybillId ? "pages/order/order?waybill_id=" + i.waybillId + "&delivery_id=" + i.deliveryId : "", i.updateTime > this.lastUpdateTime && (this.lastUpdateTime = i.updateTime), 4 === i.orderStatus && this.finishOrderCnt++, 5 === i.orderStatus && this.errorOrderCnt++, console.log("deliveryProductData", e);
      var o = e.productInfos;
      if (o) {
        var n = [];
        o.forEach((function(t) {
          var e = t.productId + "_" + t.skuId;
          if (s.productMap[e]) {
            var r = JSON.parse(JSON.stringify(s.productMap[e].data));
            r.productCnt = t.productCnt, n.push(r), s.productMap[e].cnt -= t.productCnt
          }
        }));
        for (var d = 0; d < n.length; d++) d >= this.oneLineProductCount && (n[d].hideProduct = !0, a.hideProductNum += 1);
        a.productList = n
      }
      return a
    }, s.prototype.getRefundExpressInfo = function(i) {
      var s = t(t({}, i), {
        detailInfo: "",
        updateTimeText: "",
        statusText: "",
        jumpPath: ""
      });
      return s.statusText = i.orderStatus ? r.StatusText[i.orderStatus] : "暂无信息", s.jumpPath = "pages/order/order?waybill_id=" + i.waybillId + "&delivery_id=" + i.deliveryId, i.updateTime && (s.updateTimeText = e(1e3 * i.updateTime, "yyyy/mm/dd HH:MM:ss")), i.traces && i.traces.length > 0 && (s.detailInfo = i.traces[0].acceptAddress, s.updateTimeText = i.traces[0].acceptTime), s
    }, s
  }();
exports.default = s;
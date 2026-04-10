Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("dateformat"),
  e = require("../../libs/format"),
  t = require("../../libs/format"),
  r = require("../../libs/reporter"),
  o = function() {
    function o() {
      this.showTimeIfGreaterThanOneDay = !1, this.view = {
        isDuringValidTime: !1,
        isDuringWarmUpTime: !1,
        showLimitedDiscountStyle: !1,
        isLimitedDiscountProduct: !1,
        fromWarmUpToValid: !1,
        fromValidToExpire: !1,
        task: void 0,
        limitedDiscountTaskView: void 0
      }, this.timer = 0
    }
    return o.prototype.initLimitedDiscountProduct = function(t) {
      var n;
      if (o.isLimitedDiscountProduct(t)) try {
        var s = t.limitedDiscountInfo.limitedDiscountTask,
          u = this.showLimitedDiscountStyle(s);
        if (this.view = {
            isLimitedDiscountProduct: !0,
            isDuringValidTime: this.isDuringValidTime(s),
            isDuringWarmUpTime: this.isDuringWarmUpTime(s),
            showLimitedDiscountStyle: u,
            task: s,
            fromWarmUpToValid: !1,
            fromValidToExpire: !1
          }, u) {
          var a = null === (n = t.limitedDiscountInfo) || void 0 === n ? void 0 : n.displayInfo,
            m = Object.assign(s, a, {
              startTimeText: i(1e3 * Number(s.startTime), "yyyy-mm-dd HH:MM:ss"),
              endTimeText: i(1e3 * Number(s.endTime), "yyyy-mm-dd HH:MM:ss"),
              countDownText: this.getCountDownText(s),
              salePriceText: e.formatNormalizedPrice(e.normalizedPrice(a.salePrice))
            });
          this.view.limitedDiscountTaskView = m
        }
      } catch (i) {
        this.view.isLimitedDiscountProduct = !1, r.reporter.addReport({
          event_name: "limitedDiscountProductVMError",
          key: "catchError",
          detail: {
            product: t,
            error: i
          }
        }), r.reporter.send()
      }
    }, o.prototype.updateCountDownText = function() {
      var i, e = this.view.task,
        t = this.view.isDuringWarmUpTime,
        r = this.view.showLimitedDiscountStyle,
        o = this.showLimitedDiscountStyle(e);
      this.view.showLimitedDiscountStyle = o, o ? (this.view.isDuringValidTime = this.isDuringValidTime(e), this.view.isDuringWarmUpTime = this.isDuringWarmUpTime(e), this.view.limitedDiscountTaskView = Object.assign(this.view.limitedDiscountTaskView, {
        countDownText: this.view.isDuringValidTime ? this.getCountDownText(e) : null === (i = this.view.limitedDiscountTaskView) || void 0 === i ? void 0 : i.countDownText
      })) : (this.view.isDuringValidTime = !1, this.view.isDuringWarmUpTime = !1, this.view.limitedDiscountTaskView = Object.assign(this.view.limitedDiscountTaskView, {
        countDownText: "",
        startTimeText: "",
        endTimeText: ""
      })), this.view.fromWarmUpToValid = t && !this.view.isDuringWarmUpTime, this.view.fromValidToExpire = r && !o
    }, o.prototype.getCountDownText = function(e) {
      return this.showLimitedDiscountStyle(e) ? this.isDuringValidTime(e) ? function(i, e) {
        void 0 === e && (e = !0);
        var r = t.formatRemainTime(i),
          o = r[0],
          n = r[1],
          s = r[2],
          u = r[3];
        return 24 === n && (n = 23), n < 10 && (n = "0" + n), s < 10 && (s = "0" + s), u < 10 && (u = "0" + u), o ? e ? o + "天 " + n + ":" + s + ":" + u : o + "天" : n + ":" + s + ":" + u
      }(Number(e.endTime) - Math.floor(Date.now() / 1e3), this.showTimeIfGreaterThanOneDay) : this.isDuringWarmUpTime(e) ? i(1e3 * Number(e.startTime), "HH:MM") : "" : ""
    }, o.prototype.isDuringValidTime = function(i) {
      var e = i.startTime,
        t = i.endTime,
        r = Math.floor(Date.now() / 1e3);
      return Number(e) < r && r <= Number(t)
    }, o.prototype.isDuringWarmUpTime = function(i) {
      var e = i.startTime,
        t = Date.now();
      return !!(new Date(1e3 * Number(e)).toDateString() === new Date(t).toDateString() && t <= 1e3 * Number(e))
    }, o.prototype.isDuringExpireTime = function(i) {
      var e = i.endTime;
      return Math.floor(Date.now() / 1e3) > Number(e)
    }, o.prototype.showLimitedDiscountStyle = function(i) {
      return this.isDuringValidTime(i) || this.isDuringWarmUpTime(i)
    }, o.isLimitedDiscountProduct = function(i) {
      var e, t;
      return !!(null === (t = null === (e = i.limitedDiscountInfo) || void 0 === e ? void 0 : e.limitedDiscountTask) || void 0 === t ? void 0 : t.productId)
    }, o.prototype.startTimer = function(i) {
      var e = this;
      void 0 === i && (i = null), this.clearTimer(), this.view.isLimitedDiscountProduct && this.view.showLimitedDiscountStyle && (this.timer = setTimeout((function() {
        e.updateCountDownText(), i && i(), e.startTimer(i)
      }), 1e3))
    }, o.prototype.clearTimer = function() {
      this.timer && (clearTimeout(this.timer), this.timer = 0)
    }, o.prototype.getMinPriceFromSingeSku = function(i) {
      var t = i.sort((function(i, e) {
        return i.productSkuInfo.salePrice - e.productSkuInfo.salePrice
      }));
      console.log(t, i);
      var r = t[0].productSkuInfo.salePrice,
        o = t[0].productSkuInfo.marketPrice || 0;
      return {
        salePriceText: [e.formatNormalizedPrice(e.normalizedPrice(r)), e.formatNormalizedPrice(e.normalizedPrice(r))],
        marketPriceText: [e.formatNormalizedPrice(e.normalizedPrice(o)), e.formatNormalizedPrice(e.normalizedPrice(o))]
      }
    }, o.prototype.getTaskId = function() {
      var i;
      return (null === (i = this.view.limitedDiscountTaskView) || void 0 === i ? void 0 : i.taskId) || ""
    }, o.prototype.getReportInfo = function() {
      var i;
      return this.getTaskId() + "#@#" + ((null === (i = this.view.limitedDiscountTaskView) || void 0 === i ? void 0 : i.isSubscribe) ? "booked" : "unbooked")
    }, o.prototype.getRemainingMintue = function() {
      var i = this.view.task.startTime,
        e = Date.now(),
        t = 1e3 * Number(i) - e;
      return Math.ceil(t / 6e4)
    }, o.prototype.canSubscribeSnapUp = function() {
      var i;
      if (!this.view.isDuringWarmUpTime) return !1;
      var e = null === (i = this.view.task) || void 0 === i ? void 0 : i.startTime;
      return !!e && !(Date.now() + 3e5 >= 1e3 * Number(e))
    }, o.prototype.setSubscribeSnapUp = function() {
      this.view.limitedDiscountTaskView.isSubscribe = !0
    }, o
  }();
exports.default = o;
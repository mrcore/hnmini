Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.bindCoupon = function(n) {
  return new Promise((function(o, u) {
    var i = {
      data: {}
    };
    i.data.data = n, i.path = e.default.BindCoupon, i.method = "POST", i.login = !0, i.service = "appDomain", t.default.request(i).then((function(e) {
      o(e.data || [])
    })).catch((function(e) {
      u(e)
    }))
  }))
}, exports.ffpCouponQuery = function(n) {
  return new Promise((function(o, u) {
    var i = {
      data: {}
    };
    i.data.data = n, i.path = e.default.ffpCouponQuery, i.method = "POST", i.login = !0, i.service = "appDomain", t.default.request(i).then((function(e) {
      o(e)
    })).catch((function(e) {
      u(e)
    }))
  }))
}, exports.getBookingCoupon = function(e) {
  return new Promise((function(t, o) {
    e.path = "/coupon/getBookingCoupon", e.method = "POST", n.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, exports.getCoupon = function(e) {
  return new Promise((function(t, o) {
    e.path = "/coupon/couponQuery", e.method = "POST", n.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, exports.queryNoncashExclusion = function(e) {
  return new Promise((function(t, o) {
    e.path = "/coupon/queryNoncashExclusion", e.method = "POST", n.default.request(e).then((function(e) {
      e && "1000" == e.code ? t(e) : o(e)
    })).catch((function(e) {
      o(e)
    }))
  }))
}, exports.refundCalculate = function(e, t) {
  return new Promise((function(o, u) {
    e.path = "/refund/refundCalculate", e.method = "POST", t && (e.seller = t), wx.showLoading({
      mask: !0,
      title: "计算退票金额"
    }), n.default.request(e).then((function(e) {
      e && "1000" == e.code ? (o(e), wx.hideLoading()) : (u(e), wx.hideLoading())
    })).catch((function(e) {
      u(e), wx.hideLoading()
    }))
  }))
}, exports.useCouponsRecord = function(t) {
  return new Promise((function(o, u) {
    var i = {
      data: {}
    };
    i.data = t, i.path = e.default.useCouponsRecord, i.method = "POST", i.login = !0, n.default.request(i).then((function(e) {
      o(e)
    })).catch((function(e) {
      u(e)
    }))
  }))
};
var e = o(require("./URLS")),
  n = o(require("../../utils/aireyeConnection")),
  t = o(require("../../utils/appConnection"));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
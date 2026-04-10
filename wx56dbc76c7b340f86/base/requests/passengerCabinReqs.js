Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.cancelOrder = function(e) {
  var r = {
    userId: a.default.getUserInfo().user.userId,
    orderNo: e
  };
  return i(t.default.orderCancel, r, "POST")
}, exports.delAddress = function(e) {
  return new Promise((function(r, a) {
    var o = {
      data: {}
    };
    o.data.data = e, o.path = t.default.addressRemove, o.method = "POST", o.login = !0, o.service = "reqDomain", n.default.request(o).then((function(e) {
      r(e)
    })).catch((function(e) {
      a([])
    }))
  }))
}, exports.getOrderDetail = function(e) {
  var r = {
    orderId: e,
    needCrew: !1
  };
  return i(t.default.orderDetail, r)
}, exports.getOrderList = function(e, r) {
  var n = a.default.getUserInfo(),
    o = n.user,
    s = n.token,
    u = r.status,
    d = r.createTimeBegin,
    c = r.createTimeEnd,
    f = {
      curPage: e,
      pageSize: 10,
      userSessionId: s,
      userId: o.userId,
      idNo: o.idCard,
      status: u,
      createTimeBegin: d,
      createTimeEnd: c
    };
  return i(t.default.cabinGoodsOrder, f)
}, exports.getWetchatParams = function(e) {
  return new Promise((function(r, a) {
    var o = {
      data: {}
    };
    o.data.data = e, o.path = t.default.applyPay, o.method = "POST", o.login = !0, o.service = "lgDomain", n.default.request(o).then((function(e) {
      r(e.data.payData || [])
    })).catch((function(e) {
      a([])
    }))
  }))
}, exports.homeGoodsList = function(e) {
  var r = {
    shelvesType: "1",
    curPage: e,
    pageSize: "4"
  };
  return i(t.default.homeGoodsList, r, "POST")
}, exports.makeOrder = function(e) {
  return i(t.default.createComOrder, e, "POST")
}, exports.queryAddress = function() {
  return new Promise((function(e, r) {
    var a = {
      data: {}
    };
    a.data.data = {}, a.path = t.default.addressQuery, a.method = "POST", a.login = !0, a.service = "reqDomain", n.default.request(a).then((function(t) {
      e(t.data.addresses || [])
    })).catch((function(e) {
      r([])
    }))
  }))
}, exports.queryBenefit = function() {
  var e = a.default.getUserInfo(),
    r = e.user,
    n = {
      userSessionId: e.token,
      idNo: r.idCard
    };
  return i(t.default.cabinBenefit, n)
}, exports.queryGoodsList = function() {
  return i(t.default.goodsList, {
    shelvesType: 1
  }, "POST")
}, exports.queryGoodsOrder = function(e) {
  var r = a.default.getUserInfo(),
    n = r.user,
    o = r.token,
    s = {
      curPage: e,
      pageSize: 10,
      userSessionId: o,
      idNo: n.idCard
    };
  return i(t.default.cabinGoodsOrder, s)
}, exports.queryItinerary = function(e) {
  return i(t.default.itinerary, e, "POST")
}, exports.setAddress = function(e) {
  return new Promise((function(r, a) {
    var o = {
      data: {}
    };
    o.data.data = e, o.path = t.default.addressMerge, o.method = "POST", o.login = !0, o.service = "reqDomain", n.default.request(o).then((function(e) {
      r(e)
    })).catch((function(e) {
      a([])
    }))
  }))
};
var e = require("../../@babel/runtime/helpers/objectSpread2"),
  t = o(require("./URLS")),
  r = require("../../utils/config.js"),
  a = o(require("../../utils/loginUtils")),
  n = (o(require("../../utils/CacheUtil")), require("../../utils/constant"), o(require("../../utils/appConnection")));

function o(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
require("../../utils/crypto-js");

function i(t, a) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "POST";
  return new Promise((function(o, i) {
    wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var s = r.profile.spSource,
      u = r.profile.spSalt,
      d = {
        method: n,
        timeout: 3e4
      },
      c = e({
        applicantSource: s,
        salt: u
      }, a);
    wx.hnaRequest({
      service: "invoiceHost",
      url: t,
      data: c,
      method: d.method,
      dataType: "json",
      timeout: d.timeout,
      success: function(e) {
        if (wx.hideLoading(), e) {
          var t = e.success,
            r = e.data,
            a = e.message,
            n = e.errorCode;
          "1" === t ? o(r) : (wx.showToast({
            icon: "none",
            title: "101" === n ? "系统异常" : a,
            duration: 3e3,
            mask: !0
          }), i())
        } else wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), i()
      },
      fail: function(e) {
        wx.hideLoading(), wx.showToast({
          icon: "none",
          title: "服务器开小差，请稍后重试！",
          duration: 3e3,
          mask: !0
        }), i()
      }
    })
  }))
}
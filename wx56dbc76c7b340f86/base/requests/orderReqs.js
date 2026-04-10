Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = a(require("../../utils/aireyeConnection")),
  t = a(require("../../utils/appConnection")),
  n = a(require("./URLS"));

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var i = {
    allBenefitByUser: function(t) {
      return new Promise((function(n, a) {
        t || (t = {}), t.path = "/reservation/allBenefitByUser", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? n(e) : a(e), wx.hideLoading()
        })).catch((function(e) {
          a(e), wx.hideLoading()
        }))
      }))
    },
    reservationSearch: function(t) {
      return new Promise((function(n, a) {
        t || (t = {}), t.path = "/reservation/reservationSearch", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? n(e) : a(e), wx.hideLoading()
        })).catch((function(e) {
          a(e), wx.hideLoading()
        }))
      }))
    },
    reservationRetrieveOriginally: function(t, n, a) {
      return new Promise((function(i, o) {
        t || (t = {}), t.path = "/reservation/reservationRetrieve", t.method = "POST", t.timeout = 6e4, a && (t.seller = a), n && wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? i(e) : o(e), wx.hideLoading()
        })).catch((function(e) {
          o(e), wx.hideLoading()
        }))
      }))
    },
    reservationRetrieve: function(e, a, i) {
      return new Promise((function(o, c) {
        var u = {};
        e || (e = {});
        var r = e.data || {};
        u.data = {}, u.data.data = r, u.service = "appDomain", u.path = n.default.reservationRetrieve, u.method = "POST", u.login = !0, i && (u.seller = i), a && wx.showLoading({
          mask: !0,
          title: "加载中"
        }), t.default.request(u).then((function(e) {
          e && e.success ? o(e) : c(e), wx.hideLoading()
        })).catch((function(e) {
          c(e), wx.hideLoading()
        }))
      }))
    },
    reservationCancel: function(t, n) {
      return new Promise((function(a, i) {
        t || (t = {}), n && (t.seller = n), t.path = "/refund/cancelReservation", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? a(e) : i(e), wx.hideLoading()
        })).catch((function(e) {
          i(e), wx.hideLoading()
        }))
      }))
    },
    errorRefundApply: function(t, n) {
      return new Promise((function(a, i) {
        t || (t = {}), n && (t.seller = n), t.path = "/refund/errorRefundApply", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? a(e) : i(e), wx.hideLoading()
        })).catch((function(e) {
          i(e), wx.hideLoading()
        }))
      }))
    },
    refundApply: function(t, n) {
      return new Promise((function(a, i) {
        t || (t = {}), n && (t.seller = n), t.path = "/refund/refundApply", t.method = "POST", t.timeout = 6e4, wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && e.code, a(e), wx.hideLoading()
        })).catch((function(e) {
          i(e), wx.hideLoading()
        }))
      }))
    },
    uploadImage: function(t, n) {
      return new Promise((function(a, i) {
        t || (t = {}), t.path = "/refund/refundAttachments", t.method = "POST", t.timeout = 6e4, n && wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? a(e) : i(e), wx.hideLoading()
        })).catch((function(e) {
          i(e), wx.hideLoading()
        }))
      }))
    },
    reservationCheckRuleFreePrice: function(t, n, a) {
      return new Promise((function(i, o) {
        t || (t = {}), a && (t.seller = a), t.path = "/reservation/checkRuleFreePrice", t.method = "POST", t.timeout = 6e4, n && wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? i(e) : o(e), n && wx.hideLoading()
        })).catch((function(e) {
          o(e), n && wx.hideLoading()
        }))
      }))
    },
    uploadRefundFile: function(t, a) {
      return new Promise((function(i, o) {
        t || (t = {}), t.path = n.default.uploadRefundFile, t.method = "POST", t.timeout = 6e4, a && wx.showLoading({
          mask: !0,
          title: "加载中"
        }), e.default.request(t).then((function(e) {
          e && "1000" == e.code ? i(e) : o(e), wx.hideLoading()
        })).catch((function(e) {
          o(e), wx.hideLoading()
        }))
      }))
    },
    getPeCheckInStatus: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.getPeCheckInStatus, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    getPeCheckCode: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.getPeCheckCode, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    cancelPeCheckin: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.cancelPeCheckin, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    canclePeCheckInDid: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.canclePeCheckInDid, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    getMemberCheckInStatus: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.getMemberCheckInStatus, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    getMemberCheckCode: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.getMemberCheckCode, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    cancelMemberCheckin: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.cancelMemberCheckin, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    },
    cancleMemberCheckInDid: function(e) {
      return new Promise((function(a, i) {
        var o = {};
        e || (e = {});
        var c = e.data || {};
        o.data = {}, o.data.data = c, o.service = "appDomain", o.path = n.default.cancleMemberCheckInDid, o.method = "POST", o.login = !0, t.default.request(o).then((function(e) {
          e && e.success ? a(e) : i(e)
        })).catch((function(e) {
          i(e)
        }))
      }))
    }
  },
  o = i;
exports.default = o;
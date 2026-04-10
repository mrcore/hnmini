Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getPayData = function(e) {
  return new Promise((function(a, n) {
    wx.hnaRequest({
      url: t.default.Pay,
      data: e,
      method: "POST",
      success: function(t) {
        t && t.success ? a(t.data) : n()
      },
      fail: n
    })
  }))
}, exports.getPayTypes = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.orderPayTypes, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.lobsterPayApply = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.applyPay, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t.data.payData || [])
    })).catch((function(t) {
      o([])
    }))
  }))
}, exports.manageBalanceInfo = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.GetBalanceInfo, u.method = "POST", u.login = !0, u.service = "appDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.mixPayApply = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.LobsterMixPayApply, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.mixPayOrderQuery = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.MixPayOrderQuery, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t.data || [])
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.payApply = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.LobsterPayApply, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.payConfirm = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.LobsterPayConfirm, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.queryAvailableAccounts = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.QueryAvailableAccounts, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.sendSmsCode = function(a) {
  return new Promise((function(n, o) {
    var u = {
      data: {}
    };
    u.data.data = a, u.path = t.default.LobsterPaySendSmsCode, u.method = "POST", u.login = !0, u.service = "lgDomain", e.default.request(u).then((function(t) {
      n(t.data || [])
    })).catch((function(t) {
      o(t)
    }))
  }))
};
var t = a(require("./URLS")),
  e = a(require("../../utils/appConnection"));

function a(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
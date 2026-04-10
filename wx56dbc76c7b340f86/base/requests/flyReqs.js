Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getActAirlines = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.GetActAirlines,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getActivities = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.GetActList,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getBoardPassStatus = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.GeteBoardPassStatus, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getCheckInTable = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.GetCheckInTable,
      login: !0,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getCheckInTips = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.getCheckInTips, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getCheckToken = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.getCheckToken, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getFlightStatus = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.FlightDetail,
      login: !0,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getJourney = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.GetJourney,
      login: !0,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getReservationTicket = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.reservationTicket, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getSeatAndCheckinStatus = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.getSeatNo, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getSeatInfo = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.seatInfo, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success, a(t)
    })).catch((function(t) {
      a(t)
    }))
  }))
}, exports.getSeatInfoInThree = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default._seatInfo, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getSeatInfoInThreeFromMember = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default._seatInfoFromMember, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.getSeatNo = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "tripHost",
      url: t.default.SeatNo,
      login: !0,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.getTkneByScanCode = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "appDomain",
      url: t.default.GetTkneByScanCode,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.geteBoardPass = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.GeteBoardPass, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.geteBoardPassFromMembers = function(e) {
  return new Promise((function(a, o) {
    var i = {};
    e || (e = {});
    var u = e.data || {};
    i.data = {}, i.data.data = u, i.service = "appDomain", i.path = t.default.geteBoardPassFormMembers, i.method = "POST", i.login = !0, n.default.request(i).then((function(t) {
      t && t.success ? a(t) : o(t)
    })).catch((function(t) {
      o(t)
    }))
  }))
}, exports.geteBoardPassStatus = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "appDomain",
      url: t.default.GeteBoardPassStatus,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.geteBoardPassXcx = function(e) {
  return new Promise((function(n) {
    wx.hnaRequest({
      service: "appDomain",
      url: t.default.GeteBoardPassXcx,
      data: e,
      method: "POST",
      success: function(t) {
        n(t)
      },
      fail: function(t) {
        n(t)
      }
    })
  }))
}, exports.reservationRetrieveByTk = function(n) {
  return new Promise((function(i, r) {
    n || (n = {}), n.path = t.default.reservationRetrieveByTk, n.method = "POST", n.login = !0;
    var s = o.default.aesDecrypt(a.profile.signCipherK, u.MD_K);
    n.data.ticketNo = o.default.aesEncrypt(n.data.ticketNo, s), e.default.request(n).then((function(t) {
      t && "1000" == t.code ? i(t) : r(t)
    })).catch((function(t) {
      r(t)
    }))
  }))
};
var t = i(require("./URLS")),
  e = (i(require("../../utils/CacheUtil")), i(require("../../utils/aireyeConnection"))),
  n = i(require("../../utils/appConnection")),
  a = (i(require("./umReqs")), require("../../utils/config.js")),
  o = i(require("../../utils/AESUtil"));
i(require("../../utils/loginUtils"));

function i(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var u = require("../../utils/constant");
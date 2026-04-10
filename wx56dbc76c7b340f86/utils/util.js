var e = require("../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../@babel/runtime/helpers/typeof"),
  n = require("../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../base/requests/commonReqs.js"),
  o = (i(require("../miniprogram_npm/vant-weapp/dialog/dialog.js")), require("./config.js"), i(require("./loginUtils"))),
  a = (i(require("../base/requests/umReqs")), require("./dateutil"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function s(e) {
  return (e = e.toString())[1] ? e : "0" + e
}

function u() {
  return (u = n(e().mark((function t(n, r, o, i) {
    var s, u, c;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          i || (s = new Date, u = a.DateUtil.getDateDetailObj(a.DateUtil.nextDay(s)), i = u.yyyy_MM_ddStr), c = "/subpackages/air/pages/flight/flightList?searchRequest=OW_" + n + "_" + r + "_0_0_" + i, wx.redirectTo({
            url: c
          });
        case 3:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function c() {
  return (c = n(e().mark((function t() {
    var n;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "https://ysxl.hnair.com/self-find/frontend/selfFind/indexH5", n = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent("https://ysxl.hnair.com/self-find/frontend/selfFind/indexH5"), wx.navigateTo({
            url: n
          });
        case 3:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function l() {
  return (l = n(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "/pages/common/pageH5/pageH5?shortLink=apply&isLogin=true", wx.navigateTo({
            url: "/pages/common/pageH5/pageH5?shortLink=apply&isLogin=true"
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function g() {
  return (g = n(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "/pages/common/pageH5/pageH5?shortLink=reimburse&isLogin=true", wx.navigateTo({
            url: "/pages/common/pageH5/pageH5?shortLink=reimburse&isLogin=true"
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function p() {
  return (p = n(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "/pages/common/pageH5/pageH5?shortLink=mallVip&isLogin=true", wx.navigateTo({
            url: "/pages/common/pageH5/pageH5?shortLink=mallVip&isLogin=true"
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function f() {
  return (f = n(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "/pages/common/pageH5/pageH5?shortLink=mobileCheckIn&title=手机选座&isLogin=true", wx.navigateTo({
            url: "/pages/common/pageH5/pageH5?shortLink=mobileCheckIn&title=手机选座&isLogin=true"
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function h() {
  return (h = n(e().mark((function t() {
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          "/pages/common/pageH5/pageH5?shortLink=flightChange&isLogin=true", wx.navigateTo({
            url: "/pages/common/pageH5/pageH5?shortLink=flightChange&isLogin=true"
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t)
  })))).apply(this, arguments)
}
Date.prototype.format = function(e) {
  var t = this,
    n = function(e, t) {
      t || (t = 2), e = new String(e);
      for (var n = 0, r = ""; n < t - e.length; n++) r += "0";
      return r + e
    };
  return e.replace(/"[^"]*"|'[^']*'|\b(?:d{1,4}|M{1,4}|yy(?:yy)?|([hHmstT])\1?|[lLZ])\b/g, (function(e) {
    switch (e) {
      case "d":
        return t.getDate();
      case "dd":
        return n(t.getDate());
      case "ddd":
        return ["Sun", "Mon", "Tue", "Wed", "Thr", "Fri", "Sat"][t.getDay()];
      case "dddd":
        return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][t.getDay()];
      case "M":
        return t.getMonth() + 1;
      case "MM":
        return n(t.getMonth() + 1);
      case "MMM":
        return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][t.getMonth()];
      case "MMMM":
        return ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][t.getMonth()];
      case "yy":
        return new String(t.getFullYear()).substr(2);
      case "yyyy":
        return t.getFullYear();
      case "h":
        return t.getHours() % 12 || 12;
      case "hh":
        return n(t.getHours() % 12 || 12);
      case "H":
        return t.getHours();
      case "HH":
        return n(t.getHours());
      case "m":
        return t.getMinutes();
      case "mm":
        return n(t.getMinutes());
      case "s":
        return t.getSeconds();
      case "ss":
        return n(t.getSeconds());
      case "l":
        return t.getMilliseconds();
      case "ll":
        return n(t.getMilliseconds());
      case "tt":
        return t.getHours() < 12 ? "am" : "pm";
      case "TT":
        return t.getHours() < 12 ? "AM" : "PM"
    }
  }))
};
var d = function(e, t) {
  if (e.length !== t.length) return !1;
  var n = new Set(e);
  return t.every((function(e) {
    return n.has(e)
  }))
};
module.exports = {
  debounce: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
      n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      r = null;
    return function() {
      var o = this,
        a = arguments;
      if (r && clearTimeout(r), n) {
        var i = !r;
        r = setTimeout((function() {
          r = null
        }), t), i && e.apply(o, a)
      } else r = setTimeout((function() {
        e.apply(o, a)
      }), t)
    }
  },
  bankStyleFormat: function(e) {
    return e.replace(/\s/g, "").replace(/(.{4})/g, "$1 ")
  },
  openFile: function(e, t) {
    wx.showLoading();
    var n = t.fileName,
      r = void 0 === n ? void 0 : n,
      o = t.type,
      a = void 0 === o ? void 0 : o,
      i = t.local,
      s = void 0 !== i && i,
      u = r ? r.split(".")[1] : void 0;
    u = a || u, s ? "png" === u || "jpg" === u || "image" === u ? wx.previewImage({
      urls: [e],
      success: function() {
        console.log("打开图片成功")
      },
      fail: function(e) {
        console.log("打开图片失败"), console.log(e)
      },
      complete: function() {
        wx.hideLoading()
      }
    }) : wx.openDocument({
      filePath: e,
      success: function() {
        console.log("打开文档成功")
      },
      fail: function(e) {
        console.log("打开文档失败"), console.log(e)
      },
      complete: function() {
        wx.hideLoading()
      }
    }) : wx.downloadFile({
      url: e,
      success: function(e) {
        "png" === u || "jpg" === u || "image" === u ? wx.previewImage({
          urls: [e.tempFilePath],
          success: function() {
            console.log("打开图片成功")
          },
          fail: function(e) {
            console.log("打开图片失败"), console.log(e)
          },
          complete: function() {
            wx.hideLoading()
          }
        }) : wx.openDocument({
          filePath: e.tempFilePath,
          success: function() {
            console.log("打开文档成功")
          },
          fail: function(e) {
            console.log("打开文档失败"), console.log(e)
          },
          complete: function() {
            wx.hideLoading()
          }
        })
      }
    })
  },
  showErrorMsg: function(e, t, n) {
    if (wx.hideToast(), t && t.length > 0) {
      var r = t.substr(0, t.length - 1);
      /(！)|(，)|(。)|(!)|(,)|(.)/.test(r) && (t = t.substr(0, t.length - 1))
    }
    wx.showToast({
      title: t,
      icon: "none",
      mask: !0,
      duration: 3e3
    })
  },
  showToast: function(e, t, n) {
    wx.hideToast(), wx.showToast({
      title: e,
      icon: t,
      mask: !0,
      duration: n
    })
  },
  showWarningToast: function(e, t) {
    wx.hideToast();
    var n = t || 3e3;
    wx.showToast({
      title: e,
      icon: "none",
      mask: !0,
      duration: n
    })
  },
  showErrorDialog: function(e, t) {
    var n = e.selectComponent("#error-dialog");
    null != n ? n.show({
      text: t,
      btns: {
        noBtn: {
          text: "确定",
          cbk: function() {}
        }
      }
    }) : console.log("showErrorDialog is missing...")
  },
  hideToast: function() {
    wx.hideToast()
  },
  formatTime: function(e) {
    var t = e.getFullYear(),
      n = e.getMonth() + 1,
      r = e.getDate(),
      o = e.getHours(),
      a = e.getMinutes(),
      i = e.getSeconds();
    return [t, n, r].map(s).join("/") + " " + [o, a, i].map(s).join(":")
  },
  getCurrentDate: function(e) {
    return [e.getFullYear(), e.getMonth() + 1, e.getDate()].map(s).join("-")
  },
  getCurrentMonth: function(e) {
    return e.getMonth() + 1 + "月"
  },
  getCurrentYear: function(e) {
    return e.getFullYear() + "年"
  },
  dateFormat: function(e, t) {
    return e.format(t)
  },
  getBirthdayByIdNo: function(e) {
    var t = "";
    return t = 15 == (e = e.replace(/\s/gi, "")).length ? (t = "19" + (t = e.substring(6, 12))).substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6) : (t = e.substring(6, 14)).substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6)
  },
  getAgeByIdNo: function(e) {
    var t = "";
    e = e.replace(/\s/gi, "");
    var n = new Date,
      r = n.getMonth() + 1,
      o = n.getDate();
    if (15 == e.length) {
      t = (t = "19" + (t = e.substring(6, 12))).substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6);
      var a = n.getFullYear() - t.substring(0, 4) - 1;
      return (t.substring(4, 6) < r || t.substring(4, 6) == r && t.substring(6) <= o) && a++, a < 18 ? "CHD" : "ADT"
    }
    return t = (t = e.substring(6, 14)).substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6), a = n.getFullYear() - t.substring(0, 4) - 1, (t.substring(4, 6) < r || t.substring(4, 6) == r && t.substring(6) <= o) && a++, a < 18 ? "CHD" : "ADT"
  },
  getGenderByIdNo: function(e) {
    return 15 == (e = e.replace(/\s/gi, "")).length ? e.slice(14, 15) % 2 ? "M" : "F" : e.slice(14, 17) % 2 ? "M" : "F"
  },
  getAgeByBirthday: function(e) {
    var t = e.match(/^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2})$/);
    if (null == t) return !1;
    var n = new Date(t[1], t[3] - 1, t[4]);
    return n.getFullYear() == t[1] && n.getMonth() + 1 == t[3] && n.getDate() == t[4] && (new Date).getFullYear() - t[1]
  },
  validateIdNo: function(e) {
    if (!/^(([1][1-5])|([2][1-3])|([3][1-7])|([4][1-6])|([5][0-4])|([6][1-5])|([7][1])|([8][1-2]))\d{4}(([1][9]\d{2})|([2]\d{3}))(([0][1-9])|([1][0-2]))(([0][1-9])|([1-2][0-9])|([3][0-1]))\d{3}[0-9xX]$/.test(e)) return !1;
    var t = e.substr(6, 4),
      n = e.substr(10, 2),
      r = e.substr(12, 2),
      o = Date.parse(n + "-" + r + "-" + t),
      a = Date.parse(new Date),
      i = new Date(t, n, 0).getDate();
    if (o > a || r > i) return !1;
    for (var s = new Array(7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2), u = new Array("1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"), c = e.split(""), l = 0, g = 0; g < 17; g++) l += parseInt(c[g]) * parseInt(s[g]);
    return c[17].toUpperCase() == u[l % 11].toUpperCase()
  },
  showLoading: function(e, t) {
    wx.hideToast(), wx.showToast({
      title: e,
      icon: "loading",
      mask: !0,
      duration: t
    })
  },
  countdown: function e(t) {
    var n = wx.getStorageSync("smscodeCountDown");
    if (n <= 0) n = 60, wx.setStorageSync("sendSmsVercodeFlg", "true"), t.setData({
      disabledColor: "color:#DF4A4D;border-color:#DF4A4D;",
      getSmsCode: "重新发送"
    });
    else setTimeout((function() {
      n--, wx.setStorageSync("smscodeCountDown", n), wx.setStorageSync("sendSmsVercodeFlg", "false"), t.setData({
        getSmsCode: n + "s",
        disabledColor: "color:#818181;border-color:#818181;"
      }), e(t)
    }), 1e3)
  },
  onH5Message: function(e) {
    if (e && e.detail) {
      getApp();
      (e.detail.data || []).forEach((function(e) {
        var t = e.type;
        e.data;
        switch (console.log("onH5Message"), console.log(e), t) {
          case "login":
            o.default.checkLoginStatus();
            break;
          case "logout":
            o.default.removeLoginStatus()
        }
      }))
    }
  },
  getUserInfo: function() {
    return getApp(), new Promise((function(e) {
      var t = o.default.getUserInfo();
      t && t.token ? (0, r.checkLogin)(t.token).then((function(n) {
        n && n.success ? e(t) : (o.default.removeLoginStatus(), e(null))
      })) : e(null)
    }))
  },
  getCustomMenuList: function(e, t, n, r) {
    var o = [];
    return e ? ((o = e.filter((function(e) {
      return n ? !(!e.type || e.type !== t || e.subtype !== n) : !(!e.type || e.type !== t)
    }))).forEach((function(e) {
      if ("localPage" === e.clickAction) e.link = e.link;
      else if ("other" === e.clickAction) e.link = e.link;
      else if ("h5ShortLink" === e.clickAction) {
        var t = e.link.split("#");
        e.link = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(t[0]) + "&title=" + e.name, t.length > 1 && (e.link = e.link + "&hash=" + t[1])
      } else "noPage" === e.clickAction ? e.link = "#" : e.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e.link) + "&title=" + e.name;
      e.isLogin && -1 != e.isLogin.indexOf("1") && "localPage" !== e.clickAction && "noPage" !== e.clickAction && (-1 != e.link.indexOf("?") ? e.link = e.link + "&isLogin=true" : e.link = e.link + "?isLogin=true")
    })), o) : o
  },
  formatObjParams: function(e) {
    if (e) {
      for (var t in e) console.log(t), e[t] || (e[t] = "--");
      return e
    }
  },
  rebookSameTrip: function(e, t, n, r) {
    return u.apply(this, arguments)
  },
  checkedBaggageLost: function() {
    return c.apply(this, arguments)
  },
  reclaimPoints: function() {
    return l.apply(this, arguments)
  },
  reimbursement: function() {
    return g.apply(this, arguments)
  },
  mallVip: function() {
    return p.apply(this, arguments)
  },
  checkIn: function() {
    return f.apply(this, arguments)
  },
  flightChange: function() {
    return h.apply(this, arguments)
  },
  getDiffDate: function(e, t) {
    return [e.getFullYear() - t, "01", "01"].map(s).join("-")
  },
  deepClone: function e(n) {
    if (null === n) return null;
    var r = Object.assign({}, n);
    return Object.keys(r).forEach((function(o) {
      return r[o] = "object" === t(n[o]) ? e(n[o]) : n[o]
    })), Array.isArray(n) ? (r.length = n.length, Array.from(r)) : r
  },
  toMaskCertNo: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
    if (e && e.length > 8) {
      for (var t = e.length, n = e.slice(0, 3), r = e.slice(t - 4, t), o = "", a = 0; a < t - 7; a++) o += "*";
      return "".concat(n).concat(o).concat(r)
    }
    return e
  },
  toMaskPhone: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
    return e ? 11 == e.length ? e.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2") : "".concat(e.slice(0, -4), "****") : e
  },
  toMaskCode: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
    return e && e.length > 4 ? "".concat(e.slice(0, -4), "****") : e
  },
  getCabinsText: function(e, t) {
    if (!e) return "";
    return ["C", "D", "Z", "I", "R", "J"].indexOf(e.toUpperCase()) > -1 ? "HU" == t || "CN" == t || "hu" == t || "cn" == t ? "公务舱" : "经济舱" : ["W"].indexOf(e.toUpperCase()) > -1 && ("HU" == t || "CN" == t || "hu" == t || "cn" == t) ? "超级经济舱" : "经济舱"
  },
  FormatReissueFeeDesc: function(e, t) {
    for (var n = /<a([\s]+|[\s]+[^<>]+[\s]+)href=(\"([^<>"\']*)\"|\'([^<>"\']*)\')[^<>]*>/gi, r = /<a\b[^>]*>(.*?)<\/a>/g, o = t.toLowerCase().match(n) || [], a = 0; a < o.length; a++) o[a].toLowerCase().match(n);
    e.urlStr = RegExp.$3 || "";
    var i = t.match(r);
    i && i.length > 0 && (e.urlText = i[0].replace(r, "$1")), e.reissueFeeDesc = t.replace(r, "")
  },
  checkObjectArrayEquality: function(e) {
    var t = Object.keys(e);
    if (t.length < 2) return !0;
    for (var n = e[t[0]], r = n.length, o = 0, a = t; o < a.length; o++) {
      if (e[a[o]].length !== r) return !1
    }
    for (var i = 1; i < t.length; i++)
      if (!d(n, e[t[i]])) return !1;
    return !0
  },
  getAirCompanyName: function(e) {
    return "HU" == e.toUpperCase() ? "海南航空" : "PN" == e.toUpperCase() ? "西部航空" : "GX" == e.toUpperCase() ? "北部湾航空" : "JD" == e.toUpperCase() ? "首都航空" : "9H" == e.toUpperCase() ? "长安航空" : "8L" == e.toUpperCase() ? "祥鹏航空" : "GS" == e.toUpperCase() ? "天津航空" : "UQ" == e.toUpperCase() ? "乌鲁木齐航空" : "Y8" == e.toUpperCase() ? "金鹏航空" : "FU" == e.toUpperCase() ? "福州航空" : "CN" == e.toUpperCase() ? "大新华航空" : "海南航空"
  },
  getAirHotline: function(e) {
    return "HU" == e.toUpperCase() ? "95339" : "PN" == e.toUpperCase() ? "95373" : "GX" == e.toUpperCase() ? "95370" : "JD" == e.toUpperCase() ? "95375" : "9H" == e.toUpperCase() ? "95071199" : "8L" == e.toUpperCase() ? "95326" : "GS" == e.toUpperCase() ? "95350" : "UQ" == e.toUpperCase() ? "95334" : "Y8" == e.toUpperCase() ? "95071888" : "FU" == e.toUpperCase() ? "95071666" : (e.toUpperCase(), "95339")
  },
  arraysEqualIgnoringOrder: d
};
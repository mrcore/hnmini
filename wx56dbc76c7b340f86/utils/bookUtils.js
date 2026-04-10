Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("./dateutil"),
  e = a(require("../base/models/countryData")),
  r = a(require("../utils/locationUtils")),
  n = a(require("vant-weapp/toast/toast"));

function a(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var i = require("./constant"),
  u = {
    idNoValidate: function(t) {
      var e, r, n = t.toUpperCase();
      if (!/(^\d{15}$)|(^\d{17}([0-9]|X)$)/.test(n)) return !1;
      if (15 == (e = n.length)) {
        r = /^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/i;
        var a = n.match(r);
        return (i = new Date("19" + a[2] + "/" + a[3] + "/" + a[4])).getYear() == Number(a[2]) && i.getMonth() + 1 == Number(a[3]) && i.getDate() == Number(a[4])
      }
      if (18 == e) {
        r = /^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/i;
        var i;
        a = n.match(r);
        if ((i = new Date(a[2] + "/" + a[3] + "/" + a[4])).getFullYear() == Number(a[2]) && i.getMonth() + 1 == Number(a[3]) && i.getDate() == Number(a[4])) {
          var u, o = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2],
            l = 0;
          for (u = 0; u < 17; u++) l += n.substr(u, 1) * o[u];
          return ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"][l % 11] == n.substr(17, 1)
        }
        return !1
      }
      return !1
    },
    getBirthdayFromIdNo: function(t) {
      if (t) {
        var e, r, n, a, i = null;
        return i = 15 === t.length ? /^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/i : /^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/i, r = (e = t.match(i))[2], n = e[3], a = e[4], 2 == r.length && (r = "19" + r), r + "-" + n + "-" + a
      }
    },
    passportValidate: function(t, e) {
      if ("CN" == e) return /^[\da-hj-np-zA-HJ-NP-Z]{2}[\d]{4,13}$/.test(t);
      return /^[\da-zA-Z]{6,15}$/.test(t) && /\d+/.test(t)
    },
    pridValidate: function(t) {
      return /^[A-Za-z]{3}[0-9]{6}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])[0-9]{2}$/.test(t)
    },
    pwdValidate: function(t) {
      var e = t.length;
      if (e < 4 || e > 20) return !1;
      return /^[\da-zA-Z]+$/.test(t) && /\d+/.test(t)
    },
    hmtValidate: function(t) {
      if (18 != t.length) return !1;
      return /^[0-9]{14}[\da-zA-Z]{4}$/.test(t)
    },
    twAndRpValidate: function(t) {
      var e = t.length;
      if (e < 5 || e > 15) return !1;
      return /^[\da-zA-Z]+$/.test(t) && /\d+/.test(t)
    },
    otherIdNoValidate: function(t) {
      var e = t.length;
      if (e < 5 || e > 15) return !1;
      return /^[\da-zA-Z]+$/.test(t)
    },
    getGenderFromIdNo: function(t) {
      if (18 === t.length) {
        if (t.charAt(16) >= "0" && t.charAt(16) <= "9") return parseInt(t.charAt(16)) % 2 == 0 ? "F" : "M"
      } else if (15 === t.length && t.substr(14) >= "0" && t.substr(14) <= "9") return parseInt(t.charAt(14) % 2 == 0) ? "F" : "M"
    },
    getPassengerTypeFromBirthday: function(e, r) {
      if (e) {
        var n = t.DateUtil.getAge(e, r);
        return n < 2 ? "INF" : n >= 2 && n < 12 ? "CNN" : "ADT"
      }
    },
    getPassengerAgeFromBirthday: function(e, r) {
      return t.DateUtil.getAge(e, r)
    },
    getPassengerTypeNameByCode: function(t) {
      return "ADT" == t ? "成人" : "CHD" == t || "CNN" == t ? "儿童" : "INF" == t ? "婴儿" : void 0
    },
    validatePassengerName: function(t, e, r, n) {
      function a(t) {
        for (var e = 0, r = 0; r < t.length; r++) {
          e += t.charCodeAt(r) > 255 ? 1 : .5
        }
        return Math.ceil(e)
      }
      var i = {
          null: "请输入",
          len: "您输入的{text}过长或过短，请重新输入",
          rule: "有误，请阅读填写说明后重新输入",
          cnpy: "中文姓名的生僻字如使用拼音代替，则生僻字后的汉字需都用拼音",
          cnlen: "中文姓/中文名长度分别为1-11个汉字，姓名总长度不超过15个汉字，姓名中的拼音或英文字符，每两个字符视为一个汉字",
          enlen: "英文姓/英文名长度分别为1-48个拼音或英文字符，姓名总长度不超过49个字符"
        },
        u = "last" == n ? t : e,
        o = 0,
        l = 0,
        s = null,
        d = "",
        f = /[a-zA-Z]+/,
        c = !1;
      if (r ? (s = /^[\u4e00-\u9fa5]*[a-zA-Z]*$/, "first" == n && f.test(t) && (c = !0, s = /^[a-zA-Z]*$/), o = a(u.trim()), l = a(e.trim()) + a(t.trim()), d = "last" == n ? "中文姓" : "中文名") : (s = /^(?!.*(?:CHD|INF))[a-zA-Z]{1,53}$/i, o = u.trim().length, l = e.trim().length + t.trim().length, d = "last" == n ? "英文姓" : "英文名"), null == u || !u.trim()) return {
        valid: !1,
        msg: i.null + d,
        showType: "toast"
      };
      if (o < 1 || o > (r ? 11 : 48)) return {
        valid: !1,
        msg: i.len.replace(/\{text\}/g, d),
        showType: "toast"
      };
      if (t && e && l > (r ? 15 : 49)) return {
        valid: !1,
        msg: i[r ? "cnlen" : "enlen"],
        showType: "toast"
      };
      return s.test(u) ? {
        valid: !0,
        isLongName: r && l > 12
      } : (r && !c && (c = f.test(u)), {
        valid: !1,
        msg: c ? i.cnpy : d + i.rule,
        showType: c ? "modal" : "toast"
      })
    },
    validateNameAndShow: function(t, e, r, a) {
      var i = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
        o = u.validatePassengerName(t, e, r, a);
      return i ? !!o.valid || ("modal" === o.showType ? wx.showModal({
        content: o.msg,
        showCancel: !1,
        confirmText: "我知道了",
        confirmColor: "#DF4A4D"
      }) : (0, n.default)({
        duration: 3e3,
        forbidClick: !0,
        message: o.msg
      }), !1) : o.valid
    },
    memberIdValidate: function(t) {
      return /^[1-9][0-9]{9}$/.test(t)
    },
    mobileValidate: function(t) {
      return /^1[0-9]{10}$/.test(t)
    },
    emailValidate: function(t) {
      if (t.length > 30) return !1;
      return /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@([A-Za-z\d]+[-.])+[A-Za-z\d]{2,4}$/.test(t)
    },
    provinceValidate: function(t) {
      if (t.replace(/\s*/g, "").length < 1) return !1;
      return /^[A-Za-z\s]{1,25}$/.test(t)
    },
    cityValidate: function(t) {
      if (t.replace(/\s*/g, "").length < 1) return !1;
      return /^[A-Za-z\s]{1,25}$/.test(t)
    },
    streetValidate: function(t) {
      if (t.replace(/\s*/g, "").length < 1) return !1;
      return /^(?!^[0-9]*$)^([A-Za-z0-9\s]{2,30}$)/.test(t)
    },
    cdcTelValidate: function(t) {
      if (t.replace(/\s*/g, "").length < 1) return !1;
      return /^[0-9]{5,30}$/.test(t)
    },
    cdcPostcodeValidate: function(t) {
      if (t.replace(/\s*/g, "").length < 1) return !1;
      return /^[0-9]{4,9}$/.test(t)
    },
    uuid: function() {
      for (var t = [], e = 0; e < 36; e++) t[e] = "0123456789abcdef".substr(Math.floor(16 * Math.random()), 1);
      return t[14] = "4", t[19] = "0123456789abcdef".substr(3 & t[19] | 8, 1), t[8] = t[13] = t[18] = t[23] = "-", t.join("")
    },
    getAirportByCode: function(t) {
      var e = i.AIRPORT_LIST_DATA_CACHE_KEY,
        n = wx.getStorageSync(e);
      if (!n || !n.airportList) return r.default.getAirportListData(), null;
      for (var a = 0; a < n.airportList.length; ++a)
        if (n.airportList[a].code == t && 0 != n.airportList[a].siteType) return n.airportList[a];
      return null
    },
    getCountryByCode: function(t) {
      if (e.default)
        for (var r = 0; r < e.default.length; ++r)
          if (e.default[r].code && t && e.default[r].code.toUpperCase() == t.toUpperCase()) return e.default[r];
      return null
    },
    idNoMask: function(t) {
      for (var e = "", r = 0; r < 3 && r < t.length; ++r) e += t[r];
      for (var n = 3; n < t.length - 2; ++n) e += "*";
      for (var a = 3 < t.length - 2 ? t.length - 2 : 3; a < t.length; ++a) e += t[a];
      return e
    },
    cidMask: function(t) {
      for (var e = "", r = 0; r < 4 && r < t.length; ++r) e += t[r];
      e += " ";
      for (var n = 4; n < t.length - 2; ++n) e += "*";
      e += " ";
      for (var a = 4 < t.length - 2 ? t.length - 2 : 4; a < t.length; ++a) e += t[a];
      return e
    },
    mobileMask: function(t) {
      for (var e = "", r = 0; r < 3 && r < t.length; ++r) e += t[r];
      for (var n = 3; n < t.length - 4; ++n) e += "*";
      for (var a = 3 < t.length - 4 ? t.length - 4 : 3; a < t.length; ++a) e += t[a];
      return e
    },
    emailMask: function(t) {
      if (!t || "string" != typeof t) return "";
      var e = t.split("@");
      if (2 !== e.length || !e[0] || !e[1]) return t;
      var r = e[0],
        n = e[1];
      if (r.length <= 2) return t;
      var a = r.charAt(0),
        i = r.charAt(r.length - 1),
        u = r.length - 2,
        o = "*".repeat(u);
      return "".concat(a).concat(o).concat(i, "@").concat(n)
    },
    isGangAoAirport: function(t) {
      return "HKG" == t || "MFM" == t
    },
    isTpeAirport: function(t) {
      return "TPE" == t || "KHH" == t || "TSA" == t
    },
    isGangAoCardType: function(t) {
      return "Permit" == t || "PP" == t || "Reentry Permit" == t
    },
    isTpeCardType: function(t) {
      return "PP" == t || "TWCompatriots" == t || "TW Entry Permit" == t
    },
    isNoGangAoTpeCardType: function(t, e) {
      if (e) {
        if ("PP" == t) return !0
      } else if (-1 == ["Permit", "TW Entry Permit"].indexOf(t)) return !0;
      return !1
    },
    getPassengerTypeTabs: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = {
          ADT: "成人",
          CHD: "儿童",
          INF: "婴儿"
        },
        r = ["ADT", "CHD", "INF"],
        n = Array.isArray(t) ? t.map((function(t) {
          return null == t ? void 0 : t.travelerType
        })).filter(Boolean) : [],
        a = new Set(n);
      return r.filter((function(t) {
        return a.has(t)
      })).map((function(t) {
        return {
          title: e[t],
          type: t
        }
      }))
    }
  },
  o = u;
exports.default = o;
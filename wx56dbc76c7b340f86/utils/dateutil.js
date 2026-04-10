var e, t = require("../@babel/runtime/helpers/defineProperty"),
  n = (r(require("./lunar")), r(require("../utils/appConnection")));

function r(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var a = (t(e = {
  dateFormat: function(e, t) {
    return e.format(t)
  },
  dateFormatToCn: function(e, t) {
    var n = e.split(t);
    return n[0] + "年" + n[1] + "月" + n[2] + "日"
  },
  dateFormatToMonthDay: function(e, t) {
    var n = e.split(t);
    return n[1] < 10 && n[1].length > 1 && (n[1] = n[1].slice(1)), n[1] + "月" + n[2] + "日"
  },
  StringToDateNew: function(e, t) {
    var n, r = Date.parse(e),
      a = new Date(r);
    return t = t || "-", isNaN(a) && (n = e.replace(/-/g, t), a = new Date(n)), a
  },
  StringToDate: function(e) {
    var t, n = Date.parse(e),
      r = new Date(n);
    return isNaN(r) && (t = e.replace(/-/g, "/"), r = new Date(t)), r
  },
  formatMonthAndYear: function(e) {
    var t = e.getFullYear(),
      n = e.getMonth() + 1;
    return n < 10 && (n = "0" + n), n + "月 " + t + "年"
  },
  formatMonthAndDayAndYear: function(e) {
    var t = e.getFullYear(),
      n = e.getMonth() + 1,
      r = e.getDate();
    return n < 10 && (n = "0" + n), r < 10 && (r = "0" + r), n + "月 " + r + "日 " + t + "年"
  },
  formatDayAndWeek: function(e, t) {
    var n = 24 * t * 60 * 60 * 1e3;
    e = new Date(e.getTime() + n);
    var r = "周" + new Array("日", "一", "二", "三", "四", "五", "六")[e.getDay()],
      a = e.getDate() + "日";
    return a < 10 && (a = "0" + month), a + " " + r
  },
  beforeNDay: function(e, t, n) {
    var r = 24 * t * 60 * 60 * 1e3,
      a = new Date(e).getTime() - r,
      i = new Date(a);
    return i = this.dateFormat(i, n)
  },
  nextNDay: function(e, t, n) {
    var r = 24 * t * 60 * 60 * 1e3,
      a = new Date(e),
      i = a.getTime() + 6e4 * a.getTimezoneOffset() + r,
      u = new Date(i);
    return u = this.dateFormat(u, n)
  },
  addDay: function(e, t) {
    return e.setUTCDate(e.getUTCDate() + t), e
  },
  addYear: function(e, t) {
    return e.setFullYear(e.getFullYear() + t), e
  },
  addMinutes: function(e, t) {
    return e.setMinutes(e.getMinutes() + t), e
  },
  nextDay: function(e) {
    var t = new Date(e.getTime());
    return t.setUTCDate(e.getUTCDate() + 1), t
  },
  preDay: function(e) {
    var t = new Date(e.getTime());
    return t.setUTCDate(e.getUTCDate() - 1), t
  },
  nextDayString: function(e) {
    var t = this.StringToDate(e);
    return t.setUTCDate(t.getUTCDate() + 1), t = this.dateFormat(t, "yyyy-MM-dd")
  },
  preDayString: function(e) {
    var t = this.StringToDate(e);
    return t.setUTCDate(t.getUTCDate() - 1), t = this.dateFormat(t, "yyyy-MM-dd")
  },
  DateDiff: function(e, t, n) {
    try {
      return (this.StringToDate(e).getTime() - this.StringToDate(t).getTime()) / 864e5
    } catch (e) {
      return !1
    }
  },
  DateDiffNew: function(e, t) {
    try {
      var n = new RegExp("-", "g");
      return e = e.replace(n, "/"), t = t.replace(n, "/"), (new Date(e).getTime() - new Date(t).getTime()) / 864e5
    } catch (e) {
      return !1
    }
  },
  MinDiff: function(e, t) {
    try {
      var n = new RegExp("-", "g");
      e = e.replace(n, "/"), t = t.replace(n, "/");
      var r = new Date(e).getTime();
      return (new Date(t).getTime() - r) / 6e4
    } catch (e) {
      return !1
    }
  },
  secondsBeforeNowTime: function(e) {
    return (e.getTime() - (new Date).getTime()) / 1e3
  },
  MinDiffLocal: function(e) {
    try {
      var t = new RegExp("-", "g");
      e = e.replace(t, "/");
      var n = new Date(e),
        r = n.getTime();
      return ((new Date).getTime() - r) / 6e4 + n.getTimezoneOffset()
    } catch (e) {
      return !1
    }
  },
  getDateByOffset: function(e) {
    var t = new Date,
      n = t.getTime(),
      r = 6e4 * t.getTimezoneOffset();
    return new Date(n + r + 36e5 * e)
  },
  getWeekDay: function(e) {
    return this.StringToDate(e).getDay()
  },
  getDayOfMonth: function(e, t) {
    return void 0 === e && (e = (new Date).getFullYear()), void 0 === t && (t = (new Date).getMonth()), new Array(31, e % 4 == 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31)[t]
  },
  getNextMonth: function(e) {
    void 0 === e && (e = new Date);
    var t = 11 == e.getMonth() ? e.getFullYear() + 1 : e.getFullYear(),
      n = 11 == e.getMonth() ? 0 : e.getMonth() + 1;
    return new Date(t, n)
  },
  monthEN_ZHExchange: function(e) {
    var t = "一";
    switch (e) {
      case 1:
        t = "一";
        break;
      case 2:
        t = "二";
        break;
      case 3:
        t = "三";
        break;
      case 4:
        t = "四";
        break;
      case 5:
        t = "五";
        break;
      case 6:
        t = "六";
        break;
      case 7:
        t = "七";
        break;
      case 8:
        t = "八";
        break;
      case 9:
        t = "九";
        break;
      case 10:
        t = "十";
        break;
      case 11:
        t = "十一";
        break;
      case 12:
        t = "十二";
        break;
      default:
        t = "一"
    }
    return t
  },
  getMonthDays: function(e, t) {
    var n = 30;
    return 2 == e ? n = t % 4 == 0 ? 29 : 28 : 1 != e && 3 != e && 5 != e && 7 != e && 8 != e && 10 != e && 12 != e || (n = 31), n
  },
  getWeekDayCN: function(e) {
    var t = "周一";
    switch (e) {
      case 1:
        t = "周一";
        break;
      case 2:
        t = "周二";
        break;
      case 3:
        t = "周三";
        break;
      case 4:
        t = "周四";
        break;
      case 5:
        t = "周五";
        break;
      case 6:
        t = "周六";
        break;
      case 0:
        t = "周日"
    }
    return t
  },
  splitDateString: function(e, t) {
    var n = {};
    if (e) {
      var r = e.split("-");
      return n.year = r[0], t ? (r[1].length > 1 && "0" == r[1].substring(0, 1) ? n.month = r[1].substring(1, 2) : n.month = r[1], r[2].length > 1 && "0" == r[2].substring(0, 1) ? n.day = r[2].substring(1, 2) : n.day = r[2]) : (n.month = r[1], n.day = r[2]), n
    }
    return n
  },
  formatHMstr: function(e, t) {
    var n = e.split(":");
    return t || (t = "{0}h{1}m"), t.format(n[0], n[1])
  },
  isSameDay: function(e, t) {
    return e.getFullYear() == t.getFullYear() && e.getMonth() == t.getMonth() && e.getDate() == t.getDate()
  },
  isYMDDate: function(e) {
    var t = e.split("-");
    return 3 == t.length && parseInt(t[1]) <= 12 && parseInt(t[2]) <= 31
  },
  stringToTime: function(e) {
    if (e && this.isYMDDate(e)) {
      var t = e.replace(new RegExp("-", "g"), "/");
      return new Date(t).getTime()
    }
  },
  getDate: function(e) {
    if (!e) return !1;
    this.d = function(e) {
      return e < 10 ? "0" + e : "" + e
    };
    var t = new Date(e);
    return t.getFullYear() + "-" + this.d(t.getMonth() + 1) + "-" + this.d(t.getDate())
  },
  getTime: function(e) {
    if (!e) return !1;
    var t = e.replace(new RegExp("-", "g"), "/");
    return new Date(t).getTime()
  },
  timeFomateInt: function(e) {
    if ("string" != typeof e) return e;
    var t = e.split("-"),
      n = "";
    return t.forEach((function(e) {
      n += e
    })), parseInt(n, 10)
  },
  timeFromInt: function(e) {
    if (e) {
      if (/[-]+/.test(e)) return e;
      var t = e.toString();
      return t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6, 8)
    }
  },
  getMonthDifference: function(e, t) {
    if (e && t) {
      t += "";
      var n = (e += "").substr(0, 4),
        r = t.substr(0, 4),
        a = e.substr(4, 2),
        i = t.substr(4, 2),
        u = e.substr(6, 2),
        s = 12 * (r - n) + (i - a),
        o = t.substr(6, 2) - u;
      return o > 0 ? s += 1 : o < 0 && (s -= 1), s
    }
  },
  getDynamicMonthDifference: function(e, t) {
    var n = e.substr(0, 4),
      r = t.substr(0, 4),
      a = e.substr(4, 2);
    return 12 * (r - n) + (t.substr(4, 2) - a)
  },
  addMonth: function(e) {
    return null == e && (e = new Date), e.setDate(e.getDate() + 30), e
  },
  isCurrentIn: function(e, t) {
    var n = new Date(e),
      r = new Date(t),
      a = (new Date).getTime();
    return a >= n && a <= r
  },
  isCurrentBefore: function(e, t) {
    var n = new Date(e);
    return n.setHours(n.getHours() + t), (new Date).getTime() <= n
  },
  isCurrentAfter: function(e, t) {
    var n = new Date(e);
    return n.setHours(n.getHours() + t), (new Date).getTime() >= n
  },
  isWithinOneDay: function(e) {
    var t = (new Date).getTime(),
      n = new Date(e).getTime();
    return t >= n - 864e5 && t <= n - 18e5
  },
  isWithinHalfAnHour: function(e) {
    var t = (new Date).getTime(),
      n = new Date(e).getTime();
    return t >= n - 18e5 && t <= n
  },
  solarHoliday: {
    "0101": "元旦",
    "0214": "情人节",
    "0308": "妇女节",
    "0501": "劳动节",
    "0504": "青年节",
    "0601": "儿童节",
    "0801": "建军节",
    "0910": "教师节",
    1001: "国庆节",
    1224: "平安夜",
    1225: "圣诞节"
  },
  lunarHoliday: {
    "0505": "端午节",
    "0815": "中秋节",
    "0101": "春节",
    "0115": "元宵节"
  },
  getMonthCalandar: function(e, t, n, r) {
    for (var a = new Date(e, t, 0), i = a.getDate(), u = [], s = t > 9 ? t + "" : "0" + t, o = new Date, g = n || o.getFullYear() + (o.getMonth() > 8 ? o.getMonth() + 1 + "" : "0" + (o.getMonth() + 1)) + (o.getDate() > 9 ? o.getDate() : "0" + o.getDate()), D = new Date(o.getFullYear() + 1, o.getMonth(), o.getDate() - 1), f = r || D.getFullYear() + (D.getMonth() > 8 ? D.getMonth() + 1 + "" : "0" + (D.getMonth() + 1)) + (D.getDate() > 9 ? D.getDate() : "0" + D.getDate()), c = 1; c <= i; ++c) {
      for (var l = c > 9 ? c + "" : "0" + c, h = {
          date: e + s + l,
          year: e,
          month: t,
          day: c,
          dayOfWeek: (a = new Date(e, t - 1, c)).getDay(),
          disabled: e + s + l < g || e + s + l > f
        }, d = 0; d < this.festivalList.length; d++)
        if (this.festivalList[d] && this.festivalList[d].day && (this.festivalList[d].day == h.date || this.festivalList[d].day == h.date.substring(4, 8))) {
          this.festivalList[d].name && (h.speicalDesc = this.festivalList[d].name);
          break
        } u.push(h)
    }
    return u
  },
  getFestivalInfo: function() {
    var e = this;
    return new Promise((function(t, r) {
      e.festivalList = [];
      var a = {
        data: {}
      };
      a.data.data = {}, a.path = "/webservice/v1/common/calendar/festival", a.method = "POST", a.service = "reqDomain", n.default.request(a).then((function(n) {
        e.festivalList = n.data.festivalList, t()
      })).catch((function(e) {
        console.log("获取节假日接口失败：", e), r()
      }))
    }))
  },
  dateToStr: function(e) {
    var t = e.getFullYear(),
      n = e.getMonth() + 1,
      r = e.getDate();
    return t + "" + (n = n > 9 ? n : "0" + n) + (r = r > 9 ? r : "0" + r)
  },
  dateTo_yyyy_MM_dd_Str: function(e) {
    var t = e.getFullYear(),
      n = e.getMonth() + 1,
      r = e.getDate();
    return t + "-" + (n = n > 9 ? n : "0" + n) + "-" + (r = r > 9 ? r : "0" + r)
  },
  dateTo_MM_dd_Str: function(e) {
    var t = e.getMonth() + 1,
      n = e.getDate();
    return (t = t > 9 ? t : "0" + t) + "-" + (n = n > 9 ? n : "0" + n)
  },
  getDateDetailObj: function(e) {
    return {
      MMddStr: this.dateTo_MM_dd_Str(e),
      yyyyMMddStr: this.dateToStr(e),
      yyyy_MM_ddStr: this.dateTo_yyyy_MM_dd_Str(e),
      year: e.getFullYear(),
      month: e.getMonth() + 1,
      day: e.getDate(),
      dayOfWeek: e.getDay(),
      dayOfWeekCn: this.getWeekDayCN(e.getDay())
    }
  },
  strToDate: function(e, t) {
    var n, r = Date.parse(e),
      a = new Date(r);
    return t = t || "-", isNaN(a) && (n = DateStr.replace(/-/g, t), a = new Date(n)), new Date(a.getTime() + 6e4 * a.getTimezoneOffset())
  },
  convertMinsToTimeDesc: function(e, t) {
    var n = parseInt(e / 1440);
    e -= 24 * n * 60;
    var r = parseInt(e / 60),
      a = "";
    return n > 0 && (a += t ? n + "d" : n + "天"), r > 0 && (a += t ? r + "h" : r + "小时"), (e -= 60 * r) > 0 && (a += t ? e + "m" : e + "分"), a
  },
  convertMinsToHoursDesc: function(e, t) {
    var n = parseInt(e / 60),
      r = "";
    return n > 0 && (r += t ? n + "h" : n + "小时"), (e -= 60 * n) > 0 && (r += t ? e + "m" : e + "分"), r
  },
  getWeekDayCnByDateStr: function(e) {
    var t = this.strToDate(e);
    return this.getWeekDayCN(t.getDay())
  },
  getAge: function(e, t) {
    if (!t) {
      var n = new Date;
      t = this.dateTo_yyyy_MM_dd_Str(n)
    }
    var r = parseFloat(e.substr(0, 4)),
      a = e.substr(4),
      i = parseFloat(t.substr(0, 4)) - r;
    return t.substr(4) < a && i--, i < 0 && (i = 0), i
  }
}, "addMonth", (function(e, t) {
  var n = e.getFullYear(),
    r = e.getMonth(),
    a = n,
    i = r;
  r + t > 11 ? (a = n + 1, i = parseInt(r + t) - 12) : i = e.getMonth() + t;
  var u = this.daysInMonth(a, i),
    s = e.getDate();
  return s > u && (s = u), new Date(a, i, s)
})), t(e, "daysInMonth", (function(e, t) {
  return 1 == t ? e % 4 == 0 && e % 100 != 0 ? 29 : 28 : t <= 6 && t % 2 == 0 || t > 6 && t % 2 == 1 ? 31 : 30
})), t(e, "isDateBeforeNow", (function(e, t, n) {
  if (e && 20 == e.length || n) {
    var r = e.substr(0, t || 16);
    if ("前" == e.substr(e.length - 1, 1)) return new Date(r.replaceAll("-", "/")).getTime() <= (new Date).getTime()
  }
  return !1
})), t(e, "formatMinute", (function(e) {
  var t = 1440,
    n = 0,
    r = 0,
    a = 0;
  return (e = parseInt(e, 10)) >= t && (e -= (n = Math.floor(e / t)) * t), e >= 60 && (e -= 60 * (r = Math.floor(e / 60))), e && (a = e), (n ? n + "天" : "") + (r ? r + "小时" : "") + (a ? a + "分钟" : "")
})), t(e, "getDetailToDate", (function(e) {
  var t = e + "";
  return t.slice(0, 4) + "-" + t.slice(4, 6) + "-" + t.slice(6, 8)
})), t(e, "dateCalculation", (function(e) {
  var t = (new Date).getTime() + 24 * e * 36e5;
  return this.dateToStr(new Date(t))
})), t(e, "isTimeBetween0And6", (function(e) {
  var t = e.match(/^(\d{2}):(\d{2})$/);
  return console.log("######### parts parts ===", t), !!t && (60 * +t[1] + +t[2]) / 60 <= 6
})), e);
module.exports.DateUtil = a;
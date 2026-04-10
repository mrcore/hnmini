Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.AircraftQuery = function(t) {
  return d(e.default.MicroGetAircraftQuery, t, !1, !1, !0, !1)
}, exports.concernAdd = function(i) {
  r.default.getUserInfo().user;
  var n = {
    mobileType: "AD",
    flightNo: i.flightNo,
    depDate: i.flightDate,
    arrDate: i.arrDate,
    depTime: i.std ? i.std : "00:00",
    arrTime: i.sta ? i.sta : "00:00",
    orgCode: i.depCode,
    dstCode: i.arrCode,
    currentDate: t.DateUtil.getDateDetailObj(new Date).yyyyMMddStr,
    isInter: "false",
    isStopOver: i.isStopOver
  };
  return d(e.default.MicroConcernAdd, n, !0, !0)
}, exports.concernCancel = function(r) {
  var i = {
    flightId: r.flightId,
    flightNo: r.flightNo,
    depDate: r.flightDate,
    currentDate: t.DateUtil.getDateDetailObj(new Date).yyyyMMddStr
  };
  return d(e.default.MicroConcernCancel, i, !0, !0)
}, exports.detailNew = function(t) {
  return d(e.default.MicroDetailNew, t, !1, !1, !1, !0)
}, exports.getAcTypeInfo = function(t) {
  return d(e.default.MicroGetAcTypeInfo, t, !1, !1, !0)
}, exports.getAirlineRoute = function(t) {
  return d(e.default.MicroGetAirlineRoute, t)
}, exports.getAirportInfo = function(t) {
  return d(e.default.MicroGetAirportInfo, t)
}, exports.getCateringInfo = function(t) {
  return d(e.default.MicroGetCateringInfo, t)
}, exports.getCheckInTable = function(t, r) {
  return r ? d(e.default.MicroCheckInTable, t, !1, !1, !1, !1, "POST", !0) : d(e.default.MicroCheckInTable, t)
}, exports.getConcernQueryList = function() {
  var r = {
    currentDate: t.DateUtil.getDateDetailObj(new Date).yyyyMMddStr
  };
  return d(e.default.MicroConcernQuery, r, !0)
}, exports.getDetailBeforeFlight = function(t) {
  return d(e.default.MicroDetailBeforeFlight, t, !1, !1, !0)
}, exports.getDetailMile = function(t) {
  return d(e.default.MicroQueryRangeAbility, t)
}, exports.getDetailWeather = function(t) {
  return d(e.default.MicroDetailWeather, t)
}, exports.getDynamicList = function(t) {
  return d(e.default.MicroDynamicList, t, !1, !1, !1, !0)
}, exports.getDynamicListForOrder = function(t) {
  return d(e.default.dynamicListForOrder, t, !1, !1, !1, !0, "POST", !0)
}, exports.getDynamicTime = function() {
  return d(e.default.MicroGetDynamicTime)
}, exports.getFlightNotices = function(t) {
  return d(e.default.MicroGetFlightNotices, t)
}, exports.getHistoryRate = function(t, r) {
  return r ? d(e.default.MicroGetFltRate, t, !1, !1, !1, !1, "POST", !0) : d(e.default.MicroGetFltRate, t)
}, exports.getNetWorkInfo = function(t) {
  return d(e.default.MicroGetNetWorkInfo, t)
}, exports.getNetwork = function(t) {
  return d(e.default.MicroGetNetwork, t)
}, exports.getParseBordInfo = function(t) {
  var r = o.default.aesDecrypt(u.profile.signCipherK, a.default.MD_K);
  return t.bordInfo = o.default.aesEncrypt(t.bordInfo, r), d(e.default.ParseBordInfo, t, !1, !1, !0)
}, exports.getTkneByScanCode = function(t) {
  return d(e.default.GetTkneByScanCode, t)
}, exports.geteBoardPassStatus = function(t) {
  return d(e.default.GeteBoardPassStatus, t, !1, !1, !0)
}, exports.geteBoardPassXcx = function(t) {
  return d(e.default.GeteBoardPassXcx, t, !1, !1, !0)
}, require("../../@babel/runtime/helpers/Arrayincludes");
var e = l(require("./URLS")),
  t = require("../../utils/dateutil"),
  r = l(require("../../utils/loginUtils")),
  i = l(require("../../utils/appConnection")),
  n = l(require("vant-weapp/toast/toast")),
  o = l(require("../../utils/AESUtil")),
  a = l(require("../../utils/constant")),
  u = require("../../utils/config.js");

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
o.default.aesDecrypt(u.profile.signCipherK, a.default.MD_K);

function d(e, t, r, o, a, u) {
  var l = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "POST",
    d = arguments.length > 7 ? arguments[7] : void 0;
  return new Promise((function(f, c) {
    "/flightdynamic/flight/dynamic/concernQuery" === e || d || wx.showLoading({
      title: "加载中",
      mask: !0
    });
    var s = {
      data: {}
    };
    t && (s.data.data = t), s.path = e, s.method = l, r && (s.login = !0), u && (s.needToken = !0), s.service = "appDomain", i.default.request(s).then((function(e) {
      wx.hideLoading(), o && (0, n.default)({
        duration: 3e3,
        forbidClick: !0,
        message: e.data.message
      }), f(e.data)
    })).catch((function(e) {
      var t;
      wx.hideLoading(), a ? c(e) : "E0154" != e.errorCode ? (null != e && null !== (t = e.errMsg) && void 0 !== t && t.includes("request:fail") ? (0, n.default)({
        duration: 3e3,
        forbidClick: !0,
        message: "网络不可用，请检查后重试"
      }) : "503" == e.status || "404" == e.status ? (0, n.default)({
        duration: 3e3,
        forbidClick: !0,
        message: "抱歉，系统现在忙不过来了，请您稍后再试，如有疑问可联系在线客服咨询"
      }) : (0, n.default)({
        duration: 3e3,
        forbidClick: !0,
        message: e.errorMessage
      }), c(e)) : c("misMatchCondition")
    })).finally((function() {
      wx.hideLoading()
    }))
  }))
}
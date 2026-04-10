Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getPath = exports.getCommonReqDataFromQuery = exports.getContentId = exports.getSceneNoteByScene = exports.getChannelSceneNoteQuery = exports.getPlatformEnum = exports.canFilter = exports.getTime = void 0;
var e = require("./reportConfig"),
  t = require("../appInfo"),
  n = {
    live_list_detail: 1,
    live_list_buy: 2,
    live_bubble: 3
  };
exports.getTime = function() {
  return parseInt("" + (new Date).getTime() / 1e3, 10)
}, exports.canFilter = function(e) {
  return !e && 0 !== e
}, exports.getPlatformEnum = function(t) {
  t = String(t).toLowerCase();
  var n = -1;
  return Object.keys(e.platformEnum).forEach((function(r) {
    t.search(r) >= 0 && (n = e.platformEnum[r])
  })), n
}, exports.getChannelSceneNoteQuery = function(e) {
  var t = {
    liveId: "",
    finderUin: ""
  };
  if (!e) return t;
  var r = e.split(":") || [];
  return r.length ? {
    clickScene: n[r[0]] || 0,
    liveId: r[1],
    finderUin: r[2],
    shopwindowId: r[3],
    liveSessionId: r[4],
    clickId: r[5]
  } : t
}, exports.getSceneNoteByScene = function(e, t) {
  return 1177 === e ? exports.getChannelSceneNoteQuery(t) : {}
}, exports.getContentId = function(n, r) {
  var o = e.contentIds[n] || [],
    i = {};
  return o.filter((function(e) {
    return !exports.canFilter(r[e])
  })).forEach((function(e) {
    i[e] = r[e]
  })), -1 !== o.indexOf("bizSource") && (i.bizSource = t.default.info.sourceType.toString()), "{}" === JSON.stringify(i) ? "" : JSON.stringify(i)
}, exports.getCommonReqDataFromQuery = function(t, n) {
  var r = e.config[t];
  return n = Object.assign(n, {
    contentId: exports.getContentId(t, n)
  }), {
    items: Object.keys(r).map((function(e) {
      return "useruin" === e || "bizuin" === e ? {
        type: e,
        value: ""
      } : exports.canFilter(n[e]) ? "actionScene" === e ? {
        type: r[e],
        value: "1"
      } : {
        type: r[e],
        value: ""
      } : {
        type: r[e],
        value: String(n[e])
      }
    })),
    logid: t
  }
}, exports.getPath = function(e, t) {
  e = e || "__plugin__/wx34345ae5855f892d/pages/home/home", t = t || {};
  var n = Object.keys(t || {}).reduce((function(e, n) {
    return e + "&" + n + "=" + t[n]
  }), "");
  return e + (n.length ? "?" + n.substring(1) : "")
};
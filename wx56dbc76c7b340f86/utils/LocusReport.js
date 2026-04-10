Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../@babel/runtime/helpers/objectSpread2"),
  t = i(require("../utils/CacheUtil")),
  a = require("../base/requests/apmReq.js"),
  r = require("./config.js"),
  o = i(require("./locus.js")),
  n = require("./HttpSignture");

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var s = require("../utils/constant"),
  l = {};

function p(i, l, p) {
  var u = {},
    c = function(e, a, n) {
      var i = getApp(),
        l = {
          openId: t.default.getSync(s.OPEN_ID),
          pagePath: a,
          pageName: n,
          onloadTime: String(Date.now()),
          actionInfos: e,
          leaveTime: "",
          aname: "hna-wx",
          aver: r.profile.version,
          dname: i.globalData.systemInfo.model || "",
          sname: i.globalData.systemInfo.system || "",
          sver: "2.0.0",
          env: r.profile.clientEnv
        },
        p = o.default.applet.LocusInfoUpload.verify(l);
      return console.log("LocusInfoUpload verify errMsg: ", p), o.default.applet.LocusInfoUpload.create(l)
    }(i, l, p),
    f = (new Date).getTime(),
    d = {
      Accept: "application/x-protobuf",
      Digest: "SHA-256=" + (0, n.getSHA256Digest)(o.default.applet.LocusInfoUpload.toObject(c)),
      createddate: f,
      "Content-Type": "application/x-protobuf",
      appver: r.profile.version
    };
  u.data = new Uint8Array(o.default.applet.LocusInfoUpload.encode(c).finish()).buffer, u.headers = d;
  var g = e({}, d);
  g["(request-target)"] = "post ".concat("/nevermore-monitor/applet/locus/upload"), u.headers.Signature = (0, n.httpSignature)(g, "key-alias", "df434d2f10209faaaf0480b4fa21e3a0"), (0, a.sendLocusReportData)(u)
}
l.addData = function(e, t, a) {
  try {
    if (!e) return;
    var r = e[1] || "",
      o = e[2] || "",
      n = {
        action: t || e[0],
        actionTime: String((new Date).getTime()),
        bindTapName: t ? e[0] : "",
        extendInfo: a || ""
      },
      i = JSON.parse(wx.getStorageSync("hna_locus_api_data") || "{}"),
      s = i && i.time || 0,
      l = i && i.list || [],
      u = (new Date).getTime();
    if (l.push(n), u - 5e3 > s && l.length > 0) {
      s = u;
      var c = l;
      l = [];
      try {
        p(c, r, o)
      } catch (e) {}
    }
    wx.setStorageSync("hna_locus_api_data", JSON.stringify({
      time: s,
      list: l
    }))
  } catch (e) {}
};
var u = l;
exports.default = u;
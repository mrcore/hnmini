Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../@babel/runtime/helpers/objectSpread2"),
  t = s(require("../utils/CacheUtil")),
  a = require("../base/requests/apmReq.js"),
  r = require("./config.js"),
  o = require("./compiled.js"),
  i = require("./HttpSignture"),
  n = s(require("./AESUtil"));

function s(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var l = require("../utils/constant"),
  p = {},
  d = [{
    reason: "java.lang.IllegalStateException"
  }];

function u(s) {
  var p = {},
    u = function(e) {
      var a = getApp(),
        i = {
          common: {
            abuild: "100",
            akey: n.default.aesDecrypt(r.profile.aCipherK, l.MD_K),
            aname: "海南航空",
            atarget: r.profile.atarget,
            aver: r.profile.version,
            did: t.default.getSync(l.OPEN_ID),
            schannel: "wh-mp",
            mchannel: "wx",
            dname: a.globalData.systemInfo.model || "",
            sname: a.globalData.systemInfo.system || "",
            stime: String((new Date).getTime()),
            sver: "2.0.0",
            szone: "+0800",
            gtcid: ""
          },
          data: {
            apis: e,
            crashes: d
          }
        },
        s = o.monitor.CSInfosUpload.verify(i);
      return console.log("CSInfosUpload verify errMsg: ", s), o.monitor.CSInfosUpload.create(i)
    }(s),
    c = (new Date).getTime(),
    f = {
      Accept: "application/x-protobuf",
      Digest: "SHA-256=" + (0, i.getSHA256Digest)(o.monitor.CSInfosUpload.toObject(u)),
      createddate: c,
      "Content-Type": "application/x-protobuf",
      appver: r.profile.version
    };
  p.data = new Uint8Array(o.monitor.CSInfosUpload.encode(u).finish()).buffer, p.headers = f;
  var m = e({}, f);
  m["(request-target)"] = "post ".concat("/nevermore-monitor/app/api/upload"), p.headers.Signature = (0, i.httpSignature)(m, "key-alias", "df434d2f10209faaaf0480b4fa21e3a0"), (0, a.sendReportData)(p)
}
p.addData = function(e, t) {
  try {
    if (!e || !t) return;
    var a = {
        url: t.url,
        method: (t.type || "POST").toLocaleLowerCase(),
        status: e.statusCode || 200,
        startTime: String(t.startTime),
        endTime: String((new Date).getTime()),
        requestId: "",
        cost: String((new Date).getTime() - t.startTime),
        caller: "coco",
        errorCode: e.errorCode || ""
      },
      r = JSON.parse(wx.getStorageSync("hna_apm_api_data") || "{}"),
      o = r && r.time || 0,
      i = r && r.list || [],
      n = (new Date).getTime();
    if (i.push(a), n - 5e3 > o && i.length > 0) {
      o = n;
      var s = i;
      i = [];
      try {
        u(s)
      } catch (e) {}
    }
    wx.setStorageSync("hna_apm_api_data", JSON.stringify({
      time: o,
      list: i
    }))
  } catch (e) {}
};
var c = p;
exports.default = c;
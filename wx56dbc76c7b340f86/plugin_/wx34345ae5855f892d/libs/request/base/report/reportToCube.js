Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../reporter"),
  r = require("../config/requestBaseConfig");
exports.default = function(t) {
  var i = t.reqData,
    o = i.scene_note || "",
    a = i.request_id || "",
    s = i.mini_scene || "",
    d = i.method;
  r.ignoreReportCgi.includes(d) || e.reporter.addReport({
    event_name: "operateWXData",
    key: t.key,
    ext_key: d,
    err_code: t.errcode,
    ext_key2: "" + a,
    ext_key3: o,
    scene: s,
    usedtime: t.usedTime,
    detail: t.respData,
    detail2: i
  })
};
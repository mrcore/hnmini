Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../reporter"),
  r = require("./constant"),
  t = require("../appWx"),
  o = r.default.EVENT_DATA,
  n = r.default.KEY_NAME,
  a = function(t, o, n) {
    void 0 === n && (n = "ok"), t === r.default.EVENT_NAME.WXDATA_ORDER_STATUS && (e.reporterExtra.addReport({
      event_name: "wxReport_order",
      key: o.order_id,
      ext_key: n,
      detail: o
    }), e.reporterExtra.send())
  };
exports.default = function(r, E) {
  var d = t.default.getAppWx();
  if (!(null == d ? void 0 : d.reportEvent)) return console.error("[WXREPORT EVENTNAME ERROR]", "没有reportEvent方法"), void a(r, E, "没有reportEvent方法");
  try {
    E[n.WXDATA_APP_TYPE] = "1";
    var i = function(e, r) {
        var t = [!0, ""];
        if (!o[e]) return t[0] = !1, t[1] = JSON.stringify({
          eventName: e,
          data: r
        }), console.error("[wx.reportEvent] 需要在plugin/libs/wxReport/constant中配置" + e + "所需字段"), t;
        var n = o[e];
        return n.reduce((function(t, o) {
          return void 0 === r[o] ? (console.info("[wx.reportEvent] " + e + "上报缺失" + o), t) : t + 1
        }), 0) !== n.length && (t[0] = !1, t[1] = JSON.stringify({
          eventName: e,
          data: r
        })), t
      }(r, E),
      p = i[0],
      u = i[1];
    if (!p) throw new Error(u);
    d.reportEvent(r, E), a(r, E)
  } catch (t) {
    console.error("[WXREPORT EVENTNAME ERROR]", t.message), a(r, E, "数据缺失"), e.reporter.addReport({
      event_name: "wxReportEventError",
      key: "apiError",
      detail: {
        data: {
          error: t.message,
          eventName: r,
          data: E
        }
      }
    }), e.reporter.send()
  }
};
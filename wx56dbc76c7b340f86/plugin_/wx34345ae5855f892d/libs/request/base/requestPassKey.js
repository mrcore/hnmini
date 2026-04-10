var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(a, o) {
      function s(e) {
        try {
          u(r.next(e))
        } catch (e) {
          o(e)
        }
      }

      function i(e) {
        try {
          u(r.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(s, i)
      }
      u((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, a, o, s = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function i(o) {
      return function(i) {
        return function(o) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (n = 1, r && (a = 2 & o[0] ? r.return : o[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, o[1])).done) return a;
            switch (r = 0, a && (o = [2 & o[0], a.value]), o[0]) {
              case 0:
              case 1:
                a = o;
                break;
              case 4:
                return s.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                s.label++, r = o[1], o = [0];
                continue;
              case 7:
                o = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(a = s.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  s = 0;
                  continue
                }
                if (3 === o[0] && (!a || o[1] > a[0] && o[1] < a[3])) {
                  s.label = o[1];
                  break
                }
                if (6 === o[0] && s.label < a[1]) {
                  s.label = a[1], a = o;
                  break
                }
                if (a && s.label < a[2]) {
                  s.label = a[2], s.ops.push(o);
                  break
                }
                a[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            o = t.call(e, s)
          } catch (e) {
            o = [6, e], r = 0
          } finally {
            n = a = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.uploadFile = exports.getUrlPassKey = void 0;
var n = require("../../util"),
  r = require("../../reporter");
exports.getUrlPassKey = function(a) {
  return e(void 0, void 0, void 0, (function() {
    var e, o, s, i, u, c;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return [4, new Promise((function(e, t) {
            wx.operateWXData({
              apiName: "getGetPasskey",
              reqData: {},
              success: function(t) {
                var a = t;
                t.respData && (a = Object.assign(a, JSON.parse(t.respData.data))), console.debug("[CGI] requestPassKey Suc", a), e(n.convertToCamelCaseKey(a)), r.reporter.addReport({
                  event_name: "getPasskeySuccess",
                  key: "cgiSuccess"
                }), r.reporter.send()
              },
              fail: function(e) {
                console.debug("[CGI] requestPassKey Fail", e), t(e), r.reporter.addReport({
                  event_name: "getPasskeyFail",
                  key: "cgiFail",
                  detail: {
                    res: e
                  }
                }), r.reporter.send()
              },
              complete: function() {}
            })
          }))];
        case 1:
          return (e = t.sent()).passkey && e.passTicket && e.uin ? (o = e.passkey, s = e.passTicket, i = e.uin, u = wx.getAccountInfoSync(), c = u.miniProgram.appId, [2, "uin=" + i + "&pass_key=" + o + "&pass_ticket=" + encodeURIComponent(s) + "&appid=" + (a || c)]) : [2, ""]
      }
    }))
  }))
}, exports.uploadFile = function(e) {
  return wx.uploadFile(e)
};
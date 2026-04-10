var e = function(e, t, n, a) {
    return new(n || (n = Promise))((function(r, o) {
      function i(e) {
        try {
          s(a.next(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        try {
          s(a.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function s(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, u)
      }
      s((a = a.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, a, r, o, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function u(o) {
      return function(u) {
        return function(o) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, a && (r = 2 & o[0] ? a.return : o[0] ? a.throw || ((r = a.return) && r.call(a), 0) : a.next) && !(r = r.call(a, o[1])).done) return r;
            switch (a = 0, r && (o = [2 & o[0], r.value]), o[0]) {
              case 0:
              case 1:
                r = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, a = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!r || o[1] > r[0] && o[1] < r[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < r[1]) {
                  i.label = r[1], r = o;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(o);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = t.call(e, i)
          } catch (e) {
            o = [6, e], a = 0
          } finally {
            n = r = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n, a, r = require("../libs/reporter"),
  o = require("../libs/actionReport/commonReport"),
  i = require("../libs/appWx"),
  u = require("../libs/cgi"),
  s = require("../config/buildConfig"),
  c = !1;
exports.default = Behavior({
  data: {
    DebugSwitch: {
      enabled: !1,
      count: 0
    },
    pageStartTime: 0
  },
  created: function() {
    n = Date.now(), this.setData({
      pageStartTime: n
    }), c || (c = !0)
  },
  attached: function() {},
  ready: function() {
    return e(this, void 0, void 0, (function() {
      var e;
      return t(this, (function(t) {
        return e = Date.now() - n, r.reporter.addReport({
          event_name: "pagePv",
          key: "pv",
          page: this.data._pageName
        }), e % 4 == 0 && (r.reporterExtra.addReport({
          event_name: "page_firstPaint",
          key: "performance",
          usedtime: e,
          page: this.data._pageName,
          detail: {
            costTime: e + "ms"
          }
        }), r.reporterExtra.send()), console.log(this.data._pageName + "-首屏加载耗时:", e + "ms"), [2]
      }))
    }))
  },
  methods: {
    setDataPro: function(e, t) {
      var n = this;
      a = Date.now();
      this.setData(e, (function() {
        var e = Date.now() - a;
        t && t(), e % 4 == 0 && (r.reporterExtra.addReport({
          event_name: "setData_performance",
          key: "performance",
          page: n.data._pageName,
          path: o.default.getPath()[1],
          usedtime: e,
          detail: {
            costTime: e + "ms"
          }
        }), r.reporterExtra.send()), console.log("[" + n.data._pageName + "-setData耗时]:", e + "ms")
      }))
    },
    onTapSetDebug: function() {
      this.setData({
        "DebugSwitch.count": ++this.data.DebugSwitch.count
      }), 10 === this.data.DebugSwitch.count && (this._setDebug(!0), this.getServerEnv())
    },
    onLongPressSetDebug: function() {
      this._setDebug(!1)
    },
    _setDebug: function(e) {
      var t = i.default.getAppWx();
      t.setStorageSync("setDebug", e), t.setStorageSync("customSetDebug", 2)
    },
    getServerEnv: function() {
      return e(this, void 0, void 0, (function() {
        var e, n, a, r, o, i, s, c, l, p, f = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), e = wx.getAccountInfoSync(), n = e.plugin.version, a = e.miniProgram.appId, r = e.miniProgram.envVersion, o = wx.getSystemInfoSync(), i = o.SDKVersion || "", [4, u.default.getServerEnv()];
            case 1:
              return s = t.sent(), c = "", 1 === s.env ? c = "995" : 2 === s.env && (c = "现网"), l = "小程序" + a + ":" + r + "/插件:" + n + "/基础库:" + i + "/" + c, wx.showActionSheet({
                itemList: ["读取剪切板切换appid", "新增插件页面", "查看版本信息"],
                success: function(e) {
                  console.log(e.tapIndex), 0 === e.tapIndex && wx.getClipboardData({
                    success: function(e) {
                      console.log(e.data), f.ontaptestbizuin(e.data)
                    }
                  }), 1 === e.tapIndex && wx.navigateTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/testPluginConfig/testPluginConfig"
                  }), 2 === e.tapIndex && wx.showModal({
                    title: "基本信息",
                    confirmText: "确定",
                    content: l
                  })
                },
                fail: function(e) {
                  console.log(e.errMsg)
                }
              }), [3, 3];
            case 2:
              return p = t.sent(), console.log(p), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    ontaptestbizuin: function(e) {
      s.default.fakeAppid = e, i.default.getAppWx().reLaunch({
        url: "/pages/index/index"
      })
    }
  }
});
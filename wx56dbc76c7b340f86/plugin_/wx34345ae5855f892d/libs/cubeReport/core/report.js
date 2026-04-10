var e, t = (e = function(t, r) {
  return (e = Object.setPrototypeOf || {
      __proto__: []
    }
    instanceof Array && function(e, t) {
      e.__proto__ = t
    } || function(e, t) {
      for (var r in t) t.hasOwnProperty(r) && (e[r] = t[r])
    })(t, r)
}, function(t, r) {
  function o() {
    this.constructor = t
  }
  e(t, r), t.prototype = null === r ? Object.create(r) : (o.prototype = r.prototype, new o)
});
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("./config"),
  o = require("../lib/util"),
  n = require("./request"),
  i = function(e) {
    function i(t) {
      var o = e.call(this, t) || this;
      return o.queue = [], o.requestTask = null, o.reqId = "", o._errorReqCount = 0, o._stopSend = !1, o.baseData = {}, o.currentPage = "", o.config = {}, o.timer = null, o.config = new r.default(t).config, o._initBaseInfo(), o.startSend(), o
    }
    return t(i, e), i.prototype.addReport = function(e) {
      e || console.warn("[cube-reporter]: report data is empty");
      var t = this._processData(e);
      this._checkShouldIgnore(t) || this.queue.push(t)
    }, i.prototype.startSend = function() {
      var e = this,
        t = this.config.delay;
      setInterval((function() {
        e._report()
      }), t)
    }, i.prototype.send = function() {}, i.prototype._initBaseInfo = function() {
      1288 !== this.baseData.biz_id && (this.baseData.biz_id = this.config.bizid), this.baseData.report_lib_version = this.config.version || "", this._setExtData()
    }, i.prototype._setExtData = function() {
      var e = this.config.setExtData;
      if (e && o.isPlainObject(e))
        for (var t = 0, r = Object.keys(e); t < r.length; t++) {
          var n = r[t];
          "systemInfo" === n && e[n] && this._setBaseData(this._getSystemInfo()), "accountInfo" === n && e[n] && this._setBaseData(this._getAccountInfo()), "networkType" === n && e[n] && this._getNetworkType()
        }
    }, i.prototype._setBaseData = function(e) {
      this.baseData = Object.assign(this.baseData, e)
    }, i.prototype._processData = function(e) {
      var t = JSON.parse(JSON.stringify(Object.assign({}, this.baseData, e)));
      return t.format_time = o.getCurrentDateTimeString(), 1288 !== this.baseData.biz_id && (t.time = Math.floor((new Date).getTime() / 1e3)), "number" != typeof(t = o.serializeObj(t)).scene && (t.scene = 0), t
    }, i.prototype._report = function() {
      1288 === this.config.bizid ? this._report1288() : this._commonReport()
    }, i.prototype._report1288 = function() {
      if (this.queue.length) {
        var e = this._getReportData();
        console.log("reportData 1288", JSON.parse(JSON.stringify(e))), n.default(e)
      }
    }, i.prototype._commonReport = function() {
      var e = this;
      if (this.queue.length) {
        var t = this._getReportData(),
          r = {
            report_items: JSON.stringify(t)
          };
        console.log("[cube-reporter] " + this.config.bizid + " reportData", r), wx.request({
          url: "https://cube.weixinbridge.com/cube/report/reportbizdata?f=json",
          method: "POST",
          header: {
            "content-type": "application/x-www-form-urlencoded"
          },
          data: r,
          success: function(e) {
            var t = o.getCurrentDateTimeString();
            console.log("≈ " + t + " request success, ", e)
          },
          fail: function(t) {
            console.log("[cube-reporter] request failed,  res:", t), e._checkReqErrorNum()
          },
          complete: function() {}
        })
      }
    }, i.prototype._getReportData = function() {
      var e = this.config.maxDataNum,
        t = this.queue.splice(0, e),
        r = this._getReqId();
      return t.forEach((function(e) {
        e.reqid = r
      })), t
    }, i.prototype._getSystemInfo = function() {
      var e = {};
      try {
        var t = wx.getSystemInfoSync();
        t && (e.platform = (t.platform || "").toLowerCase(), e.client_version = t.version || "", e.sdk_version = t.SDKVersion || "", e.brand = t.brand || "", e.model = t.model || "");
        var r = wx.getLaunchOptionsSync() || {};
        e.scene = r.scene || 0, e.mode = r.mode || "default", e.referrerInfo = JSON.stringify(r.referrerInfo || {})
      } catch (e) {
        console.error("[cube-reporter] error:", e)
      }
      return e
    }, i.prototype._getNetworkType = function() {
      var e = this;
      wx.getNetworkType({
        success: function(t) {
          e.baseData.network_type = t.networkType
        },
        fail: function(t) {
          e.baseData.network_type = "", console.info("[cube-reporter] get networkType fail , res:", t)
        }
      })
    }, i.prototype._getAccountInfo = function() {
      var e = {
        appid: ""
      };
      try {
        var t = wx.getAccountInfoSync();
        t && (e.appid = t.miniProgram.appId, e.env_version = t.miniProgram.envVersion, e.version = t.miniProgram.version, "plugin" === this.config.type && (e.plugin_version = t.plugin.version))
      } catch (e) {
        console.error("[cube-reporter] get accountinfo error, error:", e)
      }
      return e
    }, i.prototype._checkShouldIgnore = function(e) {
      var t = this.config.ignoreKeys;
      if (!Array.isArray(t)) return !1;
      for (var r = !1, o = 0, n = t.length; o < n; o++) {
        for (var i = t[o], a = !0, s = 0, c = Object.keys(i); s < c.length; s++) {
          var u = c[s];
          if (e[u]) {
            var p = i[u];
            if (!this._isMatchIgnoreRule(p, e[u])) {
              a = !1;
              break
            }
          }
        }
        if (a) {
          r = !0;
          break
        }
      }
      return r
    }, i.prototype._isMatchIgnoreRule = function(e, t) {
      var r = !1;
      return Array.isArray(e) && e.indexOf(t) > -1 && (r = !0), o.isRexp(e) && e.test(t) && (r = !0), e === t && (r = !0), r
    }, i.prototype._getReqId = function() {
      return "" + Math.floor(Date.now())
    }, i.prototype._checkReqErrorNum = function() {
      this._errorReqCount++, this._errorReqCount >= this.config.maxErrorReqCount && (this._stopSend = !0)
    }, i
  }(r.default);
exports.default = i;
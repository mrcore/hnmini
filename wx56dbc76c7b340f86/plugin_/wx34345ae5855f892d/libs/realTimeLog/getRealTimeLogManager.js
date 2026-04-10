var e = require("../../@babel/runtime/helpers/typeof"),
  t = function() {
    return (t = Object.assign || function(e) {
      for (var t, i = 1, o = arguments.length; i < o; i++)
        for (var s in t = arguments[i]) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s]);
      return e
    }).apply(this, arguments)
  },
  i = function() {
    for (var e = 0, t = 0, i = arguments.length; t < i; t++) e += arguments[t].length;
    var o = Array(e),
      s = 0;
    for (t = 0; t < i; t++)
      for (var n = arguments[t], r = 0, a = n.length; r < a; r++, s++) o[s] = n[r];
    return o
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o, s = wx.getLogManager ? wx.getLogManager({
    level: 0
  }) : null,
  n = function() {
    for (var e, t = [], o = 0; o < arguments.length; o++) t[o] = arguments[o];
    try {
      s && (e = s.info).call.apply(e, i([null], t))
    } catch (e) {
      console.log("old log error", e)
    }
  },
  r = {
    DEBUG: 1,
    INFO: 2,
    WARN: 4,
    ERROR: 8
  },
  a = 1,
  l = 2,
  g = 1,
  f = "",
  h = (o = wx.operateWXData, function(e) {
    return new Promise((function(t) {
      var i = e.complete;
      return e.complete = function(e) {
        i && i(e), t(e)
      }, o.call(wx, e)
    }))
  }),
  p = function(e, t) {
    if ("string" != typeof e) return 0;
    var i, o, s, n = 0;
    if ("utf-16" === (t = t ? t.toLowerCase() : "utf8") || "utf16" === t)
      for (o = 0, s = e.length; o < s; o++) n += (i = e.charCodeAt(o)) <= 65535 ? 2 : 4;
    else
      for (o = 0, s = e.length; o < s; o++) n += (i = e.charCodeAt(o)) <= 127 ? 1 : i <= 2047 ? 2 : i <= 65535 ? 3 : 4;
    return n
  },
  c = null,
  u = !1,
  d = function() {
    function o(e) {
      var t = this;
      void 0 === e && (e = {}), this.traceid = "", this._lastUploadTime = 0, this.systemInfo = wx.getSystemInfoSync(), this.opt = {}, this.opt.level = r.INFO, f = e.appid, this._hasNoPermission = void 0 === e.hasPermission || !e.hasPermission, this.isRotate = void 0 === e.isRotate || !!e.isRotate, this.msgList = {}, this.filterList = {}, this.sizeList = {}, this.levelList = {}, this._uploadList = [], this._logInfo = {}, this._logInfo.level = 0, this._logInfo.version = 2, this._logInfo.source = g, this._logInfo.platform = "ios" === this.systemInfo.platform ? l : a, this._logInfo.libraryVersion = this.systemInfo.SDKVersion, this._logInfo.clientVersion = this.systemInfo.version, this.exceedSizeList = {}, this.analyzeList = {}, this.MaxSize = 10240, this.MaxLogCount = 200, this._logCacheBeforeLogConfig = [], setTimeout((function() {
        t._getLogConfig()
      }), 300)
    }
    return o.prototype._getLogConfig = function(e, t) {
      var o = this;
      return h({
        apiName: "GetUploadSetting",
        reqData: {}
      }).then((function(s) {
        if (console.log("GetUploadSetting res", s), s.rawData) try {
          var a = JSON.parse(s.rawData);
          o.MaxSize = 1024 * a.MaxLogSize, a.MaxLogCount && (o.MaxLogCount = a.MaxLogCount), o._logInfo.id = a.UserUin, a.OpenId && (o.traceid = a.OpenId + "_" + parseInt(Date.now() / 1e3, 10)), a.Debug && a.Debug.MaxSize && a.Debug.ExpireTime > Date.now() / 1e3 && (o.isDebugMode = !0, o.MaxSize = 1024 * a.Debug.MaxSize, o.opt.level = r.DEBUG, a.Debug.MaxLogCount && (o.MaxLogCount = a.Debug.MaxLogCount));
          var l = o._logCacheBeforeLogConfig || [];
          o._logCacheBeforeLogConfig = [], l.forEach((function(e) {
            o._baseLog.apply(o, i([e.key, e.path], e.args))
          })), e && o.upload(t)
        } catch (e) {
          o._hasNoPermission = !0, o._logCacheBeforeLogConfig = []
        } else o._hasNoPermission = !0, o._logCacheBeforeLogConfig = [];
        n(["GetUploadSetting success log", s])
      })).catch((function(e) {
        e.errMsg && e.errMsg.indexOf("fail invalid scope") >= 0 && (o._hasNoPermission = !0, o._logCacheBeforeLogConfig = []), console.error("getwxalogsetting err", e), o._getConfigFail = !0, n(["GetUploadSetting error", e.errMsg])
      }))
    }, o.prototype._checkSize = function(e, t) {
      var i = 0;
      if (!t || !t.length) return !0;
      if (!e) return !0;
      t.forEach((function(e) {
        i += p(e)
      })), this.sizeList[e] = this.sizeList[e] || 0;
      var o = this.sizeList[e];
      return o + i > this.MaxSize ? i : (this.sizeList[e] = o + i, !0)
    }, o.prototype._baseLog = function(t, i) {
      for (var o = [], s = 2; s < arguments.length; s++) o[s - 2] = arguments[s];
      try {
        if (!o.length) return;
        if (this._hasNoPermission) return;
        if (!this._logInfo.id) return void this._logCacheBeforeLogConfig.push({
          key: t,
          path: i,
          args: o
        });
        var a = t,
          l = r[a.toUpperCase()] || 0;
        if (l < this.opt.level) return;
        var g = o.map((function(t) {
            var i, o = e(t),
              s = "";
            if ("function" === o && (i = "function(){}"), "undefined" === o) i = "<Undefined>";
            else if ("object" === o) {
              s = (s = Object.prototype.toString.call(t)).replace(/^\[object |\]$/g, "");
              try {
                i = "Error" === s ? t.stack : JSON.stringify(t)
              } catch (e) {
                s = "Error", i = e.message
              }
            } else t += "";
            return i || t
          })),
          f = this._checkSize(i, g);
        p(g.join("")) >= 5120 && console.warn("UserLog:fail single log exceed size", 5120);
        var h = this.msgList[i] || [],
          c = h.length >= this.MaxLogCount;
        c || !0 !== f ? this.isRotate ? (this.upload(i), this._addLogMsg(g, i, l)) : c ? console.warn("UserLog:fail log count exceed max count " + this.MaxLogCount) : (console.warn("UserLog:fail log size exceed maxsize " + this.MaxSize + " will be discard at page " + i + "."), this.exceedSizeList[i] = this.exceedSizeList[i] || 0, this.exceedSizeList[i] || this._addLogMsg(["UserLog:fail Log Size " + f + " Exceed."], i, r.WARN), this.exceedSizeList[i] += f) : this._addLogMsg(g, i, l), n(g)
      } catch (e) {
        console.log("log error", e)
      }
    }, o.prototype._addLogMsg = function(e, t, i) {
      if (!u && i) {
        var o = t;
        if (o) {
          this.msgList[o] = this.msgList[o] || [];
          var s = this.msgList[o][0],
            n = new Date,
            r = Math.ceil(+n / 1e3),
            a = [s ? r - (s.t || s[0]) : r, e, i, n.getMilliseconds()];
          if (!this.msgList[o].length) {
            var l = (new Date).getTimezoneOffset();
            a.push(l)
          }
          this.msgList[o].push(a), this.levelList[o] = this.levelList[o] || 0, this.levelList[o] = this.levelList[o] | i
        }
      }
    }, o.prototype.OperateWxUploadLog = function(e, t, i) {
      var o = this;
      if (void 0 === i && (i = !1), !u) return console.log("begin upload", e), h({
        apiName: "UploadByApi",
        reqData: {
          interface: "weapplog",
          data: JSON.stringify(e)
        }
      }).then((function(e) {
        console.log("webapi_uploadwxalog res is", e), t && t(!0)
      })).catch((function(s) {
        s && 1e4 == +s.err_code ? (u = !0, n("webapi_uploadwxalog 超过日志量")) : i ? (n("webapi_uploadwxalog isRetry=true err", s), t && t(!1)) : (console.error("webapi_uploadwxalog err", s), o.OperateWxUploadLog(e, t, !0))
      }));
      console.log("Upload fail, Exceed today upload log max count.")
    }, o.prototype.stat = function(e) {
      return e && this.sizeList[e] || 0
    }, o.prototype._hasUploadInterval = function() {
      return !(this._isUploading || Date.now() - this._lastUploadTime < 1e3)
    }, o.prototype.upload = function(e) {
      console.log("logManager:upload");
      if (e) {
        var i = this.msgList[e] || [];
        if (i && i.length) {
          this.msgList[e] = [];
          var o = this.levelList[e] || r.DEBUG;
          this.levelList[e] = 0;
          var s = this.sizeList[e];
          this.sizeList[e] = 0;
          var n = this._logInfo;
          n.level = o, this.exceedSizeList[e] = 0, this._logInfo.timestamp = Math.ceil(Date.now() / 1e3), this._logInfo = t({}, this._logInfo), n.msg = JSON.stringify(i), n.analyze = JSON.stringify(this.analyzeList[e] || {}), this.analyzeList[e] = {}, console.log(">>>>>UploadUserLog stat " + e + " log full msg size is", p(n.msg), "cur size is", s), n.appid = f, n.url = e, this.traceid && (n.traceid = this.traceid), n.device = this.systemInfo.model + " " + this.systemInfo.system, n.filter1 = this.filterList[e] || "", this._hasUploadInterval() ? (this._isUploading = !0, this.uploadAllMsg(n)) : this._uploadList.push(n)
        }
      }
    }, o.prototype.uploadAllMsg = function(e) {
      var t = this;
      this.OperateWxUploadLog(e, (function(e) {
        t._isUploading = !1, t._lastUploadTime = Date.now(), e && t._uploadList.length && (c && clearTimeout(c), c = setTimeout((function() {
          c = null, t.uploadAllMsg(t._uploadList.shift())
        }), 1e3))
      }))
    }, o.prototype.setFilterMsg = function(e, t) {
      return "string" != typeof t && (t = JSON.stringify(t)), p(t) > 2048 ? (console.log("UserLog set fileter msg fail, exceed max size", 2048), !1) : (this.filterList[e] = t, !0)
    }, o.prototype.setAnalyze = function(e, t) {
      this.analyzeList[e] = t
    }, o.prototype.removeFilterMsg = function(e, t) {
      "string" != typeof t && (t = JSON.stringify(t));
      var i = this.filterList[e] || "";
      i = i.replace(new RegExp(t + "(\\s|$)"), "").replace(/^\s+|\s+$/g, ""), this.setFilterMsg(e, i)
    }, o.prototype.addFilterMsg = function(e, t) {
      "string" != typeof t && (t = JSON.stringify(t));
      var i = this.filterList[e] || "";
      this.setFilterMsg(e, i + (i ? " " : "") + t)
    }, o.prototype.getTraceId = function() {
      return this.traceid || ""
    }, o
  }(),
  L = null;
exports.default = function(e) {
  void 0 === e && (e = {});
  var t = e.page,
    o = {
      debug: function() {
        for (var e = [], o = 0; o < arguments.length; o++) e[o] = arguments[o];
        if (L) return L._baseLog.apply(L, i(["debug", t], e))
      },
      info: function() {
        for (var e = [], o = 0; o < arguments.length; o++) e[o] = arguments[o];
        if (L) return console.log.apply(console, e), L._baseLog.apply(L, i(["info", t], e))
      },
      warn: function() {
        for (var e = [], o = 0; o < arguments.length; o++) e[o] = arguments[o];
        if (L) return console.log.apply(console, e), L._baseLog.apply(L, i(["warn", t], e))
      },
      error: function() {
        for (var e = [], o = 0; o < arguments.length; o++) e[o] = arguments[o];
        if (L) return console.log.apply(console, e), L._baseLog.apply(L, i(["error", t], e))
      },
      stat: function() {
        if (L) return L.stat(t)
      },
      setFilterMsg: function(e) {
        if (L) return L.setFilterMsg(t, e)
      },
      addFilterMsg: function(e) {
        if (L) return L.addFilterMsg(t, e)
      },
      removeFilterMsg: function(e) {
        if (L) return L.removeFilterMsg(t, e)
      },
      in: function(e) {
        e && e.route && (t = e.route)
      },
      upload: function() {
        L && L.upload(t)
      },
      setAnalyze: function(e) {
        L && L.setAnalyze(t, e)
      }
    };
  return L || (L = new d({
    appid: e.appid,
    hasPermission: e.hasPermission
  })), o
};
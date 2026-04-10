var e, t = require("../@babel/runtime/helpers/typeof"),
  r = require("protobufjs/index"),
  n = r.Reader,
  o = r.Writer,
  s = r.util,
  a = r.roots.default || (r.roots.default = {});
a.monitor = ((e = {}).CSCommon = function() {
  function e(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.aname = "", e.prototype.aver = "", e.prototype.abuild = "", e.prototype.atarget = "", e.prototype.schannel = "", e.prototype.mchannel = "", e.prototype.dname = "", e.prototype.sname = "", e.prototype.sver = "", e.prototype.did = "", e.prototype.stime = "", e.prototype.szone = "", e.prototype.slang = "", e.prototype.slat = "", e.prototype.slng = "", e.prototype.hver = "", e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    return t || (t = o.create()), null != e.aname && Object.hasOwnProperty.call(e, "aname") && t.uint32(10).string(e.aname), null != e.aver && Object.hasOwnProperty.call(e, "aver") && t.uint32(18).string(e.aver), null != e.abuild && Object.hasOwnProperty.call(e, "abuild") && t.uint32(26).string(e.abuild), null != e.atarget && Object.hasOwnProperty.call(e, "atarget") && t.uint32(34).string(e.atarget), null != e.schannel && Object.hasOwnProperty.call(e, "schannel") && t.uint32(42).string(e.schannel), null != e.mchannel && Object.hasOwnProperty.call(e, "mchannel") && t.uint32(50).string(e.mchannel), null != e.dname && Object.hasOwnProperty.call(e, "dname") && t.uint32(58).string(e.dname), null != e.sname && Object.hasOwnProperty.call(e, "sname") && t.uint32(66).string(e.sname), null != e.sver && Object.hasOwnProperty.call(e, "sver") && t.uint32(74).string(e.sver), null != e.did && Object.hasOwnProperty.call(e, "did") && t.uint32(82).string(e.did), null != e.stime && Object.hasOwnProperty.call(e, "stime") && t.uint32(90).string(e.stime), null != e.szone && Object.hasOwnProperty.call(e, "szone") && t.uint32(98).string(e.szone), null != e.slang && Object.hasOwnProperty.call(e, "slang") && t.uint32(106).string(e.slang), null != e.slat && Object.hasOwnProperty.call(e, "slat") && t.uint32(114).string(e.slat), null != e.slng && Object.hasOwnProperty.call(e, "slng") && t.uint32(122).string(e.slng), null != e.hver && Object.hasOwnProperty.call(e, "hver") && t.uint32(810).string(e.hver), t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.CSCommon; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.aname = e.string();
          break;
        case 2:
          o.aver = e.string();
          break;
        case 3:
          o.abuild = e.string();
          break;
        case 4:
          o.atarget = e.string();
          break;
        case 5:
          o.schannel = e.string();
          break;
        case 6:
          o.mchannel = e.string();
          break;
        case 7:
          o.dname = e.string();
          break;
        case 8:
          o.sname = e.string();
          break;
        case 9:
          o.sver = e.string();
          break;
        case 10:
          o.did = e.string();
          break;
        case 11:
          o.stime = e.string();
          break;
        case 12:
          o.szone = e.string();
          break;
        case 13:
          o.slang = e.string();
          break;
        case 14:
          o.slat = e.string();
          break;
        case 15:
          o.slng = e.string();
          break;
        case 101:
          o.hver = e.string();
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== t(e) || null === e ? "object expected" : null != e.aname && e.hasOwnProperty("aname") && !s.isString(e.aname) ? "aname: string expected" : null != e.aver && e.hasOwnProperty("aver") && !s.isString(e.aver) ? "aver: string expected" : null != e.abuild && e.hasOwnProperty("abuild") && !s.isString(e.abuild) ? "abuild: string expected" : null != e.atarget && e.hasOwnProperty("atarget") && !s.isString(e.atarget) ? "atarget: string expected" : null != e.schannel && e.hasOwnProperty("schannel") && !s.isString(e.schannel) ? "schannel: string expected" : null != e.mchannel && e.hasOwnProperty("mchannel") && !s.isString(e.mchannel) ? "mchannel: string expected" : null != e.dname && e.hasOwnProperty("dname") && !s.isString(e.dname) ? "dname: string expected" : null != e.sname && e.hasOwnProperty("sname") && !s.isString(e.sname) ? "sname: string expected" : null != e.sver && e.hasOwnProperty("sver") && !s.isString(e.sver) ? "sver: string expected" : null != e.did && e.hasOwnProperty("did") && !s.isString(e.did) ? "did: string expected" : null != e.stime && e.hasOwnProperty("stime") && !s.isString(e.stime) ? "stime: string expected" : null != e.szone && e.hasOwnProperty("szone") && !s.isString(e.szone) ? "szone: string expected" : null != e.slang && e.hasOwnProperty("slang") && !s.isString(e.slang) ? "slang: string expected" : null != e.slat && e.hasOwnProperty("slat") && !s.isString(e.slat) ? "slat: string expected" : null != e.slng && e.hasOwnProperty("slng") && !s.isString(e.slng) ? "slng: string expected" : null != e.hver && e.hasOwnProperty("hver") && !s.isString(e.hver) ? "hver: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.CSCommon) return e;
    var t = new a.monitor.CSCommon;
    return null != e.aname && (t.aname = String(e.aname)), null != e.aver && (t.aver = String(e.aver)), null != e.abuild && (t.abuild = String(e.abuild)), null != e.atarget && (t.atarget = String(e.atarget)), null != e.schannel && (t.schannel = String(e.schannel)), null != e.mchannel && (t.mchannel = String(e.mchannel)), null != e.dname && (t.dname = String(e.dname)), null != e.sname && (t.sname = String(e.sname)), null != e.sver && (t.sver = String(e.sver)), null != e.did && (t.did = String(e.did)), null != e.stime && (t.stime = String(e.stime)), null != e.szone && (t.szone = String(e.szone)), null != e.slang && (t.slang = String(e.slang)), null != e.slat && (t.slat = String(e.slat)), null != e.slng && (t.slng = String(e.slng)), null != e.hver && (t.hver = String(e.hver)), t
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    return t.defaults && (r.aname = "", r.aver = "", r.abuild = "", r.atarget = "", r.schannel = "", r.mchannel = "", r.dname = "", r.sname = "", r.sver = "", r.did = "", r.stime = "", r.szone = "", r.slang = "", r.slat = "", r.slng = "", r.hver = ""), null != e.aname && e.hasOwnProperty("aname") && (r.aname = e.aname), null != e.aver && e.hasOwnProperty("aver") && (r.aver = e.aver), null != e.abuild && e.hasOwnProperty("abuild") && (r.abuild = e.abuild), null != e.atarget && e.hasOwnProperty("atarget") && (r.atarget = e.atarget), null != e.schannel && e.hasOwnProperty("schannel") && (r.schannel = e.schannel), null != e.mchannel && e.hasOwnProperty("mchannel") && (r.mchannel = e.mchannel), null != e.dname && e.hasOwnProperty("dname") && (r.dname = e.dname), null != e.sname && e.hasOwnProperty("sname") && (r.sname = e.sname), null != e.sver && e.hasOwnProperty("sver") && (r.sver = e.sver), null != e.did && e.hasOwnProperty("did") && (r.did = e.did), null != e.stime && e.hasOwnProperty("stime") && (r.stime = e.stime), null != e.szone && e.hasOwnProperty("szone") && (r.szone = e.szone), null != e.slang && e.hasOwnProperty("slang") && (r.slang = e.slang), null != e.slat && e.hasOwnProperty("slat") && (r.slat = e.slat), null != e.slng && e.hasOwnProperty("slng") && (r.slng = e.slng), null != e.hver && e.hasOwnProperty("hver") && (r.hver = e.hver), r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.CSCommon"
  }, e
}(), e.CSApiInfo = function() {
  function e(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.url = "", e.prototype.method = "", e.prototype.status = 0, e.prototype.startTime = "", e.prototype.endTime = "", e.prototype.caller = "", e.prototype.errorCode = "", e.prototype.requestId = "", e.prototype.cost = "", e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    return t || (t = o.create()), null != e.url && Object.hasOwnProperty.call(e, "url") && t.uint32(10).string(e.url), null != e.method && Object.hasOwnProperty.call(e, "method") && t.uint32(18).string(e.method), null != e.status && Object.hasOwnProperty.call(e, "status") && t.uint32(24).int32(e.status), null != e.startTime && Object.hasOwnProperty.call(e, "startTime") && t.uint32(34).string(e.startTime), null != e.endTime && Object.hasOwnProperty.call(e, "endTime") && t.uint32(42).string(e.endTime), null != e.caller && Object.hasOwnProperty.call(e, "caller") && t.uint32(90).string(e.caller), null != e.errorCode && Object.hasOwnProperty.call(e, "errorCode") && t.uint32(98).string(e.errorCode), null != e.requestId && Object.hasOwnProperty.call(e, "requestId") && t.uint32(122).string(e.requestId), null != e.cost && Object.hasOwnProperty.call(e, "cost") && t.uint32(130).string(e.cost), t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.CSApiInfo; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.url = e.string();
          break;
        case 2:
          o.method = e.string();
          break;
        case 3:
          o.status = e.int32();
          break;
        case 4:
          o.startTime = e.string();
          break;
        case 5:
          o.endTime = e.string();
          break;
        case 11:
          o.caller = e.string();
          break;
        case 12:
          o.errorCode = e.string();
          break;
        case 15:
          o.requestId = e.string();
          break;
        case 16:
          o.cost = e.string();
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== t(e) || null === e ? "object expected" : null != e.url && e.hasOwnProperty("url") && !s.isString(e.url) ? "url: string expected" : null != e.method && e.hasOwnProperty("method") && !s.isString(e.method) ? "method: string expected" : null != e.status && e.hasOwnProperty("status") && !s.isInteger(e.status) ? "status: integer expected" : null != e.startTime && e.hasOwnProperty("startTime") && !s.isString(e.startTime) ? "startTime: string expected" : null != e.endTime && e.hasOwnProperty("endTime") && !s.isString(e.endTime) ? "endTime: string expected" : null != e.caller && e.hasOwnProperty("caller") && !s.isString(e.caller) ? "caller: string expected" : null != e.errorCode && e.hasOwnProperty("errorCode") && !s.isString(e.errorCode) ? "errorCode: string expected" : null != e.requestId && e.hasOwnProperty("requestId") && !s.isString(e.requestId) ? "requestId: string expected" : null != e.cost && e.hasOwnProperty("cost") && !s.isString(e.cost) ? "cost: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.CSApiInfo) return e;
    var t = new a.monitor.CSApiInfo;
    return null != e.url && (t.url = String(e.url)), null != e.method && (t.method = String(e.method)), null != e.status && (t.status = 0 | e.status), null != e.startTime && (t.startTime = String(e.startTime)), null != e.endTime && (t.endTime = String(e.endTime)), null != e.caller && (t.caller = String(e.caller)), null != e.errorCode && (t.errorCode = String(e.errorCode)), null != e.requestId && (t.requestId = String(e.requestId)), null != e.cost && (t.cost = String(e.cost)), t
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    return t.defaults && (r.url = "", r.method = "", r.status = 0, r.startTime = "", r.endTime = "", r.caller = "", r.errorCode = "", r.requestId = "", r.cost = ""), null != e.url && e.hasOwnProperty("url") && (r.url = e.url), null != e.method && e.hasOwnProperty("method") && (r.method = e.method), null != e.status && e.hasOwnProperty("status") && (r.status = e.status), null != e.startTime && e.hasOwnProperty("startTime") && (r.startTime = e.startTime), null != e.endTime && e.hasOwnProperty("endTime") && (r.endTime = e.endTime), null != e.caller && e.hasOwnProperty("caller") && (r.caller = e.caller), null != e.errorCode && e.hasOwnProperty("errorCode") && (r.errorCode = e.errorCode), null != e.requestId && e.hasOwnProperty("requestId") && (r.requestId = e.requestId), null != e.cost && e.hasOwnProperty("cost") && (r.cost = e.cost), r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.CSApiInfo"
  }, e
}(), e.CSCrashInfo = function() {
  function e(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.reason = "", e.prototype.stack = "", e.prototype.name = "", e.prototype.time = "", e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    return t || (t = o.create()), null != e.reason && Object.hasOwnProperty.call(e, "reason") && t.uint32(10).string(e.reason), null != e.stack && Object.hasOwnProperty.call(e, "stack") && t.uint32(18).string(e.stack), null != e.name && Object.hasOwnProperty.call(e, "name") && t.uint32(26).string(e.name), null != e.time && Object.hasOwnProperty.call(e, "time") && t.uint32(34).string(e.time), t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.CSCrashInfo; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.reason = e.string();
          break;
        case 2:
          o.stack = e.string();
          break;
        case 3:
          o.name = e.string();
          break;
        case 4:
          o.time = e.string();
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== t(e) || null === e ? "object expected" : null != e.reason && e.hasOwnProperty("reason") && !s.isString(e.reason) ? "reason: string expected" : null != e.stack && e.hasOwnProperty("stack") && !s.isString(e.stack) ? "stack: string expected" : null != e.name && e.hasOwnProperty("name") && !s.isString(e.name) ? "name: string expected" : null != e.time && e.hasOwnProperty("time") && !s.isString(e.time) ? "time: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.CSCrashInfo) return e;
    var t = new a.monitor.CSCrashInfo;
    return null != e.reason && (t.reason = String(e.reason)), null != e.stack && (t.stack = String(e.stack)), null != e.name && (t.name = String(e.name)), null != e.time && (t.time = String(e.time)), t
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    return t.defaults && (r.reason = "", r.stack = "", r.name = "", r.time = ""), null != e.reason && e.hasOwnProperty("reason") && (r.reason = e.reason), null != e.stack && e.hasOwnProperty("stack") && (r.stack = e.stack), null != e.name && e.hasOwnProperty("name") && (r.name = e.name), null != e.time && e.hasOwnProperty("time") && (r.time = e.time), r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.CSCrashInfo"
  }, e
}(), e.CSInfosUploadData = function() {
  function e(e) {
    if (this.apis = [], this.crashes = [], e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.apis = s.emptyArray, e.prototype.crashes = s.emptyArray, e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    if (t || (t = o.create()), null != e.apis && e.apis.length)
      for (var r = 0; r < e.apis.length; ++r) a.monitor.CSApiInfo.encode(e.apis[r], t.uint32(10).fork()).ldelim();
    if (null != e.crashes && e.crashes.length)
      for (r = 0; r < e.crashes.length; ++r) a.monitor.CSCrashInfo.encode(e.crashes[r], t.uint32(18).fork()).ldelim();
    return t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.CSInfosUploadData; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.apis && o.apis.length || (o.apis = []), o.apis.push(a.monitor.CSApiInfo.decode(e, e.uint32()));
          break;
        case 2:
          o.crashes && o.crashes.length || (o.crashes = []), o.crashes.push(a.monitor.CSCrashInfo.decode(e, e.uint32()));
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    if ("object" !== t(e) || null === e) return "object expected";
    if (null != e.apis && e.hasOwnProperty("apis")) {
      if (!Array.isArray(e.apis)) return "apis: array expected";
      for (var r = 0; r < e.apis.length; ++r)
        if (n = a.monitor.CSApiInfo.verify(e.apis[r])) return "apis." + n
    }
    if (null != e.crashes && e.hasOwnProperty("crashes")) {
      if (!Array.isArray(e.crashes)) return "crashes: array expected";
      for (r = 0; r < e.crashes.length; ++r) {
        var n;
        if (n = a.monitor.CSCrashInfo.verify(e.crashes[r])) return "crashes." + n
      }
    }
    return null
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.CSInfosUploadData) return e;
    var r = new a.monitor.CSInfosUploadData;
    if (e.apis) {
      if (!Array.isArray(e.apis)) throw TypeError(".monitor.CSInfosUploadData.apis: array expected");
      r.apis = [];
      for (var n = 0; n < e.apis.length; ++n) {
        if ("object" !== t(e.apis[n])) throw TypeError(".monitor.CSInfosUploadData.apis: object expected");
        r.apis[n] = a.monitor.CSApiInfo.fromObject(e.apis[n])
      }
    }
    if (e.crashes) {
      if (!Array.isArray(e.crashes)) throw TypeError(".monitor.CSInfosUploadData.crashes: array expected");
      for (r.crashes = [], n = 0; n < e.crashes.length; ++n) {
        if ("object" !== t(e.crashes[n])) throw TypeError(".monitor.CSInfosUploadData.crashes: object expected");
        r.crashes[n] = a.monitor.CSCrashInfo.fromObject(e.crashes[n])
      }
    }
    return r
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    if ((t.arrays || t.defaults) && (r.apis = [], r.crashes = []), e.apis && e.apis.length) {
      r.apis = [];
      for (var n = 0; n < e.apis.length; ++n) r.apis[n] = a.monitor.CSApiInfo.toObject(e.apis[n], t)
    }
    if (e.crashes && e.crashes.length)
      for (r.crashes = [], n = 0; n < e.crashes.length; ++n) r.crashes[n] = a.monitor.CSCrashInfo.toObject(e.crashes[n], t);
    return r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.CSInfosUploadData"
  }, e
}(), e.CSInfosUpload = function() {
  function e(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.common = null, e.prototype.data = null, e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    return t || (t = o.create()), null != e.common && Object.hasOwnProperty.call(e, "common") && a.monitor.CSCommon.encode(e.common, t.uint32(10).fork()).ldelim(), null != e.data && Object.hasOwnProperty.call(e, "data") && a.monitor.CSInfosUploadData.encode(e.data, t.uint32(18).fork()).ldelim(), t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.CSInfosUpload; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.common = a.monitor.CSCommon.decode(e, e.uint32());
          break;
        case 2:
          o.data = a.monitor.CSInfosUploadData.decode(e, e.uint32());
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== t(e) || null === e ? "object expected" : null != e.common && e.hasOwnProperty("common") && (r = a.monitor.CSCommon.verify(e.common)) ? "common." + r : null != e.data && e.hasOwnProperty("data") && (r = a.monitor.CSInfosUploadData.verify(e.data)) ? "data." + r : null;
    var r
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.CSInfosUpload) return e;
    var r = new a.monitor.CSInfosUpload;
    if (null != e.common) {
      if ("object" !== t(e.common)) throw TypeError(".monitor.CSInfosUpload.common: object expected");
      r.common = a.monitor.CSCommon.fromObject(e.common)
    }
    if (null != e.data) {
      if ("object" !== t(e.data)) throw TypeError(".monitor.CSInfosUpload.data: object expected");
      r.data = a.monitor.CSInfosUploadData.fromObject(e.data)
    }
    return r
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    return t.defaults && (r.common = null, r.data = null), null != e.common && e.hasOwnProperty("common") && (r.common = a.monitor.CSCommon.toObject(e.common, t)), null != e.data && e.hasOwnProperty("data") && (r.data = a.monitor.CSInfosUploadData.toObject(e.data, t)), r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.CSInfosUpload"
  }, e
}(), e.SCInfosUpload = function() {
  function e(e) {
    if (e)
      for (var t = Object.keys(e), r = 0; r < t.length; ++r) null != e[t[r]] && (this[t[r]] = e[t[r]])
  }
  return e.prototype.success = !1, e.prototype.errorCode = "", e.prototype.errorMessage = "", e.create = function(t) {
    return new e(t)
  }, e.encode = function(e, t) {
    return t || (t = o.create()), null != e.success && Object.hasOwnProperty.call(e, "success") && t.uint32(8).bool(e.success), null != e.errorCode && Object.hasOwnProperty.call(e, "errorCode") && t.uint32(18).string(e.errorCode), null != e.errorMessage && Object.hasOwnProperty.call(e, "errorMessage") && t.uint32(26).string(e.errorMessage), t
  }, e.encodeDelimited = function(e, t) {
    return this.encode(e, t).ldelim()
  }, e.decode = function(e, t) {
    e instanceof n || (e = n.create(e));
    for (var r = void 0 === t ? e.len : e.pos + t, o = new a.monitor.SCInfosUpload; e.pos < r;) {
      var s = e.uint32();
      switch (s >>> 3) {
        case 1:
          o.success = e.bool();
          break;
        case 2:
          o.errorCode = e.string();
          break;
        case 3:
          o.errorMessage = e.string();
          break;
        default:
          e.skipType(7 & s)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof n || (e = new n(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== t(e) || null === e ? "object expected" : null != e.success && e.hasOwnProperty("success") && "boolean" != typeof e.success ? "success: boolean expected" : null != e.errorCode && e.hasOwnProperty("errorCode") && !s.isString(e.errorCode) ? "errorCode: string expected" : null != e.errorMessage && e.hasOwnProperty("errorMessage") && !s.isString(e.errorMessage) ? "errorMessage: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof a.monitor.SCInfosUpload) return e;
    var t = new a.monitor.SCInfosUpload;
    return null != e.success && (t.success = Boolean(e.success)), null != e.errorCode && (t.errorCode = String(e.errorCode)), null != e.errorMessage && (t.errorMessage = String(e.errorMessage)), t
  }, e.toObject = function(e, t) {
    t || (t = {});
    var r = {};
    return t.defaults && (r.success = !1, r.errorCode = "", r.errorMessage = ""), null != e.success && e.hasOwnProperty("success") && (r.success = e.success), null != e.errorCode && e.hasOwnProperty("errorCode") && (r.errorCode = e.errorCode), null != e.errorMessage && e.hasOwnProperty("errorMessage") && (r.errorMessage = e.errorMessage), r
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, r.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/monitor.SCInfosUpload"
  }, e
}(), e), module.exports = a;
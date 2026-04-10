var e, n = require("../@babel/runtime/helpers/typeof"),
  t = require("protobufjs/index"),
  r = t.Reader,
  o = t.Writer,
  a = t.util,
  i = t.roots.default || (t.roots.default = {});
i.applet = ((e = {}).LocusInfoUpload = function() {
  function e(e) {
    if (this.actionInfos = [], e)
      for (var n = Object.keys(e), t = 0; t < n.length; ++t) null != e[n[t]] && (this[n[t]] = e[n[t]])
  }
  return e.prototype.openId = "", e.prototype.pagePath = "", e.prototype.pageName = "", e.prototype.onloadTime = "", e.prototype.actionInfos = a.emptyArray, e.prototype.leaveTime = "", e.prototype.aname = "", e.prototype.aver = "", e.prototype.dname = "", e.prototype.sname = "", e.prototype.sver = "", e.prototype.env = "", e.create = function(n) {
    return new e(n)
  }, e.encode = function(e, n) {
    if (n || (n = o.create()), null != e.openId && Object.hasOwnProperty.call(e, "openId") && n.uint32(10).string(e.openId), null != e.pagePath && Object.hasOwnProperty.call(e, "pagePath") && n.uint32(18).string(e.pagePath), null != e.pageName && Object.hasOwnProperty.call(e, "pageName") && n.uint32(26).string(e.pageName), null != e.onloadTime && Object.hasOwnProperty.call(e, "onloadTime") && n.uint32(34).string(e.onloadTime), null != e.actionInfos && e.actionInfos.length)
      for (var t = 0; t < e.actionInfos.length; ++t) i.applet.ActionInfo.encode(e.actionInfos[t], n.uint32(42).fork()).ldelim();
    return null != e.leaveTime && Object.hasOwnProperty.call(e, "leaveTime") && n.uint32(50).string(e.leaveTime), null != e.aname && Object.hasOwnProperty.call(e, "aname") && n.uint32(58).string(e.aname), null != e.aver && Object.hasOwnProperty.call(e, "aver") && n.uint32(66).string(e.aver), null != e.dname && Object.hasOwnProperty.call(e, "dname") && n.uint32(74).string(e.dname), null != e.sname && Object.hasOwnProperty.call(e, "sname") && n.uint32(82).string(e.sname), null != e.sver && Object.hasOwnProperty.call(e, "sver") && n.uint32(90).string(e.sver), null != e.env && Object.hasOwnProperty.call(e, "env") && n.uint32(98).string(e.env), n
  }, e.encodeDelimited = function(e, n) {
    return this.encode(e, n).ldelim()
  }, e.decode = function(e, n) {
    e instanceof r || (e = r.create(e));
    for (var t = void 0 === n ? e.len : e.pos + n, o = new i.applet.LocusInfoUpload; e.pos < t;) {
      var a = e.uint32();
      switch (a >>> 3) {
        case 1:
          o.openId = e.string();
          break;
        case 2:
          o.pagePath = e.string();
          break;
        case 3:
          o.pageName = e.string();
          break;
        case 4:
          o.onloadTime = e.string();
          break;
        case 5:
          o.actionInfos && o.actionInfos.length || (o.actionInfos = []), o.actionInfos.push(i.applet.ActionInfo.decode(e, e.uint32()));
          break;
        case 6:
          o.leaveTime = e.string();
          break;
        case 7:
          o.aname = e.string();
          break;
        case 8:
          o.aver = e.string();
          break;
        case 9:
          o.dname = e.string();
          break;
        case 10:
          o.sname = e.string();
          break;
        case 11:
          o.sver = e.string();
          break;
        case 12:
          o.env = e.string();
          break;
        default:
          e.skipType(7 & a)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof r || (e = new r(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    if ("object" !== n(e) || null === e) return "object expected";
    if (null != e.openId && e.hasOwnProperty("openId") && !a.isString(e.openId)) return "openId: string expected";
    if (null != e.pagePath && e.hasOwnProperty("pagePath") && !a.isString(e.pagePath)) return "pagePath: string expected";
    if (null != e.pageName && e.hasOwnProperty("pageName") && !a.isString(e.pageName)) return "pageName: string expected";
    if (null != e.onloadTime && e.hasOwnProperty("onloadTime") && !a.isString(e.onloadTime)) return "onloadTime: string expected";
    if (null != e.actionInfos && e.hasOwnProperty("actionInfos")) {
      if (!Array.isArray(e.actionInfos)) return "actionInfos: array expected";
      for (var t = 0; t < e.actionInfos.length; ++t) {
        var r = i.applet.ActionInfo.verify(e.actionInfos[t]);
        if (r) return "actionInfos." + r
      }
    }
    return null != e.leaveTime && e.hasOwnProperty("leaveTime") && !a.isString(e.leaveTime) ? "leaveTime: string expected" : null != e.aname && e.hasOwnProperty("aname") && !a.isString(e.aname) ? "aname: string expected" : null != e.aver && e.hasOwnProperty("aver") && !a.isString(e.aver) ? "aver: string expected" : null != e.dname && e.hasOwnProperty("dname") && !a.isString(e.dname) ? "dname: string expected" : null != e.sname && e.hasOwnProperty("sname") && !a.isString(e.sname) ? "sname: string expected" : null != e.sver && e.hasOwnProperty("sver") && !a.isString(e.sver) ? "sver: string expected" : null != e.env && e.hasOwnProperty("env") && !a.isString(e.env) ? "env: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof i.applet.LocusInfoUpload) return e;
    var t = new i.applet.LocusInfoUpload;
    if (null != e.openId && (t.openId = String(e.openId)), null != e.pagePath && (t.pagePath = String(e.pagePath)), null != e.pageName && (t.pageName = String(e.pageName)), null != e.onloadTime && (t.onloadTime = String(e.onloadTime)), e.actionInfos) {
      if (!Array.isArray(e.actionInfos)) throw TypeError(".applet.LocusInfoUpload.actionInfos: array expected");
      t.actionInfos = [];
      for (var r = 0; r < e.actionInfos.length; ++r) {
        if ("object" !== n(e.actionInfos[r])) throw TypeError(".applet.LocusInfoUpload.actionInfos: object expected");
        t.actionInfos[r] = i.applet.ActionInfo.fromObject(e.actionInfos[r])
      }
    }
    return null != e.leaveTime && (t.leaveTime = String(e.leaveTime)), null != e.aname && (t.aname = String(e.aname)), null != e.aver && (t.aver = String(e.aver)), null != e.dname && (t.dname = String(e.dname)), null != e.sname && (t.sname = String(e.sname)), null != e.sver && (t.sver = String(e.sver)), null != e.env && (t.env = String(e.env)), t
  }, e.toObject = function(e, n) {
    n || (n = {});
    var t = {};
    if ((n.arrays || n.defaults) && (t.actionInfos = []), n.defaults && (t.openId = "", t.pagePath = "", t.pageName = "", t.onloadTime = "", t.leaveTime = "", t.aname = "", t.aver = "", t.dname = "", t.sname = "", t.sver = "", t.env = ""), null != e.openId && e.hasOwnProperty("openId") && (t.openId = e.openId), null != e.pagePath && e.hasOwnProperty("pagePath") && (t.pagePath = e.pagePath), null != e.pageName && e.hasOwnProperty("pageName") && (t.pageName = e.pageName), null != e.onloadTime && e.hasOwnProperty("onloadTime") && (t.onloadTime = e.onloadTime), e.actionInfos && e.actionInfos.length) {
      t.actionInfos = [];
      for (var r = 0; r < e.actionInfos.length; ++r) t.actionInfos[r] = i.applet.ActionInfo.toObject(e.actionInfos[r], n)
    }
    return null != e.leaveTime && e.hasOwnProperty("leaveTime") && (t.leaveTime = e.leaveTime), null != e.aname && e.hasOwnProperty("aname") && (t.aname = e.aname), null != e.aver && e.hasOwnProperty("aver") && (t.aver = e.aver), null != e.dname && e.hasOwnProperty("dname") && (t.dname = e.dname), null != e.sname && e.hasOwnProperty("sname") && (t.sname = e.sname), null != e.sver && e.hasOwnProperty("sver") && (t.sver = e.sver), null != e.env && e.hasOwnProperty("env") && (t.env = e.env), t
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, t.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/applet.LocusInfoUpload"
  }, e
}(), e.ActionInfo = function() {
  function e(e) {
    if (e)
      for (var n = Object.keys(e), t = 0; t < n.length; ++t) null != e[n[t]] && (this[n[t]] = e[n[t]])
  }
  return e.prototype.action = "", e.prototype.actionTime = "", e.prototype.bindTapName = "", e.prototype.extendInfo = "", e.create = function(n) {
    return new e(n)
  }, e.encode = function(e, n) {
    return n || (n = o.create()), null != e.action && Object.hasOwnProperty.call(e, "action") && n.uint32(10).string(e.action), null != e.actionTime && Object.hasOwnProperty.call(e, "actionTime") && n.uint32(18).string(e.actionTime), null != e.bindTapName && Object.hasOwnProperty.call(e, "bindTapName") && n.uint32(26).string(e.bindTapName), null != e.extendInfo && Object.hasOwnProperty.call(e, "extendInfo") && n.uint32(34).string(e.extendInfo), n
  }, e.encodeDelimited = function(e, n) {
    return this.encode(e, n).ldelim()
  }, e.decode = function(e, n) {
    e instanceof r || (e = r.create(e));
    for (var t = void 0 === n ? e.len : e.pos + n, o = new i.applet.ActionInfo; e.pos < t;) {
      var a = e.uint32();
      switch (a >>> 3) {
        case 1:
          o.action = e.string();
          break;
        case 2:
          o.actionTime = e.string();
          break;
        case 3:
          o.bindTapName = e.string();
          break;
        case 4:
          o.extendInfo = e.string();
          break;
        default:
          e.skipType(7 & a)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof r || (e = new r(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== n(e) || null === e ? "object expected" : null != e.action && e.hasOwnProperty("action") && !a.isString(e.action) ? "action: string expected" : null != e.actionTime && e.hasOwnProperty("actionTime") && !a.isString(e.actionTime) ? "actionTime: string expected" : null != e.bindTapName && e.hasOwnProperty("bindTapName") && !a.isString(e.bindTapName) ? "bindTapName: string expected" : null != e.extendInfo && e.hasOwnProperty("extendInfo") && !a.isString(e.extendInfo) ? "extendInfo: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof i.applet.ActionInfo) return e;
    var n = new i.applet.ActionInfo;
    return null != e.action && (n.action = String(e.action)), null != e.actionTime && (n.actionTime = String(e.actionTime)), null != e.bindTapName && (n.bindTapName = String(e.bindTapName)), null != e.extendInfo && (n.extendInfo = String(e.extendInfo)), n
  }, e.toObject = function(e, n) {
    n || (n = {});
    var t = {};
    return n.defaults && (t.action = "", t.actionTime = "", t.bindTapName = "", t.extendInfo = ""), null != e.action && e.hasOwnProperty("action") && (t.action = e.action), null != e.actionTime && e.hasOwnProperty("actionTime") && (t.actionTime = e.actionTime), null != e.bindTapName && e.hasOwnProperty("bindTapName") && (t.bindTapName = e.bindTapName), null != e.extendInfo && e.hasOwnProperty("extendInfo") && (t.extendInfo = e.extendInfo), t
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, t.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/applet.ActionInfo"
  }, e
}(), e.LocusUploadResult = function() {
  function e(e) {
    if (e)
      for (var n = Object.keys(e), t = 0; t < n.length; ++t) null != e[n[t]] && (this[n[t]] = e[n[t]])
  }
  return e.prototype.success = !1, e.prototype.errorCode = "", e.prototype.errorMessage = "", e.create = function(n) {
    return new e(n)
  }, e.encode = function(e, n) {
    return n || (n = o.create()), null != e.success && Object.hasOwnProperty.call(e, "success") && n.uint32(8).bool(e.success), null != e.errorCode && Object.hasOwnProperty.call(e, "errorCode") && n.uint32(18).string(e.errorCode), null != e.errorMessage && Object.hasOwnProperty.call(e, "errorMessage") && n.uint32(26).string(e.errorMessage), n
  }, e.encodeDelimited = function(e, n) {
    return this.encode(e, n).ldelim()
  }, e.decode = function(e, n) {
    e instanceof r || (e = r.create(e));
    for (var t = void 0 === n ? e.len : e.pos + n, o = new i.applet.LocusUploadResult; e.pos < t;) {
      var a = e.uint32();
      switch (a >>> 3) {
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
          e.skipType(7 & a)
      }
    }
    return o
  }, e.decodeDelimited = function(e) {
    return e instanceof r || (e = new r(e)), this.decode(e, e.uint32())
  }, e.verify = function(e) {
    return "object" !== n(e) || null === e ? "object expected" : null != e.success && e.hasOwnProperty("success") && "boolean" != typeof e.success ? "success: boolean expected" : null != e.errorCode && e.hasOwnProperty("errorCode") && !a.isString(e.errorCode) ? "errorCode: string expected" : null != e.errorMessage && e.hasOwnProperty("errorMessage") && !a.isString(e.errorMessage) ? "errorMessage: string expected" : null
  }, e.fromObject = function(e) {
    if (e instanceof i.applet.LocusUploadResult) return e;
    var n = new i.applet.LocusUploadResult;
    return null != e.success && (n.success = Boolean(e.success)), null != e.errorCode && (n.errorCode = String(e.errorCode)), null != e.errorMessage && (n.errorMessage = String(e.errorMessage)), n
  }, e.toObject = function(e, n) {
    n || (n = {});
    var t = {};
    return n.defaults && (t.success = !1, t.errorCode = "", t.errorMessage = ""), null != e.success && e.hasOwnProperty("success") && (t.success = e.success), null != e.errorCode && e.hasOwnProperty("errorCode") && (t.errorCode = e.errorCode), null != e.errorMessage && e.hasOwnProperty("errorMessage") && (t.errorMessage = e.errorMessage), t
  }, e.prototype.toJSON = function() {
    return this.constructor.toObject(this, t.util.toJSONOptions)
  }, e.getTypeUrl = function(e) {
    return void 0 === e && (e = "type.googleapis.com"), e + "/applet.LocusUploadResult"
  }, e
}(), e), module.exports = i;
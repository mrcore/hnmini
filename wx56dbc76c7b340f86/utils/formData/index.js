Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r, t = require("../../@babel/runtime/helpers/toConsumableArray"),
  e = (r = require("./mimeMap")) && r.__esModule ? r : {
    default: r
  };

function n(r) {
  var t = r.lastIndexOf("/");
  return r.substr(t + 1)
}

function a(r) {
  var t, e, n = new Array;
  t = r.length;
  for (var a = 0; a < t; a++)(e = r.charCodeAt(a)) >= 65536 && e <= 1114111 ? (n.push(e >> 18 & 7 | 240), n.push(e >> 12 & 63 | 128), n.push(e >> 6 & 63 | 128), n.push(63 & e | 128)) : e >= 2048 && e <= 65535 ? (n.push(e >> 12 & 15 | 224), n.push(e >> 6 & 63 | 128), n.push(63 & e | 128)) : e >= 128 && e <= 2047 ? (n.push(e >> 6 & 31 | 192), n.push(63 & e | 128)) : n.push(255 & e);
  var o = new Int8Array(n.length);
  for (var a in n) o[a] = n[a];
  return o.buffer
}

function o(r, n, a, o) {
  var u, f, i = "",
    p = !!o;
  i += r + "\r\n", i += 'Content-Disposition: form-data; name="' + n + '"', p ? (i += '; filename="' + o + '"\r\n', i += "Content-Type: " + function(r) {
    var t = r.lastIndexOf("."),
      n = e.default[r.substr(t)];
    return n || "application/octet-stream"
  }(o) + "; charset=utf-8\r\n\r\n") : (i += "\r\n\r\n", i += a);
  for (var s = [], c = 0; c < i.length; c++) {
    var l;
    (l = s).push.apply(l, t(i.utf8CodeAt(c)))
  }
  if (p) {
    var h = new Uint8Array(a);
    s = s.concat(Array.prototype.slice.call(h))
  }
  return (u = s).push.apply(u, t("\r".utf8CodeAt())), (f = s).push.apply(f, t("\n".utf8CodeAt())), s
}
String.prototype.utf8CodeAt = function(r) {
  var t = [],
    e = 0,
    n = this.charCodeAt(r);
  return n < 128 ? t[e++] = n : n < 2048 ? (t[e++] = n >> 6 | 192, t[e++] = 63 & n | 128) : 55296 == (64512 & n) && r + 1 < this.length && 56320 == (64512 & this.charCodeAt(r + 1)) ? (n = 65536 + ((1023 & n) << 10) + (1023 & this.charCodeAt(++r)), t[e++] = n >> 18 | 240, t[e++] = n >> 12 & 63 | 128, t[e++] = n >> 6 & 63 | 128, t[e++] = 63 & n | 128) : (t[e++] = n >> 12 | 224, t[e++] = n >> 6 & 63 | 128, t[e++] = 63 & n | 128), t
};
var u = function() {
  var r = wx.getFileSystemManager(),
    e = {},
    u = [];
  this.append = function(r, t) {
    return e[r] = t, !0
  }, this.appendFile = function(t, e) {
    var a = r.readFileSync(e);
    return !(Object.prototype.toString.call(a).indexOf("ArrayBuffer") < 0) && (u.push({
      name: t,
      buffer: a,
      fileName: n(e)
    }), !0)
  }, this.getData = function() {
    return function(r, e) {
      var n = "wxmpFormBoundary" + function() {
          for (var r = "", t = 0; t < 17; t++) {
            var e = parseInt(62 * Math.random());
            r += e <= 9 ? e : e <= 35 ? String.fromCharCode(e + 55) : String.fromCharCode(e + 61)
          }
          return r
        }(),
        u = "--" + n,
        f = u + "--",
        i = [];
      if (r && "[object Object]" == Object.prototype.toString.call(r))
        for (var p in r) i = i.concat(o(u, p, a(JSON.stringify(r[p])), "body.json"));
      if (e && "[object Array]" == Object.prototype.toString.call(e))
        for (var s in e) {
          var c = e[s];
          i = i.concat(o(u, c.name, c.buffer, c.fileName))
        }
      for (var l = [], h = 0; h < f.length; h++) l.push.apply(l, t(f.utf8CodeAt(h)));
      return i = i.concat(l), {
        contentType: "multipart/form-data; boundary=" + n,
        buffer: new Uint8Array(i).buffer
      }
    }(e, u)
  }
};
exports.default = u;
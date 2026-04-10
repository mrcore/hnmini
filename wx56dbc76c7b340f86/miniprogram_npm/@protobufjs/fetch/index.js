var e, t, r = require("../../../@babel/runtime/helpers/typeof");
module.exports = (e = {}, t = function(t, n) {
  if (!e[t]) return require(n);
  if (!e[t].status) {
    var o = e[t].m;
    o._exports = o._tempexports;
    var s = Object.getOwnPropertyDescriptor(o, "exports");
    s && s.configurable && Object.defineProperty(o, "exports", {
      set: function(e) {
        "object" === r(e) && e !== o._exports && (o._exports.__proto__ = e.__proto__, Object.keys(e).forEach((function(t) {
          o._exports[t] = e[t]
        }))), o._tempexports = e
      },
      get: function() {
        return o._tempexports
      }
    }), e[t].status = 1, e[t].func(e[t].req, o, o.exports)
  }
  return e[t].m.exports
}, function(t, r, n) {
  e[t] = {
    status: 0,
    func: r,
    req: n,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
}(1698737666904, (function(e, t, r) {
  t.exports = s;
  var n = e("@protobufjs/aspromise"),
    o = e("@protobufjs/inquire")("fs");

  function s(e, t, r) {
    return "function" == typeof t ? (r = t, t = {}) : t || (t = {}), r ? !t.xhr && o && o.readFile ? o.readFile(e, (function(n, o) {
      return n && "undefined" != typeof XMLHttpRequest ? s.xhr(e, t, r) : n ? r(n) : r(null, t.binary ? o : o.toString("utf8"))
    })) : s.xhr(e, t, r) : n(s, this, e, t)
  }
  s.xhr = function(e, t, r) {
    var n = new XMLHttpRequest;
    n.onreadystatechange = function() {
      if (4 === n.readyState) {
        if (0 !== n.status && 200 !== n.status) return r(Error("status " + n.status));
        if (t.binary) {
          var e = n.response;
          if (!e) {
            e = [];
            for (var o = 0; o < n.responseText.length; ++o) e.push(255 & n.responseText.charCodeAt(o))
          }
          return r(null, "undefined" != typeof Uint8Array ? new Uint8Array(e) : e)
        }
        return r(null, n.responseText)
      }
    }, t.binary && ("overrideMimeType" in n && n.overrideMimeType("text/plain; charset=x-user-defined"), n.responseType = "arraybuffer"), n.open("GET", e), n.send()
  }
}), (function(e) {
  return t({} [e], e)
})), t(1698737666904));
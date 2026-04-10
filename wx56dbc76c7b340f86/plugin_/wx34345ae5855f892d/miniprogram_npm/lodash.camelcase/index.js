var e, u, t = require("../../@babel/runtime/helpers/typeof");
module.exports = (e = {}, u = function(u, r) {
  if (!e[u]) return require(r);
  if (!e[u].status) {
    var f = e[u].m;
    f._exports = f._tempexports;
    var n = Object.getOwnPropertyDescriptor(f, "exports");
    n && n.configurable && Object.defineProperty(f, "exports", {
      set: function(e) {
        "object" === t(e) && e !== f._exports && (f._exports.__proto__ = e.__proto__, Object.keys(e).forEach((function(u) {
          f._exports[u] = e[u]
        }))), f._tempexports = e
      },
      get: function() {
        return f._tempexports
      }
    }), e[u].status = 1, e[u].func(e[u].req, f, f.exports)
  }
  return e[u].m.exports
}, function(u, t, r) {
  e[u] = {
    status: 0,
    func: t,
    req: r,
    m: {
      exports: {},
      _tempexports: {}
    }
  }
}(1729253429780, (function(e, u, r) {
  var f, n = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
    o = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
    i = "\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
    c = "[\\ud800-\\udfff]",
    x = "[" + i + "]",
    a = "[\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0]",
    d = "\\d+",
    s = "[\\u2700-\\u27bf]",
    l = "[a-z\\xdf-\\xf6\\xf8-\\xff]",
    p = "[^\\ud800-\\udfff" + i + d + "\\u2700-\\u27bfa-z\\xdf-\\xf6\\xf8-\\xffA-Z\\xc0-\\xd6\\xd8-\\xde]",
    b = "\\ud83c[\\udffb-\\udfff]",
    g = "[^\\ud800-\\udfff]",
    j = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    v = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    A = "[A-Z\\xc0-\\xd6\\xd8-\\xde]",
    E = "(?:" + l + "|" + p + ")",
    O = "(?:" + A + "|" + p + ")",
    m = "(?:" + a + "|" + b + ")?",
    y = "[\\ufe0e\\ufe0f]?" + m + "(?:\\u200d(?:" + [g, j, v].join("|") + ")[\\ufe0e\\ufe0f]?" + m + ")*",
    _ = "(?:" + [s, j, v].join("|") + ")" + y,
    h = "(?:" + [g + a + "?", a, j, v, c].join("|") + ")",
    L = RegExp("['’]", "g"),
    U = RegExp(a, "g"),
    z = RegExp(b + "(?=" + b + ")|" + h + y, "g"),
    I = RegExp([A + "?" + l + "+(?:['’](?:d|ll|m|re|s|t|ve))?(?=" + [x, A, "$"].join("|") + ")", O + "+(?:['’](?:D|LL|M|RE|S|T|VE))?(?=" + [x, A + E, "$"].join("|") + ")", A + "?" + E + "+(?:['’](?:d|ll|m|re|s|t|ve))?", A + "+(?:['’](?:D|LL|M|RE|S|T|VE))?", d, _].join("|"), "g"),
    R = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0\\ufe0e\\ufe0f]"),
    S = /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
    Z = "object" == ("undefined" == typeof global ? "undefined" : t(global)) && global && global.Object === Object && global,
    C = "object" == ("undefined" == typeof self ? "undefined" : t(self)) && self && self.Object === Object && self,
    D = Z || C || Function("return this")(),
    T = (f = {
      "À": "A",
      "Á": "A",
      "Â": "A",
      "Ã": "A",
      "Ä": "A",
      "Å": "A",
      "à": "a",
      "á": "a",
      "â": "a",
      "ã": "a",
      "ä": "a",
      "å": "a",
      "Ç": "C",
      "ç": "c",
      "Ð": "D",
      "ð": "d",
      "È": "E",
      "É": "E",
      "Ê": "E",
      "Ë": "E",
      "è": "e",
      "é": "e",
      "ê": "e",
      "ë": "e",
      "Ì": "I",
      "Í": "I",
      "Î": "I",
      "Ï": "I",
      "ì": "i",
      "í": "i",
      "î": "i",
      "ï": "i",
      "Ñ": "N",
      "ñ": "n",
      "Ò": "O",
      "Ó": "O",
      "Ô": "O",
      "Õ": "O",
      "Ö": "O",
      "Ø": "O",
      "ò": "o",
      "ó": "o",
      "ô": "o",
      "õ": "o",
      "ö": "o",
      "ø": "o",
      "Ù": "U",
      "Ú": "U",
      "Û": "U",
      "Ü": "U",
      "ù": "u",
      "ú": "u",
      "û": "u",
      "ü": "u",
      "Ý": "Y",
      "ý": "y",
      "ÿ": "y",
      "Æ": "Ae",
      "æ": "ae",
      "Þ": "Th",
      "þ": "th",
      "ß": "ss",
      "Ā": "A",
      "Ă": "A",
      "Ą": "A",
      "ā": "a",
      "ă": "a",
      "ą": "a",
      "Ć": "C",
      "Ĉ": "C",
      "Ċ": "C",
      "Č": "C",
      "ć": "c",
      "ĉ": "c",
      "ċ": "c",
      "č": "c",
      "Ď": "D",
      "Đ": "D",
      "ď": "d",
      "đ": "d",
      "Ē": "E",
      "Ĕ": "E",
      "Ė": "E",
      "Ę": "E",
      "Ě": "E",
      "ē": "e",
      "ĕ": "e",
      "ė": "e",
      "ę": "e",
      "ě": "e",
      "Ĝ": "G",
      "Ğ": "G",
      "Ġ": "G",
      "Ģ": "G",
      "ĝ": "g",
      "ğ": "g",
      "ġ": "g",
      "ģ": "g",
      "Ĥ": "H",
      "Ħ": "H",
      "ĥ": "h",
      "ħ": "h",
      "Ĩ": "I",
      "Ī": "I",
      "Ĭ": "I",
      "Į": "I",
      "İ": "I",
      "ĩ": "i",
      "ī": "i",
      "ĭ": "i",
      "į": "i",
      "ı": "i",
      "Ĵ": "J",
      "ĵ": "j",
      "Ķ": "K",
      "ķ": "k",
      "ĸ": "k",
      "Ĺ": "L",
      "Ļ": "L",
      "Ľ": "L",
      "Ŀ": "L",
      "Ł": "L",
      "ĺ": "l",
      "ļ": "l",
      "ľ": "l",
      "ŀ": "l",
      "ł": "l",
      "Ń": "N",
      "Ņ": "N",
      "Ň": "N",
      "Ŋ": "N",
      "ń": "n",
      "ņ": "n",
      "ň": "n",
      "ŋ": "n",
      "Ō": "O",
      "Ŏ": "O",
      "Ő": "O",
      "ō": "o",
      "ŏ": "o",
      "ő": "o",
      "Ŕ": "R",
      "Ŗ": "R",
      "Ř": "R",
      "ŕ": "r",
      "ŗ": "r",
      "ř": "r",
      "Ś": "S",
      "Ŝ": "S",
      "Ş": "S",
      "Š": "S",
      "ś": "s",
      "ŝ": "s",
      "ş": "s",
      "š": "s",
      "Ţ": "T",
      "Ť": "T",
      "Ŧ": "T",
      "ţ": "t",
      "ť": "t",
      "ŧ": "t",
      "Ũ": "U",
      "Ū": "U",
      "Ŭ": "U",
      "Ů": "U",
      "Ű": "U",
      "Ų": "U",
      "ũ": "u",
      "ū": "u",
      "ŭ": "u",
      "ů": "u",
      "ű": "u",
      "ų": "u",
      "Ŵ": "W",
      "ŵ": "w",
      "Ŷ": "Y",
      "ŷ": "y",
      "Ÿ": "Y",
      "Ź": "Z",
      "Ż": "Z",
      "Ž": "Z",
      "ź": "z",
      "ż": "z",
      "ž": "z",
      "Ĳ": "IJ",
      "ĳ": "ij",
      "Œ": "Oe",
      "œ": "oe",
      "ŉ": "'n",
      "ſ": "ss"
    }, function(e) {
      return null == f ? void 0 : f[e]
    });

  function N(e) {
    return R.test(e)
  }

  function q(e) {
    return N(e) ? function(e) {
      return e.match(z) || []
    }(e) : function(e) {
      return e.split("")
    }(e)
  }
  var w = Object.prototype.toString,
    G = D.Symbol,
    k = G ? G.prototype : void 0,
    Y = k ? k.toString : void 0;

  function H(e) {
    if ("string" == typeof e) return e;
    if (function(e) {
        return "symbol" == t(e) || function(e) {
          return !!e && "object" == t(e)
        }(e) && "[object Symbol]" == w.call(e)
      }(e)) return Y ? Y.call(e) : "";
    var u = e + "";
    return "0" == u && 1 / e == -1 / 0 ? "-0" : u
  }

  function J(e, u, t) {
    var r = e.length;
    return t = void 0 === t ? r : t, !u && t >= r ? e : function(e, u, t) {
      var r = -1,
        f = e.length;
      u < 0 && (u = -u > f ? 0 : f + u), (t = t > f ? f : t) < 0 && (t += f), f = u > t ? 0 : t - u >>> 0, u >>>= 0;
      for (var n = Array(f); ++r < f;) n[r] = e[r + u];
      return n
    }(e, u, t)
  }

  function M(e) {
    return null == e ? "" : H(e)
  }
  var P, V, $ = (P = function(e, u, t) {
      return u = u.toLowerCase(), e + (t ? F(M(u).toLowerCase()) : u)
    }, function(e) {
      return function(e, u, t, r) {
        var f = -1,
          n = e ? e.length : 0;
        for (r && n && (t = e[++f]); ++f < n;) t = u(t, e[f], f, e);
        return t
      }(function(e, u, t) {
        return e = M(e), void 0 === (u = t ? void 0 : u) ? function(e) {
          return S.test(e)
        }(e) ? function(e) {
          return e.match(I) || []
        }(e) : function(e) {
          return e.match(n) || []
        }(e) : e.match(u) || []
      }(function(e) {
        return (e = M(e)) && e.replace(o, T).replace(U, "")
      }(e).replace(L, "")), P, "")
    }),
    F = (V = "toUpperCase", function(e) {
      var u = N(e = M(e)) ? q(e) : void 0,
        t = u ? u[0] : e.charAt(0),
        r = u ? J(u, 1).join("") : e.slice(1);
      return t[V]() + r
    });
  u.exports = $
}), (function(e) {
  return u({} [e], e)
})), u(1729253429780));
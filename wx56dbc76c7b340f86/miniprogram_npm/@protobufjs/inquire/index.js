var _typeof2 = require("../../../@babel/runtime/helpers/typeof");
module.exports = function() {
  var __MODS__ = {},
    __DEFINE__ = function(_, e, t) {
      __MODS__[_] = {
        status: 0,
        func: e,
        req: t,
        m: {
          exports: {},
          _tempexports: {}
        }
      }
    },
    __REQUIRE__ = function(_, e) {
      if (!__MODS__[_]) return require(e);
      if (!__MODS__[_].status) {
        var t = __MODS__[_].m;
        t._exports = t._tempexports;
        var r = Object.getOwnPropertyDescriptor(t, "exports");
        r && r.configurable && Object.defineProperty(t, "exports", {
          set: function(_) {
            "object" === _typeof2(_) && _ !== t._exports && (t._exports.__proto__ = _.__proto__, Object.keys(_).forEach((function(e) {
              t._exports[e] = _[e]
            }))), t._tempexports = _
          },
          get: function() {
            return t._tempexports
          }
        }), __MODS__[_].status = 1, __MODS__[_].func(__MODS__[_].req, t, t.exports)
      }
      return __MODS__[_].m.exports
    },
    __REQUIRE_WILDCARD__ = function(_) {
      if (_ && _.__esModule) return _;
      var e = {};
      if (null != _)
        for (var t in _) Object.prototype.hasOwnProperty.call(_, t) && (e[t] = _[t]);
      return e.default = _, e
    },
    __REQUIRE_DEFAULT__ = function(_) {
      return _ && _.__esModule ? _.default : _
    };
  return __DEFINE__(1698737666906, (function(require, module, exports) {
    function inquire(moduleName) {
      try {
        var mod = eval("quire".replace(/^/, "re"))(moduleName);
        if (mod && (mod.length || Object.keys(mod).length)) return mod
      } catch (_) {}
      return null
    }
    module.exports = inquire
  }), (function(_) {
    return __REQUIRE__({} [_], _)
  })), __REQUIRE__(1698737666906)
}();
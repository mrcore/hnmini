function e(e, t) {
  for (var n, o = 0; o < t.length; o++)(n = t[o]).enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
}

function t(e) {
  return (t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
    return typeof e
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
  })(e)
}

function n(e, t) {
  var n;
  if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
    if (Array.isArray(e) || (n = function(e, t) {
        if (e) {
          if ("string" == typeof e) return o(e, t);
          var n = Object.prototype.toString.call(e).slice(8, -1);
          return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
        }
      }(e)) || t && e && "number" == typeof e.length) {
      n && (e = n);
      var r = 0,
        i = function() {};
      return {
        s: i,
        n: function() {
          return r >= e.length ? {
            done: !0
          } : {
            done: !1,
            value: e[r++]
          }
        },
        e: function(e) {
          throw e
        },
        f: i
      }
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
  }
  var a, c = !0,
    l = !1;
  return {
    s: function() {
      n = e[Symbol.iterator]()
    },
    n: function() {
      var e = n.next();
      return c = e.done, e
    },
    e: function(e) {
      l = !0, a = e
    },
    f: function() {
      try {
        c || null == n.return || n.return()
      } finally {
        if (l) throw a
      }
    }
  }
}

function o(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var r = require("./util"),
  i = {};

function a(e) {
  var o, r = n(e);
  try {
    var i = function() {
      var e = o.value,
        n = e;
      "object" === t(e) && (n = e.filePath), wx.removeSavedFile({
        filePath: n,
        fail: function(t) {
          console.error("removeSavedFile ".concat(e, " failed, ").concat(JSON.stringify(t)))
        }
      })
    };
    for (r.s(); !(o = r.n()).done;) i()
  } catch (e) {
    r.e(e)
  } finally {
    r.f()
  }
}

function c(e, t, n) {
  return new Promise((function(o, r) {
    try {
      wx.saveFile({
        tempFilePath: n,
        success: function(n) {
          var r = i.totalSize ? i.totalSize : 0;
          i[e] = {}, i[e].path = n.savedFilePath, i[e].time = (new Date).getTime(), i[e].size = t, i.totalSize = t + r, wx.setStorage({
            key: "savedFiles",
            data: i
          }), o(n.savedFilePath)
        },
        fail: function(t) {
          console.error("saveFile ".concat(e, " failed, then we delete all files, ").concat(JSON.stringify(t))), o(n), wx.removeStorage({
            key: "savedFiles",
            success: function() {
              wx.getSavedFileList({
                success: function(e) {
                  a(e.fileList)
                },
                fail: function(e) {
                  console.error("getSavedFileList failed, ".concat(JSON.stringify(e)))
                }
              })
            }
          })
        }
      })
    } catch (e) {
      r(e)
    }
  }))
}

function l(e) {
  return new Promise((function(t, o) {
    wx.downloadFile({
      url: e,
      success: function(r) {
        if (200 !== r.statusCode) return console.error("downloadFile ".concat(e, " failed res.statusCode is not 200")), void o();
        var l = r.tempFilePath;
        try {
          wx.getFileInfo({
            filePath: l,
            success: function(o) {
              var r, f = o.size;
              (r = f, new Promise((function(e, t) {
                var o = i.totalSize ? i.totalSize : 0;
                if (r + o <= 6291456) e();
                else {
                  var c = [],
                    l = JSON.parse(JSON.stringify(i));
                  delete l.totalSize;
                  var f, s = n(Object.keys(l).sort((function(e, t) {
                    return l[e].time - l[t].time
                  })));
                  try {
                    for (s.s(); !(f = s.n()).done;) {
                      var u = f.value;
                      if (o -= i[u].size, c.push(i[u].path), delete i[u], o + r < 6291456) break
                    }
                  } catch (e) {
                    s.e(e)
                  } finally {
                    s.f()
                  }
                  i.totalSize = o, wx.setStorage({
                    key: "savedFiles",
                    data: i,
                    success: function() {
                      0 < c.length && a(c), e()
                    },
                    fail: function(e) {
                      console.error("doLru setStorage failed, ".concat(JSON.stringify(e))), t()
                    }
                  })
                }
              }))).then((function() {
                c(e, f, l).then((function(e) {
                  t(e)
                }))
              }), (function() {
                t(l)
              }))
            },
            fail: function(e) {
              console.error("getFileInfo ".concat(r.tempFilePath, " failed, ").concat(JSON.stringify(e))), t(r.tempFilePath)
            }
          })
        } catch (e) {
          t(l)
        }
      },
      fail: function(e) {
        console.error("downloadFile failed, ".concat(JSON.stringify(e), " ")), o()
      }
    })
  }))
}
var f = function() {
  function t() {
    (function(e, t) {
      if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
    })(this, t), wx.getStorage({
      key: "savedFiles",
      success: function(e) {
        e.data && (i = e.data)
      }
    })
  }
  return n = t, (o = [{
    key: "download",
    value: function(e) {
      return new Promise((function(t, n) {
        if (e && r.isValidUrl(e)) {
          var o = function(e) {
            if (i[e]) return i[e].time = (new Date).getTime(), wx.setStorage({
              key: "savedFiles",
              data: i
            }), i[e]
          }(e);
          o ? wx.getSavedFileInfo({
            filePath: o.path,
            success: function() {
              t(o.path)
            },
            fail: function(o) {
              console.error("the file is broken, redownload it, ".concat(JSON.stringify(o))), l(e).then((function(e) {
                t(e)
              }), (function() {
                n()
              }))
            }
          }) : l(e).then((function(e) {
            t(e)
          }), (function() {
            n()
          }))
        } else t(e)
      }))
    }
  }]) && e(n.prototype, o), a && e(n, a), t;
  var n, o, a
}();
exports.default = f;
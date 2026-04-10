var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, n = arguments.length; r < n; r++)
        for (var o in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, n) {
    return new(r || (r = Promise))((function(o, i) {
      function a(e) {
        try {
          l(n.next(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        try {
          l(n.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function l(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(a, u)
      }
      l((n = n.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, n, o, i, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function u(i) {
      return function(u) {
        return function(i) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
            switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return a.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                a.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < o[1]) {
                  a.label = o[1], o = i;
                  break
                }
                if (o && a.label < o[2]) {
                  a.label = o[2], a.ops.push(i);
                  break
                }
                o[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = t.call(e, a)
          } catch (e) {
            i = [6, e], n = 0
          } finally {
            r = o = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, u])
      }
    }
  },
  n = function() {
    for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
    var n = Array(e),
      o = 0;
    for (t = 0; t < r; t++)
      for (var i = arguments[t], a = 0, u = i.length; a < u; a++, o++) n[o] = i[a];
    return n
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.sortVideo = exports.examFileList = exports.deleteFile = exports.handleUploadFile = exports.handleFilesToFileList = void 0;
var o = require("../consts/uploadStatus"),
  i = require("../../../libs/upload");
exports.handleFilesToFileList = function(e, t, r) {
  var n = [],
    i = [];
  return e.forEach((function(e) {
    var a = t,
      u = {
        mediaId: "",
        previewUrl: e.tempFilePath,
        remoteUrl: "",
        isVideo: e.isVideo,
        status: o.uploadStatus.UPLOADING,
        path: e.tempFilePath,
        errorInfo: "",
        size: e.size
      };
    e.isVideo && (u.previewUrl = e.thumbTempFilePath, u.path = e.tempFilePath, u.duration = Math.floor(e.duration), u.videoUrl = "", a = r), e.size > a && (u.status = o.uploadStatus.ERROR, u.errorInfo = "文件大小不能超过" + (t / 1024 / 1024).toFixed(0) + "M", i.push(u)), n.push(u)
  })), [n, i]
}, exports.handleUploadFile = function(a, u, l, s, c, p) {
  return t(void 0, void 0, void 0, (function() {
    var t, f;
    return r(this, (function(r) {
      return t = 0, f = n(a), a.forEach((function(r, n) {
        if (r.status === o.uploadStatus.UPLOADING) {
          var a = e({}, r);
          i.default.uploadFileOne(r, u, l, s).then((function(r) {
            a = e(e({}, a), r), f[n] = a, c(f), ++t === f.length && p(f)
          })).catch((function(r) {
            a = e(e({}, a), r), f[n] = a, c(f), ++t === f.length && p(f)
          }))
        } else ++t === f.length && p(f)
      })), [2]
    }))
  }))
}, exports.deleteFile = function(e, t) {
  var r = n(e);
  return r.splice(t, 1), r
}, exports.examFileList = function(e) {
  var t = [],
    r = [];
  return e.forEach((function(e) {
    e.status === o.uploadStatus.ERROR ? r.push(e) : t.push(e)
  })), [t, r]
}, exports.sortVideo = function(e) {
  var t = [],
    r = [];
  return e.forEach((function(e) {
    e.isVideo ? t.push(e) : r.push(e)
  })), n(t, r)
};
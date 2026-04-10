require("../../../@babel/runtime/helpers/Arrayincludes");
var e = function(e, t, n, r) {
    return new(n || (n = Promise))((function(o, i) {
      function u(e) {
        try {
          c(r.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(u, a)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, r, o, i, u = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function a(i) {
      return function(a) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (n = 1, r && (o = 2 & i[0] ? r.return : i[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, i[1])).done) return o;
            switch (r = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return u.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                u.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(o = u.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  u = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  u.label = i[1];
                  break
                }
                if (6 === i[0] && u.label < o[1]) {
                  u.label = o[1], o = i;
                  break
                }
                if (o && u.label < o[2]) {
                  u.label = o[2], u.ops.push(i);
                  break
                }
                o[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            i = t.call(e, u)
          } catch (e) {
            i = [6, e], r = 0
          } finally {
            n = o = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getAddActionSheet = void 0;
var n = function(n, r) {
  return e(void 0, void 0, void 0, (function() {
    var o, i;
    return t(this, (function(u) {
      return o = r.includes("album"), i = r.includes("camera"), [2, new Promise((function(r, u) {
        o && i ? wx.showActionSheet({
          itemList: [n, "从手机相册中选择"],
          success: function(n) {
            return e(void 0, void 0, void 0, (function() {
              var e;
              return t(this, (function(t) {
                return e = [], 0 === n.tapIndex && e.push("camera"), 1 === n.tapIndex && e.push("album"), r(e), [2]
              }))
            }))
          },
          fail: function(e) {
            u(e)
          }
        }) : (o && !i && r(["album"]), !o && i && r(["camera"]), o || i || u("都不允许"))
      }))]
    }))
  }))
};
exports.getAddActionSheet = function(r) {
  var o = r.multiple,
    i = r.sizeType,
    u = r.multipleVideo,
    a = r.fileList,
    c = r.allowVideo,
    s = r.allowImage,
    l = r.sourceSelectType,
    f = r.maxDuration,
    p = 0;
  return a.forEach((function(e) {
    e.isVideo && p++
  })), new Promise((function(r, d) {
    return e(void 0, void 0, void 0, (function() {
      var e, h, v, m, y, b, w, x, g;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            e = [], h = "", s && (h = "拍照", e.push("image")), c && u > p && (h = "拍摄", e.push("video")), v = [], t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), [4, n(h, l)];
          case 2:
            return v = t.sent(), [3, 4];
          case 3:
            return m = t.sent(), [2, d(m)];
          case 4:
            return t.trys.push([4, 6, , 7]), y = o - a.length, [4, new Promise((function(t) {
              wx.chooseMedia({
                count: y > 9 ? 9 : y,
                mediaType: e,
                sourceType: v,
                maxDuration: f,
                sizeType: i,
                success: function(e) {
                  t(e)
                }
              })
            }))];
          case 5:
            return b = t.sent(), console.log("!!", b), (w = "video" === b.type) && Number(null === (g = b.tempFiles[0]) || void 0 === g ? void 0 : g.duration) > f ? (wx.showToast({
              title: "视频时长不能超过60s",
              icon: "none",
              duration: 2e3
            }), [2, d()]) : (b.tempFiles.forEach((function(e) {
              e.isVideo = w
            })), r(b.tempFiles), [3, 7]);
          case 6:
            return x = t.sent(), d(x), [3, 7];
          case 7:
            return [2]
        }
      }))
    }))
  }))
}, exports.default = {};
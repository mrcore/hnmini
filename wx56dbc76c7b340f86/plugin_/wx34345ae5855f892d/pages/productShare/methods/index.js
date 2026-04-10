var e = function(e, t, n, o) {
    return new(n || (n = Promise))((function(r, i) {
      function u(e) {
        try {
          c(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        try {
          c(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function c(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(u, s)
      }
      c((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, o, r, i, u = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function s(i) {
      return function(s) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (n = 1, o && (r = 2 & i[0] ? o.return : i[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, i[1])).done) return r;
            switch (o = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
                break;
              case 4:
                return u.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                u.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(r = u.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  u = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  u.label = i[1];
                  break
                }
                if (6 === i[0] && u.label < r[1]) {
                  u.label = r[1], r = i;
                  break
                }
                if (r && u.label < r[2]) {
                  u.label = r[2], u.ops.push(i);
                  break
                }
                r[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            i = t.call(e, u)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            n = r = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.saveBase64Img = exports.genProductJumpUrl = exports.getGuideShareProductInfo = exports.getPosterProduct = void 0;
var n = require("../../../common/utils/cgi"),
  o = require("../../../libs/cgi"),
  r = require("../store/shareStore"),
  i = require("../../../libs/appWx");
exports.getPosterProduct = function(n) {
  return e(void 0, void 0, void 0, (function() {
    var e;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return [4, o.default.getImgHandler({
            climsgid: "9f9f9f9ff9",
            connTimeout: 5,
            rwTimeout: 5,
            url: r.default.productInfoMap[n.productId].img
          })];
        case 1:
          return e = t.sent(), console.log(n, r.default.productInfoMap[n.productId].img, "-------", e), [2, e]
      }
    }))
  }))
}, exports.getGuideShareProductInfo = function(n) {
  return e(void 0, void 0, void 0, (function() {
    var e;
    return t(this, (function(t) {
      switch (t.label) {
        case 0:
          return [4, o.default.getCustomerRelationDuration()];
        case 1:
          return e = t.sent(), console.log("---getGuideShareProductInfo---", e, n), [2, e]
      }
    }))
  }))
}, exports.genProductJumpUrl = function(o) {
  return e(void 0, void 0, void 0, (function() {
    return t(this, (function(e) {
      switch (e.label) {
        case 0:
          return o.type = 3, [4, n.get("wxatrade/api/shareLink/genProductJumpUrl", o)];
        case 1:
          return [2, e.sent()]
      }
    }))
  }))
};
var u = function(n, o) {
  return e(void 0, void 0, void 0, (function() {
    return t(this, (function(e) {
      return [2, new Promise((function(e) {
        n.unlink({
          filePath: o,
          success: function(t) {
            console.log("fileList>>>删除文件成功", o), e(t)
          },
          fail: function() {
            console.log("fileList>>>删除文件失败", o), e("")
          }
        })
      }))]
    }))
  }))
};
exports.saveBase64Img = function(n, o) {
  return new Promise((function(r) {
    return e(void 0, void 0, void 0, (function() {
      var s, c, a, l, f, d, g, p, v, h;
      return t(this, (function(m) {
        switch (m.label) {
          case 0:
            return m.trys.push([0, 6, , 7]), (s = n).startsWith("data:image/jpeg;base64,") && (s = s.substring(23)), c = i.default.getAppWx(), a = c.getFileSystemManager(), [4, (b = a, e(void 0, void 0, void 0, (function() {
              return t(this, (function(e) {
                return [2, new Promise((function(e) {
                  b.stat({
                    path: "" + wx.env.USER_DATA_PATH,
                    recursive: !0,
                    success: function(t) {
                      console.log("_getTmpFileStat success", t.stats), e(t.stats)
                    },
                    fail: function(t) {
                      console.error("_getTmpFileStat failed", t), e("")
                    }
                  })
                }))]
              }))
            })))];
          case 1:
            if (!((null == (l = m.sent()) ? void 0 : l.length) > 0)) return [3, 5];
            f = 0, d = l, m.label = 2;
          case 2:
            return f < d.length ? (g = d[f], (p = g.path).search(".jpeg") > -1 ? [4, u(a, "" + c.env.USER_DATA_PATH + p)] : [3, 4]) : [3, 5];
          case 3:
            m.sent(), m.label = 4;
          case 4:
            return f++, [3, 2];
          case 5:
            return v = c.env.USER_DATA_PATH + "/" + o + ".jpeg", a.writeFileSync(v, s, "base64"), c.saveImageToPhotosAlbum({
              filePath: v,
              success: function() {
                return e(void 0, void 0, void 0, (function() {
                  return t(this, (function(e) {
                    switch (e.label) {
                      case 0:
                        return r({
                          success: !0,
                          msg: "保存成功"
                        }), [4, u(a, v)];
                      case 1:
                        return e.sent(), [2]
                    }
                  }))
                }))
              },
              fail: function(e) {
                console.log("授权失败----------------"), console.log(e), (null == e ? void 0 : e.errMsg.indexOf("saveImageToPhotosAlbum:fail auth")) >= 0 && (console.log("打开设置窗口"), c.showModal({
                  content: "允许“小商店助手”保存图片到相册",
                  cancelText: "取消",
                  confirmText: "确认",
                  success: function() {
                    c.openSetting({
                      success: function(e) {
                        console.log(e), e.authSetting["scope.writePhotosAlbum"] ? console.log("获取权限成功，再次点击图片保存到相册") : console.log("获取权限失败")
                      },
                      fail: function(e) {
                        console.log(e)
                      }
                    })
                  }
                })), r({
                  success: !1,
                  msg: "保存失败",
                  noAuth: !0
                })
              }
            }), [3, 7];
          case 6:
            return h = m.sent(), console.error("save file error", h), r({
              success: !1,
              msg: "保存失败"
            }), [3, 7];
          case 7:
            return [2]
        }
        var b
      }))
    }))
  }))
};
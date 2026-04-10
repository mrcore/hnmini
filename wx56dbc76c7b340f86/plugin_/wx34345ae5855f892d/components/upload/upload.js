var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, n = arguments.length; r < n; r++)
        for (var i in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, n) {
    return new(r || (r = Promise))((function(i, o) {
      function s(e) {
        try {
          a(n.next(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        try {
          a(n.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function a(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(s, u)
      }
      a((n = n.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, n, i, o, s = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function u(o) {
      return function(u) {
        return function(o) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, n && (i = 2 & o[0] ? n.return : o[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, o[1])).done) return i;
            switch (n = 0, i && (o = [2 & o[0], i.value]), o[0]) {
              case 0:
              case 1:
                i = o;
                break;
              case 4:
                return s.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                s.label++, n = o[1], o = [0];
                continue;
              case 7:
                o = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(i = s.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  s = 0;
                  continue
                }
                if (3 === o[0] && (!i || o[1] > i[0] && o[1] < i[3])) {
                  s.label = o[1];
                  break
                }
                if (6 === o[0] && s.label < i[1]) {
                  s.label = i[1], i = o;
                  break
                }
                if (i && s.label < i[2]) {
                  s.label = i[2], s.ops.push(o);
                  break
                }
                i[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            o = t.call(e, s)
          } catch (e) {
            o = [6, e], n = 0
          } finally {
            r = i = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, u])
      }
    }
  },
  n = function() {
    for (var e = 0, t = 0, r = arguments.length; t < r; t++) e += arguments[t].length;
    var n = Array(e),
      i = 0;
    for (t = 0; t < r; t++)
      for (var o = arguments[t], s = 0, u = o.length; s < u; s++, i++) n[i] = o[s];
    return n
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("./properties/baseProperties"),
  o = require("./consts/uploadStatus"),
  s = require("./utils/actionSheet"),
  u = require("./utils/fileUtil"),
  a = require("./consts/triggerEventType"),
  l = require("./queue/mapPool"),
  c = require("./utils/preview"),
  h = require("./utils/utils");
Component({
  options: {
    styleIsolation: "shared"
  },
  properties: i.default,
  data: {},
  observers: {
    readQueue: function(e) {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(t) {
          switch (t.label) {
            case 0:
              return e ? [4, this.readQueue()] : [3, 2];
            case 1:
              t.sent(), t.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    fileList: function(e) {
      return t(this, void 0, void 0, (function() {
        var t;
        return r(this, (function(r) {
          return t = h.isDragSort(e, this.properties.isSort), this.setData({
            isDragSort: t
          }), [2]
        }))
      }))
    }
  },
  lifetimes: {
    attached: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, this.readQueue()];
            case 1:
              return e.sent(), [2]
          }
        }))
      }))
    },
    detached: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          return c.default.clearPreviewStore(), [2]
        }))
      }))
    }
  },
  methods: {
    onChange: function(e, t) {
      this.triggerEvent(a.onChangeEMIT, {
        fileList: e,
        type: t
      })
    },
    complete: function(e, t) {
      var r = u.examFileList(e),
        n = r[0],
        i = r[1];
      this.triggerEvent(a.completeEMIT, {
        fileList: e,
        type: t,
        successFileList: n,
        errorFileList: i
      })
    },
    readQueue: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, i, o, s;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = this.properties, t = e.queueIdArray, i = void 0 === t ? [] : t, o = e.readQueue, i.length > 0 && o ? (s = [], i.forEach((function(e) {
                if (l.default.hasQueue(e)) {
                  var t = l.default.getQueue(e);
                  s = n(s, t), l.default.deleteQueue(e)
                }
              })), s.length ? [4, this.handleUpload(s)] : [3, 2]) : [3, 2];
            case 1:
              r.sent(), r.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    handleClickAdd: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              if (this.properties.disabled) return wx.showToast({
                title: "暂不支持修改",
                icon: "none",
                duration: 2e3
              }), [2];
              this.triggerEvent(a.clickAdd), r.label = 1;
            case 1:
              return r.trys.push([1, 4, , 5]), [4, s.getAddActionSheet(this.properties)];
            case 2:
              return e = r.sent(), [4, this.handleUpload(e)];
            case 3:
              return r.sent(), [3, 5];
            case 4:
              return t = r.sent(), console.log(t), "showActionSheet:fail cancel" === t.errMsg && this.triggerEvent(a.failCancel), [3, 5];
            case 5:
              return [2]
          }
        }))
      }))
    },
    handleUpload: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, i, o, s, l, c, h, f, d, p, v, g, b = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), t = this.properties, i = t.fileList, o = t.maxSize, s = t.maxSizeVideo, l = t.uploadMode, c = t.groupId, h = t.resizeList, f = u.handleFilesToFileList(e, o, s), d = f[0], (p = f[1]).length && this.triggerEvent(a.beyondMultipleEMIT, {
                fileList: p
              }), v = n(i, d), v = u.sortVideo(v), this.triggerEvent(a.beforeUploadEMIT, {
                fileList: v,
                newFileList: d
              }), this.onChange(v, 1), [4, u.handleUploadFile(v, l, c, h, (function(e) {
                b.onChange(e, 2)
              }), (function(e) {
                b.complete(e, 2)
              }))];
            case 1:
              return r.sent(), [3, 3];
            case 2:
              return g = r.sent(), console.log(g), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    handleClickAction: function(e) {
      var t;
      t = e.detail.hasOwnProperty("index") ? Number(e.detail.index) : Number(e.currentTarget.dataset.index), this.clickImage(t)
    },
    clickImage: function(t) {
      var r = this.properties.fileList.map((function(t) {
          return e(e({}, t), {
            _uuid: h.uuid()
          })
        })),
        n = r[t];
      n.status !== o.uploadStatus.UPLOADING && this.handlePreview(t, n, r)
    },
    handlePreview: function(e, t, r) {
      var n = this,
        i = this.properties,
        s = i.fileList,
        a = i.disabled;
      if (t.status === o.uploadStatus.ERROR) wx.showActionSheet({
        itemList: ["删除"],
        alertText: "确认删除吗？",
        itemColor: "#fa5151",
        success: function() {
          var t = u.deleteFile(s, e);
          n.onChange(t, 3), n.complete(t, 3)
        }
      });
      else {
        c.default.openPreview(t._uuid, r, a, (function(e) {
          n.onChange(e, 3), n.complete(e, 3)
        }))
      }
    },
    handleDrag: function(e) {
      var t = e.detail.list;
      this.onChange(t, 4), this.complete(t, 4)
    }
  }
});
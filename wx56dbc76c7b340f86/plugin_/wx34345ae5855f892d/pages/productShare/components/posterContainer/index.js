var e = function(e, t, r, n) {
    return new(r || (r = Promise))((function(o, i) {
      function a(e) {
        try {
          u(n.next(e))
        } catch (e) {
          i(e)
        }
      }

      function s(e) {
        try {
          u(n.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function u(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(a, s)
      }
      u((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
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
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function s(i) {
      return function(s) {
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
        }([i, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../../../libs/reporter"),
  n = require("../../../../libs/actionReport/commonReport"),
  o = require("../../../../libs/appWx"),
  i = 0;
Component({
  properties: {
    showPaint: {
      type: Boolean,
      value: !1
    },
    productId: {
      type: String,
      value: ""
    },
    imageId: {
      type: String,
      value: ""
    },
    ticket: {
      type: String,
      value: ""
    },
    fromAppId: {
      type: String,
      value: ""
    },
    drawImgHeight: {
      type: Number
    }
  },
  data: {
    isLoading: !1,
    imgSrc: "",
    bgColor: "",
    drawImgHeight: 0,
    startTime: 0,
    requestTime: 0
  },
  observers: {
    showPaint: function(e) {
      e && this.getPoster()
    }
  },
  methods: {
    getPosterData: function(e) {
      return new Promise((function(t) {
        wx.request({
          header: {
            Cookie: "data_appid=wx34345ae5855f892d"
          },
          method: "GET",
          url: "https://mp.weixin.qq.com/mtrade/api/poster/getPosterByFaas",
          data: e,
          success: function(e) {
            console.log("wx.request success", e), t(e.data)
          },
          fail: function(e) {
            console.log("wx.request fail", e), t("")
          }
        })
      }))
    },
    getPoster: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, a, s, u, c, l, d, f, p, h, g, m, v = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, 3, 4]), this.data.startTime = Date.now(), this.setData({
                isLoading: !0
              }), e = this.data, o = e.productId, a = e.fromAppId, s = e.ticket, u = e.imageId, c = {
                productId: o,
                appid: a,
                ticket: s,
                imageId: u,
                isRecommend: 0
              }, [4, this.getPosterData(c)];
            case 1:
              return l = t.sent(), console.log("queryStr", l), this.data.requestTime = Date.now(), d = l.respBuffer, f = d.poster, p = d.color, h = d.time, this.setData({
                imgSrc: f,
                bgColor: p
              }, (function() {
                v.perfReport(h, c, f.length / 1024)
              })), [3, 4];
            case 2:
              return g = t.sent(), console.error(g), i < 1 ? (++i, this.getPoster(), [2]) : (m = Date.now(), r.reporter.addReport({
                event_name: "nodePosterError",
                key: "catchError",
                usedtime: m - this.data.startTime,
                page: n.default.getPath()[1],
                detail: {
                  error: g,
                  reTryTime: i
                }
              }), r.reporter.send(), this.triggerEvent("localDraw"), [3, 4]);
            case 3:
              return this.setData({
                isLoading: !1
              }), [7];
            case 4:
              return [2]
          }
        }))
      }))
    },
    perfReport: function(e, t, o) {
      var i = Date.now();
      r.reporter.addReport({
        event_name: "nodePoster",
        key: "nodePoster",
        extKey: o,
        usedtime: i - this.data.startTime,
        page: n.default.getPath()[1],
        detail: JSON.stringify({
          request: this.data.requestTime - this.data.startTime,
          node: e,
          query: t
        })
      }), r.reporter.send()
    },
    _getTmpFileStat: function(r) {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return [2, new Promise((function(e) {
            r.stat({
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
      }))
    },
    _unlinkFile: function(r, n) {
      return e(this, void 0, void 0, (function() {
        return t(this, (function(e) {
          return [2, new Promise((function(e) {
            r.unlink({
              filePath: n,
              success: function(t) {
                console.log("fileList>>>删除文件成功", n), e(t)
              },
              fail: function() {
                console.log("fileList>>>删除文件失败", n), e("")
              }
            })
          }))]
        }))
      }))
    },
    saveImage: function() {
      return e(this, void 0, void 0, (function() {
        var i, a, s, u = this;
        return t(this, (function(c) {
          try {
            if (!this.data.imgSrc) return [2];
            i = o.default.getAppWx(), a = i.env.USER_DATA_PATH + "/" + this.data.productId + ".jpeg", (s = i.getFileSystemManager()).writeFileSync(a, this.data.imgSrc, "base64"), i.saveImageToPhotosAlbum({
              filePath: a,
              success: function() {
                return e(u, void 0, void 0, (function() {
                  return t(this, (function(e) {
                    switch (e.label) {
                      case 0:
                        return i.showToast({
                          title: "保存成功",
                          duration: 1500
                        }), [4, this._unlinkFile(s, a)];
                      case 1:
                        return e.sent(), r.reporter.addReport({
                          event_name: "savePosterSuccess",
                          key: "nodePoster",
                          page: n.default.getPath()[1],
                          detail: JSON.stringify({
                            filePath: a
                          })
                        }), [2]
                    }
                  }))
                }))
              },
              fail: function(e) {
                console.log("授权失败----------------"), console.log(e), e.errMsg.indexOf("saveImageToPhotosAlbum:fail auth") >= 0 && (console.log("打开设置窗口"), i.showModal({
                  content: "允许“小商店助手”保存图片到相册",
                  cancelText: "取消",
                  confirmText: "确认",
                  success: function() {
                    i.openSetting({
                      success: function(e) {
                        console.log(e), e.authSetting["scope.writePhotosAlbum"] ? console.log("获取权限成功，再次点击图片保存到相册") : console.log("获取权限失败")
                      },
                      fail: function(e) {
                        console.log(e)
                      }
                    })
                  }
                }))
              }
            }), this.triggerEvent("saveImage", {
              path: a
            })
          } catch (e) {
            console.error(e), r.reporter.addReport({
              event_name: "savePosterError",
              key: "catchError",
              page: n.default.getPath()[1],
              detail: JSON.stringify({
                error: e
              })
            }), r.reporter.send()
          }
          return [2]
        }))
      }))
    }
  }
});
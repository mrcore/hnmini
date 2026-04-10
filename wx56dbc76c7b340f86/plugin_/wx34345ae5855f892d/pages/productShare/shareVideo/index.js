var e = require("../../../@babel/runtime/helpers/typeof"),
  t = function(e, t, r, o) {
    return new(r || (r = Promise))((function(i, n) {
      function a(e) {
        try {
          d(o.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          d(o.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function d(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(a, s)
      }
      d((o = o.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, o, i, n, a = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (r = 1, o && (i = 2 & n[0] ? o.return : n[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, n[1])).done) return i;
            switch (o = 0, i && (n = [2 & n[0], i.value]), n[0]) {
              case 0:
              case 1:
                i = n;
                break;
              case 4:
                return a.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                a.label++, o = n[1], n = [0];
                continue;
              case 7:
                n = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(i = a.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  a = 0;
                  continue
                }
                if (3 === n[0] && (!i || n[1] > i[0] && n[1] < i[3])) {
                  a.label = n[1];
                  break
                }
                if (6 === n[0] && a.label < i[1]) {
                  a.label = i[1], i = n;
                  break
                }
                if (i && a.label < i[2]) {
                  a.label = i[2], a.ops.push(n);
                  break
                }
                i[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            n = t.call(e, a)
          } catch (e) {
            n = [6, e], o = 0
          } finally {
            r = i = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../../common/utils/cgi"),
  i = require("../../../libs/actionReport/commonReport"),
  n = require("../store/shareStore"),
  a = require("../methods/index"),
  s = require("../../../libs/reporter"),
  d = i.default.getLogidReporter(21693),
  u = function(e) {
    e.source = 5, d(e)
  },
  c = 2;
Component({
  properties: {
    productId: {
      type: String
    }
  },
  data: {
    videoSrc: "",
    loading: !0,
    productSimpleAd: "",
    appMsgShortUrl: "",
    productShortUrl: "",
    imgListSize: 0,
    source: 0,
    copyAndSaving: !1,
    savingVideo: !1,
    getVideoDataError: !1
  },
  lifetimes: {
    ready: function() {
      n.default.init(this), this.getShareInfo();
      var e = n.default.videoParams;
      e && e.productId || (e = {
        productId: this.data.productId
      }), console.log("ShareStore.isVideoShouldUpdate", n.default, !n.default.isVideoShouldUpdate, e), n.default.isVideoShouldUpdate ? this.getVideoUrl({
        productId: this.data.productId
      }) : n.default.productAdList && n.default.videoSrc ? this.setData({
        videoSrc: n.default.videoSrc,
        productAdList: n.default.productAdList,
        loading: !1
      }) : this.getVideoUrl(e)
    }
  },
  methods: {
    videoErrorCallback: function(e) {
      console.log("----videoErrorCallback", e)
    },
    linkWeapp: function() {
      wx.navigateTo({
        url: "/common/pages/webview/webview?url=https://developers.weixin.qq.com/community/business/doc/00020ec62e04b009cd8b757ff5600d"
      })
    },
    onEditBtn: function() {
      u({
        pageName: "tapPic",
        widgetId: "editVideo",
        action: 1,
        result: 1
      }), wx.navigateTo({
        url: "plugin-private://wx34345ae5855f892d/pages/productShare/shareVideo/edit/index?productId=" + this.data.productId
      })
    },
    getShareInfo: function() {
      return t(this, void 0, void 0, (function() {
        var e, t, o, i, s, d, u;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return r.trys.push([0, 2, , 3]), [4, a.genProductJumpUrl({
                productId: this.data.productId,
                formType: n.default.formType,
                source: n.default.source
              })];
            case 1:
              return (e = r.sent()).success && (t = e.productSimpleAd, o = e.appMsgShortUrl, i = e.productShortUrl, s = e.imgListSize, d = e.source, this.setData({
                productSimpleAd: t,
                appMsgShortUrl: o,
                productShortUrl: i,
                imgListSize: s,
                source: d
              })), [3, 3];
            case 2:
              return u = r.sent(), console.log("genProductJumpUrl error", u), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    getVideoUrl: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, i, a, d = this;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              e.style || (e.style = 1), this.setData({
                loading: !0
              }), r.label = 1;
            case 1:
              return r.trys.push([1, 4, , 5]), s.reporter.addReport({
                event_name: "asyncGenProductVideo",
                key: "0"
              }), s.reporter.send(), [4, o.post("wxatrade/api/shareLink/asyncGenProductVideo", e)];
            case 2:
              return 0 !== (t = r.sent()).ret ? (c > 0 && (setTimeout((function() {
                d.getVideoUrl(e)
              }), 100), c--), [2]) : (n.default.setVideoResKey(t.respKey), [4, this.handleGetProductVideoResult({
                respKey: t.respKey
              })]);
            case 3:
              return 0 === (i = r.sent()).ret && i.url ? (this.setData({
                videoSrc: i.url,
                productAdList: i.productAdList,
                loading: !1,
                getVideoDataError: !1
              }), n.default.setVideoInfo(i.url, i.productAdList)) : (s.reporter.addReport({
                event_name: "asyncGenProductVideo",
                key: "1",
                detail: "接口参数为：" + JSON.stringify(e) + "\n接口返回为：" + JSON.stringify(i)
              }), s.reporter.send(), this.setData({
                loading: !1,
                getVideoDataError: !0
              })), [3, 5];
            case 4:
              return a = r.sent(), s.reporter.addReport({
                event_name: "asyncGenProductVideo",
                key: "1",
                detail: "接口参数为：" + JSON.stringify(e) + "\n接口返回为：" + JSON.stringify(a)
              }), s.reporter.send(), wx.showToast({
                title: "生成视频失败，请稍后再试～",
                icon: "none",
                duration: 2e3
              }), this.setData({
                loading: !1,
                getVideoDataError: !0
              }), [3, 5];
            case 5:
              return [2]
          }
        }))
      }))
    },
    handleGetProductVideoResult: function(e) {
      return t(this, void 0, void 0, (function() {
        var i, n, a = this;
        return r(this, (function(s) {
          switch (s.label) {
            case 0:
              return {}, i = 10, [4, (n = function() {
                return t(a, void 0, void 0, (function() {
                  var t;
                  return r(this, (function(r) {
                    switch (r.label) {
                      case 0:
                        return r.trys.push([0, 4, , 7]), [4, o.post("wxatrade/api/shareLink/getProductVideoResult", e)];
                      case 1:
                        return 0 == +(null == (t = r.sent()) ? void 0 : t.ret) ? [2, t] : i > 0 ? (i--, [4, new Promise((function(e) {
                          setTimeout((function() {
                            var t = n();
                            e(t)
                          }), 500)
                        }))]) : [3, 3];
                      case 2:
                        return [2, r.sent()];
                      case 3:
                        return [3, 7];
                      case 4:
                        return r.sent(), i > 0 ? (i--, [4, new Promise((function(e) {
                          setTimeout((function() {
                            var t = n();
                            e(t)
                          }), 500)
                        }))]) : [3, 6];
                      case 5:
                        return [2, r.sent()];
                      case 6:
                        return [3, 7];
                      case 7:
                        return [2, {}]
                    }
                  }))
                }))
              })()];
            case 1:
              return [2, s.sent()]
          }
        }))
      }))
    },
    onTapCopyText: function(t) {
      var r, o;
      void 0 === t && (t = !0);
      var i = 3,
        n = "saveVideoWord";
      "object" === e(t) && (i = null === (o = null === (r = t.currentTarget) || void 0 === r ? void 0 : r.dataset) || void 0 === o ? void 0 : o.type);
      var a = this.data,
        s = a.productSimpleAd,
        d = s + "\n扩展链接（请粘贴到下方）：" + a.appMsgShortUrl,
        c = s + "\n优惠下单：" + a.productShortUrl;
      1 == +i ? (wx.setClipboardData({
        data: c
      }), n = "saveVideoChatWord") : 2 == +i ? (wx.setClipboardData({
        data: d
      }), n = "saveVideoChannelWord") : wx.setClipboardData({
        data: c + "\n\n" + d
      }), t && (wx.showToast({
        title: "已复制",
        icon: "success"
      }), u({
        pageName: "tapPic",
        widgetId: n,
        action: 1,
        result: 1
      }))
    },
    onTapSaveVideo: function(e) {
      return void 0 === e && (e = !0), t(this, void 0, void 0, (function() {
        var t, o, i, n;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return this.data.savingVideo || this.data.loading ? [2] : (t = this.data, o = t.videoSrc, i = t.productId, s.reporter.addReport({
                event_name: "onTapSaveVideo",
                key: "0",
                ext_key: o,
                detail: "保存视频的商品ID为：" + i
              }), s.reporter.send(), wx.showLoading({
                title: "保存中"
              }), this.setData({
                savingVideo: !0
              }), [4, this.saveVideo(o)]);
            case 1:
              return !(n = r.sent()).success && n.noAuth ? (s.reporter.addReport({
                event_name: "onTapSaveVideo",
                key: "1",
                ext_key: o,
                detail: "保存视频的商品ID为：" + i + "，视频保存结果为：" + JSON.stringify(n) + "，视频地址为：" + o
              }), s.reporter.send(), this.setData({
                savingVideo: !1
              }), this.setAuth(), [2]) : (this.setData({
                savingVideo: !1
              }), e && wx.showToast({
                title: "视频已保存",
                icon: "success"
              }), u({
                pageName: "tapPic",
                widgetId: "saveVideo",
                action: 1,
                result: 1
              }), [2])
          }
        }))
      }))
    },
    onTapCopyAndSave: function() {
      return t(this, void 0, void 0, (function() {
        return r(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.data.copyAndSaving ? [2] : (this.setData({
                copyAndSaving: !0
              }), [4, this.onTapSaveVideo(!1)]);
            case 1:
              return e.sent(), this.onTapCopyText(!1), wx.showToast({
                title: "已复制并保存",
                icon: "success"
              }), this.setData({
                copyAndSaving: !1
              }), u({
                pageName: "tapPic",
                widgetId: "saveVideoAndWord",
                action: 1,
                result: 1
              }), [2]
          }
        }))
      }))
    },
    saveVideo: function(e) {
      var o = this;
      return new Promise((function(i) {
        return t(o, void 0, void 0, (function() {
          var t;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return t = "", [4, new Promise((function(r) {
                  wx.downloadFile({
                    url: e,
                    success: function(e) {
                      console.log("res1.tempFilePath", e.tempFilePath), t = e.tempFilePath
                    },
                    complete: function(e) {
                      console.log("------ downloadFile complete", e), r(e)
                    }
                  })
                }))];
              case 1:
                return r.sent(), t ? (wx.saveVideoToPhotosAlbum({
                  filePath: t,
                  success: function() {
                    i({
                      success: !0
                    })
                  },
                  fail: function(e) {
                    e.errMsg.indexOf("saveVideoToPhotosAlbum:fail auth") >= 0 ? i({
                      success: !1,
                      noAuth: !0
                    }) : i({
                      success: !1
                    })
                  }
                }), [2]) : (i({
                  success: !1
                }), [2])
            }
          }))
        }))
      }))
    },
    setAuth: function() {
      wx.showModal({
        content: "允许“小商店助手”保存视频到相册",
        success: function(e) {
          e.confirm && wx.openSetting({
            success: function(e) {
              e.authSetting["scope.writePhotosAlbum"]
            }
          })
        }
      })
    },
    onTapEdit: function() {}
  }
});
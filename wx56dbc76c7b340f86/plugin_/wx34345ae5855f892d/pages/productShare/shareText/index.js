var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var i in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, n, o) {
    return new(n || (n = Promise))((function(i, s) {
      function r(t) {
        try {
          u(o.next(t))
        } catch (t) {
          s(t)
        }
      }

      function a(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          s(t)
        }
      }

      function u(t) {
        var e;
        t.done ? i(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(r, a)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  n = function(t, e) {
    var n, o, i, s, r = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function a(s) {
      return function(a) {
        return function(s) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; r;) try {
            if (n = 1, o && (i = 2 & s[0] ? o.return : s[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, s[1])).done) return i;
            switch (o = 0, i && (s = [2 & s[0], i.value]), s[0]) {
              case 0:
              case 1:
                i = s;
                break;
              case 4:
                return r.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                r.label++, o = s[1], s = [0];
                continue;
              case 7:
                s = r.ops.pop(), r.trys.pop();
                continue;
              default:
                if (!(i = r.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  r = 0;
                  continue
                }
                if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                  r.label = s[1];
                  break
                }
                if (6 === s[0] && r.label < i[1]) {
                  r.label = i[1], i = s;
                  break
                }
                if (i && r.label < i[2]) {
                  r.label = i[2], r.ops.push(s);
                  break
                }
                i[2] && r.ops.pop(), r.trys.pop();
                continue
            }
            s = e.call(t, r)
          } catch (t) {
            s = [6, t], o = 0
          } finally {
            n = i = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../../common/utils/cgi"),
  i = require("../../../libs/actionReport/commonReport"),
  s = require("../store/shareStore"),
  r = require("../methods/index"),
  a = i.default.getLogidReporter(21693),
  u = function(t) {
    t.source = 5, a(t)
  };
Component({
  properties: {
    productId: {
      type: String
    },
    fromCps: {
      type: Boolean
    },
    fromAppId: {
      type: String,
      value: ""
    }
  },
  data: {
    loading: !0,
    promotionWording: "",
    promotionUrl: "",
    imgUrls: [],
    savedCount: 0,
    savingImgs: !1,
    copyAndSaving: !1,
    singleImgSaving: {}
  },
  lifetimes: {
    ready: function() {
      this.getShareData()
    }
  },
  methods: {
    getShareInfo: function() {
      return e(this, void 0, void 0, (function() {
        var t = this;
        return n(this, (function(i) {
          return [2, new Promise((function(i, r) {
            return e(t, void 0, void 0, (function() {
              var t, e, a, u;
              return n(this, (function(n) {
                switch (n.label) {
                  case 0:
                    return [4, o.get("wxatrade/api/shareLink/getShareInfo", {
                      productId: this.data.productId,
                      shareType: "text",
                      formType: s.default.formType,
                      source: s.default.source
                    })];
                  case 1:
                    return (t = n.sent()).success ? (e = t.promotionUrl, a = t.promotionWording, (u = t.imgUrls || []).length > 9 && (u = u.slice(0, 9)), i({
                      promotionWording: a,
                      promotionUrl: e,
                      imgUrls: u
                    })) : r(new Error), [2]
                }
              }))
            }))
          }))]
        }))
      }))
    },
    getShareData: function() {
      return e(this, void 0, void 0, (function() {
        var t, e, o = this;
        return n(this, (function(n) {
          return wx.showLoading({
            title: "加载中"
          }), this.setData({
            loading: !0
          }), t = this.getShareInfo(), e = this.getProductQrCode(), Promise.all([t, e]).then((function(t) {
            wx.hideLoading(), console.log("---getShareData---", t);
            var e = t[0],
              n = e.promotionWording,
              i = e.promotionUrl,
              s = e.imgUrls;
            t.length > 1 && t[1] && t[1].base64Url && s.push(t[1].base64Url), console.log("---getShareData---", s), o.setData({
              promotionWording: n,
              promotionUrl: i,
              imgUrls: s,
              loading: !1
            })
          })).catch((function(t) {
            throw console.error("getShareData.err>>>", t), wx.hideLoading(), new Error(t)
          })), [2]
        }))
      }))
    },
    getProductQrCode: function() {
      var t = this;
      return new Promise((function(o) {
        return e(t, void 0, void 0, (function() {
          var t;
          return n(this, (function(e) {
            console.log("----", this.data.fromCps), t = {
              productId: this.data.productId,
              isCps: this.data.fromCps ? 1 : 0,
              appid: this.data.fromAppId
            };
            try {
              wx.request({
                header: {
                  Cookie: "data_appid=wx34345ae5855f892d"
                },
                method: "GET",
                url: "https://mp.weixin.qq.com/mtrade/api/poster/getProductDetailCode",
                data: t,
                success: function(t) {
                  var e;
                  console.log("wx.request success", t), o(null === (e = t.data) || void 0 === e ? void 0 : e.respBuffer)
                },
                fail: function(t) {
                  console.log("wx.request fail", t), o({})
                }
              })
            } catch (t) {
              o({
                err: t
              })
            }
            return [2]
          }))
        }))
      }))
    },
    onTapPic: function(o) {
      return e(this, void 0, void 0, (function() {
        var e, i, s, r, a, c, d = this;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return e = o.currentTarget.dataset, i = e.pic, s = e.index, i || 1 !== this.data.singleImgSaving[s] ? ((r = t({}, this.data.singleImgSaving))[s] = 1, this.setData({
                singleImgSaving: r
              }), [4, this.saveImage(i, s)]) : [2];
            case 1:
              return !(a = n.sent()).success && a.noAuth ? (r[s] = 0, this.setAuth()) : a.success ? r[s] = 2 : r[s] = 3, this.setData(((c = {})["singleImgSaving." + s] = r[s], c)), 2 === r[s] && setTimeout((function() {
                var e, n = t({}, d.data.singleImgSaving);
                2 === n[s] && (n[s] = 0, d.setData(((e = {})["singleImgSaving." + s] = n[s], e)))
              }), 2e3), u({
                pageName: "tapPic",
                widgetId: "tapPic",
                result: 1,
                action: 1
              }), [2]
          }
        }))
      }))
    },
    onTapCopyText: function(t) {
      void 0 === t && (t = !0);
      var e = this.data,
        n = e.promotionWording,
        o = e.promotionUrl;
      wx.setClipboardData({
        data: n + "\n" + o
      }), t && (wx.showToast({
        title: "已复制",
        icon: "success"
      }), u({
        pageName: "saveWord",
        widgetId: "saveWord",
        result: 1,
        action: 1
      }))
    },
    onTapSaveImgs: function(t) {
      return void 0 === t && (t = !0), e(this, void 0, void 0, (function() {
        var e, o, i, s;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return this.data.savingImgs ? [2] : (this.setData({
                savingImgs: !0
              }), e = this.data.imgUrls, [4, this.saveImage(e[0])]);
            case 1:
              if (!(o = n.sent()).success && o.noAuth) return this.setData({
                savingImgs: !1
              }), this.setAuth(), [2];
              for (o.success && this.setData({
                  savedCount: 1
                }), i = [], s = 1; s < e.length; s++) i.push(this.saveImage(e[s], s));
              return [4, Promise.all(i)];
            case 2:
              return n.sent(), this.setData({
                savingImgs: !1
              }), this.data.savedCount === e.length && t && (wx.showToast({
                title: "已保存",
                icon: "success"
              }), u({
                pageName: "savePic",
                widgetId: "savePic",
                result: 1,
                action: 1
              })), this.setData({
                savedCount: 0
              }), [2]
          }
        }))
      }))
    },
    onTapCopyAndSave: function() {
      return e(this, void 0, void 0, (function() {
        return n(this, (function(t) {
          switch (t.label) {
            case 0:
              return this.data.copyAndSaving ? [2] : (this.setData({
                copyAndSaving: !0
              }), [4, this.onTapSaveImgs(!1)]);
            case 1:
              return t.sent(), this.onTapCopyText(!1), wx.showToast({
                title: "已复制并保存",
                icon: "success"
              }), this.setData({
                copyAndSaving: !1
              }), u({
                pageName: "savePicAndWord",
                widgetId: "savePicAndWord",
                result: 1,
                action: 1
              }), [2]
          }
        }))
      }))
    },
    saveImage: function(t, o) {
      var i = this;
      return void 0 === o && (o = 0), new Promise((function(s) {
        return e(i, void 0, void 0, (function() {
          var e;
          return n(this, (function(n) {
            switch (n.label) {
              case 0:
                return e = {}, t.startsWith("http") ? [4, this.saveHttpImage(t)] : [3, 2];
              case 1:
                return e = n.sent(), [3, 4];
              case 2:
                return [4, r.saveBase64Img(t, this.data.productId + "_" + o)];
              case 3:
                e = n.sent(), this.setData({
                  savedCount: this.data.savedCount + 1
                }), n.label = 4;
              case 4:
                return s(e), [2]
            }
          }))
        }))
      }))
    },
    saveHttpImage: function(t) {
      var o = this;
      return new Promise((function(i) {
        return e(o, void 0, void 0, (function() {
          var e, o = this;
          return n(this, (function(n) {
            switch (n.label) {
              case 0:
                return e = "", [4, new Promise((function(n) {
                  wx.getImageInfo({
                    src: t,
                    success: function(t) {
                      e = t.path
                    },
                    complete: n
                  })
                }))];
              case 1:
                return n.sent(), e ? (wx.saveImageToPhotosAlbum({
                  filePath: e,
                  success: function() {
                    o.setData({
                      savedCount: o.data.savedCount + 1
                    }), i({
                      success: !0
                    })
                  },
                  fail: function(t) {
                    t.errMsg.indexOf("saveImageToPhotosAlbum:fail auth") >= 0 ? i({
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
        content: "允许“小商店助手”保存图片到相册",
        success: function(t) {
          t.confirm && wx.openSetting({
            success: function(t) {
              t.authSetting["scope.writePhotosAlbum"]
            }
          })
        }
      })
    },
    onTapTipLink: function() {
      wx.navigateTo({
        url: "/common/pages/webview/webview?url=" + encodeURIComponent("https://developers.weixin.qq.com/community/business/doc/0000e265b90e00615a2b7c6c75b00d")
      })
    }
  }
});
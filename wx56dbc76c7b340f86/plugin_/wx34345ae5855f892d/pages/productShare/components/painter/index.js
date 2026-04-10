var t = function(t, e, o, n) {
    return new(o || (o = Promise))((function(r, i) {
      function a(t) {
        try {
          c(n.next(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        try {
          c(n.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function c(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(a, s)
      }
      c((n = n.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var o, n, r, i, a = {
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (o = 1, n && (r = 2 & i[0] ? n.return : i[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, i[1])).done) return r;
            switch (n = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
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
                if (!(r = a.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  a = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  a.label = i[1];
                  break
                }
                if (6 === i[0] && a.label < r[1]) {
                  a.label = r[1], r = i;
                  break
                }
                if (r && a.label < r[2]) {
                  a.label = r[2], a.ops.push(i);
                  break
                }
                r[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            i = e.call(t, a)
          } catch (t) {
            i = [6, t], n = 0
          } finally {
            o = r = 0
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
var o = require("../../../../libs/cgi"),
  n = require("../../store/shareStore");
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
    }
  },
  data: {
    paintPallette: {},
    posterImgHeight: "",
    posterImgSrc: "",
    bgColor: "",
    isLoading: !0,
    loadingStyle: "",
    startTime: 0
  },
  attached: function() {
    n.default.init(this);
    var t = wx.getSystemInfoSync().windowHeight;
    console.log("----windowHeight", t);
    var e = Math.floor(t - 184 - 34);
    this.setData({
      posterImgHeight: e + "px"
    })
  },
  methods: {
    saveImage: function() {
      return t(this, void 0, void 0, (function() {
        var t, o;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.data.posterImgSrc ? (t = this.data.posterImgSrc, o = "", [4, new Promise((function(e) {
                wx.getImageInfo({
                  src: t,
                  success: function(t) {
                    o = t.path
                  },
                  complete: e
                })
              }))]) : [2];
            case 1:
              return e.sent(), o ? (wx.saveImageToPhotosAlbum({
                filePath: o,
                success: function() {
                  wx.showToast({
                    title: "保存成功",
                    duration: 1500
                  })
                },
                fail: function(t) {
                  console.log("授权失败----------------"), console.log(t), t.errMsg.indexOf("saveImageToPhotosAlbum:fail auth") >= 0 && (console.log("打开设置窗口"), wx.showModal({
                    content: "允许“小商店助手”保存图片到相册",
                    cancelText: "取消",
                    confirmText: "确认",
                    success: function() {
                      wx.openSetting({
                        success: function(t) {
                          console.log(t), t.authSetting["scope.writePhotosAlbum"] ? console.log("获取权限成功，再次点击图片保存到相册") : console.log("获取权限失败")
                        },
                        fail: function(t) {
                          console.log(t)
                        }
                      })
                    }
                  }))
                }
              }), this.triggerEvent("saveImage", {
                path: t
              }), [2]) : (wx.showToast({
                title: "保存失败，请稍后再试",
                duration: 1500
              }), [2])
          }
        }))
      }))
    },
    genProductPoster: function() {
      var r;
      return t(this, void 0, void 0, (function() {
        var t, i, a, s;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              t = n.default.productInfoMap[this.data.productId], i = (null === (r = null == t ? void 0 : t.coupons) || void 0 === r ? void 0 : r.map((function(t) {
                var e;
                return null === (e = null == t ? void 0 : t.couponKey) || void 0 === e ? void 0 : e.couponId
              }))) || [], e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), [4, o.default.genProductPoster({
                productId: this.data.productId,
                source: 5,
                shareType: "poster",
                couponIdList: i
              })];
            case 2:
              return a = e.sent(), this.setData({
                isLoading: !1
              }), 0 !== a.errcode && wx.showToast({
                title: "系统繁忙，请稍后再试",
                duration: 1500
              }), 0 === a.errcode && this.setData({
                posterImgSrc: a.url,
                bgColor: a.color
              }), [3, 4];
            case 3:
              return s = e.sent(), console.error(s), wx.showToast({
                title: "系统繁忙，请稍后再试",
                duration: 1500
              }), this.setData({
                isLoading: !1
              }), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    }
  },
  observers: {
    showPaint: function(t) {
      t && this.genProductPoster()
    }
  }
});
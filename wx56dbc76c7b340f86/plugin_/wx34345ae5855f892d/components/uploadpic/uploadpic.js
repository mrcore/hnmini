var t = function(t, e, i, r) {
    return new(i || (i = Promise))((function(a, n) {
      function o(t) {
        try {
          u(r.next(t))
        } catch (t) {
          n(t)
        }
      }

      function s(t) {
        try {
          u(r.throw(t))
        } catch (t) {
          n(t)
        }
      }

      function u(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof i ? e : new i((function(t) {
          t(e)
        }))).then(o, s)
      }
      u((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var i, r, a, n, o = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
          if (i) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (i = 1, r && (a = 2 & n[0] ? r.return : n[0] ? r.throw || ((a = r.return) && a.call(r), 0) : r.next) && !(a = a.call(r, n[1])).done) return a;
            switch (r = 0, a && (n = [2 & n[0], a.value]), n[0]) {
              case 0:
              case 1:
                a = n;
                break;
              case 4:
                return o.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                o.label++, r = n[1], n = [0];
                continue;
              case 7:
                n = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(a = o.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  o = 0;
                  continue
                }
                if (3 === n[0] && (!a || n[1] > a[0] && n[1] < a[3])) {
                  o.label = n[1];
                  break
                }
                if (6 === n[0] && o.label < a[1]) {
                  o.label = a[1], a = n;
                  break
                }
                if (a && o.label < a[2]) {
                  o.label = a[2], o.ops.push(n);
                  break
                }
                a[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            n = e.call(t, o)
          } catch (t) {
            n = [6, t], r = 0
          } finally {
            i = a = 0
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
var i = require("../../libs/request/base/requestPassKey");
Component({
  options: {
    styleIsolation: "shared"
  },
  properties: {
    label: {
      type: String,
      value: "上传图片"
    },
    tips: {
      type: String,
      value: ""
    },
    limit: {
      type: Number,
      value: 9
    },
    error: {
      type: String,
      value: ""
    },
    picData: {
      type: Array,
      value: []
    },
    realAppid: {
      type: String,
      value: ""
    }
  },
  data: {
    actionSheet: {
      open: !1,
      title: "",
      actions: [],
      data: {}
    },
    locked: !1,
    picList: [],
    mediaIdList: []
  },
  observers: {
    picData: function(t) {
      if (!this.data.locked) {
        var e = [];
        t.forEach((function(t) {
          var i = {
            url: t.url,
            mediaId: t.mediaId,
            loading: !1,
            error: ""
          };
          e.push(i)
        })), this.setData({
          picList: e
        })
      }
    }
  },
  methods: {
    uploadPicList: function(i) {
      return t(this, void 0, void 0, (function() {
        var t, r, a = this;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              this.setData({
                locked: !0
              }), e.label = 1;
            case 1:
              return e.trys.push([1, 3, , 4]), t = [], i.forEach((function(e) {
                t.push(a.uploadPic(e))
              })), [4, Promise.all(t)];
            case 2:
              return e.sent(), this.setData({
                locked: !1
              }), [3, 4];
            case 3:
              return r = e.sent(), console.error(r), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    uploadPic: function(r) {
      return t(this, void 0, void 0, (function() {
        var t, a = this;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, i.getUrlPassKey(this.properties.realAppid)];
            case 1:
              return t = e.sent(), [2, new Promise((function(e, n) {
                var o = a.data.picList.length,
                  s = Array.from(a.data.picList),
                  u = {
                    url: r,
                    mediaId: "",
                    loading: !0,
                    error: "上传失败"
                  };
                s.push(u), a.setData({
                  picList: s
                });
                var c = "https://wxardm.weixin.qq.com/wxaweb/uploadimg2media?" + t;
                console.log("upload url", c), i.uploadFile({
                  url: c,
                  filePath: r,
                  name: "file",
                  formData: {},
                  success: function(t) {
                    var i, r;
                    console.log("wx.uploadFile resp:", t);
                    var s = JSON.parse(t.data);
                    u.loading = !1, s.temp_media_id && s.temp_pic_url ? (u.error = "", u.mediaId = s.temp_media_id, a.setData(((i = {})["picList[" + o + "]"] = u, i)), a._triggerUpdate(), e()) : (a.setData(((r = {})["picList[" + o + "]"] = u, r)), n())
                  },
                  fail: function() {
                    var t;
                    u.loading = !1, a.setData(((t = {})["picList[" + o + "]"] = u, t)), n()
                  }
                })
              }))]
          }
        }))
      }))
    },
    onTapPic: function(t) {
      var e = this,
        i = 1 * t.currentTarget.dataset.idx,
        r = Array.from(this.data.picList),
        a = r[i];
      if (!a.loading) {
        var n = [{
          text: "删除图片",
          type: "warn",
          success: function() {
            r.splice(i, 1), e.setData({
              picList: r
            }), e._triggerUpdate()
          }
        }];
        a.error || n.push({
          text: "查看图片",
          success: function() {
            wx.previewImage({
              current: a.url,
              urls: r.map((function(t) {
                return t.url
              }))
            })
          }
        }), this.setData({
          "actionSheet.open": !0,
          "actionSheet.actions": n,
          "actionSheet.data": {
            idx: i
          }
        })
      }
    },
    onTapUploadPicButton: function() {
      return t(this, void 0, void 0, (function() {
        var t = this;
        return e(this, (function(e) {
          return this.data.picList.length >= this.properties.limit || wx.chooseImage({
            count: this.properties.limit - this.data.picList.length,
            success: function(e) {
              var i = e.tempFilePaths;
              t.uploadPicList(i)
            }
          }), [2]
        }))
      }))
    },
    _triggerUpdate: function() {
      var t = this.data.picList.filter((function(t) {
        return !t.error && !t.loading
      })).map((function(t) {
        return {
          mediaId: t.mediaId,
          url: t.url
        }
      }));
      this.triggerEvent("update", {
        list: t
      })
    }
  }
});
var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, r = 1, o = arguments.length; r < o; r++)
        for (var n in t = arguments[r]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, r, o) {
    return new(r || (r = Promise))((function(n, a) {
      function i(e) {
        try {
          u(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          u(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function u(e) {
        var t;
        e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(i, s)
      }
      u((o = o.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, o, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) return n;
            switch (o = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            r = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("../../libs/actionReport/commonReport"),
  n = require("./poster/groupDetailPoster"),
  a = require("../../behaviors/commonBehavior"),
  i = o.default.getLogidReporter(22225);
Page({
  behaviors: [a.default],
  groupDetailPoster: null,
  data: {
    showHomeIcon: !1,
    groupInfo: {
      name: "",
      desc: "",
      qrcode: "",
      headImg: "",
      title: ""
    },
    savingImg: !1,
    reportQuery: {
      pageName: "page_wxminishop_group_QRcode_detail",
      widgetId: "minishop_group_QRcode_download",
      openGroupId: ""
    },
    platform: o.default.systemInfo.platform
  },
  onLoad: function() {
    var t, r = this,
      o = function(t) {
        var o = e({}, t.groupInfo),
          n = e(e(e({}, t.reportQuery), r.data.reportQuery), {
            openGroupId: o.qrcode
          });
        r.setData({
          groupInfo: o,
          reportQuery: n
        }), i(e(e({}, r.data.reportQuery), {
          action: 2
        })), r.drawPoster()
      },
      n = wx.getEnterOptionsSync(),
      a = (null === (t = null == n ? void 0 : n.referrerInfo) || void 0 === t ? void 0 : t.extraData) || {};
    if (console.log("launchExtraData", n), a.navigateMiniProgramMsg) {
      var s = a.navigateMiniProgramMsg,
        u = s.path,
        c = s.method,
        l = s.data;
      "pages/groupDetail/groupDetail" === u && "init" === c && o(l)
    }
    var f = this.getOpenerEventChannel();
    f && f.on("init", o)
  },
  onTapSave: function() {
    return t(this, void 0, void 0, (function() {
      var t, o;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return t = this.data.groupInfo.qrcode, this.data.savingImg ? [2] : (this.setData({
              savingImg: !0
            }), [4, this.saveImage(t)]);
          case 1:
            return o = r.sent(), this.setData({
              savingImg: !1
            }), !o.success && o.noAuth ? (this.setAuth(), [2]) : (o.success ? wx.showToast({
              title: "图片已保存",
              icon: "success"
            }) : (console.log(o.errmgs), wx.showToast({
              title: o.errmsg,
              icon: "none"
            })), i(e(e({}, this.data.reportQuery), {
              action: 1
            })), [2])
        }
      }))
    }))
  },
  previewImage: function(e) {
    wx.previewImage({
      current: e,
      urls: [e]
    })
  },
  saveImage: function(e) {
    var o = this;
    return new Promise((function(n) {
      return t(o, void 0, void 0, (function() {
        var t, o;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return t = "", o = "ok", this.groupDetailPoster ? [3, 2] : [4, new Promise((function(r) {
                wx.getImageInfo({
                  src: e,
                  success: function(r) {
                    t = r.path, console.log("imageInfo", r, t, e)
                  },
                  fail: function(e) {
                    o = e.errMsg
                  },
                  complete: r
                })
              }))];
            case 1:
              if (r.sent(), !t) return n({
                success: !1,
                errmsg: o
              }), [2];
              r.label = 2;
            case 2:
              return wx.saveImageToPhotosAlbum({
                filePath: this.groupDetailPoster || t,
                success: function() {
                  n({
                    success: !0
                  })
                },
                fail: function(e) {
                  o = e.errMsg, e.errMsg.indexOf("saveImageToPhotosAlbum:fail auth") >= 0 ? n({
                    success: !1,
                    noAuth: !0,
                    errmsg: o
                  }) : n({
                    success: !1,
                    errmsg: o
                  })
                }
              }), [2]
          }
        }))
      }))
    }))
  },
  setAuth: function() {
    wx.showModal({
      content: "允许保存图片到相册",
      success: function(e) {
        e.confirm && wx.openSetting({
          success: function(e) {
            e.authSetting["scope.writePhotosAlbum"]
          }
        })
      }
    })
  },
  drawPoster: function() {
    var o = this;
    try {
      this.createSelectorQuery().select("#groupDetailPoster").node().exec((function(a) {
        return t(o, void 0, void 0, (function() {
          var t, o, i, s;
          return r(this, (function(r) {
            switch (r.label) {
              case 0:
                return t = a[0].node, o = t.getContext("2d"), i = new n.default(t, o), s = this, [4, i.paint(e(e({}, this.data.groupInfo), {
                  bgI: "https://res.wx.qq.com/op_res/haN1M-rFjwlCgNX8ijqcl-oA4490xOaJuVrtcAEAKo8qsMiv92iAtj5kKbn_DexohIUggwr7xSG0MHXuCID3UQ"
                }))];
              case 1:
                return s.groupDetailPoster = r.sent(), [2]
            }
          }))
        }))
      }))
    } catch (e) {
      console.log(e)
    }
  }
});
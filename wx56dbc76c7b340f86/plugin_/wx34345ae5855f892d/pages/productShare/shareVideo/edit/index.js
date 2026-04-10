var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, a = 1, i = arguments.length; a < i; a++)
        for (var r in e = arguments[a]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, a, i) {
    return new(a || (a = Promise))((function(r, o) {
      function d(t) {
        try {
          s(i.next(t))
        } catch (t) {
          o(t)
        }
      }

      function n(t) {
        try {
          s(i.throw(t))
        } catch (t) {
          o(t)
        }
      }

      function s(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(d, n)
      }
      s((i = i.apply(t, e || [])).next())
    }))
  },
  a = function(t, e) {
    var a, i, r, o, d = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: n(0),
      throw: n(1),
      return: n(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function n(o) {
      return function(n) {
        return function(o) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; d;) try {
            if (a = 1, i && (r = 2 & o[0] ? i.return : o[0] ? i.throw || ((r = i.return) && r.call(i), 0) : i.next) && !(r = r.call(i, o[1])).done) return r;
            switch (i = 0, r && (o = [2 & o[0], r.value]), o[0]) {
              case 0:
              case 1:
                r = o;
                break;
              case 4:
                return d.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                d.label++, i = o[1], o = [0];
                continue;
              case 7:
                o = d.ops.pop(), d.trys.pop();
                continue;
              default:
                if (!(r = d.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  d = 0;
                  continue
                }
                if (3 === o[0] && (!r || o[1] > r[0] && o[1] < r[3])) {
                  d.label = o[1];
                  break
                }
                if (6 === o[0] && d.label < r[1]) {
                  d.label = r[1], r = o;
                  break
                }
                if (r && d.label < r[2]) {
                  d.label = r[2], d.ops.push(o);
                  break
                }
                r[2] && d.ops.pop(), d.trys.pop();
                continue
            }
            o = e.call(t, d)
          } catch (t) {
            o = [6, t], i = 0
          } finally {
            a = r = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, n])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i, r = require("../../../../common/utils/cgi"),
  o = require("../../../../libs/actionReport/commonReport"),
  d = require("../../../../common/utils/enmu"),
  n = require("../../store/shareStore"),
  s = require("../../../../libs/reporter"),
  u = require("../../../../behaviors/commonBehavior"),
  l = o.default.getLogidReporter(21693),
  c = function(t) {
    t.source = 5, l(t)
  },
  f = 2;
Page({
  behaviors: [u.default],
  data: {
    productId: "",
    editType: 0,
    showEditText: !1,
    defaultWording: "文字生成中...",
    styleKey: 1,
    styleInfo: [],
    productAdList: [],
    loading: !1,
    videoDataMap: {}
  },
  onUnload: function() {
    n.default.setIsVideoShouldUpdate(!0)
  },
  onLoad: function(e) {
    if (e.productId && this.setData({
        productId: e.productId
      }), n.default.init(this), this.getVideoStyle({
        productId: e.productId
      }), console.log("---看看缓存情况", n.default, n.default.videoStyle), n.default.videoSrc) {
      var a = t(t({}, this.data.videoDataMap), n.default.videoDataMap),
        i = +n.default.videoStyle || 1;
      a[i] || (a[i] = {});
      var r = this.setDefaultWord(n.default.productAdList);
      a[i].videoSrc = n.default.videoSrc, a[i].productAdList = n.default.productAdList, a[i].defaultWording = r, this.setData({
        videoSrc: n.default.videoSrc,
        productAdList: n.default.productAdList,
        styleKey: i,
        videoDataMap: a,
        defaultWording: r
      })
    } else this.getVideoUrl({
      productId: e.productId,
      style: 1
    }, n.default.videoResKey);
    c({
      pageName: "tapPic",
      widgetId: "videoEditModule",
      action: 3,
      result: 1
    })
  },
  onHide: function() {
    clearTimeout(i)
  },
  handleEditType: function(t) {
    var e = +t.target.dataset.type;
    this.setData({
      editType: e
    })
  },
  handleEditText: function() {
    c({
      pageName: "tapPic",
      widgetId: "videoWordEdit",
      action: 1,
      result: 1
    }), this.setData({
      showEditText: !0
    })
  },
  videoErrorCallback: function(t) {
    console.log("视频错误信息:"), console.log(t.detail.errMsg)
  },
  getVideoStyle: function(t) {
    return e(this, void 0, void 0, (function() {
      var e, i;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            return [4, r.get("wxatrade/api/shareLink/getProductVideoStyle", t)];
          case 1:
            return 0 === (e = a.sent()).ret && (i = e.styleInfo || [], this.setData({
              styleInfo: i
            })), [2]
        }
      }))
    }))
  },
  getVideoUrl: function(t, r) {
    return e(this, void 0, void 0, (function() {
      var e = this;
      return a(this, (function(a) {
        return clearTimeout(i), i = setTimeout((function() {
          e.getVideoUrlReq(t, r)
        }), 100), [2]
      }))
    }))
  },
  getVideoUrlReq: function(i, o) {
    return e(this, void 0, void 0, (function() {
      var e, d, u, l, c, p, h = this;
      return a(this, (function(a) {
        switch (a.label) {
          case 0:
            this.setData({
              loading: !0
            }), a.label = 1;
          case 1:
            return a.trys.push([1, 5, , 6]), (e = o) ? [3, 3] : [4, r.post("wxatrade/api/shareLink/asyncGenProductVideo", i)];
          case 2:
            if (0 !== (d = a.sent()).ret) return wx.hideLoading(), f > 0 && (setTimeout((function() {
              h.getVideoUrlReq(i)
            }), 100), f--), [2];
            e = d.respKey, a.label = 3;
          case 3:
            return (u = t({}, this.data.videoDataMap))[this.data.styleKey] || (u[this.data.styleKey] = {}), u[this.data.styleKey].respKey = e, this.setData({
              videoDataMap: u
            }), [4, this.handleGetProductVideoResult({
              respKey: e
            })];
          case 4:
            return l = a.sent(), wx.hideLoading(), s.reporter.addReport({
              event_name: "asyncGenProductVideo",
              key: "0"
            }), s.reporter.send(), 0 === l.ret ? (c = this.setDefaultWord(l.productAdList), u[this.data.styleKey].videoSrc = l.url || l.middleVideoUrl || l.headerVideoUrl, u[this.data.styleKey].productAdList = l.productAdList, u[this.data.styleKey].defaultWording = c, this.setData({
              videoSrc: l.url || l.middleVideoUrl || l.headerVideoUrl,
              productAdList: l.productAdList,
              loading: !1,
              defaultWording: c,
              videoDataMap: u
            }), n.default.setVideoInfo(l.url, l.productAdList, this.data.styleKey), [2]) : (s.reporter.addReport({
              event_name: "asyncGenProductVideo",
              key: "1",
              detail: "接口参数为：" + JSON.stringify(i) + "\n接口返回为：" + JSON.stringify(l)
            }), s.reporter.send(), [3, 6]);
          case 5:
            return p = a.sent(), s.reporter.addReport({
              event_name: "asyncGenProductVideo",
              key: "1",
              detail: "接口参数为：" + JSON.stringify(i) + "\n接口返回为：" + JSON.stringify(p)
            }), s.reporter.send(), wx.showToast({
              title: "系统繁忙，请稍后再试～",
              icon: "none",
              duration: 2e3
            }), this.setData({
              loading: !1
            }), [3, 6];
          case 6:
            return [2]
        }
      }))
    }))
  },
  handleGetProductVideoResult: function(t) {
    return e(this, void 0, void 0, (function() {
      var i, o, d = this;
      return a(this, (function(n) {
        switch (n.label) {
          case 0:
            return {}, i = 30, [4, (o = function() {
              return e(d, void 0, void 0, (function() {
                var e;
                return a(this, (function(a) {
                  switch (a.label) {
                    case 0:
                      return a.trys.push([0, 4, , 7]), [4, r.post("wxatrade/api/shareLink/getProductVideoResult", t)];
                    case 1:
                      return 0 == +(null == (e = a.sent()) ? void 0 : e.ret) ? [2, e] : i > 0 ? (i--, [4, new Promise((function(t) {
                        setTimeout((function() {
                          var e = o();
                          t(e)
                        }), 500)
                      }))]) : [3, 3];
                    case 2:
                      return [2, a.sent()];
                    case 3:
                      return [3, 7];
                    case 4:
                      return a.sent(), i > 0 ? (i--, [4, new Promise((function(t) {
                        setTimeout((function() {
                          var e = o();
                          t(e)
                        }), 500)
                      }))]) : [3, 6];
                    case 5:
                      return [2, a.sent()];
                    case 6:
                      return [3, 7];
                    case 7:
                      return [2, {}]
                  }
                }))
              }))
            })()];
          case 1:
            return [2, n.sent()]
        }
      }))
    }))
  },
  handleStyleChange: function(t) {
    var e;
    c({
      pageName: "tapPic",
      widgetId: "videoStyleChange",
      action: 1,
      result: 1
    });
    var a = this.data,
      i = a.productId,
      r = a.productAdList,
      o = a.videoDataMap;
    if (!this.data.loading) {
      var d = t.currentTarget.dataset.key;
      this.setData({
        styleKey: d
      }), console.log("----videoDataMap", o), o[d] ? this.setData({
        videoSrc: o[d].videoSrc,
        productAdList: o[d].productAdList,
        defaultWording: o[d].defaultWording
      }) : this.getVideoUrl({
        productId: i,
        style: +d,
        headWords: [{
          word: r
        }]
      }, null === (e = o[d]) || void 0 === e ? void 0 : e.respKey)
    }
  },
  handleFinished: function() {
    if (!this.data.loading) {
      c({
        pageName: "tapPic",
        widgetId: "videoWordEditFinished",
        action: 1,
        result: 1
      });
      var t = this.data,
        e = t.productId,
        a = t.productAdList,
        i = t.styleKey;
      n.default.setVideoParams({
        productId: e,
        headWords: [{
          word: a
        }],
        styleKey: i
      }), n.default.setIsVideoShouldUpdate(!1), n.default.setVideoDataMap(this.data.videoDataMap), wx.setStorageSync(d.cacheKey.shareCurrentTab, 3), wx.navigateBack({
        delta: 1
      })
    }
  },
  closeEditText: function() {
    this.setData({
      showEditText: !1
    })
  },
  handleConfirmText: function(t) {
    var e = this.data,
      a = e.productId,
      i = e.styleKey,
      r = (t.detail.ads || "").split("\n"),
      o = this.setDefaultWord(r);
    this.setData({
      productAdList: r,
      defaultWording: o,
      showEditText: !1,
      videoDataMap: {}
    }), n.default.setVideoDataMap({}), this.getVideoUrl({
      productId: a,
      style: +i,
      headWords: [{
        word: r
      }]
    })
  },
  setDefaultWord: function(t) {
    return t.filter((function(t) {
      return "" !== t && void 0 !== t
    }))[0]
  },
  onTapNavBack: function() {
    this.data.loading ? (n.default.setIsVideoShouldUpdate(!0), n.default.setVideoDataMap(this.data.videoDataMap)) : n.default.setIsVideoShouldUpdate(!1)
  }
});
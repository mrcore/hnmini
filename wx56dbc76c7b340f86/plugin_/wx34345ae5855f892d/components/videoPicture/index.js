var t = function(t, e, a, n) {
    return new(a || (a = Promise))((function(o, i) {
      function r(t) {
        try {
          l(n.next(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        try {
          l(n.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function l(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(r, s)
      }
      l((n = n.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var a, n, o, i, r = {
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
          if (a) throw new TypeError("Generator is already executing.");
          for (; r;) try {
            if (a = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
            switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return r.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                r.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = r.ops.pop(), r.trys.pop();
                continue;
              default:
                if (!(o = r.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  r = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  r.label = i[1];
                  break
                }
                if (6 === i[0] && r.label < o[1]) {
                  r.label = o[1], o = i;
                  break
                }
                if (o && r.label < o[2]) {
                  r.label = o[2], r.ops.push(i);
                  break
                }
                o[2] && r.ops.pop(), r.trys.pop();
                continue
            }
            i = e.call(t, r)
          } catch (t) {
            i = [6, t], n = 0
          } finally {
            a = o = 0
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
var a, n = require("../../libs/actionReport/commonReport"),
  o = require("../../libs/reporter"),
  i = require("../../libs/clientIp");
Component({
  properties: {
    propImg: {
      type: Array,
      value: []
    },
    propIsShareTimeLine: {
      type: Boolean,
      value: !1
    },
    propVideo: {
      type: Object,
      value: {}
    }
  },
  data: {
    autoplay: !1,
    controls: !0,
    video: !0,
    play: !1,
    fullScreen: !1,
    currentHeadSwiperIndex: 1,
    startSwiperIndex: 0,
    videoContext: null,
    dialog: {},
    networkType: "",
    swiperIdx: 0,
    autoPlayVideo: null,
    allowReport: !0
  },
  attached: function() {
    this.initData(), this.addReport("总量")
  },
  observers: {},
  methods: {
    addReport: function(a, n) {
      return void 0 === n && (n = {}), t(this, void 0, void 0, (function() {
        var t, r, s;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return t = this.properties.propVideo, r = {
                info: n,
                propVideo: t
              }, "失败" !== a ? [3, 2] : (s = r, [4, i.default.getIp()]);
            case 1:
              s.ip = e.sent(), e.label = 2;
            case 2:
              return o.reporter.addReport({
                event_name: "videoDownload",
                key: a,
                detail: r
              }), o.reporter.send(), [2]
          }
        }))
      }))
    },
    handleError: function(t) {
      this.addReport("失败", t)
    },
    handleWaiting: function() {
      this.addReport("缓冲")
    },
    handlePause: function() {
      this.addReport("暂停")
    },
    initData: function() {
      var t = this,
        e = wx.createVideoContext("item-head-video", this);
      this.data.propVideo && (console.log("this.data.imgList", this.data.propVideo), this.data.propImg.length && this.setData({
        videoContext: e,
        startSwiperIndex: this.data.propImg.length ? 1 : 0
      }, (function() {
        t.getNetWorkType(), console.log("this.data.propImg", t.data.propImg)
      })))
    },
    getNetWorkType: function() {
      var t = this;
      wx.getNetworkType({
        success: function(e) {
          var n = e.networkType;
          console.log("networkType", n), t.setData({
            networkType: n
          }), "wifi" === n && (a = setTimeout((function() {
            t.videoPlay()
          }), 1e3))
        }
      })
    },
    videoPlay: function() {
      var t = this.data.videoContext;
      this.addReport("播放"), this.setData({
        play: !0,
        autoplay: !0
      }, (function() {
        t.play()
      }))
    },
    videoPause: function() {
      var t = this.data.videoContext;
      this.setData({
        play: !1,
        autoplay: !1
      }, (function() {
        t.pause()
      }))
    },
    handleFullScreenChange: function() {
      var t = this.data.fullScreen;
      this.setData({
        fullScreen: !t
      })
    },
    handleSwapeShow: function(t) {
      var e = t.target.dataset,
        a = this.data.videoContext;
      "video" === e.target ? this.setData({
        video: !0,
        left: !1,
        play: !1,
        showCounter: !1
      }) : this.setData({
        video: !1,
        left: !0,
        showCounter: !0
      }), a.pause()
    },
    handleVideoEnded: function() {
      this.addReport("播放到末尾");
      var t = wx.createVideoContext("item-head-video", this);
      this.setData({
        play: !1,
        autoplay: !1
      }, (function() {
        t.stop()
      }))
    },
    GetSlideDrection: function(t, e, a, n) {
      var o = n - e,
        i = a - t,
        r = 0;
      if (Math.abs(i) < 2 && Math.abs(o) < 2) return r;
      var s = this.GetSlideAngle(i, o);
      return s >= -45 && s < 45 ? r = 4 : s >= 45 && s < 135 ? r = 1 : s >= -135 && s < -45 ? r = 2 : (s >= 135 && s <= 180 || s >= -180 && s < -135) && (r = 3), r
    },
    GetSlideAngle: function(t, e) {
      return 180 * Math.atan2(e, t) / Math.PI
    },
    touchstart: function(t) {
      1 !== this.data.propImg.length && this.setData({
        startX: t.changedTouches[0] && t.changedTouches[0].clientX,
        startY: t.changedTouches[0] && t.changedTouches[0].clientY
      })
    },
    touchend: function() {},
    touchmove: function(t) {
      if (1 !== this.data.propImg.length) {
        var e = this.data.startX,
          n = this.data.startY,
          o = t.changedTouches[0].clientX,
          i = t.changedTouches[0].clientY;
        3 === this.GetSlideDrection(e, n, o, i) && (console.log("向左滑动", this.data.currentHeadSwiperIndex), a && clearTimeout(a), this.data.videoContext.stop(), this.setData({
          swiperIdx: 1,
          play: !1,
          autoplay: !1,
          video: !1,
          currentHeadSwiperIndex: 2
        }))
      }
    },
    onHeadSwiperChange: function(t) {
      console.log("onHeadSwiperChange", t), this.setData({
        currentHeadSwiperIndex: this.data.startSwiperIndex + t.detail.current
      })
    },
    onTapPic: function(t) {
      this.data.propIsShareTimeLine ? wx.showToast({
        title: "点击右下角“前往小程序”，体验完整能力",
        icon: "none",
        duration: 2e3
      }) : (n.default.rememberContext = !0, wx.previewImage({
        current: t.target.dataset.src,
        urls: this.data.propImg.map((function(t) {
          return t.src
        })),
        fail: function(t) {
          console.log(t)
        }
      }))
    }
  }
});
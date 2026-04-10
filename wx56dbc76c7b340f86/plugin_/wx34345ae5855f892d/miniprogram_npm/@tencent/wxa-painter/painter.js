var t = i(require("./lib/runtime")),
  e = i(require("./lib/pen")),
  r = i(require("./lib/downloader")),
  n = require("./lib/util");

function i(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function a(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(t);
    e && (n = n.filter((function(e) {
      return Object.getOwnPropertyDescriptor(t, e).enumerable
    }))), r.push.apply(r, n)
  }
  return r
}

function o(t) {
  for (var e, r = 1; r < arguments.length; r++) e = null == arguments[r] ? {} : arguments[r], r % 2 ? a(Object(e), !0).forEach((function(r) {
    c(t, r, e[r])
  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : a(Object(e)).forEach((function(r) {
    Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r))
  }));
  return t
}

function c(t, e, r) {
  return e in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t
}

function s(t, e) {
  return function(t) {
    if (Array.isArray(t)) return t
  }(t) || function(t, e) {
    if ("undefined" != typeof Symbol && Symbol.iterator in Object(t)) {
      var r = [],
        n = !0,
        i = !1,
        a = void 0;
      try {
        for (var o, c = t[Symbol.iterator](); !(n = (o = c.next()).done) && (r.push(o.value), !e || r.length !== e); n = !0);
      } catch (t) {
        i = !0, a = t
      } finally {
        try {
          n || null == c.return || c.return()
        } finally {
          if (i) throw a
        }
      }
      return r
    }
  }(t, e) || u(t, e) || function() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
  }()
}

function u(t, e) {
  if (t) {
    if ("string" == typeof t) return l(t, e);
    var r = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? l(t, e) : void 0
  }
}

function l(t, e) {
  (null == e || e > t.length) && (e = t.length);
  for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
  return n
}

function f(t, e, r, n, i, a, o) {
  try {
    var c = t[a](o),
      s = c.value
  } catch (t) {
    return void r(t)
  }
  c.done ? e(s) : Promise.resolve(s).then(n, i)
}

function h(t) {
  return function() {
    var e = this,
      r = arguments;
    return new Promise((function(n, i) {
      function a(t) {
        f(c, n, i, a, o, "next", t)
      }

      function o(t) {
        f(c, n, i, a, o, "throw", t)
      }
      var c = t.apply(e, r);
      a(void 0)
    }))
  }
}
var d = require("./lib/util"),
  p = new r.default;

function v(t, e) {
  String.prototype.toPx = function(r) {
    var n = (r ? /^-?[0-9]+([.]{1}[0-9]+){0,1}(rpx|px)$/g : /^[0-9]+([.]{1}[0-9]+){0,1}(rpx|px)$/g).exec(this);
    if (!this || !n) return console.error("The size: ".concat(this, " is illegal")), 0;
    var i = n[2],
      a = parseFloat(this),
      o = 0;
    return "rpx" === i ? o = Math.round(a * t * (e || 1)) : "px" === i && (o = Math.round(a * (e || 1))), o
  }
}
Component({
  canvasWidthInPx: 0,
  canvasHeightInPx: 0,
  paintCount: 0,
  properties: {
    palette: {
      type: Object,
      observer: function(t, e) {
        this.isNeedRefresh(t, e) && (this.paintCount = 0, this.startPaint())
      }
    },
    widthPixels: {
      type: Number,
      value: 0
    },
    dirty: {
      type: Boolean,
      value: !1
    },
    setImgScreenWidth: {
      type: String,
      value: ""
    },
    painterBodyStyle: {
      type: String,
      value: ""
    }
  },
  data: {
    picURL: "",
    showCanvas: !0,
    painterStyle: "",
    outputPic: "",
    canvasNode: {},
    caniuse: !1,
    realAllH: 0,
    realWhiteH: 0
  },
  lifetimes: {
    attached: function() {
      var t = (0, n.canUseNewCanvas)();
      this.setData({
        caniuse: t
      })
    }
  },
  methods: {
    isEmpty: function(t) {
      for (var e in t) return !1;
      return !0
    },
    isNeedRefresh: function(t, e) {
      return !(!t || this.isEmpty(t) || this.data.dirty && d.equal(t, e))
    },
    startPaint: function() {
      var r, n = this;
      if (!this.isEmpty(this.properties.palette)) {
        var i = this;
        try {
          wx.getSystemInfoSync()
        } catch (t) {
          var a = "Painter get system info failed, ".concat(JSON.stringify(t));
          return i.triggerEvent("imgErr", {
            error: a,
            key: 1
          }), void console.error(a)
        }
        var c = wx.getSystemInfoSync().screenWidth / 750;
        v(c, 1), this.downloadImages().then((r = h(t.default.mark((function r(a) {
          var u, l, f, h, d, p, g, y, x, m, w, b, P;
          return t.default.wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return t.next = 2, n.calRelHeight(a, !0);
              case 2:
                if (a.height = "".concat(n.data.realAllH, "px"), u = a.width, l = a.height, f = wx.getSystemInfoSync(), h = f.windowWidth, u && l) {
                  t.next = 10;
                  break
                }
                return d = "You should set width and height correctly for painter, width: ".concat(u, ", height: ").concat(l), console.error(d), i.triggerEvent("imgErr", {
                  error: d,
                  key: 2
                }), t.abrupt("return");
              case 10:
                if (n.canvasWidthInPx = u.toPx(), n.properties.widthPixels && (v(c, n.properties.widthPixels / n.canvasWidthInPx), n.canvasWidthInPx = n.properties.widthPixels), n.canvasHeightInPx = l.toPx(), n.setData({
                    painterStyle: "width:".concat(n.canvasWidthInPx, "px;height:").concat(n.canvasHeightInPx, "px;position: fixed;top:-9999px;")
                  }), !n.data.caniuse) {
                  t.next = 27;
                  break
                }
                return t.next = 17, n.initCanvasNew(a);
              case 17:
                x = t.sent, m = s(x, 3), w = m[0], b = m[1], P = m[2], y = P, p = w, g = b, t.next = 29;
                break;
              case 27:
                p = n.initCanvasOld(h, u), y = a;
              case 29:
                new e.default(p, o(o({}, y), {}, {
                  caniuse: n.data.caniuse,
                  _canvas: g,
                  realWhiteH: n.data.realWhiteH
                })).paint((function() {
                  n.saveImgToLocal()
                }));
              case 31:
              case "end":
                return t.stop()
            }
          }), r)
        }))), function() {
          return r.apply(this, arguments)
        }))
      }
    },
    calRelHeight: function(e) {
      var r = this;
      return h(t.default.mark((function n() {
        var i, a, o, c, s;
        return t.default.wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              return i = e.qponH ? e.qponH : 32, a = e.whiteH ? e.whiteH : 572, o = e.allH ? e.allH : e.height.toPx(), c = e.views.filter((function(t) {
                return t.id && 0 <= t.id.indexOf("coupon")
              })) || [], s = 0 < c.length, n.abrupt("return", new Promise((function(n, c) {
                try {
                  wx.createSelectorQuery().in(r).select("#canvasp").fields({
                    node: !0,
                    size: !0
                  }).exec((u = h(t.default.mark((function c(u) {
                    var l, f, h, d;
                    return t.default.wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          if (l = u[0].node, f = l.getContext("2d"), h = e.views.filter((function(t) {
                              return "title" === t.id
                            })) || [], d = 0, !h[0]) {
                            t.next = 8;
                            break
                          }
                          return t.next = 7, r.getTitleHeight(f, {
                            fontSize: "20px",
                            fontWeight: "bold",
                            maxLines: "2",
                            lineHeight: "28px",
                            width: "302px",
                            text: h[0].text
                          });
                        case 7:
                          d = t.sent;
                        case 8:
                          r.data.realAllH = o + d, r.data.realWhiteH = a + d, s && (r.data.realAllH += i, r.data.realWhiteH += i), n(!0);
                        case 12:
                        case "end":
                          return t.stop()
                      }
                    }), c)
                  }))), function() {
                    return u.apply(this, arguments)
                  }))
                } catch (t) {
                  r.triggerEvent("imgErr", {
                    error: t,
                    key: 3
                  }), c(t)
                }
                var u
              })));
            case 6:
            case "end":
              return n.stop()
          }
        }), n)
      })))()
    },
    initCanvasNew: function(e) {
      var r = this;
      return h(t.default.mark((function n() {
        var i;
        return t.default.wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              return i = wx.createSelectorQuery().in(r), n.abrupt("return", new Promise((function(n, a) {
                try {
                  i.select("#canvasp").fields({
                    node: !0,
                    size: !0
                  }).exec((o = h(t.default.mark((function i(a) {
                    var o, c, s;
                    return t.default.wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          o = a[0].node, c = wx.getSystemInfoSync().pixelRatio, s = o.getContext("2d"), e.height = "".concat(r.data.realAllH, "px"), r.properties.palette.height = "".concat(r.data.realAllH, "px"), e.views.filter((function(t) {
                            return "relRect" === t.id
                          }))[0].css.height = "".concat(r.data.realWhiteH, "px"), o.height = r.data.realAllH * c, o.width = e.width.toPx() * c, s.scale(c / 1, c / 1), n([s, o, e]);
                        case 12:
                        case "end":
                          return t.stop()
                      }
                    }), i)
                  }))), function() {
                    return o.apply(this, arguments)
                  }))
                } catch (t) {
                  r.triggerEvent("imgErr", {
                    error: t,
                    key: 4
                  }), a(t)
                }
                var o
              })));
            case 2:
            case "end":
              return n.stop()
          }
        }), n)
      })))()
    },
    initCanvasOld: function(t, e) {
      var r = wx.createCanvasContext("k-canvas", this),
        n = t / e.toPx();
      return r.scale(n, n), r
    },
    downloadImages: function() {
      var t = this;
      return new Promise((function(e, r) {
        try {
          ! function() {
            var r = 0,
              n = 0,
              i = JSON.parse(JSON.stringify(t.properties.palette));
            if (i.background && (r++, p.download(i.background).then((function(t) {
                i.background = t, n++, r === n && e(i)
              }), (function() {
                n++, r === n && e(i)
              }))), i.views) {
              var a, o = function(t, e) {
                var r;
                if ("undefined" == typeof Symbol || null == t[Symbol.iterator]) {
                  if (Array.isArray(t) || (r = u(t)) || e && t && "number" == typeof t.length) {
                    r && (t = r);
                    var n = 0,
                      i = function() {};
                    return {
                      s: i,
                      n: function() {
                        return n >= t.length ? {
                          done: !0
                        } : {
                          done: !1,
                          value: t[n++]
                        }
                      },
                      e: function(t) {
                        throw t
                      },
                      f: i
                    }
                  }
                  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var a, o = !0,
                  c = !1;
                return {
                  s: function() {
                    r = t[Symbol.iterator]()
                  },
                  n: function() {
                    var t = r.next();
                    return o = t.done, t
                  },
                  e: function(t) {
                    c = !0, a = t
                  },
                  f: function() {
                    try {
                      o || null == r.return || r.return()
                    } finally {
                      if (c) throw a
                    }
                  }
                }
              }(i.views);
              try {
                var c = function() {
                  var o = a.value;
                  o && "image" === o.type && o.url && (r++, p.download(o.url).then((function(a) {
                    o.url = a, wx.getImageInfo({
                      src: o.url,
                      success: function(t) {
                        o.sWidth = t.width, o.sHeight = t.height
                      },
                      fail: function(e) {
                        var r = "getImageInfo ".concat(o.url, " failed, ").concat(JSON.stringify(e));
                        o.url = "", t.triggerEvent("imgErr", {
                          error: r,
                          key: 5
                        })
                      },
                      complete: function() {
                        n++, r === n && e(i)
                      }
                    })
                  }), (function() {
                    n++, r === n && e(i)
                  })))
                };
                for (o.s(); !(a = o.n()).done;) c()
              } catch (t) {
                o.e(t)
              } finally {
                o.f()
              }
            }
            0 == r && e(i)
          }()
        } catch (t) {
          r(t)
        }
      }))
    },
    saveImgToLocal: function() {
      var t = this,
        e = this,
        r = this.properties.palette.width,
        n = wx.getSystemInfoSync().pixelRatio;
      console.log("dpr`````````````````` ", n);
      var i = r.toPx(),
        a = n,
        o = [this.data.realAllH, r.toPx()],
        c = i * (o[0] / o[1]);
      setTimeout((function() {
        var r = {
          canvasId: "k-canvas",
          x: 0,
          y: 0,
          width: i / 1,
          height: c / 1,
          destWidth: i / 1 * a,
          destHeight: c / 1 * a,
          success: function(t) {
            e.getImageInfo(t.tempFilePath)
          },
          fail: function(t) {
            console.error("canvasToTempFilePath failed, ".concat(JSON.stringify(t))), e.triggerEvent("imgErr", {
              error: t,
              key: 6
            })
          }
        };
        wx.createSelectorQuery().in(t).select("#canvasp").fields({
          node: !0,
          size: !0
        }).exec((function(t) {
          var n = t[0].node;
          r.canvas = n, wx.canvasToTempFilePath(r, e)
        }))
      }), 480)
    },
    getImageInfo: function(t) {
      var e = this;
      wx.getImageInfo({
        src: t,
        success: function() {
          if (e.paintCount > 5) {
            var r = "The result is always fault, even we tried ".concat(5, " times");
            return console.error(r), void e.triggerEvent("imgErr", {
              error: r,
              key: 8
            })
          }
          e.setData({
            outputPic: t
          }), e.triggerEvent("imgOK", {
            path: t,
            id: "#canvasp"
          }), e.paintCount++
        },
        fail: function(t) {
          console.error("getImageInfo failed, ".concat(JSON.stringify(t))), e.triggerEvent("imgErr", {
            error: t,
            key: 9
          })
        }
      })
    },
    getTitleHeight: function(e, r) {
      return h(t.default.mark((function n() {
        var i, a, o, c, s, u, l, f, h, d, p, v;
        return t.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r.text) {
                t.next = 2;
                break
              }
              return t.abrupt("return", 0);
            case 2:
              for (i = 0, a = r.text.split("\n"), o = 0; o < a.length; ++o) "" === a[o] && (a[o] = " ");
              for (c = "bold" === r.fontWeight ? "bold" : "normal", r.fontSize = r.fontSize ? r.fontSize : "20rpx", e.font = "normal ".concat(c, " ").concat(r.fontSize.toPx(), "px ").concat(r.fontFamily ? '"'.concat(r.fontFamily, '"') : "sans-serif"), s = 0, u = [], l = 0; l < a.length; ++l) f = e.measureText(a[l]).width, h = r.width ? r.width.toPx() : f, d = Math.ceil(f / h), i = h > i ? h : i, s += d, u[l] = d;
              return s = r.maxLines < s ? r.maxLines : s, p = r.lineHeight ? r.lineHeight.toPx() : r.css.fontSize.toPx(), v = p * s, t.abrupt("return", v);
            case 15:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    }
  }
});
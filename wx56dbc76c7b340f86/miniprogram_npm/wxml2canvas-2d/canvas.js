Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../@babel/runtime/helpers/createForOfIteratorHelper"),
  e = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../@babel/runtime/helpers/classCallCheck"),
  o = require("../../@babel/runtime/helpers/createClass"),
  n = require("../../@babel/runtime/helpers/slicedToArray"),
  h = require("./gradient"),
  a = wx.getSystemInfoSync(),
  s = a.platform,
  l = a.pixelRatio,
  c = a.windowWidth,
  d = "ios" === s,
  p = 750 / c,
  u = function(t, e) {
    return new Promise((function(i) {
      t.createSelectorQuery().select(e).fields({
        node: !0
      }).exec((function(t) {
        var e = n(t, 1)[0].node;
        i(e)
      }))
    }))
  },
  g = function t(e, i, r, o, n, h, a) {
    var s = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
      l = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
      c = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
      d = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
    e.drawImage(r, 0, 0, r.width, r.height, o + c * h, n + d * a, h, a), s && (c > -1 && o + (c + 1) * h < i.right && t(e, i, r, o, n, h, a, !0, !1, c + 1, d), c < 1 && o + c * h > i.left && t(e, i, r, o, n, h, a, !0, !1, c - 1, d)), l && (d > -1 && n + (d + 1) * a < i.bottom && t(e, i, r, o, n, h, a, s && l, !0, c, d + 1), d < 1 && n + d * a > i.top && t(e, i, r, o, n, h, a, s && l, !0, c, d - 1))
  },
  f = function() {
    function a(t, e) {
      r(this, a), this.component = t, this.selector = e
    }
    var s, c, f, w, m;
    return o(a, [{
      key: "init",
      value: (m = i(e().mark((function t(i) {
        var r, o, n, h = arguments;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = h.length > 1 && void 0 !== h[1] ? h[1] : 1, t.next = 3, u(this.component, this.selector);
            case 3:
              o = this.canvas = t.sent, this.scale = r, this.container = i, r *= l, o.width = i.width * r, o.height = i.height * r, (n = this.context = o.getContext("2d")).scale(r, r), n.translate(-i.left, -i.top), n.save();
            case 13:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), function(t) {
        return m.apply(this, arguments)
      })
    }, {
      key: "setElement",
      value: function(t) {
        this.element = t, this.context.globalAlpha = +t.opacity
      }
    }, {
      key: "createImage",
      value: (w = i(e().mark((function t(i) {
        var r = this;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.abrupt("return", new Promise((function(t, e) {
                var o = r.canvas.createImage();
                o.src = i, o.onload = function() {
                  return t(o)
                }, o.onerror = e
              })));
            case 1:
            case "end":
              return t.stop()
          }
        }), t)
      }))), function(t) {
        return w.apply(this, arguments)
      })
    }, {
      key: "restoreContext",
      value: function() {
        this.context.restore(), this.context.save()
      }
    }, {
      key: "clipElementPath",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "border",
          e = this.context,
          i = this.element,
          r = i.getBoxSize(t);
        if (e.beginPath(), "0px" !== i["border-radius"]) {
          var o = i.getBorderRadius(),
            n = d ? 1 : Math.PI / 180,
            h = r.left - i.left,
            a = i.right - r.right,
            s = r.top - i.top,
            l = i.bottom - r.bottom;
          e.ellipse(r.left + o.leftTop - h, r.top + o.topLeft - s, o.leftTop - h, o.topLeft - s, -180 * n, 0, Math.PI / 2), e.lineTo(r.right - o.rightTop + a, r.top), e.ellipse(r.right - o.rightTop + a, r.top + o.topRight - s, o.topRight - s, o.rightTop - a, -90 * n, 0, Math.PI / 2), e.lineTo(r.right, r.bottom - o.bottomRight + l), e.ellipse(r.right - o.rightBottom + a, r.bottom - o.bottomRight + l, o.rightBottom - a, o.bottomRight - l, 0, 0, Math.PI / 2), e.lineTo(r.right - o.rightBottom + a, r.bottom), e.ellipse(r.left + o.leftBottom - h, r.bottom - o.bottomLeft + l, o.bottomLeft - l, o.leftBottom - h, 90 * n, 0, Math.PI / 2), e.lineTo(r.left, r.top + o.topLeft - s)
        } else e.rect(r.left, r.top, r.width, r.height);
        e.closePath()
      }
    }, {
      key: "setElementBoundary",
      value: function() {
        this.clipElementPath(), this.context.clip()
      }
    }, {
      key: "setTransform",
      value: function() {
        var t = this.context,
          e = this.element,
          i = e.transform;
        if (i && "none" !== i) {
          console.log(e);
          var r = i.split(", "),
            o = n(r, 3),
            h = o[1],
            a = o[2],
            s = e.__computedRect.width / e.width,
            l = e.__computedRect.height / e.height,
            c = e.left * (1 - s),
            d = e.top * (1 - l);
          console.log(s, h, a, l, c, d), t.translate(c, d), t.transform(s, h, a, l, 0, 0)
        }
      }
    }, {
      key: "drawBackgroundColor",
      value: function() {
        var t = this.context,
          e = this.element,
          i = e["background-clip"].split(", "),
          r = i[i.length - 1].slice(0, -4);
        "border" !== r && (this.restoreContext(), this.clipElementPath(r), t.clip()), t.fillStyle = e["background-color"], t.fillRect(e.left, e.top, e.width, e.height);
        var o = i[0].slice(0, -4);
        "border" !== o && (this.restoreContext(), this.clipElementPath(o), t.clip()), (0, h.drawGradient)(t, e), "border" === r && "border" === o || (this.restoreContext(), this.setElementBoundary())
      }
    }, {
      key: "drawBackgroundImage",
      value: (f = i(e().mark((function t() {
        var i, r, o, h, a, s, l, c, d, p, u, f, w, m, v, x, b, y, k, B, T, P, C, F, I, S, E, R, M, z, O, q, L;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = this.context, r = this.element, (o = r["background-image"]) && "none" !== o) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              if (h = r.getBoxSize("padding"), 0 !== (a = o.split(", ").reverse()).length) {
                t.next = 8;
                break
              }
              return t.abrupt("return");
            case 8:
              s = r["background-clip"].split(", ").reverse(), l = r["background-size"].split(", ").reverse(), c = r["background-position"].split(", ").reverse(), d = r["background-repeat"].split(", ").reverse(), p = !0, u = !0, f = 0;
            case 15:
              if (!(f < a.length)) {
                t.next = 41;
                break
              }
              if (/url\(".*"\)/.test(a[f])) {
                t.next = 18;
                break
              }
              return t.abrupt("continue", 38);
            case 18:
              return v = a[f].slice(5, -2), t.next = 21, this.createImage(v);
            case 21:
              x = t.sent, b = void 0, y = void 0, k = void 0, B = void 0, "auto" === (T = l[f]) ? (k = x.width, B = x.height) : "contain" === T ? x.width / x.height >= h.width / h.height ? (k = h.width, b = h.left, B = x.height * (k / x.width)) : (B = h.height, y = h.top, k = x.width * (B / x.height)) : "cover" === T ? x.width / x.height <= h.width / h.height ? (k = h.width, b = h.left, B = x.height * (k / x.width)) : (B = h.height, y = h.top, k = x.width * (B / x.height)) : (P = T.split(" "), C = n(P, 2), F = C[0], I = C[1], k = /%/.test(F) ? h.width * (parseFloat(F) / 100) : parseFloat(F), B = /%/.test(I) ? h.height * (parseFloat(I) / 100) : parseFloat(I)), S = c[f], E = S.split(" "), R = n(E, 2), M = R[0], z = R[1], b = null !== (w = b) && void 0 !== w ? w : h.left + (/%/.test(M) ? (h.width - k) * (parseFloat(M) / 100) : parseFloat(M)), y = null !== (m = y) && void 0 !== m ? m : h.top + (/%/.test(z) ? (h.height - B) * (parseFloat(z) / 100) : parseFloat(z)), O = d[f], q = s[f].slice(0, -4), L = r.getBoxSize(q), p && "border" === q || (this.restoreContext(), this.clipElementPath(q), i.clip(), u && (u = !1)), p = "border" === q, g(i, L, x, b, y, k, B, "repeat" === O || "repeat-x" === O, "repeat" === O || "repeat-y" === O);
            case 38:
              f++, t.next = 15;
              break;
            case 41:
              u || (this.restoreContext(), this.setElementBoundary());
            case 42:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), function() {
        return f.apply(this, arguments)
      })
    }, {
      key: "drawImage",
      value: (c = i(e().mark((function t() {
        var i, r, o, n, h, a, s, l, c, d, p;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = this.element, t.next = 3, this.createImage(i.src);
            case 3:
              r = t.sent, p = i.getBoxSize("content"), "aspectFit" === i.mode ? (s = 0, l = 0, c = r.width, d = r.height, r.width / r.height >= p.width / p.height ? (h = p.width, a = r.height * (h / r.width), o = p.left, n = p.top + (p.height - a) / 2) : (a = p.height, h = r.width * (a / r.height), o = p.left + (p.width - h) / 2, n = p.top)) : "aspectFill" === i.mode ? (o = p.left, n = p.top, h = p.width, a = p.height, r.width / r.height <= p.width / p.height ? (c = r.width, d = c * (p.height / p.width), s = 0, l = (r.height - d) / 2) : (d = r.height, c = d * (p.width / p.height), s = (r.width - c) / 2, l = 0)) : (s = 0, l = 0, c = r.width, d = r.height, o = p.left, n = p.top, h = p.width, a = p.height), this.context.drawImage(r, s, l, c, d, o, n, h, a);
            case 7:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), function() {
        return c.apply(this, arguments)
      })
    }, {
      key: "drawText",
      value: function() {
        var e = this.context,
          i = this.element,
          r = i.getBoxSize("content");
        e.font = "".concat(i["font-weight"], " ").concat(i["font-size"], " ").concat(i["font-family"]), e.textBaseline = "top", e.textAlign = i["text-align"], e.fillStyle = i.color;
        var o, n = parseFloat(i["font-size"]);
        o = Number.isNaN(+i["line-height"]) ? /px/.test(i["line-height"]) ? parseFloat(i["line-height"]) : 1.35 * n : n * +i["line-height"];
        var h = "",
          a = 0,
          s = Math.round(r.height / o);
        if (o = r.height / s, 1 === s && "hidden" !== i.overflow) h = i.dataset.text;
        else {
          var l, c = t("".concat(i.dataset.text));
          try {
            for (c.s(); !(l = c.n()).done;) {
              var d = l.value;
              if (e.measureText(h + d).width > Math.ceil(r.width)) {
                var p = a + 1 === s;
                if (p && "ellipsis" === i["text-overflow"]) {
                  do {
                    h = h.slice(0, -1)
                  } while (e.measureText("".concat(h, "...")).width > Math.ceil(r.width));
                  h = "".concat(h, "...")
                }
                if (e.fillText(h, r.left + ("center" === i["text-align"] ? r.width / 2 : 0), r.top + .08 * n + (n === o ? 0 : .11 * o) + a * o, r.width), p) {
                  h = "";
                  break
                }
                h = d, a += 1
              } else h += d
            }
          } catch (t) {
            c.e(t)
          } finally {
            c.f()
          }
        }
        a + 1 <= s && h && e.fillText(h, r.left + ("center" === i["text-align"] ? r.width / 2 : 0), r.top + .08 * n + (n === o ? 0 : .11 * o) + a * o, r.width)
      }
    }, {
      key: "drawBorder",
      value: function() {
        var t = this.context,
          e = this.element.getBorder();
        t.strokeStyle = e.color, t.lineWidth = 2 * e.width, "dashed" === e.style && (t.lineDashOffset = 2 * -e.width, t.setLineDash([2 * e.width, e.width])), this.clipElementPath(), t.stroke()
      }
    }, {
      key: "drawBoxShadow",
      value: function() {
        var t = this.context,
          e = this.element,
          i = e.getBackgroundColor(),
          r = e.getBoxShadow();
        t.shadowColor = r.color, t.shadowBlur = r.blur, t.shadowOffsetX = r.offsetX, t.shadowOffsetY = r.offsetY, t.fillStyle = "rgba(".concat(i.rColor, ", ").concat(i.gColor, ", ").concat(i.bColor, ", 1)"), this.clipElementPath(), t.fill(), t.shadowColor = "rgba(0, 0, 0, 0)", t.shadowBlur = 0, t.shadowOffsetX = 0, t.shadowOffsetY = 0
      }
    }, {
      key: "toTempFilePath",
      value: (s = i(e().mark((function t() {
        var i, r, o, n, h = arguments;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = !(h.length > 0 && void 0 !== h[0]) || h[0], r = {
                canvas: this.canvas,
                fileType: "png"
              }, i || Object.assign(r, {
                destWidth: this.container.width * p * this.scale,
                destHeight: this.container.height * p * this.scale
              }), t.next = 5, wx.canvasToTempFilePath(r, this.component);
            case 5:
              return o = t.sent, n = o.tempFilePath, t.abrupt("return", n);
            case 8:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), function() {
        return s.apply(this, arguments)
      })
    }]), a
  }();
exports.default = f;
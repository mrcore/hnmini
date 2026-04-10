Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t, e = (t = require("./runtime")) && t.__esModule ? t : {
  default: t
};

function s(t) {
  return function(t) {
    if (Array.isArray(t)) return a(t)
  }(t) || function(t) {
    if ("undefined" != typeof Symbol && Symbol.iterator in Object(t)) return Array.from(t)
  }(t) || r(t) || function() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
  }()
}

function i(t, e) {
  var s;
  if ("undefined" == typeof Symbol || null == t[Symbol.iterator]) {
    if (Array.isArray(t) || (s = r(t)) || e && t && "number" == typeof t.length) {
      s && (t = s);
      var i = 0,
        a = function() {};
      return {
        s: a,
        n: function() {
          return i >= t.length ? {
            done: !0
          } : {
            done: !1,
            value: t[i++]
          }
        },
        e: function(t) {
          throw t
        },
        f: a
      }
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
  }
  var c, o = !0,
    n = !1;
  return {
    s: function() {
      s = t[Symbol.iterator]()
    },
    n: function() {
      var t = s.next();
      return o = t.done, t
    },
    e: function(t) {
      n = !0, c = t
    },
    f: function() {
      try {
        o || null == s.return || s.return()
      } finally {
        if (n) throw c
      }
    }
  }
}

function r(t, e) {
  if (t) {
    if ("string" == typeof t) return a(t, e);
    var s = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === s && t.constructor && (s = t.constructor.name), "Map" === s || "Set" === s ? Array.from(t) : "Arguments" === s || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s) ? a(t, e) : void 0
  }
}

function a(t, e) {
  (null == e || e > t.length) && (e = t.length);
  for (var s = 0, i = Array(e); s < e; s++) i[s] = t[s];
  return i
}

function c(t, e, s, i, r, a, c) {
  try {
    var o = t[a](c),
      n = o.value
  } catch (t) {
    return void s(t)
  }
  o.done ? e(n) : Promise.resolve(n).then(i, r)
}

function o(t) {
  return function() {
    var e = this,
      s = arguments;
    return new Promise((function(i, r) {
      function a(t) {
        c(n, i, r, a, o, "next", t)
      }

      function o(t) {
        c(n, i, r, a, o, "throw", t)
      }
      var n = t.apply(e, s);
      a(void 0)
    }))
  }
}

function n(t, e) {
  for (var s, i = 0; i < e.length; i++)(s = e[i]).enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s)
}
var h = require("./gradient.js"),
  l = function() {
    function t(e, s) {
      (function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      })(this, t), this.ctx = e, this.data = s, this.globalWidth = {}, this.globalHeight = {}
    }
    return r = t, (a = [{
      key: "paint",
      value: (x = o(e.default.mark((function t(s) {
        var r, a, c;
        return e.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              this.style = {
                width: this.data.width.toPx(),
                height: this.data.height.toPx()
              }, this._background(), r = i(this.data.views), t.prev = 3, r.s();
            case 5:
              if ((a = r.n()).done) {
                t.next = 11;
                break
              }
              return c = a.value, t.next = 9, this._drawAbsolute(c);
            case 9:
              t.next = 5;
              break;
            case 11:
              t.next = 16;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(3), r.e(t.t0);
            case 16:
              return t.prev = 16, r.f(), t.finish(16);
            case 19:
              this.data.caniuse ? s() : this.ctx.draw(!1, (function() {
                s()
              }));
            case 20:
            case "end":
              return t.stop()
          }
        }), t, this, [
          [3, 13, 16, 19]
        ])
      }))), function() {
        return x.apply(this, arguments)
      })
    }, {
      key: "_background",
      value: function() {
        this.ctx.save();
        var t = this.style,
          e = t.width,
          s = t.height,
          i = this.data.background;
        this.ctx.translate(e / 2, s / 2), this._doClip(this.data.borderRadius, e, s), i ? i.startsWith("#") || i.startsWith("rgba") || "transparent" === i.toLowerCase() ? (this.ctx.fillStyle = i, this.ctx.fillRect(-e / 2, -s / 2, e, s)) : h.api.isGradient(i) ? (h.api.doGradient(i, e, s, this.ctx), this.ctx.fillRect(-e / 2, -s / 2, e, s)) : (this.ctx.translate(.5, .5), this._drawImage(i, -e / 2, -s / 2, e, s)) : (this.ctx.fillStyle = "#fff", this.ctx.fillRect(-e / 2, -s / 2, e, s)), this.ctx.restore()
      }
    }, {
      key: "_drawAbsolute",
      value: (l = o(e.default.mark((function t(i) {
        return e.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              i.css && i.css.length && (i.css = Object.assign.apply(Object, s(i.css))), t.t0 = i.type, t.next = "image" === t.t0 ? 6 : "text" === t.t0 ? 9 : "rect" === t.t0 ? 11 : "relRect" === t.t0 ? 13 : 15;
              break;
            case 6:
              return t.next = 8, this._drawAbsImage(i);
            case 8:
              return t.abrupt("break", 16);
            case 9:
              return this._fillAbsText(i), t.abrupt("break", 16);
            case 11:
              return this._drawAbsRect(i), t.abrupt("break", 16);
            case 13:
              return this._drawRelRect(i), t.abrupt("break", 16);
            case 15:
              return t.abrupt("break", 16);
            case 16:
            case "end":
              return t.stop()
          }
        }), t, this)
      }))), function() {
        return l.apply(this, arguments)
      })
    }, {
      key: "_doClip",
      value: function(t, e, s) {
        var i = !!(3 < arguments.length && void 0 !== arguments[3]) && arguments[3];
        if (t && e && s) {
          var r = Math.min(t.toPx(), e / 2, s / 2);
          this.ctx.globalAlpha = 0, this.ctx.fillStyle = "white", this.ctx.beginPath(), this.ctx.arc(-e / 2 + r, -s / 2 + r, r, 1 * Math.PI, 1.5 * Math.PI), this.ctx.lineTo(e / 2 - r, -s / 2), this.ctx.arc(e / 2 - r, -s / 2 + r, r, 1.5 * Math.PI, 2 * Math.PI), i ? (this.ctx.lineTo(e / 2, s / 2), this.ctx.lineTo(-e / 2, s / 2)) : (this.ctx.lineTo(e / 2, s / 2 - r), this.ctx.arc(e / 2 - r, s / 2 - r, r, 0, .5 * Math.PI), this.ctx.lineTo(-e / 2 + r, s / 2), this.ctx.arc(-e / 2 + r, s / 2 - r, r, .5 * Math.PI, 1 * Math.PI)), this.ctx.closePath(), this.ctx.fill();
          var a = wx.getSystemInfoSync(),
            c = a.version,
            o = a.platform;
          "6.6.6" >= c && "ios" === o || this.ctx.clip(), this.ctx.globalAlpha = 1
        }
      }
    }, {
      key: "_doBorder",
      value: function(t, e, s) {
        if (t.css) {
          var i = t.css,
            r = i.borderRadius,
            a = i.borderWidth,
            c = i.borderColor;
          if (a) {
            this.ctx.save(), this._preProcess(t, !0);
            var o = r ? Math.min(r.toPx(), e / 2, s / 2) : 0,
              n = a.toPx();
            this.ctx.lineWidth = n, this.ctx.strokeStyle = c || "black", this.ctx.beginPath(), this.ctx.arc(-e / 2 + o, -s / 2 + o, o + n / 2, 1 * Math.PI, 1.5 * Math.PI), this.ctx.lineTo(e / 2 - o, -s / 2 - n / 2), this.ctx.arc(e / 2 - o, -s / 2 + o, o + n / 2, 1.5 * Math.PI, 2 * Math.PI), this.ctx.lineTo(e / 2 + n / 2, s / 2 - o), this.ctx.arc(e / 2 - o, s / 2 - o, o + n / 2, 0, .5 * Math.PI), this.ctx.lineTo(-e / 2 + o, s / 2 + n / 2), this.ctx.arc(-e / 2 + o, s / 2 - o, o + n / 2, .5 * Math.PI, 1 * Math.PI), this.ctx.closePath(), this.ctx.stroke(), this.ctx.restore()
          }
        }
      }
    }, {
      key: "_preProcess",
      value: function(t, e) {
        var s, i, r, a, c = this,
          o = 0;
        switch (t.type) {
          case "text":
            for (var n = t.text.split("\n"), h = 0; h < n.length; ++h) "" === n[h] && (n[h] = " ");
            var l = "bold" === t.css.fontWeight ? "bold" : "normal";
            t.css.fontSize = t.css.fontSize ? t.css.fontSize : "20rpx", console.log("$$$ ", this), this.ctx.font = "normal ".concat(l, " ").concat(t.css.fontSize.toPx(), "px ").concat(t.css.fontFamily ? '"'.concat(t.css.fontFamily, '"') : "sans-serif");
            for (var x = 0, d = [], u = 0; u < n.length; ++u) {
              var f = this.ctx.measureText(n[u]).width,
                g = t.css.width ? t.css.width.toPx() : f,
                v = Math.ceil(f / g);
              o = g > o ? g : o, x += v, d[u] = v
            }
            x = t.css.maxLines < x ? t.css.maxLines : x;
            var b = t.css.lineHeight ? t.css.lineHeight.toPx() : t.css.fontSize.toPx();
            s = b * x, i = {
              lines: x,
              lineHeight: b,
              textArray: n,
              linesArray: d
            };
            break;
          case "image":
            var p = wx.getSystemInfoSync().pixelRatio || 2;
            t.css && (!t.css.width && (t.css.width = "auto"), !t.css.height && (t.css.height = "auto")), !t.css || "auto" === t.css.width && "auto" === t.css.height ? (o = Math.round(t.sWidth / p), s = Math.round(t.sHeight / p)) : "auto" === t.css.width ? (s = t.css.height.toPx(), o = t.sWidth / t.sHeight * s) : "auto" === t.css.height ? (o = t.css.width.toPx(), s = t.sHeight / t.sWidth * o) : (o = t.css.width.toPx(), s = t.css.height.toPx());
            break;
          default:
            if (!t.css.width || !t.css.height) return void console.error("You should set width and height");
            o = t.css.width.toPx(), s = t.css.height.toPx()
        }
        if (t.css && t.css.right)
          if ("string" == typeof t.css.right) r = this.style.width - t.css.right.toPx(!0);
          else {
            var P = t.css.right;
            r = this.style.width - P[0].toPx(!0) - this.globalWidth[P[1]] * (P[2] || 1)
          }
        else if (t.css && t.css.left)
          if ("string" == typeof t.css.left) r = t.css.left.toPx(!0);
          else {
            var y = t.css.left;
            if (Array.isArray(y[1])) {
              var w = y[1].reduce((function(t, e) {
                return t + c.globalWidth[e]
              }), 0);
              r = y[0].toPx(!0) + w * (y[2] || 1)
            } else r = y[0].toPx(!0) + this.globalWidth[y[1]] * (y[2] || 1)
          }
        else r = 0;
        if (t.css && t.css.bottom) a = this.style.height - s - t.css.bottom.toPx(!0);
        else if (t.css && t.css.top)
          if ("string" == typeof t.css.top) a = t.css.top.toPx(!0);
          else {
            var m = t.css.top;
            if (Array.isArray(m[1])) {
              var I = m[1].reduce((function(t, e) {
                return t + c.globalHeight[e]
              }), 0);
              a = m[0].toPx(!0) + I * (m[2] || 1)
            } else a = m[0].toPx(!0) + this.globalHeight[m[1]] * (m[2] || 1)
          }
        else a = 0;
        var k = t.css && t.css.rotate ? this._getAngle(t.css.rotate) : 0,
          _ = t.css && t.css.align ? t.css.align : t.css && t.css.right ? "right" : "left";
        return "center" === _ ? this.ctx.translate(r, a + s / 2) : "right" === _ ? this.ctx.translate(r - o / 2, a + s / 2) : this.ctx.translate(r + o / 2, a + s / 2), this.ctx.rotate(k), !e && t.css && t.css.borderRadius && "rect" !== t.type && this._doClip(t.css.borderRadius, o, s, !!t.css.isOnlyUpHalf), this._doShadow(t), t.id && (this.globalWidth[t.id] = o, this.globalHeight[t.id] = s), {
          width: o,
          height: s,
          x: r,
          y: a,
          extra: i
        }
      }
    }, {
      key: "_doBackground",
      value: function(t) {
        this.ctx.save();
        var e = this._preProcess(t, !0),
          s = e.width,
          i = e.height,
          r = t.css,
          a = r.background,
          c = r.padding,
          o = [0, 0, 0, 0];
        if (c) {
          var n = c.split(/\s+/);
          if (1 === n.length) {
            var l = n[0].toPx();
            o = [l, l, l, l]
          }
          if (2 === n.length) {
            var x = n[0].toPx(),
              d = n[1].toPx();
            o = [x, d, x, d]
          }
          if (3 === n.length) {
            var u = n[0].toPx(),
              f = n[1].toPx();
            o = [u, f, n[2].toPx(), f]
          }
          4 === n.length && (o = [n[0].toPx(), n[1].toPx(), n[2].toPx(), n[3].toPx()])
        }
        var g = s + o[1] + o[3],
          v = i + o[0] + o[2];
        this._doClip(t.css.borderRadius, g, v), h.api.isGradient(a) ? h.api.doGradient(a, g, v, this.ctx) : this.ctx.fillStyle = a, this.ctx.fillRect(-g / 2, -v / 2, g, v), this.ctx.restore()
      }
    }, {
      key: "_drawImage",
      value: function(t) {
        for (var e = this, s = arguments.length, i = Array(1 < s ? s - 1 : 0), r = 1; r < s; r++) i[r - 1] = arguments[r];
        if (this.data.caniuse) {
          var a = this.data._canvas.createImage();
          a.src = t, a.onload = function() {
            e.ctx.drawImage.apply(null, [a].concat(i))
          }
        } else this.ctx.drawImage.apply(null, [t].concat(i))
      }
    }, {
      key: "_drawAbsImage",
      value: function(t) {
        var e = this;
        return new Promise((function(s, i) {
          if (t.url) try {
            e.ctx.save();
            var r = e._preProcess(t),
              a = r.width,
              c = r.height,
              o = t.sWidth,
              n = t.sHeight,
              h = 0,
              l = 0,
              x = a / c;
            if (x >= t.sWidth / t.sHeight ? (n = o / x, l = Math.round((t.sHeight - n) / 2)) : (o = n * x, h = Math.round((t.sWidth - o) / 2)), t.css && t.css.alpha && e.ctx.setGlobalAlpha(t.css.alpha), t.css && "scaleToFill" === t.css.mode)
              if (e.data.caniuse) {
                var d = e.data._canvas.createImage();
                d.src = t.url, d.onload = function() {
                  e.ctx.drawImage(d, h, l, o, n, -a / 2, -c / 2, a, c), e.ctx.restore(), e._doBorder(t, a, c), s(!0)
                }
              } else e._drawImage(t.url, -a / 2, -c / 2, a, c), e.ctx.restore(), e._doBorder(t, a, c), s(!0);
            else if (e.data.caniuse) {
              var u = e.data._canvas.createImage();
              u.src = t.url, u.onload = function() {
                e.ctx.drawImage(u, h, l, o, n, -a / 2, -c / 2, a, c), e.ctx.restore(), e._doBorder(t, a, c), s(!0)
              }
            } else e.ctx.drawImage(t.url, h, l, o, n, -a / 2, -c / 2, a, c), e.ctx.restore(), e._doBorder(t, a, c), s(!0)
          } catch (t) {
            i(t)
          }
        }))
      }
    }, {
      key: "_fillAbsText",
      value: function(t) {
        if (t.text) {
          t.css.background && this._doBackground(t), this.ctx.save();
          var e = this._preProcess(t, t.css.background && t.css.borderRadius),
            s = e.width,
            i = e.height,
            r = e.extra;
          this.ctx.fillStyle = t.css.color || "black";
          var a = r.lines,
            c = r.lineHeight,
            o = r.textArray,
            n = r.linesArray;
          if (t.id) {
            for (var h = 0, l = 0; l < o.length; ++l) h = this.ctx.measureText(o[l]).width > h ? this.ctx.measureText(o[l]).width : h;
            this.globalWidth[t.id] = s ? h < s ? h : s : h
          }
          for (var x = 0, d = 0; d < o.length; ++d)
            for (var u = Math.round(o[d].length / n[d]), f = 0, g = 0, v = 0; v < n[d] && !(x >= a); ++v) {
              g = u;
              for (var b = o[d].substr(f, g), p = this.ctx.measureText(b).width; f + g <= o[d].length && (s - p > t.css.fontSize.toPx() || p > s);) {
                if (p < s) b = o[d].substr(f, ++g);
                else {
                  if (1 >= b.length) break;
                  b = o[d].substr(f, --g)
                }
                p = this.ctx.measureText(b).width
              }
              if (f += b.length, x === a - 1 && (d < o.length - 1 || f < o[d].length)) {
                for (; this.ctx.measureText("".concat(b, "...")).width > s && !(1 >= b.length);) b = b.substring(0, b.length - 1);
                b += "...", p = this.ctx.measureText(b).width
              }
              this.data.caniuse ? this.ctx.textAlign = t.css.textAlign ? t.css.textAlign : "left" : this.ctx.setTextAlign(t.css.textAlign ? t.css.textAlign : "left");
              var P = void 0;
              switch (t.css.textAlign) {
                case "center":
                  P = 0;
                  break;
                case "right":
                  P = s / 2;
                  break;
                default:
                  P = -s / 2
              }
              var y = -i / 2 + (0 === x ? t.css.fontSize.toPx() : t.css.fontSize.toPx() + x * c);
              x++, "stroke" === t.css.textStyle ? this.ctx.strokeText(b, P, y, p) : this.ctx.fillText(b, P, y, p);
              var w = t.css.fontSize.toPx();
              t.css.textDecoration && (this.ctx.beginPath(), /\bunderline\b/.test(t.css.textDecoration) && (this.ctx.moveTo(P, y), this.ctx.lineTo(P + p, y)), /\boverline\b/.test(t.css.textDecoration) && (this.ctx.moveTo(P, y - w), this.ctx.lineTo(P + p, y - w)), /\bline-through\b/.test(t.css.textDecoration) && (this.ctx.moveTo(P, y - w / 3), this.ctx.lineTo(P + p, y - w / 3)), this.ctx.closePath(), this.ctx.strokeStyle = t.css.color, this.ctx.stroke())
            }
          this.ctx.restore(), this._doBorder(t, s, i)
        }
      }
    }, {
      key: "_drawAbsRect",
      value: function(t) {
        this.ctx.save();
        var e = this._preProcess(t),
          s = e.width,
          i = e.height;
        h.api.isGradient(t.css.color) ? h.api.doGradient(t.css.color, s, i, this.ctx) : this.ctx.fillStyle = t.css.color;
        var r = t.css.borderRadius,
          a = r ? Math.min(r.toPx(), s / 2, i / 2) : 0;
        this.ctx.beginPath(), this.ctx.arc(-s / 2 + a, -i / 2 + a, a, 1 * Math.PI, 1.5 * Math.PI), this.ctx.lineTo(s / 2 - a, -i / 2), this.ctx.arc(s / 2 - a, -i / 2 + a, a, 1.5 * Math.PI, 2 * Math.PI), this.ctx.lineTo(s / 2, i / 2 - a), this.ctx.arc(s / 2 - a, i / 2 - a, a, 0, .5 * Math.PI), this.ctx.lineTo(-s / 2 + a, i / 2), this.ctx.arc(-s / 2 + a, i / 2 - a, a, .5 * Math.PI, 1 * Math.PI), this.ctx.closePath(), this.ctx.fill(), this.ctx.restore(), this._doBorder(t, s, i)
      }
    }, {
      key: "_drawRelRect",
      value: function(t) {
        this.ctx.save();
        var e = this._preProcess(t),
          s = e.width,
          i = e.height + this._getTitleHeight(t);
        h.api.isGradient(t.css.color) ? h.api.doGradient(t.css.color, s, i, this.ctx) : this.ctx.fillStyle = t.css.color;
        var r = t.css.borderRadius,
          a = r ? Math.min(r.toPx(), s / 2, i / 2) : 0;
        this.ctx.beginPath(), this.ctx.arc(-s / 2 + a, -i / 2 + a, a, 1 * Math.PI, 1.5 * Math.PI), this.ctx.lineTo(s / 2 - a, -i / 2), this.ctx.arc(s / 2 - a, -i / 2 + a, a, 1.5 * Math.PI, 2 * Math.PI), this.ctx.lineTo(s / 2, i / 2 - a), this.ctx.arc(s / 2 - a, i / 2 - a, a, 0, .5 * Math.PI), this.ctx.lineTo(-s / 2 + a, i / 2), this.ctx.arc(-s / 2 + a, i / 2 - a, a, .5 * Math.PI, 1 * Math.PI), this.ctx.closePath(), this.ctx.fill(), this.ctx.restore(), this._doBorder(t, s, i)
      }
    }, {
      key: "_doShadow",
      value: function(t) {
        if (t.css && t.css.shadow) {
          var e = t.css.shadow.replace(/,\s+/g, ",").split(" ");
          return 4 < e.length ? void console.error("shadow don't spread option") : (this.ctx.shadowOffsetX = parseInt(e[0], 10), this.ctx.shadowOffsetY = parseInt(e[1], 10), this.ctx.shadowBlur = parseInt(e[2], 10), void(this.ctx.shadowColor = e[3]))
        }
      }
    }, {
      key: "_getAngle",
      value: function(t) {
        return +t * Math.PI / 180
      }
    }, {
      key: "_getTitleHeight",
      value: function(t) {
        if (!t.text) return 0;
        for (var e = 0, s = t.text.split("\n"), i = 0; i < s.length; ++i) "" === s[i] && (s[i] = " ");
        var r = "bold" === t.css.fontWeight ? "bold" : "normal";
        t.css.fontSize = t.css.fontSize ? t.css.fontSize : "20rpx", this.ctx.font = "normal ".concat(r, " ").concat(t.css.fontSize.toPx(), "px ").concat(t.css.fontFamily ? '"'.concat(t.css.fontFamily, '"') : "sans-serif");
        for (var a = 0, c = [], o = 0; o < s.length; ++o) {
          var n = this.ctx.measureText(s[o]).width,
            h = t.css.titleWidth ? t.css.titleWidth.toPx() : n,
            l = Math.ceil(n / h);
          e = h > e ? h : e, a += l, c[o] = l
        }
        return a = t.css.maxLines < a ? t.css.maxLines : a, (t.css.lineHeight ? t.css.lineHeight.toPx() : t.css.fontSize.toPx()) * a
      }
    }]) && n(r.prototype, a), c && n(r, c), t;
    var r, a, c, l, x
  }();
exports.default = l;
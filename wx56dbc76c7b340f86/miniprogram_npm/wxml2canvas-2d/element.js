Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../@babel/runtime/helpers/toConsumableArray"),
  e = require("../../@babel/runtime/helpers/slicedToArray"),
  o = require("../../@babel/runtime/helpers/toArray"),
  i = require("../../@babel/runtime/helpers/defineProperty"),
  r = require("../../@babel/runtime/helpers/classCallCheck"),
  s = require("../../@babel/runtime/helpers/createClass"),
  a = function(t) {
    var e = t.left,
      o = t.right,
      i = t.bottom,
      r = t.top,
      s = t.width,
      a = t.height;
    return "auto" !== e && (e = parseFloat(e)), "auto" !== o && (o = parseFloat(o)), "auto" !== r && (r = parseFloat(r)), "auto" !== i && (i = parseFloat(i)), {
      left: e,
      right: o,
      bottom: i,
      top: r,
      width: s = parseFloat(s),
      height: a = parseFloat(a)
    }
  },
  h = function() {
    function t(e) {
      r(this, t), Object.assign(this, e)
    }
    return s(t, [{
      key: "getBoxSize",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "border";
        if (this["__".concat(t, "Box")]) return this["__".concat(t, "Box")];
        var e = this.left,
          o = this.top,
          r = this.right,
          s = this.bottom,
          a = this.width,
          h = this.height,
          l = parseFloat(this["padding-left"]),
          d = parseFloat(this["padding-top"]),
          n = parseFloat(this["padding-right"]),
          u = parseFloat(this["padding-bottom"]),
          p = this.getBorder(),
          b = p.width;
        switch (t) {
          case "content":
            e += l, o += d, r -= n, s -= u, a -= l + n, h -= d + u;
          case "padding":
            b > 0 && (e += b, o += b, r -= b, s -= b, a -= 2 * b, h -= 2 * b)
        }
        return Object.assign(this, i({}, "__".concat(t, "Box"), {
          left: e,
          top: o,
          right: r,
          bottom: s,
          width: a,
          height: h
        })), this["__".concat(t, "Box")]
      }
    }, {
      key: "getBorder",
      value: function() {
        if (this.__border) return this.__border;
        var t = 0,
          e = "",
          i = "";
        if (this.border) {
          var r = this.border.split(" "),
            s = o(r);
          t = s[0], e = s[1], i = s.slice(2), t = "none" === e ? 0 : parseFloat(t), i = i.join(" ")
        }
        return Object.assign(this, {
          __border: {
            width: t,
            style: e,
            color: i
          }
        }), this.__border
      }
    }, {
      key: "getBackgroundColor",
      value: function() {
        if (this.__backgroundColor) return this.__backgroundColor;
        var t = 0,
          o = 0,
          i = 0,
          r = 0,
          s = this["background-color"].split(", "),
          a = e(s, 4);
        return t = a[0], o = a[1], i = a[2], r = a[3], t = +t.slice(t.indexOf("(") + 1), o = +o, r ? (i = +i, r = +r.slice(0, -1)) : (r = 1, i = +i.slice(0, -1)), Object.assign(this, {
          __backgroundColor: {
            rColor: t,
            gColor: o,
            bColor: i,
            alpha: r
          }
        }), this.__backgroundColor
      }
    }, {
      key: "getBoxShadow",
      value: function() {
        if (this.__boxShadow) return this.__boxShadow;
        var t = "",
          o = 0,
          i = 0,
          r = 0;
        if ("none" !== this["box-shadow"]) {
          var s, a = this["box-shadow"].split("px "),
            h = e(a, 3);
          s = h[0], r = h[1], o = h[2];
          var l = s.lastIndexOf(" ");
          t = s.slice(0, l), i = s.slice(l + 1)
        }
        return Object.assign(this, {
          __boxShadow: {
            blur: o,
            color: t,
            offsetX: i,
            offsetY: r
          }
        }), this.__boxShadow
      }
    }, {
      key: "getBorderRadius",
      value: function() {
        var t, o, i, r;
        if (this.__borderRadius) return this.__borderRadius;
        var s, a, h, l, d, n, u, p, b, c = this["border-top-left-radius"].split(" "),
          g = e(c, 2),
          _ = g[0],
          f = g[1],
          v = this["border-top-right-radius"].split(" "),
          m = e(v, 2),
          w = m[0],
          F = m[1],
          O = this["border-bottom-left-radius"].split(" "),
          T = e(O, 2),
          x = T[0],
          C = T[1],
          E = this["border-bottom-right-radius"].split(" "),
          k = e(E, 2),
          S = k[0],
          y = k[1];
        /%/.test(null !== (t = f) && void 0 !== t ? t : _) ? f = this.height * (parseFloat(null !== (s = f) && void 0 !== s ? s : _) / 100) : f = parseFloat(null !== (a = f) && void 0 !== a ? a : _);
        (_ = /%/.test(_) ? this.width * (parseFloat(_) / 100) : parseFloat(_), /%/.test(null !== (o = F) && void 0 !== o ? o : w)) ? F = this.height * (parseFloat(null !== (h = F) && void 0 !== h ? h : w) / 100): F = parseFloat(null !== (l = F) && void 0 !== l ? l : w);
        (w = /%/.test(w) ? this.width * (parseFloat(w) / 100) : parseFloat(w), /%/.test(null !== (i = C) && void 0 !== i ? i : x)) ? C = this.height * (parseFloat(null !== (d = C) && void 0 !== d ? d : x) / 100): C = parseFloat(null !== (n = C) && void 0 !== n ? n : x);
        (x = /%/.test(x) ? this.width * (parseFloat(x) / 100) : parseFloat(x), /%/.test(null !== (r = y) && void 0 !== r ? r : S)) ? y = this.height * (parseFloat(null !== (u = y) && void 0 !== u ? u : S) / 100): y = parseFloat(null !== (p = y) && void 0 !== p ? p : S);
        return S = /%/.test(S) ? this.width * (parseFloat(S) / 100) : parseFloat(S), (_ + w > this.width || x + S > this.width || f + C > this.height || F + y > this.height) && (_ *= b = Math.min(this.height / (f + C), this.height / (F + y), this.width / (_ + w), this.width / (x + S)), w *= b, x *= b, S *= b, f *= b, F *= b, C *= b, y *= b), Object.assign(this, {
          __borderRadius: {
            leftTop: _,
            rightTop: w,
            leftBottom: x,
            rightBottom: S,
            topLeft: f,
            topRight: F,
            bottomLeft: C,
            bottomRight: y
          }
        }), this.__borderRadius
      }
    }]), t
  }();
h.COMMON_PROPERTIES = [], h.CONSTANT_COMPUTED_STYLE = ["width", "height", "left", "top", "right", "bottom"], h.COMMON_COMPUTED_STYLE = ["background-color", "border-radius", "background-image", "background-position", "background-size", "background-repeat", "padding-top", "padding-left", "padding-right", "padding-bottom", "border", "box-shadow", "opacity", "background-clip", "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius", "transform", "transform-origin"], h.TEXT_PROPERTIES = [], h.TEXT_COMPUTED_STYLE = ["font-family", "font-size", "font-weight", "text-align", "line-height", "text-overflow", "color"], h.IMAGE_PROPERTIES = ["src", "mode"], h.IMAGE_COMPUTED_STYLE = [], h.getNodesRef = function(e, o, i) {
  return new Promise((function(r) {
    var s = i.createSelectorQuery(),
      l = [],
      d = s.selectAll(e);
    d.fields(o, (function(e) {
      l.push.apply(l, t(e))
    })), d.fields({
      computedStyle: h.CONSTANT_COMPUTED_STYLE
    }, (function(t) {
      t.map((function(t, e) {
        return Object.assign(l[e], {
          __computedRect: a(t)
        }), t
      }))
    })), s.exec((function() {
      r(l)
    }))
  }))
};
var l = h;
exports.default = l;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.drawGradient = exports.createRadialGradient = exports.createLinearGradient = exports.createConicGradient = void 0;
var t = require("../../@babel/runtime/helpers/slicedToArray"),
  a = Math.PI / 180,
  e = "windows" === wx.getSystemInfoSync().platform,
  r = function(a, e) {
    var r;
    if ("linear" === a) {
      var s, i = null !== (s = e.match(/linear-gradient\(((-?\d+(\.\d+)?(turn|deg|grad|rad))|(to( (left|top|bottom|right))+))?((, )?(((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(px|%))*)|(-?\d+(\.\d+)?(px|%))))+\)/)) && void 0 !== s ? s : [];
      r = t(i, 1)[0]
    } else if ("radial" === a) {
      var o, d = null !== (o = e.match(/radial-gradient\((circle|ellipse)?(( ?(closest-corner|closest-side|farthest-corner|farthest-side))|( ?\d+(\.\d+)?(px|%))+)?( ?at( (left|top|bottom|right|center|(-?\d+(\.\d+)?(px|%))))+)?((, )?(((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(px|%))*)|(-?\d+(\.\d+)?(px|%))))+\)/)) && void 0 !== o ? o : [];
      r = t(d, 1)[0]
    } else if ("conic" === a) {
      var h = e.match(/conic-gradient\((from -?\d+(\.\d+)?(turn|deg|grad|rad))?( ?at( (left|top|bottom|right|center|(-?\d+(\.\d+)?(px|%))))+)?((, )?(((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(turn|deg|grad|rad|%))*)|(-?\d+(\.\d+)?(turn|deg|grad|rad|%))))+\)/);
      r = t(h, 1)[0]
    }
    return r
  },
  s = function(e, s) {
    var i, o, d = r("linear", s["background-image"]);
    if (d) {
      var h = s.getBoxSize("padding"),
        l = Math.sqrt(Math.pow(h.width, 2) + Math.pow(h.height, 2)),
        n = null !== (i = d.match(/(-?\d+(\.\d+)?(turn|deg|grad|rad))|(to( (left|top|bottom|right))+)/)) && void 0 !== i ? i : [],
        p = t(n, 1)[0],
        c = 180;
      if (/-?\d+(\.\d+)?(turn|deg|grad|rad)/.test(p)) {
        var g = 360,
          f = 1;
        /turn/.test(p) ? f = 360 / (g = 1) : /grad/.test(p) ? f = 360 / (g = 400) : /rad/.test(p) && (g = 2 * Math.PI, f = 180 / Math.PI), (c = f * (parseFloat(p) % g)) > 180 && (c = -(360 - c))
      } else "to left" === p ? c = -90 : "to right" === p ? c = 90 : "to top" === p ? c = 0 : /( (left|top|bottom|right)){2}/.test(p) && (c = (/left/.test(p) ? -1 : 1) * (90 + (/top/.test(p) ? -1 : 1) * (Math.atan(h.width / h.height) / a)));
      var u = c >= 0,
        v = Math.abs(c) > 90,
        b = 90 - (v ? 180 - Math.abs(c) : Math.abs(c)),
        M = Math.abs(c) - Math.abs(v ? 90 + Math.atan(h.height / h.width) / a : Math.atan(h.width / h.height) / a),
        m = Math.cos(M * a) * l,
        x = m,
        w = [],
        F = [],
        G = Math.sin(M * a) * (l / 2),
        k = Math.sin(b * a) * G,
        S = Math.cos(b * a) * G,
        y = 0,
        I = 0,
        P = 0,
        C = 0,
        R = 0,
        j = 0,
        q = null !== (o = d.match(/((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(px|%))*)|(-?\d+(\.\d+)?(px|%))/g)) && void 0 !== o ? o : [],
        L = q.map((function(e, r) {
          var s, i, o = null !== (s = e.match(/rgba?\(((, )?\d+(\.\d+)?)+\)|red/)) && void 0 !== s ? s : [],
            d = t(o, 1)[0],
            h = (null !== (i = e.match(/-?\d+(\.\d+)?(px|%)/g)) && void 0 !== i ? i : []).map((function(t) {
              return parseFloat(t) * (/%/.test(t) ? m / 100 : 1)
            })),
            l = {
              stops: h
            };
          if (d && Object.assign(l, {
              color: d
            }), 0 === r && d && h.length > 0) {
            var n = -h[0];
            n > 0 && (x += y = n, I = Math.sin(c * a) * y, P = Math.cos(c * a) * y)
          } else if (r === q.length - 1 && d && h.length > 0) {
            var p = h[h.length - 1];
            p > m && (x += C = p, R = Math.sin(c * a) * C, j = Math.cos(c * a) * C)
          }
          return l
        }));
      w.push((u ? h.left : h.right) + (v ? 1 : -1) * (u ? 1 : -1) * k - I, (v ? h.top : h.bottom) - S + P), F.push((u ? h.right : h.left) + (v ? -1 : 1) * (u ? 1 : -1) * k + R, (v ? h.bottom : h.top) + S - j);
      for (var O = e.createLinearGradient.apply(e, w.concat(F)), z = 0; z < L.length; z++) {
        var B = L[z];
        if (B.color) {
          if (0 === B.stops.length)
            if (0 === z) B.stops.push(0);
            else if (z === L.length - 1) B.stops.push(m);
          else {
            for (var N, W = 1, _ = z, A = L[_ - 1].stops.slice(-1)[0], T = void 0; ++_ < L.length;)
              if (W += 1, L[_].stops.length > 0) {
                T = t(L[_].stops, 1)[0];
                break
              } var D = A + ((null !== (N = T) && void 0 !== N ? N : 1) - A) / W;
            B.stops.push(D)
          }
          for (var E = 0; E < B.stops.length; E++) {
            var H = B.stops[E],
              J = +Number((y + H) / x).toFixed(4);
            if (J > 1 || J < 0) break;
            O.addColorStop(J, B.color)
          }
        }
      }
      return O
    }
  };
exports.createLinearGradient = s;
var i = function(a, e) {
  var s, i, o, d, h, l = r("radial", e["background-image"]);
  if (l) {
    var n, p, c, g, f = e.getBoxSize("padding"),
      u = null !== (s = l.match(/at( (left|top|bottom|right|center|(-?\d+(\.\d+)?(px|%))))+/)) && void 0 !== s ? s : [],
      v = t(u, 1)[0],
      b = null !== (i = l.match(/ellipse|circle/)) && void 0 !== i ? i : ["ellipse"],
      M = t(b, 1)[0],
      m = null !== (o = l.match(/closest-corner|closest-side|farthest-corner|farthest-side/)) && void 0 !== o ? o : ["farthest-corner"],
      x = t(m, 1)[0],
      w = null !== (d = l.match(/\(( ?\d+(\.\d+)?(px|%))+/)) && void 0 !== d ? d : [],
      F = t(w, 1)[0];
    if (v) {
      var G = v.split(" "),
        k = t(G, 3);
      n = k[1], p = k[2], n = "left" === n ? 0 : "right" === n ? f.width : "center" === n ? f.width / 2 : /%/.test(n) ? f.width * (parseFloat(n) / 100) : parseFloat(n), p = "top" === p ? 0 : "bottom" === p ? f.height : "center" === p ? f.height / 2 : /%/.test(p) ? f.height * (parseFloat(p) / 100) : parseFloat(p)
    } else n = f.width / 2, p = f.height / 2;
    if (F) {
      var S = F.split(" "),
        y = t(S, 2);
      c = y[0], g = y[1], c = c.slice(1), (c = /%/.test(c) ? f.width * (parseFloat(c) / 100) : parseFloat(c)) === (g = g ? /%/.test(g) ? f.height * (parseFloat(g) / 100) : parseFloat(g) : c) && (M = "circle")
    } else "closest-side" === x ? (c = Math.min(Math.abs(n), Math.abs(n - f.width)), g = Math.min(Math.abs(p), Math.abs(p - f.height)), "circle" === M && (g = c = Math.min(c, g))) : "farthest-side" === x ? (c = Math.max(Math.abs(n), Math.abs(n - f.width)), g = Math.max(Math.abs(p), Math.abs(p - f.height)), "circle" === M && (g = c = Math.max(c, g))) : "closest-corner" === x ? (c = Math.min(Math.abs(n), Math.abs(n - f.width)), g = Math.min(Math.abs(p), Math.abs(p - f.height)), "circle" === M ? g = c = Math.sqrt(Math.pow(c, 2) + Math.pow(g, 2)) : (c *= 1.4141, g *= 1.4141)) : "farthest-corner" === x && (c = Math.max(Math.abs(n), Math.abs(n - f.width)), g = Math.max(Math.abs(p), Math.abs(p - f.height)), "circle" === M ? g = c = Math.sqrt(Math.pow(c, 2) + Math.pow(g, 2)) : (c *= 1.4141, g *= 1.4141));
    for (var I = Math.min(c, g), P = I, C = (null !== (h = l.match(/((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(px|%))*)|(-?\d+(\.\d+)?(px|%))/g)) && void 0 !== h ? h : []).map((function(a) {
        var e, r, s = null !== (e = a.match(/rgba?\(((, )?\d+(\.\d+)?)+\)|red/)) && void 0 !== e ? e : [],
          i = t(s, 1)[0],
          o = {
            stops: (null !== (r = a.match(/-?\d+(\.\d+)?(px|%)/g)) && void 0 !== r ? r : []).map((function(t) {
              return parseFloat(t) * (/%/.test(t) ? I / 100 : 1)
            }))
          };
        return i && Object.assign(o, {
          color: i
        }), o.stops[o.stops.length - 1] > I && (P = o.stops[o.stops.length - 1]), o
      })), R = c / I, j = g / I, q = (f.left + n) / R, L = (f.top + p) / j, O = a.createRadialGradient(q, L, 0, q, L, P), z = 0; z < C.length; z++) {
      var B = C[z];
      if (B.color) {
        if (0 === B.stops.length)
          if (0 === z) B.stops.push(0);
          else if (z === C.length - 1) B.stops.push(P);
        else {
          for (var N, W = 1, _ = z, A = C[_ - 1].stops.slice(-1)[0], T = void 0; ++_ < C.length;)
            if (W += 1, C[_].stops.length > 0) {
              T = t(C[_].stops, 1)[0];
              break
            } var D = A + ((null !== (N = T) && void 0 !== N ? N : 1) - A) / W;
          B.stops.push(D)
        }
        for (var E = 0; E < B.stops.length; E++) {
          var H = B.stops[E],
            J = +Number(H / P).toFixed(4);
          if (J > 1 || J < 0) break;
          O.addColorStop(J, B.color)
        }
      }
    }
    return {
      gradient: O,
      scale: {
        x: R,
        y: j
      }
    }
  }
};
exports.createRadialGradient = i;
var o = function(s, i) {
  var o, d, h, l = r("conic", i["background-image"]);
  if (l) {
    var n, p, c = i.getBoxSize("padding"),
      g = null !== (o = l.match(/from -?\d+(\.\d+)?(turn|deg|grad|rad)/)) && void 0 !== o ? o : [],
      f = t(g, 1)[0],
      u = null !== (d = l.match(/at( (left|top|bottom|right|center|(-?\d+(\.\d+)?(px|%))))+/)) && void 0 !== d ? d : [],
      v = t(u, 1)[0],
      b = 0;
    if (f) {
      var M = f.split(" ");
      b = t(M, 2)[1], b = /deg/.test(b) ? parseFloat(b) * a : /turn/.test(b) ? 360 * parseFloat(b) * a : /grad/.test(b) ? .9 * parseFloat(b) * a : parseFloat(b)
    }
    if (e && (b -= .5 * Math.PI), v) {
      var m = v.split(" "),
        x = t(m, 3);
      n = x[1], p = x[2], n = "left" === n ? 0 : "right" === n ? c.width : "center" === n ? c.width / 2 : /%/.test(n) ? c.width * (parseFloat(n) / 100) : parseFloat(n), p = "top" === p ? 0 : "bottom" === p ? c.height : "center" === p ? c.height / 2 : /%/.test(p) ? c.height * (parseFloat(p) / 100) : parseFloat(p)
    } else n = c.width / 2, p = c.height / 2;
    for (var w = null !== (h = l.match(/((rgba?\(((, )?\d+(\.\d+)?)+\)|red)( -?\d+(\.\d+)?(turn|deg|grad|rad|%))*)|(-?\d+(\.\d+)?(turn|deg|grad|rad|%))/g)) && void 0 !== h ? h : [], F = 0, G = w.map((function(e) {
        var r, s, i = null !== (r = e.match(/rgba?\(((, )?\d+(\.\d+)?)+\)|red/)) && void 0 !== r ? r : [],
          o = t(i, 1)[0],
          d = {
            stops: (null !== (s = e.match(/-?\d+(\.\d+)?(turn|deg|grad|rad|%)/g)) && void 0 !== s ? s : []).map((function(t) {
              var e;
              return e = /deg/.test(t) ? parseFloat(t) * a : /turn/.test(t) ? 360 * parseFloat(t) * a : /grad/.test(t) ? .9 * parseFloat(t) * a : /%/.test(t) ? parseFloat(t) / 100 * 2 * Math.PI : parseFloat(t), 0 === F && o && e < 0 && (F = -e), e + F
            }))
          };
        return o && Object.assign(d, {
          color: o
        }), d
      })), k = s.createConicGradient(e ? b : b / a, c.left + n, c.top + p), S = 0; S < G.length; S++) {
      var y = G[S];
      if (y.color) {
        if (0 === y.stops.length)
          if (0 === S) y.stops.push(0);
          else if (S === G.length - 1) y.stops.push(2 * Math.PI);
        else {
          for (var I, P = 1, C = S, R = G[C - 1].stops.slice(-1)[0], j = void 0; ++C < G.length;)
            if (P += 1, G[C].stops.length > 0) {
              j = t(G[C].stops, 1)[0];
              break
            } var q = R + ((null !== (I = j) && void 0 !== I ? I : 1) - R) / P;
          y.stops.push(q)
        }
        for (var L = 0; L < y.stops.length; L++) {
          var O = y.stops[L],
            z = +Number(O / (2 * Math.PI)).toFixed(4);
          if (z > 1 || z < 0) break;
          k.addColorStop(z, y.color)
        }
      }
    }
    return k
  }
};
exports.createConicGradient = o;
exports.drawGradient = function(t, a) {
  var e, r = function(t) {
      var a = t["background-image"];
      return a && "none" !== a ? a.startsWith("linear-gradient") ? "linear" : a.startsWith("radial-gradient") ? "radial" : a.startsWith("conic-gradient") ? "conic" : "" : ""
    }(a),
    d = 1,
    h = 1;
  if ("linear" === r) {
    if (!t.createLinearGradient) return;
    e = s(t, a)
  } else if ("radial" === r) {
    if (!t.createRadialGradient) return;
    var l = i(t, a);
    if (!l) return;
    e = l.gradient, d = l.scale.x, h = l.scale.y
  } else if ("conic" === r) {
    if (!t.createConicGradient) return;
    e = o(t, a)
  }
  e && (t.fillStyle = e, t.scale(d, h), t.fillRect(d > 1 ? a.left / d - a.width / 2 + a.width / d / 2 : a.left, h > 1 ? a.top / h - a.height / 2 + a.height / h / 2 : a.top, a.width, a.height), t.scale(1 / d, 1 / h))
};
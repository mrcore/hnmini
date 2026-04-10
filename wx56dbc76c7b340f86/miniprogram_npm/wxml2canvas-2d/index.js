var e = require("../../@babel/runtime/helpers/createForOfIteratorHelper"),
  t = require("../../@babel/runtime/helpers/slicedToArray"),
  r = require("../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../@babel/runtime/helpers/asyncToGenerator"),
  s = u(require("./element")),
  c = u(require("./canvas"));

function u(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = function() {
  var e = n(a().mark((function e(t, r) {
    return a().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return t.setElement(r), r.getBoxShadow().color && t.drawBoxShadow(), t.setElementBoundary(), t.drawBackgroundColor(), e.next = 6, t.drawBackgroundImage();
        case 6:
          if (!r.src) {
            e.next = 11;
            break
          }
          return e.next = 9, t.drawImage();
        case 9:
          e.next = 12;
          break;
        case 11:
          r.dataset.text && t.drawText();
        case 12:
          r.getBorder().width > 0 && t.drawBorder(), t.restoreContext();
        case 14:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(t, r) {
    return e.apply(this, arguments)
  }
}();
Component({
  externalClasses: ["box-class"],
  properties: {
    containerClass: {
      type: String,
      value: "wxml2canvas-container"
    },
    itemClass: {
      type: String,
      value: "wxml2canvas-item"
    },
    scale: {
      type: Number,
      value: 1
    }
  },
  data: {
    canvasWidth: 300,
    canvasHeight: 150
  },
  methods: {
    setDataSync: function(e) {
      var t = this;
      return new Promise((function(r) {
        t.setData(e, r)
      }))
    },
    draw: function(u) {
      var i = this;
      return n(a().mark((function n() {
        var l, d, f, p, h, v, m, x, w, b, g, E, T, C, P, S;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return u || (l = getCurrentPages(), u = l[l.length - 1]), d = i.data, f = d.containerClass, p = d.itemClass, h = d.scale, v = {
                size: !0,
                rect: !0,
                dataset: !0,
                properties: [].concat(r(s.default.COMMON_PROPERTIES), r(s.default.TEXT_PROPERTIES), r(s.default.IMAGE_PROPERTIES)),
                computedStyle: [].concat(r(s.default.COMMON_COMPUTED_STYLE), r(s.default.TEXT_COMPUTED_STYLE), r(s.default.IMAGE_COMPUTED_STYLE))
              }, a.next = 5, s.default.getNodesRef(".".concat(f), v, u);
            case 5:
              return m = a.sent, x = t(m, 1), w = x[0], a.next = 10, i.setDataSync({
                canvasWidth: w.width * h,
                canvasHeight: w.height * h
              });
            case 10:
              return a.next = 12, s.default.getNodesRef(".".concat(f, " .").concat(p), v, u);
            case 12:
              return b = a.sent, g = i.canvas = new c.default(i, "#wxml2canvas"), a.next = 16, g.init(w, h);
            case 16:
              return E = new s.default(w), a.next = 19, o(g, E);
            case 19:
              T = e(b), a.prev = 20, T.s();
            case 22:
              if ((C = T.n()).done) {
                a.next = 29;
                break
              }
              return P = C.value, S = new s.default(P), a.next = 27, o(g, S);
            case 27:
              a.next = 22;
              break;
            case 29:
              a.next = 34;
              break;
            case 31:
              a.prev = 31, a.t0 = a.catch(20), T.e(a.t0);
            case 34:
              return a.prev = 34, T.f(), a.finish(34);
            case 37:
            case "end":
              return a.stop()
          }
        }), n, null, [
          [20, 31, 34, 37]
        ])
      })))()
    },
    toTempFilePath: function() {
      var e = arguments,
        t = this;
      return n(a().mark((function r() {
        var n, s;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return n = !(e.length > 0 && void 0 !== e[0]) || e[0], r.next = 3, t.canvas.toTempFilePath(n);
            case 3:
              return s = r.sent, r.abrupt("return", s);
            case 5:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    }
  }
});
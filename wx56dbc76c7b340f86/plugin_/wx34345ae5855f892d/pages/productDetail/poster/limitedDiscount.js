var e = function(e, t, n, o) {
    return new(n || (n = Promise))((function(r, i) {
      function s(e) {
        try {
          l(o.next(e))
        } catch (e) {
          i(e)
        }
      }

      function a(e) {
        try {
          l(o.throw(e))
        } catch (e) {
          i(e)
        }
      }

      function l(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(s, a)
      }
      l((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, o, r, i, s = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function a(i) {
      return function(a) {
        return function(i) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (n = 1, o && (r = 2 & i[0] ? o.return : i[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, i[1])).done) return r;
            switch (o = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
                break;
              case 4:
                return s.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                s.label++, o = i[1], i = [0];
                continue;
              case 7:
                i = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(r = s.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  s = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  s.label = i[1];
                  break
                }
                if (6 === i[0] && s.label < r[1]) {
                  s.label = r[1], r = i;
                  break
                }
                if (r && s.label < r[2]) {
                  s.label = r[2], s.ops.push(i);
                  break
                }
                r[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            i = t.call(e, s)
          } catch (e) {
            i = [6, e], o = 0
          } finally {
            n = r = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../../libs/actionReport/commonReport"),
  o = require("../../../libs/util"),
  r = function() {
    function r(e, t) {
      this.ctx = t, this.canvas = e
    }
    return r.prototype.paint = function(r) {
      return e(this, void 0, void 0, (function() {
        var e, i, s, a, l, c, u, f, h, p, d, m, v, w, x;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 3, , 4]), i = (e = this).ctx, s = e.canvas, a = r.bgI, l = r.salePrice, c = r.marketPrice, u = [], f = s.createImage(), h = s.createImage(), u[0] = new Promise((function(e) {
                f.src = a, f.onload = function() {
                  e()
                }
              })), u[1] = new Promise((function(e) {
                h.src = "https://res.wx.qq.com/op_res/144ohmP9NbvFT2ZgQt6I7letDspu5oR0PzHWAOvsBoXpfeEVc7OcmSMFyxA2Vv9z", h.onload = function() {
                  e()
                }
              })), [4, Promise.all(u)];
            case 1:
              return t.sent(), s.width = 500, s.height = 400, i.drawImage(f, 0, f.height - 400 > 0 ? (f.height - 400) / 2 : 0, f.width, .8 * f.width, 0, 0, 500, 400), i.drawImage(h, 0, 0, h.width, h.height, 0, 312, 500, 88), 44, 44, 28, p = 16, i.fillStyle = "#fff", i.textBaseline = "middle", d = o.compareVersion(n.default.systemInfo.clientVersion, "7.0.14"), m = o.compareVersion(n.default.systemInfo.libVersion, "2.13.0"), v = d && m ? "bitstream vera serif bold" : "sans-serif", console.log("meetClientVersion meetLibVersion", d, m), i.font = '44px "' + v + '"', i.fillText("￥", p, 356), p += i.measureText("￥").width, console.log(">> accWidth", p), i.font = '44px "' + v + '"', i.fillText("" + l, p, 356), p += i.measureText("" + l).width, console.log(">> accWidth", p), i.font = '28px "sans-serif"', i.fillText("限时抢购", p + 8, 356), p += i.measureText("限时抢购").width + 8, console.log(">> accWidth", p), i.font = '28px "WeChatSansStd-Regular"', i.fillText("￥" + c, p + 5, 356), w = i.measureText("￥" + c).width, i.moveTo(p + 10, 358), i.lineTo(p + 10 + w, 358), i.strokeStyle = "#fff", i.stroke(), p += w, console.log(">> accWidth", p), [4, this.saveFile()];
            case 2:
              return [2, t.sent()];
            case 3:
              return x = t.sent(), console.log(x), [3, 4];
            case 4:
              return [2, ""]
          }
        }))
      }))
    }, r.prototype.saveFile = function() {
      var e = this;
      return new Promise((function(t) {
        wx.canvasToTempFilePath({
          x: 0,
          y: 0,
          destWidth: 1e3,
          destHeight: 800,
          canvas: e.canvas,
          success: function(e) {
            console.log("save file success", e), t(e.tempFilePath)
          },
          fail: function(e) {
            console.log("save file err", e), t(null)
          }
        })
      }))
    }, r
  }();
exports.default = r;
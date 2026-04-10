var t = function(t, e, a, c) {
    return new(a || (a = Promise))((function(n, i) {
      function l(t) {
        try {
          s(c.next(t))
        } catch (t) {
          i(t)
        }
      }

      function r(t) {
        try {
          s(c.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(l, r)
      }
      s((c = c.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var a, c, n, i, l = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: r(0),
      throw: r(1),
      return: r(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function r(i) {
      return function(r) {
        return function(i) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; l;) try {
            if (a = 1, c && (n = 2 & i[0] ? c.return : i[0] ? c.throw || ((n = c.return) && n.call(c), 0) : c.next) && !(n = n.call(c, i[1])).done) return n;
            switch (c = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return l.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                l.label++, c = i[1], i = [0];
                continue;
              case 7:
                i = l.ops.pop(), l.trys.pop();
                continue;
              default:
                if (!(n = l.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  l = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  l.label = i[1];
                  break
                }
                if (6 === i[0] && l.label < n[1]) {
                  l.label = n[1], n = i;
                  break
                }
                if (n && l.label < n[2]) {
                  l.label = n[2], l.ops.push(i);
                  break
                }
                n[2] && l.ops.pop(), l.trys.pop();
                continue
            }
            i = e.call(t, l)
          } catch (t) {
            i = [6, t], c = 0
          } finally {
            a = n = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, r])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});

function a(t, e, a, c, n, i) {
  t.moveTo(e + i, a), t.lineTo(e + c - i, a), t.arc(e + c - i, a + i, i, 1.5 * Math.PI, 2 * Math.PI), t.lineTo(e + c, a + n - i), t.arc(e + c - i, a + n - i, i, 0, .5 * Math.PI), t.lineTo(e + i, a + n), t.arc(e + i, a + n - i, i, .5 * Math.PI, 1 * Math.PI), t.lineTo(e, a + i), t.arc(e + i, a + i, i, 1 * Math.PI, 1.5 * Math.PI)
}
var c = function() {
  function c(t, e) {
    this.pixelRatio = 1, this.ctx = e, this.canvas = t;
    var a = wx.getSystemInfoSync();
    this.pixelRatio = a.pixelRatio || 2
  }
  return c.prototype.calc = function(t) {
    return 3 * t
  }, c.prototype.paint = function(c) {
    return t(this, void 0, void 0, (function() {
      var t, n, i, l, r, s, o, h, u, f, p, d, g, v, x = this;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            return e.trys.push([0, 3, , 4]), n = (t = this).ctx, i = t.canvas, l = c.name, r = c.desc, s = c.title, o = {
              bgI: null,
              qrcode: null,
              headImg: null
            }, h = [], Object.keys(o).forEach((function(t) {
              var e = x.createImageTask(c[t]);
              o[t] = e.image, h.push(e.task)
            })), [4, Promise.all(h)];
          case 1:
            return e.sent(), u = o.bgI, f = o.headImg, p = o.qrcode, i.width = o.bgI.width, i.height = o.bgI.height, console.log(i.width, i.height), n.fillStyle = "#000", n.textAlign = "left", n.textBaseline = "top", n.strokeStyle = "#ededed", n.drawImage(u, 0, 0, u.width, u.height, 0, 0, i.width, i.height), n.save(), n.beginPath(), a(n, this.calc(167), this.calc(46), this.calc(40), this.calc(40), this.calc(20)), n.clip(), n.drawImage(f, 0, 0, f.width, f.height, this.calc(167), this.calc(46), this.calc(40), this.calc(40)), n.restore(), n.save(), n.beginPath(), a(n, this.calc(40), this.calc(194), this.calc(19), this.calc(19), this.calc(2)), n.clip(), n.drawImage(f, 0, 0, f.width, f.height, this.calc(40), this.calc(194), this.calc(19), this.calc(19)), n.restore(), 8, n.drawImage(p, 8, 8, p.width - 16, p.height - 16, this.calc(57), this.calc(288), this.calc(263), this.calc(263)), d = this.calc(17), g = this.calc(14), n.font = g + "px sans-serif", n.fillStyle = "rgba(0, 0, 0, 0.5)",
              function(t) {
                for (var e = t.ctx, a = t.content, c = t.maxWidth, n = t.font, i = 0, l = [], r = "", s = 0; s < a.length; s++) {
                  var o = a[s];
                  e.font = n;
                  var h = e.measureText(o).width;
                  i + h <= c ? (i += h, r += o) : (l.push(r), r = o, i = h), s === a.length - 1 && l.push(r)
                }
                return l
              }({
                ctx: n,
                content: r,
                maxWidth: this.calc(220),
                font: n.font
              }).forEach((function(t, e) {
                n.fillText(t, x.calc(114), x.calc(218) + e * x.calc(20), x.calc(220))
              })), n.font = "bold " + d + "px sans-serif", n.textAlign = "center", n.fillStyle = "#000", n.fillText(s, i.width / 2, this.calc(96)), n.textAlign = "bold " + d + "px sans-serif", n.textAlign = "left", n.fillText(l, this.calc(114), this.calc(194), this.calc(220)), [4, this.saveFile()];
          case 2:
            return [2, e.sent()];
          case 3:
            return v = e.sent(), console.log(v), [3, 4];
          case 4:
            return [2, ""]
        }
      }))
    }))
  }, c.prototype.saveFile = function() {
    var t = this;
    return new Promise((function(e) {
      wx.canvasToTempFilePath({
        x: 0,
        y: 0,
        destWidth: t.canvas.width,
        destHeight: t.canvas.height,
        canvas: t.canvas,
        quality: 1,
        success: function(t) {
          console.log("save file success", t), e(t.tempFilePath)
        },
        fail: function(t) {
          console.log("save file err", t), e(null)
        }
      })
    }))
  }, c.prototype.createImageTask = function(t) {
    var e = this.canvas.createImage(),
      a = new Promise((function(a) {
        e.src = t, e.onload = function() {
          a()
        }
      }));
    return {
      image: e,
      task: a
    }
  }, c
}();
exports.default = c;
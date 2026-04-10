var t = function(t, e, n, i) {
    return new(n || (n = Promise))((function(o, r) {
      function a(t) {
        try {
          c(i.next(t))
        } catch (t) {
          r(t)
        }
      }

      function l(t) {
        try {
          c(i.throw(t))
        } catch (t) {
          r(t)
        }
      }

      function c(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(a, l)
      }
      c((i = i.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var n, i, o, r, a = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: l(0),
      throw: l(1),
      return: l(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function l(r) {
      return function(l) {
        return function(r) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (n = 1, i && (o = 2 & r[0] ? i.return : r[0] ? i.throw || ((o = i.return) && o.call(i), 0) : i.next) && !(o = o.call(i, r[1])).done) return o;
            switch (i = 0, o && (r = [2 & r[0], o.value]), r[0]) {
              case 0:
              case 1:
                o = r;
                break;
              case 4:
                return a.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                a.label++, i = r[1], r = [0];
                continue;
              case 7:
                r = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  a = 0;
                  continue
                }
                if (3 === r[0] && (!o || r[1] > o[0] && r[1] < o[3])) {
                  a.label = r[1];
                  break
                }
                if (6 === r[0] && a.label < o[1]) {
                  a.label = o[1], o = r;
                  break
                }
                if (o && a.label < o[2]) {
                  a.label = o[2], a.ops.push(r);
                  break
                }
                o[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            r = e.call(t, a)
          } catch (t) {
            r = [6, t], i = 0
          } finally {
            n = o = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, l])
      }
    }
  },
  n = 750 / wx.getSystemInfoSync().windowWidth;
Component({
  properties: {
    overFlowText: {
      type: String,
      value: "... 查看详情"
    },
    originText: {
      type: String
    },
    boundingClientInfo: {
      type: Object
    },
    endWith: {
      type: String,
      value: " 查看详情"
    }
  },
  observers: {
    boundingClientInfo: function(t) {
      var e = this;
      t.width && wx.nextTick((function() {
        e.getHeight()
      }))
    }
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    getHeight: function() {
      var t = this,
        e = this.createSelectorQuery();
      e.select(".line-clamp").boundingClientRect(), e.select(".text").boundingClientRect(), e.exec((function(e) {
        if (console.log("overflow-text getHeight", e, e[0].height, e[1].height), e.length && e[0].width === t.data.boundingClientInfo.width) {
          if (t.setData({
              "boundingClientInfo.height": e[0].height
            }), e[0].height === e[1].height) return void t.triggerEvent("exceDone", {
            overflow: !1
          });
          t.initCanvas()
        }
      }))
    },
    initCanvas: function() {
      var i = this;
      this.createSelectorQuery().select("#overflowTextCanvas").node().exec((function(o) {
        return t(i, void 0, void 0, (function() {
          var t, i, r, a, l, c, u, s, h;
          return e(this, (function(e) {
            return t = o[0].node, i = t.getContext("2d"), r = this.data.boundingClientInfo, a = r.height, l = r.width, t.width = l, t.height = a, i.fillStyle = "#000", i.textBaseline = "top", i.font = 28 / n + "px generic-family", console.log("overflow", 28 / n), c = this.calcPos(i, l, this.data.originText), u = Math.ceil(i.measureText(this.data.overFlowText).width), s = l - u, h = this.calcPos(i, s, this.data.originText.substring(c)), this.triggerEvent("exceDone", {
              overflow: !0,
              text: this.data.originText.substring(0, c + h)
            }), [2]
          }))
        }))
      }))
    },
    calcPos: function(t, e, n) {
      for (var i, o = 0, r = n.length - 1; o <= r;) {
        i = Math.floor((o + r) / 2);
        var a = t.measureText(n.substring(0, i)).width;
        if (a > e) r = i - 1;
        else {
          if (!(a < e)) return i;
          o = i + 1
        }
      }
      return o - 1
    }
  }
});
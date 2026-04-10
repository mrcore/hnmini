var t = function(t, e, n, i) {
    return new(n || (n = Promise))((function(o, r) {
      function a(t) {
        try {
          u(i.next(t))
        } catch (t) {
          r(t)
        }
      }

      function l(t) {
        try {
          u(i.throw(t))
        } catch (t) {
          r(t)
        }
      }

      function u(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(a, l)
      }
      u((i = i.apply(t, e || [])).next())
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
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("./palette/tpl3");
Component({
  properties: {
    showPaint: {
      type: Boolean,
      value: !1
    },
    imageId: {
      type: String,
      value: ""
    },
    info: {
      type: Object,
      value: {}
    }
  },
  data: {
    paintPallette: {},
    posterImgStyle: "",
    imagePath: "",
    bgColor: "",
    isLoading: !0
  },
  methods: {
    onImgOK: function(n) {
      return t(this, void 0, void 0, (function() {
        return e(this, (function(t) {
          return this.data.imagePath = n.detail.path, console.log("^^^^^^^^^ ", this.data.imagePath), this.triggerEvent("imgOk", {
            path: this.data.imagePath
          }), [2]
        }))
      }))
    },
    init: function() {
      return t(this, void 0, void 0, (function() {
        var t, i;
        return e(this, (function(e) {
          return t = this.properties.info, console.log("%%%%%%%%%%%%%painterinfo ", t), i = (new n.default).palette(t).tpl, this.setData({
            paintPallette: i
          }), [2]
        }))
      }))
    },
    onLoad: function() {
      this.init()
    },
    hide: function() {
      this.triggerEvent("hidePaint")
    }
  },
  observers: {
    info: function(t) {
      console.log("%%%%%%%%%%%%%painterinfo ", t), t && t.tplName && this.init()
    }
  }
});
var e = require("../../@babel/runtime/helpers/typeof"),
  t = function(e, t, r, i) {
    return new(r || (r = Promise))((function(a, n) {
      function o(e) {
        try {
          s(i.next(e))
        } catch (e) {
          n(e)
        }
      }

      function u(e) {
        try {
          s(i.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        var t;
        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(o, u)
      }
      s((i = i.apply(e, t || [])).next())
    }))
  },
  r = function(e, t) {
    var r, i, a, n, o = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function u(n) {
      return function(u) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (r = 1, i && (a = 2 & n[0] ? i.return : n[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, n[1])).done) return a;
            switch (i = 0, a && (n = [2 & n[0], a.value]), n[0]) {
              case 0:
              case 1:
                a = n;
                break;
              case 4:
                return o.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                o.label++, i = n[1], n = [0];
                continue;
              case 7:
                n = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(a = o.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  o = 0;
                  continue
                }
                if (3 === n[0] && (!a || n[1] > a[0] && n[1] < a[3])) {
                  o.label = n[1];
                  break
                }
                if (6 === n[0] && o.label < a[1]) {
                  o.label = a[1], a = n;
                  break
                }
                if (a && o.label < a[2]) {
                  o.label = a[2], o.ops.push(n);
                  break
                }
                a[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            n = t.call(e, o)
          } catch (e) {
            n = [6, e], i = 0
          } finally {
            r = a = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("./utils/utils"),
  a = require("../../libs/reporter"),
  n = require("../../libs/clientIp");
Component({
  options: {
    styleIsolation: "shared"
  },
  properties: {
    className: {
      type: String,
      value: ""
    },
    width: {
      type: Number,
      value: 0
    },
    mode: {
      type: String,
      value: "aspectFill"
    },
    src: {
      type: String,
      value: ""
    },
    maxRetryNum: {
      type: Number,
      value: 2
    },
    vertical: {
      type: Boolean,
      value: !1
    },
    productId: {
      type: Number,
      value: 0
    },
    positionId: {
      type: String,
      value: "0"
    },
    lazyLoad: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    imageStyle: "",
    pictureSrc: "",
    retryNum: 0,
    beginTime: 0,
    retryInterval: 100,
    allowReport: !0
  },
  observers: {
    width: function(e) {
      var t = this.properties,
        r = t.vertical,
        i = t.className;
      if (!r && !i) {
        var a = 2 * e;
        this.setData({
          imageStyle: "width: " + a + "rpx; height: " + a + "rpx"
        })
      }
    },
    src: function(e) {
      var t = this.properties,
        r = t.width,
        a = t.vertical;
      this.data.retryNum = 0, this.data.allowReport = !0, this.setData({
        pictureSrc: i.picOperate(e, r, a),
        beginTime: Date.now()
      })
    }
  },
  methods: {
    addReport: function(i, o) {
      return t(this, void 0, void 0, (function() {
        var t, u, s, l, c, p, d, h, y, f;
        return r(this, (function(r) {
          switch (r.label) {
            case 0:
              return t = this.properties, u = t.src, s = t.productId, l = t.positionId, c = this.data, p = c.pictureSrc, d = c.beginTime, c.allowReport ? (h = Date.now() - d, y = {
                info: o,
                constTime: h,
                pictureSrc: p,
                src: u,
                productId: "product_id_" + s,
                positionId: "position_id_" + l,
                srcType: "src_type_" + e(u),
                srcNum: "src_num_" + JSON.stringify(u).includes(",")
              }, "失败" !== i ? [3, 2] : (f = y, [4, n.default.getIp()])) : [2];
            case 1:
              f.ip = r.sent(), r.label = 2;
            case 2:
              return a.reporter.addReport({
                event_name: "imageRetryNum",
                key: i,
                ext_key: h + "",
                detail: y
              }), a.reporter.send(), [2]
          }
        }))
      }))
    },
    handleError: function(e) {
      var t = this;
      this.data.retryNum++;
      var r = this.properties,
        a = r.src,
        n = r.width,
        o = r.vertical,
        u = r.maxRetryNum,
        s = this.data,
        l = s.retryNum,
        c = s.retryInterval;
      if (l > u) return this.addReport("失败", e), this.data.allowReport = !1, void this.setData({
        pictureSrc: "./image/default_pic.svg"
      });
      setTimeout((function() {
        var e = i.urlAddParam(a, "random", "" + Math.random());
        t.setData({
          pictureSrc: i.picOperate(e, n, o),
          beginTime: Date.now()
        })
      }), c)
    },
    handleLoad: function(e) {
      this.addReport("成功", e)
    }
  }
});
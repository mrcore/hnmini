var r = function() {
  return (r = Object.assign || function(r) {
    for (var t, e = 1, o = arguments.length; e < o; e++)
      for (var c in t = arguments[e]) Object.prototype.hasOwnProperty.call(t, c) && (r[c] = t[c]);
    return r
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../libs/reporter"),
  e = function() {
    function e() {
      this.view = {
        categorys: [],
        categorysOrder: []
      }
    }
    return e.prototype.reset = function() {
      this.view = {
        categorys: [],
        categorysOrder: []
      }
    }, e.prototype.updateCategory = function(e) {
      var o = this;
      console.log("updateCategory", e);
      try {
        if (!e || !e.length) return void(this.view.categorys = []);
        var c = [],
          d = [],
          n = e.reduce((function(r, t) {
            var e = t.catLevel - 1;
            return r[e] ? r[e].push(t) : r[e] = [t], r
          }), []);
        n.forEach((function(r) {
          r.sort((function(r, t) {
            return r.weights - t.weights
          }))
        })), d = null == n ? void 0 : n[0].map((function(r) {
          return r.catId
        })), console.log("rootCategorys", d), this.view.categorysOrder = n, console.log("categorysOrder", n);
        var a = [];
        n.forEach((function(r, t) {
          a[t] = {}, r.forEach((function(r) {
            var e = r.catId,
              c = r.name,
              d = r.fId,
              n = r.catLevel,
              i = r.isLeaf,
              u = r.productId,
              s = r.childrenProductId,
              l = {
                catId: e,
                name: c,
                fId: d,
                catLevel: n,
                isLeaf: i,
                expand: !1,
                productId: u,
                childrenProductId: void 0 === s ? [] : s
              };
            i || (l.children = []), a[t][e] = l, 0 !== t ? (a[t - 1][d].children.push(e), o._addProductId(a[t - 1][d].productId, r.productId), o._addProductId(a[t - 1][d].childrenProductId, r.productId)) : a[t][e].productId || (a[t][e].productId = [])
          }))
        })), this.view.categorys = a, console.log("categorys", a), d.forEach((function(t) {
          var e;
          c.push(r(r({}, null === (e = null == a ? void 0 : a[0]) || void 0 === e ? void 0 : e[t]), {
            selected: !1
          }))
        })), this.view.rootCategorys = c, console.log("rootCategorys", c)
      } catch (r) {
        t.reporter.addReport({
          event_name: "categoryVMError",
          key: "catchError",
          page: "category",
          detail: {
            e: r
          }
        }), t.reporter.send()
      }
    }, e.prototype._addProductId = function(r, t) {
      t && t.length && t.forEach((function(t) {
        r.indexOf(t) < 0 && r.push(t)
      }))
    }, e
  }();
exports.default = e;
var t, e = (t = function(e, r) {
    return (t = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(t, e) {
        t.__proto__ = e
      } || function(t, e) {
        for (var r in e) e.hasOwnProperty(r) && (t[r] = e[r])
      })(e, r)
  }, function(e, r) {
    function n() {
      this.constructor = e
    }
    t(e, r), e.prototype = null === r ? Object.create(r) : (n.prototype = r.prototype, new n)
  }),
  r = function(t, e, r, n) {
    return new(r || (r = Promise))((function(o, i) {
      function s(t) {
        try {
          u(n.next(t))
        } catch (t) {
          i(t)
        }
      }

      function a(t) {
        try {
          u(n.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function u(t) {
        var e;
        t.done ? o(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(s, a)
      }
      u((n = n.apply(t, e || [])).next())
    }))
  },
  n = function(t, e) {
    var r, n, o, i, s = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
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
          if (r) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (r = 1, n && (o = 2 & i[0] ? n.return : i[0] ? n.throw || ((o = n.return) && o.call(n), 0) : n.next) && !(o = o.call(n, i[1])).done) return o;
            switch (n = 0, o && (i = [2 & i[0], o.value]), i[0]) {
              case 0:
              case 1:
                o = i;
                break;
              case 4:
                return s.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                s.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(o = s.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  s = 0;
                  continue
                }
                if (3 === i[0] && (!o || i[1] > o[0] && i[1] < o[3])) {
                  s.label = i[1];
                  break
                }
                if (6 === i[0] && s.label < o[1]) {
                  s.label = o[1], o = i;
                  break
                }
                if (o && s.label < o[2]) {
                  s.label = o[2], s.ops.push(i);
                  break
                }
                o[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            i = e.call(t, s)
          } catch (t) {
            i = [6, t], n = 0
          } finally {
            r = o = 0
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
var o = function(t) {
  function o() {
    var e = null !== t && t.apply(this, arguments) || this;
    return e.limitShowProductNum = 3, e.orderList = [], e.nextKey = "", e.pageNum = 1, e.totalNum = 0, e.isBottom = !1, e
  }
  return e(o, t), o.prototype.update = function(t, e) {
    var o = e.nextPage,
      i = void 0 !== o && o,
      s = e.isSilent,
      a = void 0 !== s && s;
    return r(this, void 0, void 0, (function() {
      return n(this, (function(e) {
        switch (e.label) {
          case 0:
            return this.nextKey = t.nextKey, this.pageNum += 1, this.totalNum = t.totalNum, [4, this._updateList(t.orders, {
              nextPage: i,
              isSilent: a
            })];
          case 1:
            return e.sent(), [2]
        }
      }))
    }))
  }, o.prototype._updateList = function(t, e) {
    var o = e.nextPage,
      i = void 0 !== o && o,
      s = e.isSilent,
      a = void 0 !== s && s;
    return r(this, void 0, void 0, (function() {
      var e, r, o, s, u, c = this;
      return n(this, (function(n) {
        switch (n.label) {
          case 0:
            e = JSON.parse(JSON.stringify(t)), r = [], o = 0, n.label = 1;
          case 1:
            return o < e.length ? (s = e[o], u = this.getOrderDetailView(s, !0), a ? [3, 2] : (this.processExpressInfo(u), [3, 4])) : [3, 6];
          case 2:
            return [4, this.processExpressInfo(u)];
          case 3:
            n.sent(), n.label = 4;
          case 4:
            r.push(u), n.label = 5;
          case 5:
            return o++, [3, 1];
          case 6:
            return r.forEach((function(t) {
              var e = t.productList,
                r = 0;
              e.forEach((function(t, e) {
                e >= c.limitShowProductNum && (t.hideProduct = !0, r += 1)
              })), t.hideProductNum = r
            })), this.orderList = i ? this.orderList.concat(r) : r, this.orderList.length === this.totalNum && (this.isBottom = !0), [2]
        }
      }))
    }))
  }, o.prototype.deleteOrder = function(t) {
    for (var e = -1, r = 0; r < this.orderList.length; r++) {
      if (this.orderList[r].orderId === t) {
        e = r;
        break
      }
    }
    e > -1 && this.orderList.splice(e, 1)
  }, o.prototype.changeToNextStatus = function(t, e) {
    for (var r = -1, n = 0, o = 0; o < this.orderList.length; o++) {
      if (this.orderList[o].orderId === t) {
        r = o;
        break
      }
    }
    if (r > -1) {
      "cancel" === e ? n = 250 : "receive" === e && (n = 100);
      var i = this._getStatusText(n),
        s = this._processAllowOperateBtns(n);
      this.orderList[r].allowOperateBtns = s, this.orderList[r].statusText = i
    }
  }, o.prototype.reset = function() {
    this.pageNum = 1, this.nextKey = "", this.totalNum = 0, this.isBottom = !1
  }, o
}(require("./orderDetailVM").default);
exports.default = o;
var t = function(t, e, o, r) {
    return new(o || (o = Promise))((function(n, i) {
      function u(t) {
        try {
          c(r.next(t))
        } catch (t) {
          i(t)
        }
      }

      function a(t) {
        try {
          c(r.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function c(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o((function(t) {
          t(e)
        }))).then(u, a)
      }
      c((r = r.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var o, r, n, i, u = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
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
          if (o) throw new TypeError("Generator is already executing.");
          for (; u;) try {
            if (o = 1, r && (n = 2 & i[0] ? r.return : i[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, i[1])).done) return n;
            switch (r = 0, n && (i = [2 & i[0], n.value]), i[0]) {
              case 0:
              case 1:
                n = i;
                break;
              case 4:
                return u.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                u.label++, r = i[1], i = [0];
                continue;
              case 7:
                i = u.ops.pop(), u.trys.pop();
                continue;
              default:
                if (!(n = u.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  u = 0;
                  continue
                }
                if (3 === i[0] && (!n || i[1] > n[0] && i[1] < n[3])) {
                  u.label = i[1];
                  break
                }
                if (6 === i[0] && u.label < n[1]) {
                  u.label = n[1], n = i;
                  break
                }
                if (n && u.label < n[2]) {
                  u.label = n[2], u.ops.push(i);
                  break
                }
                n[2] && u.ops.pop(), u.trys.pop();
                continue
            }
            i = e.call(t, u)
          } catch (t) {
            i = [6, t], r = 0
          } finally {
            o = n = 0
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
var o = require("./config"),
  r = require("../../libs/format"),
  n = require("../../libs/format"),
  i = require("../../libs/cgi"),
  u = function() {
    function u() {
      this.showTimeIfGreaterThanOneDay = !0, this.view = {
        type: 1,
        countDownText: "",
        stopCountDown: !1,
        totalSoldCount: 0,
        endTime: 0,
        groupbuyId: "",
        minPrice: ""
      }, this.timer = 0
    }
    return u.prototype.initGroupBuyProduct = function(t, e) {
      var o, r, n, i;
      if (u.isGroupBuyProduct(t)) {
        console.log("======initGroupBuyProduct======", null === (o = t.info) || void 0 === o ? void 0 : o.groupbuyInfo);
        try {
          var a = null === (r = t.info) || void 0 === r ? void 0 : r.groupbuyInfo,
            c = (null == a ? void 0 : a.endTime) || 0,
            s = (null == a ? void 0 : a.groupbuyId) || "",
            l = (null == a ? void 0 : a.skuList) || [],
            f = this.getCountDownText(c, e),
            p = this.getGroupBuyMinPrice(l);
          this.view = {
            type: e,
            countDownText: f,
            stopCountDown: !1,
            endTime: c,
            totalSoldCount: (null === (i = null === (n = t.info) || void 0 === n ? void 0 : n.groupbuyInfo) || void 0 === i ? void 0 : i.totalSoldCount) || 0,
            groupbuyId: s,
            minPrice: p
          }
        } catch (t) {
          console.log("[initGroupBuyProduct] error", JSON.stringify(this.view))
        }
      }
    }, u.prototype.updateCountDownInfo = function(t, e) {
      Math.floor(Date.now() / 1e3) >= t ? this.view.stopCountDown = !0 : this.view.countDownText = this.getCountDownText(t, e)
    }, u.prototype.startTimer = function(t, e, o) {
      var r = this;
      void 0 === t && (t = null), this.clearTimer(), this.view.stopCountDown || (this.timer = setTimeout((function() {
        r.updateCountDownInfo(e, o), t && t(), r.startTimer(t, e, o)
      }), 1e3))
    }, u.prototype.clearTimer = function() {
      this.timer && (clearTimeout(this.timer), this.timer = 0)
    }, u.prototype.getCountDownText = function(t, e) {
      return this.getStr(e) + function(t, e) {
        void 0 === e && (e = !0);
        var o = r.formatRemainTime(t),
          n = o[0],
          i = o[1],
          u = o[2],
          a = o[3];
        return 24 === i && (i = 23), i < 10 && (i = "0" + i), u < 10 && (u = "0" + u), a < 10 && (a = "0" + a), n ? e ? n + "天 " + i + ":" + u + ":" + a : n + "天" : i + ":" + u + ":" + a
      }(t - Math.floor(Date.now() / 1e3), this.showTimeIfGreaterThanOneDay)
    }, u.prototype.getStr = function(t) {
      var e = "";
      switch (t) {
        case 1:
          e = o.typeStr.List;
          break;
        case 2:
          e = o.typeStr.Detail;
          break;
        case 3:
          e = o.typeStr.Activity;
          break;
        default:
          e = o.typeStr.List
      }
      return e
    }, u.prototype.getMinPrice = function(t, e) {
      var o = Number.MAX_SAFE_INTEGER;
      return t.forEach((function(t) {
        o = Math.min(o, t.productSkuInfo[e])
      })), o === Number.MAX_SAFE_INTEGER ? "" : n.formatNormalizedPrice(n.normalizedPrice(o))
    }, u.prototype.getGroupBuyMinPrice = function(t) {
      var e = Number.MAX_SAFE_INTEGER;
      return t.forEach((function(t) {
        e = Math.min(e, t.price || 0)
      })), e === Number.MAX_SAFE_INTEGER ? "" : n.formatNormalizedPrice(n.normalizedPrice(e))
    }, u.isGroupBuyProduct = function(t) {
      var e, o = !1,
        r = Math.floor(Date.now() / 1e3),
        n = null === (e = t.info) || void 0 === e ? void 0 : e.groupbuyInfo,
        i = (null == n ? void 0 : n.endTime) || 0,
        u = null == n ? void 0 : n.status;
      return i > r && 1 === u && (o = !0), o
    }, u.prototype.getUserGroupBuyList = function(o) {
      return t(this, void 0, void 0, (function() {
        var t, r, n;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              return t = {
                groupbuyId: o,
                status: 1
              }, [4, i.default.GetUserGroupBuyList(t)];
            case 1:
              r = e.sent(), console.log("getUserGroupBuyList", r);
              try {
                return n = (null == r ? void 0 : r.userGroupbuyList) || [], [2, n = this.filterUserGroupBuyList(n)]
              } catch (t) {
                return [2, []]
              }
              return [2]
          }
        }))
      }))
    }, u.prototype.filterUserGroupBuyList = function(t, e) {
      var o = this;
      return void 0 === e && (e = 1), t.forEach((function(t) {
        t.countDownText = o.getCountDownText(t.endTime || 0, e)
      })), t
    }, u.prototype.getGroupBuySkuList = function(t, e) {
      var o = JSON.parse(JSON.stringify(t));
      return e && e.length > 0 && o.forEach((function(t) {
        var o = t.skuKey.skuId,
          r = e.find((function(t) {
            return t.skuId + "" === o
          }));
        r && (t.productSkuInfo.salePrice = r.price)
      })), o
    }, u
  }();
exports.default = u;
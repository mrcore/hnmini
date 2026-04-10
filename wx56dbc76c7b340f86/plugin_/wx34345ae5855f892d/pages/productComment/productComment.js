var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, r = 1, a = arguments.length; r < a; r++)
        for (var n in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, r, a) {
    return new(r || (r = Promise))((function(n, o) {
      function i(t) {
        try {
          s(a.next(t))
        } catch (t) {
          o(t)
        }
      }

      function u(t) {
        try {
          s(a.throw(t))
        } catch (t) {
          o(t)
        }
      }

      function s(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(i, u)
      }
      s((a = a.apply(t, e || [])).next())
    }))
  },
  r = function(t, e) {
    var r, a, n, o, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function u(o) {
      return function(u) {
        return function(o) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, a && (n = 2 & o[0] ? a.return : o[0] ? a.throw || ((n = a.return) && n.call(a), 0) : a.next) && !(n = n.call(a, o[1])).done) return n;
            switch (a = 0, n && (o = [2 & o[0], n.value]), o[0]) {
              case 0:
              case 1:
                n = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, a = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!n || o[1] > n[0] && o[1] < n[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < n[1]) {
                  i.label = n[1], n = o;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(o);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = e.call(t, i)
          } catch (t) {
            o = [6, t], a = 0
          } finally {
            r = n = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, u])
      }
    }
  },
  a = function() {
    for (var t = 0, e = 0, r = arguments.length; e < r; e++) t += arguments[e].length;
    var a = Array(t),
      n = 0;
    for (e = 0; e < r; e++)
      for (var o = arguments[e], i = 0, u = o.length; i < u; i++, n++) a[n] = o[i];
    return a
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../libs/cgi"),
  o = require("../../viewModels/comment/commentVm"),
  i = require("../../libs/util"),
  u = require("../../libs/reporter"),
  s = require("../../libs/actionReport/commonReport").default.getLogidReporter(24679);
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  data: {
    list: [],
    productId: "",
    pageInfo: {
      page: 0,
      pageSize: 12,
      totalNum: 0
    },
    loading: !1,
    baseReportQuery: {
      page_session_id: i.uuid()
    },
    userListLength: 0
  },
  onLoad: function(e) {
    e.productId && (this.setData({
      productId: e.productId,
      "baseReportQuery.productId": e.productId
    }), this.getFirstPage(), s(t(t({}, this.data.baseReportQuery), {
      action: 3
    })))
  },
  batchGetProductEvaluation: function() {
    var t;
    return e(this, void 0, void 0, (function() {
      var e, a, i, s;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), a = this.data.pageInfo, [4, n.default.BatchGetProductEvaluation({
              productId: this.data.productId,
              page: a.page,
              pageSize: a.pageSize
            })];
          case 1:
            if (0 !== (e = r.sent()).errcode) throw new Error;
            return (null === (t = e.cSideEvaluations) || void 0 === t ? void 0 : t.length) ? (i = e.cSideEvaluations.map((function(t) {
              return o.default.getCommentItemByCSideEvaluation(t)
            })), this.setData({
              "pageInfo.page": a.page + 1,
              "pageInfo.totalNum": e.totalNum
            }), [2, i]) : [2, []];
          case 2:
            return s = r.sent(), console.error(s), u.reporter.addReport({
              event_name: "batchGetProductEvaluationErr",
              key: "errcode",
              detail: {
                resp: e,
                productId: this.data.productId
              }
            }), u.reporter.send(), [3, 3];
          case 3:
            return [2, []]
        }
      }))
    }))
  },
  getUserEvaluation: function() {
    var t;
    return e(this, void 0, void 0, (function() {
      var e, a, i;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return r.trys.push([0, 2, , 3]), [4, n.default.GetUserProductEvaluation({
              productId: this.data.productId
            })];
          case 1:
            if (0 !== (e = r.sent()).errcode) throw new Error;
            return (null === (t = e.cSideEvaluations) || void 0 === t ? void 0 : t.length) ? (a = e.cSideEvaluations.map((function(t) {
              return o.default.getCommentItemByCSideEvaluation(t)
            })), this.setData({
              userListLength: a.length
            }), [2, a]) : [2, []];
          case 2:
            return i = r.sent(), console.error(i), u.reporter.addReport({
              event_name: "getUserEvaluationErr",
              key: "errcode",
              detail: {
                resp: e,
                productId: this.data.productId
              }
            }), u.reporter.send(), [3, 3];
          case 3:
            return [2, []]
        }
      }))
    }))
  },
  getFirstPage: function() {
    return e(this, void 0, void 0, (function() {
      var t, e, n;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return this.data.loading ? [2] : (wx.showLoading({
              title: ""
            }), this.setData({
              loading: !0
            }), [4, Promise.all([this.getUserEvaluation(), this.batchGetProductEvaluation()])]);
          case 1:
            return t = r.sent(), e = t[0], n = t[1], this.setData({
              list: a(e, n),
              loading: !1
            }), wx.hideLoading(), this.data.list.length || wx.showToast({
              title: "获取评价列表失败",
              icon: "none"
            }), [2]
        }
      }))
    }))
  },
  getNextPage: function() {
    return e(this, void 0, void 0, (function() {
      var t, e;
      return r(this, (function(r) {
        switch (r.label) {
          case 0:
            return this.data.loading ? [2] : (this.setData({
              loading: !0
            }), [4, this.batchGetProductEvaluation()]);
          case 1:
            return t = r.sent(), (e = this.data.list).push.apply(e, t), this.setData({
              list: e,
              loading: !1
            }), [2]
        }
      }))
    }))
  },
  onReachBottom: function() {
    if (!this.data.loading) {
      var t = this.data,
        e = t.pageInfo,
        r = t.list,
        a = t.userListLength;
      r.length - a < e.totalNum && this.getNextPage()
    }
  }
});
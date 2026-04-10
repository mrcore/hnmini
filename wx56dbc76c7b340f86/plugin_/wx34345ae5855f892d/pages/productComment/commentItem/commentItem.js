require("../../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
    return (t = Object.assign || function(t) {
      for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var a in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
      return t
    }).apply(this, arguments)
  },
  e = function(t, e, n, o) {
    return new(n || (n = Promise))((function(a, r) {
      function i(t) {
        try {
          u(o.next(t))
        } catch (t) {
          r(t)
        }
      }

      function l(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          r(t)
        }
      }

      function u(t) {
        var e;
        t.done ? a(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
          t(e)
        }))).then(i, l)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  n = function(t, e) {
    var n, o, a, r, i = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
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
          for (; i;) try {
            if (n = 1, o && (a = 2 & r[0] ? o.return : r[0] ? o.throw || ((a = o.return) && a.call(o), 0) : o.next) && !(a = a.call(o, r[1])).done) return a;
            switch (o = 0, a && (r = [2 & r[0], a.value]), r[0]) {
              case 0:
              case 1:
                a = r;
                break;
              case 4:
                return i.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                i.label++, o = r[1], r = [0];
                continue;
              case 7:
                r = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(a = i.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  i = 0;
                  continue
                }
                if (3 === r[0] && (!a || r[1] > a[0] && r[1] < a[3])) {
                  i.label = r[1];
                  break
                }
                if (6 === r[0] && i.label < a[1]) {
                  i.label = a[1], a = r;
                  break
                }
                if (a && i.label < a[2]) {
                  i.label = a[2], i.ops.push(r);
                  break
                }
                a[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            r = e.call(t, i)
          } catch (t) {
            r = [6, t], o = 0
          } finally {
            n = a = 0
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
var o = require("../../../libs/appWx"),
  a = require("../../../libs/cgi"),
  r = require("../../../viewModels/comment/commentVm"),
  i = require("../../../viewModels/comment/enums"),
  l = require("../../../libs/reporter"),
  u = require("../../../libs/actionReport/commonReport").default.getLogidReporter(24679);
Component({
  properties: {
    commentItem: {
      type: Object
    },
    type: {
      type: String,
      value: "list"
    },
    idx: {
      type: String
    },
    productId: {
      type: String
    },
    baseReportQuery: {
      type: Object
    }
  },
  data: {
    expandSellerFirstEvaluationInfo: !1,
    expandSellerSecondEvaluationInfo: !1,
    showBuyerFirstEvaluationInfo: !0,
    showBuyerSecondEvaluationInfo: !0,
    showSellerFirstEvaluationInfo: !0,
    showSellerSecondEvaluationInfo: !0,
    textWidth: 0,
    showExpandSellerFirstEvaluationInfo: !1,
    showExpandSellerSecondEvaluationInfo: !1
  },
  lifetimes: {
    attached: function() {
      "item" === this.data.type && this.data.productId ? this.getProductTopEvaluation() : this.getShowInfo()
    },
    ready: function() {
      this.getHiddenTextInfo(), this.handleIntersectionObserver()
    }
  },
  methods: {
    getProductTopEvaluation: function() {
      var t, o;
      return e(this, void 0, void 0, (function() {
        var e, i;
        return n(this, (function(n) {
          switch (n.label) {
            case 0:
              return n.trys.push([0, 2, , 3]), [4, a.default.GetProductTopEvaluation({
                productId: this.data.productId
              })];
            case 1:
              if (0 !== (e = n.sent()).errcode) {
                if (![1].includes(e.errcode)) throw new Error
              } else console.log("getProductTopEvaluation", e), i = r.default.getCommentItemByCSideEvaluation(e.cSideEvaluation), this.setData({
                commentItem: i
              }), this.getShowInfo(), this.triggerEvent("totalNum", {
                totalNum: e.totalNum,
                skuId: null === (o = null === (t = e.cSideEvaluation) || void 0 === t ? void 0 : t.productEvaluation) || void 0 === o ? void 0 : o.skuId,
                hasShowItem: this.data.showBuyerFirstEvaluationInfo
              });
              return [3, 3];
            case 2:
              return n.sent(), l.reporter.addReport({
                event_name: "getProductTopEvaluationErr",
                key: "errcode",
                detail: {
                  resp: e,
                  productId: this.data.productId,
                  errcode: null == e ? void 0 : e.errcode
                }
              }), l.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onExpandSellerEvaluationInfo: function(t) {
      var e, n = t.target.dataset.name || t.currentTarget.dataset.name;
      this.setData(((e = {})[n] = !0, e))
    },
    onPreviewImgs: function(t) {
      var e = t.currentTarget.dataset.name,
        n = t.currentTarget.dataset.idx,
        a = this.data.commentItem.evaluationInfo[e].imgUrl.map((function(t) {
          return {
            url: t,
            type: "image"
          }
        })),
        r = wx;
      r.previewMedia || (r = o.default.getAppWx()), r.previewMedia({
        sources: a,
        current: n
      })
    },
    getShowInfo: function() {
      var t;
      if ("item" === this.data.type) {
        this.setData({
          showBuyerSecondEvaluationInfo: !1,
          showSellerFirstEvaluationInfo: !1,
          showSellerSecondEvaluationInfo: !1
        });
        var e = this.data.commentItem.evaluationInfo.buyerFirstEvaluationInfo;
        e.content || (null === (t = e.imgUrl) || void 0 === t ? void 0 : t.length) || this.setData({
          showBuyerFirstEvaluationInfo: !1
        })
      } else {
        var n = this.data.commentItem.evaluationInfo,
          o = n.buyerSecondEvaluationInfo,
          a = n.sellerFirstEvaluationInfo,
          r = n.sellerSecondEvaluationInfo;
        this.setData({
          showBuyerSecondEvaluationInfo: this._checkShowHelper(o, !0),
          showSellerFirstEvaluationInfo: this._checkShowHelper(a),
          showSellerSecondEvaluationInfo: this._checkShowHelper(r)
        })
      }
    },
    _checkShowHelper: function(t, e) {
      var n;
      if (void 0 === e && (e = !1), !t) return !1;
      if (t.autoEvaluation && e) return !1;
      if ((null === (n = t.auditInfo) || void 0 === n ? void 0 : n.status) !== i.default.enProductEvaluationAuditStatus.PRODUCT_EVALUATION_AUDIT_STATUS_SUCC) return !1;
      if (e) {
        var o = t.content,
          a = t.imgUrl;
        return (null == o ? void 0 : o.length) || (null == a ? void 0 : a.length)
      }
      var r = t.content;
      return null == r ? void 0 : r.length
    },
    getHiddenTextInfo: function() {
      var t = this;
      if ("item" !== this.data.type) {
        var e = this.data.idx,
          n = this.createSelectorQuery(),
          o = this.createSelectorQuery();
        n.select("#text_" + e + "_1").boundingClientRect(), n.select("#text_" + e + "_2").boundingClientRect(), n.exec((function(n) {
          var a, r, i = Math.max((null === (a = n[0]) || void 0 === a ? void 0 : a.width) || 0, (null === (r = n[1]) || void 0 === r ? void 0 : r.width) || 0);
          t.setData({
            textWidth: i
          }, (function() {
            t.data.textWidth && (o.select("#text_" + e + "_1").boundingClientRect(), o.select("#text_hidden_" + e + "_1").boundingClientRect(), o.select("#text_" + e + "_2").boundingClientRect(), o.select("#text_hidden_" + e + "_2").boundingClientRect(), o.exec((function(e) {
              e[0] && e[0].height === e[1].height ? t.setData({
                expandSellerFirstEvaluationInfo: !0
              }) : t.setData({
                showExpandSellerFirstEvaluationInfo: !0
              }), e[2] && e[2].height === e[3].height ? t.setData({
                expandSellerSecondEvaluationInfo: !0
              }) : t.setData({
                showExpandSellerSecondEvaluationInfo: !0
              })
            })))
          }))
        }))
      }
    },
    handleIntersectionObserver: function() {
      var t = this,
        e = this.createIntersectionObserver({
          thresholds: [1]
        });
      e.relativeToViewport().observe("#product_comment_item_" + this.data.idx, (function(n) {
        1 === n.intersectionRatio && (console.log("评价 " + t.data.idx + " 出现"), t._report(2), e.disconnect())
      }))
    },
    _report: function(e) {
      var n, o;
      console.log(e, this.data.commentItem.evaluationInfo.buyerFirstEvaluationInfo.content);
      var a = {
        buyerFirstEvaluationInfo: 1,
        buyerSecondEvaluationInfo: 2,
        sellerFirstEvaluationInfo: 3,
        sellerSecondEvaluationInfo: 4
      };
      u(t(t({}, this.data.baseReportQuery), {
        audit_status: (null === (o = null === (n = this.data.commentItem.evaluationInfo.buyerFirstEvaluationInfo) || void 0 === n ? void 0 : n.auditInfo) || void 0 === o ? void 0 : o.status) || -1,
        product_evaluation_id: this.data.commentItem.productEvaluationId,
        product_evaluation_info: Object.keys(this.data.commentItem.evaluationInfo).map((function(t) {
          return a[t]
        })),
        action: e
      }))
    }
  }
});
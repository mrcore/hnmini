require("../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, n = 1, r = arguments.length; n < r; n++)
      for (var a in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./enums"),
  n = require("../../libs/format"),
  r = function() {
    function r() {}
    return r.getEvaluationInfoSummary = function(t) {
      var n = this,
        r = t.shopEvaluation.status === e.default.enEvaluationStatus.EVALUATION_STATUS_WAIT,
        a = t.order.orderInfo.orderProductInfo.map((function(t) {
          return n.getProductInfoView(t)
        })),
        o = a.reduce((function(t, e) {
          return t += e.productCnt
        }), 0),
        u = {
          orderId: t.order.orderKey.orderId,
          productInfo: a,
          totalCnt: o
        },
        i = this.getOrderCommentEntranceInfo(t);
      return {
        showOrderComment: r,
        orderCommentInfo: u,
        productCommentInfo: t.productEvaluationItems.map((function(t) {
          return n.getProductCommentItemView(t, a)
        })).filter((function(t) {
          return [e.default.enEvaluationStatus.EVALUATION_STATUS_WAIT, e.default.enEvaluationStatus.EVALUATION_STATUS_DONE].includes(t.evaluationStatus)
        })),
        commentEntranceInfo: i
      }
    }, r.getOrderCommentEntranceInfo = function(t) {
      var n = {
        orderBtn: "",
        productBtn: {}
      };
      return t.shopEvaluation.status === e.default.enEvaluationStatus.EVALUATION_STATUS_WAIT && (n.orderBtn = "评价"), t.shopEvaluation.status === e.default.enEvaluationStatus.EVALUATION_STATUS_DONE && (n.orderBtn = "追评"), t.productEvaluationItems.forEach((function(t) {
        var r = t.productEvaluation;
        r.evaluationStatus === e.default.enEvaluationStatus.EVALUATION_STATUS_WAIT && (n.productBtn[r.productId + "_" + r.skuId] = "评价"), r.evaluationStatus === e.default.enEvaluationStatus.EVALUATION_STATUS_DONE && (n.productBtn[r.productId + "_" + r.skuId] = "追评")
      })), n
    }, r.getProductInfoView = function(t) {
      var e, r, a = {
          productId: String(t.productId),
          skuId: String(t.skuId),
          title: (null === (e = t.extInfo) || void 0 === e ? void 0 : e.title) || "",
          headImg: (null === (r = t.extInfo) || void 0 === r ? void 0 : r.thumbImg) || "",
          salePriceText: "",
          productCnt: t.productCnt,
          saleParam: []
        },
        o = t.extInfo;
      return o.saleParam && (a.saleParam = o.saleParam.map((function(t) {
        return t.categorys[0].name + ":" + t.categorys[t.categorys.length - 1].name
      })).filter((function(t) {
        return "" !== t
      }))), o.isDiscounted ? a.salePriceText = n.normalizedPrice(o.perEstimatePrice) : a.salePriceText = n.normalizedPrice(o.salePrice), a
    }, r.getProductCommentItemView = function(e, n) {
      var r = e.productEvaluation,
        a = e.inAftersale,
        o = n.find((function(t) {
          return t.productId === r.productId && t.skuId === r.skuId
        }));
      return t(t(t({}, r), o), {
        inAftersale: a
      })
    }, r.getCommentItemByCSideEvaluation = function(t) {
      var e, r = t.productEvaluation,
        a = t.buyerNickname,
        o = t.isMyEvaluation,
        u = "",
        i = null === (e = r.productEvaluationInfo) || void 0 === e ? void 0 : e.saleParam;
      i && (u = (i = i.map((function(t) {
        return t.categorys[0].name + ":" + t.categorys[t.categorys.length - 1].name
      })).filter((function(t) {
        return "" !== t
      }))).join(" | "));
      var d = r.productEvaluationInfo.buyerFirstEvaluationInfo.isAnonymous,
        c = a.length > 2 ? a[0] + "***" + a[a.length - 1] : a[0] + "***",
        l = (d ? "匿名用户" : c) + (o ? "[我的评价]" : ""),
        s = d ? "https://res.wx.qq.com/op_res/aBun2xZxgIpmQ1e0i9b_-ysjgdYAnkgNFJHSGgAXf4YzusW4R5MopK3VkC82vSznugJib3u5p4BM1llJoVGT9Q" : t.buyerHeadImg;
      if (r.productEvaluationInfo.buyerSecondEvaluationInfo) {
        var f = r.productEvaluationInfo,
          m = n.getTimeSpan(f.buyerFirstEvaluationInfo.createTime, f.buyerSecondEvaluationInfo.createTime)[0],
          I = "";
        I = m ? m + "天" : "0天", f.buyerSecondEvaluationInfo.buyerSecondCommentTimeSpanText = I ? I + "后追评" : "追评"
      }
      return {
        buyerNickname: a,
        buyerNicknameText: l,
        buyerHeadImg: s,
        evaluationInfo: r.productEvaluationInfo,
        saleParam: i,
        saleParamText: u,
        createTimeText: n.formatDate(1e3 * r.productEvaluationInfo.buyerFirstEvaluationInfo.createTime, "MM/DD"),
        productEvaluationId: r.productEvaluationId
      }
    }, r
  }();
exports.default = r;
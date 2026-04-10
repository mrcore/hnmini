var t = function() {
  return (t = Object.assign || function(t) {
    for (var e, n = 1, a = arguments.length; n < a; n++)
      for (var o in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../libs/upload"),
  n = require("../../../viewModels/comment/enums"),
  a = require("../../../libs/actionReport/commonReport").default.getLogidReporter(24677);
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  properties: {
    productInfo: {
      type: Object
    },
    idx: {
      type: Number
    },
    autoExpand: {
      type: Boolean,
      value: !1
    },
    isAnonymous: {
      type: Boolean,
      value: !1
    },
    baseReportQuery: {
      type: Object
    }
  },
  data: {
    fileList: [],
    comment: "",
    expand: !1,
    setFocus: !1,
    canUseC2CInfo: e.canUseC2CInfo,
    catchUpload: !1
  },
  lifetimes: {
    attached: function() {
      this.setData({
        expand: this.data.autoExpand
      }), this.data.expand && this.onTapOpenComment()
    }
  },
  methods: {
    onFileComplete: function() {
      this.setData({
        catchUpload: !1
      }), this.onCommentBlur()
    },
    onFileChange: function(e) {
      var n = e.detail.fileList;
      this.setData({
        fileList: n
      }), a(t(t({}, this.data.baseReportQuery), {
        button_name: 6,
        event_id: 1
      }))
    },
    onFileCancel: function() {
      this.onCommentBlur(), a(t(t({}, this.data.baseReportQuery), {
        button_name: 6,
        event_id: 1
      }))
    },
    onCommentInput: function(t) {
      var e = t.detail.value;
      e.length > 400 || this.setData({
        comment: e
      })
    },
    onCommentFocus: function() {
      var t = this,
        e = setTimeout((function() {
          t.triggerEvent("focus", {
            idx: t.data.idx
          }), clearTimeout(e)
        }), 500)
    },
    onCommentBlur: function() {
      var t = this,
        e = setTimeout((function() {
          console.log("catchUploadTap", t.data.catchUpload), t.data.catchUpload || (t.setData({
            setFocus: !1
          }), t.triggerEvent("blur")), clearTimeout(e)
        }), 300)
    },
    onTapOpenComment: function() {
      var t = this;
      this.onCommentFocus(), this.setData({
        expand: !0
      }), setTimeout((function() {
        t.setData({
          expand: !0,
          setFocus: !0
        })
      }), 1e3)
    },
    onTapInputComment: function() {
      this.data.expand && this.onTapOpenComment()
    },
    catchUploadTap: function() {
      console.log("catchUploadTap"), this.setData({
        catchUpload: !0
      })
    },
    doNothing: function() {},
    _getBuyerEvaluationInfos: function() {
      var t = this.data.productInfo,
        e = t.productId,
        a = t.skuId,
        o = t.evaluationStatus,
        i = this.data,
        u = i.comment,
        s = i.fileList,
        r = i.isAnonymous,
        c = o === n.default.enEvaluationStatus.EVALUATION_STATUS_WAIT ? n.default.enEvaluationOperation.kEvaluationOperationBuyerFirstEvaluation : n.default.enEvaluationOperation.kEvaluationOperationBuyerSecondEvaluation;
      return {
        productId: e,
        skuId: a,
        content: u,
        imgUrl: s.map((function(t) {
          return t.remoteUrl
        })).filter((function(t) {
          return t
        })),
        replyOperation: c,
        isAnonymous: r ? 1 : 0
      }
    }
  }
});
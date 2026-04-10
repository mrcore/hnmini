module.exports = {
  getNode: function(e, i, t) {
    e.createSelectorQuery().select(i).fields({
      size: !0,
      node: !0
    }, (function(e) {
      t(e)
    })).exec()
  },
  getRect: function(e, i, t) {
    e.createSelectorQuery().select(i).boundingClientRect((function(e) {
      t(e)
    })).exec()
  },
  throttle: function(e, i) {
    var t = 0,
      l = i || 500;
    return function() {
      var i = this,
        r = new Date;
      r - t > l && (t = r, e.call(i, arguments))
    }
  },
  langConfig: [{
    clickTitle: ["", "", "请按顺序点击图中文字", "请按顺序点击下图图标", "请按语序点击下图文字", "请转动立方体点击图片", "请转动立方体点击文字"],
    slideTitle: "请拖动下方滑块完成拼图",
    sliderTip: "请向右拖动滑块",
    refreshTip: "刷新",
    closeTip: "关闭",
    feedbackTip: "反馈",
    op2Much: "尝试过多",
    op2MuchTA: "尝试过多，请重试",
    passTip: "验证通过",
    successTip: "验证成功",
    failTip: "验证失败，请重试",
    verifyTip: "智能检测中",
    netTip: "网络不给力",
    limitTip: "系统繁忙，请稍后再试",
    netTipTA: "网络错误，请重试",
    slideTip: "请拖动滑块至缺口位置",
    btnClickTip: "点击完成验证",
    btnPlaceHolder: "请完成验证"
  }, {
    clickTitle: ["", "Please select in order", "Please select in order", "Click icon in order", "Please select in order"],
    slideTitle: "Drag the slider and complete puzzle",
    sliderTip: "Slide to complete puzzle",
    refreshTip: "Refresh",
    closeTip: "Close",
    feedbackTip: "Feedback",
    op2Much: "Rest for a bit?",
    op2MuchTA: "Rest for a bit?",
    passTip: "Verification passed",
    successTip: "Verification success",
    failTip: "Verification has failed.Try again",
    verifyTip: "Verifying",
    netTip: "Network error",
    netTipTA: "Network error.Reload page please",
    limitTip: "System busy, please try again later",
    slideTip: "Please drag the slider to the notch",
    btnClickTip: "Click to verify",
    btnPlaceHolder: "Complete the validation"
  }]
};
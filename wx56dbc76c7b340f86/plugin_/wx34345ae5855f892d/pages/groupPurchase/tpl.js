Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getTpl = exports.px2rpx = void 0, exports.px2rpx = function(t) {
  return 2 * t + "rpx"
}, exports.getTpl = function(t, e, r) {
  return {
    width: "231px",
    height: "185px",
    whiteH: 185,
    allH: 185,
    views: [{
      type: "image",
      id: "relRect",
      url: t,
      css: {
        left: "0px",
        width: "231px",
        height: "185px",
        top: "0px",
        mode: "aspectFill",
        borderRadius: "0px"
      },
      mode: "scaleToFill"
    }, {
      type: "image",
      url: "https://res.wx.qq.com/op_res/5axZoplj5LndN53M1rWbbIkZnM848VxUOTcJNBoE08mggum0tRG8N-H55JhBWkNRGxFTyqyQ0LJQH3gzpOHfhA",
      css: {
        left: "0px",
        width: "231px",
        height: exports.px2rpx(40),
        bottom: "0px",
        mode: "aspectFill",
        borderRadius: "0px"
      },
      mode: "scaleToFill"
    }, {
      type: "text",
      text: "￥" + e,
      id: "salePrice",
      css: {
        color: "#FFFFFF",
        width: exports.px2rpx(76),
        background: "rgba(0,0,0,0)",
        height: exports.px2rpx(14),
        bottom: exports.px2rpx(8),
        left: exports.px2rpx(10),
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "22px",
        fontWeight: "500",
        maxLines: "1",
        lineHeight: "28px",
        textStyle: "fill",
        textDecoration: "none",
        fontFamily: "WeChatSansStd-Regular",
        textAlign: "left"
      }
    }, {
      type: "text",
      text: "￥" + r,
      css: {
        color: "rgba(255,255,255,0.7)",
        width: exports.px2rpx(50),
        background: "rgba(0,0,0,0)",
        height: exports.px2rpx(14),
        bottom: exports.px2rpx(1),
        left: ["32rpx", "salePrice"],
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "14px",
        fontWeight: "500",
        maxLines: "1",
        lineHeight: "28px",
        textStyle: "fill",
        fontFamily: "WeChatSansStd-Regular",
        textAlign: "left",
        textDecoration: "line-through"
      }
    }, {
      type: "text",
      text: "拼团购",
      css: {
        color: "#FFFFFF",
        background: "rgba(0,0,0,0)",
        bottom: exports.px2rpx(4),
        right: exports.px2rpx(12),
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "14px",
        fontWeight: "500",
        maxLines: "1",
        lineHeight: "28px",
        textStyle: "fill",
        textDecoration: "none",
        fontFamily: "WeChatSansStd-Regular",
        textAlign: "left"
      }
    }]
  }
};
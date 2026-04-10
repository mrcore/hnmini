var e = function() {
  for (var e = 0, t = 0, i = arguments.length; t < i; t++) e += arguments[t].length;
  var n = Array(e),
    a = 0;
  for (t = 0; t < i; t++)
    for (var r = arguments[t], o = 0, s = r.length; o < s; o++, a++) n[a] = r[o];
  return n
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../components/upload/utils/preview"),
  i = require("../../components/upload/utils/utils");
Page({
  data: {
    showAction: !0,
    current: 0,
    fileList: [],
    previewFileList: [],
    disabled: !1
  },
  onLoad: function() {
    var e = wx.getSystemInfoSync(),
      n = e.windowWidth,
      a = e.statusBarHeight * (750 / n),
      r = t.default.fileList,
      o = t.default.uuid,
      s = t.default.disabled,
      l = i.getPreviewList(r),
      u = l.findIndex((function(e) {
        return e._uuid === o
      }));
    this.setData({
      fileList: r,
      previewFileList: l,
      windowHeight: a,
      current: u,
      disabled: s
    })
  },
  handleBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  handleDelete: function() {
    var i = this;
    wx.showActionSheet({
      itemList: ["删除"],
      alertText: "确认删除吗？",
      itemColor: "#fa5151",
      success: function() {
        var n, a = i.data,
          r = a.previewFileList,
          o = a.current,
          s = a.fileList,
          l = e(r),
          u = (null === (n = null == r ? void 0 : r[o]) || void 0 === n ? void 0 : n._uuid) || "",
          d = o;
        1 === l.length ? (d = 0, l = []) : (o + 1 === l.length && (d = o - 1), l.splice(o, 1));
        var c = s.filter((function(e) {
          return e._uuid !== u
        })).map((function(e) {
          return e
        }));
        i.setData({
          fileList: c,
          previewFileList: l,
          current: d,
          showAction: !1
        }), t.default.handleDelete(c), 0 === l.length && i.handleBack()
      }
    })
  },
  handleClickSwiper: function() {
    this.setData({
      showAction: !this.data.showAction
    })
  },
  handleChange: function(e) {
    this.setData({
      current: e.detail.current,
      showAction: !1
    }), this.stopVideo()
  },
  stopVideo: function() {
    this.data.fileList.forEach((function(e) {
      e.isVideo && wx.createVideoContext(e.videoUrl || "").pause()
    }))
  }
});
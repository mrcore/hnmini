function t(t, e, o, n) {
  wx.getFileInfo({
    filePath: t,
    success: function(t) {
      console.log("压缩前图片大小", t.size / 1024, "kb"), t.size > 1024 * e ? n() : o()
    },
    fail: function(t) {
      console.log(t)
    }
  })
}

function e(t, e, o, n, i) {
  var c = wx.createCanvasContext(t);
  c.drawImage(e, 0, 0, o, n), c.draw(!1, setTimeout((function() {
    wx.canvasToTempFilePath({
      canvasId: t,
      x: 0,
      y: 0,
      fileType: "jpg",
      width: o,
      height: n,
      quality: 1,
      success: function(t) {
        i(t.tempFilePath)
      },
      fail: function(t) {
        wx.showToast({
          title: "上传失败，请重试！",
          icon: "none",
          duration: 2e3
        })
      }
    })
  }), 200))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var o = function o(n, i) {
  var c = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 300,
    a = arguments.length > 3 ? arguments[3] : void 0,
    s = arguments.length > 4 ? arguments[4] : void 0;
  console.log("进入方法内部"), console.log("limitSize-kb", c), t(i, c, (function(t) {
    s(i)
  }), (function(t) {
    wx.getImageInfo({
      src: i,
      success: function(t) {
        var l = Math.max(t.width, t.height),
          u = 1;
        l > a && (u = a / l), console.log("scale:", u);
        var f = Math.trunc(t.width * u),
          h = Math.trunc(t.height * u);
        console.log("调用压缩", f, h), e(n, i, f, h, (function(t) {
          o(n, t, c, .9 * a, s)
        }))
      },
      fail: function(t) {
        wx.showToast({
          title: "不支持该文件格式，请重新选择",
          icon: "none",
          duration: 2e3
        })
      }
    })
  }))
};
exports.default = o;
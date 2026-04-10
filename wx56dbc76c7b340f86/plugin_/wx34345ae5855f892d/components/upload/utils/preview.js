Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = function() {
  var e = this;
  this.fileList = [], this.uuid = "", this.disabled = !1, this.deleteCB = function() {}, this.openPreview = function(i, t, d, n) {
    void 0 === i && (i = ""), void 0 === t && (t = []), void 0 === d && (d = !1), e.uuid = i, e.fileList = t, e.deleteCB = n, e.disabled = d, wx.navigateTo({
      url: "plugin-private://wx34345ae5855f892d/pages/preview/index"
    })
  }, this.handleDelete = function(i) {
    e.deleteCB(i)
  }, this.clearPreviewStore = function() {
    e.uuid = "", e.fileList = [], e.deleteCB = function() {}
  }
};
exports.default = new e;
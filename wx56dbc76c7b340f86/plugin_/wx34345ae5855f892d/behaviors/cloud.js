Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = Behavior({
  created: function() {
    console.log("behavior cloud created"), wx.cloud.init({
      env: "functions",
      traceUser: !0
    })
  }
});
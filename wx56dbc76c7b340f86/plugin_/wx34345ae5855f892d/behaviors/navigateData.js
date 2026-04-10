Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = {
  navigateData: {}
};
exports.default = Behavior({
  ready: function() {},
  methods: {
    setNavigateData: function(t) {
      a.navigateData = t
    },
    getNavigateData: function() {
      return a.navigateData
    }
  }
});
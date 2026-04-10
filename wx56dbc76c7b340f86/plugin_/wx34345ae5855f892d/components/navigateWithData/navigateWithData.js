Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../behaviors/navigateData");
Component({
  behaviors: [e.default],
  options: {
    styleIsolation: "apply-shared"
  },
  properties: {
    url: {
      type: String,
      value: ""
    },
    openType: {
      type: String,
      value: "navigate"
    },
    navigateData: {
      type: Object,
      value: {}
    }
  },
  data: {},
  observers: {
    navigateData: function(e) {
      this.setNavigateData(e)
    }
  },
  methods: {
    onTapNavigator: function(e) {
      this.triggerEvent("beforenavigate", e)
    }
  }
});
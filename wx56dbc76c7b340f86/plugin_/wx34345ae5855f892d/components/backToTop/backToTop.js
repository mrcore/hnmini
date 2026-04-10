Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/eventCenter"),
  t = require("../../libs/actionReport/commonReport").default.getLogidReporter(23162);
Component({
  properties: {},
  data: {
    isDispaly: "show"
  },
  observers: {},
  lifetimes: {
    attached: function() {}
  },
  methods: {
    onTapToTop: function() {
      e.default.trigger("doubleTaptoTop"), t({
        widgetId: "toTop"
      })
    }
  }
});
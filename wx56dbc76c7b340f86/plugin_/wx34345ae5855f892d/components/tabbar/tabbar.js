Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../libs/eventCenter");
e.default.create("doubleTaptoTop");
var t = 0,
  a = null,
  r = "0";
Component({
  options: {
    styleIsolation: "shared"
  },
  properties: {
    tabs: {
      type: Array,
      value: []
    },
    selected: {
      type: String
    }
  },
  data: {
    tabList: [],
    selectedTab: ""
  },
  observers: {
    tabs: function(e) {
      this.setData({
        tabList: e
      })
    },
    selected: function(e) {
      this.setData({
        selectedTab: e
      })
    }
  },
  methods: {
    onTapTab: function(s) {
      var o = this;
      console.log("111111", s.currentTarget.dataset);
      var n = s.currentTarget.dataset.id,
        l = s.timeStamp;
      n !== r ? this.triggerEvent("select", s.currentTarget.dataset) : (l - t < 200 ? (clearTimeout(a), console.log("double tap"), "0" === n && e.default.trigger("doubleTaptoTop")) : a = setTimeout((function() {
        console.log("single tap"), o.triggerEvent("select", s.currentTarget.dataset)
      }), 200), t = l), r = n
    }
  }
});
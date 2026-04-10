Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../viewModels/homeRecommendVM"),
  t = require("../../behaviors/reachBottom"),
  o = new e.default;
Component({
  behaviors: [t.default],
  data: {
    modules: []
  },
  lifetimes: {
    attached: function() {
      o.updateModuleDetail(), this.setData({
        modules: o.view.moduleDetail.modules
      })
    }
  },
  methods: {
    ontapPicList: function(e) {
      var t = e.currentTarget.dataset.module_idx,
        o = e.target.dataset.idx;
      console.log(t, o)
    },
    onTapProductList: function(e) {
      var t = e.currentTarget.dataset.module_idx,
        o = e.target.dataset.idx;
      console.log(t, o)
    },
    ontapLookMore: function(e) {
      var t = e.target.dataset.module_idx;
      console.log(t)
    },
    reachBottom: function() {
      console.log("recommend bottom")
    }
  }
});
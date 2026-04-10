Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../enums/ProductTagTypeEnum");
Component({
  properties: {
    tags: {
      type: Array,
      value: []
    }
  },
  data: {
    tagClassArr: []
  },
  observers: {
    tags: function(t) {
      this.setData({
        tagClassArr: t.map((function(t) {
          switch (t.type) {
            case e.default.CouponTag:
              return "";
            case e.default.CpsRecommendationTag:
              return "tag__cps";
            default:
              return ""
          }
        }))
      })
    }
  },
  methods: {}
});
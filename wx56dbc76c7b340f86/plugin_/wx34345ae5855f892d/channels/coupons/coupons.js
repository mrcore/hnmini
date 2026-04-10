Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../behaviors/commonBehavior");
Component({
  behaviors: [e.default],
  properties: {
    coupons: {
      type: Array,
      value: []
    },
    show: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    onClose: function() {
      this.setData({
        show: !1
      })
    },
    selectCoupon: function(e) {
      console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>", e);
      var o = 1 * e.detail.value;
      this.setData({
        show: !1,
        userCouponId: o
      }), this.triggerEvent("select", {
        couponId: o
      })
    }
  }
});
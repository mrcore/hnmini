Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../behaviors/commonBehavior");
Component({
  options: {
    styleIsolation: "apply-shared"
  },
  behaviors: [e.default],
  properties: {
    orderGroupbuyInfo: {
      type: Object
    },
    orderStatus: {
      type: Number
    }
  },
  methods: {
    onTapInviteGroupBuyUser: function() {
      this.triggerEvent("invite")
    }
  }
});
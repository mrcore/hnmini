Component({
  properties: {
    showDeliverGoodsDialog: {
      type: Boolean,
      value: !1
    },
    deliveryExpressFeeSelectInfo: {
      type: Array,
      value: []
    },
    deliveryInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    curAddress: "",
    selectedDeliveryType: 0
  },
  observers: {
    deliveryExpressFeeSelectInfo: function(e) {
      var t = e.filter((function(e) {
        return !0 === e.checked
      }))[0];
      t && this.setData({
        curAddress: t.addressTxt,
        selectedDeliveryType: t.shippingMethod
      })
    }
  },
  methods: {
    changeExpressType: function(e) {
      var t = e.currentTarget.dataset.type;
      this.triggerEvent("changeExpressType", {
        type: t
      })
    },
    onTapAddContactInfo: function() {
      this.triggerEvent("onTapAddContactInfo")
    },
    onTapOpenPickupDialog: function() {
      this.triggerEvent("onTapOpenPickupDialog")
    }
  }
});
Component({
  options: {
    styleIsolation: "apply-shared"
  },
  data: {
    appName: "微信支付分"
  },
  properties: {
    text: {
      type: String,
      value: ""
    },
    style: {
      type: String,
      value: ""
    },
    extClass: {
      type: String,
      value: ""
    }
  }
});
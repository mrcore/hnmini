Component({
  properties: {
    show: {
      type: Boolean,
      value: !0
    },
    zIndex: {
      type: Number,
      value: 200
    },
    borderRadius: {
      type: Number,
      value: 0
    },
    backgroundColor: {
      type: String,
      value: "#e1514c"
    },
    color: {
      type: String,
      value: "white"
    },
    borderColor: {
      type: String,
      value: "#e1514c"
    }
  },
  data: {},
  methods: {
    buttonClick: function() {
      this.triggerEvent("buttonclick", {}, {})
    }
  }
});
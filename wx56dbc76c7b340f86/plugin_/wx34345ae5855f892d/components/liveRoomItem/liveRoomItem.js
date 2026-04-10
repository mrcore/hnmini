Component({
  options: {
    styleIsolation: "apply-shared"
  },
  properties: {
    room: {
      type: Object
    },
    actionId: {
      type: Number,
      value: 2
    }
  },
  methods: {
    onTapRoom: function() {
      console.log("tap room")
    }
  }
});
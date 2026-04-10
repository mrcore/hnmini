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
  data: {},
  observers: {},
  ready: function() {},
  methods: {
    onTapTab: function(e) {
      var t = e.currentTarget.dataset.item;
      console.log("item", t), this.triggerEvent("onSelectTab", t)
    }
  }
});
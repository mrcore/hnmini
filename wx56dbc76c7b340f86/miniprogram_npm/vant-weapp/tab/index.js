(0, require("../common/component").VantComponent)({
  relation: {
    name: "tabs",
    type: "ancestor",
    linked: function(t) {
      this.parent = t
    },
    unlinked: function() {
      this.parent = null
    }
  },
  props: {
    dot: Boolean,
    info: null,
    title: String,
    disabled: Boolean,
    titleStyle: String,
    name: {
      type: [Number, String],
      value: ""
    }
  },
  data: {
    width: null,
    inited: !1,
    active: !1,
    animated: !1
  },
  watch: {
    title: "update",
    disabled: "update",
    dot: "update",
    info: "update",
    titleStyle: "update"
  },
  methods: {
    setComputedName: function() {
      this.computedName = this.data.name || this.index
    },
    getComputedName: function() {
      return "" !== this.data.name ? this.data.name : this.index
    },
    update: function() {
      this.parent && this.parent.updateTabs()
    }
  }
});
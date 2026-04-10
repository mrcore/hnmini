Component({
  options: {
    styleIsolation: "apply-shared"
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
  data: {
    tabList: [],
    selectedTab: ""
  },
  observers: {
    tabs: function(t) {
      this.setData({
        tabList: t
      })
    },
    selected: function(t) {
      this.setData({
        selectedTab: t
      })
    }
  },
  lifetimes: {
    attached: function() {
      var t = wx.getSystemInfoSync(),
        e = !!(t.system.toLowerCase().search("ios") + 1);
      this.setData({
        ios: e,
        statusBarHeight: t.statusBarHeight
      })
    }
  },
  methods: {
    onTapTab: function(t) {
      console.log(t), this.triggerEvent("select", t.currentTarget.dataset)
    }
  }
});
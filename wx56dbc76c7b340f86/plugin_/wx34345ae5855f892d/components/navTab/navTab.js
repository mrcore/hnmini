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
  data: {
    tabList: [],
    selectedTab: ""
  },
  observers: {
    tabs: function(t) {
      t.forEach((function(t) {
        t.sort && (t.orderby = "asc", t.arrow = "")
      })), this.setData({
        tabList: t
      })
    },
    selected: function(t) {
      this.setData({
        selectedTab: t
      })
    }
  },
  attached: function() {
    var t = this;
    wx.getSystemInfo({
      success: function(a) {
        var s = !!(a.system.toLowerCase().search("ios") + 1);
        t.setData({
          ios: s,
          statusBarHeight: a.statusBarHeight
        })
      }
    })
  },
  methods: {
    onTapTab: function(t) {
      var a, s = t.currentTarget.dataset,
        e = s.index,
        r = s.tab,
        o = this.data.tabList;
      if (r.sort) r.orderby = "asc" === r.orderby && "up" === r.arrow ? "desc" : "asc", r.arrow = "" === r.arrow || "down" === r.arrow ? "up" : "down", this.setData(((a = {})["tabList[" + e + "]"] = r, a));
      else {
        for (var i = 0; i < o.length; i++) {
          var n = o[i];
          n.sort && (n.orderby = "asc", n.arrow = "")
        }
        this.setData({
          tabList: o
        })
      }
      this.triggerEvent("select", t.currentTarget.dataset)
    }
  }
});
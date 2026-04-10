Component({
  properties: {},
  data: {
    selected: 0,
    color: "#A0A1A3",
    selectedColor: "#E33B35",
    list: [{
      pagePath: "/pages/index/index",
      text: "首页",
      iconPath: "/images/home/icon_tabbar_homepage_nor@2x.png",
      selectedIconPath: "/images/home/icon_tabbar_homepage_sel@2x.png"
    }, {
      pagePath: "/pages/fly/index/index",
      text: "行程",
      iconPath: "/images/home/icon_tabbar_trip_nor@2x.png",
      selectedIconPath: "/images/home/icon_tabbar_trip_sel@2x.png"
    }, {
      pagePath: "/pages/servicehall/index",
      text: "服务大厅",
      iconPath: "/images/home/icon_tabbar_service_nor@2x.png",
      selectedIconPath: "/images/home/icon_tabbar_service_sel@2x.png"
    }, {
      pagePath: "/pages/user/index/index",
      text: "我的",
      iconPath: "/images/home/icon_tabbar_mine_nor@2x.png",
      selectedIconPath: "/images/home/icon_tabbar_mine_sel@2x.png"
    }]
  },
  methods: {
    switchTab: function(e) {
      var a = e.currentTarget.dataset,
        t = a.path;
      wx.switchTab({
        url: t
      }), this.setData({
        selected: a.index
      })
    }
  }
});
var t = require("../../@babel/runtime/helpers/interopRequireDefault").default,
  e = t(require("../../config/global")),
  n = t(require("../../libs/appWx")),
  i = {
    enabled: !1,
    count: 0
  };
Component({
  options: {
    multipleSlots: !0,
    addGlobalClass: !0
  },
  data: {
    backHomePath: e.default.backHomePath,
    showLeftIcon: !0
  },
  externalClasses: ["external-class"],
  properties: {
    extClass: {
      type: String
    },
    title: {
      type: String
    },
    backgroundColor: {
      type: String
    },
    loading: {
      type: Boolean,
      value: !1
    },
    right: {
      type: Boolean,
      value: !1
    },
    rightIcon: {
      type: String,
      value: "ellipsis"
    },
    delta: {
      type: Number,
      value: 1
    },
    type: {
      type: String,
      value: "slot"
    },
    opacity: {
      type: Number,
      value: 1
    }
  },
  attached: function() {
    console.log("[navbar type]", this.data.type);
    var t = this,
      n = !!wx.getMenuButtonBoundingClientRect,
      i = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
    wx.getSystemInfo({
      success: function(a) {
        var o = !!(a.system.toLowerCase().search("ios") + 1),
          l = n && i.left ? "width:" + i.left + "px" : "";
        t.setData({
          ios: o,
          statusBarHeight: a.statusBarHeight,
          innerWidth: l,
          innerPaddingRight: n && i.left ? "padding-right:" + (a.windowWidth - i.left) + "px" : "",
          leftWidth: n && i.left ? "width:" + (a.windowWidth - i.left) + "px" : "",
          backHomePath: e.default.backHomePath
        })
      }
    })
  },
  pageLifetimes: {
    show: function() {
      if (!this.data.innerWidth) {
        var t = this,
          e = !!wx.getMenuButtonBoundingClientRect,
          n = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
        wx.getSystemInfo({
          success: function(i) {
            var a = !!(i.system.toLowerCase().search("ios") + 1);
            t.setData({
              ios: a,
              statusBarHeight: i.statusBarHeight,
              innerWidth: e && n.left ? "width:" + n.left + "px" : "",
              innerPaddingRight: e && n.left ? "padding-right:" + (i.windowWidth - n.left) + "px" : "",
              leftWidth: e && n.left ? "width:" + (i.windowWidth - n.left) + "px" : ""
            })
          }
        })
      }
    }
  },
  methods: {
    back: function() {
      var t = this.data;
      t.delta ? wx.navigateBack({
        delta: t.delta
      }) : wx.navigateBackNative(), this.triggerEvent("back", {
        delta: t.delta
      }, {})
    },
    tapright: function() {
      this.triggerEvent("tapRight")
    },
    onTapHomeBtn: function() {
      console.log("[navbar]触发点击home事件"), this.triggerEvent("onTapHomeBtn")
    },
    onTapTitle: function() {
      i.count++, 10 === i.count && this._setDebug(!0)
    },
    onLongPressTitle: function() {
      this._setDebug(!1)
    },
    _setDebug: function(t) {
      n.default.getAppWx().setStorageSync("setDebug", t)
    }
  }
});
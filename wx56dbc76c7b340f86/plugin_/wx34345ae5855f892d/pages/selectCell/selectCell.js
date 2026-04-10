Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  data: {
    navbar: {},
    list: []
  },
  methods: {
    onLoad: function() {
      var t = this,
        a = this.getOpenerEventChannel();
      a.on("init", (function(a) {
        t.setData({
          navbar: a.navbar,
          list: a.list
        }), a.navbar.title && wx.setNavigationBarTitle({
          title: a.navbar.title
        })
      })), a.on("updateList", (function(a) {
        t.setData({
          list: a
        })
      }))
    },
    onTapNavBarLeft: function() {
      this._emit("tapNavBarLeft", {
        page: this
      })
    },
    onTapNavBarRight: function() {
      this._emit("tapNavBarRight", {
        page: this
      })
    },
    onTapItem: function(t) {
      var a = 1 * t.currentTarget.dataset.idx,
        i = this.data.list[a];
      this._emit("selectedItem", {
        item: i,
        index: a
      })
    },
    _emit: function(t, a) {
      void 0 === a && (a = {}), this.getOpenerEventChannel().emit(t, a)
    }
  }
});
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
    height: {
      type: Number,
      value: 1e3
    },
    showHots: {
      type: Boolean,
      value: !1
    },
    hots: {
      type: Array
    },
    showGroupItemCode: {
      type: Boolean,
      value: !1
    },
    showGroupAreaCode: {
      type: Boolean,
      value: !1
    },
    groups: {
      type: Array
    },
    searchInputPlaceholder: {
      type: String
    }
  },
  data: {
    navIndexes: [{
      name: "荐",
      code: "0"
    }, {
      name: "A",
      code: "A"
    }, {
      name: "B",
      code: "B"
    }, {
      name: "C",
      code: "C"
    }, {
      name: "D",
      code: "D"
    }, {
      name: "E",
      code: "E"
    }, {
      name: "F",
      code: "F"
    }, {
      name: "G",
      code: "G"
    }, {
      name: "H",
      code: "H"
    }, {
      name: "I",
      code: "I"
    }, {
      name: "J",
      code: "J"
    }, {
      name: "K",
      code: "K"
    }, {
      name: "L",
      code: "L"
    }, {
      name: "M",
      code: "M"
    }, {
      name: "N",
      code: "N"
    }, {
      name: "O",
      code: "O"
    }, {
      name: "P",
      code: "P"
    }, {
      name: "Q",
      code: "Q"
    }, {
      name: "R",
      code: "R"
    }, {
      name: "S",
      code: "S"
    }, {
      name: "T",
      code: "T"
    }, {
      name: "U",
      code: "U"
    }, {
      name: "V",
      code: "V"
    }, {
      name: "W",
      code: "W"
    }, {
      name: "X",
      code: "X"
    }, {
      name: "Y",
      code: "Y"
    }, {
      name: "Z",
      code: "Z"
    }],
    indexBarContentScrollTop: 0,
    activeGroupNavIndexCode: "0",
    searchInput: "",
    showSearchResult: !1,
    showSearchInputClearBtn: !1,
    searchResults: []
  },
  ready: function() {},
  methods: {
    navIndexClick: function(e) {
      var t = e.currentTarget.dataset.navIndex;
      if ("0" != t.code) {
        var a = wx.createSelectorQuery().in(this);
        a.select("#group-" + t.code).boundingClientRect(), a.select("#indexBarContentScroll").boundingClientRect(), a.select("#indexBarContentScroll").scrollOffset();
        var n = this;
        a.exec((function(e) {
          if (null !== e[0]) {
            var a = e[2].scrollTop;
            a = (a = a + e[0].top - e[1].top) > 0 ? a : 0, n.setData({
              indexBarContentScrollTop: a,
              activeGroupNavIndexCode: t.code
            })
          }
        }))
      } else this.setData({
        indexBarContentScrollTop: 0,
        activeGroupNavIndexCode: t.code
      })
    },
    indexBarContentScroll: function(e) {
      var t = wx.createSelectorQuery().in(this);
      t.select("#indexBarContentScroll").boundingClientRect(), t.selectAll("#indexBarContentScroll .index-bar-list-group").boundingClientRect();
      var a = this;
      t.exec((function(e) {
        if (null != e[1]) {
          for (var t = 0; t < e[1].length && !(e[0].top < e[1][t].top); ++t);
          t == e[1].length ? a.setData({
            activeGroupNavIndexCode: e[1][t - 1].dataset.indexCode
          }) : e[1][t].top - e[0].top > 50 ? 0 == t ? a.setData({
            activeGroupNavIndexCode: "0"
          }) : a.setData({
            activeGroupNavIndexCode: e[1][t - 1].dataset.indexCode
          }) : a.setData({
            activeGroupNavIndexCode: e[1][t].dataset.indexCode
          })
        }
      }))
    },
    itemClick: function(e) {
      var t = {
        item: e.currentTarget.dataset.groupItem
      };
      this.triggerEvent("itemclick", t, {})
    },
    onSearchInput: function(e) {
      var t = e.detail.value;
      t ? this.setData({
        showSearchInputClearBtn: !0,
        searchInput: t
      }) : this.setData({
        showSearchInputClearBtn: !1,
        searchInput: t
      }), this.search()
    },
    search: function() {
      var e = [];
      this.data.groups && this.data.groups.forEach((function(t) {
        t.items && t.items.forEach((function(t) {
          e.push(t)
        }))
      }));
      var t = this.data.searchInput,
        a = [];
      t && e.forEach((function(e) {
        (e.name && e.name.toUpperCase().indexOf(t.toUpperCase()) > -1 || e.detail && e.detail.toUpperCase().indexOf(t.toUpperCase()) > -1 || e.code && e.code.toUpperCase().indexOf(t.toUpperCase()) > -1 || e.pinyin && e.pinyin.toUpperCase().indexOf(t.toUpperCase()) > -1 || e.shortCut && e.shortCut.toUpperCase().indexOf(t.toUpperCase()) > -1) && a.push(e)
      })), this.setData({
        searchResults: a,
        showSearchResult: a.length > 0
      })
    },
    clearSearchInput: function() {
      this.setData({
        searchInput: "",
        searchResults: [],
        showSearchResult: !1,
        showSearchInputClearBtn: !1
      })
    }
  }
});
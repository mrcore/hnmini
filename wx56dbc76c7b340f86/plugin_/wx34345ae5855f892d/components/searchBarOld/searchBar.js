Component({
  properties: {
    more: {
      type: String,
      observer: "loadMore"
    }
  },
  data: {
    historyWords: [],
    hotWords: [],
    searching: !1,
    q: "",
    loading: !1,
    loadingCenter: !1
  },
  attached: function() {},
  methods: {}
});
Component({
  options: {
    multipleSlots: !0,
    addGlobalClass: !0
  },
  properties: {
    title: {
      type: String
    },
    content: {
      type: Array
    },
    extClass: {
      type: String
    },
    open: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  ready: function() {},
  methods: {}
});
Component({
  properties: {
    enterMoney: {
      type: String,
      default: ""
    },
    limit: {
      type: Number,
      default: 7
    },
    is_enable: {
      type: Boolean,
      default: !0,
      observer: function(e) {
        e ? this.setData({
          is_enable: !0
        }) : this.setData({
          is_enable: !1
        })
      }
    },
    safeBottomHeight: {
      type: Number,
      default: 0
    },
    is_enter_active: {
      type: Boolean,
      default: !1,
      observer: function(e) {
        e ? this.setData({
          is_enter_active: !0
        }) : this.setData({
          is_enter_active: !1
        })
      }
    }
  },
  data: {
    numberArr: [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "."]
  },
  methods: {
    keyTap: function(e) {
      var t = e.currentTarget.dataset.key,
        a = this.data.enterMoney.toString(),
        s = a.length;
      switch (t) {
        case "point":
          -1 === a.indexOf(".") && (a.length < 1 ? a = "0." : a += ".");
          break;
        case "delete":
          a = a.substr(0, a.length - 1);
          break;
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 9:
          if ("0" !== a || 0 !== t) {
            var i = a.indexOf("."); - 1 !== i ? s - i <= 2 && (a += t) : a += t
          }
      }
      a.split(".")[0].length <= this.data.limit && (this.setData({
        enterMoney: a
      }), this.triggerEvent("action", {
        enterMoney: a
      }))
    },
    sureValue: function() {
      this.data.is_enter_active && this.triggerEvent("sure", {})
    }
  }
});
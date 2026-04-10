Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../../libs/util");
Component({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    btnPadding: "10px 24px",
    btnFontSize: "17px",
    btnBorderRadius: "5px",
    btnText: "确定",
    btnColor: "#000",
    btnBgColor: "#f8f8f8",
    btnWidth: "184px"
  },
  properties: {
    btnStyle: {
      type: Object,
      value: {
        text: {
          type: String
        },
        padding: {
          type: Array
        },
        fontSize: {
          type: Number
        },
        borderRadius: {
          type: Number
        },
        color: {
          type: String
        },
        bgColor: {
          type: String
        }
      }
    },
    btnDisabled: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    btnStyle: function(t) {
      t && (t.padding && this.setBtnPadding(t.padding), t.fontSize && this.setBtnFontSize(t.fontSize), t.text && this.setBtnText(t.text), t.color && this.setBtnColor(t.color), t.bgColor && this.setBtnBgColor(t.bgColor), t.width && this.setBtnWidth(t.btnWidth))
    }
  },
  lifetimes: {
    created: function() {},
    attached: function() {
      console.log("attached")
    },
    detached: function() {}
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function() {}
  },
  methods: {
    setBtnColor: function(e) {
      t.checkIsColor(e) && this.setData({
        btnColor: e
      })
    },
    setBtnWidth: function(t) {
      if ("number" == typeof t && t > 6) {
        var e = t + "px";
        this.setData({
          btnWidth: e
        })
      }
    },
    setBtnBgColor: function(e) {
      t.checkIsColor(e) && this.setData({
        btnBgColor: e
      })
    },
    setBtnText: function(t) {
      "string" == typeof t && t.length > 0 && this.setData({
        btnText: t
      })
    },
    setBtnFontSize: function(t) {
      if ("number" == typeof t && t > 6) {
        var e = t + "px";
        this.setData({
          btnFontSize: e
        })
      }
    },
    setBtnPadding: function(t) {
      var e = this.getSafeValue(t, {
        default: 16,
        min: 12,
        max: 24
      });
      this.setData({
        btnPadding: e
      })
    },
    setBtnBorderRadius: function(t) {
      var e = this.getSafeValue(t, {
        default: 16,
        min: 4,
        max: 30
      });
      this.setData({
        btnBorderRadius: e
      })
    },
    getSafeValue: function(t, e) {
      if (Array.isArray(t)) {
        for (var n, i = [], o = [], a = 0; a < 4; a++) t[a] ? i.push(t[a]) : i.push(e.default);
        return i.forEach((function(t) {
          "number" == typeof t ? (n = t, e.min && t < e.min && (n = e.min), e.max && t > e.max && (n = e.max)) : n = e.default, o.push(n + "px")
        })), o.join(" ")
      }
      return e.default+"px"
    }
  }
});
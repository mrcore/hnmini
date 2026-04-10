Component({
  options: {
    styleIsolation: "apply-shared"
  },
  properties: {
    count: {
      type: Number,
      value: 1
    },
    limit: {
      type: Number
    },
    disabled: {
      type: Boolean,
      value: !1
    },
    lockUpdateProp: {
      type: Boolean,
      value: !1
    },
    updateCountCtrlCachedValue: {
      type: Boolean
    },
    loading: {
      type: Boolean,
      value: !1
    },
    warn: {
      type: Boolean,
      value: !1
    },
    init: {
      type: Boolean
    },
    extClass: {
      type: String,
      value: ""
    },
    canBuySpuLimit: {
      type: Number,
      value: -1
    },
    isAddCart: {
      type: Boolean,
      value: !1
    },
    ctrlLeftTip: {
      type: String,
      value: ""
    },
    ctrlBottomTip: {
      type: String,
      value: ""
    }
  },
  data: {
    value: 1,
    lockUpdate: !1,
    cachedValue: -1
  },
  observers: {
    count: function(t) {
      this.data.lockUpdateProp || this.setData({
        value: t
      })
    },
    limit: function(t) {
      t && this.data.value > t && this._unvalidate({
        type: "EXCEED_LIMIT",
        limit: t
      })
    },
    lockUpdateProp: function(t) {
      var a = this.data,
        e = a.count,
        i = a.cachedValue,
        l = a.value;
      this.data.lockUpdate ? (this.setData({
        lockUpdate: t
      }), !1 === t && e !== i && -1 !== i && this._updataCount(i), !1 === t && e === l && this.setData({
        cachedValue: e
      })) : this.setData({
        lockUpdate: t
      })
    },
    updateCountCtrlCachedValue: function(t) {
      !1 === t && -1 === this.data.cachedValue && this.setData({
        cachedValue: this.data.count
      })
    }
  },
  attached: function() {
    this.data.count <= this.data.limit && this.setData({
      cachedValue: this.data.count
    })
  },
  methods: {
    onTapBuyCountDecrease: function() {
      if (this.data.disabled) this._unvalidate({
        type: "DISABLED"
      });
      else {
        this.triggerEvent("click", {
          type: "sub"
        });
        var t = this.data.value;
        if (this.data.limit && t > this.data.limit) this._unvalidate({
          type: "EXCEED_LIMIT",
          limit: this.data.limit
        });
        else if (t <= 1) this._unvalidate({
          type: "LOWER_ZERO"
        });
        else {
          var a = t > 1 ? t - 1 : 1;
          this.setData({
            value: a
          }), this._updataCount(a)
        }
      }
    },
    onTapBuyCountIncrease: function() {
      if (this.data.disabled) this._unvalidate({
        type: "DISABLED"
      });
      else {
        this.triggerEvent("click", {
          type: "add"
        });
        var t = this.data.canBuySpuLimit;
        if (!this.data.disabled) {
          var a = this.data.value + 1;
          console.log("-----this.data.canBuySpuLimit----", this.data.canBuySpuLimit, a), this.data.limit && a > this.data.limit ? this._unvalidate({
            type: "EXCEED_LIMIT",
            limit: this.data.limit
          }) : t > -1 && a > t ? this._unvalidate({
            type: "SPU_LIMIT",
            value: a
          }) : (this.setData({
            value: a
          }), this._updataCount(a))
        }
      }
    },
    onInputChange: function(t) {
      if (this.data.disabled) this._unvalidate({
        type: "DISABLED"
      });
      else {
        var a = t.detail.value,
          e = this.data,
          i = e.value,
          l = e.limit,
          u = e.canBuySpuLimit;
        if (l && (a > l || i > l)) this._unvalidate({
          type: "EXCEED_LIMIT",
          limit: this.data.limit
        }), this.setData({
          value: i
        });
        else if (u > -1 && a > u) this._unvalidate({
          type: "SPU_LIMIT",
          value: a
        });
        else {
          var s = a >= 1 ? a : 1;
          this.setData({
            value: s
          }), this._updataCount(s)
        }
      }
    },
    onTapBuyInput: function() {},
    _updataCount: function(t) {
      this.setData({
        cachedValue: t
      }), this.data.lockUpdate || this.triggerEvent("update", {
        count: Number(t)
      })
    },
    _unvalidate: function(t) {
      this.triggerEvent("unvalidate", t)
    }
  }
});
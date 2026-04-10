var e = function(e, o, i, t) {
    return new(i || (i = Promise))((function(s, r) {
      function n(e) {
        try {
          l(t.next(e))
        } catch (e) {
          r(e)
        }
      }

      function a(e) {
        try {
          l(t.throw(e))
        } catch (e) {
          r(e)
        }
      }

      function l(e) {
        var o;
        e.done ? s(e.value) : (o = e.value, o instanceof i ? o : new i((function(e) {
          e(o)
        }))).then(n, a)
      }
      l((t = t.apply(e, o || [])).next())
    }))
  },
  o = function(e, o) {
    var i, t, s, r, n = {
      label: 0,
      sent: function() {
        if (1 & s[0]) throw s[1];
        return s[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function a(r) {
      return function(a) {
        return function(r) {
          if (i) throw new TypeError("Generator is already executing.");
          for (; n;) try {
            if (i = 1, t && (s = 2 & r[0] ? t.return : r[0] ? t.throw || ((s = t.return) && s.call(t), 0) : t.next) && !(s = s.call(t, r[1])).done) return s;
            switch (t = 0, s && (r = [2 & r[0], s.value]), r[0]) {
              case 0:
              case 1:
                s = r;
                break;
              case 4:
                return n.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                n.label++, t = r[1], r = [0];
                continue;
              case 7:
                r = n.ops.pop(), n.trys.pop();
                continue;
              default:
                if (!(s = n.trys, (s = s.length > 0 && s[s.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  n = 0;
                  continue
                }
                if (3 === r[0] && (!s || r[1] > s[0] && r[1] < s[3])) {
                  n.label = r[1];
                  break
                }
                if (6 === r[0] && n.label < s[1]) {
                  n.label = s[1], s = r;
                  break
                }
                if (s && n.label < s[2]) {
                  n.label = s[2], n.ops.push(r);
                  break
                }
                s[2] && n.ops.pop(), n.trys.pop();
                continue
            }
            r = o.call(e, n)
          } catch (e) {
            r = [6, e], t = 0
          } finally {
            i = s = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = require("../libs/authorize"),
  t = require("../pages/productDetail/report/wego"),
  s = require("../pages/productDetail/logic/delivery");
var r = Behavior({
  data: {
    deliveryExpressFeeSelectInfo: [],
    showDeliverGoodsDialog: !1,
    hasCheckedDelivery: !1,
    openPickUpDialog: !1
  },
  methods: {
    onPickupChange: function(e) {
      var o = e.detail.id,
        i = void 0 === o ? "" : o,
        t = this.deliveryDataResp,
        r = s.handleDeliveryMehtod(t, this.data.multipleDeliveryType, i).deliveryTemplate,
        n = s.handleDeliveryFee(t, this.data.multipleDeliveryType, i);
      console.log("pickup", i, r), this.setData({
        pickupAddressId: i,
        showDeliverGoodsDialog: "pickup" !== this.data.deliveryInfo.deliveryType,
        openPickUpDialog: !1,
        "deliveryInfo.deliveryTemplate": r,
        deliveryExpressFeeSelectInfo: n
      })
    },
    onPickupClose: function() {
      this.setData({
        showDeliverGoodsDialog: "pickup" !== this.data.deliveryInfo.deliveryType,
        openPickUpDialog: !1
      })
    },
    onTapOpenMap: function() {
      var e, o, i, t = (null === (e = this.data.deliveryInfo) || void 0 === e ? void 0 : e.deliveryTemplate) || {};
      if ((null === (o = t.addressPosition) || void 0 === o ? void 0 : o.lat) && (null === (i = t.addressPosition) || void 0 === i ? void 0 : i.lng)) {
        var s = wx.getStorageSync("GetShopCenter");
        wx.openLocation({
          latitude: t.addressPosition.lat,
          longitude: t.addressPosition.lng,
          name: s.name,
          address: t.addressTxt,
          scale: 18
        })
      } else wx.showToast({
        title: "获取店家位置失败",
        icon: "none",
        duration: 2e3
      })
    },
    onTapOpenPickupDialog: function() {
      this.setData({
        showDeliverGoodsDialog: !1,
        openPickUpDialog: !0
      })
    },
    onTapAddContactInfo: function() {
      wx.chooseAddressDirectly ? this._chooseAddressDirectly() : wx.chooseAddressForPlugin ? this._chooseAddressForPlugin() : wx.showToast({
        title: "你的微信版本太低，请升级微信后体验完整功能",
        icon: "none",
        duration: 2e3
      })
    },
    _checkHasAuth: function() {
      return e(this, void 0, void 0, (function() {
        return o(this, (function(e) {
          switch (e.label) {
            case 0:
              return [4, i.default.checkHasAuth()];
            case 1:
              return e.sent() || this.setData({
                authDialogOpen: !0
              }), [2]
          }
        }))
      }))
    },
    _chooseAddressDirectly: function() {
      var e = this;
      wx.chooseAddressDirectly({
        success: function(o) {
          console.log("chooseAddressDirectly success", o), o.userName && o.telNumber && o.cityName && e.setData({
            hasChooseAddressInfo: !0,
            _addressInfo: o
          })
        },
        fail: function(o) {
          if (console.log("chooseAddressDirectly fail", o), o.errMsg.indexOf("no permission") > -1) return e._checkHasAuth(), void t.reportChooseAddressDirectlyFail(o, "noPermission");
          o.errMsg.indexOf("cancel") > -1 ? e.data.hasChooseAddressInfo : (wx.showToast({
            title: "获取地址失败，请重试",
            icon: "none",
            duration: 2e3
          }), t.reportChooseAddressDirectlyFail(o, "apiFail"))
        }
      })
    },
    _chooseAddressForPlugin: function() {
      var e = this;
      wx.chooseAddressForPlugin({
        success: function(o) {
          console.log("chooseAddressDirectly success", o), o.userName && o.telNumber && o.cityName && e.setData({
            hasChooseAddressInfo: !0,
            _addressInfo: o
          })
        },
        fail: function(o) {
          console.log("chooseAddressForPlugin fail", o);
          var i = "获取地址失败，请重试";
          o.errMsg.indexOf("cancel") > -1 && e.data.hasChooseAddressInfo || (o.errMsg.indexOf("fail auth") > -1 && (i = "请在设置中打开通讯地址授权"), wx.showToast({
            title: i,
            icon: "none",
            duration: 2e3
          }), t.reportChooseAddressForPluginFail(o))
        }
      })
    },
    changeExpressMethod: function() {
      this.setData({
        showDeliverGoodsDialog: !0,
        hasCheckedDelivery: !0
      })
    },
    closeDeliverGoodsDialog: function() {
      this.setData({
        showDeliverGoodsDialog: !1
      })
    },
    changeExpressType: function(e) {
      var o = e.detail.type,
        i = this.data.deliveryExpressFeeSelectInfo;
      i.forEach((function(e) {
        e.shippingMethod === o ? e.checked = !0 : e.checked = !1
      }));
      var t = s.handleDeliveryArr(i, o),
        r = t.deliveryTypeTxt,
        n = t.multipleDeliveryType,
        a = s.handleDeliveryMehtod(this.deliveryDataResp, n, this.data.pickupAddressId).deliveryTemplate;
      this.setData({
        "deliveryInfo.deliveryTypeTxt": r,
        multipleDeliveryType: n,
        deliveryExpressFeeSelectInfo: i,
        showDeliverGoodsDialog: !1,
        "deliveryInfo.deliveryTemplate": a
      })
    }
  }
});
exports.default = r;
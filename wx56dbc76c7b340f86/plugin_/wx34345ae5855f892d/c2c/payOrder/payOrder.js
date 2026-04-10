var e = function() {
    return (e = Object.assign || function(e) {
      for (var t, s = 1, r = arguments.length; s < r; s++)
        for (var o in t = arguments[s]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
      return e
    }).apply(this, arguments)
  },
  t = function(e, t, s, r) {
    return new(s || (s = Promise))((function(o, a) {
      function i(e) {
        try {
          c(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function n(e) {
        try {
          c(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function c(e) {
        var t;
        e.done ? o(e.value) : (t = e.value, t instanceof s ? t : new s((function(e) {
          e(t)
        }))).then(i, n)
      }
      c((r = r.apply(e, t || [])).next())
    }))
  },
  s = function(e, t) {
    var s, r, o, a, i = {
      label: 0,
      sent: function() {
        if (1 & o[0]) throw o[1];
        return o[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: n(0),
      throw: n(1),
      return: n(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function n(a) {
      return function(n) {
        return function(a) {
          if (s) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (s = 1, r && (o = 2 & a[0] ? r.return : a[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, a[1])).done) return o;
            switch (r = 0, o && (a = [2 & a[0], o.value]), a[0]) {
              case 0:
              case 1:
                o = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, r = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(o = i.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!o || a[1] > o[0] && a[1] < o[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < o[1]) {
                  i.label = o[1], o = a;
                  break
                }
                if (o && i.label < o[2]) {
                  i.label = o[2], i.ops.push(a);
                  break
                }
                o[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
          } finally {
            s = o = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, n])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/cgi"),
  o = require("../../behaviors/commonBehavior"),
  a = require("../../libs/authorize"),
  i = {
    1: "中通"
  },
  n = {
    useruin: 2764776203,
    bizuin: 3814190005
  };
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [o.default],
  data: {
    navbar: {
      title: "确认订单"
    },
    initError: !1,
    initErrMsg: "加载失败，请稍候重试",
    hasChooseAddressInfo: !1,
    showNoteDialog: !1,
    noteButtons: [{
      type: "default",
      text: "取消"
    }, {
      type: "primary",
      text: "确定"
    }],
    customerNotes: "",
    customerNotesTemp: "",
    noteFocus: !1,
    productList: [],
    openAddrDialog: !1,
    isAutoParse: !1,
    isParseFull: !1,
    addressInfo: {
      receiverName: "",
      telNumber: "",
      provinceName: "",
      cityName: "",
      countryName: "",
      detailInfo: "",
      userName: ""
    },
    halfDetail: "",
    halfReceiverName: "",
    halfTelNumber: "",
    authDialogOpen: !1,
    copyAddressInfo: {},
    copyAddress: "",
    isCheckedParseAddress: !1,
    isCheckedUsrAddress: !1,
    orderId: "",
    ticket: "",
    prepayId: "",
    expireTime: 0,
    priceInfoTxt: {},
    totalProductNum: 0,
    submitOrderLoading: !1
  },
  methods: {
    onLoad: function(o) {
      return t(this, void 0, void 0, (function() {
        var t, a, i, c, d, u, l;
        return s(this, (function(s) {
          switch (s.label) {
            case 0:
              return s.trys.push([0, 2, , 3]), console.log("query>>>", o), t = o.orderId, a = void 0 === t ? "" : t, i = o.ticket, c = void 0 === i ? "" : i, a && c ? (wx.setClipboardData({
                data: "beccafu广东省广州市海珠1区1珠江帝景无层707号房",
                success: function(e) {
                  console.log("setClipboardData success", e)
                }
              }), this.setData({
                orderId: a,
                ticket: c
              }), d = e({
                orderId: a,
                ticket: c
              }, n), [4, r.default.GetC2cOrder(d)]) : (this._showToast("query请求参数缺失"), [2]);
            case 1:
              return u = s.sent(), console.log("GetC2cOrder", u), this._processOrderInfo(u), this.parseAddress(), [3, 3];
            case 2:
              return l = s.sent(), console.error("payOrderC2c Onload", l), this.setData({
                initError: !0
              }), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onShow: function() {},
    parseAddress: function() {
      var e = this;
      wx.getClipboardData({
        success: function(t) {
          var s = t.data;
          if (console.log("getClipboardData >>>", s), s) {
            var r = {
              address: s
            };
            e.setData({
              copyAddress: s
            }), e.parseAddressInfo(r)
          }
        },
        fail: function(e) {
          console.error(e)
        }
      })
    },
    parseAddressInfo: function(e) {
      return t(this, void 0, void 0, (function() {
        var t, o, a, i, n, c, d, u, l, h, f, p, y, v, m, A;
        return s(this, (function(s) {
          switch (s.label) {
            case 0:
              return [4, r.default.ParseAddressInfo(e)];
            case 1:
              return 0 === (t = s.sent()).errcode && t.addressInfo && (o = t.addressInfo, a = o.province, i = void 0 === a ? "" : a, n = o.city, c = void 0 === n ? "" : n, d = o.country, u = void 0 === d ? "" : d, l = o.detailedAddress, h = void 0 === l ? "" : l, f = o.receiverName, p = void 0 === f ? "" : f, y = o.telNumber, v = void 0 === y ? "" : y, m = !!(i && c && u && h && p && v), A = !!(i || c || u || h || p || v), this.setData({
                copyAddressInfo: {
                  province: i,
                  city: c,
                  country: u,
                  detailedAddress: h,
                  receiverName: p,
                  telNumber: v
                },
                halfDetail: h,
                halfReceiverName: p,
                halfTelNumber: v,
                isParseFull: m,
                isAutoParse: A,
                isCheckedUsrAddress: !A
              })), [2]
          }
        }))
      }))
    },
    _processOrderInfo: function(e) {
      var t = this;
      if (0 !== e.errcode) return this._showToast("订单请求接口失败"), void this.setData({
        initError: !0
      });
      var s = e.orderInfo,
        r = void 0 === s ? {} : s,
        o = e.prepayInfo,
        a = void 0 === o ? {} : o;
      "{}" === JSON.stringify(r) && "{}" === JSON.stringify(a) && this._showToast("订单请求接口失败");
      var n = a.prepayId,
        c = void 0 === n ? "" : n,
        d = a.expireTime,
        u = void 0 === d ? 0 : d,
        l = r.orderDetail,
        h = r.deliveryDetail,
        f = r.addressInfo,
        p = h.deliveryType,
        y = l.payInfo,
        v = l.priceInfo,
        m = l.productInfos;
      if (this._setAddressInfo(f), m.length) {
        var A = 0;
        m.forEach((function(e) {
          e.salePrice = t._formatPrice(e.salePrice), A += Number(e.productCnt)
        })), this.setData({
          productList: m,
          totalProductNum: A
        })
      } else this._showToast("获取商品数据失败");
      var g = v.orderPrice,
        I = v.finalPrice,
        N = v.freight,
        P = {
          orderPrice: this._formatPrice(g),
          finalPrice: this._formatPrice(I),
          freight: this._formatPrice(N),
          isFreeExpress: !(0 !== N)
        };
      this.setData({
        prepayId: c,
        expireTime: 1e3 * u,
        deliveryType: i[p],
        payInfo: y,
        priceInfoTxt: P
      })
    },
    _setAddressInfo: function(e) {
      if (console.log("_setAddressInfo>>>", e), (e.receiverName || e.userName) && e.telNumber && (e.cityName || e.city)) try {
        var t = {
          cityName: e.cityName || e.city || "",
          countryName: e.countyName || e.country || "",
          detailInfo: e.detailInfo || e.detailedAddress || "",
          nationalCode: e.nationalCode || "",
          postalCode: e.postalCode || "",
          provinceName: e.provinceName || e.province || "",
          telNumber: e.telNumber || "",
          userName: e.userName || e.receiverName || ""
        };
        this.setData({
          addressInfo: t,
          hasChooseAddressInfo: !0
        })
      } catch (e) {
        this._showToast("设置收货地址失败")
      }
    },
    onTapAddContactInfo: function() {
      wx.chooseAddressDirectly ? this._chooseAddressDirectly() : wx.chooseAddressForPlugin ? this._chooseAddressForPlugin() : this._showToast("你的微信版本太低，请升级微信后体验完整功能")
    },
    _checkHasAuth: function() {
      return t(this, void 0, void 0, (function() {
        var e, t;
        return s(this, (function(s) {
          switch (s.label) {
            case 0:
              return console.log("_checkHasAuth>>>"), [4, a.default.checkHasAuth()];
            case 1:
              return e = s.sent(), console.log("_checkHasAuth>>>", e), e ? [3, 3] : [4, a.default.setAuth()];
            case 2:
              t = s.sent(), console.log("setAuth res", t), s.label = 3;
            case 3:
              return [2]
          }
        }))
      }))
    },
    setPersonalC2CPayAuth: function() {
      return new Promise((function(e) {
        wx.getSetting({
          success: function(t) {
            console.log("SetPluginAuthScope list>>>>", t), t.authSetting["scope.personalC2CPay"] || wx.authorizeForMiniProgram({
              scope: "scope.personalC2CPay",
              success: function(t) {
                console.log("SetPluginAuthScope success", t), e(t)
              },
              fail: function(t) {
                console.log("SetPluginAuthScope fail", t), e(t)
              },
              complete: function() {
                console.log("setAuthFactory complete")
              }
            })
          }
        })
      }))
    },
    onAuthorizeSuccess: function() {
      this._chooseAddressDirectly()
    },
    onCloseAuthorize: function() {},
    _chooseAddressDirectly: function() {
      var e = this;
      wx.chooseAddressDirectly({
        success: function(t) {
          console.log("chooseAddressDirectly success", t), e._setAddressInfo(t)
        },
        fail: function(t) {
          console.log("chooseAddressDirectly fail", t), t.errMsg.indexOf("no permission") > -1 ? e._checkHasAuth() : t.errMsg.indexOf("cancel") > -1 ? e.data.hasChooseAddressInfo || wx.showToast({
            title: "请选择微信收货地址",
            icon: "none",
            duration: 2e3
          }) : wx.showToast({
            title: "获取地址失败，请重试",
            icon: "none",
            duration: 2e3
          })
        }
      })
    },
    _chooseAddressForPlugin: function() {
      var e = this;
      wx.chooseAddressForPlugin({
        success: function(t) {
          console.log("chooseAddressForPlugin success", t), e._setAddressInfo(t)
        },
        fail: function(t) {
          console.log("chooseAddressForPlugin fail", t);
          var s = "获取地址失败，请重试";
          if (t.errMsg.indexOf("cancel") > -1) {
            if (e.data.hasChooseAddressInfo) return;
            s = "请选择微信收货地址"
          }
          t.errMsg.indexOf("fail auth") > -1 && (s = "请在设置中打开通讯地址授权"), wx.showToast({
            title: s,
            icon: "none",
            duration: 2e3
          })
        }
      })
    },
    _showToast: function(e, t) {
      void 0 === t && (t = 2e3), wx.showToast({
        title: e,
        icon: "none",
        duration: t
      })
    },
    onTapNotes: function() {
      this.setData({
        showNoteDialog: !0,
        noteFocus: !0
      })
    },
    noteButtontap: function(e) {
      1 === e.detail.index && this.setData({
        customerNotes: this.data.customerNotesTemp
      }), this.closeNoteDialog()
    },
    noteInput: function(e) {
      this.setData({
        customerNotesTemp: e.detail.value
      })
    },
    closeNoteDialog: function() {
      this.setData({
        showNoteDialog: !1
      })
    },
    onTapModifyAddress: function() {
      this.setData({
        openAddrDialog: !0
      })
    },
    onClearAddress: function() {
      this.setData({
        copyAddress: ""
      })
    },
    onCopyAddress: function() {
      this.parseAddress()
    },
    onCheckParseAddress: function() {
      console.log("onCheckParseAddress>>>>>>>");
      var e = this.data.isCheckedParseAddress;
      this.setData({
        isCheckedParseAddress: !e,
        isCheckedUsrAddress: !!e && this.data.isCheckedUsrAddress
      })
    },
    onCheckUsrAddress: function() {
      console.log("onCheckUsrAddress>>>>>>>");
      var e = this.data.isCheckedUsrAddress;
      this.setData({
        isCheckedUsrAddress: !e,
        isCheckedParseAddress: !!e && this.data.isCheckedParseAddress
      })
    },
    onCancelModify: function() {
      this.setData({
        openAddrDialog: !1
      })
    },
    onModifyAddress: function() {
      var t = e(e({}, this.data.copyAddressInfo), {
        receiverName: this.data.halfReceiverName,
        detailedAddress: this.data.halfDetail,
        telNumber: this.data.halfTelNumber,
        userName: this.data.halfReceiverName
      });
      this.setData({
        copyAddressInfo: t,
        openAddrDialog: !1
      })
    },
    onInputChange: function(e) {
      var t = e.currentTarget.dataset.type,
        s = e.detail.value;
      switch (console.log("onInputChange>>>", t, s), t) {
        case "receiverName":
          this.setData({
            halfReceiverName: s
          });
          break;
        case "telNumber":
          this.setData({
            halfTelNumber: s
          });
          break;
        case "detail":
          this.setData({
            halfDetail: s
          })
      }
    },
    _checkPrePayId: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, a, i, c, d;
        return s(this, (function(s) {
          switch (s.label) {
            case 0:
              return s.trys.push([0, 3, , 4]), (new Date).getTime() > this.data.expireTime - 6e4 ? (t = e(e({}, n), {
                orderId: this.data.orderId,
                ticket: this.data.ticket
              }), [4, r.default.GetC2cPrePayId(t)]) : [3, 2];
            case 1:
              return 0 === (o = s.sent()).errcode ? [2, !1] : (a = o.prepayInfo, i = a.prepayId, c = a.expireTime, i && c ? (this.setData({
                prepayId: i,
                expireTime: c
              }), [2, !0]) : [2, !1]);
            case 2:
              return [2, !0];
            case 3:
              return d = s.sent(), console.log("GetC2cPrePayId Err", d), [2, !1];
            case 4:
              return [2]
          }
        }))
      }))
    },
    onTapBtnSubmit: function() {
      return t(this, void 0, void 0, (function() {
        var t, o, a, i, c, d, u, l, h, f, p, y, v, m, A, g, I;
        return s(this, (function(s) {
          switch (s.label) {
            case 0:
              return s.trys.push([0, 6, , 7]), this.data.isCheckedParseAddress || this.data.isCheckedUsrAddress ? this.data.isCheckedParseAddress ? (g = e(e({}, n), {
                orderId: this.data.orderId,
                ticket: this.data.ticket,
                addressInfo: this.data.copyAddressInfo
              }), [4, r.default.SetC2cOrderAddress(g)]) : [3, 2] : (this._showToast("请选择微信收货地址"), [2]);
            case 1:
              0 !== s.sent().errcode && this._showToast("设置微信收货地址失败"), s.label = 2;
            case 2:
              return this.data.isCheckedUsrAddress ? (t = this.data.addressInfo, o = t.receiverName, a = void 0 === o ? "" : o, i = t.telNumber, c = void 0 === i ? "" : i, d = t.provinceName, u = void 0 === d ? "" : d, l = t.cityName, h = void 0 === l ? "" : l, f = t.countryName, p = void 0 === f ? "" : f, y = t.detailInfo, v = void 0 === y ? "" : y, m = t.userName, A = void 0 === m ? "" : m, g = e(e({}, n), {
                orderId: this.data.orderId,
                ticket: this.data.ticket,
                addressInfo: {
                  receiverName: a,
                  detailedAddress: v,
                  telNumber: c,
                  country: p,
                  province: u,
                  city: h,
                  town: "",
                  userName: A
                }
              }), [4, r.default.SetC2cOrderAddress(g)]) : [3, 4];
            case 3:
              0 !== s.sent().errcode && this._showToast("设置微信收货地址失败"), s.label = 4;
            case 4:
              return [4, this._checkPrePayId()];
            case 5:
              return s.sent() ? (wx.requestPersonalPay({
                out_prepay_id: this.data.prepayId,
                success: function(e) {
                  console.log("requestPersonalPayForPlugin success", e)
                },
                fail: function(e) {
                  console.log("requestPersonalPayForPlugin fail", e)
                },
                cancel: function(e) {
                  console.log("requestPersonalPayForPlugin cancel", e)
                }
              }), [3, 7]) : (this._showToast("获取prepayId失败"), [2]);
            case 6:
              return I = s.sent(), console.error("onTapBtnSubmit>>>", I), [3, 7];
            case 7:
              return [2]
          }
        }))
      }))
    },
    _formatPrice: function(e, t) {
      return void 0 === t && (t = "-"), e || 0 === e ? (e / 100).toFixed(2) : t
    }
  }
});
require("../../@babel/runtime/helpers/Arrayincludes");
var e = i(require("../../base/models/shoppingModel")),
  t = i(require("../../base/requests/airBookReqs")),
  a = i(require("../../utils/LocusReport"));

function i(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var o = getApp();
Component({
  properties: {
    show: Boolean,
    fold: {
      type: Boolean,
      value: !0
    },
    zIndex: {
      type: Number,
      value: 200
    },
    isOta: {
      type: Boolean,
      value: !1
    },
    outAirLineBookConfirmTips: {
      type: Object,
      value: null
    }
  },
  data: {
    windowHeightRpx: o.globalData.windowHeightRpx,
    shoppingCartData: null,
    showBookBtn: !1,
    dialogList: [],
    showDialogList: !1,
    intRt: !1,
    bookCheckMessage: "",
    isINT: !1
  },
  lifetimes: {
    ready: function() {
      var t = this,
        a = wx.createSelectorQuery().in(this);
      a.select(".hna-shopping-cart").boundingClientRect(), a.exec((function(e) {
        t.data.fold ? t.setData({
          moveViewBottom: -99999
        }) : t.setData({
          moveViewBottom: e[0].height
        })
      })), this.setData({
        intRt: "I" == e.default.getSearchAirlineType() && "RT" == e.default.searchRequestData.tripType,
        isINT: "I" == e.default.getSearchAirlineType()
      }), this.refreshShoppingCartData()
    }
  },
  methods: {
    foldShoppingCart: function() {
      this.data.fold || this.setData({
        fold: !0
      })
    },
    unfoldShoppingCart: function(e) {
      this.data.fold && this.setData({
        fold: !1
      })
    },
    deleteOd: function(t) {
      var a = parseInt(t.currentTarget.dataset.odIndex);
      if ("OW" != e.default.searchRequestData.tripType) {
        var i = e.default.getSearchAirline(a),
          o = "即将重新选择 [" + i.orgAirport.displayName + "] 至 [" + i.dstAirport.displayName + "]以及后续行程的航班",
          r = this.selectComponent("#dialog"),
          n = this;
        r.show({
          text: o,
          btns: {
            noBtn: {
              text: "取消",
              cbk: function() {}
            },
            okBtn: {
              text: "确定",
              cbk: function() {
                e.default.deleteShoppingCartOdByIndex(a), n.refreshShoppingCartData();
                for (var t = getCurrentPages(), i = 0, o = 0; o < t.length && i < a + 1; ++o) "subpackages/air/pages/flight/flightList" == t[o].route && i++;
                var r = o - 1;
                t.length - 1 - r > 0 && wx.navigateBack({
                  delta: t.length - 1 - r
                }), n.triggerEvent("deleteodevent", {}, {})
              }
            }
          }
        })
      } else {
        e.default.deleteShoppingCartOdByIndex(a), this.refreshShoppingCartData();
        for (var s = getCurrentPages(), g = 0, l = 0; l < s.length && g < a + 1; ++l) "subpackages/air/pages/flight/flightList" == s[l].route && g++;
        var h = l - 1;
        s.length - 1 - h > 0 && wx.navigateBack({
          delta: s.length - 1 - h
        }), this.triggerEvent("deleteodevent", {}, {})
      }
    },
    book: function() {
      var a = this;
      this.foldShoppingCart();
      var i = 1;
      i = "OW" == e.default.searchRequestData.tripType ? 1 : "RT" == e.default.searchRequestData.tripType ? 2 : e.default.searchRequestData.searchAirlines.length;
      var o = {
          trips: [],
          checkTravelTips: "1"
        },
        r = e.default.getOdFromShoppingCart(0);
      if (r && r.airItinerary) {
        var n = r.airItinerary.flightSegments[0];
        o.firstDepartureCode = n.departureAirportCode, o.firstDepartureDateTime = n.departureDate + " " + n.departureTime + ":00", o.cutoffTime = n.cutoffTime, "HBCP" == r.airItineraryPrice.fareFamilyCode ? o.checkCancelOrders = "0" : o.checkCancelOrders = ""
      }
      for (var s = 0; s < i; ++s) {
        var g, l = e.default.getOdFromShoppingCart(s),
          h = (e.default.getSearchAirline(s), {
            orgCode: l.airItinerary.flightSegments[0].departureAirportCode,
            dstCode: l.airItinerary.flightSegments[l.airItinerary.flightSegments.length - 1].arrivalAirportCode,
            flightSegments: []
          });
        try {
          for (var d = 0; d < l.airItinerary.flightSegments.length; ++d) {
            var u, p = l.airItinerary.flightSegments[d];
            h.flightSegments.push({
              orgCode: p.departureAirportCode,
              dstCode: p.arrivalAirportCode,
              cabinCode: l.airItineraryPrice.bookingClasses[d],
              marketingAirlineCode: p.marketingAirlineCode,
              operatingAirlineCode: p.operatingAirlineCode || p.marketingAirlineCode,
              flightNo: p.flightNumber,
              departureDateTime: p.departureDate + " " + p.departureTime + ":00",
              checkedBaggage: null === (u = l.airItineraryPrice.benefits.find((function(e) {
                return "Checked" === e.code && "ADT" === e.passengerType
              }))) || void 0 === u ? void 0 : u.addition
            })
          }
        } catch (e) {
          console.error(e)
        }
        var c = null === e.default || void 0 === e.default || null === (g = e.default.shoppingCartData) || void 0 === g ? void 0 : g.ods;
        if (a.data.intRt && c && c.length) {
          var f = c[c.length - 1];
          f && f.airItineraryPrice && "open_jaw" === f.airItineraryPrice.platform ? s > 0 && o.trips.push(h) : o.trips.push(h)
        } else o.trips.push(h)
      }
      a.data.isOta && (o.checkCrossSellTip = "1"), wx.showLoading({
        icon: "none",
        title: "预订校验中..."
      }), t.default.flightBookCheck({
        data: o
      }).then((function(t) {
        if (t.checkMessages && t.checkMessages.length > 0) {
          var i = t.checkMessages.filter((function(e) {
              return "dialog" === e.showType
            })),
            o = t.checkMessages.filter((function(e) {
              return "popup" === e.showType
            }));
          if (e.default.setTripTips(o), i.length || o.length) a.showFlightBookCheckMessage(i, o);
          else if (!a.data.isOta) {
            wx.navigateTo({
              url: "/subpackages/air/pages/book/index"
            })
          }
        } else {
          var r = "/subpackages/air/pages/book/index";
          a.data.isOta && (r = "/subpackages/otaAir/pages/book/index"), wx.navigateTo({
            url: r
          })
        }
      })).catch((function(e) {
        var t = "/subpackages/air/pages/book/index";
        a.data.isOta && (t = "/subpackages/otaAir/pages/book/index"), wx.navigateTo({
          url: t
        })
      })).finally((function() {
        wx.hideLoading()
      }))
    },
    confirmDialog: function() {
      var e = this;
      this.setData({
        showDialogList: !1
      }, (function() {
        var t = "/subpackages/air/pages/book/index";
        e.data.isOta && (t = "/subpackages/otaAir/pages/book/index"), wx.navigateTo({
          url: t
        })
      }))
    },
    showFlightBookCheckMessage: function(e, t) {
      this.flightBookCheckMessageDialogShow(e, 0, t)
    },
    flightBookCheckMessagePopupShow: function(e) {
      if (0 == e.filter((function(e) {
          return e.content || e.summary
        })).length) {
        var t = "/subpackages/air/pages/book/index";
        return this.data.isOta && (t = "/subpackages/otaAir/pages/book/index"), void wx.navigateTo({
          url: t
        })
      }
      this.setData({
        dialogList: e,
        showDialogList: !0
      })
    },
    flightBookCheckMessageDialogShow: function(e, t, i) {
      if (t > e.length - 1)
        if (i && i.length > 0) this.flightBookCheckMessagePopupShow(i);
        else {
          var o = "/subpackages/air/pages/book/index";
          this.data.isOta && (o = "/subpackages/otaAir/pages/book/index"), wx.navigateTo({
            url: o
          })
        }
      else {
        var r = e[t],
          n = this,
          s = this.selectComponent("#bookcheck-dialog");
        if (r.message && (r.message = r.message.replace(/<!--(.|[\r\n])*?-->/g, "")), !r.message) return n.flightBookCheckMessageDialogShow(e, t + 1, i);
        var g = n.data.outAirLineBookConfirmTips,
          l = r.message;
        n.data.isOta && g && g.richText && r.dialog.buttons && r.dialog.buttons.length && "continue" == r.dialog.buttons[r.dialog.buttons.length - 1].nextType && (l = l + '<br><text style="color:#FF6D2D;">' + g.richText + "</text>"), this.setData({
          bookCheckMessage: l
        });
        var h = null,
          d = 0,
          u = null,
          p = 1;
        1 == r.dialog.buttons.length && (d = 1, p = 0), d < r.dialog.buttons.length && (h = {
          text: r.dialog.buttons[d].text,
          cbk: function() {
            "continue" == r.dialog.buttons[d].nextType ? n.flightBookCheckMessageDialogShow(e, t + 1, i) : "none" == r.dialog.buttons[d].nextType || ("jump" == r.dialog.buttons[d].nextType ? wx.reLaunch({
              url: r.dialog.buttons[d].jump.url
            }) : "retry" == r.dialog.buttons[d].nextType && n.book())
          }
        }), p < r.dialog.buttons.length && (u = {
          text: r.dialog.buttons[p].text,
          cbk: function() {
            if (n.data.isOta && "continue" == r.dialog.buttons[p].nextType) {
              var o = n.data.outAirLineBookConfirmTips,
                s = getCurrentPages(),
                g = s && s.length ? s[s.length - 1] : {};
              o && o.name && o.richText && a.default.addData(["外航预定确认提示弹窗埋点", g.route, o.name], "OUT_AIRLINE_BOOK_CONFIRM_TIPS_DIALOG", o.richText)
            }
            "continue" == r.dialog.buttons[p].nextType ? n.flightBookCheckMessageDialogShow(e, t + 1, i) : "none" == r.dialog.buttons[p].nextType || ("jump" == r.dialog.buttons[p].nextType ? wx.reLaunch({
              url: r.dialog.buttons[p].jump.url
            }) : "retry" == r.dialog.buttons[p].nextType && n.book())
          }
        }, n.data.isOta && "continue" == r.dialog.buttons[p].nextType && (u.countdown = r.dialog.buttons[p].countdownCount || 5)), s.show({
          text: "",
          btns: {
            noBtn: h,
            okBtn: u
          }
        })
      }
    },
    addOd: function(t, a, i) {
      e.default.addOdToShoppingCart(t, a, i), this.refreshShoppingCartData()
    },
    refreshShoppingCartData: function() {
      this.setData({
        shoppingCartData: e.default.shoppingCartData
      }), this.__refreshShoppingCartShowStatus(), this.__refreshShowBookBtnStatus()
    },
    __refreshShoppingCartShowStatus: function() {
      this.data.shoppingCartData.ods.length > 0 ? this.setData({
        show: !0
      }) : this.setData({
        show: !1,
        fold: !0
      })
    },
    __refreshShowBookBtnStatus: function() {
      var t = e.default.searchRequestData,
        a = !1;
      a = "OW" == t.tripType ? 1 == this.data.shoppingCartData.ods.length : "RT" == t.tripType ? 2 == this.data.shoppingCartData.ods.length : this.data.shoppingCartData.ods.length == t.ods.length, this.setData({
        showBookBtn: a
      })
    },
    linktap: function(e) {
      var t = e.detail.href;
      t.includes("http") && (t = "/pages/common/pageH5/pageH5?link=" + t, wx.navigateTo({
        url: t
      }))
    }
  }
});
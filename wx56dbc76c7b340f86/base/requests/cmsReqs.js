Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.GetMembersExclusiveAdvertising = function() {
  var t = (new Date).getTime(),
    e = Math.floor(t / 18e4),
    r = n.profile.dynamicHost + a.default.GetMembersExclusiveAdvertising + "?v=" + e;
  return new Promise((function(t, e) {
    var a = wx.getStorageSync(o.MEMBERS_EXCLUSIVE_ADVERTISING);
    a && Date.now() - a.time <= o.CACHE_DURATION ? t(a.data) : wx.request({
      url: r,
      header: {
        env: n.profile.clientEnv
      },
      success: function(e) {
        e && e.data && e.data instanceof Array && e.data.length > 0 && wx.setStorageSync(o.MEMBERS_EXCLUSIVE_ADVERTISING, {
          time: Date.now(),
          data: e.data
        }), t(e.data)
      },
      fail: function(t) {
        console.log("err:", t), e(t)
      }
    })
  }))
}, exports.getAPPTipsByVal = function(t) {
  var e = n.profile.dynamicHost + a.default.couponTip + "?timestamp=" + Date.now();
  return new Promise((function(a, r) {
    var i = wx.getStorageSync(o.COUPON_TIP);
    i && Date.now() - i.time <= o.CACHE_DURATION ? a(i.data) : wx.request({
      url: e,
      header: {
        env: n.profile.clientEnv
      },
      success: function(e) {
        if (e && e.data && e.data instanceof Array && e.data.length > 0) {
          var n = e.data.find((function(e) {
            return e.val == t
          }));
          wx.setStorageSync(o.COUPON_TIP, {
            time: Date.now(),
            data: n
          }), a(n)
        }
      },
      fail: function(t) {
        console.log("err:", t), r(t)
      }
    })
  }))
}, exports.getAirlineServiceList = function() {
  var t = n.profile.cmsHost + a.default.GetAirlineServiceList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.AIRLINE_SERVICE_LIST);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.AIRLINE_SERVICE_LIST, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getAppletBenefitBoardConfigs = function() {
  var t = n.profile.cmsHost + a.default.AppletBenefitBoardConfig + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.APPLET_BENEFIT_BOARD_CONFIG);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (a = t.data.filter((function(t) {
          return !t.platform || "11111111" == t.platform || "10010000" == t.platform || "10000" == t.platform
        })), wx.setStorageSync(o.APPLET_BENEFIT_BOARD_CONFIG, {
          time: Date.now(),
          data: a
        })), e(a)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getAppletConfigs = r, exports.getAppletConfigsSync = function() {
  r();
  var t = wx.getStorageSync(o.APPLET_CMS_CONFIG);
  return t && t.data ? t.data : null
}, exports.getAppletShareConfigs = i, exports.getAppletShareConfigsSync = function() {
  i();
  var t = wx.getStorageSync(o.APPLET_CMS_SHARE_CONFIG);
  return t && t.data ? t.data : null
}, exports.getBannerList = function() {
  var t = n.profile.cmsHost + a.default.BannerList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.BANNER_LIST_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        if (t && t.data && t.data instanceof Array && t.data.length > 0) {
          var a = t.data.filter((function(t) {
            return !t.platform || "11111111" == t.platform || "10010000" == t.platform || "10000" == t.platform
          }));
          return wx.setStorageSync(o.BANNER_LIST_KEY, {
            time: Date.now(),
            data: a
          }), e(a)
        }
        return e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getBookClauses = function() {
  var t = n.profile.cmsHost + a.default.BookClausesList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.BOOK_CLAUSE_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.BOOK_CLAUSE_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getBookClauses2 = function() {
  var t = n.profile.cmsHost + a.default.BookClausesList2 + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.BOOK_CLAUSE2_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.BOOK_CLAUSE2_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getBookingProcessTips = function() {
  var t = n.profile.cmsHost + a.default.GetBookingProcessTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.BOOKING_RPOCESS_TIPS);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 ? (wx.setStorageSync(o.BOOKING_RPOCESS_TIPS, {
          time: Date.now(),
          data: t.data
        }), e(t.data)) : e([])
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getCarriersTips = function() {
  var t = n.profile.cmsHost + a.default.GetCarriersTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.CARRIERS_TIP);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.CARRIERS_TIP, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getCheckInDivisionCfg = function(t) {
  var e = t.ticketNo,
    r = t.airlineCode,
    i = t.routeType,
    s = t.source,
    c = n.profile.dynamicHost + a.default.checkInDivision + "?timestamp=" + Date.now();
  return new Promise((function(t, a) {
    var l = wx.getStorageSync(o.CHECKIN_DIVISION_DATA);
    l && Date.now() - l.time <= o.CACHE_DURATION ? t(l.data) : wx.request({
      url: c,
      header: {
        env: n.profile.clientEnv
      },
      success: function(a) {
        if (a && a.data && a.data instanceof Array && a.data.length > 0) {
          var n = a.data,
            c = null != e && e.startsWith("880") ? "1" : "0",
            l = n.find((function(t) {
              return t.airlineCode.includes(r) && ("2" === t.settlementCode || t.settlementCode === c || "" === t.settlementCode || "bookSeating" === s) && (t.routeType === i || "" === t.routeType)
            }));
          l && wx.setStorageSync(o.CHECKIN_DIVISION_DATA, {
            time: Date.now(),
            data: l
          }), t(l)
        }
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getCmsDialog = function() {
  var t = n.profile.cmsHost + a.default.GetCmsDialog + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.DIALOG_CMS_LIST);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        var a = [];

        function n(t, e, a) {
          if ("h5Page" === t) e = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(e) + "&title=" + a;
          else if ("h5ShortLink" === t) {
            var n = e.split("#");
            e = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(n[0]) + "&title=" + a, n.length > 1 && (e = e + "&hash=" + n[1])
          } else "noPage" === t && (e = "#");
          return e
        }
        t && t.data && t.data instanceof Array && t.data.length > 0 && (a = t.data.filter((function(t) {
          return t.rightBtnLink = n(t.rightBtnAction, t.rightBtnLink, t.name), t.leftBtnLink = n(t.leftBtnAction, t.leftBtnLink, t.name), !0
        })), wx.setStorageSync(o.DIALOG_CMS_LIST, {
          time: Date.now(),
          data: a
        })), e(a)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getEInvoiceInfo = function() {
  var t = n.profile.cmsHost + a.default.EInvoiceInfo + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.EINVOICE_INFO_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.EINVOICE_INFO_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getExcessBaggageConfig = function() {
  var t = n.profile.cmsHost + a.default.ExcessBaggageImg + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.EXCESS_BAGGAGE_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.EXCESS_BAGGAGE_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getExternalCouponRules = function() {
  var t = n.profile.dynamicHost + a.default.getExternalCouponRules + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync("externalCouponRules");
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && (wx.setStorageSync("externalCouponRules", {
          time: Date.now(),
          data: t.data
        }), e(t.data))
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getFlgIddCMSConfigs = function() {
  var t = n.profile.cmsHost + a.default.GetFlgIddCMSConfig + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.FLIGHT_IDD_CMS_DATA);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.FLIGHT_IDD_CMS_DATA, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getFloatFrameUrl = function() {
  var t = n.profile.cmsHost + a.default.FloatFrameUrlList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        if (t && t.data && t.data instanceof Array && t.data.length > 0) {
          var a = t.data.filter((function(t) {
            return !t.platform || "11111111" == t.platform || "10010000" == t.platform || "10000" == t.platform
          }));
          return e(a)
        }
        return e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getIntercontinentalClause = function() {
  var t = n.profile.cmsHost + a.default.IntercontinentalClause + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.INTERCONTINENTAL_CLAUSE_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.INTERCONTINENTAL_CLAUSE_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getInviteToMemberTips = function() {
  var t = n.profile.cmsHost + a.default.InviteToMemberTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.INVITE_TO_MEMBER_TIPS_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.INVITE_TO_MEMBER_TIPS_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getInvoiceTips = function() {
  var t = n.profile.cmsHost + a.default.invoiceTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.INVOICE_TIPS_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.INVOICE_TIPS_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getJPCouponTips = function() {
  var t = n.profile.dynamicHost + a.default.getFfpCouponTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync("jpCouponTips");
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        if (t && t.data && t.data instanceof Array && t.data.length > 0) {
          var a = t.data.filter((function(t) {
            return "JinPengVoucherTypeTips" == t.type
          }));
          wx.setStorageSync("jpCouponTips", {
            time: Date.now(),
            data: a
          }), e(a)
        }
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getMaintainPageList = function() {
  var t = n.profile.cmsHost + a.default.GetMaintainPageList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.MAINTAIN_PAGE_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.MAINTAIN_PAGE_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getMealTips = function(t) {
  var e = "https://m.hnair.com/cms/goods/".concat(t, "/tips/tips.json?timestamp=").concat(Date.now());
  return new Promise((function(t, a) {
    (function(t, e) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "data";
      return new Promise((function(r) {
        if (a) {
          var i = wx.getStorageSync(a);
          if (i && Date.now() - i.time <= o.CACHE_DURATION) return void r(i[n])
        }
        wx.request({
          url: t,
          header: {
            env: e.clientEnv
          },
          success: function(t) {
            if (Array.isArray(t.data) && t.data.length > 0) {
              var e = t.data;
              if (a) try {
                wx.setStorageSync(a, {
                  time: Date.now(),
                  data: e
                })
              } catch (t) {
                console.warn("缓存写入失败:", t)
              }
              r(e)
            } else r([])
          },
          fail: function(t) {
            console.error("请求失败:", t), r([])
          }
        })
      }))
    })(e, n.profile, o.GOODS_MEAL_TIP).then((function(e) {
      t(e)
    })).catch((function(t) {
      a(t)
    }))
  }))
}, exports.getMemberRegisterInfo = function() {
  var t = n.profile.cmsHost + a.default.GetMemberRegister + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.MEMBER_REGISTER_TIPS);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.MEMBER_REGISTER_TIPS, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getMenuList = function() {
  var t = n.profile.cmsHost + a.default.MenuList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.MENU_LIST_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.MENU_LIST_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.error("err:", t), a(t)
      }
    })
  }))
}, exports.getNetWorkTips = function() {
  var t = n.profile.cmsHost + a.default.GetNetWorkTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.NETWORK_TIPS);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.NETWORK_TIPS, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getNoticeTips = function() {
  var t = n.profile.cmsHost + a.default.GetNoticeTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.NOTICE_TIPS);
    r && Date.now() - r.time < o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.NOTICE_TIPS, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getPassCodeAirlineList = function() {
  var t = n.profile.cmsHost + a.default.PassCodeAirlineList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.SUBSCRIBE_PASSCODE_LINES);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.nameList) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        console.log("getPassCodeAirlineList succ:", t);
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (t.data.forEach((function(t) {
          a.push(t.name)
        })), wx.setStorageSync(o.SUBSCRIBE_PASSCODE_LINES, {
          time: Date.now(),
          data: t.data,
          nameList: a
        })), e(a)
      },
      fail: function(t) {
        console.error("err:", t)
      }
    })
  }))
}, exports.getPlusCfg = function() {
  var t = n.profile.cmsHost + a.default.getPlusTips + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.PLUS_CONFIG_DATA);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.PLUS_CONFIG_DATA, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getPolicyInfo = function() {
  var t = n.profile.cmsHost + a.default.PassCodePolicyInfo + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.SUBSCRIBE_PASSCODE_POLICY);
    console.log("templateList:", r), r && Date.now() - r.time <= o.CACHE_DURATION ? (console.log("返回缓存数据"), e(r)) : (console.log("请求新数据"), wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        if (console.log("getPolicyInfo succ:", t), t && t.data && t.data instanceof Array && t.data.length > 0) {
          var a = {
            time: Date.now(),
            data: t.data
          };
          wx.setStorageSync(o.SUBSCRIBE_PASSCODE_POLICY, {
            time: Date.now(),
            data: t.data
          }), e(a)
        }
      },
      fail: function(t) {
        console.error("err:", t), a(t)
      }
    }))
  }))
}, exports.getProDescList = function() {
  var t = n.profile.cmsHost + a.default.ProDescList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.PRO_DESC_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.PRO_DESC_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getProList = function() {
  var t = n.profile.dynamicHost + a.default.getCfgProList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.INCREMENT_PRODUCT_LIST);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        if (t && t.data && t.data instanceof Array && t.data.length > 0) {
          var a = s(t.data);
          wx.setStorageSync(o.INCREMENT_PRODUCT_LIST, {
            time: Date.now(),
            data: a
          })
        }
        var n = s(t.data);
        e(n)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getServiceList = function() {
  var t = n.profile.dynamicHost + a.default.getServiceList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync("serviceList");
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && (wx.setStorageSync("serviceList", {
          time: Date.now(),
          data: t.data
        }), e(t.data))
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getShopingAdConfigs = function() {
  var t = n.profile.cmsHost + a.default.getShopingAd + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.BOOK_SHOPING_AD);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (a = t.data.filter((function(t) {
          if (t.platform && "11111111" != t.platform && "10010000" != t.platform && "10000" != t.platform) return !1;
          if ("h5Page" === t.clickAction) t.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(t.link) + "&title=" + t.name;
          else if ("h5ShortLink" === t.clickAction) {
            var e = t.link.split("#");
            t.link = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(e[0]) + "&title=" + t.name, e.length > 1 && (t.link = t.link + "&hash=" + e[1])
          } else "noPage" === t.clickAction && (t.link = "#");
          return !t.isLogin || -1 == t.isLogin.indexOf("1") || "h5Page" != t.clickAction && "h5ShortLink" != t.clickAction || (-1 != t.link.indexOf("?") ? t.link = t.link + "&isLogin=true" : t.link = t.link + "?isLogin=true"), !0
        })), wx.setStorageSync(o.BOOK_SHOPING_AD, {
          time: Date.now(),
          data: a
        })), e(a)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getSpecialProduct = function() {
  var t = n.profile.cmsHost + a.default.getSpecialProduct + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.SPECIAL_PRODUCT_LIST);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.SPECIAL_PRODUCT_LIST, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getSpecilTipList = function() {
  var t = n.profile.cmsHost + a.default.SpecilTipList + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.SPECIAL_TIP_KEY);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.SPECIAL_TIP_KEY, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getStaticPicsConfigs = function() {
  var t = n.profile.cmsHost + a.default.getStaticPics + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.STATIC_IMG_LISKS);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (a = t.data.filter((function(t) {
          return !t.platform || "11111111" == t.platform || "10010000" == t.platform || "10000" == t.platform
        })), wx.setStorageSync(o.STATIC_IMG_LISKS, {
          time: Date.now(),
          data: a
        })), e(a)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getSubcribeTemplateIds = function() {
  var t = n.profile.cmsHost + a.default.MiniprogramSubcribe + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.SUBSCRIBE_TEMPLATE_IDS);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.idList) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        console.log("getSubcribeTemplateIds succ:", t);
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (t.data.forEach((function(t) {
          a.push(t.val)
        })), wx.setStorageSync(o.SUBSCRIBE_TEMPLATE_IDS, {
          time: Date.now(),
          data: t.data,
          idList: a
        })), e(a)
      },
      fail: function(t) {
        console.error("err:", t), a(t)
      }
    })
  }))
}, exports.getTicketPurchaseNotice = function() {
  var t = n.profile.cmsHost + a.default.TicketPurchaseNotice + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.TICKET_PURCHASE_NOTICE);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.TICKET_PURCHASE_NOTICE, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getWalletPayTypeEnum = function() {
  var t = n.profile.cmsHost + a.default.WalletPayTypeEnum + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.WALLETPAYTYPE_ENUM);
    r && Date.now() - r.time < o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.WALLETPAYTYPE_ENUM, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}, exports.getXcxVersion = function() {
  var t = n.profile.cmsHost + a.default.getXcxVersion + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.XCX_VERSION);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.XCX_VERSION, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.error("err:", t), a(t)
      }
    })
  }))
};
var t, e = require("../../@babel/runtime/helpers/createForOfIteratorHelper"),
  a = (t = require("./URLS")) && t.__esModule ? t : {
    default: t
  },
  n = require("../../utils/config.js"),
  o = require("../../utils/constant.js");

function r() {
  var t = n.profile.cmsHost + a.default.AppletCMSConfig + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.APPLET_CMS_CONFIG);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        var a = [];
        t && t.data && t.data instanceof Array && t.data.length > 0 && (a = t.data.filter((function(t) {
          return !t.platform || "11111111" == t.platform || "10010000" == t.platform || "10000" == t.platform
        })), wx.setStorageSync(o.APPLET_CMS_CONFIG, {
          time: Date.now(),
          data: a
        })), e(a)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}

function i() {
  var t = n.profile.cmsHost + a.default.AppletShareConfig + "?timestamp=" + Date.now();
  return new Promise((function(e, a) {
    var r = wx.getStorageSync(o.APPLET_CMS_SHARE_CONFIG);
    r && Date.now() - r.time <= o.CACHE_DURATION ? e(r.data) : wx.request({
      url: t,
      header: {
        env: n.profile.clientEnv
      },
      success: function(t) {
        t && t.data && t.data instanceof Array && t.data.length > 0 && wx.setStorageSync(o.APPLET_CMS_SHARE_CONFIG, {
          time: Date.now(),
          data: t.data
        }), e(t.data)
      },
      fail: function(t) {
        console.log("err:", t), a(t)
      }
    })
  }))
}

function s(t) {
  if (!Array.isArray(t)) return [];
  var a, n = new Map,
    o = e(t);
  try {
    for (o.s(); !(a = o.n()).done;) {
      var r = a.value;
      n.set(r.type, r)
    }
  } catch (t) {
    o.e(t)
  } finally {
    o.f()
  }
  return Array.from(n.values())
}
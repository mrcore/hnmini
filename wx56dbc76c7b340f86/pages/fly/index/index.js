var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../base/requests/flyReqs.js"),
  r = require("../../../base/requests/microservicesDynamicReqs.js"),
  n = require("../../../base/requests/userReqs.js"),
  i = require("../../../utils/dateutil.js"),
  o = require("../../../utils/constant.js"),
  s = l(require("../../../utils/loginUtils.js")),
  c = l(require("../../../utils/cmsUtil")),
  u = l(require("../../../utils/riskBehavior"));

function l(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var d, p, g, f = getApp();
Page({
  behaviors: [u.default],
  data: {
    isLogin: !1,
    cid: "",
    showHelp: !1,
    startDate: "",
    pageIndex: 1,
    pageSize: 10,
    tripsList: [],
    loadIndex: 0,
    pageInfo: {},
    hasMoreData: !0,
    isRefreshing: !1,
    isLoadingMoreData: !1,
    isBackFromLogin: !1,
    isBackFromCheckRealName: !1,
    isCheckedRealName: !1,
    idNo: "",
    isErrorPage: !1,
    errorPageMessage: "查询失败",
    hasEBoard: !1,
    today: i.DateUtil.dateFormat(new Date, "yyyy-MM-dd"),
    tipsType: 0,
    opice: "rgba(255,255,255,0)",
    tabbarH: 0,
    tabTopRpx: 0,
    tabbarHRpx: 0
  },
  riskCloseCallback: function() {
    console.log("用户关闭了弹框，设置页面")
  },
  initData: function() {
    var e = 750 / f.globalData.systemInfo.windowWidth,
      t = f.globalData.tabbarH * e,
      a = f.globalData.tabTop * e;
    this.setData({
      height: f.globalData.clientHeight3,
      tabTop: f.globalData.tabTop,
      tabbarH: f.globalData.tabbarH,
      tabbarHRpx: t,
      tabTopRpx: a
    })
  },
  isLoginOrRealNameChecked: function() {
    var a = this;
    return t(e().mark((function t() {
      var r, n, i, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.default.checkLoginStatus();
          case 2:
            return r = e.sent, n = r.isLogin, i = s.default.getUserCid(), a.setData({
              cid: i,
              isLogin: n
            }), (c = wx.getStorageSync(o.CHECK_REALNAME_KEY)) && a.setData({
              isCheckedRealName: c.isCheckedRealName || !1,
              idNo: c.idNo || ""
            }), e.abrupt("return", (a.data.isLogin || a.data.isCheckedRealName) && 0 == a.data.tripsList.length);
          case 9:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  onLoad: function() {
    var a = this;
    return t(e().mark((function t() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            a.getMenuList(), a.initData();
          case 2:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  onShow: function() {
    var a = this;
    return t(e().mark((function t() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return "function" == typeof a.getTabBar && a.getTabBar((function(e) {
              e.setData({
                selected: 1
              })
            })), e.next = 3, a.isLoginOrRealNameChecked();
          case 3:
            if (!e.sent) {
              e.next = 9;
              break
            }
            return a.setData({
              tripsList: [],
              pageIndex: 1,
              loadIndex: 0
            }), e.next = 8, a.queryTrips(a.data.pageIndex);
          case 8:
            wx.stopPullDownRefresh();
          case 9:
            a.setData({
              isBackFromLogin: !1,
              isBackFromCheckRealName: !1,
              tipsType: 0
            });
          case 10:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  navigateCustomer: function() {
    wx.navigateTo({
      url: "/pages/user/service/index"
    })
  },
  onReady: function() {
    this.setData({
      op: 1,
      mr: 0
    })
  },
  getMenuList: (g = t(e().mark((function t() {
    var a, r;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, c.default.getMenuList("trip");
        case 2:
          a = e.sent, r = a.filter((function(e) {
            return "trip-card" == e.subtype
          })), this.setData({
            serviceCard: r.slice(0, 3),
            serviceList: r
          });
        case 5:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function() {
    return g.apply(this, arguments)
  }),
  showMoreServicePopup: function() {
    this.setData({
      showMoreServicePopup: !0
    })
  },
  closeMoreServicePopup: function() {
    this.setData({
      showMoreServicePopup: !1
    })
  },
  menuClick: (p = t(e().mark((function t(a) {
    var r, n, i, o, s;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          r = a.currentTarget.dataset.data, n = {
            link: r.link,
            value: r.val,
            clickAction: r.clickAction,
            isLogin: r.isLogin,
            detail: r.detail,
            name: r.name,
            title: r.title,
            isPrompt: r.isPrompt,
            isRealName: r.isRealName || ""
          };
          try {
            f.globalData.pointReport.track("HU_APP_common_service_clicks", {
              HU_APP_name: r.name,
              HU_APP_id: r.val,
              HU_APP_type: r.type,
              HU_APP_sub_type: r.subtype
            })
          } catch (e) {
            console.log(e, "point track error")
          }
          if (i = this.selectComponent("#dialog"), !(["S_LXXX", "H_LXXX"].indexOf(n.value) > -1)) {
            e.next = 12;
            break
          }
          return e.next = 7, getNetWorkTips();
        case 7:
          o = e.sent, s = null == o ? void 0 : o.find((function(e) {
            return "travelInfo" == e.val
          })), i.show({
            text: s.richText + "<br>" + s.link,
            isShowClose: !1,
            isShowHead: !0,
            title: "温馨提示",
            btns: {
              noBtn: {
                text: "小程序阅读",
                icon: !1,
                cbk: function() {
                  c.default.menuClick(n)
                }
              },
              okBtn: {
                text: "复制",
                cbk: function() {
                  wx.setClipboardData({
                    data: s.link,
                    success: function() {
                      wx.showToast({
                        title: "内容已复制"
                      })
                    },
                    fail: function(e) {
                      console.log(e)
                    }
                  })
                }
              }
            }
          }), e.next = 13;
          break;
        case 12:
          c.default.menuClick(n, i);
        case 13:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e) {
    return p.apply(this, arguments)
  }),
  onPullDownRefresh: function() {
    var a = this;
    return t(e().mark((function t() {
      var r, n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!a.data.isRefreshing && !a.data.isLoadingMoreData && 0 == a.data.tipsType) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            return e.next = 4, s.default.checkLoginStatus();
          case 4:
            if (r = e.sent, n = r.isLogin, a.setData({
                isLogin: n
              }), !n && !a.data.isCheckedRealName) {
              e.next = 12;
              break
            }
            return a.setData({
              tripsList: [],
              loadIndex: 0
            }), e.next = 11, a.queryTrips(1);
          case 11:
            wx.stopPullDownRefresh();
          case 12:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  onReachBottom: function() {
    if (!this.data.isRefreshing && !this.data.isLoadingMoreData && this.data.hasMoreData) {
      var e = this.data.pageIndex + 1;
      this.queryTrips(e)
    }
  },
  onShareAppMessage: function() {
    return {
      promise: c.default.pageShareSetting()
    }
  },
  onShareTimeline: function() {
    return c.default.getPageShareTimelineSetting()
  },
  viewTap: function() {
    this.setData({
      text: "Set some data for updating view."
    }, (function() {}))
  },
  showHelp: function() {
    var e = "";
    e = this.data.isLogin ? "1、当前页面仅展示金鹏会员档案中绑定证件或微信实名认证通过的本人大陆身份证号对应的待出行行程。\r\n2、您购买的以下行程出票成功5分钟后将在行程页面展示：\r\n1）海南航空、大新华航空客票行程\r\n2）通过海南航空官网、移动端、线下渠道购买的客票行程\r\n3）由海南航空、大新华航空实际承运的客票行程\r\n3、如预订的行程未显示，可前往“我的-订单管理”中查看订单是否已成功下单。\r\n4、您在非官网、移动端渠道购买的非海南航空、非大新华航空承运的不定期客票行程，可通过原购票渠道咨询了解。\r\n" : "暂只支持使用本人中国居民身份证实名获取", this.setData({
      showHelp: !0
    }), wx.showModal({
      title: "",
      content: e,
      showCancel: !1,
      confirmText: "知道了",
      confirmColor: "#f12f3e"
    })
  },
  showTripsTips: function() {
    this.setData({
      tipsType: 1
    })
  },
  showNonscheduledTips: function() {
    this.setData({
      tipsType: 2
    })
  },
  handleCloseBtn: function() {
    this.setData({
      tipsType: 0
    })
  },
  hideHelp: function() {
    this.setData({
      showHelp: !1
    })
  },
  formatDateToChinese: function(e) {
    var t = e.match(/(\d{4})-(\d{2})-(\d{2})/);
    return t ? "".concat(t[1], "年").concat(t[2].padStart(2, "0"), "月").concat(t[3].padStart(2, "0"), "日") : e
  },
  queryTrips: function(r) {
    var n = this;
    return t(e().mark((function t() {
      var o, s, c, u, l, d, p, g, f, h, k, b, x, v;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return wx.showLoading({
              title: "行程加载中..."
            }), n.setData({
              isRefreshing: !0,
              isLoadingMoreData: !0,
              isErrorPage: !1
            }), o = {
              source: "JOURNEY",
              pageIndex: r,
              pageSize: n.data.pageSize
            }, e.next = 5, (0, a.getJourney)(o).catch((function(e) {
              console.log("err:", e)
            }));
          case 5:
            if (!((s = e.sent) && s.success && s.data && s.data.passengers && s.data.passengers.item)) {
              e.next = 52;
              break
            }
            c = s.data.passengers.item || [], u = [], l = 0;
          case 10:
            if (!(l < c.length)) {
              e.next = 47;
              break
            }
            if (d = c[l], (p = d.goTrip.flightInfos[0]).marketCarrierAirlineCn = p.marketCarrierAirline.toLowerCase(), p.orgDateCn = p.orgDate && n.formatDateToChinese(p.orgDate), p.orgDateTf = p.orgDate && p.orgDate.replace(/-/g, "/"), p.imgUrl = "https://m.hnair.com/res/img/city/" + p.dstAirport + "@xh.jpg", p.idNo = d.idNo, "飞行中" == p.statusText ? p.flightStatusStyle = "flight-status-green" : "延误" == p.statusText ? p.flightStatusStyle = "flight-status-red" : p.flightStatusStyle = "flight-status-blue", g = new Date, f = p.orgDate + " " + p.orgTime + ":00", h = new Date(f), !((k = h - g) <= 2592e5 && "nonscheduled" != p.scheduleType)) {
              e.next = 43;
              break
            }
            return e.next = 26, n._getSeatInfo(p, k);
          case 26:
            if (e.t0 = e.sent, e.t0) {
              e.next = 29;
              break
            }
            e.t0 = null;
          case 29:
            return p.seatNo = e.t0, e.next = 32, n.getCheckInTable(p);
          case 32:
            if (b = e.sent, wx.showLoading({
                title: "行程加载中..."
              }), p.checkInTable = (null != b && b.businessCheckInTable ? "公务舱：" + b.businessCheckInTable + "；" : "") + (null != b && b.checkInTable ? "经济舱：" + b.checkInTable : ""), p.boardGate = (null == b ? void 0 : b.boardGate) || null, p.flightState = (null == b ? void 0 : b.flightState) || null, x = [], !p.flightNo || !p.orgDate) {
              e.next = 43;
              break
            }
            return e.next = 41, n.getFlightStatus(p);
          case 41:
            (x = e.sent).length && "ATA" != x[0].depStatus && (v = {
              data: {
                depDate: p.orgDate,
                orgCode: p.orgAirport,
                dstCode: p.dstAirport,
                flightNo: p.flightNo,
                ticketNo: p.ticketNo
              }
            }, (0, a.getSeatAndCheckinStatus)(v).then((function(e) {
              console.log("座位图和值机状态", e), null != e && e.data.eboardPass && n.setData({
                hasEBoard: !0
              })
            })).catch((function(e) {
              console.log(e), n.setData({
                hasEBoard: !1
              })
            })));
          case 43:
            u.push(p);
          case 44:
            l++, e.next = 10;
            break;
          case 47:
            s.page && n.setData({
              pageIndex: s.page.currentPage,
              hasMoreData: r < s.page.pageCount
            }), n.setData({
              loadIndex: n.data.tripsList.length,
              tripsList: n.data.tripsList.concat(u),
              op: 0,
              mr: -50,
              pageInfo: s.page || {}
            }, (function() {
              console.log(n.data.tripsList, "tripsList")
            })), n.onReady(), e.next = 53;
            break;
          case 52:
            s && !s.success ? n.setData({
              isErrorPage: !0,
              errorPageMessage: s.errorMessage || "未知错误"
            }) : n.setData({
              isErrorPage: !0,
              errorPageMessage: "连接超时"
            });
          case 53:
            n.setData({
              isLoadingMoreData: !1,
              isRefreshing: !1,
              today: i.DateUtil.dateFormat(new Date, "yyyy-MM-dd")
            }), wx.hideLoading({
              success: function() {}
            });
          case 55:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  _getSeatInfo: (d = t(e().mark((function t(r, n) {
    var i, o, s, c, u, l, d, p, g, f, h, k, b, x, v, m, D, C, N, w, T, I, S, y, L, R, P, A, M, E, H, _, q, U;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if ("nonscheduled" != (null == r ? void 0 : r.scheduleType)) {
            e.next = 2;
            break
          }
          return e.abrupt("return", "");
        case 2:
          return o = {
            data: {
              idNo: r.idNo
            }
          }, e.next = 5, (0, a.getCheckToken)(o);
        case 5:
          if (s = e.sent, c = {}, null == s || null === (i = s.data) || void 0 === i || !i.checkToken) {
            e.next = 13;
            break
          }
          return u = s.data.checkToken, l = {
            data: {
              passengerName: r.psrName,
              ticketNo: r.ticketNo,
              checkToken: u
            }
          }, e.next = 12, (0, a.getSeatInfo)(l);
        case 12:
          c = e.sent;
        case 13:
          if (c.success) {
            e.next = 15;
            break
          }
          return e.abrupt("return");
        case 15:
          if (!((d = c.data.ticketInfos).length > 0)) {
            e.next = 81;
            break
          }
          if (f = d[0], h = 0, f.tourinfo && f.tourinfo.length > 1 && (h = f.tourinfo.findIndex((function(e) {
              return e.orgCode == r.orgAirport && e.dstCode == r.dstAirport && e.depTime == r.orgDate + " " + r.orgTime + ":00"
            }))), null == f || null === (p = f.notAllowedCheckInResponse) || void 0 === p || null === (g = p.specialTicketCases) || void 0 === g || !g.length) {
            e.next = 24;
            break
          }
          return e.abrupt("return", null === (k = f.tourinfo[h]) || void 0 === k ? void 0 : k.seatNo);
        case 24:
          if (!(n > 2592e5)) {
            e.next = 28;
            break
          }
          return e.abrupt("return", null === (b = f.tourinfo[h]) || void 0 === b ? void 0 : b.seatNo);
        case 28:
          if (!(x = f.idCode)) {
            e.next = 78;
            break
          }
          if (!(["HU", "CN"].indexOf(f.tourinfo[h].airlineCode) > -1)) {
            e.next = 55;
            break
          }
          return e.prev = 31, D = {
            data: {
              ticketNo: r.ticketNo,
              idCode: x
            }
          }, e.next = 35, (0, a.getSeatInfoInThree)(D);
        case 35:
          if (C = e.sent, console.log("三天内航班seatInfoRes", C), !((null == C || null === (v = C.data) || void 0 === v || null === (m = v.ticketsInfo) || void 0 === m ? void 0 : m.length) > 0)) {
            e.next = 47;
            break
          }
          if (r.checkInStatus = C.data.ticketsInfo[0].tours[h].checkInStatus, !(["UNOPENED", "UNSUPPORT", "NOOPENED"].indexOf(C.data.ticketsInfo[0].tours[h].checkInStatus) > -1)) {
            e.next = 43;
            break
          }
          return e.abrupt("return", (null === (N = f.tourinfo[h]) || void 0 === N ? void 0 : N.seatNo) || "");
        case 43:
          return I = (null === (w = C.data.ticketsInfo[0].tours[h]) || void 0 === w ? void 0 : w.seatNo) || (null === (T = f.tourinfo[h]) || void 0 === T ? void 0 : T.seatNo), e.abrupt("return", I);
        case 45:
          e.next = 48;
          break;
        case 47:
          return e.abrupt("return", (null === (S = f.tourinfo[h]) || void 0 === S ? void 0 : S.seatNo) || "");
        case 48:
          e.next = 53;
          break;
        case 50:
          return e.prev = 50, e.t0 = e.catch(31), e.abrupt("return", (null === (y = f.tourinfo[h]) || void 0 === y ? void 0 : y.seatNo) || "");
        case 53:
          e.next = 78;
          break;
        case 55:
          return e.prev = 55, P = {
            data: {
              ticketNo: r.ticketNo,
              idCode: x,
              airlineCode: f.tourinfo[0].airlineCode
            }
          }, e.next = 59, (0, a.getSeatInfoInThreeFromMember)(P);
        case 59:
          if (A = e.sent, console.log("三天内成员航seatInfoRes", A), !((null == A || null === (L = A.data) || void 0 === L || null === (R = L.ticketsInfo) || void 0 === R ? void 0 : R.length) > 0)) {
            e.next = 71;
            break
          }
          if (r.checkInStatus = A.data.ticketsInfo[0].tours[h].checkInStatus, !(["CHECKEDIN", "OPENED"].indexOf(A.data.ticketsInfo[0].tours[h].checkInStatus) > -1)) {
            e.next = 68;
            break
          }
          return H = (null === (M = A.data.ticketsInfo[0].tours[h]) || void 0 === M ? void 0 : M.seatNo) || (null === (E = f.tourinfo[h]) || void 0 === E ? void 0 : E.seatNo), e.abrupt("return", H || "");
        case 68:
          return e.abrupt("return", (null === (_ = f.tourinfo[h]) || void 0 === _ ? void 0 : _.seatNo) || "");
        case 69:
          e.next = 72;
          break;
        case 71:
          return e.abrupt("return", (null === (q = f.tourinfo[h]) || void 0 === q ? void 0 : q.seatNo) || "");
        case 72:
          e.next = 78;
          break;
        case 74:
          return e.prev = 74, e.t1 = e.catch(55), console.log(e.t1), e.abrupt("return", (null === (U = f.tourinfo[h]) || void 0 === U ? void 0 : U.seatNo) || "");
        case 78:
          return e.abrupt("return", null);
        case 79:
          e.next = 82;
          break;
        case 81:
          return e.abrupt("return", null);
        case 82:
        case "end":
          return e.stop()
      }
    }), t, null, [
      [31, 50],
      [55, 74]
    ])
  }))), function(e, t) {
    return d.apply(this, arguments)
  }),
  getCheckInTable: function(a) {
    return t(e().mark((function t() {
      var n, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              deptDate: (a.orgDate || "").replace(/-/g, ""),
              flightNo: a.flightNo,
              orgCode: a.orgAirport,
              dstCode: a.dstAirport
            }, e.next = 3, (0, r.getCheckInTable)(n, !0).catch((function(e) {
              console.log("err:", e)
            }));
          case 3:
            if (!(i = e.sent) || !i.flightTerminal) {
              e.next = 6;
              break
            }
            return e.abrupt("return", i.flightTerminal || null);
          case 6:
            return e.abrupt("return", null);
          case 7:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  getFlightStatus: function(r) {
    return t(e().mark((function t() {
      var n, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              orgCode: r.orgAirport,
              dstCode: r.dstAirport,
              deptDate: (r.orgDate || "").replace(/-/g, ""),
              flightNo: r.flightNo
            }, r.replaceFlightNo && (n.flightNo = r.replaceFlightNo), e.next = 4, (0, a.getFlightStatus)(n).catch((function(e) {
              console.log("err:", e)
            }));
          case 4:
            if (!((i = e.sent) && i.success && i.data && i.data.flightInfos)) {
              e.next = 7;
              break
            }
            return e.abrupt("return", i.data.flightInfos || []);
          case 7:
            return e.abrupt("return", []);
          case 8:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  toEBoardPage: function(e) {
    var t = e.currentTarget.dataset.tripData || {};
    wx.navigateTo({
      url: "/subpackages/flightDynamic/pages/eBoardPage?tripData=" + encodeURIComponent(JSON.stringify(t))
    })
  },
  imgError: function(e) {
    var t = e.currentTarget.dataset.index,
      a = this.data.tripsList;
    a[t].imgUrl = "https://m.hnair.com/cms/config/wxlite/coco/static_pics/202504/P020250429546746999452.jpg", this.setData({
      tripsList: a
    })
  },
  queryMember: function(a) {
    return t(e().mark((function t() {
      var r, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              cid: a
            }, e.next = 3, (0, n.queryMemberInfo)(r).catch((function(e) {
              console.log("err:", e)
            }));
          case 3:
            return i = e.sent, e.abrupt("return", i);
          case 5:
          case "end":
            return e.stop()
        }
      }), t)
    })))()
  },
  goTripDetail: function(e) {
    var t = e.currentTarget.dataset.index,
      r = this.data.tripsList[t];
    (r.isCodeShareFlight = r.operateCarrierCn != r.marketCarrierAirline, r.operateCarrierCn != r.marketCarrierAirline) ? this.selectComponent("#info-dialog").show({
      title: "提示",
      isShowHead: !0,
      text: '<div style="font-weight: 400">该航班为共享航班：</div><div>市场方：' + r.flightNoText + " " + r.marketCarrierCnName + "</div><div>承运方：" + r.operateCarrierFlightNo + " " + r.operateCarrierCnName + "</div><br><div>请至承运航空公司官网或机场值机柜台办理乘机手续，具体规定以实际承运航空公司官网为准。承运方为海航旗下成员航司时可点击‘继续’查看航班动态。</div>",
      btns: {
        noBtn: {
          text: "取消",
          icon: !1,
          cbk: function() {}
        },
        okBtn: {
          text: "继续",
          cbk: function() {
            var e = {
              orgCode: r.orgAirport,
              dstCode: r.dstAirport,
              deptDate: (r.orgDate || "").replace(/-/g, ""),
              flightNo: r.flightNo
            };
            r.replaceFlightNo && (e.flightNo = r.replaceFlightNo), (0, a.getFlightStatus)(e).then((function(e) {
              "JOURNEY-ERROR001" == e.errorCode ? wx.showToast({
                title: "抱歉，未获取到该航班的航班动态，请至航司官网查看",
                icon: "none",
                duration: 4e3
              }) : wx.navigateTo({
                url: "/pages/fly/sceduledDetail/index?tripData=" + encodeURIComponent(JSON.stringify(r))
              })
            })).catch((function(e) {
              wx.showToast({
                title: "抱歉，未获取到该航班的航班动态，请至航司官网查看",
                icon: "none",
                duration: 4e3
              })
            }))
          }
        }
      }
    }): wx.navigateTo({
      url: "/pages/fly/sceduledDetail/index?tripData=" + encodeURIComponent(JSON.stringify(r))
    })
  },
  customData: {
    hi: "MINA"
  },
  onPageScroll: function(e) {
    var t;
    t = e.scrollTop / 50 >= 1 ? "rgba(250,250,250,1) url('https://m.hnair.com/cms/config/wxlite/coco/static_pics/202502/P020250208565510939059.png') no-repeat center/cover" : "rgba(250,250,250,' + num + ')", this.setData({
      opice: t
    })
  }
});
var e = function() {
    return (e = Object.assign || function(e) {
      for (var o, t = 1, n = arguments.length; t < n; t++)
        for (var a in o = arguments[t]) Object.prototype.hasOwnProperty.call(o, a) && (e[a] = o[a]);
      return e
    }).apply(this, arguments)
  },
  o = function(e, o, t, n) {
    return new(t || (t = Promise))((function(a, r) {
      function s(e) {
        try {
          c(n.next(e))
        } catch (e) {
          r(e)
        }
      }

      function i(e) {
        try {
          c(n.throw(e))
        } catch (e) {
          r(e)
        }
      }

      function c(e) {
        var o;
        e.done ? a(e.value) : (o = e.value, o instanceof t ? o : new t((function(e) {
          e(o)
        }))).then(s, i)
      }
      c((n = n.apply(e, o || [])).next())
    }))
  },
  t = function(e, o) {
    var t, n, a, r, s = {
      label: 0,
      sent: function() {
        if (1 & a[0]) throw a[1];
        return a[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: i(0),
      throw: i(1),
      return: i(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function i(r) {
      return function(i) {
        return function(r) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; s;) try {
            if (t = 1, n && (a = 2 & r[0] ? n.return : r[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, r[1])).done) return a;
            switch (n = 0, a && (r = [2 & r[0], a.value]), r[0]) {
              case 0:
              case 1:
                a = r;
                break;
              case 4:
                return s.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                s.label++, n = r[1], r = [0];
                continue;
              case 7:
                r = s.ops.pop(), s.trys.pop();
                continue;
              default:
                if (!(a = s.trys, (a = a.length > 0 && a[a.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  s = 0;
                  continue
                }
                if (3 === r[0] && (!a || r[1] > a[0] && r[1] < a[3])) {
                  s.label = r[1];
                  break
                }
                if (6 === r[0] && s.label < a[1]) {
                  s.label = a[1], a = r;
                  break
                }
                if (a && s.label < a[2]) {
                  s.label = a[2], s.ops.push(r);
                  break
                }
                a[2] && s.ops.pop(), s.trys.pop();
                continue
            }
            r = o.call(e, s)
          } catch (e) {
            r = [6, e], n = 0
          } finally {
            t = a = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, i])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("../../libs/cgi"),
  a = require("../../behaviors/commonBehavior"),
  r = require("../../libs/actionReport/commonReport"),
  s = require("../../libs/util"),
  i = require("../../libs/reporter"),
  c = require("../../libs/request/productMinorRequest/cgi"),
  l = r.default.getLogidReporter(22833);
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    showRecommendButton: !1,
    showManageButton: !1,
    showRecommendDialog: !1,
    showRecommendOutDialog: !1,
    showRecommendProductDialog: !1,
    showOpenStoreDialog: !1,
    status: 2,
    productsInfo: [],
    planDescribe: {
      title: "",
      label: ["", "", ""]
    },
    planAdvantage: {},
    planOtherAdvantage: {
      bestMarketer: !1,
      bussiSpeakSwitch: !1,
      qualificationImgSwitch: !1,
      bussiSpeak: "",
      qualificationImg: ""
    },
    planAudit: {
      type: 2,
      detail: {
        type: 2,
        products: []
      }
    },
    planChannel: {
      homePage: !1,
      myPage: !1,
      orderPage: !1
    },
    planExtInfo: {
      channelName: "",
      recruitRole: "推荐官"
    },
    recommender: [],
    contactInfo: {
      telephone: "",
      wxname: ""
    },
    colorInfo: {
      red: 237,
      green: 237,
      blue: 237
    },
    isRBGNearToWhite: !1,
    color1: "#1F2429",
    color2: "#4E5863",
    color3: "#EFD5B5",
    hsl1: {
      h: 30,
      s: "15%",
      l: "8.4%"
    },
    hsl2: {
      h: 30,
      s: "25%",
      l: "18.4%"
    },
    hsl3: {
      h: 30,
      s: "80%",
      l: "10%"
    },
    dialogOpen: !1,
    navbar: {
      title: ""
    },
    showHomeIcon: !1,
    imgLengthClass: "img-length-1",
    planId: "",
    isNearToWhite: !1,
    hiddenRecommender: !1,
    expireRecommend: Date.now() > 1646496e6
  },
  onShareAppMessage: function() {
    return {
      title: "来当推荐官，分享可赚钱！"
    }
  },
  onLoad: function(e) {
    return o(this, void 0, void 0, (function() {
      return t(this, (function(o) {
        wx.showLoading({
          title: "加载中..."
        }), console.log("===================================="), console.log("recommend query", e), console.log("====================================");
        try {
          this.setData({
            planId: e.planId || "8"
          }), this.getColorInfo(), this.getShopCenter(), this.loadRecommendData(e.planId || "8")
        } catch (e) {
          console.log("===================================="), console.log("error", e), console.log("===================================="), wx.hideLoading()
        }
        return [2]
      }))
    }))
  },
  onShow: function() {
    var e = wx.getAccountInfoSync(),
      o = wx.getLaunchOptionsSync();
    console.log("===================================="), console.log("onShow accountInfo23", JSON.stringify(e, void 0, 2)), console.log("onShow launchOptions", JSON.stringify(o, void 0, 2)), console.log("===================================="), this.checkRecommendStatus(), this.data.planId && (console.log("===================================="), console.log("onShow this.data.planId", this.data.planId), console.log("===================================="), l({
      planId: this.data.planId + "",
      pagePath: "/pages/recommend/recommend",
      action: "0"
    }))
  },
  handleBuyClick: function() {
    return o(this, void 0, void 0, (function() {
      return t(this, (function(e) {
        switch (e.label) {
          case 0:
            return [4, this.batchGetSPUInfo()];
          case 1:
            return e.sent(), this.setData({
              showRecommendProductDialog: !0
            }), l({
              planId: this.data.planId + "",
              pagePath: "/pages/recommend/recommend",
              action: "1",
              eventName: "buyClick"
            }), [2]
        }
      }))
    }))
  },
  handleProductBuyClick: function() {
    l({
      planId: this.data.planId + "",
      pagePath: "/pages/recommend/recommend",
      action: "1",
      eventName: "buyProductClick"
    })
  },
  handleRecommendClick: function() {
    return o(this, void 0, void 0, (function() {
      var e, o, a, r;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), this.data.expireRecommend ? [2] : (e = this.data.planId, [4, n.default.addShopRecommender({
              planId: Number(e)
            })]);
          case 1:
            return o = t.sent(), 0 !== (r = o.baseResp.errcode) ? this.handleAddShopRecommenderError(r) : (this.setData({
              showManageButton: !0,
              showRecommendButton: !1,
              showRecommendDialog: !0,
              showRecommendOutDialog: !1,
              showRecommendProductDialog: !1,
              showOpenStoreDialog: !1
            }), this._showToast("添加推荐官成功")), l({
              planId: this.data.planId + "",
              pagePath: "/pages/recommend/recommend",
              action: "1",
              eventName: "addRecommend"
            }), [3, 3];
          case 2:
            return a = t.sent(), r = (null == a ? void 0 : a.errcode) || (null == a ? void 0 : a.err_code) || (null == a ? void 0 : a.errCode), console.log("AddShopRecommender123 try catch", a, "errcode", r), this.handleAddShopRecommenderError(r), l({
              planId: this.data.planId + "",
              pagePath: "/pages/recommend/recommend",
              action: "1",
              eventName: "addRecommend"
            }), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  handleAddShopRecommenderError: function(e) {
    27071e3 === Number(e) ? (this._showToast("成为推荐官失败, 超出推荐官上限", 4e3), this.setData({
      showRecommendDialog: !1,
      showRecommendOutDialog: !0,
      showRecommendProductDialog: !1
    })) : 27071001 === Number(e) ? (this._showToast("成为推荐官失败, 请先购买指定商品", 4e3), this.setData({
      showRecommendDialog: !1,
      showRecommendOutDialog: !1,
      showRecommendProductDialog: !0,
      showOpenStoreDialog: !1
    }), this.batchGetSPUInfo()) : 27071002 === Number(e) ? this.setData({
      showRecommendDialog: !1,
      showRecommendOutDialog: !1,
      showRecommendProductDialog: !1,
      showOpenStoreDialog: !0
    }) : this._showToast("添加推荐官失败，请稍后尝试")
  },
  handleManageClick: function() {
    var e, o = wx.getAccountInfoSync();
    wx.navigateToMiniProgramDirectly({
      appId: "wx4aedf8c9edf9fd72",
      path: "/common/pages/login/login?redirect_url=/cps/pages/recommandShopList/recommandShopList&onlyShowPersonalApp=true",
      envVersion: "develop" === (null === (e = null == o ? void 0 : o.miniProgram) || void 0 === e ? void 0 : e.envVersion) ? "develop" : "release",
      complete: function() {
        l({
          planId: this.data.planId + "",
          pagePath: "/pages/recommend/recommend",
          action: "1",
          eventName: "recommendManage"
        })
      }
    }), l({
      planId: this.data.planId + "",
      pagePath: "/pages/recommend/recommend",
      action: "1",
      eventName: "recommendProductManage"
    })
  },
  handleRecommendOtherClick: function() {
    var e, o = wx.getAccountInfoSync();
    wx.navigateToMiniProgramDirectly({
      appId: "wx4aedf8c9edf9fd72",
      path: "/common/pages/login/login?redirect_url=/cps/pages/recommandShopList/recommandShopList&onlyShowPersonalApp=true",
      envVersion: "develop" === (null === (e = null == o ? void 0 : o.miniProgram) || void 0 === e ? void 0 : e.envVersion) ? "develop" : "release",
      complete: function() {
        l({
          planId: this.data.planId + "",
          pagePath: "/pages/recommend/recommend",
          action: "1",
          eventName: "recommendProductManage"
        })
      }
    })
  },
  batchGetSPUInfo: function() {
    return o(this, void 0, void 0, (function() {
      var e, o, a, r, s, i, c, l;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), wx.hideLoading(), e = this.data.planAudit, o = e.type, a = void 0 === o ? 2 : o, r = e.detail.products, 2 !== a || 0 !== this.data.productsInfo.length ? [2] : [4, n.default.batchGetSPUInfo({
              productKeys: r
            })];
          case 1:
            return s = t.sent(), i = s.errcode, c = s.products, 0 !== i ? (l = "加载商品信息失败:" + i, this._showToast(l)) : this.setData({
              productsInfo: c
            }), [3, 3];
          case 2:
            return t.sent(), wx.hideLoading(), this._showToast("加载商品信息失败"), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onTapNaviBack: function() {
    var e = wx.getLaunchOptionsSync();
    1011 === (null == e ? void 0 : e.scene) && wx.navigateTo({
      url: "/pages/index/index"
    })
  },
  onTapProduct: function() {},
  handleClose: function() {
    this.setData({
      showRecommendDialog: !1,
      showRecommendOutDialog: !1,
      showRecommendProductDialog: !1
    })
  },
  getColorInfo: function() {
    return o(this, void 0, void 0, (function() {
      var o, a, r, i, c, l, d = this;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, n.default.getColorInfo({})];
          case 1:
            return o = t.sent(), a = o.baseResp.errcode, r = o.colorInfo, "{}" === JSON.stringify(r) && (r = this.data.colorInfo), 0 !== a ? (i = "加载背景色失败，errcode:" + a, this._showToast(i)) : (console.log("===================================="), console.log("getColorInfo123", JSON.stringify(r, void 0, 2)), console.log("===================================="), c = s.rgbToHsl(r.red, r.green, r.blue), l = Boolean(s.isRBGNearToWhite(r.red, r.green, r.blue)), this.setData({
              isNearToWhite: l,
              hsl1: e(e({}, c), {
                l: "15%"
              }),
              hsl2: e(e({}, c), {
                l: "25%"
              }),
              hsl3: e(e({}, c), {
                s: "10%",
                l: (parseInt(c.l, 0) + 30).toFixed(2) + "%"
              }),
              colorInfo: r
            }, (function() {
              var e = d.data,
                o = e.hsl1,
                t = e.hsl2,
                n = e.hsl3;
              console.log("===================================="), console.log("hsl1, hsl2, hsl3", o, t, n), console.log("===================================="), d.setData({
                color1: l ? "#1F2429" : "hsl(" + o.h + ", " + o.s + ", " + o.l + ")",
                color2: l ? "#4E5863" : "hsl(" + t.h + ", " + t.s + ", " + t.l + ")",
                color3: l ? "#EFD5B5" : "hsl(" + n.h + ", " + n.s + ", " + n.l + ")"
              })
            })), console.log("getColorInfo123", this.data.isNearToWhite)), wx.hideLoading(), [3, 3];
          case 2:
            return t.sent(), wx.hideLoading(), this._showToast("加载背景色失败"), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  loadRecommendData: function(e) {
    return o(this, void 0, void 0, (function() {
      var o, a, r, s, i, c, l, d, h, u, m, p, g, f, w, v = this;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            wx.showLoading({
              title: "加载中"
            }), t.label = 1;
          case 1:
            return t.trys.push([1, 3, , 4]), [4, n.default.getMarketPlanDetail({
              planId: e
            })];
          case 2:
            return o = t.sent(), a = o.baseResp.errcode, r = o.marketPlan, s = void 0 === r ? {} : r, i = o.item, c = void 0 === i ? [] : i, l = o.contactInfo, wx.hideLoading(), 0 !== a ? (d = "加载招募令信息失败，errcode:" + a, this._showToast(d)) : (h = s.planDescribe, u = s.planAdvantage, m = s.planOtherAdvantage, p = s.planAudit, g = s.planChannel, f = s.planExtInfo, w = (null == u ? void 0 : u.products.length) || 0, this.setData({
              contactInfo: l,
              recommender: c,
              planDescribe: h,
              planAdvantage: u,
              planOtherAdvantage: m,
              planAudit: p,
              planChannel: g,
              planExtInfo: f,
              imgLengthClass: w > 1 ? "img-length-" + w : "img-length-1"
            }, (function() {
              var e = !v.data.recommender.some((function(e) {
                return 0 !== e.payRecomMoney
              }));
              v.setData({
                hiddenRecommender: e
              })
            }))), [3, 4];
          case 3:
            return t.sent(), wx.hideLoading(), this._showToast("加载招募令信息失败"), [3, 4];
          case 4:
            return [2]
        }
      }))
    }))
  },
  checkRecommendStatus: function() {
    return o(this, void 0, void 0, (function() {
      var e, o, a, r, s;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return [4, n.default.getShopRecommender({
              offset: 0,
              pageSize: 10,
              useCache: !0
            })];
          case 1:
            return e = t.sent(), a = (o = e || {}).baseResp.errcode, r = o.shopRecommenders, s = void 0 === r ? [] : r, 0 === a ? 0 === s.length || s.length && 1 === s[0].status ? this.setData({
              showRecommendButton: !0,
              showManageButton: !1
            }) : this.setData({
              showRecommendButton: !1,
              showManageButton: !0,
              showOpenStoreDialog: !1
            }) : this.setData({
              showRecommendButton: !0,
              showManageButton: !1
            }), [2]
        }
      }))
    }))
  },
  loadProductDetail: function() {},
  onAuthorizeSuccess: function() {},
  onCloseAuthorize: function() {
    this.setData({
      showOpenStoreDialog: !1
    })
  },
  handleContachBtn: function() {
    var e = this,
      o = this.data.contactInfo,
      t = o.wxname,
      n = o.telephone;
    t && n ? wx.showActionSheet({
      itemList: ["复制微信号 " + t, "呼叫 " + n],
      itemColor: "#000000",
      success: function(o) {
        console.log("tapIndex123", o.tapIndex);
        var a = e,
          r = o.tapIndex;
        0 === r ? wx.setClipboardData({
          data: "复制微信号 " + t,
          success: function() {
            a._showToast("复制成功"), wx.getClipboardData({
              success: function(e) {
                console.log("复制成功", e.data)
              }
            })
          },
          fail: function(e) {
            console.log("复制失败，请稍后重试 err", e), a._showToast("复制失败，请稍后重试")
          }
        }) : 1 === r && n && wx.makePhoneCall({
          phoneNumber: n
        })
      },
      fail: function() {},
      complete: function() {}
    }) : this._showToast("暂无商家联系方式")
  },
  getShopCenter: function() {
    return o(this, void 0, void 0, (function() {
      var e, o;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return t.trys.push([0, 2, , 3]), [4, c.GetShopCenter()];
          case 1:
            return 0 !== (e = t.sent()).errcode ? (wx.showToast({
              title: e.errmsg || "获取店铺信息失败，errcode:" + e.errcode,
              icon: "none",
              duration: 2e3
            }), i.reporter.addReport({
              event_name: "getShopCenterError",
              key: "errcode",
              err_code: e.errcode,
              detail: {
                resp: e
              }
            }), i.reporter.send()) : this.setData({
              storeHeadImg: e.headImg
            }), [3, 3];
          case 2:
            return o = t.sent(), i.reporter.addReport({
              event_name: "getShopCenterError",
              key: "catchError",
              detail: {
                error: o
              }
            }), i.reporter.send(), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  _showToast: function(e, o) {
    wx.showToast({
      title: e,
      icon: "none",
      duration: o || 2e3
    })
  }
});
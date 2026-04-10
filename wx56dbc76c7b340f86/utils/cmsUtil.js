Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0, require("../@babel/runtime/helpers/Arrayincludes");
var e = require("../@babel/runtime/helpers/toConsumableArray"),
  n = require("../@babel/runtime/helpers/createForOfIteratorHelper"),
  t = require("../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../@babel/runtime/helpers/slicedToArray"),
  o = require("../base/requests/cmsReqs"),
  a = f(require("../utils/loginUtils")),
  u = (require("../base/requests/dynamicReqs"), f(require("../utils/constant"))),
  c = f(require("../miniprogram_npm/vant-weapp/dialog/dialog")),
  l = f(require("../utils/LocusReport")),
  s = (f(require("./flightutil")), f(require("./locationUtils")));

function f(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var p = {},
  g = require("./crypto-js");

function d(e, n) {
  ["localPage", "h5Page", "h5ShortLink"].indexOf(e) > -1 && wx.navigateTo({
    url: n
  })
}
p.getProductDialog = function(e) {
  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    t = arguments.length > 2 ? arguments[2] : void 0,
    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
    i = arguments.length > 4 ? arguments[4] : void 0,
    a = n.map((function(e) {
      return e.code
    })),
    u = e.purchaseUserTags || [],
    c = null == u ? void 0 : u.filter((function(e) {
      return !a.includes(e)
    }));
  return new Promise((function(n, a) {
    (0, o.getCmsDialog)().then((function(o) {
      var a = o.filter((function(n) {
        var i, o = (null === (i = n.carriers) || void 0 === i ? void 0 : i.split(",")) || [];
        if (o.length && !r.some((function(e) {
            return o.includes(e)
          }))) return !1;
        if (n.productCodes && n.productCodes != e.fareFamilyCode) return !1;
        if (2 != n.routeType && t != n.routeType) return !1;
        if (u.length > 0 && !c.length) return !1;
        if (!n.userTags) return !0;
        var a = g.MD5(n.userTags).toString().toUpperCase();
        return !(null != c && c.length && a && !c.includes(a))
      }));
      if (a.length) {
        var l = (null == a ? void 0 : a[0]) || null;
        a.length > 1 && (l = a.find((function(e) {
          var n = g.MD5(e.userTags).toString().toUpperCase();
          if (c.includes(n)) return !0
        })));
        var s = l,
          f = s.richText,
          p = s.leftBtnText,
          h = s.leftBtnAction,
          m = s.leftBtnLink,
          k = s.rightBtnText,
          b = s.rightBtnAction,
          v = s.rightBtnLink;
        i.show({
          text: f,
          isShowHead: !1,
          btns: {
            noBtn: {
              text: p,
              icon: !1,
              cbk: function() {
                d(h, m)
              }
            },
            okBtn: {
              text: k,
              icon: !1,
              cbk: function() {
                d(b, v)
              }
            }
          }
        }), n(!0)
      } else n(!1)
    })).catch((function(e) {
      a(e)
    }))
  }))
}, p.getMenuList = function(e, n) {
  var t = this;
  return new Promise((function(r, u) {
    (0, o.getMenuList)().then((function(o) {
      var u = o.filter((function(t) {
        if (e && t.type !== e) return !1;
        if (n && t.subtype !== n) return !1;
        if (t.platform && "11111111" != t.platform && "10010000" != t.platform && "10000" != t.platform) return !1;
        var r = t.configdesc;
        if (r) try {
          r = "{" + (r = r.replaceAll("'", '"')) + "}";
          var o = o = JSON.parse(r);
          t.configDescObj = o;
          try {
            if (o.showType && "2" == o.showType) {
              if (!a.default.isLogin()) return !1;
              if (o.userTags) {
                var u = a.default.getUserInfo(),
                  c = !1,
                  l = o.userTags.split(",").filter((function(e) {
                    return e
                  })).map((function(e) {
                    if (e) return g.MD5(e).toString().toLowerCase()
                  }));
                if (u.user.tags)
                  for (var s = 0; s < u.user.tags.length; ++s)
                    if (u.user.tags[s].code && l.indexOf(u.user.tags[s].code.toString().toLowerCase()) >= 0) {
                      c = !0;
                      break
                    } if (!c) return !1
              }
            }
          } catch (e) {
            console.error("get configDesc error", e)
          }
        } catch (e) {}
        if ("h5Page" === t.clickAction)
          if ("HAWKING_ORDER" == t.val) {
            var f = t.link.split("#"),
              p = i(f, 2),
              d = p[0],
              h = p[1],
              m = h ? h.split("?")[0].split("/").filter(Boolean) : [],
              k = h ? h.split("?")[1] : "";
            if (m.length > 0)
              if (k) {
                var b = "".concat(d, "?").concat(k);
                t.link = "/pages/common/pageH5/pageH5?link=".concat(encodeURIComponent(b), "&title=").concat(t.name, "&hash=/") + m.join("/")
              } else t.link = "/pages/common/pageH5/pageH5?link=".concat(encodeURIComponent(d), "&title=").concat(t.name, "&hash=/") + m.join("/");
            else t.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(t.link) + "&title=" + t.name
          } else ["BXSC", "T-ZCJS"].indexOf(t.val) > -1 && "seg-card" == t.subtype || (t.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(t.link) + "&title=" + t.name);
        else if ("h5ShortLink" === t.clickAction) {
          var v = t.link.split("#");
          t.link = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(v[0]) + "&title=" + t.name, v.length > 1 && (t.link = t.link + "&hash=" + v[1])
        } else "noPage" === t.clickAction && (t.link = "#");
        return !t.isLogin || -1 == t.isLogin.indexOf("1") || "h5Page" != t.clickAction && "h5ShortLink" != t.clickAction || (-1 != t.link.indexOf("?") ? t.link = t.link + "&isLogin=true" : t.link = t.link + "?isLogin=true"), !0
      }));
      u.sort(t.sortNumber), r(u)
    })).catch((function(e) {
      u(e)
    }))
  }))
}, p.getRecentlyMenuListByTag = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
  return new Promise((function(n, t) {
    if (!e.length) return n([]), !1;
    n(e.filter((function(e) {
      if (e.platform && "11111111" != e.platform && "10010000" != e.platform && "10000" != e.platform) return !1;
      var n = e.configdesc;
      if (n) try {
        n = "{" + (n = n.replaceAll("'", '"')) + "}";
        var t = t = JSON.parse(n);
        try {
          if (t.showType && "2" == t.showType) {
            if (!a.default.isLogin()) return !1;
            if (t.userTags) {
              var r = a.default.getUserInfo(),
                i = !1,
                o = t.userTags.split(",").filter((function(e) {
                  return e
                })).map((function(e) {
                  if (e) return g.MD5(e).toString().toLowerCase()
                }));
              if (r.user.tags)
                for (var u = 0; u < r.user.tags.length; ++u)
                  if (r.user.tags[u].code && o.indexOf(r.user.tags[u].code.toString().toLowerCase()) >= 0) {
                    i = !0;
                    break
                  } if (!i) return !1
            }
          }
        } catch (e) {
          console.error("get configDesc error", e)
        }
      } catch (e) {}
      return !0
    })))
  }))
}, p.getMenuDataByVal = function(e) {
  return new Promise((function(n, t) {
    (0, o.getMenuList)().then((function(t) {
      var r = t.find((function(n) {
        if (e && e !== n.val) return !1;
        if (n.platform && "11111111" != n.platform && "10010000" != n.platform && "10000" != n.platform) return !1;
        if ("h5Page" === n.clickAction)
          if ("HAWKING_ORDER" == n.val) {
            var t = n.link.split("#"),
              r = i(t, 2),
              o = r[0],
              a = r[1],
              u = a ? a.split("?")[0].split("/").filter(Boolean) : [];
            u.length > 0 ? n.link = "/pages/common/pageH5/pageH5?link=".concat(encodeURIComponent(o), "&title=").concat(n.name, "&hash=/") + u.join("/") : n.link = "/pages/common/pageH5/pageH5?link=".concat(encodeURIComponent(o), "&title=").concat(n.name)
          } else n.link = "/pages/common/pageH5/pageH5?link=" + encodeURIComponent(n.link) + "&title=" + n.name;
        else if ("h5ShortLink" === n.clickAction) {
          var c = n.link.split("#");
          n.link = "/pages/common/pageH5/pageH5?shortLink=" + encodeURIComponent(c[0]) + "&title=" + n.name, c.length > 1 && (n.link = n.link + "&hash=" + c[1])
        } else "noPage" === n.clickAction && (n.link = "#");
        return !n.isLogin || -1 == n.isLogin.indexOf("1") || "h5Page" != n.clickAction && "h5ShortLink" != n.clickAction || (-1 != n.link.indexOf("?") ? n.link = n.link + "&isLogin=true" : n.link = n.link + "?isLogin=true"), !0
      }));
      n(r)
    })).catch((function(e) {
      t(e)
    }))
  }))
}, p.sortNumber = function(e, n) {
  return e.orderNo - n.orderNo
}, p.menuClick = function() {
  var e = r(t().mark((function e(n, r) {
    var i, o, u, s, f;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (i = getCurrentPages(), o = i && i.length ? i[i.length - 1] : {}, n) {
            e.next = 3;
            break
          }
          return e.abrupt("return");
        case 3:
          if ("#" != n.link) {
            e.next = 5;
            break
          }
          return e.abrupt("return");
        case 5:
          try {
            l.default.addData(["click_service_icon", o.route, n.name], "click_service_icon")
          } catch (e) {
            console.log("click_service_icon error: ", e)
          }
          if ("halfScreen" != n.clickAction) {
            e.next = 15;
            break
          }
          if ("1" != n.isPrompt) {
            e.next = 11;
            break
          }
          c.default.confirm({
            message: n.title,
            theme: "round-button",
            confirmButtonColor: "#E33B35",
            confirmButtonText: "确认"
          }).then((function() {
            var e = n.detail.split("&");
            return wx.openEmbeddedMiniProgram({
              appId: e[0],
              path: n.link,
              envVersion: e[1] || "release",
              success: function(e) {
                try {
                  l.default.addData(["openHalfScreen", o.route, n.value], "openHalfScreen")
                } catch (e) {
                  console.log("openHalfScreen error: ", e)
                }
              },
              fail: function(e) {
                console.log(n.name, "小程序打开失败:", e)
              }
            })
          })).catch((function() {
            console.info("err fail：openEmbeddedMiniProgram cancel")
          })), e.next = 13;
          break;
        case 11:
          return u = n.detail.split("&"), e.abrupt("return", wx.openEmbeddedMiniProgram({
            appId: u[0],
            path: n.link,
            envVersion: u[1] || "release",
            success: function(e) {
              try {
                var t = getCurrentPages(),
                  r = t && t.length ? t[t.length - 1] : {};
                l.default.addData(["openHalfScreen", r.route, n.value], "openHalfScreen")
              } catch (e) {
                console.log("openHalfScreen error: ", e)
              }
            },
            fail: function(e) {
              console.log(n.name, "小程序打开失败:", e)
            }
          }));
        case 13:
          e.next = 31;
          break;
        case 15:
          if ("other" != n.clickAction) {
            e.next = 20;
            break
          }
          try {
            l.default.addData(["click_miniProgram_entrance", o.route, n.name], "click_miniProgram_entrance")
          } catch (e) {
            console.log("click_miniProgram_entrance error: ", e)
          }
          return e.abrupt("return", wx.navigateToMiniProgram({
            appId: n.value,
            path: n.link,
            envVersion: n.detail,
            success: function() {
              try {
                l.default.addData(["open_miniProgram_success", o.route, n.name], "open_miniProgram_success")
              } catch (e) {
                console.log("open_miniProgram_success error: ", e)
              }
            },
            fail: function() {
              try {
                l.default.addData(["open_miniProgram_cancel_or_fail", o.route, n.name], "open_miniProgram_cancel_or_fail")
              } catch (e) {
                console.log("open_miniProgram_cancel_or_fail error: ", e)
              }
            }
          }));
        case 20:
          if (!n.isLogin || -1 == n.isLogin.indexOf("1") || a.default.isLogin()) {
            e.next = 23;
            break
          }
          return wx.navigateTo({
            url: "/pages/login/index"
          }), e.abrupt("return");
        case 23:
          if (!(n.value && n.value.indexOf("FFPMEMBER_CID") >= 0 && 4 != a.default.getUserType())) {
            e.next = 26;
            break
          }
          return wx.showToast({
            title: "抱歉，绑定金鹏会员后才能使用该功能",
            duration: 2500,
            icon: "none"
          }), e.abrupt("return");
        case 26:
          if (f = a.default.getUserInfo(), "1" != n.isRealName || "Unverified" != (null == f || null === (s = f.user) || void 0 === s ? void 0 : s.hnaRealNameStatus)) {
            e.next = 30;
            break
          }
          return r.show({
            text: "该功能需要实名认证会员才能使用。",
            isShowClose: !1,
            isShowHead: !1,
            btns: {
              noBtn: {
                text: "关闭",
                icon: !1,
                cbk: function() {}
              },
              okBtn: {
                text: "去实名认证",
                cbk: function() {
                  wx.navigateTo({
                    url: "/pages/login/checkRealname/checkRealname"
                  })
                }
              }
            }
          }), e.abrupt("return");
        case 30:
          "1" == n.isPrompt ? c.default.confirm({
            message: n.title,
            theme: "round-button",
            confirmButtonColor: "#E33B35",
            confirmButtonText: "允许"
          }).then((function() {
            wx.navigateTo({
              url: n.link
            })
          })).catch((function() {
            console.info("err fail：navigateTo cancel")
          })) : "H_MORE_SERVICE" == n.value ? wx.switchTab({
            url: n.link
          }) : "HAWKING_ORDER" == n.value ? wx.navigateTo({
            url: n.link + "&code=" + n.hawkingAuthCode
          }) : wx.navigateTo({
            url: n.link
          });
        case 31:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(n, t) {
    return e.apply(this, arguments)
  }
}(), p.getAppletCmsConfig = function(e, n) {
  return new Promise((function(t, r) {
    (0, o.getAppletConfigs)().then((function(i) {
      if (i && i.length && i.length > 0)
        for (var o = 0; o < i.length; ++o)
          if (i[o].type == e && i[o].name == n) return void t(i[o].val);
      r()
    })).catch((function(e) {
      r(e)
    }))
  }))
}, p.getAppletCmsConfigBySubType = function(e, n, t) {
  return new Promise((function(r, i) {
    (0, o.getAppletConfigs)().then((function(o) {
      if (o && o.length && o.length > 0)
        for (var a = 0; a < o.length; ++a)
          if (o[a].type == e && o[a].subtype == n && o[a].name == t) return void r(o[a].val);
      i()
    })).catch((function(e) {
      i(e)
    }))
  }))
}, p.getAppletCmsConfigObjBySubType = function(e, n, t) {
  return new Promise((function(r, i) {
    (0, o.getAppletConfigs)().then((function(o) {
      if (o && o.length && o.length > 0)
        for (var a = 0; a < o.length; ++a)
          if (o[a].type == e && o[a].subtype == n && o[a].name == t) return void r(o[a]);
      i()
    })).catch((function(e) {
      i(e)
    }))
  }))
}, p.getAppletCmsConfigObjBySubTypeSync = function(e, n, t) {
  var r = (0, o.getAppletConfigsSync)();
  if (r && r.length && r.length > 0)
    for (var i = 0; i < r.length; ++i)
      if (r[i].type == e && r[i].subtype == n && r[i].name == t) return r[i];
  return null
}, p.getAppletShareConfigs = function() {
  return (0, o.getAppletShareConfigs)()
}, p.getAppletShareConfigObjBySubType = function(e, n, t, r) {
  return new Promise((function(i, a) {
    (0, o.getAppletShareConfigs)().then((function(o) {
      if (o && o.length && o.length > 0)
        for (var u = 0; u < o.length; ++u)
          if (o[u].type == e && o[u].subtype == n && o[u].name == t) {
            if (!r) return i(o[u]);
            if (o[u].link) {
              if ("h5ShortLink" == o[u].clickAction && r == o[u].link) return i(o[u]);
              if ("h5ShortLink" != o[u].clickAction && r.indexOf(o[u].link) > -1) return i(o[u])
            }
          } a()
    })).catch((function(e) {
      a(e)
    }))
  }))
}, p.getAppletShareConfigObjBySubTypeSync = function(e, n, t, r) {
  var i = (0, o.getAppletShareConfigsSync)();
  if (i && i.length && i.length > 0)
    for (var a = 0; a < i.length; ++a)
      if (i[a].type == e && i[a].subtype == n && i[a].name == t) {
        if (!r) return i[a];
        if (i[a].link) {
          if ("h5ShortLink" == i[a].clickAction && r == i[a].link) return i[a];
          if ("h5ShortLink" != i[a].clickAction && r.indexOf(i[a].link) > -1) return i[a]
        }
      } return null
}, p.pageShareSetting = function(e, n) {
  return new Promise((function(t, r) {
    if (!e) {
      var i = getCurrentPages(),
        o = i[i.length - 1];
      if (!o) return t({});
      e = "/" + o.route
    }
    p.getAppletShareConfigObjBySubType(u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.type, u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.subType.SHARE_DESC.type, e, n).then((function(e) {
      t({
        title: p.codeToEmoji(e.val),
        imageUrl: e.img
      })
    })).catch((function(e) {
      console.error(e), p.getAppletShareConfigObjBySubType(u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.type, u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.subType.SHARE_DESC.type, "DEFAULT").then((function(e) {
        t({
          title: p.codeToEmoji(e.val),
          imageUrl: e.img
        })
      })).catch((function(e) {
        console.error(e), t({})
      }))
    }))
  }))
}, p.h5PageShareSetting = function(e) {
  return new Promise((function(n, t) {
    var r = e && e.link,
      i = e && e.title,
      o = e && e.imgUrl,
      a = e && e.isLogin,
      c = getCurrentPages(),
      l = "/" + (c && c.length ? c[c.length - 1] : {}).route,
      s = l;
    r && (s += "?link=" + encodeURIComponent(r)), "1" == a && (s += "&isLogin=1"), p.getAppletShareConfigObjBySubType(u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.type, u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.subType.SHARE_DESC.type, l, "").then((function(e) {
      var t = {
        title: p.codeToEmoji(i || e.val),
        imageUrl: o || e.img,
        path: s
      };
      console.log("h5分享参数："), console.log(t), n(t)
    })).catch((function(e) {
      n({})
    }))
  }))
}, p.getPageShareTimelineSetting = function(e, n) {
  if (!e) {
    var t = getCurrentPages(),
      r = t[t.length - 1];
    if (!r) return {};
    e = "/" + r.route
  }
  var i = p.getAppletShareConfigObjBySubTypeSync(u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.type, u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.subType.SHARE_DESC.type, e, n);
  return i || (i = p.getAppletShareConfigObjBySubTypeSync(u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.type, u.default.APPLET_CMS_CONFIG_TYPE.APPLET_SHARE.subType.SHARE_DESC.type, "DEFAULT")), i ? {
    title: p.codeToEmoji(i.val),
    imageUrl: i.img2
  } : {}
}, p.codeToEmoji = function(e) {
  var n = e;
  try {
    var t = e.match(/\[[0-9a-zA-Z]*\]/gi);
    if (t)
      for (var r = 0; r < t.length; ++r) n = n.replace(t[r], String.fromCodePoint(t[r].substr(1, t[r].length - 2)))
  } catch (e) {
    console.error("codeToEmoji error", e)
  }
  return n
}, p.getValbyName = function(e, n, t) {
  var r = [],
    i = e.find((function(e) {
      return e.name == n
    }));
  return (null == i ? void 0 : i.val) && (r = i.val.split(t)), r
}, p.getTagbyAllConfig = function() {
  var e = r(t().mark((function e(n, r, i) {
    var o, a, u, c, l, s = arguments;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (o = s.length > 3 && void 0 !== s[3] ? s[3] : "list", null != n && n.length) {
            e.next = 3;
            break
          }
          return e.abrupt("return", []);
        case 3:
          a = [], u = r.flightSegments, c = t().mark((function e() {
            var c, s, f, p, g, d, h, v, T, y, x, S, A, P, _, E, L, w, H, O, D, R, I, B, N;
            return t().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (!(f = JSON.parse(JSON.stringify(n[l]))).airlineCode) {
                    e.next = 6;
                    break
                  }
                  if (p = f.airlineCode.split(","), u.map((function(e) {
                      return e.operatingAirlineCode
                    })).some((function(e) {
                      return p.includes(e)
                    }))) {
                    e.next = 6;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 6:
                  if (g = null === (c = u[0].departureDate) || void 0 === c ? void 0 : c.slice(0, 10), !f.flightBeginDate) {
                    e.next = 12;
                    break
                  }
                  if (d = new Date(g.replaceAll("-", "/")), new Date(f.flightBeginDate.replaceAll("-", "/")) <= d) {
                    e.next = 12;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 12:
                  if (h = null === (s = u[u.length - 1].arrivalDate) || void 0 === s ? void 0 : s.slice(0, 10), !f.flightEndDate) {
                    e.next = 18;
                    break
                  }
                  if (v = new Date(h.replaceAll("-", "/")), new Date(f.flightEndDate.replaceAll("-", "/")) >= v) {
                    e.next = 18;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 18:
                  if (!f.cabins) {
                    e.next = 24;
                    break
                  }
                  if (T = f.cabins.split(","), [], ("detail" == o ? u.map((function(e) {
                      return e.bookingClass
                    })) : r.airItineraryPrices.map((function(e) {
                      return e.flightBookingClasses[0]
                    })).map((function(e) {
                      return e.bookingClass
                    }))).some((function(e) {
                      return T.includes(e)
                    }))) {
                    e.next = 24;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 24:
                  if (!f.flightNos) {
                    e.next = 29;
                    break
                  }
                  if (y = f.flightNos.split(",").filter((function(e) {
                      return e.length > 0
                    })).map((function(e) {
                      return parseInt(e, 10).toString()
                    })), u.map((function(e) {
                      return e.flightNumber
                    })).some((function(e) {
                      return y.includes(e)
                    }))) {
                    e.next = 29;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 29:
                  if (x = u[0].departureAirportCode, S = u[u.length - 1].arrivalAirportCode, !f.lineCodes) {
                    e.next = 36;
                    break
                  }
                  if (A = m(f.lineCodes), A.some((function(e) {
                      return k(x, S, e.origin, e.dest)
                    }))) {
                    e.next = 36;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 36:
                  if (P = "D" == i ? "0" : "1", !f.routeType || f.routeType == P || 2 == f.routeType) {
                    e.next = 39;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 39:
                  if (!f.brandCode) {
                    e.next = 48;
                    break
                  }
                  if (_ = f.brandCode.split(","), "detail" != o) {
                    e.next = 46;
                    break
                  }
                  if (u.some((function(e) {
                      return _.includes(e.brand.brandDefId)
                    }))) {
                    e.next = 44;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 44:
                  e.next = 48;
                  break;
                case 46:
                  if (r.airItineraryPrices.some((function(e) {
                      return _.includes(e.brandCode)
                    }))) {
                    e.next = 48;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 48:
                  if (!f.oneTripType) {
                    e.next = 55;
                    break
                  }
                  if (E = f.oneTripType.split(/,\s*/).map((function(e) {
                      return e.trim().toUpperCase()
                    })), L = {
                      0: "NONSTOP",
                      1: "STOP",
                      2: "LC",
                      3: "LC",
                      4: "OTHER"
                    }, w = 0, "detail" == o ? (H = r.stopQuantity > 0, O = r.isCt, 3 == r.tripType && (w = 2), O ? w = 2 : H && (w = 1)) : w = r.itineraryType, null == E || !E.length || -1 != E.indexOf(L[w])) {
                    e.next = 55;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 55:
                  if (!f.proCode) {
                    e.next = 61;
                    break
                  }
                  if (D = [], ("detail" == o ? u : r.airItineraryPrices).forEach((function(e) {
                      var n = f.proCode.split(","),
                        t = e.benefits.map((function(e) {
                          return n.includes(e.code) && "THROUGH-CHECKIN" === e.code && (f.richText = e.text), e.code
                        }));
                      D.push(t.some((function(e) {
                        return n.includes(e)
                      })))
                    })), D.every((function(e) {
                      return 1 == e
                    }))) {
                    e.next = 61;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 61:
                  if (!f.transferPoint) {
                    e.next = 69;
                    break
                  }
                  return R = f.transferPoint.split(","), [], e.next = 66, b(u, f.routeType, r.isCt);
                case 66:
                  if (e.sent.some((function(e) {
                      return R.includes(e)
                    }))) {
                    e.next = 69;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 69:
                  if (!f.transferTime) {
                    e.next = 79;
                    break
                  }
                  if ("detail" != o) {
                    e.next = 77;
                    break
                  }
                  if ((I = {}).flightSegments = u.map((function(e) {
                      return e.ctTime ? e.transitDuration = parseFloat(e.ctTime) : e.transitDuration = null, e
                    })), C(I, f.transferTime, f.transferPoint)) {
                    e.next = 75;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 75:
                  e.next = 79;
                  break;
                case 77:
                  if (C(r, f.transferTime, f.transferPoint)) {
                    e.next = 79;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 79:
                  if (!f.deleteDate) {
                    e.next = 83;
                    break
                  }
                  if (!f.deleteDate.split(",").includes(g)) {
                    e.next = 83;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 83:
                  if (!f.unLineCodes) {
                    e.next = 88;
                    break
                  }
                  if (B = m(f.unLineCodes), !B.some((function(e) {
                      return k(x, S, e.origin, e.dest)
                    }))) {
                    e.next = 88;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 88:
                  if (!f.unFlightNos) {
                    e.next = 93;
                    break
                  }
                  if (N = f.unFlightNos.split(",").filter((function(e) {
                      return e.length > 0
                    })).map((function(e) {
                      return parseInt(e, 10).toString()
                    })), u.map((function(e) {
                      return e.flightNumber
                    })).some((function(e) {
                      return !N.includes(e)
                    }))) {
                    e.next = 93;
                    break
                  }
                  return e.abrupt("return", "continue");
                case 93:
                  a.push(f);
                case 94:
                case "end":
                  return e.stop()
              }
            }), e)
          })), l = 0;
        case 7:
          if (!(l < n.length)) {
            e.next = 15;
            break
          }
          return e.delegateYield(c(), "t0", 9);
        case 9:
          if ("continue" !== e.t0) {
            e.next = 12;
            break
          }
          return e.abrupt("continue", 12);
        case 12:
          l++, e.next = 7;
          break;
        case 15:
          return e.abrupt("return", a);
        case 16:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(n, t, r) {
    return e.apply(this, arguments)
  }
}();
var h = null;

function m(e) {
  return e ? e.split(",").map((function(e) {
    var n = e.trim().split("-"),
      t = i(n, 2),
      r = t[0],
      o = void 0 === r ? "" : r,
      a = t[1];
    return {
      origin: o,
      dest: void 0 === a ? "" : a
    }
  })) : []
}

function k(e, n, t, r) {
  return ("*" === t || t === e) && ("*" === r || r === n)
}

function b(e, n, t) {
  return v.apply(this, arguments)
}

function v() {
  return (v = r(t().mark((function r(i, o, a) {
    var u, c, l, s, f, g, d, h, m, k, b, v, C;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          if (!a || Array.isArray(i) && !(i.length <= 1)) {
            t.next = 2;
            break
          }
          return t.abrupt("return", []);
        case 2:
          u = ["1"].indexOf(o) > -1, (c = new Set).add(i[0].departureAirportCode), l = n(i);
          try {
            for (l.s(); !(s = l.n()).done;) f = s.value, c.add(f.arrivalAirportCode)
          } catch (e) {
            l.e(e)
          } finally {
            l.f()
          }
          g = {}, d = n(c), t.prev = 9, d.s();
        case 11:
          if ((h = d.n()).done) {
            t.next = 18;
            break
          }
          return m = h.value, t.next = 15, p.getAirportCountry(m);
        case 15:
          g[m] = t.sent;
        case 16:
          t.next = 11;
          break;
        case 18:
          t.next = 23;
          break;
        case 20:
          t.prev = 20, t.t0 = t.catch(9), d.e(t.t0);
        case 23:
          return t.prev = 23, d.f(), t.finish(23);
        case 26:
          return k = i.map((function(e) {
            var n = g[e.departureAirportCode],
              t = g[e.arrivalAirportCode];
            return {
              isInternational: n || t,
              isGroundTransport: ["BUS", "TRN"].includes(e.aircraftCode)
            }
          })), b = [i[0].departureAirportCode].concat(e(i.map((function(e) {
            return e.arrivalAirportCode
          })))), v = b.slice(1, -1), C = v.filter((function(e, n) {
            var t = k[n],
              r = k[n + 1],
              i = t.isGroundTransport || r.isGroundTransport,
              o = t.isInternational || r.isInternational;
            return !i && (!u || !!u && o)
          })), t.abrupt("return", e(new Set(C)));
        case 31:
        case "end":
          return t.stop()
      }
    }), r, null, [
      [9, 20, 23, 26]
    ])
  })))).apply(this, arguments)
}

function C(e, n, t) {
  var r = ((null == n ? void 0 : n.split("#")) || []).map((function(e) {
      var n = e.split(",").map((function(e) {
          return e.replace(/[^0-9.]/g, "")
        })).map((function(e) {
          return parseFloat(e)
        })),
        t = i(n, 2);
      return {
        min: 60 * t[0],
        max: 60 * t[1]
      }
    })).filter((function(e) {
      return !isNaN(e.min) && !isNaN(e.max)
    })),
    o = (null == t ? void 0 : t.split(",")) || [];
  return e.flightSegments.some((function(e, n) {
    if (!e.transitDuration) return !1;
    if (o.length && !o.includes(e.arrivalAirportCode)) return !1;
    var t = parseFloat(e.transitDuration);
    return r.some((function(e) {
      return t >= e.min && t <= e.max
    }))
  }))
}
p.getAirportCountry = function() {
  var e = r(t().mark((function e(n) {
    var r;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (h) {
            e.next = 6;
            break
          }
          return e.next = 3, s.default.getAirportListData();
        case 3:
          r = e.sent, h = {}, ((null == r ? void 0 : r.airportList) || []).forEach((function(e) {
            h[e.code] = e.inter
          }));
        case 6:
          return e.abrupt("return", h[n] || !1);
        case 7:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(n) {
    return e.apply(this, arguments)
  }
}(), p.getAirlineServiceByCode = function(e) {
  return new Promise((function(n, t) {
    (0, o.getAirlineServiceList)().then((function(t) {
      var r = t.find((function(n) {
        return n.code == e
      }));
      n(r.hotline || "")
    })).catch((function(e) {
      n("")
    }))
  }))
}, p.getAirlineServiceDataByCode = function(e) {
  return new Promise((function(n, t) {
    (0, o.getAirlineServiceList)().then((function(t) {
      var r = t.find((function(n) {
        return n.code == e
      }));
      n(r || "")
    })).catch((function(e) {
      n("")
    }))
  }))
}, p.getBookingTipTextByVal = function() {
  var e = r(t().mark((function e(n) {
    var r, i;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, (0, o.getBookingProcessTips)();
        case 2:
          if ((r = e.sent).length) {
            e.next = 6;
            break
          }
          return console.log("配置数据不存在或格式错误，请检查"), e.abrupt("return", "");
        case 6:
          return i = new Map(r.map((function(e) {
            return [e.val, e.richText]
          }))), e.abrupt("return", i.get(n));
        case 8:
        case "end":
          return e.stop()
      }
    }), e)
  })));
  return function(n) {
    return e.apply(this, arguments)
  }
}();
var T = p;
exports.default = T;
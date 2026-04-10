var e = function(e, t, o, n) {
    return new(o || (o = Promise))((function(i, r) {
      function a(e) {
        try {
          c(n.next(e))
        } catch (e) {
          r(e)
        }
      }

      function s(e) {
        try {
          c(n.throw(e))
        } catch (e) {
          r(e)
        }
      }

      function c(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(a, s)
      }
      c((n = n.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var o, n, i, r, a = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return r = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
      return this
    }), r;

    function s(r) {
      return function(s) {
        return function(r) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; a;) try {
            if (o = 1, n && (i = 2 & r[0] ? n.return : r[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, r[1])).done) return i;
            switch (n = 0, i && (r = [2 & r[0], i.value]), r[0]) {
              case 0:
              case 1:
                i = r;
                break;
              case 4:
                return a.label++, {
                  value: r[1],
                  done: !1
                };
              case 5:
                a.label++, n = r[1], r = [0];
                continue;
              case 7:
                r = a.ops.pop(), a.trys.pop();
                continue;
              default:
                if (!(i = a.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== r[0] && 2 !== r[0])) {
                  a = 0;
                  continue
                }
                if (3 === r[0] && (!i || r[1] > i[0] && r[1] < i[3])) {
                  a.label = r[1];
                  break
                }
                if (6 === r[0] && a.label < i[1]) {
                  a.label = i[1], i = r;
                  break
                }
                if (i && a.label < i[2]) {
                  a.label = i[2], a.ops.push(r);
                  break
                }
                i[2] && a.ops.pop(), a.trys.pop();
                continue
            }
            r = t.call(e, a)
          } catch (e) {
            r = [6, e], n = 0
          } finally {
            o = i = 0
          }
          if (5 & r[0]) throw r[1];
          return {
            value: r[0] ? r[1] : void 0,
            done: !0
          }
        }([r, s])
      }
    }
  },
  o = function() {
    for (var e = 0, t = 0, o = arguments.length; t < o; t++) e += arguments[t].length;
    var n = Array(e),
      i = 0;
    for (t = 0; t < o; t++)
      for (var r = arguments[t], a = 0, s = r.length; a < s; a++, i++) n[i] = r[a];
    return n
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("dateformat"),
  i = require("../../stores/index"),
  r = require("../../libs/cgi"),
  a = require("../../behaviors/commonBehavior"),
  s = require("./config"),
  c = require("../../libs/reporter"),
  l = i.default.addModule("invoice", {
    state: {
      openInvoice: !1,
      activeItemsIndex: 0,
      items: [{
        value: 0,
        pbType: 1,
        name: "个人/非企业单位",
        formPreset: [{
          title: "姓名",
          placeHolder: "请输入姓名",
          text: "",
          wxKey: "title",
          checkRegExp: "\\S+",
          checkRegExpModel: "g",
          required: !0,
          errorText: "请填入抬头名称"
        }]
      }, {
        value: 1,
        pbType: 2,
        name: "企业",
        formPreset: [{
          title: "公司名称",
          placeHolder: "请输入公司名称",
          text: "",
          wxKey: "title",
          checkRegExp: "\\S+",
          checkRegExpModel: "g",
          required: !0,
          errorText: "请填入公司名称"
        }, {
          title: "公司税号",
          placeHolder: "请输入纳税人识别号",
          text: "",
          wxKey: "taxNumber",
          checkRegExp: "\\w+",
          checkRegExpModel: "g",
          replaceRegExp: "\\W",
          replaceRegExpModel: "g",
          required: !0,
          errorText: "税号请填入数字和字母"
        }, {
          title: "地址",
          placeHolder: "选填，请输入地址",
          text: "",
          wxKey: "companyAddress"
        }, {
          title: "电话号码",
          placeHolder: "选填，请输入电话号码",
          type: "number",
          text: "",
          wxKey: "telephone",
          checkRegExp: "^\\d[\\d|-]+",
          checkRegExpModel: "g",
          replaceRegExp: "[^\\d-]",
          replaceRegExpModel: "g",
          errorText: "电话号码请填入数字和-"
        }, {
          title: "开户银行",
          placeHolder: "选填，请输入开户银行",
          text: "",
          wxKey: "bankName"
        }, {
          title: "银行账户",
          placeHolder: "选填，请输入银行账户",
          text: "",
          wxKey: "bankAccount"
        }]
      }],
      showOpenedInfo: !1,
      openedStatusInfo: {
        title: "",
        desc: "",
        link: !1
      }
    },
    mutations: {
      updateActiveItemsIndex: function(e, t) {
        e.state.activeItemsIndex = +t
      },
      changeItemsText: function(e, t) {
        var o = e.state,
          n = t.title,
          i = t.text;
        if (void 0 !== i) {
          var r = o.items[o.activeItemsIndex].formPreset.find((function(e) {
            return e.title === n
          }));
          r ? (r.isWarn && (r.isWarn = !1), r.replaceRegExp ? r.text = i.replace(new RegExp(r.replaceRegExp, r.replaceRegExpModel), "") : r.text = i) : console.error("invoice pages changeItemsText not find info", {
            title: n,
            text: i
          })
        } else console.log("changeItemsText传入undefined", n, i)
      },
      spliceItems: function(e, t) {
        var n, i = e.state,
          r = t.items,
          a = t.type,
          s = t.deleteInsert,
          c = void 0 === s ? 0 : s,
          l = t.insertBeforeIdx;
        (n = i.items[a].formPreset).splice.apply(n, o([l, c], r))
      },
      changeItemProps: function(e, t) {
        var o = e.state,
          n = t.item,
          i = t.key,
          r = t.value,
          a = o.items[o.activeItemsIndex].formPreset.find((function(e) {
            return e.title === n.title
          }));
        a ? a[i] = r : console.error("invoice pages changeItemsText not find info")
      },
      openInvoice: function(e, t) {
        e.state.openInvoice = t
      },
      changeShowOpenedInfo: function(e, t) {
        e.state.showOpenedInfo = t
      },
      changeOpenedStatusInfo: function(e, t) {
        e.state.openedStatusInfo = t
      },
      changeState: function(e, t) {
        var o = e.state;
        for (var n in console.log("changeState state", o), console.log("changeState data", t), t) void 0 !== o[n] && (o[n] = t[n])
      }
    }
  });
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [a.default],
  data: {
    supportChooseInvoiceTitle: !1,
    navbar: {
      title: "开具发票"
    },
    activeItemsIndex: l.state.activeItemsIndex,
    items: l.state.items,
    isUpdate: !1,
    orderId: "",
    errorTipTipsMsg: {
      open: !1,
      title: "",
      content: []
    },
    openInfo: l.state.openInfo
  },
  methods: {
    onLoad: function(e) {
      console.log("[invoice] onLoad", e);
      try {
        console.log("判断chooseInvoiceTitleDirectly接口");
        var t = require("/__wx__/plugin-private-api").chooseInvoiceTitleDirectly;
        this.setData({
          supportChooseInvoiceTitle: !!t
        })
      } catch (e) {
        console.error(e), console.log("不支持电子发票 chooseInvoiceTitleDirectly"), this.setData({
          supportChooseInvoiceTitle: !1
        })
      }
      e.orderId ? (this.setData({
        orderId: e.orderId,
        isUpdate: !0
      }), this.loadInvoiceData(e.orderId)) : wx.getStorageSync("invoice") && this.setData({
        activeItemsIndex: l.state.activeItemsIndex,
        items: l.state.items,
        showOpenedInfo: l.state.showOpenedInfo,
        openedStatusInfo: l.state.openedStatusInfo
      })
    },
    loadInvoiceData: function(o) {
      return e(this, void 0, void 0, (function() {
        var e, i, a;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("loadInvoiceData", o), wx.showLoading({
                title: "加载中"
              }), [4, r.default.getInvoiceInfo({
                orderId: o
              })];
            case 1:
              if (e = t.sent(), wx.hideLoading(), e.respData) {
                if (!e.buyerInfo) return [2];
                l.commit("updateActiveItemsIndex", 1 === e.buyerInfo.type ? 0 : 1), 1 === e.buyerInfo.type ? l.commit("changeItemsText", {
                  title: "姓名",
                  text: e.buyerInfo.name
                }) : 2 === e.buyerInfo.type && (l.commit("changeItemsText", {
                  title: "公司名称",
                  text: e.buyerInfo.name
                }), l.commit("changeItemsText", {
                  title: "公司税号",
                  text: e.buyerInfo.taxpayerId
                }), l.commit("changeItemsText", {
                  title: "地址",
                  text: e.buyerInfo.address
                }), l.commit("changeItemsText", {
                  title: "电话号码",
                  text: e.buyerInfo.telephone
                }), l.commit("changeItemsText", {
                  title: "开户银行",
                  text: e.buyerInfo.bankName
                }), l.commit("changeItemsText", {
                  title: "银行账户",
                  text: e.buyerInfo.bankAccount
                })), (null == e ? void 0 : e.status) > 1 && (l.commit("changeShowOpenedInfo", !0), i = {
                  title: s.statusToTitle[e.status],
                  desc: s.statusToDesc[e.status].replace("联系商家", ""),
                  link: s.statusToDesc[e.status].includes("联系商家")
                }, console.log("resp", e), 3 !== e.status && 4 !== e.status || !e.updateTime || (i.desc = i.desc.replace("尽快", "在" + n(1e3 * (e.updateTime + 864e3), "yyyy/mm/dd") + "前")), l.commit("changeOpenedStatusInfo", i), a = 0, e && e.totalAmount && (a = e.totalAmount), l.commit("spliceItems", {
                  type: 1 === e.buyerInfo.type ? 0 : 1,
                  items: [{
                    title: "订单号",
                    text: o
                  }, {
                    title: "发票金额",
                    text: "¥" + parseFloat(String(a / 100)).toFixed(2),
                    isMoney: !0
                  }, {
                    title: "发票类型",
                    text: 1 === e.buyerInfo.type ? "个人" : "企业"
                  }],
                  insertBeforeIdx: 0
                })), this.setData({
                  activeItemsIndex: l.state.activeItemsIndex,
                  items: l.state.items,
                  showOpenedInfo: l.state.showOpenedInfo,
                  openedStatusInfo: l.state.openedStatusInfo
                })
              }
              return [2]
          }
        }))
      }))
    },
    onTapNavBack: function() {
      console.log("[invoice] onTapNavBack")
    },
    checkForm: function() {
      var e = l.state.items[l.state.activeItemsIndex].formPreset,
        t = [],
        o = !0;
      return e.filter((function(e) {
        if (e.required && "" === e.text) return e.errorText && t.push(e.errorText), console.log("有必填项需要补充", e), !0;
        if (e.text && e.checkRegExp && (!new RegExp(e.checkRegExp, e.checkRegExpModel).test(e.text) && e.errorText)) return console.log("有检查项需要修改", e), l.commit("changeItemProps", {
          item: e,
          key: "isWarn",
          value: !0
        }), t.push(e.errorText), !0;
        return !1
      })).length > 0 && (o = !1), this.setData({
        items: l.state.items,
        errorTipTipsMsg: {
          open: !o,
          title: "填入失败",
          content: t
        }
      }), wx.pageScrollTo && !o && wx.pageScrollTo({
        scrollTop: 0
      }), o
    },
    onTapBtnSubmit: function() {
      var o, n, i, a, s, c;
      return e(this, void 0, void 0, (function() {
        var e, u;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return console.log("[invoice] onTapBtnSubmit items"), this.checkForm() ? this.data.isUpdate ? (e = l.state.items[l.state.activeItemsIndex], [4, r.default.updateInvoiceInfo({
                orderId: this.data.orderId,
                buyerInfo: {
                  type: null == e ? void 0 : e.pbType,
                  name: null === (o = null == e ? void 0 : e.formPreset[0]) || void 0 === o ? void 0 : o.text,
                  taxpayerId: null === (n = null == e ? void 0 : e.formPreset[1]) || void 0 === n ? void 0 : n.text,
                  address: null === (i = null == e ? void 0 : e.formPreset[2]) || void 0 === i ? void 0 : i.text,
                  telephone: null === (a = null == e ? void 0 : e.formPreset[3]) || void 0 === a ? void 0 : a.text,
                  bankName: null === (s = null == e ? void 0 : e.formPreset[4]) || void 0 === s ? void 0 : s.text,
                  bankAccount: null === (c = null == e ? void 0 : e.formPreset[5]) || void 0 === c ? void 0 : c.text
                }
              })]) : [3, 2] : [2];
            case 1:
              u = t.sent(), console.log("[invoice] 发票更新", u), t.label = 2;
            case 2:
              return l.commit("openInvoice", !0), wx.setStorageSync("invoice", l.state), this.close(), [2]
          }
        }))
      }))
    },
    radioChange: function(e) {
      var t = +e.currentTarget.dataset.id;
      l.commit("updateActiveItemsIndex", t), this.setData({
        activeItemsIndex: t
      })
    },
    onTapWxNativeInvoice: function() {
      var e = this;
      try {
        console.log("判断chooseInvoiceTitleDirectly接口"), (0, require("/__wx__/plugin-private-api").chooseInvoiceTitleDirectly)({
          success: function(t) {
            console.log("[invoice] onTapWxNativeInvoice wx.chooseInvoiceTitle res", t), "1" === t.type ? (l.commit("updateActiveItemsIndex", 0), l.commit("changeItemsText", {
              title: "姓名",
              text: t.title
            })) : "0" === t.type && (l.commit("updateActiveItemsIndex", 1), l.commit("changeItemsText", {
              title: "公司名称",
              text: t.title
            }), l.commit("changeItemsText", {
              title: "公司税号",
              text: t.taxNumber
            }), l.commit("changeItemsText", {
              title: "地址",
              text: t.companyAddress
            }), l.commit("changeItemsText", {
              title: "电话号码",
              text: t.telephone
            }), l.commit("changeItemsText", {
              title: "开户银行",
              text: t.bankName
            }), l.commit("changeItemsText", {
              title: "银行账户",
              text: t.bankAccount
            })), e.setData({
              activeItemsIndex: l.state.activeItemsIndex,
              items: l.state.items,
              showOpenedInfo: l.state.showOpenedInfo,
              openedStatusInfo: l.state.openedStatusInfo
            })
          },
          fail: function(e) {
            console.error(e), wx.showToast({
              title: "选择发票错误",
              icon: "none",
              duration: 2e3
            })
          }
        })
      } catch (e) {
        console.error(e), console.log("不支持电子发票")
      }
    },
    inputChange: function(e) {
      l.commit("changeItemsText", {
        title: e.currentTarget.dataset.title,
        text: e.detail.value
      }), this.setData({
        items: l.state.items
      })
    },
    close: function() {
      wx.navigateBack()
    },
    openVoice: function() {},
    onTapContact: function() {
      return e(this, void 0, void 0, (function() {
        var e, o, n, i, a, s, l;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), wx.enterContactForPlugin ? [4, r.default.getKFInfo()] : (wx.showToast({
                title: "当前微信版本过低，暂不支持客服功能，请升级微信版本",
                icon: "none",
                duration: 2e3
              }), l = wx.getAccountInfoSync(), c.reporter.addReport({
                event_name: "openKfError",
                key: "apiFail",
                detail: l
              }), c.reporter.send(), [2]);
            case 1:
              return (e = t.sent()).isKf ? (o = e.username, n = e.appid, i = e.title, a = e.subtitle, console.log("onTapContact resp", e), wx.enterContactForPlugin({
                appId: n,
                sessionFrom: n,
                userName: o + "@app",
                title: i,
                subTitle: a,
                showMessageCard: !1,
                success: function(e) {
                  console.log("enterContact suc", e);
                  var t = e.path,
                    o = e.query;
                  t && (o.productId ? (console.log("--------商详页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=" + o.productId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : o.minishopScene && 1 === parseInt(o.minishopScene, 10) ? (console.log("--------订单详情页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/orderDetail/orderDetail?orderId=" + o.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })) : o.minishopScene && 2 === parseInt(o.minishopScene, 10) && (console.log("--------售后详情页特殊逻辑---------"), wx.redirectTo({
                    url: "plugin-private://wx34345ae5855f892d/pages/refundDetail/refundDetail?orderId=" + o.orderId,
                    success: function(e) {
                      console.log("redirectTo suc", e)
                    },
                    fail: function(e) {
                      console.log("redirectTo fail", e)
                    }
                  })))
                },
                fail: function(t) {
                  c.reporter.addReport({
                    event_name: "enterContactForPluginFail",
                    key: "apiFail",
                    detail: {
                      fail: t,
                      kfData: e
                    }
                  }), c.reporter.send()
                }
              }), [3, 3]) : (wx.showToast({
                title: "该商家暂未绑定客服",
                icon: "none",
                duration: 2e3
              }), [2]);
            case 2:
              return s = t.sent(), wx.showToast({
                title: "获取客服信息失败",
                icon: "none",
                duration: 2e3
              }), l = wx.getAccountInfoSync(), c.reporter.addReport({
                event_name: "openKfError",
                key: "catchError",
                detail: {
                  accountInfo: l,
                  error: s
                }
              }), c.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    }
  }
});
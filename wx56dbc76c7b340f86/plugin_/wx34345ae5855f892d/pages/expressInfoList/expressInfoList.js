var e = function() {
    return (e = Object.assign || function(e) {
      for (var r, t = 1, s = arguments.length; t < s; t++)
        for (var n in r = arguments[t]) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
      return e
    }).apply(this, arguments)
  },
  r = function(e, r, t, s) {
    return new(t || (t = Promise))((function(n, o) {
      function i(e) {
        try {
          u(s.next(e))
        } catch (e) {
          o(e)
        }
      }

      function a(e) {
        try {
          u(s.throw(e))
        } catch (e) {
          o(e)
        }
      }

      function u(e) {
        var r;
        e.done ? n(e.value) : (r = e.value, r instanceof t ? r : new t((function(e) {
          e(r)
        }))).then(i, a)
      }
      u((s = s.apply(e, r || [])).next())
    }))
  },
  t = function(e, r) {
    var t, s, n, o, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return o = {
      next: a(0),
      throw: a(1),
      return: a(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function() {
      return this
    }), o;

    function a(o) {
      return function(a) {
        return function(o) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, s && (n = 2 & o[0] ? s.return : o[0] ? s.throw || ((n = s.return) && n.call(s), 0) : s.next) && !(n = n.call(s, o[1])).done) return n;
            switch (s = 0, n && (o = [2 & o[0], n.value]), o[0]) {
              case 0:
              case 1:
                n = o;
                break;
              case 4:
                return i.label++, {
                  value: o[1],
                  done: !1
                };
              case 5:
                i.label++, s = o[1], o = [0];
                continue;
              case 7:
                o = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== o[0] && 2 !== o[0])) {
                  i = 0;
                  continue
                }
                if (3 === o[0] && (!n || o[1] > n[0] && o[1] < n[3])) {
                  i.label = o[1];
                  break
                }
                if (6 === o[0] && i.label < n[1]) {
                  i.label = n[1], n = o;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(o);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            o = r.call(e, i)
          } catch (e) {
            o = [6, e], s = 0
          } finally {
            t = n = 0
          }
          if (5 & o[0]) throw o[1];
          return {
            value: o[0] ? o[1] : void 0,
            done: !0
          }
        }([o, a])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var s = require("../../libs/cgi"),
  n = require("../../libs/reporter"),
  o = require("../../viewModels/expressInfo/expressInfoVm"),
  i = require("../../behaviors/commonBehavior"),
  a = require("../../libs/util"),
  u = new o.default;
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [i.default],
  data: {
    navbar: {
      title: "查看物流",
      left: {
        text: "",
        css: "icon_back"
      }
    },
    expressInfoList: [],
    productListToDeliver: [],
    expressMiniprogramAppid: "wx42d0f9d3299353f7",
    realAppid: "",
    isLoadingExpressInfo: !1
  },
  properties: {},
  methods: {
    onLoad: function() {
      var e, s = this,
        n = function(e) {
          console.log("expressInfo: init", e), s.setData({
            expressInfoList: e.expressInfoList,
            productListToDeliver: e.productListToDeliver
          })
        },
        o = wx.getEnterOptionsSync(),
        i = (null === (e = null == o ? void 0 : o.referrerInfo) || void 0 === e ? void 0 : e.extraData) || {};
      if (console.log("launchExtraData", o), i.navigateMiniProgramMsg) {
        var a = i.navigateMiniProgramMsg,
          l = a.path,
          c = a.method,
          d = a.data;
        "pages/expressInfoList/expressInfoList" === l && "init" === c && n(d)
      }
      var p = this.getOpenerEventChannel();
      p.on("init", n), p.on("initByOrder", (function(e) {
        return r(s, void 0, void 0, (function() {
          var r, s, n, o, i, a;
          return t(this, (function(t) {
            switch (t.label) {
              case 0:
                return r = e.order, s = r.orderInfo, n = r.productList, o = void 0 === n ? [] : n, i = s.deliveryInfo, a = void 0 === i ? {} : i, u.resetExpressInfoData(), u.convertProductMap(o), [4, this.processExpressInfo(a)];
              case 1:
                return t.sent(), console.log("expressInfo: initByOrder", e), [2]
            }
          }))
        }))
      }))
    },
    onTapShowMoreProduct: function(e) {
      var r, t = 1 * e.currentTarget.dataset.idx,
        s = this.data.expressInfoList[t];
      console.log("onTapShowMoreProduct", t, s);
      var n = (s.productList || []).map((function(e) {
        return e.hideProduct = !1, e
      }));
      this.setData(((r = {})["expressInfoList[" + t + "].hideProductNum"] = 0, r["expressInfoList[" + t + "].productList"] = n, r))
    },
    processExpressInfo: function(s) {
      var n;
      return r(this, void 0, void 0, (function() {
        var r, o, i, a, l, c, d, p;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              if (this.data.isLoadingExpressInfo) return [2];
              r = s.deliveryProductInfo, o = "", (null === (n = null == s ? void 0 : s.addressInfo) || void 0 === n ? void 0 : n.telNumber) && (o = s.addressInfo.telNumber.substring(7, 11)), t.label = 1;
            case 1:
              t.trys.push([1, 7, , 8]), this.setData({
                isLoadingExpressInfo: !0
              }), i = [], a = 0, t.label = 2;
            case 2:
              return a < r.length ? (l = r[a]).waybillId && l.deliveryId ? [4, this.getExpressInfo(l, o)] : [3, 4] : [3, 6];
            case 3:
              return (c = t.sent()) && i.push(u.processExpressOrder(l, c)), [3, 5];
            case 4:
              i.push(e(e({}, u.processExpressOrder(l, {
                errCode: 0,
                errMsg: "",
                deliveryId: "",
                deliveryName: "",
                updateTime: 0,
                waybillId: "",
                traces: [{
                  remark: "",
                  acceptTime: "",
                  acceptAddress: ""
                }],
                estimatedDeliveryTime: "",
                orderStatus: 0,
                deliveryNumber: 0
              })), {
                statusText: "无需物流"
              })), t.label = 5;
            case 5:
              return a++, [3, 2];
            case 6:
              return d = u.getProductListToDeliver(), u.productListToDeliver = d, this.setData({
                expressInfoList: i,
                isLoadingExpressInfo: !1,
                productListToDeliver: d
              }), [3, 8];
            case 7:
              return p = t.sent(), console.error("获取物流单信息异常", p), this.setData({
                isLoadingExpressInfo: !1
              }), [3, 8];
            case 8:
              return [2]
          }
        }))
      }))
    },
    getExpressInfo: function(o, i) {
      return r(this, void 0, void 0, (function() {
        var r, u, l, c, d, p, f;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              r = o.waybillToken, t.label = 1;
            case 1:
              return t.trys.push([1, 6, , 7]), u = void 0, r ? [4, s.default.getExpressInfoByWaybillToken({
                token: [r]
              })] : [3, 3];
            case 2:
              return 0 === (u = t.sent()).errcode ? (l = u.list[0] || {}, c = l.pathInfo, d = void 0 === c ? {} : c, p = l.updateTime, [2, e(e({}, l), {
                orderStatus: l.status,
                traces: [e(e({}, d), {
                  remark: d.msg,
                  acceptTime: Number(p) > 0 ? a.formatTimeWithYear(p) : "",
                  acceptAddress: d.msg
                })]
              })]) : [3, 5];
            case 3:
              return [4, s.default.getExpressInfo({
                waybillId: o.waybillId,
                deliveryId: o.deliveryId,
                code: i || "",
                realWxaproductAppid: this.data.realAppid
              })];
            case 4:
              if ((u = t.sent()).expressData && 0 === u.expressData.errCode) return [2, u.expressData];
              t.label = 5;
            case 5:
              return [2, !1];
            case 6:
              return f = t.sent(), n.reporter.addReport({
                event_name: "getExpressInfoError",
                key: "catchError",
                detail: {
                  data: o,
                  error: f
                }
              }), n.reporter.send(), [2, !1];
            case 7:
              return [2]
          }
        }))
      }))
    }
  }
});
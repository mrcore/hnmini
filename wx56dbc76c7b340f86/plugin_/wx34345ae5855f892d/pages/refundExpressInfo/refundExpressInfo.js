var e = function(e, t, r, a) {
    return new(r || (r = Promise))((function(i, n) {
      function o(e) {
        try {
          d(a.next(e))
        } catch (e) {
          n(e)
        }
      }

      function s(e) {
        try {
          d(a.throw(e))
        } catch (e) {
          n(e)
        }
      }

      function d(e) {
        var t;
        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
          e(t)
        }))).then(o, s)
      }
      d((a = a.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var r, a, i, n, o = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return n = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
      return this
    }), n;

    function s(n) {
      return function(s) {
        return function(n) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (r = 1, a && (i = 2 & n[0] ? a.return : n[0] ? a.throw || ((i = a.return) && i.call(a), 0) : a.next) && !(i = i.call(a, n[1])).done) return i;
            switch (a = 0, i && (n = [2 & n[0], i.value]), n[0]) {
              case 0:
              case 1:
                i = n;
                break;
              case 4:
                return o.label++, {
                  value: n[1],
                  done: !1
                };
              case 5:
                o.label++, a = n[1], n = [0];
                continue;
              case 7:
                n = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(i = o.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== n[0] && 2 !== n[0])) {
                  o = 0;
                  continue
                }
                if (3 === n[0] && (!i || n[1] > i[0] && n[1] < i[3])) {
                  o.label = n[1];
                  break
                }
                if (6 === n[0] && o.label < i[1]) {
                  o.label = i[1], i = n;
                  break
                }
                if (i && o.label < i[2]) {
                  o.label = i[2], o.ops.push(n);
                  break
                }
                i[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            n = t.call(e, o)
          } catch (e) {
            n = [6, e], a = 0
          } finally {
            r = i = 0
          }
          if (5 & n[0]) throw n[1];
          return {
            value: n[0] ? n[1] : void 0,
            done: !0
          }
        }([n, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = require("../../libs/cgi"),
  a = require("../../libs/reporter"),
  i = require("../../behaviors/commonBehavior"),
  n = require("../../libs/actionReport/commonReport");
Component({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [i.default],
  data: {
    navbar: {
      title: "填写物流单号",
      left: {
        text: "取消",
        css: "icon_back"
      }
    },
    orderId: "",
    originOrderId: "",
    realAppid: "",
    canSubmit: !1,
    waybillId: "",
    deliveryId: "",
    deliveryName: "",
    deliveryList: [],
    filterList: [],
    insuranceData: {},
    from: ""
  },
  methods: {
    onLoad: function(e) {
      e.orderId && this.setData({
        orderId: String(e.orderId),
        originOrderId: String(e.originOrderId),
        realAppid: String(e.realAppid),
        from: String(e.from)
      }), this.getAllDeliveryCompany(), this.getInsuranceItemStatus()
    },
    getInsuranceItemStatus: function() {
      var a;
      return e(this, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return (null === (a = this.data) || void 0 === a ? void 0 : a.originOrderId) ? [4, r.default.getInsuranceItemStatus({
                orderId: this.data.originOrderId,
                realWxaproductAppid: this.data.realAppid
              })] : [3, 2];
            case 1:
              e = t.sent(), this.setData({
                insuranceData: e
              }), t.label = 2;
            case 2:
              return [2]
          }
        }))
      }))
    },
    onInputChange: function(e) {
      var t = e.detail.value;
      t && this.setData({
        waybillId: this._trim(t)
      }), this._checkCanSubmit()
    },
    getAllDeliveryCompany: function() {
      return e(this, void 0, void 0, (function() {
        var e, i;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return t.trys.push([0, 2, , 3]), [4, r.default.getAllDeliveryCompany()];
            case 1:
              return e = t.sent(), console.log("getAllDeliveryCompany resp", e), e.deliveryCompanyList || (wx.showToast({
                title: "获取快递公司信息异常",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "getAllDeliveryCompanyError",
                key: "errcode",
                detail: e
              }), a.reporter.send()), e.deliveryCompanyList.length > 0 && this.setData({
                deliveryList: e.deliveryCompanyList,
                filterList: e.deliveryCompanyList
              }), [3, 3];
            case 2:
              return i = t.sent(), wx.showToast({
                title: "获取快递公司信息异常",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "getAllDeliveryCompanyError",
                key: "catchError",
                detail: {
                  errcode: i
                }
              }), a.reporter.send(), [3, 3];
            case 3:
              return [2]
          }
        }))
      }))
    },
    onTapBtnSubmit: function() {
      var e = this;
      if (this.data.canSubmit) {
        var t = this.data.waybillId,
          r = this.data.deliveryName,
          a = "提交信息",
          i = "物流单号:" + t + "，物流公司:" + r + "，是否确认提交信息";
        this.data.insuranceData.status && (a = "核对退货物流单号", i = "请正确填写物流信息，填写错误将导致运费险无法正常理赔。一个物流单号只能申请一次理赔。\n物流公司: " + r + "\n物流单号: " + t), this.setData({
          dialog: {
            open: !0,
            title: a,
            content: i,
            buttons: [{
              text: "取消",
              type: "default",
              success: function() {
                e.setData({
                  "dialog.open": !1
                })
              }
            }, {
              text: "确认",
              type: "primary",
              success: function() {
                e.setData({
                  "dialog.open": !1
                }), "insuranceDetail" === e.data.from ? e.reReportLogisticsInfo() : e.uploadLogisticsInfo()
              }
            }]
          }
        })
      }
    },
    searchKeyWorldClear: function() {
      this.setData({
        filterList: this.data.deliveryList
      })
    },
    searchInputBlur: function(e) {
      var t = e.detail.value,
        r = this._trim(t);
      if (r) {
        var a = this.data.deliveryList.filter((function(e) {
          return e.deliveryName.indexOf(r) > -1
        }));
        this.setData({
          filterList: a
        })
      }
    },
    selectCompanyChange: function(e) {
      var t = e.detail.value;
      if (t) {
        var r = this.data.deliveryList.filter((function(e) {
          return e.deliveryId === t
        }));
        r && r.length > 0 && this.setData({
          deliveryId: t,
          deliveryName: r[0].deliveryName
        })
      }
      this._checkCanSubmit()
    },
    uploadLogisticsInfo: function() {
      return e(this, void 0, void 0, (function() {
        var e, i, n;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              this.setData({
                canSubmit: !1
              }), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), e = {
                orderId: this.data.orderId,
                waybillId: this.data.waybillId,
                deliveryId: this.data.deliveryId,
                realWxaproductAppid: this.data.realAppid
              }, [4, r.default.uploadLogisticsInfo(e)];
            case 2:
              if (i = t.sent(), this.setData({
                  canSubmit: !1
                }), 0 !== i.baseResp.errcode) throw wx.showToast({
                title: "提交物流信息失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "uploadLogisticsInfoError",
                key: "errcode",
                err_code: i.baseResp.errcode,
                detail: i
              }), a.reporter.send(), new Error(i.baseResp.errmsg);
              return console.log("uploadLogisticsInfo", i), wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 2e3
              }), wx.navigateBack(), [3, 4];
            case 3:
              return n = t.sent(), wx.showToast({
                title: "提交物流信息失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "uploadLogisticsInfoError",
                key: "catchError",
                detail: {
                  errcode: n
                }
              }), a.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    reReportLogisticsInfo: function() {
      return e(this, void 0, void 0, (function() {
        var e, i, o;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              this.setData({
                canSubmit: !1
              }), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), e = {
                orderId: this.data.orderId,
                refundId: this.data.waybillId,
                refundCompany: this.data.deliveryId
              }, [4, r.default.reReportInsurance(e)];
            case 2:
              if (i = t.sent(), this.setData({
                  canSubmit: !1
                }), 0 !== i.baseResp.errcode) throw wx.showToast({
                title: "提交物流信息失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "reReportLogisticsInfoError",
                key: "errcode",
                page: n.default.getPath()[1],
                detail: i
              }), a.reporter.send(), new Error(i.baseResp.errmsg);
              return console.log("uploadLogisticsInfo", i), wx.showToast({
                title: "提交成功",
                icon: "none",
                duration: 2e3
              }), wx.navigateBack(), [3, 4];
            case 3:
              return o = t.sent(), wx.showToast({
                title: "提交物流信息失败，请稍后重试",
                icon: "none",
                duration: 2e3
              }), a.reporter.addReport({
                event_name: "reReportLogisticsInfoError",
                key: "catchError",
                page: n.default.getPath()[1],
                detail: {
                  errcode: o
                }
              }), a.reporter.send(), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    },
    _checkCanSubmit: function() {
      var e = !1;
      this.data.waybillId.length > 2 && this.data.deliveryId.length > 0 && (e = !0), this.setData({
        canSubmit: e
      })
    },
    _trim: function(e) {
      return e.replace(/\s+/g, "")
    }
  }
});
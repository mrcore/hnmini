require("../../@babel/runtime/helpers/Arrayincludes");
var t, e = (t = function(e, r) {
    return (t = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(t, e) {
        t.__proto__ = e
      } || function(t, e) {
        for (var r in e) e.hasOwnProperty(r) && (t[r] = e[r])
      })(e, r)
  }, function(e, r) {
    function o() {
      this.constructor = e
    }
    t(e, r), e.prototype = null === r ? Object.create(r) : (o.prototype = r.prototype, new o)
  }),
  r = function(t, e, r, o) {
    return new(r || (r = Promise))((function(n, a) {
      function i(t) {
        try {
          u(o.next(t))
        } catch (t) {
          a(t)
        }
      }

      function s(t) {
        try {
          u(o.throw(t))
        } catch (t) {
          a(t)
        }
      }

      function u(t) {
        var e;
        t.done ? n(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
          t(e)
        }))).then(i, s)
      }
      u((o = o.apply(t, e || [])).next())
    }))
  },
  o = function(t, e) {
    var r, o, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (r) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (r = 1, o && (n = 2 & a[0] ? o.return : a[0] ? o.throw || ((n = o.return) && n.call(o), 0) : o.next) && !(n = n.call(o, a[1])).done) return n;
            switch (o = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = e.call(t, i)
          } catch (t) {
            a = [6, t], o = 0
          } finally {
            r = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("./refundStatusCode"),
  a = require("../order/orderBaseVM"),
  i = require("../../libs/format"),
  s = require("../../libs/request/base/requestPassKey"),
  u = function(t) {
    function a() {
      var e = null !== t && t.apply(this, arguments) || this;
      return e.isError = !1, e.businessAddress = {}, e
    }
    return e(a, t), a.prototype.getRefundDetailView = function(t, e) {
      var r, o, a, s, u, c, l, d, f, p, T, S = 0;
      S = "order" === e ? 0 : "list" === e ? 1 : 2, "0" === t.complaintOrderId && (t.complaintOrderId = "");
      var y = t,
        _ = t.status,
        m = t.newStatus ? t.newStatus : "",
        h = 1 === (null === (r = null == t ? void 0 : t.merchantUploadInfo) || void 0 === r ? void 0 : r.offlineRefundSucc) || !!(null === (a = null === (o = null == t ? void 0 : t.merchantUploadInfo) || void 0 === o ? void 0 : o.refundCertificates) || void 0 === a ? void 0 : a.length),
        E = [13, 14].includes(_);
      if (y.createTimeShortText = t.createTime ? this._dateTimeFormat(t.createTime, !0) : "时间展示异常", y.createTimeText = t.createTime ? this._dateTimeFormat(t.createTime) : "时间展示异常", y.updateTimeText = t.updateTime ? this._dateTimeFormat(t.updateTime) : "", y.statusText = t.status ? this._translateStatus(_, S) : "", y.statusTextInList = t.status ? n.StatusTextInList[_] : "", y.allowOperateBtns = this._getAllowOperateBtns(_, m, t.complaintOrderId, t.productInfo), y.refundType = n.TypeText[t.type], y.amountText = (null === (s = t.refundInfo) || void 0 === s ? void 0 : s.amount) ? i.normalizedPrice(null === (u = t.refundInfo) || void 0 === u ? void 0 : u.amount) : "金额异常", y.receiveProductText = 1 === (null === (c = t.details) || void 0 === c ? void 0 : c.receiveProduct) ? "已收到货" : "未收到货", y.receiveProduct = null === (l = t.details) || void 0 === l ? void 0 : l.receiveProduct, y.reasonText = t.reason ? n.ReasonText[t.reason] : "原因展示异常", y.showProcess = this._checkShowProcess(_), y.isOfflineRefund = h && E, console.log("===================================="), console.log("getRefundDetailView123", {
          status: _,
          viewType: S,
          statusText: y.statusText,
          statusTextInList: y.statusTextInList
        }), console.log("===================================="), y.newStatusTxt = t.complaintOrderId && m ? this._translateStatus(m, S) : "", y.newStatusBtns = m ? n.StatusBtns[m] : [], y.complaintHistory && y.complaintHistory.length && this._translateComplaintHistory(y.complaintHistory), null === (d = t.productInfo) || void 0 === d ? void 0 : d.afterSaleProductInfos) {
        var R = null === (f = t.productInfo) || void 0 === f ? void 0 : f.afterSaleProductInfos;
        R.orderProductInfo && (y.refundProductInfo = this._processProduct(R.orderProductInfo))
      }
      return y.cancelTimeText = (null === (p = t.details) || void 0 === p ? void 0 : p.cancelTime) ? this._dateTimeFormat(null === (T = t.details) || void 0 === T ? void 0 : T.cancelTime) : "", y.orderExtInfo = this._processOrderExtInfo(_), y
    }, a.prototype._translateComplaintHistory = function(t) {
      var e = this;
      t.forEach((function(t) {
        if (1 === t.itemType || 50 === t.itemType) {
          var r = n.TypeText[t.afterSaleType],
            o = n.ReasonText[t.afterSaleReason];
          t.refunTxt = r + "-" + o
        } [1, 2, 3, 7, 8, 50].includes(t.itemType) ? t.showType = 1 : t.showType = 2, t.itemTypeTxt = t.itemType ? n.complaintHistoryType[t.itemType] : "未知状态", t.timeTxt = t.time ? e._dateTimeFormat(t.time) : "时间展示异常"
      }))
    }, a.prototype._translateStatus = function(t, e) {
      var r = n.StatusText[t];
      return "[object Array]" === Object.prototype.toString.call(r) ? r[e] : r || ""
    }, a.prototype._processImgs = function(t) {
      return r(this, void 0, void 0, (function() {
        var e;
        return o(this, (function(r) {
          switch (r.label) {
            case 0:
              return [4, s.getUrlPassKey()];
            case 1:
              return e = r.sent(), t.forEach((function(t) {
                t.url += "&" + e
              })), [2]
          }
        }))
      }))
    }, a.prototype._processOrderExtInfo = function(t) {
      var e = {
        statusText: "",
        canRefund: !1
      };
      return t === n.Status.MERCHANT_REFUND_SUCCESS || t === n.Status.MERCHANT_RETURN_SUCCESS ? (e.statusText = n.StatusText[t], e) : this._checkIsFinish(t) ? (e.canRefund = !0, e) : (e.statusText = "退款中", e)
    }, a.prototype._checkIsFinish = function(t) {
      return t === n.Status.USER_CANCELD || t === n.Status.MERCHANT_REJECT_REFUND || t === n.Status.MERCHANT_REJECT_RETURN || t === n.Status.RETURN_CLOSED || t === n.Status.MERCHANT_REFUND_SUCCESS || t === n.Status.MERCHANT_RETURN_SUCCESS
    }, a.prototype._checkShowProcess = function(t) {
      return t === n.Status.MERCHANT_PROCESSING || t === n.Status.USER_WAIT_RETURN || t === n.Status.PLATFORM_REFUNDING || t === n.Status.PLATFORM_REFUND_FAIL || t === n.Status.MERCHANT_REFUND_SUCCESS || t === n.Status.MERCHANT_RETURN_SUCCESS
    }, a.prototype._getAllowOperateBtns = function(t, e, r, o) {
      var a = {
        cancel: 0,
        modify: 0,
        reApply: 0,
        complaint: 0,
        delete: 0
      };
      return r && e && -1 === [4, 5, 102].indexOf(e) ? a : t ? (this._checkIsFinish(t) && (a.delete = 1, a.reApply = 1), t === n.Status.MERCHANT_PROCESSING && (a.cancel = 1, a.modify = 1), t === n.Status.USER_WAIT_RETURN && (a.cancel = 1), t !== n.Status.MERCHANT_REJECT_REFUND && t !== n.Status.MERCHANT_REJECT_RETURN || (a.modify = 1), o && !o.canAfterSale && a.modify && (console.log("商品不能发起售后"), a.modify = 0), a) : a
    }, a
  }(a.default);
exports.default = u;
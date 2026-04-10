var e = function(e, l, o, n) {
    return new(o || (o = Promise))((function(i, t) {
      function d(e) {
        try {
          r(n.next(e))
        } catch (e) {
          t(e)
        }
      }

      function u(e) {
        try {
          r(n.throw(e))
        } catch (e) {
          t(e)
        }
      }

      function r(e) {
        var l;
        e.done ? i(e.value) : (l = e.value, l instanceof o ? l : new o((function(e) {
          e(l)
        }))).then(d, u)
      }
      r((n = n.apply(e, l || [])).next())
    }))
  },
  l = function(e, l) {
    var o, n, i, t, d = {
      label: 0,
      sent: function() {
        if (1 & i[0]) throw i[1];
        return i[1]
      },
      trys: [],
      ops: []
    };
    return t = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (t[Symbol.iterator] = function() {
      return this
    }), t;

    function u(t) {
      return function(u) {
        return function(t) {
          if (o) throw new TypeError("Generator is already executing.");
          for (; d;) try {
            if (o = 1, n && (i = 2 & t[0] ? n.return : t[0] ? n.throw || ((i = n.return) && i.call(n), 0) : n.next) && !(i = i.call(n, t[1])).done) return i;
            switch (n = 0, i && (t = [2 & t[0], i.value]), t[0]) {
              case 0:
              case 1:
                i = t;
                break;
              case 4:
                return d.label++, {
                  value: t[1],
                  done: !1
                };
              case 5:
                d.label++, n = t[1], t = [0];
                continue;
              case 7:
                t = d.ops.pop(), d.trys.pop();
                continue;
              default:
                if (!(i = d.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== t[0] && 2 !== t[0])) {
                  d = 0;
                  continue
                }
                if (3 === t[0] && (!i || t[1] > i[0] && t[1] < i[3])) {
                  d.label = t[1];
                  break
                }
                if (6 === t[0] && d.label < i[1]) {
                  d.label = i[1], i = t;
                  break
                }
                if (i && d.label < i[2]) {
                  d.label = i[2], d.ops.push(t);
                  break
                }
                i[2] && d.ops.pop(), d.trys.pop();
                continue
            }
            t = l.call(e, d)
          } catch (e) {
            t = [6, e], n = 0
          } finally {
            o = i = 0
          }
          if (5 & t[0]) throw t[1];
          return {
            value: t[0] ? t[1] : void 0,
            done: !0
          }
        }([t, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.formatRefundHistoryResp = exports.AfterSaleMap = void 0;
var o, n = require("../../common/utils/format");
! function(e) {
  e[e.AFTERSALESTATUS_INVALID = 0] = "AFTERSALESTATUS_INVALID", e[e.USER_CANCELD = 1] = "USER_CANCELD", e[e.MERCHANT_PROCESSING = 2] = "MERCHANT_PROCESSING", e[e.MERCHANT_OVERDUE_PROCESS = 3] = "MERCHANT_OVERDUE_PROCESS", e[e.MERCHANT_REJECT_REFUND = 4] = "MERCHANT_REJECT_REFUND", e[e.MERCHANT_REJECT_RETURN = 5] = "MERCHANT_REJECT_RETURN", e[e.USER_WAIT_RETURN = 6] = "USER_WAIT_RETURN", e[e.RETURN_CLOSED = 7] = "RETURN_CLOSED", e[e.MERCHANT_WAIT_RECEIPT = 8] = "MERCHANT_WAIT_RECEIPT", e[e.MERCHANT_OVERDUE_RECEIPT = 9] = "MERCHANT_OVERDUE_RECEIPT", e[e.MERCHANT_RECEIVED = 10] = "MERCHANT_RECEIVED", e[e.MERCHANT_REFUNDING = 11] = "MERCHANT_REFUNDING", e[e.MERCHANT_OVERDUE_REFUND = 12] = "MERCHANT_OVERDUE_REFUND", e[e.MERCHANT_REFUND_SUCCESS = 13] = "MERCHANT_REFUND_SUCCESS", e[e.MERCHANT_RETURN_SUCCESS = 14] = "MERCHANT_RETURN_SUCCESS", e[e.PLATFORM_REFUNDING = 15] = "PLATFORM_REFUNDING", e[e.PLATFORM_REFUND_FAIL = 16] = "PLATFORM_REFUND_FAIL", e[e.USER_WAIT_CONFIRM = 17] = "USER_WAIT_CONFIRM"
}(o || (o = {})), exports.AfterSaleMap = {
  1: "买家取消售后，交易正常进行",
  2: "买家发起售后，待商家处理",
  3: "商家逾期未处理",
  4: "商家拒绝售后申请",
  5: "商家拒绝退货退款",
  6: ["商家已同意申请，待买家退货", "", "根据纠纷调解结果，同意买家售后申请，待买家退货", "商家超时未处理，默认同意申请，待买家退货"],
  7: "买家超时未退货，售后关闭",
  8: "买家已寄出退货商品，待商家收货",
  9: "商家逾期未上传线下退款凭证",
  10: "商家已收货",
  11: "商家退款中",
  12: "商家逾期未退款",
  13: ["售后完成", "买家已确认退款凭证真实，售后完成", "平台客服判定，售后完成", "买家未对退款凭证提出异议，售后完成"],
  14: ["售后完成", "买家已确认退款凭证真实，售后完成", "平台客服判定，售后完成", "买家未在规定时间内对退款凭证提出异议，售后完成"],
  15: ["商家已同意退款，平台执行线上退款中", "", "平台执行线上退款中", "商家超时未处理，默认同意退款，平台执行线上退款中"],
  16: "平台线上退款失败，请商家通过线下退款并上传凭证",
  17: "商家已上传退款凭证，请买家尽快确认",
  18: "商家打款失败",
  19: "平台判定商家无责，售后关闭"
};
var i, t = {
  0: "全部",
  1: "拍错/多拍",
  2: "不想要了",
  3: "无快递信息",
  4: "包裹为空",
  5: "已拒签包裹",
  6: "快递长时间未送达",
  7: "与商品描述不符",
  8: "质量问题",
  9: "卖家发错货",
  10: "三无产品",
  11: "假冒产品",
  12: "其他"
};
! function(e) {
  e[e.OperType_Merchant = 1] = "OperType_Merchant", e[e.OperType_Customer = 2] = "OperType_Customer", e[e.OperType_Platform = 3] = "OperType_Platform", e[e.OperType_System = 4] = "OperType_System"
}(i || (i = {})), exports.formatRefundHistoryResp = function(d) {
  return e(void 0, void 0, void 0, (function() {
    var e, u, r, v, a, s, E, R, f, c, p, T, N, _, C, A, I, S, M, U, m, y, D, H, b, O, F, h, x, P, g, L, w, k, V, G, W, J, j, Y, q, z, B, K, Q, X, Z, $, ee, le, oe, ne, ie, te, de, ue, re, ve, ae, se, Ee, Re, fe, ce, pe;
    return l(this, (function(l) {
      for (e = [], u = [], r = 0; r < d.length; r++) v = d[r], a = null === (T = null == v ? void 0 : v.details) || void 0 === T ? void 0 : T.operInfo, s = "string" == typeof(null === exports.AfterSaleMap || void 0 === exports.AfterSaleMap ? void 0 : exports.AfterSaleMap[null == v ? void 0 : v.status]) ? null === exports.AfterSaleMap || void 0 === exports.AfterSaleMap ? void 0 : exports.AfterSaleMap[null == v ? void 0 : v.status] : null === (N = null === exports.AfterSaleMap || void 0 === exports.AfterSaleMap ? void 0 : exports.AfterSaleMap[null == v ? void 0 : v.status]) || void 0 === N ? void 0 : N[(null == a ? void 0 : a.operType) - 1 || 0], console.log("history", null == v ? void 0 : v.status, null === exports.AfterSaleMap || void 0 === exports.AfterSaleMap ? void 0 : exports.AfterSaleMap[null == v ? void 0 : v.status], null == a ? void 0 : a.operType), (null == v ? void 0 : v.status) === o.MERCHANT_PROCESSING && (0 === r ? s = "买家发起售后，待商家处理" : (E = d[r - 1].status, R = E === o.MERCHANT_REJECT_REFUND || E === o.MERCHANT_REJECT_RETURN, s = R ? "买家已修改申请，待商家处理" : "买家修改售后申请，待商家处理")), (null == a ? void 0 : a.operType) === i.OperType_Merchant && u.push({
        idx: r,
        operUin: a.operUin
      }), f = {
        title: s,
        time: v.updateTime,
        details: {
          type: "REFUND" === v.type ? "退款" : "退货退款",
          reason: (null == t ? void 0 : t[null == v ? void 0 : v.reason]) || "",
          content: (null === (_ = null == v ? void 0 : v.details) || void 0 === _ ? void 0 : _.desc) || "",
          imgs: (null === (A = null === (C = null == v ? void 0 : v.details) || void 0 === C ? void 0 : C.proveImgs) || void 0 === A ? void 0 : A.length) ? null === (S = null === (I = null == v ? void 0 : v.details) || void 0 === I ? void 0 : I.proveImgs) || void 0 === S ? void 0 : S.map((function(e) {
            return e.ticketUrl
          })) : "",
          telNumber: (null === (M = null == v ? void 0 : v.details) || void 0 === M ? void 0 : M.telNumber) || "",
          refundInfo: {
            amount: (null === (m = null === (U = null == v ? void 0 : v.refundResp) || void 0 === U ? void 0 : U.amount) || void 0 === m ? void 0 : m.refund) || "",
            isOffline: (null === (y = null == v ? void 0 : v.refundResp) || void 0 === y ? void 0 : y.code) && "success" !== (null == v ? void 0 : v.refundResp.code),
            content: null === (D = null == v ? void 0 : v.refundResp) || void 0 === D ? void 0 : D.userReceivedAccount,
            message: null === (H = null == v ? void 0 : v.refundResp) || void 0 === H ? void 0 : H.message
          },
          returnInfo: {
            address: [(null === (O = null === (b = null == v ? void 0 : v.returnInfo) || void 0 === b ? void 0 : b.addressInfo) || void 0 === O ? void 0 : O.provinceName) || "", (null === (h = null === (F = null == v ? void 0 : v.returnInfo) || void 0 === F ? void 0 : F.addressInfo) || void 0 === h ? void 0 : h.cityName) || "", (null === (P = null === (x = null == v ? void 0 : v.returnInfo) || void 0 === x ? void 0 : x.addressInfo) || void 0 === P ? void 0 : P.countyName) || "", (null === (L = null === (g = null == v ? void 0 : v.returnInfo) || void 0 === g ? void 0 : g.addressInfo) || void 0 === L ? void 0 : L.detailInfo) || ""].join(" "),
            receiverName: (null === (k = null === (w = null == v ? void 0 : v.returnInfo) || void 0 === w ? void 0 : w.addressInfo) || void 0 === k ? void 0 : k.userName) || "",
            receiverTelNumber: (null === (G = null === (V = null == v ? void 0 : v.returnInfo) || void 0 === V ? void 0 : V.addressInfo) || void 0 === G ? void 0 : G.telNumber) || "",
            waybillId: (null === (W = null == v ? void 0 : v.returnInfo) || void 0 === W ? void 0 : W.waybillId) || "",
            deliveryName: (null === (J = null == v ? void 0 : v.returnInfo) || void 0 === J ? void 0 : J.deliveryName) || ""
          },
          refundCertificate: {
            url: (null === (j = null == v ? void 0 : v.merchantUploadInfo) || void 0 === j ? void 0 : j.refundCertificateUrls) || [],
            desc: (null === (Y = null == v ? void 0 : v.merchantUploadInfo) || void 0 === Y ? void 0 : Y.desc) || ""
          },
          rejectReason: (null === (q = null == v ? void 0 : v.merchantUploadInfo) || void 0 === q ? void 0 : q.rejectReason) || "",
          operType: null === (B = null === (z = null == v ? void 0 : v.details) || void 0 === z ? void 0 : z.operInfo) || void 0 === B ? void 0 : B.operType
        },
        status: null == v ? void 0 : v.status,
        isRefund: !0
      }, c = {
        title: (null == f ? void 0 : f.title) || "",
        subTitle: "",
        block: [],
        tips: (Te = f.time, n.formatDate(new Date(1e3 * Te), "YYYY-MM-DD HH:II"))
      }, (null == f ? void 0 : f.status) === o.MERCHANT_PROCESSING ? c.block = [{
        title: "售后类型",
        content: (null === (K = null == f ? void 0 : f.details) || void 0 === K ? void 0 : K.type) || ""
      }, {
        title: "售后原因",
        content: (null === (Q = null == f ? void 0 : f.details) || void 0 === Q ? void 0 : Q.reason) || ""
      }, {
        title: "具体描述",
        desc: null === (X = null == f ? void 0 : f.details) || void 0 === X ? void 0 : X.content,
        content: null === (Z = null == f ? void 0 : f.details) || void 0 === Z ? void 0 : Z.imgs,
        type: "img"
      }, {
        title: "联系电话",
        content: null === ($ = null == f ? void 0 : f.details) || void 0 === $ ? void 0 : $.telNumber
      }] : (null == f ? void 0 : f.status) === o.MERCHANT_REJECT_REFUND || (null == f ? void 0 : f.status) === o.MERCHANT_REJECT_RETURN ? c.block = [{
        title: "拒绝原因",
        content: null === (ee = null == f ? void 0 : f.details) || void 0 === ee ? void 0 : ee.rejectReason
      }] : (null == f ? void 0 : f.status) === o.USER_WAIT_RETURN ? (p = null === (le = null == f ? void 0 : f.details) || void 0 === le ? void 0 : le.returnInfo, c.block = [{
        title: "退货地址",
        content: ((null == p ? void 0 : p.address) || "") + ((null == p ? void 0 : p.receiverName) ? " " + (null == p ? void 0 : p.receiverName) : "") + ((null == p ? void 0 : p.receiverTelNumber) ? " " + (null == p ? void 0 : p.receiverTelNumber) : "")
      }]) : (null == f ? void 0 : f.status) === o.MERCHANT_WAIT_RECEIPT ? c.block = [{
        title: "物流公司",
        content: null === (ne = null === (oe = null == f ? void 0 : f.details) || void 0 === oe ? void 0 : oe.returnInfo) || void 0 === ne ? void 0 : ne.deliveryName
      }, {
        title: "物流单号",
        content: null === (te = null === (ie = null == f ? void 0 : f.details) || void 0 === ie ? void 0 : ie.returnInfo) || void 0 === te ? void 0 : te.waybillId
      }] : (null == f ? void 0 : f.status) === o.MERCHANT_REFUND_SUCCESS || (null == f ? void 0 : f.status) === o.MERCHANT_RETURN_SUCCESS ? c.block = [{
        title: "退款金额",
        content: (null === (de = null == f ? void 0 : f.details) || void 0 === de ? void 0 : de.refundInfo.isOffline) ? "商家线下打款" : (null === (re = null === (ue = null == f ? void 0 : f.details) || void 0 === ue ? void 0 : ue.refundInfo) || void 0 === re ? void 0 : re.amount) ? "¥" + n.formatPrice(null === (ae = null === (ve = null == f ? void 0 : f.details) || void 0 === ve ? void 0 : ve.refundInfo) || void 0 === ae ? void 0 : ae.amount) : ""
      }, {
        title: "钱款去向",
        content: null === (Ee = null === (se = null == f ? void 0 : f.details) || void 0 === se ? void 0 : se.refundInfo) || void 0 === Ee ? void 0 : Ee.content
      }] : (null == f ? void 0 : f.status) === o.PLATFORM_REFUND_FAIL ? c.block = [{
        title: "失败原因",
        content: (null === (fe = null === (Re = null == f ? void 0 : f.details) || void 0 === Re ? void 0 : Re.refundInfo) || void 0 === fe ? void 0 : fe.message) || "平台退款失败"
      }] : (null == f ? void 0 : f.status) === o.USER_WAIT_CONFIRM && (c.block = [{
        title: "退款凭证",
        type: "img",
        desc: null === (ce = null == f ? void 0 : f.details) || void 0 === ce ? void 0 : ce.refundCertificate.desc,
        content: null === (pe = null == f ? void 0 : f.details) || void 0 === pe ? void 0 : pe.refundCertificate.url
      }]), e.push(c);
      var Te;
      return [2, e.reverse()]
    }))
  }))
};
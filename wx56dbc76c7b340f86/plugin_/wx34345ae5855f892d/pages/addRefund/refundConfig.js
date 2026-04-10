Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.RefundType = exports.RefundReason = exports.ReturnReason = exports.ReceiveStatus = void 0, exports.ReceiveStatus = [{
  id: 1,
  text: "未收到货品"
}, {
  id: 2,
  text: "已收到货品"
}];
var e = 1,
  t = 2,
  d = 3,
  x = 4,
  i = 5,
  s = 6,
  o = 7,
  r = 8,
  p = 9,
  R = 10,
  n = 11,
  u = 12,
  a = [];
a[e] = "拍错/多拍", a[t] = "不想要了", a[d] = "无快递信息", a[x] = "包裹为空", a[i] = "已拒签包裹", a[s] = "快递长时间未送达", a[o] = "与商品描述不符", a[r] = "质量问题", a[p] = "卖家发错货", a[R] = "三无产品", a[n] = "假冒产品", a[u] = "其他", exports.ReturnReason = [{
  id: t,
  text: a[t]
}, {
  id: e,
  text: a[e]
}, {
  id: o,
  text: a[o]
}, {
  id: r,
  text: a[r]
}, {
  id: p,
  text: a[p]
}, {
  id: R,
  text: a[R]
}, {
  id: n,
  text: a[n]
}, {
  id: u,
  text: a[u]
}], exports.RefundReason = [{
  id: t,
  text: a[t]
}, {
  id: d,
  text: a[d]
}, {
  id: x,
  text: a[x]
}, {
  id: i,
  text: a[i]
}, {
  id: s,
  text: a[s]
}, {
  id: u,
  text: a[u]
}], exports.RefundType = [{
  id: 1,
  text: "仅退款",
  desc: "没收到货或与商家协商不用退货"
}, {
  id: 2,
  text: "退货退款",
  desc: "已收到货，需要退货给商家才能退款"
}];
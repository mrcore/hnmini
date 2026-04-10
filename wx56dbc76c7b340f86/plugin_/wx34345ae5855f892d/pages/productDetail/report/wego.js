var r = require("../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.reportGetProductWithAmsId = exports.reportGetProductWithNoSku = exports.reportGoodsIllegal = exports.reportGetProductError104000 = exports.reportSubscribeSnapUpError = exports.reportUpShoppingCartError = exports.reportProductInitError = exports.reportGetProductError = exports.reportReportGuideTicket = exports.reportShareAppMessageError = exports.reportProductDetailEndCgiTime = exports.reportProductDetailFMP = exports.reportGetExpressFeeDetailExcpition = exports.reportGetExpressFeeDetailError = exports.reportChooseAddressForPluginFail = exports.reportChooseAddressDirectlyFail = exports.reportGetSupportedShippingMethodsCatch = exports.reportGetSupportedShippingMethodsError = exports.reportProductIdError = exports.reportProductIdGuideTicket = exports.reportProductSkuError = exports.reportSplitProductSku = void 0;
var e = require("../../../libs/reporter");
exports.reportSplitProductSku = function(r, t, o, p) {
  e.reporterExtra.addReport({
    event_name: "ProductSku_split",
    key: "" + o,
    usedtime: r,
    ext_key: "" + p,
    detail: t
  }), e.reporterExtra.send()
}, exports.reportProductSkuError = function(r, t) {
  e.reporter.addReport({
    event_name: "GetProductSkuError",
    detail: "sku为：" + r + "，返回结果为：" + t
  }), e.reporter.send()
}, exports.reportProductIdGuideTicket = function(r) {
  e.reporter.addReport({
    event_name: "productId_guide_ticket",
    key: "" + r.ticket,
    page: "detail",
    detail: {
      data: {
        query: r
      }
    }
  }), e.reporter.send()
}, exports.reportProductIdError = function(r, t) {
  var o = r.isDecoration ? "initDecorationProdDetailError" : "initProductDetailError";
  e.reporter.addReport({
    event_name: "productId_error",
    key: "catchError",
    ext_key: "" + t.productId,
    ext_key2: o,
    detail: {
      data: {
        query: t
      }
    }
  }), e.reporter.send()
}, exports.reportGetSupportedShippingMethodsError = function(r) {
  var t;
  e.reporter.addReport({
    event_name: "getSupportedShippingMethodsError",
    key: "errcode",
    err_code: null === (t = null == r ? void 0 : r.baseResp) || void 0 === t ? void 0 : t.errcode,
    detail: {
      data: null == r ? void 0 : r.baseResp
    }
  }), e.reporter.send()
}, exports.reportGetSupportedShippingMethodsCatch = function(r) {
  e.reporter.addReport({
    event_name: "getSupportedShippingMethodsCatch",
    key: "catchError",
    detail: {
      error: r
    }
  }), e.reporter.send()
}, exports.reportChooseAddressDirectlyFail = function(r, t) {
  e.reporter.addReport({
    event_name: "chooseAddressDirectlyFail",
    key: t,
    detail: r
  }), e.reporter.send()
}, exports.reportChooseAddressForPluginFail = function(r) {
  e.reporter.addReport({
    event_name: "chooseAddressForPluginFail",
    key: "apiFail",
    detail: r
  }), e.reporter.send()
}, exports.reportGetExpressFeeDetailError = function(r, t, o) {
  e.reporter.addReport({
    event_name: "getExpressFeeDetailError",
    key: t,
    err_code: r.baseResp.errcode,
    detail: {
      productId: o,
      err: r.baseResp
    }
  }), e.reporter.send()
}, exports.reportGetExpressFeeDetailExcpition = function(r) {
  e.reporter.addReport({
    event_name: "getExpressFeeDetailExcpition",
    key: "catchError",
    err_code: r,
    detail: {
      data: r
    }
  }), e.reporter.send()
}, exports.reportProductDetailFMP = function(r) {
  var t = Date.now() - r;
  t % 4 == 0 && (e.reporterExtra.addReport({
    event_name: "productDetail_FMP",
    key: "performance",
    usedtime: t,
    detail: {
      costTime: t + "ms"
    }
  }), e.reporterExtra.send())
}, exports.reportProductDetailEndCgiTime = function(r) {
  var t = Date.now() - r;
  t % 4 == 0 && (e.reporterExtra.addReport({
    event_name: "productDetail_endCgiTime",
    key: "performance",
    usedtime: t,
    detail: {
      costTime: t + "ms"
    }
  }), e.reporterExtra.send())
}, exports.reportShareAppMessageError = function(r) {
  e.reporter.addReport({
    event_name: "shareAppMessageError",
    key: "catchError",
    detail: {
      data: r
    }
  }), e.reporter.send()
}, exports.reportReportGuideTicket = function(r, t) {
  e.reporter.addReport({
    event_name: "reportGuideTicket",
    key: "productDetail",
    detail: {
      data: {
        ticket: r,
        resp: t
      }
    }
  }), e.reporter.send()
}, exports.reportGetProductError = function(r, t, o) {
  var p = o.isDecoration ? "decorationGetProductError" : "getProductError";
  e.reporter.addReport({
    event_name: p,
    key: "catchError",
    err_code: t.errcode,
    detail: {
      productId: r,
      errcode: t.errcode,
      res: JSON.stringify(t)
    }
  }), e.reporter.send()
}, exports.reportProductInitError = function(t, o) {
  e.reporter.addReport({
    event_name: "product_init_error",
    key: "catchError",
    ext_key: "" + t,
    detail: "object" === r(o) ? JSON.stringify(o) : o
  }), e.reporter.send()
}, exports.reportUpShoppingCartError = function(r, t) {
  e.reporter.addReport({
    event_name: "upShoppingCartError",
    key: "errcode",
    err_code: t.errcode,
    detail: {
      query: r,
      errcode: t.errcode
    }
  }), e.reporter.send()
}, exports.reportSubscribeSnapUpError = function(r, t, o) {
  e.reporter.addReport({
    event_name: "subscribeSnapUpError",
    key: "errcode",
    err_code: o.errcode,
    detail: {
      productId: r,
      taskId: t,
      errcode: o.errcode
    }
  }), e.reporter.send()
}, exports.reportGetProductError104000 = function(r, t) {
  e.reporter.addReport({
    event_name: "getProductError104000",
    key: "errcode",
    err_code: t.errcode,
    detail: {
      productId: r,
      errcode: t.errcode
    }
  })
}, exports.reportGoodsIllegal = function(r, t, o, p) {
  void 0 === o && (o = {}), e.reporter.addReport({
    event_name: "goodsIllegal",
    key: t,
    detail: {
      productId: r,
      req: o,
      data: p
    }
  }), e.reporter.send()
}, exports.reportGetProductWithNoSku = function(r, t, o) {
  void 0 === t && (t = {}), void 0 === o && (o = {}), e.reporter.addReport({
    event_name: "product_init_error",
    key: "ProductWithNoSku",
    err_code: t.errcode,
    ext_key2: o.wxproductRegisterType,
    ext_key: "" + r,
    detail2: JSON.stringify(o),
    detail: JSON.stringify(t)
  }), e.reporter.send()
}, exports.reportGetProductWithAmsId = function(r, t) {
  void 0 === t && (t = {}), e.reporter.addReport({
    event_name: "product_init_error",
    key: "ProductWithAmsId",
    ext_key: "" + r,
    detail: JSON.stringify(t)
  }), e.reporter.send()
};
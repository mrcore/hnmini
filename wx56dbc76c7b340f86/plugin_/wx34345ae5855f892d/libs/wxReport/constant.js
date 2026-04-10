var _, A = function() {
  for (var _ = 0, A = 0, E = arguments.length; A < E; A++) _ += arguments[A].length;
  var R = Array(_),
    D = 0;
  for (A = 0; A < E; A++)
    for (var S = arguments[A], T = 0, O = S.length; T < O; T++, D++) R[D] = S[T];
  return R
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var E = {
    WXDATA_EXPOSE_GOODS: "wxdata_expose_goods",
    WXDATA_CLICK_GOODS: "wxdata_click_goods",
    WXDATA_BROWSE_GOODS: "wxdata_browse_goods",
    WXDARA_PURCHASE_GOODS: "wxdata_purchase_goods",
    WXDATA_SUBMIT_ORDER_CONTENT: "wxdata_submit_order_content",
    WXDATA_ORDER_STATUS: "wxdata_order_status",
    WXDATA_REFUND: "wxdata_refund",
    WXDATA_PAGE_SHARE: "wxdata_page_share",
    ASYNC_GEN_PRODUCT_VIDEO: "async_gen_product_video"
  },
  R = {
    SPU_ID: "spu_id",
    SPU_NAME: "spu_name",
    SKU_ID: "sku_id",
    SKU_NAME: "sku_name",
    PRICE_ORIGINAL: "price_original",
    PRICE_CURRENT: "price_current",
    PRIMARY_IMAGE_URL: "primary_image_url",
    SPU_STANDARD_CATG_ID: "spu_standard_catg_id",
    SPU_CATG_FIRST_ID: "spu_catg_first_id",
    SPU_CATG_FIRST_NAME: "spu_catg_first_name",
    SPU_CATG_SECOND_ID: "spu_catg_second_id",
    SPU_CATG_SECOND_NAME: "spu_catg_second_name",
    ORDER_ID: "order_id",
    ORDER_STATUS: "order_status",
    ORDER_AMT: "order_amt",
    PAY_AMT: "pay_amt",
    SKU_COUNT: "sku_count",
    SKU_PAY_AMT: "sku_pay_amt",
    STAY_TIME: "stay_time",
    ACTION_TYPE: "action_type",
    ACTION_NUM: "action_num",
    IS_GOODS_PAGE: "is_goods_page",
    REFUND_ORDER_ID: "refund_order_id",
    REFUND_AMT: "refund_amt",
    SKU_REFUND_AMT: "sku_refund_amt",
    SHARE_TITLE: "share_title",
    SHARE_TO: "share_to",
    SHARE_FROM: "share_from",
    SHARE_IMAGE_URL: "share_image_url",
    WXDATA_APP_TYPE: "wxdata_app_type"
  },
  D = {};
D.BASE_PRODUCT = [R.SPU_ID, R.SPU_NAME, R.SKU_ID, R.SKU_NAME, R.PRICE_ORIGINAL, R.PRICE_CURRENT, R.PRIMARY_IMAGE_URL, R.SPU_STANDARD_CATG_ID, R.SPU_CATG_FIRST_ID, R.SPU_CATG_FIRST_NAME, R.SPU_CATG_SECOND_ID, R.SPU_CATG_SECOND_NAME], D.BASE_ORDER = A(D.BASE_PRODUCT, [R.ORDER_ID, R.ORDER_STATUS, R.ORDER_AMT, R.PAY_AMT, R.SKU_COUNT, R.SKU_PAY_AMT]), D.BASE_REFUND_ORDER = A(D.BASE_PRODUCT, [R.ORDER_ID, R.REFUND_ORDER_ID, R.REFUND_AMT, R.SKU_COUNT, R.SKU_REFUND_AMT]);
var S = {
    BASE_PRODUCT: A(D.BASE_PRODUCT),
    BASE_ORDER: A(D.BASE_ORDER),
    BASE_REFUND_ORDER: A(D.BASE_REFUND_ORDER),
    WXDATA_BROWSE_GOODS: A(D.BASE_PRODUCT, [R.STAY_TIME]),
    WXDARA_PURCHASE_GOODS: A(D.BASE_PRODUCT, [R.ACTION_TYPE, R.ACTION_TYPE, R.IS_GOODS_PAGE]),
    WXDATA_SUBMIT_ORDER_CONTENT: A(D.BASE_PRODUCT, [R.SKU_COUNT, R.IS_GOODS_PAGE]),
    WXDATA_PAGE_SHARE: A(D.BASE_PRODUCT, [R.SHARE_FROM, R.SHARE_IMAGE_URL, R.SHARE_TITLE, R.SHARE_TO])
  },
  T = ((_ = {})["" + E.WXDATA_EXPOSE_GOODS] = S.BASE_PRODUCT, _["" + E.WXDATA_CLICK_GOODS] = S.BASE_PRODUCT, _["" + E.WXDATA_BROWSE_GOODS] = S.WXDATA_BROWSE_GOODS, _["" + E.WXDARA_PURCHASE_GOODS] = S.WXDARA_PURCHASE_GOODS, _["" + E.WXDATA_SUBMIT_ORDER_CONTENT] = S.WXDATA_SUBMIT_ORDER_CONTENT, _["" + E.WXDATA_ORDER_STATUS] = S.BASE_ORDER, _["" + E.WXDATA_REFUND] = S.BASE_REFUND_ORDER, _["" + E.WXDATA_PAGE_SHARE] = S.WXDATA_PAGE_SHARE, _);
Object.keys(T).forEach((function(_) {
  T[_].push(R.WXDATA_APP_TYPE)
})), exports.default = {
  EVENT_NAME: E,
  KEY_NAME: R,
  FILL_TYPE: {
    NUMBER: -1,
    STRING: "-",
    CAT: "-"
  },
  EVENT_DATA: T,
  DATA_BASE: D
};
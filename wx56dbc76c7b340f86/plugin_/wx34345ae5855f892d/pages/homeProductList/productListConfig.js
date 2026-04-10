var _;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.SortTypeString = exports.TabSortType = exports.SortType = void 0, exports.SortType = {
  PRODUCT_SORT_TYPE_PRICE_ASC: 1,
  PRODUCT_SORT_TYPE_PRICE_DESC: 2,
  PRODUCT_SORT_TYPE_TIME_ASC: 3,
  PRODUCT_SORT_TYPE_TIME_DESC: 4,
  PRODUCT_SORT_TYPE_SALES_ASC: 5,
  PRODUCT_SORT_TYPE_SALES_DESC: 6,
  PRODUCT_SORT_TYPE_DEFAULT: 7,
  PRODUCT_SORT_TYPE_EDIT_TIME_DESC: 8,
  PRODUCT_SORT_TYPE_SCORE_ASC: 9,
  PRODUCT_SORT_TYPE_SCORE_DESC: 10,
  PRODUCT_SORT_TYPE_CUSTOM_WEIGHT_ASC: 11,
  PRODUCT_SORT_TYPE_CUSTOM_WEIGHT_DESC: 12
}, exports.TabSortType = {
  0: exports.SortType.PRODUCT_SORT_TYPE_CUSTOM_WEIGHT_DESC,
  1: exports.SortType.PRODUCT_SORT_TYPE_TIME_DESC,
  2: exports.SortType.PRODUCT_SORT_TYPE_SALES_DESC,
  3: exports.SortType.PRODUCT_SORT_TYPE_PRICE_ASC
}, exports.SortTypeString = ((_ = {})["" + exports.SortType.PRODUCT_SORT_TYPE_CUSTOM_WEIGHT_DESC] = "top_tab_default", _["" + exports.SortType.PRODUCT_SORT_TYPE_PRICE_ASC] = "top_tab_increase_price", _["" + exports.SortType.PRODUCT_SORT_TYPE_PRICE_DESC] = "top_tab_decrease", _["" + exports.SortType.PRODUCT_SORT_TYPE_TIME_ASC] = "top_tab_new", _["" + exports.SortType.PRODUCT_SORT_TYPE_TIME_DESC] = "top_tab_new", _["" + exports.SortType.PRODUCT_SORT_TYPE_SALES_ASC] = "top_tab_sale", _["" + exports.SortType.PRODUCT_SORT_TYPE_SALES_DESC] = "top_tab_sale", _);
var _, A, T, I, E, O;
Object.defineProperty(exports, "__esModule", {
    value: !0
  }), exports.GetOrderStatus = exports.GroupCompletedStatus = exports.GroupJoinStatus = exports.CheckPermissonStatus = exports.DiscountType = exports.StepType = void 0,
  function(_) {
    _[_.STEP_TYPE_COUNT = 1] = "STEP_TYPE_COUNT", _[_.STEP_TYPE_PRODUCT_CNT = 2] = "STEP_TYPE_PRODUCT_CNT", _[_.STEP_TYPE_AMOUNT = 3] = "STEP_TYPE_AMOUNT"
  }(_ || (_ = {})), exports.StepType = _,
  function(_) {
    _[_.NUMBER = 1] = "NUMBER", _[_.DISCOUNT = 2] = "DISCOUNT"
  }(A || (A = {})), exports.DiscountType = A,
  function(_) {
    _[_.INIT = 100] = "INIT", _[_.SUC = 101] = "SUC", _[_.FAIL_GET_PEMISSON_DATA_ERROR = 102] = "FAIL_GET_PEMISSON_DATA_ERROR", _[_.FAIL_GET_PEMISSON_DATA_FAIL = 103] = "FAIL_GET_PEMISSON_DATA_FAIL", _[_.FAIL_GET_PEMISSON_DATA_ERROR_OUT_OFF_RANGE = 104] = "FAIL_GET_PEMISSON_DATA_ERROR_OUT_OFF_RANGE", _[_.FAIL_GET_PEMISSON_DATA_TOKEN_NOT_EXIST = 105] = "FAIL_GET_PEMISSON_DATA_TOKEN_NOT_EXIST", _[_.FAIL_NAVI_USER_CANCEL = 110] = "FAIL_NAVI_USER_CANCEL", _[_.FAIL_NAVI_PAY_FAIL = 111] = "FAIL_NAVI_PAY_FAIL", _[_.FAIL_APPLY_FAIL = 112] = "FAIL_APPLY_FAIL", _[_.FAIL_SCORE_TOO_LOW = 113] = "FAIL_SCORE_TOO_LOW"
  }(T || (T = {})), exports.CheckPermissonStatus = T,
  function(_) {
    _[_.INIT = 200] = "INIT", _[_.SUC = 201] = "SUC", _[_.FAIL_GET_DATA_ERROR = 202] = "FAIL_GET_DATA_ERROR", _[_.FAIL_GET_DATA_FAIL = 203] = "FAIL_GET_DATA_FAIL", _[_.FAIL_GET_DATA_ERROR_OUT_OFF_RANGE = 204] = "FAIL_GET_DATA_ERROR_OUT_OFF_RANGE"
  }(I || (I = {})), exports.GroupJoinStatus = I,
  function(_) {
    _[_.INIT = 300] = "INIT", _[_.SUC = 301] = "SUC", _[_.FAIL = 302] = "FAIL"
  }(E || (E = {})), exports.GroupCompletedStatus = E,
  function(_) {
    _[_.INIT = 400] = "INIT", _[_.SUC = 401] = "SUC", _[_.FAIL_GET_DATA_ERROR = 402] = "FAIL_GET_DATA_ERROR", _[_.FAIL_GET_DATA_FAIL = 403] = "FAIL_GET_DATA_FAIL", _[_.FAIL_GET_DATA_ERROR_OUT_OFF_RANGE = 404] = "FAIL_GET_DATA_ERROR_OUT_OFF_RANGE"
  }(O || (O = {})), exports.GetOrderStatus = O;
var _, A, T;
Object.defineProperty(exports, "__esModule", {
    value: !0
  }), exports.JumpStatus = exports.SubmitOrderStatus = exports.GenOrderStatus = void 0,
  function(_) {
    _[_.INIT = 100] = "INIT", _[_.SUC = 101] = "SUC", _[_.FAIL_GET_DATA_ERROR = 102] = "FAIL_GET_DATA_ERROR", _[_.FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE = 103] = "FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE"
  }(_ || (_ = {})), exports.GenOrderStatus = _,
  function(_) {
    _[_.INIT = 200] = "INIT", _[_.SUC = 201] = "SUC", _[_.FAIL_GET_DATA_ERROR = 202] = "FAIL_GET_DATA_ERROR", _[_.FAIL_GET_DATA_FAIL = 203] = "FAIL_GET_DATA_FAIL", _[_.FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE = 204] = "FAIL_GET_DATA_ERRORCODE_OUT_OFF_RANGE"
  }(A || (A = {})), exports.SubmitOrderStatus = A,
  function(_) {
    _[_.INIT = 300] = "INIT", _[_.SUC = 301] = "SUC", _[_.FAIL = 302] = "FAIL"
  }(T || (T = {})), exports.JumpStatus = T;
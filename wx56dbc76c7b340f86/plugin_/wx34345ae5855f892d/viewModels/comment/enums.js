var T, A, a, U;
Object.defineProperty(exports, "__esModule", {
    value: !0
  }),
  function(T) {
    T[T.EVALUATION_STATUS_NONE = 0] = "EVALUATION_STATUS_NONE", T[T.EVALUATION_STATUS_WAIT = 1] = "EVALUATION_STATUS_WAIT", T[T.EVALUATION_STATUS_DONE = 2] = "EVALUATION_STATUS_DONE", T[T.EVALUATION_STATUS_CLOSE = 3] = "EVALUATION_STATUS_CLOSE"
  }(A || (A = {})),
  function(T) {
    T[T.kEvaluationOperationBuyerFirstEvaluation = 1] = "kEvaluationOperationBuyerFirstEvaluation", T[T.kEvaluationOperationBuyerSecondEvaluation = 2] = "kEvaluationOperationBuyerSecondEvaluation", T[T.kEvaluationOperationSellerFirstEvaluation = 3] = "kEvaluationOperationSellerFirstEvaluation", T[T.kEvaluationOperationSellerSecondEvaluation = 4] = "kEvaluationOperationSellerSecondEvaluation"
  }(a || (a = {})),
  function(T) {
    T[T.PRODUCT_EVALUATION_AUDIT_STATUS_WAIT = 1] = "PRODUCT_EVALUATION_AUDIT_STATUS_WAIT", T[T.PRODUCT_EVALUATION_AUDIT_STATUS_FAIL = 2] = "PRODUCT_EVALUATION_AUDIT_STATUS_FAIL", T[T.PRODUCT_EVALUATION_AUDIT_STATUS_SUCC = 3] = "PRODUCT_EVALUATION_AUDIT_STATUS_SUCC"
  }(U || (U = {}));
var t = ((T = {})["" + U.PRODUCT_EVALUATION_AUDIT_STATUS_WAIT] = "审核中", T["" + U.PRODUCT_EVALUATION_AUDIT_STATUS_FAIL] = "审核不通过", T["" + U.PRODUCT_EVALUATION_AUDIT_STATUS_SUCC] = "审核成功", T);
exports.default = {
  enEvaluationStatus: A,
  enEvaluationOperation: a,
  enProductEvaluationAuditStatus: U,
  ProductEvaluationAuditStatus2Text: t
};
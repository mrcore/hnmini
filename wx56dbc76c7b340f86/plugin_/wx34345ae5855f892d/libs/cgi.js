var t = require("../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("./request/base/operateWXData"),
  r = new(function() {
    function r() {
      this.useFakeData = 0, this._seq = 0, this._rejectWrap = function(e) {
        var r = e.reject,
          o = e.method,
          n = e.requestData,
          u = e.seq,
          p = e.reportData,
          a = e.err;
        console.warn("[CGI] RequestWXData Fail", "#" + u, o, n, a, p);
        var f = p.errcode;
        return a && "object" === t(a) ? a.errcode || (a.errcode = f) : a = {
          errcode: f
        }, r(a)
      }
    }
    return r.prototype.getProduct = function(t) {
      return e.default("GetProduct", t)
    }, r.prototype.GetIllegalRecordList = function(t) {
      return e.default("GetIllegalRecordList", t)
    }, r.prototype.GetRecommProduct = function(t) {
      return e.default("GetRecommProduct", t)
    }, r.prototype.batchGetSKUInfo = function(t) {
      return e.default("BatchGetSKUInfo", t)
    }, r.prototype.getShoppingCart = function(t) {
      return e.default("GetShoppingCart", t)
    }, r.prototype.upShoppingCart = function(t) {
      return e.default("UpShoppingCart", t)
    }, r.prototype.scanOrder = function(t) {
      return e.default("ScanOrder", t)
    }, r.prototype.getOrder = function(t) {
      return e.default("GetOrder", t)
    }, r.prototype.getOrderDetail = function(t) {
      return e.default("GetGuaranteeOrderDetail", t)
    }, r.prototype.getOrderRepurchaseCouponInfo = function(t) {
      return e.default("GetOrderRepurchaseCouponInfo", t)
    }, r.prototype.getEvaluationStatus = function(t) {
      return e.default("GetFinderOrderEvaluation", t)
    }, r.prototype.genOrder = function(t) {
      return e.default("GenOrder", t)
    }, r.prototype.submitOrder = function(t) {
      return e.default("SubmitOrder", t)
    }, r.prototype.getUniqueID = function() {
      return e.default("GetUniqueID")
    }, r.prototype.reportGuideTicketClick = function(t) {
      return e.default("ReportGuideTicketClick", t)
    }, r.prototype.payOrder = function(t) {
      return e.default("PayOrder", t)
    }, r.prototype.confirmReceipt = function(t) {
      return e.default("ConfirmReceipt", t)
    }, r.prototype.cancelOrder = function(t) {
      return e.default("CancelOrder", t)
    }, r.prototype.delOrder = function(t) {
      return e.default("DelOrder", t)
    }, r.prototype.genAfterSaleOrder = function(t) {
      return e.default("GenAfterSaleOrder", t)
    }, r.prototype.cancelAfterSaleOrder = function(t) {
      return e.default("CancelAfterSaleOrder", t)
    }, r.prototype.getAfterSaleOrder = function(t) {
      return e.default("GetAfterSaleOrder", t)
    }, r.prototype.updateAfterSaleOrder = function(t) {
      return e.default("UpdateAfterSaleOrder", t)
    }, r.prototype.getAfterSaleHistory = function(t) {
      return e.default("GetAfterSaleHistory", t)
    }, r.prototype.deleteAfterSaleOrder = function(t) {
      return e.default("DeleteAfterSaleOrder", t)
    }, r.prototype.batchGetAfterSaleOrder = function(t) {
      return e.default("BatchGetAfterSaleOrder", t)
    }, r.prototype.uploadLogisticsInfo = function(t) {
      return e.default("UploadLogisticsInfo", t)
    }, r.prototype.reReportInsurance = function(t) {
      return e.default("ReReportInsurance", t)
    }, r.prototype.getAddress = function(t) {
      return e.default("GetAddress", t)
    }, r.prototype.getShopCat = function(t) {
      return e.default("GetShopCat", t)
    }, r.prototype.batchGetSPUInfo = function(t) {
      return e.default("BatchGetSPUInfo", t)
    }, r.prototype.batchGetLiveRooms = function(t) {
      return e.default("BatchGetLiveRooms", t)
    }, r.prototype.getExpressInfo = function(t) {
      return e.default("GetExpressInfo", t)
    }, r.prototype.getKFInfo = function(t) {
      return e.default("GetKFInfo", t)
    }, r.prototype.getMaxAfterSaleAmount = function(t) {
      return e.default("GetMaxAfterSaleAmount", t)
    }, r.prototype.searchProductWithBizUin = function(t) {
      return e.default("SearchProductWithBizUin", t)
    }, r.prototype.searchProduct = function(t) {
      return e.default("SearchProduct", t)
    }, r.prototype.getAllDeliveryCompany = function() {
      return e.default("GetAllDeliveryCompany")
    }, r.prototype.updateAddressInfoOfUserCenter = function(t) {
      return e.default("UpdateAddressInfoOfUserCenter", t)
    }, r.prototype.getShopCoupons = function(t) {
      return e.default("GetShopCoupons", t)
    }, r.prototype.getProductCoupons = function(t) {
      return e.default("BatchGetCouponsByProduct", t)
    }, r.prototype.getUserCoupons = function() {
      return e.default("GetUserCoupons")
    }, r.prototype.getUserCouponById = function(t) {
      return e.default("GetUserCouponByID", t)
    }, r.prototype.getCouponDetail = function(t) {
      return e.default("GetCouponDetail", t)
    }, r.prototype.getCoupon = function(t) {
      return e.default("GetCoupon", t)
    }, r.prototype.receiveCoupon = function(t) {
      return e.default("ReceiveCoupon", t)
    }, r.prototype.ApplyShareID = function(t) {
      return e.default("ApplyShareID", t)
    }, r.prototype.CheckActivityID = function(t) {
      return e.default("CheckActivityID", t)
    }, r.prototype.DecryptData = function(t) {
      return e.default("DecryptData", t)
    }, r.prototype.ReceiveTargetCoupon = function(t) {
      return e.default("ReceiveTargetCoupon", t)
    }, r.prototype.GetTargetCouponDetail = function(t) {
      return e.default("GetTargetCouponDetail", t)
    }, r.prototype.getLuckyCouponDetail = function(t) {
      return e.default("GetLuckyCouponDetail", t)
    }, r.prototype.getReceiveUserInfo = function(t) {
      return e.default("GetReceiveUserInfo", t)
    }, r.prototype.getOptimalShopRepurchaseCoupon = function() {
      return e.default("GetOptimalShopRepurchaseCoupon")
    }, r.prototype.GetOptimalShopNewUserCoupon = function() {
      return e.default("GetOptimalShopNewUserCoupon")
    }, r.prototype.getInsuranceItemStatus = function(t) {
      return e.default("GetInsuranceItemStatus", t)
    }, r.prototype.getStoreWxGroupInfo = function(t) {
      return e.default("GetStoreWxGroupInfo", t)
    }, r.prototype.addComplaint = function(t) {
      return e.default("UserAddComplaint", t)
    }, r.prototype.addAppeal = function(t) {
      return e.default("UserSupplyMaterial", t)
    }, r.prototype.addProof = function(t) {
      return e.default("UserSupplyProof", t)
    }, r.prototype.cancelCompliant = function(t) {
      return e.default("UserCancelComplaint", t)
    }, r.prototype.confirmCertificates = function(t) {
      return e.default("UserConfirmCertificates", t)
    }, r.prototype.asyncRefreshUserPos = function() {
      return e.default("AsyncRefreshUserPos")
    }, r.prototype.getExpressFeeDetail = function(t) {
      return e.default("GetExpressFeeDetail", t)
    }, r.prototype.getInvoiceInfo = function(t) {
      return e.default("GetBuyerInvoiceInfo", t)
    }, r.prototype.updateInvoiceInfo = function(t) {
      return e.default("UpdateInvoiceBuyerInfo", t)
    }, r.prototype.checkInvoiceAuth = function(t) {
      return e.default("CheckInvoiceAuth", t)
    }, r.prototype.getPayScoreStatus = function() {
      return e.default("GetPayScorePermissionsStatus")
    }, r.prototype.subscribeSnapUp = function(t) {
      return e.default("SubscribeSnapUp", t)
    }, r.prototype.getSupportedShippingMethods = function() {
      return e.default("GetSupportedShippingMethods")
    }, r.prototype.getGroupQrCodeInfo = function() {
      return e.default("GetGroupQrCodeInfo")
    }, r.prototype.getShareInfo = function(t) {
      return e.default("GetShareInfo", t)
    }, r.prototype.asyncConvertProductImg = function(t) {
      return e.default("AsyncConvertProductImg", t)
    }, r.prototype.genProductJumpUrl = function(t) {
      return e.default("GenProductJumpUrl", t)
    }, r.prototype.asyncGenProductVideo = function(t) {
      return e.default("AsyncGenProductVideo", t)
    }, r.prototype.getProductVideoResult = function(t) {
      return e.default("GetProductVideoResult", t)
    }, r.prototype.getProductVideoStyle = function(t) {
      return e.default("GetProductVideoStyle", t)
    }, r.prototype.getImgHandler = function(t) {
      return e.default("SyncGet", t)
    }, r.prototype.getCustomerRelationDuration = function() {
      return e.default("GetCustomerRelationDuration")
    }, r.prototype.genTicket = function(t) {
      return e.default("GenTicket", t)
    }, r.prototype.getServerEnv = function() {
      return e.default("GetServerEnv")
    }, r.prototype.genProductPoster = function(t) {
      return e.default("GenProductPoster", t)
    }, r.prototype.GetOfflineTemplate = function() {
      return e.default("GetOfflineTemplate")
    }, r.prototype.GetBillboardsInfo = function() {
      return e.default("GetBillboardsInfo")
    }, r.prototype.getOfflineCouponCodeInfo = function(t) {
      return e.default("GetOfflineCouponCodeInfo", t)
    }, r.prototype.GetGroupBuy = function(t) {
      return e.default("GetGroupBuy", t)
    }, r.prototype.GetUserGroupBuy = function(t) {
      return e.default("GetUserGroupBuy", t)
    }, r.prototype.GetUserGroupBuyList = function(t) {
      return e.default("GetUserGroupBuyList", t)
    }, r.prototype.getMarketPlanList = function(t) {
      return e.default("GetMarketPlanList", t)
    }, r.prototype.getMarketPlanDetail = function(t) {
      return e.default("GetMarketPlanDetail", t)
    }, r.prototype.addShopRecommender = function(t) {
      return e.default("AddShopRecommender", t)
    }, r.prototype.getShopRecommender = function(t) {
      return e.default("GetShopRecommender", t)
    }, r.prototype.getColorInfo = function(t) {
      return e.default("GetColorInfo", t)
    }, r.prototype.getWxaProductOfUser = function(t) {
      return e.default("GetWxaProductOfUser", t)
    }, r.prototype.ParseAddressInfo = function(t) {
      return e.default("ParseAddressInfo", t)
    }, r.prototype.SetC2cOrderAddress = function(t) {
      return e.default("SetC2cOrderAddress", t)
    }, r.prototype.GetC2cOrder = function(t) {
      return e.default("GetC2cOrder", t)
    }, r.prototype.GetC2cPrePayId = function(t) {
      return e.default("GetC2cPrePayId", t)
    }, r.prototype.GetWxaProductCloseTime = function(t) {
      return e.default("GetWxaProductCloseTime", t)
    }, r.prototype.GetAcctCloseInfo = function(t) {
      return e.default("GetAcctCloseInfo", t)
    }, r.prototype.GetMigrationGuide = function() {
      return e.default("GetMigrationGuide")
    }, r.prototype.GetOrderEvaluation = function(t) {
      return e.default("GetOrderEvaluation", t)
    }, r.prototype.BuyerEvaluate = function(t) {
      return e.default("BuyerEvaluate", t)
    }, r.prototype.GetProductTopEvaluation = function(t) {
      return e.default("GetProductTopEvaluation", t)
    }, r.prototype.BatchGetProductEvaluation = function(t) {
      return e.default("BatchGetProductEvaluation", t)
    }, r.prototype.GetUserProductEvaluation = function(t) {
      return e.default("GetUserProductEvaluation", t)
    }, r.prototype.CheckEvaluationPermission = function(t) {
      return e.default("CheckEvaluationPermission", t)
    }, r.prototype.getWaybillToken = function(t) {
      return e.default("GetWaybillToken", t)
    }, r.prototype.getExpressInfoByWaybillToken = function(t) {
      return e.default("GetExpressInfoByWaybillToken", t)
    }, r.prototype.getPickupAddress = function(t) {
      return e.default("GetPickupAddress", t)
    }, r.prototype.getAuthorizeToken = function(t) {
      return e.default("GetAuthorizeToken", t)
    }, r.prototype.getOpenGroupBuyOrder = function(t) {
      return e.default("GetOpenGroupBuyOrder", t)
    }, r.prototype.submitOpenGroupBuyOrder = function(t) {
      return e.default("SubmitOpenGroupBuyOrder", t)
    }, r.prototype.decryptCouponCode = function(t) {
      return e.default("DecryptCouponCode", t)
    }, r.prototype.miniShopGetWxShopInfo = function(t) {
      return e.default("MiniShopGetWxShopInfo", t)
    }, r
  }());
exports.default = r;
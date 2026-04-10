Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = {
    selectResult: {
      flightSegments: [],
      changePriceDiff: null,
      fareFamilyName: "",
      bookingClass: "",
      mealService: "",
      platform: ""
    },
    selectOrignalFlight: {
      flightSegments: [],
      changePriceDiff: null,
      users: [],
      code: "",
      bookingClass: "",
      mealService: "",
      platform: ""
    },
    params: {},
    init: !1,
    currentAiritineraryDuration: "",
    orignalFlightDuration: "",
    initModel: function(e) {
      this.init || (e || (e = getApp()), e.globalData.order || (e.globalData.order = {}), e.globalData.air.models || (e.globalData.air.models = {}), e.globalData.air.models.orderModelBack || (e.globalData.air.models.orderModelBack = this), this.init = !0)
    },
    clearData: function() {
      this.selectResult = {
        flightSegments: [],
        changePriceDiff: null
      }, this.selectOrignalFlight = {
        flightSegments: [],
        changePriceDiff: null,
        users: []
      }, this.currentAiritineraryDuration = "", this.orignalFlightDuration = ""
    }
  },
  i = e;
exports.default = i;
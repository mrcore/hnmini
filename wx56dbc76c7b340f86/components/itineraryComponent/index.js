var t = getApp();
Component({
  properties: {
    itineraryDetailData: {
      type: Object,
      value: null
    },
    showItineraryDetail: {
      type: Boolean,
      value: !1
    },
    airlineType: {
      type: String,
      value: ""
    },
    tripType: {
      type: String,
      value: ""
    },
    isCt: {
      type: Boolean,
      value: !1
    },
    isOta: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    windowHeightRpx: t.globalData.windowHeightRpx,
    benefitPopupScrollTop: 0,
    showCabinClassCaption: !1,
    cabinClassCaption: ""
  },
  methods: {
    closeItineraryDetail: function() {
      this.triggerEvent("closeItineraryDetail")
    },
    onShowItemDetail: function(t) {
      var a = t.currentTarget.dataset.id;
      this.triggerEvent("onShowItemDetail", {
        id: a
      })
    },
    netWorkInstructions: function(t) {
      var a = t.currentTarget.dataset.type;
      this.triggerEvent("netWorkInstructions", {
        type: a
      })
    },
    tipLinkTap: function(t) {
      var a = t.detail.href;
      wx.navigateTo({
        url: "/pages/common/pageH5/pageH5?link=" + a
      })
    },
    onShowCabinClassCaption: function(t) {
      var a = "",
        e = t.currentTarget.dataset.caption,
        n = t.currentTarget.dataset.nodes,
        i = t.currentTarget.dataset.index;
      if (!t.currentTarget.dataset.diff) return !1;
      var r, o = 0;
      i > 0 && (o = parseInt(i) - 1), r = parseInt(i) + 1;
      var s = n ? n[o] : null,
        l = n ? n[r] : null,
        p = "",
        c = "";
      s && (p = s.city + s.airport), l && (c = l.city + l.airport);
      var u = e ? e.flightNo : "",
        g = e ? e.flightClassText : "";
      p && c && u && g && (a = "混合舱等行程：从".concat(p, "至").concat(c, "航段您将在航班").concat(u, "上被安排乘坐").concat(g)), this.setData({
        showCabinClassCaption: !0,
        cabinClassCaption: a
      })
    },
    closeCabinClassCaption: function() {
      this.setData({
        showCabinClassCaption: !1
      })
    }
  }
});
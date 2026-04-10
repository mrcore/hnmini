var e = function() {
  return (e = Object.assign || function(e) {
    for (var i, s = 1, r = arguments.length; s < r; s++)
      for (var t in i = arguments[s]) Object.prototype.hasOwnProperty.call(i, t) && (e[t] = i[t]);
    return e
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.handlePickupAddressInfo = exports.handleDeliveryFee = exports.handleDeliveryMutiple = exports.handleDeliveryArr = exports.handleDeliveryMehtod = exports.DeliveryValueMap = exports.DeliveryTypeMap = void 0;
var i = require("../tool/config"),
  s = require("../../../helpers/getEarliestStartTimetamp"),
  r = require("../../../libs/format"),
  t = function(e) {
    var i = "";
    return "number" == typeof e && (e > 1e3 ? i = (e / 1e3).toFixed(1) + "公里" : i += e + "米"), i
  },
  d = function(i, s) {
    var r;
    void 0 === s && (s = "");
    var d, n = i.pickupAddressList,
      p = i.pickupAddressDistanceList,
      a = "",
      o = "",
      l = "";
    if (n && n.length > 0) {
      s || (s = null !== (r = n[0].addressId) && void 0 !== r ? r : "");
      var u = n.map((function(i, s) {
          return e(e({}, i), {
            index: s
          })
        })).filter((function(e) {
          return e.addressId === s
        }))[0],
        v = null == u ? void 0 : u.addressInfo;
      v && (v.cityName || v.countyName || v.detailInfo || v.houseNumber) && (a = "" + (v.detailInfo || "") + (v.houseNumber || "")), console.log("pickup method", u), l = u.name, "number" == typeof(null == u ? void 0 : u.index) && p && p.length > 0 && (d = p[u.index], o = t(d))
    }
    return {
      addressTxt: a,
      distanceTxt: o,
      distance: d,
      name: l
    }
  };
exports.DeliveryTypeMap = {
  0: "express",
  1: "samecity",
  2: "pickup"
}, exports.DeliveryValueMap = {
  express: 0,
  samecity: 1,
  pickup: 2
}, exports.handleDeliveryMehtod = function(e, r, t) {
  var n, p, a, o, l = e.deliveryExpressFee[0].shippingMethod;
  r && (l = exports.DeliveryValueMap[r]);
  var u, v = {};
  if (0 === l && e.expressTemplate) {
    v = e.expressTemplate;
    var c = ((e.deliveryExpressFee[0].result || 0) / 100).toFixed(2);
    v.deliveryFee = c, v.sendTimeTxt = v.sendTime ? i.SendTime[v.sendTime] : "", v.addressInfo && "{}" !== JSON.stringify(v.addressInfo) ? v.addressTxt = (v.addressInfo.cityName || "") + " " + (v.addressInfo.countyName || "") : v.addressTxt = "", u = exports.DeliveryTypeMap[l]
  } else if (1 === l && e.sameCityTemplate) {
    v = e.sameCityTemplate;
    var h = null === (n = e.deliveryExpressFee.filter((function(e) {
      return 1 === e.shippingMethod
    }))[0]) || void 0 === n ? void 0 : n.distance;
    v.isInScope = void 0 !== h && h <= v.scope;
    var y = e.userAddressInfo;
    y && "{}" !== JSON.stringify(y) && (y.cityName || y.countyName || y.detailInfo) ? v.userAddressTxt = "" + (y.detailInfo || "") : v.userAddressTxt = "";
    c = e.deliveryExpressFee.find((function(e) {
      return 1 === e.shippingMethod
    }));
    var m = [];
    if (null == v ? void 0 : v.deliveryTime) {
      var f = null == v ? void 0 : v.deliveryTime,
        x = f.startBusinessHour,
        T = f.startBusinessMinute,
        M = f.endBusinessHour,
        g = f.endBusinessMinute;
      m = {
        startBusinessHour: x,
        startBusinessMinute: T,
        endBusinessHour: M,
        endBusinessMinute: g
      }, x > M && (m = {
        startBusinessHour: [0, x],
        startBusinessMinute: [0, T],
        endBusinessHour: [M, 23],
        endBusinessMinute: [g, 59]
      })
    }
    var I = s.default(null == v ? void 0 : v.deliveryTime, c, m, new Date, !1);
    v.arriveTime = I || 0, v.minSameCityPrice = "¥" + Math.floor(((null === (o = null === (a = null === (p = e.sameCityTemplate) || void 0 === p ? void 0 : p.sameCityValuation) || void 0 === a ? void 0 : a.tieredBillingValuation) || void 0 === o ? void 0 : o.firstPrice) || 0) / 100) + "元", u = exports.DeliveryTypeMap[l]
  } else if (2 === l && e.pickupTemplate) {
    v = e.pickupTemplate;
    var D = d(e, t),
      k = (h = D.distance, D.distanceTxt),
      A = D.addressTxt,
      N = D.name;
    v.addressTxt = A, v.distance = h, v.distanceTxt = k, v.name = N, u = exports.DeliveryTypeMap[l]
  }
  var P = e.merchantAddressInfo;
  return P && (v.addressPosition = {
    lat: P.lat,
    lng: P.lng
  }), {
    shippingMethodTxt: u,
    deliveryTemplate: v
  }
}, exports.handleDeliveryArr = function(e, i) {
  var s, r = [],
    t = "",
    d = i;
  return void 0 === d && (d = null === (s = e[0]) || void 0 === s ? void 0 : s.shippingMethod), e.forEach((function(e) {
    e.shippingMethod !== d ? 0 === e.shippingMethod ? r.push("快递") : 1 === e.shippingMethod ? r.push("同城配送") : 2 === e.shippingMethod && r.push("到店自提") : t = exports.DeliveryTypeMap[e.shippingMethod]
  })), 1 === r.length ? {
    multipleDeliveryType: t,
    deliveryTypeTxt: "支持" + r[0]
  } : 2 === r.length ? {
    multipleDeliveryType: t,
    deliveryTypeTxt: "支持" + r[0] + "和" + r[1]
  } : {
    multipleDeliveryType: t,
    deliveryTypeTxt: r.join("&nbsp;&nbsp;&nbsp;")
  }
}, exports.handleDeliveryMutiple = function(e) {
  var i, s = {
      deliveryMethods: []
    },
    r = null === (i = e.deliveryExpressFee[0]) || void 0 === i ? void 0 : i.shippingMethod;
  if (0 === r && e.expressTemplate) {
    s.checked = 0;
    var t = {
      price: ((e.deliveryExpressFee[0].result || 0) / 100).toFixed(2),
      title: "快递包邮"
    };
    s.deliveryMethods.push(t)
  } else 1 === r && e.sameCityTemplate && void 0 === s.checked && (s.checked = 1)
}, exports.handleDeliveryFee = function(e, i, s) {
  var t, n = e.deliveryExpressFee || [],
    p = [];
  return i && (t = exports.DeliveryValueMap[i]), n.forEach((function(i) {
    var n, a, o;
    if (0 === i.shippingMethod) {
      var l = r.formatNormalizedPrice(r.normalizedPrice(i.result)),
        u = "你当前位置";
      (v = e.userAddressInfo) && "{}" !== JSON.stringify(v) && (v.cityName || v.countyName || v.detailInfo) && (u = "" + (v.detailInfo || "")), p.push({
        desc: "快递",
        minPrice: l,
        checked: t === i.shippingMethod,
        addressTxt: u,
        shippingMethod: i.shippingMethod
      })
    }
    if (1 === i.shippingMethod) {
      var v;
      l = r.formatNormalizedPrice(r.normalizedPrice(null === (o = null === (a = null === (n = e.sameCityTemplate) || void 0 === n ? void 0 : n.sameCityValuation) || void 0 === a ? void 0 : a.tieredBillingValuation) || void 0 === o ? void 0 : o.firstPrice)), u = "你当前位置";
      (v = e.userAddressInfo) && "{}" !== JSON.stringify(v) && (v.cityName || v.countyName || v.detailInfo) && (u = "" + (v.detailInfo || "")), p.push({
        desc: "同城配送",
        minPrice: l,
        checked: t === i.shippingMethod,
        addressTxt: u,
        shippingMethod: i.shippingMethod
      })
    }
    if (2 === i.shippingMethod) {
      var c = d(e, s),
        h = (u = c.addressTxt, c.distanceTxt),
        y = c.name;
      p.push({
        desc: "到店自提",
        minPrice: 0,
        name: "" + y,
        distanceTxt: "离你" + h,
        checked: t === i.shippingMethod,
        addressTxt: u + "    离你" + h,
        shippingMethod: i.shippingMethod
      })
    }
  })), !i && p[0] && (p[0].checked = !0), p
}, exports.handlePickupAddressInfo = function(i, s) {
  var r;
  void 0 === s && (s = "");
  var d = [];
  return i.pickupAddressList && i.pickupAddressList.length > 0 && (d = null === (r = i.pickupAddressList) || void 0 === r ? void 0 : r.map((function(s, r) {
    var d = e({}, s),
      n = i.pickupAddressDistanceList;
    return n && "number" == typeof n[r] && (d.distance = n[r], d.distanceTxt = t(d.distance)), d
  })), s = s || i.pickupAddressList[0].addressId), {
    pickupAddressInfo: d,
    pickupAddressId: s
  }
};
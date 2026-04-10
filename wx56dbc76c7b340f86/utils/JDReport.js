Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../@babel/runtime/helpers/objectSpread2"),
  t = require("../@babel/runtime/helpers/classCallCheck"),
  r = require("../@babel/runtime/helpers/createClass"),
  s = require("./sdk").default,
  i = require("./config"),
  u = i.env,
  n = i.profile,
  a = "standard" != u,
  o = new(function() {
    function i() {
      t(this, i), this.userId = "0", this.userConf = {
        userType: 0,
        openId: "",
        unionid: ""
      }
    }
    return r(i, [{
      key: "init",
      value: function() {
        var e = {
          version: n.clientVersion,
          host: "collect.hnair.com",
          debug: a,
          autotrack: !0,
          comAsPage: !1,
          dataCollect: !0,
          forceLogin: !1,
          getLocation: {
            autoGet: !0,
            type: "wgs84"
          }
        };
        s("init", "8fe1e3514bafd525", "a81d7cf8dfd0b2bb", "wx56dbc76c7b340f86", e)
      }
    }, {
      key: "track",
      value: function(t, r) {
        s("track", t, e({}, r))
      }
    }, {
      key: "setUserAttributes",
      value: function(e) {
        s("setUserAttributes", e)
      }
    }, {
      key: "setUserId",
      value: function() {
        s("setUserId", this.userId)
      }
    }, {
      key: "setLoginUserData",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          r = t.user,
          s = t.openid,
          i = t.unionid,
          u = t.userType,
          n = void 0 === u ? "" : u;
        r && (this.userId = "HU_".concat(r.ucUserId || r.userId)), this.userConf = e(e({}, this.userConf), {}, {
          openid: s,
          unionid: i,
          userType: n
        }), this.setUserId()
      }
    }, {
      key: "clearUserData",
      value: function() {
        this.userId = "", this.userConf = e(e({}, this.userConf), {}, {
          openid: "",
          unionid: "",
          userType: ""
        }), this.clearUserId()
      }
    }, {
      key: "clearUserId",
      value: function() {
        s("clearUserId")
      }
    }, {
      key: "setAutoTrack",
      value: function(e) {
        s("setAutoTrack", e)
      }
    }, {
      key: "setDataCollect",
      value: function() {
        s("setDataCollect", !1)
      }
    }, {
      key: "setTrackerScheme",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "https";
        s("setTrackerScheme", e)
      }
    }]), i
  }());
exports.default = o;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.commonLogin = function(n, s, r) {
  var i, c = null === (i = n.data) || void 0 === i ? void 0 : i.tipType;
  if (["PW_E01", "PW_E02"].indexOf(c) > -1) {
    var l = "PW_E01" == c ? s.data.weakPasswordTips : s.data.forceChangePwdTips;
    r({
      text: l,
      isShowClose: !1,
      showRemindCheck: "PW_E02" != c,
      btns: {
        noBtn: {
          text: "PW_E01" == c ? "我已知晓" : "PW_E02" == c ? "取消" : "我已知晓",
          icon: !1,
          cbk: function(r) {
            console.log("isRemindChecked:", r), "PW_E01" == c && (r && e.default.loginNoRemindSet().then((function(e) {
              "failed" == e.status && console.log(e)
            })).catch((function(e) {
              console.log(e)
            })), s.afterLoginSuccess(n)), "PW_E02" == c && (e.default.logout().then((function(e) {
              wx.removeStorageSync("has_show_fly_eboard_pass"), wx.removeStorageSync("has_show_fly_eboard_pass_status"), wx.removeStorageSync("has_not_fly_eboard_pass_status"), wx.removeStorageSync("has_check_verifyIdNo"), wx.removeStorageSync(t.default.CHECK_PASSWORD_STATUS)
            })).catch((function(e) {
              console.error(e)
            })), a.globalData[t.default.ONE_LOGIN_SWITCH_KEY] = "F", o.default.removeLoginStatus())
          }
        },
        okBtn: {
          text: "去修改",
          cbk: function(e) {
            console.log("isRemindChecked:", e);
            wx.navigateTo({
              url: "/pages/common/pageH5/pageH5?shortLink=modifypw"
            })
          }
        }
      }
    })
  } else s.afterLoginSuccess(n)
};
var e = n(require("../base/requests/umReqs")),
  o = n(require("../utils/loginUtils")),
  t = n(require("./constant"));

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var a = getApp();
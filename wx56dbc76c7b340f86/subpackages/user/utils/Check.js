Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../../utils/dateutil"),
  t = {
    checkFPRId: function(e) {
      var t = {
        msg: "",
        code: !0
      };
      e = e.trim();
      return /^[A-Za-z]{3}[0-9]{6}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])[0-9]{2}$/.test(e) ? (console.log("校验成功"), t.code = !0, t) : (console.log("校验失败"), t.code = !1, t.msg = "外国人永久居留身份证号有误，请重新输入", t)
    },
    checkExpiryDate: function(t) {
      var r = {
        code: !0
      };
      if (!t) return r.code = !1, r.msg = "请输入证件有效期", r;
      var o = (new Date).format("yyyy-MM-dd");
      return e.DateUtil.DateDiffNew(t, o) < 0 && (r.code = !1, r.msg = "常用乘机人的证件已过期，将不可用于乘机，请及时更新！"), r
    },
    checkExpiredDate: function(t, r) {
      var o = {
        code: !0
      };
      if (!t) return o.code = !1, o.msg = "请输入证件有效期", o;
      var a = (new Date).format("yyyy-MM-dd");
      return e.DateUtil.DateDiffNew(t, a) < 0 && (o.code = !1, o.msg = r + "已过期，不可用于乘机！"), o
    },
    checkName: function(e) {
      var t = RegExp(/[(\ )(\~)(\!)(\@)(\#)(\$)(\%)(\^)(\&)(\*)(\()(\))(\-)(\+)(\=)(\[)(\])(\{)(\})(\|)(\\)(\;)(\:)(\')(\")(\,)(\.)(\_)(\<)(\>)(\?)(\)]+/),
        r = e && e.length,
        o = {
          msg: "",
          code: !0
        };
      return e ? t.test(e) || /\d/.test(e) ? (console.log("特殊字符"), o.code = !1, o.msg = "您输入的联系人姓名格式错误，请重新输入！", o) : (r = this.gbLen(e), console.log("姓名长度:", r), r > 40 || r < 3 ? (console.log("位数校验失败"), o.code = !1, o.msg = "您输入的联系人姓名格式错误，请重新输入！", o) : /[\u4e00-\u9fa5]+/.test(e) ? ((e.indexOf("/") > -1 || /[A-Za-z]+/.test(e)) && (o.code = !1, o.msg = "您输入的联系人姓名格式错误，请重新输入！"), o) : (/^[A-Za-z\s]{1,20}\/[A-Za-z\s]+$/.test(e) || (o.code = !1, o.msg = "您输入的联系人姓名格式错误，请重新输入！"), o)) : (o.code = !1, o.msg = "请输入联系人姓名", o)
    },
    gbLen: function(e) {
      for (var t = 0, r = 0; r < e.length; r++) {
        var o = e.charCodeAt(r);
        o >= 1 && o <= 126 || 65376 <= o && o <= 65439 ? t++ : t += 2
      }
      return t
    },
    checkMobile: function(e) {
      var t = {
        code: !0
      };
      return /^1[0-9]{10}$/.test(e) || (t.msg = "手机号格式错误，请重新输入", t.code = !1), t
    },
    checkMobileWithAreaCode: function(e, t) {
      var r = {
        code: !0
      };
      return e ? "+86" != t || /^1[0-9]{10}$/.test(e) ? "+86" != t || /^1[3456789]\d{9}$/.test(e) ? "+86" == t || /^[0-9]{8,30}$/.test(e) || (r.msg = "手机号码需输入8-30位数字", r.code = !1) : (r.msg = "请填写正确的手机号码", r.code = !1) : (r.msg = "手机号码需输入11位数字", r.code = !1) : (r.msg = "请输入乘机人手机号", r.code = !1), r
    },
    checkEmail: function(e) {
      var t = {
        msg: "",
        code: !0
      };
      return /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@[a-zA-Z0-9]+([-_][A-Za-z\d]+)*(\.[a-zA-Z]+)+$/.test(e) || (t.code = !1, t.msg = "邮箱格式有误，请重新输入"), t
    },
    checkCardNo: function(e) {
      var t = {
          msg: "",
          code: !0
        },
        r = e ? e.length : 0;
      return /^[1-9][0-9]*$/.test(e) ? 10 != r && (t.code = !1, t.msg = "金鹏卡号为10位，请重新输入") : (t.code = !1, t.msg = "金鹏卡号输入有误，请重新输入"), t
    },
    getAge: function(e) {
      var t, r = e.split("-"),
        o = r[0],
        a = r[1],
        c = r[2],
        n = (g = new Date).getFullYear(),
        d = g.getMonth() + 1,
        s = g.getDate();
      if (null == r) return !1;
      var g = new Date(o, a - 1, c);
      if (g.getFullYear() == o && g.getMonth() + 1 == a && g.getDate() == c) {
        if (n == o) t = 0;
        else {
          var i = n - o;
          if (!(i > 0)) return "出生日期晚于今天，数据有误";
          t = d == a ? s - c < 0 ? i - 1 : i : d - a < 0 ? i - 1 : i
        }
        return t
      }
      return "输入的日期格式错误！"
    },
    checkPassType: function(t) {
      var r = (new Date).format("yyyy-MM-dd"),
        o = new Date(t),
        a = e.DateUtil.addYear(new Date(r), -12),
        c = e.DateUtil.addYear(new Date(r), -2);
      e.DateUtil.addDay(new Date(r), -14);
      return o <= a ? "ADT" : o > a && o <= c ? "CNN" : "INF"
    }
  },
  r = t;
exports.default = r;
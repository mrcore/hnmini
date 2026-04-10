Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = {
  getBirthDay: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd";
    if (e += "") {
      15 === e.length && (e = e.substr(0, 6) + "19" + e.substr(6));
      var r = e.substring(6, 10),
        u = e.substring(10, 12),
        n = e.substring(12, 14);
      try {
        e = t.replace("yyyy", r).replace("MM", u).replace("dd", n)
      } catch (e) {}
    }
    return e
  },
  getGender: function(e) {
    return 0 === parseInt(e.substring(16, 17)) % 2 ? "1" : "0"
  },
  check: function(e) {
    var t, r, u = e.toUpperCase();
    if (!/(^\d{15}$)|(^\d{17}([0-9]|X)$)/.test(u)) return !1;
    if (15 == (t = u.length)) {
      r = /^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/i;
      var n = u.match(r);
      return (a = new Date("19" + n[2] + "/" + n[3] + "/" + n[4])).getYear() == Number(n[2]) && a.getMonth() + 1 == Number(n[3]) && a.getDate() == Number(n[4])
    }
    if (18 == t) {
      r = /^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/i;
      var a;
      n = u.match(r);
      if ((a = new Date(n[2] + "/" + n[3] + "/" + n[4])).getFullYear() == Number(n[2]) && a.getMonth() + 1 == Number(n[3]) && a.getDate() == Number(n[4])) {
        var s, d = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2],
          i = 0;
        for (s = 0; s < 17; s++) i += u.substr(s, 1) * d[s];
        return ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"][i % 11] == u.substr(17, 1)
      }
      return !1
    }
    return !1
  }
};
exports.default = e;
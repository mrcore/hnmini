Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getMinPast = void 0, exports.getMinPast = function(e, t) {
  return 60 * e + t
};
exports.default = function(e, t, s, i, r) {
  var n, o, u = new Date;
  if (r) return e.bookTime <= 0 ? -1 : (u.setDate(u.getDate() + i), u.setHours(0, 0), u.getTime());
  var a = s.startBusinessHour,
    g = s.startBusinessMinute,
    M = s.endBusinessHour,
    l = s.endBusinessMinute;
  if (a.length > 1) {
    var p = [u.getHours(), u.getMinutes()],
      x = p[0],
      f = p[1];
    if (exports.getMinPast(x, f) > exports.getMinPast(M[0], l[0]) && exports.getMinPast(x, f) < exports.getMinPast(a[1], a[1])) u.setHours(a[1]), u.setMinutes(g[1]);
    else if (exports.getMinPast(x, f) > exports.getMinPast(M[1], l[1])) {
      if (u.setHours(a[0]), u.setMinutes(g[0]), e.bookTime <= 0) return -1;
      u.setDate(u.getDate() + 1)
    }
    return u.getTime() + 60 * (null !== (n = t.deliveryMinutes) && void 0 !== n ? n : 20) * 1e3
  }
  var v = [u.getHours(), u.getMinutes()],
    P = v[0],
    D = v[1];
  if (exports.getMinPast(P, D) < exports.getMinPast(a, g)) u.setHours(a), u.setMinutes(g);
  else if (exports.getMinPast(P, D) > exports.getMinPast(M, l)) {
    if (u.setHours(a), u.setMinutes(g), e.bookTime <= 0) return -1;
    u.setDate(u.getDate() + 1)
  }
  var H = new Date(u.getTime() + 60 * (null !== (o = t.deliveryMinutes) && void 0 !== o ? o : 20) * 1e3);
  console.log("firstDeliveryTime>>>", H);
  var d = u;
  return d.setHours(M), d.setMinutes(l), H.getTime() > d.getTime() && (H.setHours(a), H.setMinutes(g), H.setDate(u.getDate() + 1)), H.getTime()
};
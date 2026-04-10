var e = function() {
  for (var e = 0, u = 0, t = arguments.length; u < t; u++) e += arguments[u].length;
  var r = Array(e),
    a = 0;
  for (u = 0; u < t; u++)
    for (var n = arguments[u], s = 0, i = n.length; s < i; s++, a++) r[a] = n[s];
  return r
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var u = function() {
  var u = this;
  this.mapQueue = new Map, this.appendQueue = function(t, r) {
    if (void 0 === r && (r = []), u.mapQueue.has(t)) {
      var a = u.mapQueue.get(t);
      u.mapQueue.set(t, e(a, r))
    } else u.mapQueue.set(t, r)
  }, this.hasQueue = function(e) {
    return u.mapQueue.has(e)
  }, this.getQueue = function(e) {
    return u.mapQueue.get(e)
  }, this.deleteQueue = function(e) {
    return u.mapQueue.delete(e)
  }
};
exports.default = new u;
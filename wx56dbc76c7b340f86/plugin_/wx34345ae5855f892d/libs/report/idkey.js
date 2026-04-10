Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.clearIdkey = exports.idkey = void 0;
var e = require("./basic"),
  t = {};

function i(i) {
  var s = Object.keys(t);
  s && s.length ? s.forEach((function(i) {
    if (t[i] && t[i].length) {
      var s = t[i].join(",");
      t[i] = [], e.send({
        type: "idkey",
        url: "https://mp.weixin.qq.com/intp/ossattr",
        data: {
          action: "oss",
          f: "json",
          id: i,
          key: s
        }
      })
    }
  })) : i && i()
}
exports.idkey = function(s, o, n) {
  return n ? e.send({
    type: "idkey",
    url: "https://mp.weixin.qq.com/intp/ossattr",
    data: {
      action: "oss",
      f: "json",
      id: s,
      key: o
    }
  }) : (t[s] ? t[s].push(o) : t[s] = [o], e.tick(i), 0)
}, exports.clearIdkey = function() {
  i()
};
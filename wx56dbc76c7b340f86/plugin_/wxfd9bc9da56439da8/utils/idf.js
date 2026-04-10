module.exports = function() {
  return function(t) {
    for (var c = "1234567890", e = 255, n = 0, o = 0; o < t.length; o++) e ^= t.charCodeAt(o), n += t.charCodeAt(o);
    return "".concat(t).concat(c.charCodeAt((e + 256) % 10)).concat(c.charCodeAt(n % 10))
  }("".concat((new Date).getTime(), "-").concat(parseInt(1e6 * (Math.random() + 1), 10)))
};
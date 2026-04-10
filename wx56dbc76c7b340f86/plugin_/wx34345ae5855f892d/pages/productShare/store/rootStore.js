var t = function() {
  return (t = Object.assign || function(t) {
    for (var a, i = 1, n = arguments.length; i < n; i++)
      for (var s in a = arguments[i]) Object.prototype.hasOwnProperty.call(a, s) && (t[s] = a[s]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = function() {
  var a = this;
  this._thatList = [], this._payloadList = [], this.init = function(i) {
    a._thatList.push(i), a.commit(t({}, a));
    var n = i.onUnload;
    i.onUnload = function() {
      var t = [];
      a._thatList.forEach((function(a) {
        a !== i && t.push(a)
      })), n.call(i), a._thatList = t
    }
  }, this.commit = function(t) {
    a._thatList.forEach((function(a) {
      a.setData(t)
    })), Object.assign(a, t)
  }, this._asyncAction = function() {
    var i = {};
    a._payloadList.forEach((function(t) {
      Object.assign(i, t)
    })), a._thatList.forEach((function(a) {
      a.setData(t(t({}, i), {
        _thatList: [],
        _payloadList: []
      }))
    })), Object.assign(a, i), a._payloadList = []
  }, this.asyncCommit = function(t) {
    a._payloadList.push(t), Promise.resolve().then((function() {
      a._payloadList.length && a._asyncAction()
    }))
  }
};
exports.default = a;
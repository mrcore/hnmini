var t = function() {
  return (t = Object.assign || function(t) {
    for (var o, r = 1, e = arguments.length; r < e; r++)
      for (var i in o = arguments[r]) Object.prototype.hasOwnProperty.call(o, i) && (t[i] = o[i]);
    return t
  }).apply(this, arguments)
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = require("dateformat"),
  r = require("../../libs/format"),
  e = require("./statusCode"),
  i = require("../../libs/reporter"),
  s = function() {
    function s() {
      this.roomsView = [], this.isBottom = !1, this.start = 0, this.total = 0, this.availableNum = 0, this.isLivingNow = !1, this.roomIds = []
    }
    return s.prototype.updateLiveRomms = function(o, s) {
      var a = this;
      void 0 === s && (s = !1);
      try {
        var n = [];
        o = JSON.parse(JSON.stringify(o));
        var m = !1;
        o.forEach((function(o) {
          var i = t({}, o.roomInfo);
          a.roomIds.length && a._duplicateRoom(i.id) || a._availableRoom(i.liveStatus) && (101 === i.liveStatus && (m = !0), i.statusText = e.default[i.liveStatus], i.startTimeText = a._dateTimeFormat(i.startTime), o.goods && o.goods.length ? (i.productNum = o.goods.length, i.productInfo = o.goods.map((function(t) {
            var o = t.price,
              e = t.coverImgUrl;
            return {
              price: r.normalizedPrice(o),
              img: e
            }
          }))) : i.productNum = 0, i.pv = o.watchPv, n.push(i))
        })), this.isLivingNow = m, s ? (this.roomsView = this.roomsView.concat(n), this.roomIds = this.roomIds.concat(n.map((function(t) {
          return t.id
        })))) : (this.roomsView = n, this.roomIds = n.map((function(t) {
          return t.id
        }))), this.availableNum = this.roomsView.length, this.isBottom = this.roomsView.length >= this.total
      } catch (t) {
        i.reporter.addReport({
          event_name: "liveRoomVMError",
          key: "catchError",
          detail: {
            rooms: o
          }
        }), i.reporter.send()
      }
    }, s.prototype.reset = function() {
      this.start = 0, this.roomIds = [], this.roomsView = [], this.isBottom = !1, this.total = 0, this.availableNum = 0
    }, s.prototype._dateTimeFormat = function(t) {
      return o(1e3 * t, "mm/dd HH:MM")
    }, s.prototype._duplicateRoom = function(t) {
      return this.roomIds.indexOf(t) > -1
    }, s.prototype._availableRoom = function(t) {
      return 104 !== t && 106 !== t && 107 !== t
    }, s
  }();
exports.default = s;
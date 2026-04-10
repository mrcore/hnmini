var e = function(e, o, t, r) {
    return new(t || (t = Promise))((function(n, a) {
      function i(e) {
        try {
          l(r.next(e))
        } catch (e) {
          a(e)
        }
      }

      function s(e) {
        try {
          l(r.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function l(e) {
        var o;
        e.done ? n(e.value) : (o = e.value, o instanceof t ? o : new t((function(e) {
          e(o)
        }))).then(i, s)
      }
      l((r = r.apply(e, o || [])).next())
    }))
  },
  o = function(e, o) {
    var t, r, n, a, i = {
      label: 0,
      sent: function() {
        if (1 & n[0]) throw n[1];
        return n[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function s(a) {
      return function(s) {
        return function(a) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (t = 1, r && (n = 2 & a[0] ? r.return : a[0] ? r.throw || ((n = r.return) && n.call(r), 0) : r.next) && !(n = n.call(r, a[1])).done) return n;
            switch (r = 0, n && (a = [2 & a[0], n.value]), a[0]) {
              case 0:
              case 1:
                n = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, r = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(n = i.trys, (n = n.length > 0 && n[n.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!n || a[1] > n[0] && a[1] < n[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < n[1]) {
                  i.label = n[1], n = a;
                  break
                }
                if (n && i.label < n[2]) {
                  i.label = n[2], i.ops.push(a);
                  break
                }
                n[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = o.call(e, i)
          } catch (e) {
            a = [6, e], r = 0
          } finally {
            t = n = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../../libs/cgi"),
  r = require("../../viewModels/liveRooms/liveRoomsVm"),
  n = require("../../behaviors/reachBottom"),
  a = require("../../behaviors/commonBehavior"),
  i = require("../../libs/reporter"),
  s = require("../../config/global"),
  l = new r.default;
Page({
  options: {
    styleIsolation: "page-apply-shared"
  },
  behaviors: [n.default, a.default],
  data: {
    rooms: [],
    total: 0,
    loading: !1,
    navbar: {
      title: "直播间"
    },
    initError: !1,
    firstLoad: !0,
    showHomeIcon: !1,
    _pageName: "liveRooms"
  },
  onLoad: function() {
    l.reset();
    var e = getCurrentPages(),
      o = !1;
    1 === e.length && e[0] === this && (o = !0), console.log("[showHomeIcon]", o), this.setData({
      showHomeIcon: o
    }), this.getRooms()
  },
  onTapHomeBtn: function() {
    console.log("[整店点击home返回]"), wx.reLaunch({
      url: "/pages/index/index"
    })
  },
  getRooms: function(r) {
    return void 0 === r && (r = !1), e(this, void 0, void 0, (function() {
      var e, n, a;
      return o(this, (function(o) {
        switch (o.label) {
          case 0:
            return o.trys.push([0, 2, , 3]), this.setData({
              loading: !r
            }), [4, t.default.batchGetLiveRooms({
              start: l.start
            })];
          case 1:
            if (0 !== (e = o.sent()).errcode) throw i.reporter.addReport({
              event_name: "getRoomsError",
              key: "errcode",
              detail: {
                start: l.start,
                errcode: e.errcode,
                livePlayerVersion: s.default.livePlayerVersion
              }
            }), i.reporter.send(), new Error(e.errmsg);
            return e.total ? (n = e.rooms, l.start += 10, l.total = e.total, l.updateLiveRomms(n, r), this.setData({
              rooms: l.roomsView,
              total: l.availableNum,
              loading: !1,
              initError: !1
            }), console.log("[Room VM]", l.roomsView)) : e.total || this.setData({
              loading: !1
            }), [3, 3];
          case 2:
            return a = o.sent(), console.error("[getRooms error]", a), this.data.rooms.length || (this.setData({
              loading: !1,
              initError: !0
            }), wx.showToast({
              title: "加载失败",
              icon: "none",
              duration: 2e3
            })), [3, 3];
          case 3:
            return [2]
        }
      }))
    }))
  },
  onReachBottom: function() {
    console.log("reachbootom happen in liveRoomList"), this.data.loading || l.isBottom || this.getRooms(!0)
  }
});
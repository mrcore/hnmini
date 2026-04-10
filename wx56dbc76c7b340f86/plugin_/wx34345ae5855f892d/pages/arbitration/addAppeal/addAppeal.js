var t = function(t, e, a, n) {
    return new(a || (a = Promise))((function(r, i) {
      function o(t) {
        try {
          u(n.next(t))
        } catch (t) {
          i(t)
        }
      }

      function s(t) {
        try {
          u(n.throw(t))
        } catch (t) {
          i(t)
        }
      }

      function u(t) {
        var e;
        t.done ? r(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
          t(e)
        }))).then(o, s)
      }
      u((n = n.apply(t, e || [])).next())
    }))
  },
  e = function(t, e) {
    var a, n, r, i, o = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return i = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
      return this
    }), i;

    function s(i) {
      return function(s) {
        return function(i) {
          if (a) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (a = 1, n && (r = 2 & i[0] ? n.return : i[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, i[1])).done) return r;
            switch (n = 0, r && (i = [2 & i[0], r.value]), i[0]) {
              case 0:
              case 1:
                r = i;
                break;
              case 4:
                return o.label++, {
                  value: i[1],
                  done: !1
                };
              case 5:
                o.label++, n = i[1], i = [0];
                continue;
              case 7:
                i = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(r = o.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== i[0] && 2 !== i[0])) {
                  o = 0;
                  continue
                }
                if (3 === i[0] && (!r || i[1] > r[0] && i[1] < r[3])) {
                  o.label = i[1];
                  break
                }
                if (6 === i[0] && o.label < r[1]) {
                  o.label = r[1], r = i;
                  break
                }
                if (r && o.label < r[2]) {
                  o.label = r[2], o.ops.push(i);
                  break
                }
                r[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            i = e.call(t, o)
          } catch (t) {
            i = [6, t], n = 0
          } finally {
            a = r = 0
          }
          if (5 & i[0]) throw i[1];
          return {
            value: i[0] ? i[1] : void 0,
            done: !0
          }
        }([i, s])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = require("../../../libs/cgi"),
  n = require("../../../behaviors/commonBehavior"),
  r = function(t) {
    this.displayText = "", this.errMsg = "", this.value = t
  },
  i = {
    desc: function(t) {
      return (!t.form.desc.value || t.form.desc.value.length < 1) && 0 === t.form.temp_media_id_list.value.length ? "图片和文字至少填写一项" : t.form.desc.value.length > 500 ? "补充内容超长" : ""
    }
  },
  o = {
    navbar: {
      title: "补充材料",
      left: {
        text: "取消",
        css: "no-border"
      },
      right: {
        text: "提交",
        css: "primary",
        disabled: !0
      },
      realAppid: ""
    },
    isLoading: !1,
    appealType: 1,
    formDesc: "请补充留言",
    form: {
      complaint_id: "",
      desc: new r(""),
      temp_media_id_list: new r([])
    },
    needReason: !1,
    type: ""
  };
Page({
  behaviors: [n.default],
  data: o,
  onLoad: function(t) {
    console.log("onLoad", t);
    var e = t.type,
      a = t.complaintOrderId,
      n = t.realAppid,
      r = "material" === e ? "补充留言" : "补充凭证",
      i = "material" === e ? "请补充留言" : "请补充凭证";
    this.setData({
      "navbar.title": r,
      formDesc: i,
      "form.complaint_id": a,
      type: e,
      realAppid: n
    })
  },
  onTapSubmitBtn: function() {
    return t(this, void 0, void 0, (function() {
      var t, n, r, i, o, s, u, l, c;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            for (e.trys.push([0, 5, , 6]), t = this._checkForm(), n = {}, r = 0, i = t; r < i.length; r++) o = i[r], n["form." + o[0] + ".errMsg"] = o[1];
            return t.length > 0 ? (this.setData(n), wx.showToast({
              title: t[0][1],
              icon: "none",
              duration: 2e3
            }), [2]) : (wx.showLoading({
              title: "提交中"
            }), this.setData({
              submitBtnDisabled: !0
            }), s = {
              content: this.data.form.desc.value,
              mediaIdList: this.data.form.temp_media_id_list.value,
              complaintOrderId: parseInt(this.data.form.complaint_id, 10),
              realWxaproductAppid: this.data.realAppid
            }, "material" !== this.data.type ? [3, 2] : [4, a.default.addAppeal(s)]);
          case 1:
            return l = e.sent(), [3, 4];
          case 2:
            return [4, a.default.addProof(s)];
          case 3:
            l = e.sent(), e.label = 4;
          case 4:
            return u = l, wx.hideLoading(), console.log("onTapSubmitBtn", u), 0 === u.baseResp.errcode ? wx.showToast({
              title: "已提交",
              icon: "success",
              duration: 1e3,
              success: function() {
                wx.navigateBack()
              }
            }) : (wx.showToast({
              title: "提交失败,errcode:" + u.baseResp.errcode,
              icon: "none",
              duration: 2e3
            }), this.setData({
              submitBtnDisabled: !1
            })), [3, 6];
          case 5:
            return c = e.sent(), wx.hideLoading(), wx.showToast({
              title: "提交失败(" + JSON.stringify(c) + ")",
              icon: "none",
              duration: 2e3
            }), this.setData({
              submitBtnDisabled: !1
            }), console.error(c), [3, 6];
          case 6:
            return [2]
        }
      }))
    }))
  },
  onInputText: function(t) {
    var e = this,
      a = t.detail.value,
      n = t.currentTarget.dataset.name,
      r = {};
    r["form." + n + ".value"] = a, r["form." + n + ".errMsg"] = "", this.setData(r, (function() {
      if ("function" == typeof i[n]) {
        var t = i[n](e.data);
        "" !== t && (r["form." + n + ".errMsg"] = t, e.setData(r), console.debug("errMsg", n, t, a))
      }
      e._updateSubmitButton()
    }))
  },
  onUpdatePicList: function(t) {
    var e = this;
    this.setData({
      "form.temp_media_id_list.errMsg": "",
      "form.temp_media_id_list.value": t.detail.list.map((function(t) {
        return t.mediaId
      }))
    }, (function() {
      e._updateSubmitButton()
    }))
  },
  _updateSubmitButton: function() {
    var t = this._checkForm();
    this.setData({
      "navbar.right.disabled": 0 !== t.length
    })
  },
  _checkForm: function() {
    var t = [];
    for (var e in this.data.form)
      if ("function" == typeof i[e]) {
        var a = i[e](this.data);
        "" !== a && t.push([e, a])
      } return t
  }
});
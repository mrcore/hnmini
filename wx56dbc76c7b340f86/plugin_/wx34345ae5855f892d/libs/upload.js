var e = function(e, t, n, o) {
    return new(n || (n = Promise))((function(r, a) {
      function i(e) {
        try {
          l(o.next(e))
        } catch (e) {
          a(e)
        }
      }

      function d(e) {
        try {
          l(o.throw(e))
        } catch (e) {
          a(e)
        }
      }

      function l(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
          e(t)
        }))).then(i, d)
      }
      l((o = o.apply(e, t || [])).next())
    }))
  },
  t = function(e, t) {
    var n, o, r, a, i = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return a = {
      next: d(0),
      throw: d(1),
      return: d(2)
    }, "function" == typeof Symbol && (a[Symbol.iterator] = function() {
      return this
    }), a;

    function d(a) {
      return function(d) {
        return function(a) {
          if (n) throw new TypeError("Generator is already executing.");
          for (; i;) try {
            if (n = 1, o && (r = 2 & a[0] ? o.return : a[0] ? o.throw || ((r = o.return) && r.call(o), 0) : o.next) && !(r = r.call(o, a[1])).done) return r;
            switch (o = 0, r && (a = [2 & a[0], r.value]), a[0]) {
              case 0:
              case 1:
                r = a;
                break;
              case 4:
                return i.label++, {
                  value: a[1],
                  done: !1
                };
              case 5:
                i.label++, o = a[1], a = [0];
                continue;
              case 7:
                a = i.ops.pop(), i.trys.pop();
                continue;
              default:
                if (!(r = i.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== a[0] && 2 !== a[0])) {
                  i = 0;
                  continue
                }
                if (3 === a[0] && (!r || a[1] > r[0] && a[1] < r[3])) {
                  i.label = a[1];
                  break
                }
                if (6 === a[0] && i.label < r[1]) {
                  i.label = r[1], r = a;
                  break
                }
                if (r && i.label < r[2]) {
                  i.label = r[2], i.ops.push(a);
                  break
                }
                r[2] && i.ops.pop(), i.trys.pop();
                continue
            }
            a = t.call(e, i)
          } catch (e) {
            a = [6, e], o = 0
          } finally {
            n = r = 0
          }
          if (5 & a[0]) throw a[1];
          return {
            value: a[0] ? a[1] : void 0,
            done: !0
          }
        }([a, d])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.canUseC2CInfo = void 0;
var n, o = require("./util"),
  r = require("../common/utils/cache"),
  a = require("../common/utils/enmu"),
  i = require("../components/upload/consts/uploadStatus"),
  d = require("./reporter"),
  l = require("../components/upload/utils/utils"),
  s = require("../components/upload/utils/largeUploadUtil/index"),
  u = require("./clientIp"),
  c = require("./getOpenid"),
  p = require("./appWx"),
  f = require("./request/base/operateWXData");
! function(e) {
  e[e.UploadScene_None = 0] = "UploadScene_None", e[e.UploadScene_Mmec_Api_Imgupload = 1] = "UploadScene_Mmec_Api_Imgupload", e[e.UploadScene_Mmec_FrontEndA_BasicProduct = 2] = "UploadScene_Mmec_FrontEndA_BasicProduct", e[e.UploadScene_Mmec_FrontEndB_BasicProduct = 3] = "UploadScene_Mmec_FrontEndB_BasicProduct", e[e.UploadScene_Mmec_FrontEndA_LotteryProduct = 4] = "UploadScene_Mmec_FrontEndA_LotteryProduct", e[e.UploadScene_Mmec_FrontEndA_FlashSaleProduct = 5] = "UploadScene_Mmec_FrontEndA_FlashSaleProduct", e[e.UploadScene_Mmec_FrontEndB_Invoice = 6] = "UploadScene_Mmec_FrontEndB_Invoice", e[e.UploadScene_Mmec_FrontEndA_Finder = 7] = "UploadScene_Mmec_FrontEndA_Finder", e[e.UploadScene_Mmec_FrontEndB_Finder = 8] = "UploadScene_Mmec_FrontEndB_Finder", e[e.UploadScene_Mmec_FrontEndA_Appeal = 9] = "UploadScene_Mmec_FrontEndA_Appeal", e[e.UploadScene_Mmec_FrontEndB_Appeal = 10] = "UploadScene_Mmec_FrontEndB_Appeal", e[e.UploadScene_Mmec_FrontEndB_Member = 11] = "UploadScene_Mmec_FrontEndB_Member", e[e.UploadScene_Mmec_FrontEndB_ActivitySquare = 12] = "UploadScene_Mmec_FrontEndB_ActivitySquare", e[e.UploadScene_Mmec_FrontEndB_Express = 13] = "UploadScene_Mmec_FrontEndB_Express", e[e.UploadScene_Mmec_FrontEndC_Evaluation = 14] = "UploadScene_Mmec_FrontEndC_Evaluation", e[e.UploadScene_MmbizWxaProduct_FrontEndC_Evaluation = 15] = "UploadScene_MmbizWxaProduct_FrontEndC_Evaluation"
}(n || (n = {}));
var m = o.largerThanVersion("2.19.2"),
  _ = m || null !== p.default.getAppWx();
console.log("@@", m, _), exports.canUseC2CInfo = {
  canPluginUseC2C: m,
  canUseC2C: _,
  allowVideo: _,
  uploadMode: _ ? "C2C" : "MEDIAID"
};
var v = function() {
  function m() {
    var m = this;
    this.handleReportData = function(n) {
      var o = n.reportName,
        r = void 0 === o ? "" : o,
        a = n.key,
        i = void 0 === a ? "" : a,
        l = n.detail,
        s = void 0 === l ? {} : l,
        c = n.extKey,
        p = void 0 === c ? "" : c;
      return e(m, void 0, void 0, (function() {
        var e;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return "成功" === i && "总量" === i ? [3, 2] : (e = s, [4, u.default.getIp()]);
            case 1:
              e.ip = t.sent(), t.label = 2;
            case 2:
              return d.reporter.addReport({
                event_name: r,
                key: i,
                detail: JSON.stringify(s),
                ext_key: p
              }), d.reporter.send(), [2]
          }
        }))
      }))
    }, this.uploadFileOne = function(e, t, n, o) {
      return void 0 === t && (t = "MEDIAID"), void 0 === n && (n = "0"), void 0 === o && (o = []), e.isVideo ? m.UploadVideoC2C(e, n, o) : "MEDIAID" === t ? m.uploadFileMEDIAID(e.path) : "C2C" === t ? m.uploadFileC2C(e.path, n, o, e.size) : null
    }, this.uploadFileMEDIAID = function(n) {
      return e(m, void 0, void 0, (function() {
        var e, o, d = this;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              return [4, this.getUrlPassKeyAction()];
            case 1:
              return e = t.sent(), o = "https://open.weixin.qq.com/wxaweb/uploadimg2media?" + e, [2, new Promise((function(e, t) {
                d.uploadFile({
                  url: o,
                  filePath: n,
                  name: "file",
                  formData: {},
                  success: function(n) {
                    var o, d, l = {},
                      s = null;
                    try {
                      s = JSON.parse(n.data), l.errcode = null === (o = s.base_resp) || void 0 === o ? void 0 : o.errcode, l.errmsg = (null === (d = s.base_resp) || void 0 === d ? void 0 : d.errmsg) || "上传失败，请检查网络后重试"
                    } catch (e) {
                      console.log("JSON.parse", e), l.errcode = -1, l.errmsg = "上传失败，请检查网络后重试"
                    }
                    if (0 === l.errcode) {
                      var u = {
                        mediaId: s.temp_media_id,
                        remoteUrl: s.temp_pic_url,
                        status: i.uploadStatus.SUCCESS
                      };
                      e(u)
                    } else if (-1 === l.errcode) {
                      r.removeStorage(a.cacheKey.passKey);
                      u = {
                        errorInfo: "上传凭证过期，请重试",
                        status: i.uploadStatus.ERROR
                      };
                      t(u)
                    } else {
                      u = {
                        errorInfo: l.errmsg,
                        status: i.uploadStatus.ERROR
                      };
                      t(u)
                    }
                  },
                  fail: function(e) {
                    console.log("uploadFileMEDIAID media类型上传失败", e);
                    var n = {
                      errorInfo: "上传失败，请检查网络后重试",
                      status: i.uploadStatus.ERROR
                    };
                    t(n)
                  }
                })
              }))]
          }
        }))
      }))
    }, this.uploadFileC2C = function(r, a, d, s) {
      return new Promise((function(u, _) {
        (exports.canUseC2CInfo.canPluginUseC2C ? wx : p.default.getAppWx()).getFileSystemManager().readFile({
          filePath: r,
          success: function(r) {
            return e(m, void 0, void 0, (function() {
              var e, p, m, v, h, S, y, U, g, E, F, I, C, w, M = this;
              return t(this, (function(t) {
                switch (t.label) {
                  case 0:
                    return [4, Promise.all([c.default.getOpenid(), f.default("GetUploadTempImgAuth", {
                      uploadScene: n.UploadScene_MmbizWxaProduct_FrontEndC_Evaluation
                    })])];
                  case 1:
                    return e = t.sent(), p = e[0], m = e[1], v = m.disK, h = void 0 === v ? "" : v, S = m.disT, y = void 0 === S ? 0 : S, U = m.ext, g = void 0 === U ? "" : U, E = o.uuid(), F = {
                      "Content-Type": "application/json",
                      "X-Arguments": "apptype=160&filetype=20304&openid=" + p + "&groupid=" + a + "&taskid=" + E + "&dis_k=" + h + "&dis_t=" + y + "&ext=" + g
                    }, d.length && (I = JSON.stringify(l.getResizePicRule(d)), F["Pic-Operations"] = I), C = {}, w = Date.now(), wx.request({
                      url: "https://store.mp.video.tencent-cloud.com/adtimageupload",
                      method: "POST",
                      data: r.data,
                      header: F,
                      success: function(e) {
                        var t, n, o, r, a, l;
                        if (404 !== (null == e ? void 0 : e.statusCode)) {
                          var c = {
                            mediaId: "",
                            remoteUrl: null === (o = null === (n = null === (t = null == e ? void 0 : e.data) || void 0 === t ? void 0 : t.UploadResult) || void 0 === n ? void 0 : n.OriginalInfo) || void 0 === o ? void 0 : o.Location,
                            status: i.uploadStatus.SUCCESS
                          };
                          d.length && (c.resizeResultList = null === (l = null === (a = null === (r = null == e ? void 0 : e.data) || void 0 === r ? void 0 : r.UploadResult) || void 0 === a ? void 0 : a.ProcessResults) || void 0 === l ? void 0 : l.Object);
                          var p = {
                            requestHeader: F,
                            responseHeader: C,
                            data: e,
                            time: (Date.now() - w) / 1e3,
                            fileSize: s
                          };
                          M.handleReportData({
                            reportName: "c2cUpload",
                            key: "成功",
                            detail: p,
                            extKey: "" + (s || 0)
                          }), u(c)
                        } else {
                          c = {
                            mediaId: "",
                            errorInfo: JSON.stringify(e),
                            status: i.uploadStatus.ERROR
                          }, p = {
                            requestHeader: F,
                            responseHeader: C,
                            data: e,
                            time: (Date.now() - w) / 1e3,
                            fileSize: s
                          };
                          M.handleReportData({
                            reportName: "c2cUpload",
                            key: "失败",
                            detail: p,
                            extKey: "" + (s || 0)
                          }), _(c)
                        }
                      },
                      fail: function(e) {
                        var t = {
                            mediaId: "",
                            errorInfo: JSON.stringify(e),
                            status: i.uploadStatus.ERROR
                          },
                          n = {
                            requestHeader: F,
                            responseHeader: C,
                            data: e,
                            time: (Date.now() - w) / 1e3,
                            fileSize: s
                          };
                        M.handleReportData({
                          reportName: "c2cUpload",
                          key: "失败",
                          detail: n,
                          extKey: "" + (s || 0)
                        }), _(t)
                      }
                    }).onHeadersReceived((function(e) {
                      C = e
                    })), [2]
                }
              }))
            }))
          },
          fail: function(e) {
            console.log("readFile 读取文件失败", e);
            var t = {
              mediaId: "",
              errorInfo: "读取文件失败，请删除重试",
              status: i.uploadStatus.ERROR
            };
            m.handleReportData({
              reportName: "c2cUpload",
              key: "读取文件失败",
              detail: {
                data: "读取文件失败"
              },
              extKey: "" + (s || 0)
            }), _(t)
          }
        })
      }))
    }, this.UploadVideoC2C = function(n, r, a) {
      return e(m, void 0, void 0, (function() {
        var d = this;
        return t(this, (function(l) {
          return [2, new Promise((function(l, u) {
            return e(d, void 0, void 0, (function() {
              var d, p, f, m, _, v, h, S, y = this;
              return t(this, (function(U) {
                switch (U.label) {
                  case 0:
                    return m = function() {
                      if (d && p) {
                        var e = {
                          mediaId: "",
                          videoUrl: d,
                          remoteUrl: p,
                          isVideo: !0,
                          status: i.uploadStatus.SUCCESS
                        };
                        a.length && (e.resizeResultList = f), l(e)
                      }
                    }, [4, c.default.getOpenid()];
                  case 1:
                    return _ = U.sent(), v = o.uuid(), h = {
                      "X-Arguments": "apptype=162&filetype=20302&openid=" + _ + "&groupid=" + r + "&taskid=" + v
                    }, S = "https://store.mp.video.tencent-cloud.com", this.handleReportData({
                      reportName: "videoUpload",
                      key: "总量",
                      detail: h,
                      extKey: ""
                    }), new s.default({
                      file: n,
                      requestHeader: h,
                      fileId: v,
                      bizId: 50087,
                      initUrl: S + "/initupload",
                      uploadUrl: S + "/uploadpart",
                      finishUrl: S + "/finishupload",
                      videoInfoUrl: S + "/getplayinfo",
                      success: function(n) {
                        return e(y, void 0, void 0, (function() {
                          return t(this, (function(e) {
                            return d = n.playUrl, console.log("videoInfo", n), this.handleReportData({
                              reportName: "videoUpload",
                              key: "成功",
                              detail: n,
                              extKey: ""
                            }), m(), [2]
                          }))
                        }))
                      },
                      fail: function(e) {
                        var t = {
                          errorInfo: e.errorMsg,
                          status: i.uploadStatus.ERROR
                        };
                        y.handleReportData({
                          reportName: "videoUpload",
                          key: "失败",
                          detail: e,
                          extKey: ""
                        }), u(t)
                      }
                    }).upload(), this.uploadFileC2C(n.previewUrl || "", r, a, 0).then((function(e) {
                      p = e.remoteUrl, f = e.resizeResultList, m()
                    })).catch((function(e) {
                      u(e)
                    })), [2]
                }
              }))
            }))
          }))]
        }))
      }))
    }, this.getFileInfo = function(e, t) {
      return void 0 === t && (t = "md5"), new Promise((function(n, o) {
        wx.getFileInfo({
          filePath: e,
          digestAlgorithm: t,
          success: function(e) {
            n(e)
          },
          fail: function(e) {
            o(e)
          }
        })
      }))
    }
  }
  return m.prototype.requestPassKey = function() {
    return new Promise((function(e, t) {
      wx.operateWXData({
        apiName: "getGetPasskey",
        reqData: {},
        success: function(t) {
          var n = t;
          t.respData && (n = Object.assign(n, JSON.parse(t.respData.data))), console.debug("[CGI] requestPassKey Suc", n), e(o.convertToCamelCaseKey(n))
        },
        fail: function(e) {
          console.debug("[CGI] requestPassKey Fail", e), t(e)
        },
        complete: function() {}
      })
    }))
  }, m.prototype.getUrlPassKeyAction = function() {
    return e(this, void 0, void 0, (function() {
      var n = this;
      return t(this, (function(o) {
        return [2, new Promise((function(o, i) {
          return e(n, void 0, void 0, (function() {
            var e, n, d, l;
            return t(this, (function(t) {
              switch (t.label) {
                case 0:
                  if (e = r.getStorage(a.cacheKey.passKey)) return o(e), [2];
                  n = 0, setTimeout((function() {
                    0 === n && (wx.hideLoading(), i("获取图片凭证超时，请重试"))
                  }), 5e3), wx.showLoading({
                    title: ""
                  }), t.label = 1;
                case 1:
                  return t.trys.push([1, 3, , 4]), [4, this.getUrlPassKey()];
                case 2:
                  return d = t.sent(), n = 1, wx.hideLoading(), r.setStorage(a.cacheKey.passKey, d, 18e5), o(d), [3, 4];
                case 3:
                  return l = t.sent(), n = 1, wx.hideLoading(), i(l), [3, 4];
                case 4:
                  return [2]
              }
            }))
          }))
        }))]
      }))
    }))
  }, m.prototype.getUrlPassKey = function() {
    return e(this, void 0, void 0, (function() {
      var e, n, o, r;
      return t(this, (function(t) {
        switch (t.label) {
          case 0:
            return [4, this.requestPassKey()];
          case 1:
            return e = t.sent(), console.log("[CGI] passkeyResp", e), e.passkey && e.passTicket && e.uin ? (n = e.passkey, o = e.passTicket, r = e.uin, [2, "appId=" + wx.getAccountInfoSync().miniProgram.appId + "&uin=" + r + "&pass_key=" + n + "&pass_ticket=" + encodeURIComponent(o)]) : [2, ""]
        }
      }))
    }))
  }, m.prototype.uploadFile = function(e) {
    return wx.uploadFile(e)
  }, m
}();
exports.default = new v;
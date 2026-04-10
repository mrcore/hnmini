var t = require("../utils/encrypt_bak.js"),
  e = require("../utils/constants.js"),
  a = e.INLINE_DELIMETER,
  i = e.PARAM_DELIMETER,
  s = e.PARAM_PLACEHOLDER,
  o = require("../utils/util.js"),
  d = o.getNode,
  r = o.getRect,
  n = o.throttle,
  c = o.langConfig,
  l = require("../api/api.js"),
  u = l.validateCode,
  h = l.getConfig,
  g = require("../utils/encSM4"),
  p = require("../utils/encDES"),
  m = require("../utils/idf"),
  f = wx.getRealtimeLogManager();
Component({
  behaviors: ["wx://component-export"],
  export: function() {
    return {
      captcha: this
    }
  },
  ready: function() {
    var t = this;
    wx.getSystemInfo({
      success: function(e) {
        var a = e.SDKVersion.split("."),
          i = !0;
        (2 == Number(a[0]) && Number(a[1]) >= 9 || Number(a[0]) > 2) && (i = !1), ("windows" == e.platform || "devtools" == e.platform || "mac" == e.platform || i || "ios" == e.platform) && (t.data.isPc = !0, t.setData({
          isPc: !0
        })), e.windowWidth && e.windowWidth < 350 && t.setData({
          globalScale: Number((e.windowWidth / 392).toFixed(1))
        }), t.setData({
          mode: Math.round(e.pixelRatio),
          model: e.model
        })
      }
    }), this.data.mouseObj._lastTime = this.data.mouseObj._initialTime
  },
  data: {
    globalScale: 1,
    triggerPosLeft: 0,
    slideBarLeft: 0,
    slideIdentity: "",
    totalCount: 9,
    operationCount: 0,
    validateMsg: "",
    captchaShow: !1,
    closeIcon: !0,
    imageType: 1,
    isClickType: !1,
    reTriggerFlag: !1,
    clickTipWidth: 100,
    curMarkIdx: 1,
    markArr: [],
    mode: 1,
    fadeIn: !1,
    showLoading: !0,
    shakeAni: !1,
    tdcAni: !1,
    validateSuccess: !1,
    validateFail: !1,
    customConfig: !1,
    configColor: "#015bf8",
    isPc: !1,
    model: "",
    widthX: 42,
    heightX: 42,
    p10: "",
    viewArr: [],
    _fmOpt: {},
    recordUsedTime: 0,
    overPercent: 0,
    captchaUrl: "https://sphinx.tongdun.net",
    staticHost: "https://static.trustdecision.com",
    validateCodeObj: null,
    loadingImgSrc: "https://static.trustdecision.com/captcha/assets/loading.gif",
    timeRecord: {
      startDate: null,
      endDate: null
    },
    validateRecord: {
      slidecx: 0,
      slidecy: 0,
      triggerPosLeft: 0,
      duringValidate: !1,
      imgCnt: {},
      popCnt: {},
      slider: {}
    },
    propValue: 0,
    triggerValue: 0,
    _eventTypes: {
      Silence: 0,
      MouseMove: 1,
      MouseDown: 2,
      MouseUp: 3,
      ScrollDown: 4,
      ScrollUp: 5,
      KeyDown: 6,
      KeyUp: 7,
      Click: 10,
      DbClick: 11,
      MouseMoveSequence: 12,
      DragAndDrop: 13,
      Enter: 14,
      Others: "Z"
    },
    mouseObj: {
      _initialTime: (new Date).getTime(),
      _lastTime: null,
      _collection: [],
      _lastMousePoint: {
        x: 0,
        y: 0
      },
      _mouseCurrentDown: !1
    },
    slideTip: "",
    slideSuccessTip: "",
    slideFailTip: "",
    captchaTitle: ""
  },
  methods: {
    triggerCaptcha: function(t) {
      t.lang = t.lang || 1, t.maskClose = void 0 === t.maskClose ? 1 : t.maskClose;
      var e = this,
        a = "https://sphinx.tongdun.net";
      a = t.cpHost ? t.cpHost : a;
      var i = f.tag("plugin-common-info"),
        s = {
          plVer: "1.5.6",
          partner: t.partnerCode,
          appName: t.appName,
          model: this.data.model
        };
      if (t.blackbox && t.blackbox.length < 30 && (s.blackbox = t.blackbox), t.blackBox && t.blackBox.length < 30 && (s.blackbox = t.blackBox), i.info("baseLog", s), t.location) switch (t.location) {
        case "sg":
          a = "https://sgsphinx.tongdun.net";
          break;
        case "va":
          a = "https://vasphinx.tongdun.net";
          break;
        case "fraa":
          a = "https://fraasphinx.tongdun.net"
      }
      var o = "https://static.trustdecision.com";
      o = t.cpHost ? t.cpHost + "/sphinx/image/" : o, this.setData({
        _fmOpt: t,
        operationCount: 0,
        captchaUrl: a,
        staticHost: o,
        closeIcon: !!t.hideCloseIcon
      }, (function() {
        var a;
        if (t.cpHost) e.getInfo().then((function(t) {
          e.data.p10 = g(JSON.stringify(t)), a = e.assembleParamForEnterPrise(e.data.p10, 1, ""), u(e.data.captchaUrl, a, e.requestSuccess, e.requestFail, e)
        }));
        else try {
          a = e.assembleParam(t.blackbox || t.blackBox || "", 1, ""), u(e.data.captchaUrl, a, e.requestSuccess, e.requestFail, e), h(e.data.captchaUrl, {
            partnerCode: t.partnerCode,
            appName: t.appName
          }, e.configCall, e)
        } catch (t) {
          i.error("processErr", JSON.stringify(t).substr(0, 500))
        }
      }))
    },
    renderInit: function() {
      var t = this,
        e = t.data,
        a = e.staticHost;
      1 == Number(e.validateCodeObj.imageType) ? a += e.validateCodeObj.slideBgi : 3 == Number(e.validateCodeObj.imageType) ? a += e.validateCodeObj.imgClickImage : a += e.validateCodeObj.clickImage, e.isPc ? t.addViewArr(a, e.validateCodeObj.imageGeneral || e.validateCodeObj.bgImageSplitSequence) : d(this, "#tdCanvas", (function(i) {
        i && i.node ? t.getImage(i.node, a, e.validateCodeObj.imageGeneral || e.validateCodeObj.bgImageSplitSequence) : t.setData({
          isPc: !0
        }, (function() {
          t.addViewArr(a, e.validateCodeObj.imageGeneral || e.validateCodeObj.bgImageSplitSequence)
        }))
      }))
    },
    requestSuccess: function(t, e) {
      var a = e.data._fmOpt,
        i = f.tag("plugin-common-info");
      if (i.info("resLog", t.data), 200 == t.statusCode) {
        var s = t.data;
        if (e.data.validateCodeObj ? e.setData({
            operationCount: e.data.operationCount + 1
          }) : e.doRefresh = n(e.refreshCaptcha, 500), "200" == s.statusCode && s.needValidateCode) {
          var o = Number(s.validateCodeObj.imageType);
          if (5 == o || 6 == o || 7 == o) return void(a.onFail && a.onFail("不支持验证类型"));
          switch (e.data.imageType = o, e.data.isClickType = 1 != o, o) {
            case 1:
              e.preIdentity(e.data.staticHost + s.validateCodeObj.slideImage), e.setData({
                validateCodeObj: s.validateCodeObj,
                propValue: s.validateCodeObj.slideY / Number(s.validateCodeObj.mode || 1),
                triggerValue: 0,
                slideIdentity: e.data.staticHost + s.validateCodeObj.slideImage,
                captchaShow: !0,
                captchaTitle: c[a.lang - 1].slideTitle,
                imageType: o,
                isClickType: 1 != o
              }, (function() {
                e.setData({
                  fadeIn: !0,
                  tdcAni: !0
                }), e.renderInit()
              }));
              break;
            case 3:
              e.preClickTip(e.data.staticHost + s.validateCodeObj.imgClickTip), e.setData({
                validateCodeObj: s.validateCodeObj,
                imageTip: e.data.staticHost + s.validateCodeObj.imgClickTip,
                captchaShow: !0,
                imageType: o,
                isClickType: 1 != o,
                captchaTitle: c[a.lang - 1].clickTitle[o]
              }, (function() {
                e.setData({
                  fadeIn: !0,
                  tdcAni: !0
                }), e.renderInit()
              }));
              break;
            case 2:
            case 4:
            case 7:
              e.preClickTip(e.data.staticHost + s.validateCodeObj.clickTip), e.setData({
                validateCodeObj: s.validateCodeObj,
                imageTip: e.data.staticHost + s.validateCodeObj.clickTip,
                captchaShow: !0,
                imageType: o,
                isClickType: 1 != o,
                captchaTitle: c[a.lang - 1].clickTitle[o]
              }, (function() {
                e.setData({
                  fadeIn: !0,
                  tdcAni: !0
                }), e.renderInit()
              }))
          }
        }
        "200" !== s.statusCode || s.needValidateCode || (a.onSuccess && a.onSuccess(s.validateToken, s.seqId), e.closeCaptcha()), "200" !== s.statusCode && (i.error("serviceErr", t), setTimeout((function() {
          a.onFail && a.onFail(s.failMes, s.seqId), e.closeCaptcha()
        }), 1500))
      } else i.error("networkErr", t)
    },
    preIdentity: function(t) {
      var e = this;
      wx.getImageInfo({
        src: t,
        success: function(t) {
          t.width && t.height && e.setData({
            widthX: t.width / Number(e.data.validateCodeObj.mode || 1),
            heightX: t.height / Number(e.data.validateCodeObj.mode || 1)
          })
        }
      })
    },
    preClickTip: function(t) {
      var e = this;
      wx.getImageInfo({
        src: t,
        success: function(t) {
          var a = 150,
            i = 150;
          t && t.width && (i = .56 * t.width) < a && (a = i), e.setData({
            clickTipWidth: a
          })
        },
        complete: function(t) {}
      })
    },
    markClick: function(t) {
      var e = this.data.validateRecord,
        a = this;
      if (1 == Number(this.data.imageType)) return !1;
      e.slidecy || !e.imgCnt.left ? r(this, ".td-pop-center", (function(e) {
        a.data.validateRecord.imgCnt = e, a.addMark(t)
      })) : (a.data.validateRecord.slidecy = 0, a.addMark(t))
    },
    addMark: function(t) {
      var e = this.data,
        a = e.validateRecord,
        i = a.imgCnt,
        s = this;
      if (!a.duringValidate && !a.duringRefresh && !a.duringClose) {
        e.timeRecord || (e.timeRecord.startDate = new Date), 1 === e.curMarkIdx && (e.timeRecord.startDate = new Date);
        var o = Math.ceil((t.detail.x - i.left) / s.data.globalScale),
          d = Math.ceil((t.detail.y - i.top) / s.data.globalScale),
          r = {
            index: e.curMarkIdx,
            left: o,
            top: d,
            style: "background-color:" + e.configColor + ";left:" + o + "px;top:" + d + "px;"
          };
        if (e.curMarkIdx++, e.curMarkIdx > (3 != Number(e.imageType) ? e.validateCodeObj.characterNum : e.validateCodeObj.imgNum) + 1) return;
        e.markArr.push(r), e.curMarkIdx === (3 != Number(e.imageType) ? e.validateCodeObj.characterNum : e.validateCodeObj.imgNum) + 1 && setTimeout((function() {
          s.clickValidate()
        }), 200), this.setData({
          curMarkIdx: e.curMarkIdx,
          markArr: e.markArr
        })
      }
    },
    cancelMark: function(t) {
      if (!this.data.validateRecord.duringValidate) {
        var e = t.currentTarget.dataset.index,
          a = [];
        this.data.markArr.forEach((function(t, i, s) {
          t.index < e && a.push(t)
        })), this.setData({
          markArr: a,
          curMarkIdx: a.length + 1
        })
      }
    },
    validateSuccess: function(t, e) {
      var a = e.data._fmOpt;
      if (200 === t.statusCode) {
        var i = t.data;
        if ("200" === i.statusCode && i.needValidateCode) f.tag("plugin-common-info").info("validateFailLog", i), e.setData({
          validateSuccess: !1,
          validateFail: !0,
          validateMsg: c[a.lang - 1].failTip,
          shakeAni: !0,
          curMarkIdx: 1
        }), setTimeout((function() {
          e.setData({
            shakeAni: !1,
            markArr: []
          }), e.data.operationCount >= e.data.totalCount ? setTimeout((function() {
            a.onFail && a.onFail(c[a.lang - 1].op2Much), e.closeCaptcha()
          }), 1500) : (a.onFail && a.onFail("opFail", i.seqId), setTimeout((function() {
            switch (Number(i.validateCodeObj.imageType)) {
              case 1:
                e.preIdentity(e.data.staticHost + i.validateCodeObj.slideImage), e.data.validateRecord.duringValidate = !1, e.setData({
                  validateCodeObj: i.validateCodeObj,
                  propValue: i.validateCodeObj.slideY / Number(i.validateCodeObj.mode || 1),
                  triggerValue: 0,
                  slideIdentity: e.data.staticHost + i.validateCodeObj.slideImage,
                  showLoading: !0,
                  markArr: [],
                  validateSuccess: !1,
                  validateFail: !1,
                  operationCount: e.data.operationCount + 1
                }, (function() {
                  e.renderInit()
                }));
                break;
              case 3:
                var t = e.data.staticHost + i.validateCodeObj.imgClickTip;
                wx.downloadFile({
                  url: t,
                  success: function(t) {
                    200 === t.statusCode && (e.preClickTip(t.tempFilePath), e.setData({
                      validateCodeObj: i.validateCodeObj,
                      imageTip: t.tempFilePath,
                      captchaShow: !0,
                      validateSuccess: !1,
                      validateFail: !1,
                      operationCount: e.data.operationCount + 1
                    }, (function() {
                      e.setData({
                        fadeIn: !0,
                        tdcAni: !0
                      }), e.renderInit()
                    })))
                  }
                });
                break;
              case 4:
              case 7:
              case 2:
                var a = e.data.staticHost + i.validateCodeObj.clickTip;
                wx.downloadFile({
                  url: a,
                  success: function(t) {
                    200 === t.statusCode && (e.preClickTip(t.tempFilePath), e.setData({
                      validateCodeObj: i.validateCodeObj,
                      imageTip: t.tempFilePath,
                      captchaShow: !0,
                      validateSuccess: !1,
                      validateFail: !1,
                      operationCount: e.data.operationCount + 1
                    }, (function() {
                      e.setData({
                        fadeIn: !0,
                        tdcAni: !0
                      }), e.renderInit()
                    })))
                  }
                })
            }
          }), 1100))
        }), 400);
        if ("200" === i.statusCode && !i.needValidateCode) {
          var s = ((e.data.timeRecord.endDate.getTime() - e.data.timeRecord.startDate.getTime()) / 1e3).toFixed(2),
            o = e.setSpeed(s);
          e.setData({
            validateSuccess: !0,
            validateMsg: 1 == a.lang ? "速度 " + o.recordUsedTime + " 秒 超过 " + o.overPercent + "% 的用户" : "Verification passed",
            validateFail: !1
          }), setTimeout((function() {
            a.onSuccess && a.onSuccess(i.validateToken, i.seqId), e.closeCaptcha()
          }), 1500)
        }
        i.statusCode
      }
    },
    validateFail: function(t, e) {
      this.requestFail(t, e)
    },
    requestFail: function(t, e) {
      var a = e.data._fmOpt;
      503 == t.statusCode ? a.onFail && a.onFail(c[a.lang - 1].limitTip) : "request:fail timeout" == t.errMsg ? a.onFail && a.onFail(1 == a.lang ? "请求超时" : "request timeout") : a.onFail && a.onFail(t.errMsg), e.closeCaptcha()
    },
    addViewArr: function(e, a) {
      var i = this,
        s = this.data,
        o = s.viewArr,
        r = 320,
        n = 18 * r / 32,
        c = 8,
        l = s.validateCodeObj;
      switch (Number(l.imageType)) {
        case 1:
          n = 18 * (r = 320) / 32, c = 8, l.imageGeneral && (a = t.decryptFromBase64(a, (l.bgImageSplitSequence || "").substr(0, 16)));
          break;
        case 3:
        case 2:
        case 4:
        case 7:
          n = 18 * (r = 320) / 32, c = 8, l.imageGeneral && (a = t.decryptFromBase64(a, (l.bgImageSplitSequence || "").substr(0, 16)));
          break;
        case 5:
        case 6:
          r = 120, n = 120, c = 4
      }
      for (var u = 0; u < a.length; u++) {
        var h = parseInt(a[u], 16);
        if (h < c) {
          var g = h * (r / c);
          if (u < c) var p = -r / c * u,
            m = -n,
            v = 0;
          else p = -r / c * (u - c), m = -n / 2, v = 0
        } else {
          g = r / c * (h - c);
          if (u < c) p = -r / c * u, m = -n, v = n / 2;
          else p = -r / c * (u - c), m = -n / 2, v = n / 2
        }
        var b = "position: absolute; width: " + r / c + "px; height: " + n / 2 + "px; left:" + (Number(g) + 1) + "px; top:" + v + "px; background-image: url(" + e + ");background-position:" + p + "px " + m + "px;background-size:320px 180px;display:block;font-size:0px;v-align:bottom;line-height:0px";
        o.push({
          style: b,
          id: u
        })
      }
      this.data.validateRecord.duringValidate = !1, this.data.validateRecord.duringRefresh = !1, this.data.validateRecord.duringClose = !1, this.setData({
        viewArr: o,
        tdcAni: !0,
        showLoading: !1
      }, (function() {
        !i.data.isClickType && i.data.isPc && setTimeout((function() {
          d(i, ".td-slide-wrap", (function(t) {
            t && t.width && Number(t.width) > 0 || (f.tag("plugin-common-info").error("renderErr", i.data.model), i.data.reTriggerFlag || (i.closeCaptcha(), i.triggerCaptcha(i.data._fmOpt), i.setData({
              reTriggerFlag: !0
            })))
          }))
        }), 1e3)
      }))
    },
    getImage: function(e, a, i) {
      var s = this,
        o = s.data;
      e.width = 320, e.height = 180, e["z-index"] = 99;
      var d = {},
        r = {},
        n = null;
      n = o.isPc ? e.context : e.getContext("2d");
      var c = o.validateCodeObj.mode || 1,
        l = 320,
        u = 18 * l / 32,
        h = 8,
        g = o.validateCodeObj;
      switch (Number(g.imageType)) {
        case 1:
          e.width = 320 * Number(c), e.height = 180 * Number(c), l = 320 * Number(c), u = 18 * l / 32, h = 8, g.imageGeneral && (i = t.decryptFromBase64(i, (g.bgImageSplitSequence || "").substr(0, 16)));
          break;
        case 3:
        case 2:
        case 4:
        case 7:
          u = 18 * (l = 320) / 32, h = 8, g.imageGeneral && (i = t.decryptFromBase64(i, (g.bgImageSplitSequence || "").substr(0, 16)));
          break;
        case 5:
        case 6:
          l = 120, u = 120, h = 4
      }
      wx.downloadFile({
        url: a,
        success: function(t) {
          if (200 === t.statusCode) {
            var a = e.createImage();
            a.src = t.tempFilePath, a.onerror = function(t) {}, a.onload = function() {
              if (n.drawImage(a, 0, 0, Math.round(l / h) * h, 2 * Math.round(u / 2)), 7 != Number(g.imageType) || "0000000000000000" != i) {
                for (var t = 0; t < 2; t++) {
                  d[t] = {};
                  for (var e = 0; e < h; e++) {
                    var o = n.getImageData(Math.round(l / h) * e, Math.round(u / 2) * t, Math.round(l / h), Math.round(u / 2));
                    d[t][e] = o
                  }
                }
                r = [{}, {}];
                for (e = 0; e < i.length; e++) {
                  var c = parseInt(i[e], 16);
                  c < h ? (r[0][c] = {}, r[0][c] = e >= h ? d[1][e - h] : d[0][e]) : (r[1][c - h] = {}, r[1][c - h] = e >= h ? d[1][e - h] : d[0][e])
                }
                for (t = 0; t < 2; t++)
                  for (e = 0; e < h; e++) n.putImageData(r[t][e], Math.round(l / h) * e, Math.round(u / 2) * t);
                for (var p = n.getImageData(0, 0, l, u), m = p.data, f = Math.round(l / h), v = f; v < l; v += f)
                  for (var b = 0; b < u; b++) k(4 * (l * b + v - 1), -4), k(4 * (l * b + v), 4);
                for (var C = Math.round(u / 2), O = C; O < u; O += C)
                  for (var T = 0; T < l; T++) k(4 * (l * (O - 2) + T), -4 * l), k(4 * (l * O + T), 4 * l);
                n.putImageData(p, 0, 0)
              }

              function k(t, e) {
                (function(t, e) {
                  for (var a = 0, i = 0; i < t.length; i++) a += Math.abs(t[i] - e[i]);
                  return a <= 65 && a >= 20
                })([m[t + e], m[t + e + 1], m[t + e + 2], m[t + e + 3]], [m[t], m[t + 1], m[t + 2], m[t + 3]]) && (m[t] = m[t + e], m[t + 1] = m[t + e + 1], m[t + 2] = m[t + e + 2], m[t + 3] = m[t + e + 3])
              }
              s.data.validateRecord.duringValidate = !1, s.data.validateRecord.duringRefresh = !1, s.data.validateRecord.duringClose = !1, s.setData({
                tdcAni: !0,
                showLoading: !1
              })
            }
          }
        }
      })
    },
    assembleParam: function(e, o, d, r, n, c) {
      e = e || "|";
      var l = d || s,
        u = r || s,
        h = s,
        g = s,
        p = n || s,
        m = c || 0,
        f = s,
        v = (new Date).getTime(),
        b = Math.random().toString(16).substr(2),
        C = this.data._fmOpt.partnerCode + a + v + a + b,
        O = "rsp67ou9" + (v + a + b).substring(10, 18),
        T = this.data._fmOpt.mfaId,
        k = "ln94BZEnz9rJTuNXUBMUEa==" + i + C + i + this.data._fmOpt.partnerCode + i + this.data._fmOpt.appName + (T ? i + T : ""),
        S = e + i + o + i + this.data._fmOpt.lang,
        D = (t.aes("", O), t.aes(t.md5(k + i + S) + i + l + i + u + i + h + t.md5(""), O)),
        w = t.aes(g + i + p + i + m, O),
        x = t.generateMixed(8),
        y = t.aes(x + f, O);
      return {
        token: C,
        blackbox: e,
        p1: k,
        p2: S,
        p3: D,
        p4: w,
        p5: "mini",
        p6: y,
        p7: t.md5(y) + t.md5("") + t.generateMixed(32),
        p8: x,
        mode: this.data.mode
      }
    },
    assembleParamForEnterPrise: function(e, o, d, r, n, c) {
      var l = d || s,
        u = r || s,
        h = s,
        p = s,
        m = n || s,
        f = c || 0,
        v = s,
        b = (new Date).getTime(),
        C = Math.random().toString(16).substr(2),
        O = this.data._fmOpt.partnerCode + a + b + a + C,
        T = "rsp67ou9" + (b + a + C).substring(10, 18),
        k = "ln94BZEnz9rJTuNXUBMUEa==" + i + O + i + this.data._fmOpt.partnerCode + i + this.data._fmOpt.appName,
        S = "|" + i + o + i + this.data._fmOpt.lang,
        D = (t.aes("", T), t.aes(t.md5(k + i + S) + i + l + i + u + i + h + t.md5(""), T)),
        w = t.aes(p + i + m + i + f, T),
        x = t.generateMixed(8),
        y = t.aes(x + v, T),
        M = t.md5(y) + t.md5("") + t.generateMixed(32);
      return {
        token: O,
        blackbox: "|",
        p1: g(k),
        p2: g(S),
        p3: g(D),
        p4: g(w),
        p5: g("mini"),
        p6: g(y),
        p7: g(M),
        p8: g(x),
        p10: e,
        p11: this.data._fmOpt.p11 ? g(this.data._fmOpt.p11) : ""
      }
    },
    closeCaptcha: function() {
      this.data.validateRecord.duringValidate = !1, this.data.validateRecord.duringRefresh = !1, this.data.validateRecord.duringClose = !1, this.setData({
        showLoading: !0,
        captchaShow: !1,
        fadeIn: !1,
        validateSuccess: !1,
        validateFail: !1,
        markArr: [],
        curMarkIdx: 1
      }), this.data._fmOpt.close && this.data._fmOpt.close(), this.data._fmOpt.onClose && this.data._fmOpt.onClose()
    },
    maskCloseCaptcha: function() {
      1 == this.data._fmOpt.maskClose && this.closeCaptcha()
    },
    touchStart: function(t) {
      var e = this;
      this.data.validateRecord.duringValidate || (e.data.timeRecord.startDate = new Date, e.data.isPc ? r(e, ".td-pop-slidebar", (function(a) {
        r(e, ".td-pop-center", (function(i) {
          r(e, ".td-pop-cnt", (function(s) {
            e.data.validateRecord = {
              slidecx: t.touchPageX,
              slidecy: t.touchPageY,
              triggerPosLeft: t.touchPageX - a.left,
              slideBarOffset: a.left,
              imgCnt: i,
              popCnt: s,
              slider: a
            }
          }))
        })), e.setData({
          slideBarLeft: a.left,
          triggerPosLeft: t.touchPageX - a.left
        })
      })) : e.data.validateRecord = {
        slidecx: t.touchPageX,
        slidecy: t.touchPageY,
        triggerPosLeft: t.triggerPosLeft,
        slideBarOffset: t.slideBarOffset,
        imgCnt: t.imgCnt,
        popCnt: t.popCnt,
        slider: t.slider
      })
    },
    touchMove: function(t) {
      if (!this.data.validateRecord.duringValidate);
    },
    touchLeave: function(t) {
      var e = this;
      this.data.validateRecord.duringValidate || (e.data.validateRecord.duringValidate = !0, e.data.timeRecord.endDate = new Date, setTimeout((function() {
        var a = t.changedTouches[0].pageX - e.data.validateRecord.slideBarOffset - e.data.validateRecord.triggerPosLeft + 16;
        (a *= Number(e.data.validateCodeObj.mode || 1)) < 26 ? e.slideFail() : e.slideValidate(a)
      }), 100))
    },
    slideFail: function() {
      var t = this;
      t.data.validateRecord.duringValidate = !1, this.setData({
        validateSuccess: !1,
        validateFail: !0,
        validateMsg: c[t.data._fmOpt.lang - 1].slideTip,
        shakeAni: !0,
        propValue: t.data.validateCodeObj.slideY / Number(t.data.validateCodeObj.mode || 1),
        triggerValue: 0
      }), setTimeout((function() {
        t.setData({
          shakeAni: !1
        }), setTimeout((function() {
          t.setData({
            validateFail: !1,
            validateSuccess: !1
          })
        }), 1e3)
      }), 300)
    },
    slideValidate: function(t) {
      var e, a = Math.round(t) + "|10|" + (new Date).getTime(),
        i = this.data.timeRecord.endDate.getTime() - this.data.timeRecord.startDate.getTime(),
        s = this.data._fmOpt;
      e = s.cpHost ? this.assembleParamForEnterPrise(this.data.p10, 3, JSON.stringify(this.data.validateCodeObj), a, this.getPhase2Data(this.data.validateRecord.slidecx, this.data.validateRecord.slidecy), i) : this.assembleParam(s.blackbox || s.blackBox || "", 3, JSON.stringify(this.data.validateCodeObj), a, this.getPhase2Data(this.data.validateRecord.slidecx, this.data.validateRecord.slidecy), i);
      var o = this.data.captchaUrl;
      this.setData({
        tdcAni: !1
      }), u(o, e, this.validateSuccess, this.validateFail, this)
    },
    clickValidate: function() {
      var t = !1,
        e = 0,
        a = this.data.validateCodeObj;
      switch (Number(a.imageType)) {
        case 3:
          e = a.imgNum;
          break;
        case 2:
        case 4:
        case 7:
          e = a.characterNum
      }
      this.data.validateRecord.duringValidate = !0, this.data.timeRecord.endDate = new Date;
      for (var i = "", s = this.data.markArr, o = 0; o < e; o++) {
        var d = {};
        switch (Number(a.imageType)) {
          case 3:
          case 2:
          case 4:
          case 7:
            (d = s.find((function(t) {
              return t.index == o + 1
            }))) && d.left ? i += d.left + "|" + d.top + "|" + (new Date).getTime() + "^" : t = !0
        }
      }
      if (t) this.data.validateRecord.duringValidate = !1;
      else {
        var r, n = this.data.timeRecord.endDate.getTime() - this.data.timeRecord.startDate.getTime(),
          c = this.data._fmOpt,
          l = i;
        r = c.cpHost ? this.assembleParamForEnterPrise(this.data.p10, 3, JSON.stringify(this.data.validateCodeObj), l, this.getPhase2Data(this.data.validateRecord.slidecx, this.data.validateRecord.slidecy, "click"), n) : this.assembleParam(c.blackbox || c.blackBox || "", 3, JSON.stringify(this.data.validateCodeObj), l, this.getPhase2Data(this.data.validateRecord.slidecx, this.data.validateRecord.slidecy, "click"), n);
        var h = this.data.captchaUrl;
        this.setData({
          tdcAni: !1
        }), u(h, r, this.validateSuccess, this.validateFail, this)
      }
    },
    setSpeed: function(t) {
      var e = 78;
      switch (Math.floor(t)) {
        case 0:
          e = 97;
          break;
        case 1:
          e = 93;
        case 2:
          e = 91;
          break;
        case 3:
          e = 87;
          break;
        case 4:
          e = 83
      }
      return this.setData({
        recordUsedTime: t,
        overPercent: e
      }), {
        recordUsedTime: t,
        overPercent: e
      }
    },
    throttleRefresh: function() {
      this.doRefresh()
    },
    refreshCaptcha: function(t) {
      var e = this,
        a = this.data._fmOpt;
      if (e.data.operationCount >= e.data.totalCount) setTimeout((function() {
        a.onFail && a.onFail(c[a.lang - 1].op2Much), e.closeCaptcha()
      }), 1500);
      else {
        var i;
        this.data.validateRecord.duringRefresh = !0, e.setData({
          showLoading: !0,
          validateSuccess: !1,
          validateFail: !1,
          tdcAni: !1,
          markArr: [],
          curMarkIdx: 1
        }), i = e.data._fmOpt.cpHost ? this.assembleParamForEnterPrise(e.data.p10, 2, JSON.stringify(this.data.validateCodeObj)) : this.assembleParam(a.blackbox || a.blackBox || "", 2, JSON.stringify(this.data.validateCodeObj));
        var s = this.data.captchaUrl;
        u(s, i, this.requestSuccess, this.requestFail, this)
      }
    },
    configCall: function(t, e) {
      var a = null;
      try {
        if (a = t.trim().replace(/^configCall\(/g, "").replace(/\)/g, "")) {
          var i = JSON.parse(a);
          i && 200 == i.statusCode && (i.version && "2.0" == i.version ? (e.setData({
            configColor: i.color || "#015bf8"
          }), 1 == i.logoShowSwitch ? e.setData({
            logoUrl: e.data.staticHost + (i.mainLogoUrl || "/captcha/main/icon/tdlogo.png?v=2.0"),
            customConfig: !0
          }) : e.setData({
            customConfig: !1
          })) : e.setData({
            customConfig: 0 === i.mainCustomSwitch
          }))
        }
      } catch (t) {
        console.log(t)
      }
    },
    setMouseMoveAction: function() {
      var t = this.data.mouseObj._collection,
        e = this.data._eventTypes;
      if (t.length) {
        var a = t[t.length - 1];
        a && a.type === e.MouseMove && (a.Action = e.MouseMoveSequence)
      }
    },
    eventStart: function(t) {
      try {
        var e = this;
        this.setData({
          _lastTime: (new Date).getTime()
        }, (function() {
          var a = e.data.mouseObj._lastTime,
            i = e.data._eventTypes,
            s = e.data.mouseObj._collection;
          e.setMouseMoveAction(), s.push({
            type: i.MouseDown,
            time: a,
            Action: "",
            op_x: t.changedTouches[0].pageX,
            op_y: t.changedTouches[0].pageY
          }), e.data.mouseObj._mouseCurrentDown = !0
        }))
      } catch (t) {
        console.log(t)
      }
    },
    eventMove: function(t) {
      try {
        var e = this.data.mouseObj._lastTime,
          a = this.data._eventTypes,
          i = this.data.mouseObj._lastTime,
          s = this.data.mouseObj._collection,
          o = s[s.length - 1];
        if (o && o.type === a.MouseMove && Math.abs(e - o.time) < 10 && Math.abs(o.op_x - i.x) < 3 && Math.abs(o.op_y - i.y) < 3) return;
        s.push({
          type: a.MouseMove,
          time: (new Date).getTime(),
          Action: "",
          op_x: t.changedTouches[0].pageX,
          op_y: t.changedTouches[0].pageY
        }), this.data.mouseObj._lastTime = (new Date).getTime(), this.data.mouseObj._lastMousePoint = {
          x: t.changedTouches[0].pageX,
          y: t.changedTouches[0].pageY
        }
      } catch (t) {
        console.log(t)
      }
    },
    eventLeave: function(t) {
      try {
        this.data.mouseObj._lastTime = (new Date).getTime(), this.data.mouseObj._mouseCurrentDown = !1;
        var e = this.data.mouseObj._collection,
          a = this.data._eventTypes,
          i = this.data.mouseObj._lastTime;
        e.push({
          type: a.MouseUp,
          time: i,
          Action: "",
          op_x: t.changedTouches[0].pageX,
          op_y: t.changedTouches[0].pageY
        });
        var s = e[e.length - 1];
        s.type === a.MouseUp && (e[e.length - 2] && e[e.length - 2].type === a.MouseMove ? s.Action = a.DragAndDrop : s.Action = a.Click)
      } catch (t) {
        console.log(t)
      }
    },
    get36Str: function(t) {
      return Math.round(t).toString(36)
    },
    getPhase2Data: function(t, e, a) {
      var i = this.data.globalScale,
        s = this.data.validateRecord.popCnt,
        o = this.data.validateRecord.slider,
        d = this.data.validateRecord.imgCnt,
        r = this.data.validateCodeObj,
        n = this.data.mouseObj._initialTime,
        c = this.data.mouseObj._collection,
        l = "",
        u = "",
        h = function(t) {
          return 1 !== i && t > s.left && (t = s.left + (t - s.left) / i), t
        },
        g = function(t) {
          return 1 !== i && t > s.top && (t = s.top + (t - s.top) / i), t
        };
      "click" === a ? l = this.get36Str(h(d.left)) + "," + this.get36Str(g(d.top)) + "," + this.get36Str(h(d.left + 320)) + "," + this.get36Str(g(d.top) + 180) + ",2,1," + this.get36Str(n) : "3dClick" === a || (o.top -= 4, l = this.get36Str(h(o.left)) + "," + this.get36Str(g(o.top)) + "," + this.get36Str(h(o.left) + 42 * i) + "," + this.get36Str(g(o.top) + 40) + "," + this.get36Str(h(t)) + "," + this.get36Str(g(e)) + "," + this.get36Str(h(d.left)) + "," + this.get36Str(g(d.top) + r.slideY) + ",1,1," + this.get36Str(n));
      for (var p = 0, m = c.length; p < m; p++) {
        var f = c[p];
        u += this.get36Str(f.time - n) + "," + this.get36Str(f.type) + "," + this.get36Str(h(f.op_x)) + "," + this.get36Str(g(f.op_y)) + (f.Action ? "," + this.get36Str(f.Action) : "") + "|"
      }
      this.data.mouseObj._collection = [];
      var v = (l + "%").length,
        b = u.length;
      if (b > 10200 - v) {
        var C = b - (10200 - v);
        (u = u.substring(C, b - 1).split("|")).shift(), u = u.join("|") + "|"
      }
      return l + "%" + u
    },
    getInfo: function() {
      return Promise.all([this.getConnectedWifi(), this.getSystemInfo(), this.getScreenBrightness()]).then((function(t) {
        var e = t[0].wifi,
          a = void 0 === e ? {} : e,
          i = a.BSSID,
          s = a.SSID,
          o = t[1],
          d = o.brand,
          r = o.platform,
          n = o.model,
          c = t[2].value,
          l = m();
        return {
          idf: l,
          deviceType: "mini",
          b: "aaa" + p(JSON.stringify({
            systemInfo: {
              brand: d,
              platform: r,
              model: n
            },
            screenBrightness: c
          }), l),
          e: p(JSON.stringify({
            BSSID: i,
            SSID: s
          }), l)
        }
      }))
    },
    getConnectedWifi: function() {
      return new Promise((function(t) {
        return wx.startWifi({
          success: function() {
            wx.getConnectedWifi({
              success: t,
              fail: function(e) {
                t({})
              }
            })
          },
          fail: function() {
            t({})
          }
        })
      }))
    },
    getSystemInfo: function() {
      return new Promise((function(t) {
        return wx.getSystemInfo({
          success: t,
          fail: function() {
            t({})
          }
        })
      }))
    },
    getScreenBrightness: function() {
      return new Promise((function(t) {
        return wx.getScreenBrightness({
          success: t,
          fail: function() {
            t({})
          }
        })
      }))
    }
  }
});
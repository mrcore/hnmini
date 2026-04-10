Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = r(require("./loginUtils")),
  n = r(require("./cmsUtil")),
  o = r(require("../base/requests/umReqs")),
  i = r(require("../utils/constant")),
  s = require("./dateutil");

function r(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var a = {
    ffpMemberRealnameCheck: function(o, s, r) {
      return "4" != t.default.getUserType() || (!!t.default.getMemberIdNo() || (i.default.SSO_SOURCE_CODES.HUAPP == s ? o.show({
        text: "请先在会员档案里补充身份证件信息后重新授权微信实名认证",
        btns: {
          noBtn: {
            text: "会员档案",
            icon: !1,
            cbk: function() {
              n.default.menuClick({
                name: "会员档案",
                value: "USER_HYDA_FFPMEMBER_CID",
                link: "/pages/common/pageH5/pageH5?shortLink=userProfile&title=会员档案&isLogin=true",
                clickAction: "h5ShortLink",
                isLogin: "1"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: a.getReturnAppData(r, "0", ""),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          },
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == s ? o.show({
        text: "请先在会员档案里补充身份证件信息后重新授权微信实名认证",
        btns: {
          noBtn: {
            text: "会员档案",
            icon: !1,
            cbk: function() {
              n.default.menuClick({
                name: "会员档案",
                value: "USER_HYDA_FFPMEMBER_CID",
                link: "/pages/common/pageH5/pageH5?shortLink=userProfile&title=会员档案&isLogin=true",
                clickAction: "h5ShortLink",
                isLogin: "1"
              })
            }
          },
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          },
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          }
        }
      }) : o.show({
        isShowClose: !1,
        text: "抱歉，目前仅支持身份证实名认证，您的会员档案中无相关证件，请您至会员档案添加后重试。",
        btns: {
          okBtn: {
            text: "会员档案",
            icon: !1,
            cbk: function() {
              n.default.menuClick({
                name: "会员档案",
                value: "USER_HYDA_FFPMEMBER_CID",
                link: "/pages/common/pageH5/pageH5?shortLink=userProfile&title=会员档案&isLogin=true",
                clickAction: "h5ShortLink",
                isLogin: "1"
              })
            }
          }
        }
      }), !1))
    },
    getReturnAppData: function(t, e, n) {
      var o = {
        businessCode: t,
        success: e
      };
      return JSON.stringify(o)
    },
    isNotSupportFacialRecognition: function(t, n, o, s) {
      i.default.SSO_SOURCE_CODES.HUAPP == n ? t.show({
        isShowClose: !1,
        text: s,
        btns: {
          noBtn: {
            text: "留在小程序",
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: a.getReturnAppData(o, "0", ""),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == n ? t.show({
        isShowClose: !1,
        text: s,
        btns: {
          noBtn: {
            text: "留在小程序",
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          }
        }
      }) : t.show({
        isShowClose: !1,
        text: s,
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {
              wx.navigateBack({
                delta: 1,
                fail: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                }
              })
            }
          }
        }
      })
    },
    success: function(t, n, o, s, r, a) {
      i.default.SSO_SOURCE_CODES.HUAPP == o ? n.show({
        text: "已完成实名认证，请点击【返回】继续办理业务",
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: this.getReturnAppData(s, "1", r),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == o ? n.show({
        text: "已完成实名认证，请点击【返回】继续办理业务",
        btns: {
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          },
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          }
        }
      }) : n.show({
        isShowClose: !1,
        text: "实名认证成功",
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {
              var e = t.getOpenerEventChannel();
              console.log("eventChannel", e), wx.navigateBack({
                delta: 1,
                success: function(t) {
                  e && e.emit("realnameSuccess", {
                    dataKey: r,
                    realnameInfo: a
                  })
                },
                fail: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                }
              })
            }
          }
        }
      })
    },
    fail: function(t, n, o, s, r) {
      var a = r;
      s && (a = "100010106" == s || "200011001" == s ? "金鹏会员信息已变更，无法完成认证，请返回选择其他方式" : r ? "微信实名认证失败，原因：" + r : "微信实名认证失败，请返回选择其他方式"), a || (a = "微信认证失败，请返回选择其他方式认证"), i.default.SSO_SOURCE_CODES.HUAPP == n ? t.show({
        text: a,
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: this.getReturnAppData(o, "0", ""),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : n == i.default.SSO_SOURCE_CODES.HUWechatH5 ? t.show({
        isShowClose: !0,
        text: a,
        btns: {
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          },
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          }
        }
      }) : t.show({
        isShowClose: !1,
        text: a,
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {}
          }
        }
      })
    },
    updateUserInfo: function(t) {
      return new Promise((function(e, n) {
        if (t) {
          var i = {
            action: "1"
          };
          o.default.queryUserInfo({
            data: i
          }).then((function(t) {
            e()
          })).catch((function(t) {
            console.error(t), e()
          }))
        } else e()
      }))
    },
    lightUserRegisterFfpSuccess: function(t, n, o, s) {
      i.default.SSO_SOURCE_CODES.HUAPP == n ? t.show({
        text: "注册实名会员成功",
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          noBtn: {
            text: "确认",
            icon: !1,
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: this.getReturnAppData(o, "1", s),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == n ? t.show({
        text: "注册实名会员成功",
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          noBtn: {
            text: "确认",
            icon: !1,
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          }
        }
      }) : t.show({
        isShowClose: !1,
        text: "注册实名会员成功",
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          }
        }
      })
    },
    lightUserRegisterFfpFail: function(t, n, o, s, r) {
      var a = r;
      s && (a = r ? "实名注册会员失败，原因：" + r : "实名注册会员失败，请返回选择其他方式"), a || (a = "实名注册会员失败，请返回选择其他方式"), i.default.SSO_SOURCE_CODES.HUAPP == n ? t.show({
        text: a,
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          noBtn: {
            text: "确认",
            icon: !1,
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回",
            icon: !1,
            autoClose: !1,
            data: this.getReturnAppData(o, "0", ""),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == n ? t.show({
        text: a,
        btns: {
          closeBtn: {
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          noBtn: {
            text: "确认",
            icon: !1,
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          okBtn: {
            text: "返回",
            autoClose: !1,
            cbk: function() {
              return console.log("HUWechatH5 return"), wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram({
                success: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                },
                fail: function(t) {
                  console.error("exitMiniProgram fail", e), wx.showToast({
                    title: "请您手动点击小程序右上角关闭按钮返回",
                    icon: "none",
                    duration: 3e3,
                    mask: !0
                  })
                }
              }) : wx.showToast({
                title: "请您手动点击小程序右上角关闭按钮返回",
                icon: "none",
                duration: 3e3,
                mask: !0
              }), !1
            }
          }
        }
      }) : t.show({
        isShowClose: !1,
        text: "注册未通过，请检查注册信息后重试",
        btns: {
          okBtn: {
            text: "重试",
            cbk: function() {}
          }
        }
      })
    },
    faceFailVerify: function() {
      return new Promise((function(t, e) {
        n.default.getAppletCmsConfig(i.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.type, i.default.APPLET_CMS_CONFIG_TYPE.APPLET_BASIC.name.REALNAME_FACE_FAIL_COUNT).then((function(n) {
          var o = wx.getStorageSync(i.default.REALNAME_FACE_FAIL_COUNT_KEY),
            r = new Date,
            a = s.DateUtil.getDateDetailObj(r).yyyyMMddStr;
          if (o && a != o.date) return t();
          n && o && parseInt(o.count) >= parseInt(n) ? e() : t()
        })).catch((function(e) {
          t()
        }))
      }))
    },
    faceFailVerifyFail: function(t, e, n) {
      i.default.SSO_SOURCE_CODES.HUAPP == e ? t.show({
        isShowClose: !1,
        text: "抱歉，您今天人脸核身失败次数达到限制，暂时无法使用该功能，请您明天再试",
        btns: {
          noBtn: {
            text: "留在小程序",
            cbk: function() {
              wx.switchTab({
                url: "/pages/user/index/index"
              })
            }
          },
          returnAppBtn: {
            text: "返回APP",
            icon: !1,
            autoClose: !1,
            data: a.getReturnAppData(n, "0", ""),
            cbk: function() {
              return !1
            },
            returnAppError: function(t) {
              console.error(t), wx.showToast({
                title: "返回失败",
                icon: "none"
              })
            }
          }
        }
      }) : i.default.SSO_SOURCE_CODES.HUWechatH5 == e ? t.show({
        isShowClose: !1,
        text: "抱歉，您今天人脸核身失败次数达到限制，暂时无法使用该功能，请您明天再试",
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {
              wx.canIUse("exitMiniProgram") ? wx.exitMiniProgram() : wx.switchTab({
                url: "/pages/index/index"
              })
            }
          }
        }
      }) : t.show({
        isShowClose: !1,
        text: "抱歉，您今天人脸核身失败次数达到限制，暂时无法使用该功能，请您明天再试",
        btns: {
          okBtn: {
            text: "我知道了",
            cbk: function() {
              wx.navigateBack({
                delta: 1,
                fail: function() {
                  wx.switchTab({
                    url: "/pages/index/index"
                  })
                }
              })
            }
          }
        }
      })
    },
    addFaceFailCount: function() {
      var t = new Date,
        e = s.DateUtil.getDateDetailObj(t).yyyyMMddStr,
        n = wx.getStorageSync(i.default.REALNAME_FACE_FAIL_COUNT_KEY);
      n && e == n.date ? n.count = n.count + 1 : n = {
        date: e,
        count: 1
      }, wx.setStorageSync(i.default.REALNAME_FACE_FAIL_COUNT_KEY, n)
    }
  },
  c = a;
exports.default = c;
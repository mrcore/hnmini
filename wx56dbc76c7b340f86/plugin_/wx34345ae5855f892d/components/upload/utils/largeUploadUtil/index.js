var e = function() {
    return (e = Object.assign || function(e) {
      for (var i, t = 1, n = arguments.length; t < n; t++)
        for (var r in i = arguments[t]) Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r]);
      return e
    }).apply(this, arguments)
  },
  i = function(e, i, t, n) {
    return new(t || (t = Promise))((function(r, s) {
      function o(e) {
        try {
          a(n.next(e))
        } catch (e) {
          s(e)
        }
      }

      function u(e) {
        try {
          a(n.throw(e))
        } catch (e) {
          s(e)
        }
      }

      function a(e) {
        var i;
        e.done ? r(e.value) : (i = e.value, i instanceof t ? i : new t((function(e) {
          e(i)
        }))).then(o, u)
      }
      a((n = n.apply(e, i || [])).next())
    }))
  },
  t = function(e, i) {
    var t, n, r, s, o = {
      label: 0,
      sent: function() {
        if (1 & r[0]) throw r[1];
        return r[1]
      },
      trys: [],
      ops: []
    };
    return s = {
      next: u(0),
      throw: u(1),
      return: u(2)
    }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
      return this
    }), s;

    function u(s) {
      return function(u) {
        return function(s) {
          if (t) throw new TypeError("Generator is already executing.");
          for (; o;) try {
            if (t = 1, n && (r = 2 & s[0] ? n.return : s[0] ? n.throw || ((r = n.return) && r.call(n), 0) : n.next) && !(r = r.call(n, s[1])).done) return r;
            switch (n = 0, r && (s = [2 & s[0], r.value]), s[0]) {
              case 0:
              case 1:
                r = s;
                break;
              case 4:
                return o.label++, {
                  value: s[1],
                  done: !1
                };
              case 5:
                o.label++, n = s[1], s = [0];
                continue;
              case 7:
                s = o.ops.pop(), o.trys.pop();
                continue;
              default:
                if (!(r = o.trys, (r = r.length > 0 && r[r.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                  o = 0;
                  continue
                }
                if (3 === s[0] && (!r || s[1] > r[0] && s[1] < r[3])) {
                  o.label = s[1];
                  break
                }
                if (6 === s[0] && o.label < r[1]) {
                  o.label = r[1], r = s;
                  break
                }
                if (r && o.label < r[2]) {
                  o.label = r[2], o.ops.push(s);
                  break
                }
                r[2] && o.ops.pop(), o.trys.pop();
                continue
            }
            s = i.call(e, o)
          } catch (e) {
            s = [6, e], n = 0
          } finally {
            t = r = 0
          }
          if (5 & s[0]) throw s[1];
          return {
            value: s[0] ? s[1] : void 0,
            done: !0
          }
        }([s, u])
      }
    }
  };
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = require("./config"),
  r = require("./utils"),
  s = require("./api"),
  o = function(o) {
    var u = this;
    this.videoId = "", this.fileName = "", this.uKey = "", this.isFinish = !1, this.resultChunkList = [], this.progressInfo = {
      type: 1,
      progress: 0,
      uploadedSize: 0,
      averageSpeed: 0,
      costTime: 0,
      exceptTotalTime: 0,
      exceptNeedTime: 0
    }, this.progressTime = {
      beginTime: 0,
      totalTime: 0,
      uploadTime: 0,
      coverTime: 0,
      baseTime: 0
    }, this.errorInfoList = [], this.success = function(e) {
      u.isFinish || (u.isFinish = !0, u.progressTime.totalTime = Date.now() - u.progressTime.beginTime, e.progressTime = u.progressTime, u.config.success(e), u.complete(e))
    }, this.fail = function(e) {
      if (!u.isFinish) {
        u.isFinish = !0, u.progressTime.totalTime = Date.now() - u.progressTime.beginTime;
        var i = {
          videoId: u.videoId,
          fileName: u.fileName,
          uKey: u.uKey,
          errorMsg: e,
          progressTime: u.progressTime,
          errorInfoList: u.errorInfoList
        };
        u.config.fail(i), u.complete(i)
      }
    }, this.progress = function(e) {
      u.progressInfo.type = e, u.config.progress(u.progressInfo)
    }, this.complete = function(e) {
      u.config.complete(e)
    }, this.upload = function() {
      return i(u, void 0, void 0, (function() {
        return t(this, (function(e) {
          switch (e.label) {
            case 0:
              return this.errorInfoList = [], this.progressTime = {
                beginTime: 0,
                totalTime: 0,
                uploadTime: 0,
                coverTime: 0,
                baseTime: 0
              }, this.progressTime.beginTime = Date.now(), [4, this.initUpload()];
            case 1:
              return e.sent(), this.isFinish ? [2] : [4, this.uploadPart()];
            case 2:
              return e.sent(), this.isFinish ? [2] : [4, this.finishUpload()];
            case 3:
              return e.sent(), this.progressTime.uploadTime = Date.now() - this.progressTime.beginTime, this.isFinish ? [2] : [4, this.getVideoBaseInfo()];
            case 4:
              return e.sent(), [2]
          }
        }))
      }))
    }, this.initUpload = function() {
      return i(u, void 0, void 0, (function() {
        var i, n, r, o, u, a, c;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              i = this.config, n = i.file.path.split("."), r = {
                bizId: i.bizId,
                fileUpInfo: {
                  fileId: i.fileId,
                  fileType: n[n.length - 1],
                  fileSize: Number(i.file.size)
                }
              }, o = e({
                "Content-Type": "application/json"
              }, i.requestHeader), t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, s.request(i.initUrl, s.MethodType.POST, r, o, this.config.timeout)];
            case 2:
              return u = t.sent(), 0 === (a = u.data).code ? (console.log("视频申请上传成功", u), this.videoId = null == a ? void 0 : a.videoId, this.fileName = null == a ? void 0 : a.fileName, this.uKey = null == a ? void 0 : a.uKey, this.progress(1)) : (this.errorInfoList.push({
                type: "init",
                info: u
              }), console.log("申请上传失败", u), this.fail("视频申请上传失败，请重新上传")), [3, 4];
            case 3:
              return c = t.sent(), console.log("e initUpload", c), this.errorInfoList.push({
                type: "init",
                info: c
              }), this.fail("视频申请上传失败，请重新上传"), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    }, this.uploadPart = function() {
      return i(u, void 0, void 0, (function() {
        var e, n, o, u, a, c, l, f, h, p, d, m, g = this;
        return t(this, (function(v) {
          return e = [], n = r.sliceFile(this.config.file, this.config.chunkSize), o = 0, u = n.length, a = function() {}, c = function() {}, l = function() {
            c(), a()
          }, f = Date.now(), h = n.length, p = function() {
            var e = h - u,
              i = Number((e / h).toFixed(4)),
              t = e * g.config.chunkSize,
              n = (Date.now() - f) / 1e3,
              r = Math.floor(t / n),
              s = g.config.file.size / r,
              o = 1 === i ? 0 : (g.config.file.size - t) / r;
            g.progressInfo = {
              type: 2,
              progress: i,
              uploadedSize: t,
              averageSpeed: r,
              costTime: Number(n.toFixed(2)),
              exceptTotalTime: Number(s.toFixed(2)),
              exceptNeedTime: Number(o.toFixed(2))
            }, g.progress(2)
          }, d = function(a) {
            return i(g, void 0, void 0, (function() {
              var c = this;
              return t(this, (function(f) {
                return [2, new Promise((function(f) {
                  return i(c, void 0, void 0, (function() {
                    var i, c, h, d = this;
                    return t(this, (function(t) {
                      switch (t.label) {
                        case 0:
                          return i = a.partNum, a.hasRetry < this.config.maxChunkRetry + 1 ? (a.hasRetry++, o++, [4, r.readFileAsync(this.config.file.path, a)]) : [3, 2];
                        case 1:
                          return c = t.sent(), h = this.config.uploadUrl + "?filename=" + this.fileName + "&ukey=" + this.uKey + "&partnum=" + i, s.request(h, s.MethodType.POST, c, this.config.requestHeader, this.config.timeout).then((function(t) {
                            var r = t.data;
                            0 === r.code && "ok" === r.msg ? (u--, e.push({
                              partNum: i,
                              partSha: r.partSha
                            })) : (d.errorInfoList.push({
                              type: "upload then",
                              info: t
                            }), n.push(a)), o--, l(), p()
                          })).catch((function(e) {
                            d.errorInfoList.push({
                              type: "upload catch",
                              info: e
                            }), console.log("第" + a.hasRetry + "次上传失败", e), n.push(a), o--, l(), p()
                          })), f(!1), [3, 3];
                        case 2:
                          this.fail("视频分片上传失败，请重新上传"), f(!0), t.label = 3;
                        case 3:
                          return [2]
                      }
                    }))
                  }))
                }))]
              }))
            }))
          }, m = function() {
            return new Promise((function(e) {
              var i = !1;
              o < g.config.maxConcurrency ? e() : a = function() {
                i || (e(), i = !0)
              }
            }))
          }, [2, new Promise((function(r) {
            return i(g, void 0, void 0, (function() {
              var i, s = this;
              return t(this, (function(t) {
                switch (t.label) {
                  case 0:
                    c = function() {
                      0 === u && (s.resultChunkList = e.sort((function(e, i) {
                        return e.partNum - i.partNum
                      })), console.log("视频分块上传完成", s.resultChunkList), r())
                    }, t.label = 1;
                  case 1:
                    return n.length ? (i = n.shift(), [4, d(i)]) : [3, 4];
                  case 2:
                    return t.sent() ? [3, 4] : [4, m()];
                  case 3:
                    return t.sent(), [3, 1];
                  case 4:
                    return [2]
                }
              }))
            }))
          }))]
        }))
      }))
    }, this.finishUpload = function() {
      return i(u, void 0, void 0, (function() {
        var e, i, n, r;
        return t(this, (function(t) {
          switch (t.label) {
            case 0:
              e = {
                bizId: this.config.bizId,
                fileName: this.fileName,
                uKey: this.uKey,
                finishParts: this.resultChunkList,
                transInfo: {
                  transcode: [{
                    formatId: Number("100001")
                  }]
                }
              }, t.label = 1;
            case 1:
              return t.trys.push([1, 3, , 4]), [4, s.request(this.config.finishUrl, s.MethodType.POST, e, this.config.requestHeader, this.config.timeout)];
            case 2:
              return i = t.sent(), 0 === (n = i.data).code && "ok" === n.msg ? (this.progress(3), console.log("视频分块合并成功", i)) : (this.errorInfoList.push({
                type: "finishUrl try",
                info: i
              }), console.error("视频分片合并失败", i), this.fail("视频分片合并失败，请重新上传")), [3, 4];
            case 3:
              return r = t.sent(), this.errorInfoList.push({
                type: "finishUrl catch",
                info: r
              }), console.error("e finishUpload", r), this.fail("视频分片合并失败，请重新上传"), [3, 4];
            case 4:
              return [2]
          }
        }))
      }))
    }, this.getVideoBaseInfo = function() {
      return i(u, void 0, void 0, (function() {
        var e, n, o, u = this;
        return t(this, (function(a) {
          return e = Date.now(), n = 120, o = setInterval((function() {
            return i(u, void 0, void 0, (function() {
              var i, u, a, c, l, f;
              return t(this, (function(t) {
                switch (t.label) {
                  case 0:
                    if (0 === n) return clearInterval(o), this.fail("视频转码超时，请重新上传"), [2];
                    t.label = 1;
                  case 1:
                    return t.trys.push([1, 3, , 4]), [4, s.request(this.config.videoInfoUrl, s.MethodType.GET, {
                      videoid: this.videoId
                    }, this.config.requestHeader, this.config.timeout)];
                  case 2:
                    return i = t.sent(), 0 === (u = i.data).code && "ok" === u.msg && (null == u ? void 0 : u.formatList[1]) && (a = null === (l = null == u ? void 0 : u.formatList[1]) || void 0 === l ? void 0 : l.playUrl, c = {
                      videoId: this.videoId,
                      fileName: this.fileName,
                      uKey: this.uKey,
                      playUrl: r.getHttpsUrl(a)
                    }, clearInterval(o), this.progressTime.baseTime = Date.now() - e, this.success(c)), n < 5 && 0 === u.code && "ok" === u.msg && (null == u ? void 0 : u.formatList[0]) && (a = null === (f = null == u ? void 0 : u.formatList[0]) || void 0 === f ? void 0 : f.playUrl, c = {
                      videoId: this.videoId,
                      fileName: this.fileName,
                      uKey: this.uKey,
                      playUrl: r.getHttpsUrl(a)
                    }, clearInterval(o), this.progressTime.baseTime = Date.now() - e, this.success(c)), [3, 4];
                  case 3:
                    return t.sent(), [3, 4];
                  case 4:
                    return n--, [2]
                }
              }))
            }))
          }), 1e3), [2]
        }))
      }))
    }, this.config = e(e({}, n.default), o)
  };
exports.default = o;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = function(t) {
    var e = t.couponInfo,
      o = e.discountContent,
      i = e.coverDesc;
    return [{
      type: "image",
      id: "relRect",
      url: "https://res.wx.qq.com/op_res/Qr7zAH_Czvd9xUGcpI4uuo5pASuig99Li0v3ye8gBRBY7oanAL8c0QUv63HGOa2_1jSCGWuhVjssr8-COEM7-w",
      css: {
        left: "0px",
        width: "231px",
        height: "185px",
        top: "0px",
        mode: "aspectFill",
        borderRadius: "0px"
      },
      mode: "scaleToFill"
    }, {
      type: "text",
      id: "zhekou",
      text: o.replace("折", ""),
      css: {
        color: "#FFFFFF",
        background: "rgba(0,0,0,0)",
        height: "120px",
        top: "70px",
        left: "36px",
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "40px",
        fontWeight: "500",
        maxLines: "1",
        lineHeight: "72px",
        textStyle: "fill",
        textDecoration: "none",
        fontFamily: "",
        textAlign: "left"
      }
    }, {
      type: "text",
      text: "折",
      css: {
        color: "#FFFFFF",
        background: "rgba(0,0,0,0)",
        width: "84px",
        height: "120px",
        top: "75px",
        left: ["39px", "zhekou"],
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "32px",
        fontWeight: "bold",
        maxLines: "1",
        lineHeight: "120px",
        textStyle: "fill",
        textDecoration: "none",
        fontFamily: "",
        textAlign: "left"
      }
    }, {
      type: "text",
      text: i,
      css: {
        color: "rgba(255,255,255,0.90)",
        background: "rgba(0,0,0,0)",
        width: "84px",
        height: "120px",
        top: "129px",
        left: "36px",
        rotate: "0",
        borderRadius: "",
        borderWidth: "",
        borderColor: "#000000",
        shadow: "",
        padding: "0px",
        fontSize: "12px",
        fontWeight: "500",
        maxLines: "1",
        lineHeight: "120px",
        textStyle: "fill",
        textDecoration: "none",
        fontFamily: "",
        textAlign: "left"
      }
    }]
  },
  e = function() {
    function e() {}
    return e.prototype.palette = function(e) {
      return {
        tpl: {
          width: "231px",
          height: "185px",
          whiteH: 185,
          allH: 185,
          views: function(e) {
            var o = e.couponInfo.discountBaseType;
            switch (console.log("$$$888888$$$ ", o), o) {
              case 1:
                return function(t) {
                  var e = t.couponInfo,
                    o = e.discountContent,
                    i = e.coverDesc;
                  return [{
                    type: "image",
                    id: "relRect",
                    url: "https://res.wx.qq.com/op_res/Qr7zAH_Czvd9xUGcpI4uuo5pASuig99Li0v3ye8gBRBY7oanAL8c0QUv63HGOa2_1jSCGWuhVjssr8-COEM7-w",
                    css: {
                      left: "0px",
                      width: "231px",
                      height: "185px",
                      top: "0px",
                      mode: "aspectFill",
                      borderRadius: "0px"
                    },
                    mode: "scaleToFill"
                  }, {
                    type: "text",
                    id: "lijian",
                    text: "立减",
                    css: {
                      color: "#FFFFFF",
                      background: "rgba(0,0,0,0)",
                      height: "120px",
                      top: "101px",
                      left: "36px",
                      rotate: "0",
                      borderRadius: "",
                      borderWidth: "",
                      borderColor: "#000000",
                      shadow: "",
                      padding: "0px",
                      fontSize: "12px",
                      fontWeight: "500",
                      maxLines: "1",
                      lineHeight: "72px",
                      textStyle: "fill",
                      textDecoration: "none",
                      fontFamily: "",
                      textAlign: "left"
                    }
                  }, {
                    type: "text",
                    text: "￥",
                    css: {
                      color: "#FFFFFF",
                      background: "rgba(0,0,0,0)",
                      width: "29px",
                      height: "72px",
                      top: "75px",
                      left: "64px",
                      rotate: "0",
                      borderRadius: "",
                      borderWidth: "",
                      borderColor: "#000000",
                      shadow: "",
                      padding: "0px",
                      fontSize: "30px",
                      fontWeight: "500",
                      maxLines: "1",
                      lineHeight: "47px",
                      textStyle: "fill",
                      textDecoration: "none",
                      fontFamily: "WeChatSansStd-Regular",
                      textAlign: "left"
                    }
                  }, {
                    type: "text",
                    text: o.substring(1),
                    css: {
                      color: "#FFFFFF",
                      background: "rgba(0,0,0,0)",
                      width: "180px",
                      height: "120px",
                      top: "74px",
                      left: "83px",
                      rotate: "0",
                      borderRadius: "",
                      borderWidth: "",
                      borderColor: "#000000",
                      shadow: "",
                      padding: "0px",
                      fontSize: "40px",
                      fontWeight: "500",
                      maxLines: "1",
                      lineHeight: "120px",
                      textStyle: "fill",
                      textDecoration: "none",
                      fontFamily: "WeChatSansStd-Regular",
                      textAlign: "left"
                    }
                  }, {
                    type: "text",
                    text: i,
                    css: {
                      color: "rgba(255,255,255,0.90)",
                      background: "rgba(0,0,0,0)",
                      width: "150px",
                      height: "120px",
                      top: "129px",
                      left: "36px",
                      rotate: "0",
                      borderRadius: "",
                      borderWidth: "",
                      borderColor: "#000000",
                      shadow: "",
                      padding: "0px",
                      fontSize: "12px",
                      fontWeight: "500",
                      maxLines: "1",
                      lineHeight: "120px",
                      textStyle: "fill",
                      textDecoration: "none",
                      fontFamily: "",
                      textAlign: "left"
                    }
                  }]
                }(e);
              case 2:
                return t(e);
              case 6:
                return function(t) {
                  return [{
                    type: "image",
                    id: "relRect",
                    url: "https://res.wx.qq.com/op_res/2PXJQz-FYYs-Es0upaeyJSBRtz3d3PwM48es6Ww4VLH0B3OoelHWDRfJU0J4Iw4S7-wM3hqLmJajb0oD36oXpA",
                    css: {
                      left: "0px",
                      width: "231px",
                      height: "185px",
                      top: "0px",
                      mode: "aspectFill",
                      borderRadius: "0px"
                    },
                    mode: "scaleToFill"
                  }, {
                    type: "image",
                    url: t.headImg,
                    css: {
                      left: "103px",
                      width: "24px",
                      height: "24px",
                      top: "76px",
                      mode: "aspectFill",
                      borderRadius: "50px"
                    }
                  }]
                }(e);
              default:
                return t(e)
            }
          }(e)
        }
      }
    }, e
  }();
exports.default = e;
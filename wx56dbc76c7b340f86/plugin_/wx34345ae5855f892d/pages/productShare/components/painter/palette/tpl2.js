var t = function() {
  for (var t = 0, e = 0, o = arguments.length; e < o; e++) t += arguments[e].length;
  var i = Array(t),
    r = 0;
  for (e = 0; e < o; e++)
    for (var p = arguments[e], a = 0, n = p.length; a < n; a++, r++) i[r] = p[a];
  return i
};
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../../../common/utils/enmu"),
  o = require("../../../../../common/utils/cache"),
  i = function() {
    function i() {}
    return i.prototype.palette = function(i) {
      var r = i.background,
        p = i.image,
        a = i.discountedPrices,
        n = i.originalPrice,
        l = i.isDiscounted,
        x = i.qponList,
        d = i.platformName,
        s = i.title,
        c = i.productId,
        g = i.imageId,
        h = i.ticket,
        u = i.nickName,
        f = i.iconUrl;
      console.log("iconUrl", f);
      var b = x && x.length > 0,
        m = function(t, e) {
          return void 0 === e && (e = !1), e ? {
            titleTop: t ? "503px" : "474px",
            rectHeight: t ? ["590px", "title"] : ["558px", "title"],
            fromTop: t ? ["515px", "title"] : ["486px", "title"],
            qrTop: t ? ["576px", "title"] : ["542px", "title"],
            shopNameTop: t ? ["590px", "title"] : ["556px", "title"],
            saomaTop: t ? ["612px", "title"] : ["578px", "title"],
            iconBottom: "40px"
          } : {
            titleTop: t ? "503px" : "466px",
            rectHeight: t ? ["590px", "title"] : ["558px", "title"],
            qrTop: t ? ["544px", "title"] : ["502px", "title"],
            shopNameTop: t ? ["558px", "title"] : ["516px", "title"],
            saomaTop: t ? ["580px", "title"] : ["538px", "title"],
            iconBottom: "40px"
          }
        }(b, !!d),
        w = m.titleTop,
        y = m.fromTop,
        v = m.qrTop,
        F = m.shopNameTop,
        S = m.saomaTop,
        k = m.iconBottom,
        W = "https://mp.weixin.qq.com/wxatrade/api/login/getProductDetailQrcode?bizuin=" + o.getStorage(e.cacheKey.bizuin) + "&productId=" + c + "&isCps=" + (d.length > 0 ? 1 : 0);
      g && (W = W + "&imgType=6745&imageId=" + g), h && (W = W + "&ticket=" + h);
      var T, D, H, C = {
        width: "414px",
        height: "780px",
        background: "linear-gradient(0deg, " + r + " 0%, " + r + " 50%)",
        qponH: 32,
        whiteH: d ? 572 : 540,
        allH: d ? 720 : 698,
        views: [{
          type: "rect",
          id: "relRect",
          css: {
            background: "#FEFDFD",
            width: "350px",
            height: "750px",
            top: "56px",
            left: "32px",
            rotate: "0",
            borderRadius: "0px",
            color: "#FEFDFD",
            shadow: "0 6px 30px rgba(0, 0, 0, 0.2)"
          }
        }, {
          type: "image",
          url: p,
          css: {
            left: "32px",
            width: "350px",
            height: "350px",
            top: "55px",
            mode: "aspectFill",
            borderRadius: "0px"
          }
        }, {
          id: "title",
          type: "text",
          text: s,
          css: {
            color: "rgba(0,0,0,0.9)",
            background: "rgba(0,0,0,0)",
            width: "302px",
            height: "58px",
            top: w,
            left: "56px",
            rotate: "0",
            borderRadius: "",
            borderWidth: "",
            borderColor: "#000000",
            shadow: "",
            padding: "0px",
            fontSize: "20px",
            fontWeight: "bold",
            maxLines: "2",
            lineHeight: "28px",
            textStyle: "fill",
            textDecoration: "none",
            fontFamily: "",
            textAlign: "left"
          }
        }, {
          type: "image",
          url: W,
          css: {
            width: "64px",
            height: "64px",
            top: v,
            left: "57px",
            rotate: "0",
            borderRadius: "",
            borderWidth: "",
            borderColor: "#000000",
            shadow: "",
            mode: "scaleToFill"
          }
        }, {
          type: "text",
          text: u,
          css: {
            color: "rgba(0,0,0,0.9)",
            background: "rgba(0,0,0,0)",
            width: "302px",
            height: "20.02px",
            top: F,
            left: "132px",
            rotate: "0",
            borderRadius: "",
            borderWidth: "",
            borderColor: "#000000",
            shadow: "",
            padding: "0px",
            fontSize: "14px",
            fontWeight: "normal",
            maxLines: "1",
            lineHeight: "20px",
            textStyle: "fill",
            textDecoration: "none",
            fontFamily: "",
            textAlign: "left"
          }
        }, {
          type: "text",
          text: "扫码查看商品详情",
          css: {
            color: "rgba(0,0,0,0.3)",
            background: "rgba(0,0,0,0)",
            width: "302px",
            height: "20.02px",
            top: S,
            left: "132px",
            rotate: "0",
            borderRadius: "",
            borderWidth: "",
            borderColor: "#000000",
            shadow: "",
            padding: "0px",
            fontSize: "14px",
            fontWeight: "normal",
            maxLines: "1",
            lineHeight: "20px",
            textStyle: "fill",
            textDecoration: "none",
            fontFamily: "",
            textAlign: "left"
          }
        }, {
          type: "image",
          url: "/wxa/images/common/wexinshop.png",
          css: {
            left: "158px",
            width: "100px",
            height: "23px",
            bottom: k,
            mode: "aspectFill"
          }
        }]
      };
      return {
        tpl: function(e, o, i) {
          if (!o) return e;
          var r = [{
            type: "text",
            text: "商品来自" + o,
            css: {
              color: "rgba(0,0,0,0.5)",
              background: "rgba(0,0,0,0)",
              width: "302px",
              height: "20px",
              top: i,
              left: "56px",
              rotate: "0",
              borderRadius: "",
              borderWidth: "",
              borderColor: "#000000",
              shadow: "",
              padding: "0px",
              fontSize: "14px",
              fontWeight: "normal",
              maxLines: "1",
              lineHeight: "20px",
              textStyle: "fill",
              textDecoration: "none",
              fontFamily: "",
              textAlign: "left"
            }
          }];
          return e.views = t(e.views, r), e
        }(function(e, o, i, r) {
          var p = [{
            id: "yuanjia",
            type: "text",
            text: i,
            css: {
              color: "#FF6146",
              background: "rgba(0,0,0,0)",
              width: "200px",
              height: "34.32px",
              top: "428px",
              left: "56px",
              rotate: "0",
              borderRadius: "",
              borderWidth: "",
              borderColor: "#000000",
              shadow: "",
              padding: "0px",
              fontSize: "24px",
              fontWeight: "normal",
              fontFamily: "WeChatSansStd-Medium",
              maxLines: "2",
              lineHeight: "28px",
              textStyle: "fill",
              textDecoration: "none",
              textAlign: "left"
            }
          }, {
            type: "text",
            text: r,
            css: {
              color: "rgba(0,0,0,0.3)",
              background: "rgba(0,0,0,0)",
              width: "200px",
              height: "20.02px",
              top: "436px",
              left: ["124rpx", "yuanjia"],
              rotate: "0",
              borderRadius: "",
              borderWidth: "",
              borderColor: "#000000",
              shadow: "",
              padding: "0px",
              fontSize: "14px",
              fontWeight: "normal",
              maxLines: "2",
              lineHeight: "20px",
              textStyle: "fill",
              textDecoration: "line-through",
              fontFamily: "WeChatSansStd-Medium",
              textAlign: "left"
            }
          }];
          return p = o ? p : p.slice(0, 1), e.views = t(e.views, p), e
        }(b ? (T = C, D = x.slice(0, 4), H = D.map((function(t, e) {
          var o = {
            id: "q1",
            type: "text",
            text: "-",
            css: {
              color: "#FF6146",
              background: "rgba(255, 97, 70, 0.1)",
              height: "17px",
              top: "468px",
              left: "62px",
              rotate: "0",
              borderRadius: "4px",
              borderWidth: "",
              borderColor: "#000000",
              shadow: "",
              padding: "2px 7px",
              fontSize: "12px",
              fontWeight: "normal",
              maxLines: "1",
              lineHeight: "16px",
              textStyle: "fill",
              textDecoration: "none",
              fontFamily: "",
              textAlign: "left"
            }
          };
          switch (o.id = "coupon" + (e + 1), o.text = "" + t.name, e) {
            case 0:
              o.css.left = "62px";
              break;
            case 1:
              o.css.left = ["80px", "coupon1"];
              break;
            case 2:
              o.css.left = ["98px", ["coupon1", "coupon2"]], o.css.width = "70px";
              break;
            case 3:
              o.text = "...", o.css.top = "468px", o.css.left = ["114px", ["coupon1", "coupon2", "coupon3"]], o.css.background = "rgba(0,0,0,0)", o.css.color = "rgba(0,0,0,0.3)"
          }
          return o
        })), T.views = t(T.views, H), T) : C, l, a, n), d, y)
      }
    }, i
  }();
exports.default = i;
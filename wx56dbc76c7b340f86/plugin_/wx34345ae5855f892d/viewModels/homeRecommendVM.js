Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../libs/format"),
  t = "https://res.wx.qq.com/op_res/Bbl7dFsMDDm-mTmyqyNv1cTiGL6AW-hjhmRtYBaSJuoeIz0th9WICmyOMN9uJw1-",
  i = {
    modules: [{
      type: 1,
      resize: "16:9",
      marginBottom: "30",
      autoPlay: !0,
      indicator: !0,
      items: [{
        img: t,
        query: "123456"
      }, {
        img: t,
        query: "2345678"
      }, {
        img: t,
        query: "345678"
      }]
    }, {
      type: 2,
      colNum: 2,
      num: 4,
      marginBottom: "30",
      title: "lehoyan",
      items: [{
        img: t,
        query: "aaaaa",
        title: "a",
        price: 1e8
      }, {
        img: t,
        query: "bbbb",
        title: "b",
        price: "200"
      }, {
        img: t,
        query: "cccc",
        title: "c",
        price: 3e8
      }]
    }, {
      type: 2,
      colNum: 3,
      num: 5,
      colNum_text: "col_3",
      marginBottom: "30",
      title: "lehoyan",
      items: [{
        img: t,
        query: "aaaaa",
        title: "a",
        price: 1e8
      }, {
        img: t,
        query: "bbbb",
        title: "b",
        price: 2e8
      }, {
        img: t,
        query: "cccc",
        title: "c",
        price: 3e8
      }, {
        img: t,
        query: "aaaaa",
        title: "a",
        price: 1e8
      }, {
        img: t,
        query: "bbbb",
        title: "b",
        price: 2e8
      }, {
        img: t,
        query: "aaaaa",
        title: "a",
        price: 1e8
      }, {
        img: t,
        query: "bbbb",
        title: "b",
        price: 2e8
      }]
    }]
  },
  r = function() {
    function t() {
      this.model = "", this.view = {
        layout: void 0,
        moduleDetail: void 0
      }
    }
    return t.prototype.updateLayout = function(e) {
      this.model = e;
      var t = JSON.parse(e);
      console.log("home layout", e), this.view.layout = t
    }, t.prototype.updateModuleDetail = function(t) {
      void 0 === t && (t = i), t.modules.forEach((function(t) {
        1 === t.type && (t.resize ? t.resizeText = "1:1" === t.resize ? "squre" : "rect" : t.resizeText = "default"), 2 === t.type && (t.colNumText = "col_" + t.colNum, t.items.forEach((function(t) {
          t.priceText = e.normalizedPrice(t.price)
        })))
      })), this.view.moduleDetail = t
    }, t
  }();
exports.default = r;
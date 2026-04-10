var t = require("/crypto-js"),
  r = {
    _makeSign: function(r, e, n, o, i) {
      var s = this._getHQBSortString(r, e, n);
      return t.HmacSHA1(s + o, i).toString().toUpperCase()
    },
    MD5: function(r, e, n) {
      return t.MD5(r, e, n).toString().toUpperCase()
    },
    emptyIgnore: function(t) {
      return null != t && "" !== t || (t = ""), t + ""
    },
    _getHQBSortString: function(t, r, e) {
      for (var n = [], o = this._getObjectKeys(t).sort(), i = [], s = 0; s < o.length; s++) 0 === o[s].indexOf("hna") && i.push(o[s]);
      for (s = 0; s < i.length; s++) n.push(this.emptyIgnore(t[i[s]]));
      var u = this._getObjectKeys(r).sort();
      for (s = 0; s < u.length; s++) n.push(this.emptyIgnore(r[u[s]]));
      var g = this._getObjectKeys(e).sort();
      for (s = 0; s < g.length; s++) n.push(this.emptyIgnore(e[g[s]]));
      return n.join("")
    },
    _getObjectKeys: function(t) {
      var r = [];
      if (null != t && "" !== this.trimStr(t))
        for (var e in t) r.push(e + "");
      return r
    },
    trimStr: function(t) {
      return t.toString().replace(/(^\s*)|(\s*$)/g, "")
    }
  };
module.exports = r;
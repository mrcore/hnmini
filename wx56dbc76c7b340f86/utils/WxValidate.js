Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../@babel/runtime/helpers/typeof"),
  e = require("../@babel/runtime/helpers/classCallCheck"),
  n = require("../@babel/runtime/helpers/createClass"),
  i = function() {
    function i() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e(this, i), Object.assign(this, {
        data: {},
        rules: t,
        messages: n
      }), this.__init()
    }
    return n(i, [{
      key: "__init",
      value: function() {
        this.__initMethods(), this.__initDefaults(), this.__initData()
      }
    }, {
      key: "__initData",
      value: function() {
        this.form = {}, this.errorList = []
      }
    }, {
      key: "__initDefaults",
      value: function() {
        this.defaults = {
          messages: {
            required: "这是必填字段。",
            email: "邮件地址格式有误，请重新输入",
            tel: "手机号码格式有误，请重新输入",
            url: "请输入有效的网址。",
            date: "请输入有效的日期。",
            dateISO: "请输入有效的日期（ISO），例如：2009-06-23，1998/01/22。",
            number: "请输入有效的数字。",
            digits: "只能输入数字。",
            idcard: "身份证格式有误，请重新输入",
            passport: "护照格式有误，请重新输入",
            equalTo: this.formatTpl("输入值必须和 {0} 相同。"),
            contains: this.formatTpl("输入值必须包含 {0}。"),
            minlength: this.formatTpl("最少要输入 {0} 个字符。"),
            maxlength: this.formatTpl("最多可以输入 {0} 个字符。"),
            rangelength: this.formatTpl("请输入长度在 {0} 到 {1} 之间的字符。"),
            min: this.formatTpl("请输入不小于 {0} 的数值。"),
            max: this.formatTpl("请输入不大于 {0} 的数值。"),
            range: this.formatTpl("请输入范围在 {0} 到 {1} 之间的数值。"),
            ticketNo: "电子票号格式有误，请重新输入",
            name: "姓名格式有误，请重新输入",
            age: "年龄格式有误，请重新输入",
            ageFormat: "您输入的年龄不符合规则，请填写实际数字即可。如：6岁，填写”6“即可。",
            chdAge: "乘机人年龄不符合无陪儿童服务申请条件，请您重新选择特殊服务申请类型",
            oldAge: "乘机人年龄不符合无陪老人服务申请条件，请您重新选择特殊服务申请类型",
            weight: "重量为大于0的整数，请重新输入",
            gestationalWeeks: "孕周数格式有误，请输入1至32内整数",
            taxId: "您填写的纳税人识别号长度不符合规则，请重新填写"
          }
        }
      }
    }, {
      key: "__initMethods",
      value: function() {
        var t = this;
        t.methods = {
          required: function(e, n) {
            if (!t.depend(n)) return "dependency-mismatch";
            if ("number" == typeof e) e = e.toString();
            else if ("boolean" == typeof e) return !0;
            return e.length > 0
          },
          email: function(e) {
            return t.optional(e) || /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(e)
          },
          tel: function(e) {
            return t.optional(e) || /^1[3456789]\d{9}$/.test(e)
          },
          url: function(e) {
            return t.optional(e) || /^(?:(?:(?:https?|ftp):)?\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,})).?)(?::\d{2,5})?(?:[/?#]\S*)?$/i.test(e)
          },
          date: function(e) {
            return t.optional(e) || !/Invalid|NaN/.test(new Date(e).toString())
          },
          dateISO: function(e) {
            return t.optional(e) || /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$/.test(e)
          },
          number: function(e) {
            return t.optional(e) || /^(?:-?\d+|-?\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(e)
          },
          digits: function(e) {
            return t.optional(e) || /^\d+$/.test(e)
          },
          idcard: function(e) {
            return t.optional(e) || /^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/.test(e)
          },
          passport: function(e) {
            return t.optional(e) || /^([a-zA-z]|[0-9]){5,17}$/.test(e)
          },
          equalTo: function(e, n) {
            return t.optional(e) || e === t.data[n]
          },
          contains: function(e, n) {
            return t.optional(e) || e.indexOf(n) >= 0
          },
          minlength: function(e, n) {
            return t.optional(e) || e.length >= n
          },
          maxlength: function(e, n) {
            return t.optional(e) || e.length <= n
          },
          rangelength: function(e, n) {
            return t.optional(e) || e.length >= n[0] && e.length <= n[1]
          },
          min: function(e, n) {
            return t.optional(e) || e >= n
          },
          max: function(e, n) {
            return t.optional(e) || e <= n
          },
          range: function(e, n) {
            return t.optional(e) || e >= n[0] && e <= n[1]
          },
          ticketNo: function(e) {
            return t.optional(e) || /^([\d]){3}[\d]{10}$/.test(e)
          },
          name: function(e) {
            return t.optional(e) || /(^[\u2E80-\uFE4F|A-Za-z|\s]{2,30}$)/.test(e)
          },
          age: function(e) {
            return t.optional(e) || /^(?:[1-9][0-9]?|1[01][0-9]|120)$/.test(e)
          },
          ageFormat: function(e) {
            return t.optional(e) || /^\d+$/.test(e)
          },
          chdAge: function(e) {
            return t.optional(e) || /^([5-9]|1[0-2])$/.test(e)
          },
          oldAge: function(e) {
            return t.optional(e) || /^(7[0-9]|8[0-9]|9[0-9]|1[01][0-9]|120)$/.test(e)
          },
          weight: function(e) {
            return t.optional(e) || /^[1-9]\d*$/.test(e)
          },
          gestationalWeeks: function(e) {
            return t.optional(e) || /^([1-9]|[1-2][0-9]|3[0-2])$/.test(e)
          },
          taxId: function(e) {
            return t.optional(e) || /^[A-Z0-9]{15}$|^[A-Z0-9]{17}$|^[A-Z0-9]{18}$|^[A-Z0-9]{20}$/.test(e)
          }
        }
      }
    }, {
      key: "addMethod",
      value: function(t, e, n) {
        this.methods[t] = e, this.defaults.messages[t] = void 0 !== n ? n : this.defaults.messages[t]
      }
    }, {
      key: "isValidMethod",
      value: function(t) {
        var e = [];
        for (var n in this.methods) n && "function" == typeof this.methods[n] && e.push(n);
        return -1 !== e.indexOf(t)
      }
    }, {
      key: "formatTpl",
      value: function(t, e) {
        var n = this;
        return 1 === arguments.length ? function() {
          var e = Array.from(arguments);
          return e.unshift(t), n.formatTpl.apply(this, e)
        } : (void 0 === e || (arguments.length > 2 && e.constructor !== Array && (e = Array.from(arguments).slice(1)), e.constructor !== Array && (e = [e]), e.forEach((function(e, n) {
          t = t.replace(new RegExp("\\{" + n + "\\}", "g"), (function() {
            return e
          }))
        }))), t)
      }
    }, {
      key: "depend",
      value: function(e) {
        switch (t(e)) {
          case "boolean":
            e = e;
            break;
          case "string":
            e = !!e.length;
            break;
          case "function":
            e = e();
          default:
            e = !0
        }
        return e
      }
    }, {
      key: "optional",
      value: function(t) {
        return !this.methods.required(t) && "dependency-mismatch"
      }
    }, {
      key: "customMessage",
      value: function(e, n) {
        var i = this.messages[e],
          a = "object" === t(i);
        if (i && a) return i[n.method]
      }
    }, {
      key: "defaultMessage",
      value: function(e, n) {
        var i = this.customMessage(e, n) || this.defaults.messages[n.method],
          a = t(i);
        return "undefined" === a ? i = "Warning: No message defined for ".concat(n.method, ".") : "function" === a && (i = i.call(this, n.parameters)), i
      }
    }, {
      key: "formatTplAndAdd",
      value: function(t, e, n) {
        var i = this.defaultMessage(t, e);
        this.errorList.push({
          param: t,
          msg: i,
          value: n
        })
      }
    }, {
      key: "checkParam",
      value: function(t, e, n) {
        this.data = n;
        var i = null !== n[t] && void 0 !== n[t] ? n[t] : "";
        for (var a in e)
          if (this.isValidMethod(a)) {
            var r = {
                method: a,
                parameters: e[a]
              },
              o = this.methods[a](i, r.parameters);
            if ("dependency-mismatch" === o) continue;
            if (this.setValue(t, a, o, i), !o) {
              this.formatTplAndAdd(t, r, i);
              break
            }
          }
      }
    }, {
      key: "setView",
      value: function(t) {
        this.form[t] = {
          $name: t,
          $valid: !0,
          $invalid: !1,
          $error: {},
          $success: {},
          $viewValue: ""
        }
      }
    }, {
      key: "setValue",
      value: function(t, e, n, i) {
        var a = this.form[t];
        a.$valid = n, a.$invalid = !n, a.$error[e] = !n, a.$success[e] = n, a.$viewValue = i
      }
    }, {
      key: "checkForm",
      value: function(t) {
        for (var e in this.__initData(), this.rules) this.setView(e), this.checkParam(e, this.rules[e], t);
        return this.valid()
      }
    }, {
      key: "valid",
      value: function() {
        return 0 === this.size()
      }
    }, {
      key: "size",
      value: function() {
        return this.errorList.length
      }
    }, {
      key: "validationErrors",
      value: function() {
        return this.errorList
      }
    }]), i
  }();
exports.default = i;
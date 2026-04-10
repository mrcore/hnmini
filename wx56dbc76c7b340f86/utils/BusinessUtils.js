Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0, require("../@babel/runtime/helpers/Arrayincludes");
var e = require("../@babel/runtime/helpers/defineProperty"),
  i = [{
    name: "身份证",
    id: "NI",
    cId: "Id",
    oId: "id"
  }, {
    name: "港澳台居民居住证",
    id: "HKMTPRId",
    cId: "HKMTPRId"
  }, {
    name: "外国人永久居留身份证",
    id: "FPRId",
    cId: "FPRId"
  }, {
    name: "护照",
    id: "PP",
    cId: "PassPort",
    oId: "pass"
  }, {
    name: "电子护照",
    id: "EPassport",
    cId: "EPassport"
  }, {
    name: "港澳通行证",
    id: "Permit",
    cId: "Permit"
  }, {
    name: "大陆居民往来台湾通行证",
    id: "TW Entry Permit",
    cId: "TW Entry Permit"
  }, {
    name: "军官证",
    id: "MID",
    cId: "Military Officer"
  }, {
    name: "文职干部证",
    id: "Civilian Cadre Certificate",
    cId: "Civilian Cadre Certificate"
  }, {
    name: "义务兵证",
    id: "SO",
    cId: "Card Soldiers"
  }, {
    name: "士官证",
    id: "Sergeant Card",
    cId: "Sergeant Card"
  }, {
    name: "文职人员证",
    id: "Civilian Certificate",
    cId: "Civilian Certificate"
  }, {
    name: "职工证",
    id: "Employee Card",
    cId: "Employee Card"
  }, {
    name: "武警警官证",
    id: "Armed Police Officer Certificate",
    cId: "Armed Police Officer Certificate"
  }, {
    name: "武警士兵证",
    id: "Armed Police Soldier Certificate",
    cId: "Armed Police Soldier Certificate"
  }, {
    name: "港澳居民来往内地通行证",
    id: "Reentry Permit",
    cId: "Reentry Permit"
  }, {
    name: "台湾居民来往大陆通行证",
    id: "TWCompatriots",
    cId: "TWCompatriots"
  }, {
    name: "出生证明",
    id: "Birth Certificate",
    cId: "Birth Certificate"
  }, {
    name: "户口簿（限十六周岁以下乘机人）",
    id: "Household Register",
    cId: "Household Register"
  }, {
    name: "学生证（限十六周岁以下乘机人）",
    id: "Student Id Card",
    cId: "Student Id Card"
  }, {
    name: "户口所在地公安机关出具的身份证明（限十六周岁以下乘机人）",
    id: "Authority Id Certificate",
    cId: "Authority Id Certificate"
  }, {
    name: "特殊身份证",
    id: "Special Id",
    cId: "Special Id"
  }, {
    name: "海员证",
    id: "Seaman",
    cId: "Seaman"
  }, {
    name: "驻华外交人员证",
    id: "Diplomatic Credentials",
    cId: "Diplomatic Credentials"
  }, {
    name: "外国人出入境证",
    id: "Foreign Exit Entry Permit",
    cId: "Foreign Exit Entry Permit"
  }, {
    name: "其他证件",
    id: "ID",
    cId: "Other"
  }, {
    name: "香港永久居民身份证",
    id: "",
    cId: "HKId"
  }, {
    name: "台湾身份证",
    id: "",
    cId: "TWId"
  }, {
    name: "澳门身份证",
    id: "",
    cId: "MacauId"
  }, {
    name: "军队离退休证",
    id: "",
    cId: "Retired Army Syndrome"
  }, {
    name: "残疾军人证",
    id: "",
    cId: "",
    oId: "GM"
  }, {
    name: "伤残人民警察证",
    id: "",
    cId: "",
    oId: "JC"
  }],
  d = {
    getCertificate: function() {
      var d = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "id",
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "id",
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "text",
        a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "value",
        n = [];
      return i.forEach((function(i) {
        var c;
        i[d] && n.push((e(c = {}, r, i.name), e(c, a, i[t]), c))
      })), n
    },
    getMemberCertificateName: function(e) {
      var d = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "id",
        t = i.find((function(i) {
          return i[d] == e
        }));
      return (null == t ? void 0 : t.name) || ""
    },
    isAMIidType: function(e) {
      return ["Reentry Permit", "TWCompatriots", "MID", "Military Officer", "Civilian Cadre Certificate", "SO", "Card Soldiers", "Sergeant Card", "Civilian Certificate", "Employee Card", "Armed Police Officer Certificate", "Armed Police Soldier Certificate", "Household Register", "Student Id Card", "Birth Certificate", "Authority Id Certificate", "ID", "Other"].includes(e)
    },
    isCNNation: function(e) {
      return ["CN", "HK", "MO", "TW"].includes(e)
    }
  };
exports.default = d;
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../consts/uploadStatus");
Component({
  options: {
    styleIsolation: "shared"
  },
  properties: {
    size: {
      type: String,
      value: "big"
    },
    previewUrl: {
      type: String,
      value: ""
    },
    status: {
      type: String,
      value: ""
    },
    isVideo: {
      type: Boolean,
      value: !1
    },
    description: {
      type: String,
      value: ""
    },
    disabled: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    uploadStatus: e.uploadStatus
  },
  methods: {},
  observers: {}
});
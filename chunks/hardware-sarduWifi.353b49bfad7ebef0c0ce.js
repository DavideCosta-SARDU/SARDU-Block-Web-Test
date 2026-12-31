"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduWifi"],{

/***/ "./src/lib/sardu-block-wifi-extension.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-wifi-extension.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WIFI_CONFIGURE: () => (/* reexport safe */ _sardu_block_wifi_contract__WEBPACK_IMPORTED_MODULE_3__.WIFI_CONFIGURE),
/* harmony export */   WIFI_CONNECT_CONFIGURED: () => (/* reexport safe */ _sardu_block_wifi_contract__WEBPACK_IMPORTED_MODULE_3__.WIFI_CONNECT_CONFIGURED),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   wifiStartupCredentials: () => (/* reexport safe */ _sardu_block_wifi_contract__WEBPACK_IMPORTED_MODULE_3__.wifiStartupCredentials)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _sardu_block_iort_wifi_transport__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-iort-wifi-transport */ "./src/lib/sardu-block-iort-wifi-transport.js");
/* harmony import */ var _sardu_block_wifi_contract__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-wifi-contract */ "./src/lib/sardu-block-wifi-contract.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



const ArgumentType = {
  STRING: 'string',
  NUMBER: 'number'
};
const BlockType = {
  COMMAND: 'command',
  REPORTER: 'reporter',
  BOOLEAN: 'Boolean',
  EVENT: 'event',
  CONDITIONAL: 'conditional'
};


class Scratch3SarduWifi {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
  }
  getInfo() {
    var _this$runtime, _selection$boardId;
    const message = (id, defaultMessage, description) => this.formatMessage({
      id,
      default: defaultMessage,
      description
    });
    const selection = (_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 ? void 0 : _this$runtime.hardwareSelection;
    const hidden = !(0,_sardu_block_iort_wifi_transport__WEBPACK_IMPORTED_MODULE_2__.supportsIoRTWifi)((0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__.getBoard)(selection === null || selection === void 0 ? void 0 : selection.boardId));
    const offlineEsp32 = (selection === null || selection === void 0 ? void 0 : selection.mode) === 'standalone' && (selection === null || selection === void 0 || (_selection$boardId = selection.boardId) === null || _selection$boardId === void 0 ? void 0 : _selection$boardId.startsWith('esp32-'));
    const offlineBlock = function offlineBlock(opcode, text, tooltip, blockType) {
      let args = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
      return {
        opcode,
        text: message("sarduWifi.".concat(opcode), text, tooltip),
        tooltip: message("sarduWifi.".concat(opcode, ".tooltip"), tooltip, tooltip),
        blockType,
        hideFromPalette: hidden || !offlineEsp32,
        disableMonitor: true,
        arguments: args
      };
    };
    const port = {
      type: ArgumentType.NUMBER,
      defaultValue: 4042
    };
    return {
      id: 'sarduWifi',
      name: message('sarduWifi.category', 'Wi-Fi', 'Name of the Wi-Fi blocks category'),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [{
        opcode: 'configureNetwork',
        text: message('sarduWifi.configureNetwork', 'configure Wi-Fi network [SSID] password [PASSWORD]'),
        tooltip: message('sarduWifi.configureNetwork.tooltip', 'Sets the network name and password at startup.'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          SSID: {
            type: ArgumentType.STRING,
            defaultValue: 'Wi-Fi'
          },
          PASSWORD: {
            type: ArgumentType.STRING,
            defaultValue: 'password'
          }
        }
      }, {
        opcode: 'connectConfigured',
        text: message('sarduWifi.connectConfigured', 'connect to Wi-Fi timeout [SECONDS] seconds'),
        tooltip: message('sarduWifi.connectConfigured.tooltip', 'Connects to the network configured at startup and waits up to the selected time.'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          SECONDS: {
            type: ArgumentType.NUMBER,
            defaultValue: 20
          }
        }
      }, {
        opcode: 'disconnect',
        text: message('sarduWifi.disconnect', 'disconnect Wi-Fi', 'Disconnect an ESP32 board from Wi-Fi'),
        tooltip: message('sarduWifi.disconnect.tooltip', 'Disconnects the ESP32 from the Wi-Fi network.', 'Tooltip for the ESP32 Wi-Fi disconnection block'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden
      }, {
        opcode: 'isConnected',
        text: message('sarduWifi.isConnected', 'Wi-Fi connected?', 'Report whether ESP32 Wi-Fi is connected'),
        tooltip: message('sarduWifi.isConnected.tooltip', 'Reports true when the ESP32 is connected to a Wi-Fi network.', 'Tooltip for the ESP32 Wi-Fi connection status block'),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: hidden
      }, {
        opcode: 'localIp',
        text: message('sarduWifi.localIp', 'Wi-Fi IP address', 'Report the ESP32 Wi-Fi IP address'),
        tooltip: message('sarduWifi.localIp.tooltip', 'Reports the local IP address assigned to the ESP32.', 'Tooltip for the ESP32 Wi-Fi local IP block'),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: hidden
      }, offlineBlock('accessPoint', 'create Wi-Fi network [SSID] password [PASSWORD]', 'Starts a local Wi-Fi network on this ESP32.', BlockType.COMMAND, {
        SSID: {
          type: ArgumentType.STRING,
          defaultValue: 'SARDU-Block'
        },
        PASSWORD: {
          type: ArgumentType.STRING,
          defaultValue: '12345678'
        }
      }), offlineBlock('listenUdp', 'listen for UDP numbers on port [PORT]', 'Opens a UDP port for numbers sent by another ESP32.', BlockType.COMMAND, {
        PORT: port
      }), offlineBlock('sendUdpNumber', 'sent number [VALUE] over UDP to [HOST] port [PORT]?', 'Sends a nonnegative integer and reports whether the packet was accepted for sending.', BlockType.BOOLEAN, {
        VALUE: {
          type: ArgumentType.NUMBER,
          defaultValue: 0
        },
        HOST: {
          type: ArgumentType.STRING,
          defaultValue: '192.168.4.1'
        },
        PORT: port
      }), offlineBlock('readUdpNumber', 'received UDP number', 'Reads the next nonnegative integer. Returns −1 when no valid message is waiting.', BlockType.REPORTER)]
    };
  }
  _run(action) {
    var _this$runtime2;
    if (((_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduEdu) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.hardwareSelection) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block Live transport is not connected for Wi-Fi ".concat(action)));
    for (var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      values[_key - 1] = arguments[_key];
    }
    return transport.runWifi(action, ...values);
  }
  connect(args) {
    return this._run('C', String(args.SSID), String(args.PASSWORD), Number(args.SECONDS));
  }
  _startupCredentials(util) {
    var _util$target, _util$thread;
    return (0,_sardu_block_wifi_contract__WEBPACK_IMPORTED_MODULE_3__.wifiStartupCredentials)(this.runtime.targets.filter(target => target.isOriginal !== false), util === null || util === void 0 || (_util$target = util.target) === null || _util$target === void 0 ? void 0 : _util$target.blocks.getBlock((_util$thread = util.thread) === null || _util$thread === void 0 ? void 0 : _util$thread.peekStack()), 'sarduBoard_liveSetup');
  }
  configureNetwork(args, util) {
    var _this$runtime3;
    if (((_this$runtime3 = this.runtime) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.sarduEdu) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.hardwareSelection) === null || _this$runtime3 === void 0 ? void 0 : _this$runtime3.mode) === 'realtime') this._startupCredentials(util);
  }
  connectConfigured(args, util) {
    var _this$runtime4;
    if (((_this$runtime4 = this.runtime) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.sarduEdu) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.hardwareSelection) === null || _this$runtime4 === void 0 ? void 0 : _this$runtime4.mode) === 'realtime') {
      return this.connect(_objectSpread(_objectSpread({}, args), this._startupCredentials(util)));
    }
  }
  disconnect() {
    return this._run('D');
  }
  isConnected() {
    return this._run('S');
  }
  localIp() {
    return this._run('I');
  }
  accessPoint() {}
  listenUdp() {}
  sendUdpNumber() {
    return false;
  }
  readUdpNumber() {
    return -1;
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduWifi);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduWifi.353b49bfad7ebef0c0ce.js.map
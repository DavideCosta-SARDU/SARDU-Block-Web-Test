"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduBluetoothSerial"],{

/***/ "./src/lib/sardu-block-bluetooth-serial-extension.js":
/*!***********************************************************!*\
  !*** ./src/lib/sardu-block-bluetooth-serial-extension.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-bluetooth-icon */ "./src/lib/sardu-block-bluetooth-icon.js");
/* harmony import */ var _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-component-defaults */ "./src/lib/sardu-block-component-defaults.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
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




class Scratch3SarduBluetoothSerial {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
  }
  getInfo() {
    var _this$runtime$sarduEd, _getRobot, _selection$componentI, _selection$digitalOut;
    const selection = (_this$runtime$sarduEd = this.runtime.sarduEdu) === null || _this$runtime$sarduEd === void 0 ? void 0 : _this$runtime$sarduEd.hardwareSelection;
    const robotPins = (_getRobot = (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_3__.getRobot)(selection === null || selection === void 0 ? void 0 : selection.robotId)) === null || _getRobot === void 0 || (_getRobot = _getRobot.componentPins) === null || _getRobot === void 0 ? void 0 : _getRobot['bluetooth-serial'];
    const board = this.runtime.sarduBlockBluetoothAdapterBoard;
    const hidden = !(board !== null && board !== void 0 && board.supported) || board.id !== (selection === null || selection === void 0 ? void 0 : selection.boardId) || !(selection !== null && selection !== void 0 && (_selection$componentI = selection.componentIds) !== null && _selection$componentI !== void 0 && _selection$componentI.includes('bluetooth-serial'));
    const live = (selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime';
    const message = (id, text) => this.formatMessage({
      id: "sarduBluetoothSerial.".concat(id),
      default: text
    });
    const definition = function definition(opcode, text, blockType) {
      let args = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
      let liveOnly = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
      let tooltip = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : text;
      return _objectSpread(_objectSpread({
        opcode,
        text: message(opcode, text),
        blockType,
        arguments: args,
        hideFromPalette: hidden || liveOnly && !live,
        tooltip: message("".concat(opcode, ".tooltip"), "Bluetooth: ".concat(tooltip))
      }, blockType === BlockType.EVENT ? {
        isEdgeActivated: false
      } : {}), blockType === BlockType.BOOLEAN || blockType === BlockType.REPORTER ? {
        disableMonitor: true
      } : {});
    };
    return {
      id: 'sarduBluetoothSerial',
      name: message('category', 'Bluetooth adapter'),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blockIconURI: _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__["default"],
      menuIconURI: _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__["default"],
      blocks: [definition('configure', 'configure [PROFILE] module RX [RX] module TX [TX] baud [BAUD]', BlockType.COMMAND, {
        PROFILE: {
          type: ArgumentType.STRING,
          menu: 'PROFILE',
          defaultValue: 'HC05'
        },
        RX: {
          type: ArgumentType.STRING,
          menu: 'PIN',
          defaultValue: (robotPins === null || robotPins === void 0 ? void 0 : robotPins.RX) || ''
        },
        TX: {
          type: ArgumentType.STRING,
          menu: 'PIN',
          defaultValue: (robotPins === null || robotPins === void 0 ? void 0 : robotPins.TX) || ''
        },
        BAUD: {
          type: ArgumentType.NUMBER,
          menu: 'BAUD',
          defaultValue: 9600
        }
      }, false, 'Choose the board pin connected to module RX and the board pin connected to module TX. The generated board UART crosses these directions. Select the same speed as the adapter; this block does not change the adapter speed.'), definition('recognized', 'Bluetooth adapter recognized?', BlockType.BOOLEAN, {}, true, 'Reports verified communication with the adapter; discovery alone does not verify its wiring.'), definition('sendText', 'send Bluetooth text [TEXT]', BlockType.COMMAND, {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: ''
        }
      }, false, 'Sends text from the board through the external adapter.'), definition('receivedText', 'received Bluetooth text', BlockType.REPORTER, {}, false, 'Returns text received by the board through the external adapter.'), definition('configureReconnect', 'configure reconnection: attempts [ATTEMPTS] interval [SECONDS]', BlockType.COMMAND, {
        ATTEMPTS: {
          type: ArgumentType.NUMBER,
          defaultValue: ''
        },
        SECONDS: {
          type: ArgumentType.NUMBER,
          defaultValue: ''
        }
      }, true, 'Sets the number of automatic attempts and the interval in seconds. Variables are accepted.'), definition('connected', 'connection active', BlockType.BOOLEAN, {}, true, 'Reports a verified Live hardware connection, using USB or Bluetooth.'), definition('notConnected', 'connection not active', BlockType.BOOLEAN, {}, true, 'Reports that no verified Live hardware connection is active, including during reconnection.'), definition('whenLost', 'when the connection is definitively lost', BlockType.EVENT, {}, true, 'Runs on the computer when automatic reconnection attempts have ended.'), _objectSpread(_objectSpread({}, definition('onBoardLost', 'on the board, when the connection is definitively lost', BlockType.CONDITIONAL, {}, true, 'Transfers supported hardware instructions to board RAM, within its verified capacity.')), {}, {
        branchCount: 1,
        isTerminal: true
      })],
      menus: {
        BAUD: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_2__.BLUETOOTH_BAUD]
        },
        PROFILE: {
          acceptReporters: false,
          items: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_2__.BLUETOOTH_PROFILES.map(item => _objectSpread({}, item))
        },
        PIN: {
          acceptReporters: false,
          items: selection !== null && selection !== void 0 && (_selection$digitalOut = selection.digitalOutputPins) !== null && _selection$digitalOut !== void 0 && _selection$digitalOut.length ? selection.digitalOutputPins : ['']
        }
      }
    };
  }
  _service() {
    var _this$runtime$sarduEd2;
    const selection = (_this$runtime$sarduEd2 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd2 === void 0 ? void 0 : _this$runtime$sarduEd2.hardwareSelection;
    const service = this.runtime.sarduBlockBluetoothAdapter;
    if (!service || service.boardId !== (selection === null || selection === void 0 ? void 0 : selection.boardId) || !service.supported) {
      throw new Error(this.formatMessage({
        id: 'sarduBluetoothSerial.unavailable',
        default: 'The Bluetooth adapter for this board is not ready.'
      }));
    }
    return service;
  }
  _live(method) {
    var _this$runtime$sarduEd3;
    if (((_this$runtime$sarduEd3 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd3 === void 0 || (_this$runtime$sarduEd3 = _this$runtime$sarduEd3.hardwareSelection) === null || _this$runtime$sarduEd3 === void 0 ? void 0 : _this$runtime$sarduEd3.mode) !== 'realtime') return;
    for (var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      values[_key - 1] = arguments[_key];
    }
    return this._service()[method](...values);
  }
  configure(args) {
    return this._live('configure', args);
  }
  recognized() {
    return this._live('recognized');
  }
  sendText(args) {
    return this._live('sendText', String(args.TEXT));
  }
  receivedText() {
    return this._live('receivedText');
  }
  configureReconnect(args) {
    return this._live('configureReconnect', args.ATTEMPTS, args.SECONDS);
  }
  connected() {
    return this._live('connected');
  }
  notConnected() {
    var _this$runtime$sarduEd4;
    if (((_this$runtime$sarduEd4 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd4 === void 0 || (_this$runtime$sarduEd4 = _this$runtime$sarduEd4.hardwareSelection) === null || _this$runtime$sarduEd4 === void 0 ? void 0 : _this$runtime$sarduEd4.mode) !== 'realtime') return false;
    return !this._service().connected();
  }
  // The C-shaped declaration belongs to the board executor, never to a host thread.
  onBoardLost() {
    return false;
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduBluetoothSerial);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduBluetoothSerial.cdf961fe7a246438c2ab.js.map
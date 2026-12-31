"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduBluetooth"],{

/***/ "./src/lib/sardu-block-bluetooth-extension.js":
/*!****************************************************!*\
  !*** ./src/lib/sardu-block-bluetooth-extension.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-bluetooth-icon */ "./src/lib/sardu-block-bluetooth-icon.js");
/* harmony import */ var _open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../open-modules/firmware/live-radio-profiles.cjs */ "./open-modules/firmware/live-radio-profiles.cjs");
/* harmony import */ var _open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _sardu_block_device_name__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-device-name */ "./src/lib/sardu-block-device-name.js");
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




class Scratch3SarduBluetooth {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
  }
  getInfo() {
    var _this$runtime, _radioProfiles$firmat;
    const message = (id, defaultMessage, description) => this.formatMessage({
      id,
      default: defaultMessage,
      description
    });
    const selection = (_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 ? void 0 : _this$runtime.hardwareSelection;
    const hidden = (selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime' ? (selection === null || selection === void 0 ? void 0 : selection.boardId) !== 'esp32-c3-dev-module' && !((_radioProfiles$firmat = (_open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_2___default().firmataDefaults)[selection === null || selection === void 0 ? void 0 : selection.boardId]) !== null && _radioProfiles$firmat !== void 0 && _radioProfiles$firmat.includes('nativeBle')) : !['esp32-arduino-nano', 'arduino-mkr-wifi-1010'].includes(selection === null || selection === void 0 ? void 0 : selection.boardId);
    return {
      id: 'sarduBluetooth',
      blockIconURI: _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__["default"],
      menuIconURI: _sardu_block_bluetooth_icon__WEBPACK_IMPORTED_MODULE_1__["default"],
      name: (selection === null || selection === void 0 ? void 0 : selection.boardId) === 'esp32-c3-dev-module' ? message('sarduBluetooth.c3Category', 'Bluetooth LE', 'Bluetooth LE category') : message('sarduBluetooth.category', 'Nano ESP32 - Bluetooth LE', 'Name of the Arduino Nano ESP32 Bluetooth LE blocks category'),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [{
        opcode: 'startUartPeripheral',
        text: message('sarduBluetooth.startUartPeripheral', 'start BLE UART peripheral named [NAME]', 'Start the official ESP32 BLE UART service as a peripheral'),
        tooltip: message('sarduBluetooth.startUartPeripheral.tooltip', 'Advertises the standard BLE UART service. In Live, leaving the name empty uses the assigned board name.', 'Tooltip for starting a BLE UART peripheral'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          NAME: {
            type: ArgumentType.STRING,
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime' ? '' : 'SARDU Edu'
          }
        }
      }, {
        opcode: 'scanUartDevices',
        text: message('sarduBluetooth.scanUartDevices', 'scan BLE UART devices for [SECONDS] seconds', 'Scan for devices advertising the standard BLE UART service'),
        tooltip: message('sarduBluetooth.scanUartDevices.tooltip', 'Scans for devices advertising the standard BLE UART service and saves their addresses.', 'Tooltip for scanning BLE UART devices'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          SECONDS: {
            type: ArgumentType.NUMBER,
            defaultValue: 5
          }
        }
      }, {
        opcode: 'connectUartDevice',
        text: message('sarduBluetooth.connectUartDevice', 'connect BLE UART device at [ADDRESS] for [SECONDS] seconds', 'Connect as a BLE client to a scanned BLE UART device'),
        tooltip: message('sarduBluetooth.connectUartDevice.tooltip', 'Connects to a device address returned by the BLE scan block.', 'Tooltip for connecting to a BLE UART device'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          ADDRESS: {
            type: ArgumentType.STRING,
            defaultValue: ''
          },
          SECONDS: {
            type: ArgumentType.NUMBER,
            defaultValue: 10
          }
        }
      }, {
        opcode: 'sendText',
        text: message('sarduBluetooth.sendText', 'send BLE UART text [TEXT]', 'Send text through the BLE UART service'),
        tooltip: message('sarduBluetooth.sendText.tooltip', 'Sends text to a connected BLE UART device or connected peripheral.', 'Tooltip for sending BLE UART text'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: {
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: 'Hello'
          }
        }
      }, {
        opcode: 'receivedText',
        text: message('sarduBluetooth.receivedText', 'received BLE UART text', 'Read BLE UART text received since the previous read'),
        tooltip: message('sarduBluetooth.receivedText.tooltip', 'Returns and clears text received from the connected BLE UART device.', 'Tooltip for received BLE UART text'),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: hidden
      }, {
        opcode: 'scannedDevices',
        text: message('sarduBluetooth.scannedDevices', 'BLE UART devices found', 'List scanned BLE UART device addresses and names'),
        tooltip: message('sarduBluetooth.scannedDevices.tooltip', 'Returns the addresses and names from the most recent BLE UART scan.', 'Tooltip for scanned BLE UART devices'),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: hidden
      }, {
        opcode: 'connected',
        text: message('sarduBluetooth.connected', 'BLE UART connected?', 'Report whether a BLE UART peer is connected'),
        tooltip: message('sarduBluetooth.connected.tooltip', 'Reports whether this board has a connected BLE UART peer.', 'Tooltip for BLE UART connection status'),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: hidden
      }, {
        opcode: 'disconnect',
        text: message('sarduBluetooth.disconnect', 'disconnect BLE UART', 'Disconnect the BLE UART client'),
        tooltip: message('sarduBluetooth.disconnect.tooltip', 'Disconnects the BLE client and stops this board advertising as a BLE UART peripheral.', 'Tooltip for disconnecting BLE UART'),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden
      }]
    };
  }
  _run(action) {
    var _this$runtime2;
    if (((_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduEdu) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.hardwareSelection) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block Live transport is not connected for BLE ".concat(action)));
    for (var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      values[_key - 1] = arguments[_key];
    }
    return transport.runBluetooth(action, ...values);
  }
  startUartPeripheral(args) {
    return this._run('I', String(args.NAME) || (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_3__.assignedLiveDeviceName)(this.runtime) || 'SARDU Edu');
  }
  scanUartDevices(args) {
    return this._run('S', Math.max(1, Math.min(30, Number(args.SECONDS) || 1)));
  }
  connectUartDevice(args) {
    return this._run('C', String(args.ADDRESS), Math.max(1, Math.min(30, Number(args.SECONDS) || 1)));
  }
  sendText(args) {
    return this._run('W', String(args.TEXT));
  }
  receivedText() {
    return this._run('R');
  }
  scannedDevices() {
    return this._run('L');
  }
  connected() {
    return this._run('Q');
  }
  disconnect() {
    return this._run('D');
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduBluetooth);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduBluetooth.48e3b1f03617e2d3d0a2.js.map
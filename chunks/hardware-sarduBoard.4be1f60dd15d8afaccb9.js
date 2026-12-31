"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduBoard"],{

/***/ "./src/lib/sardu-block-board-extension.js":
/*!************************************************!*\
  !*** ./src/lib/sardu-block-board-extension.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   standaloneProgramText: () => (/* binding */ standaloneProgramText)
/* harmony export */ });
/* harmony import */ var _sardu_block_camera_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-camera-blocks */ "./src/lib/sardu-block-camera-blocks.js");
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _sardu_block_led_pwm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-led-pwm */ "./src/lib/sardu-block-led-pwm.js");
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_block_device_name__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sardu-block-device-name */ "./src/lib/sardu-block-device-name.js");
/* harmony import */ var _sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./sardu-block-neopixel-color */ "./src/lib/sardu-block-neopixel-color.js");
/* harmony import */ var _open_modules_firmware_nano_esp32_rgb_json__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../open-modules/firmware/nano-esp32-rgb.json */ "./open-modules/firmware/nano-esp32-rgb.json");
/* harmony import */ var _sardu_block_microbit_offline__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./sardu-block-microbit-offline */ "./src/lib/sardu-block-microbit-offline.js");
/* harmony import */ var _sardu_block_iort_microbit_data__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sardu-block-iort-microbit-data */ "./src/lib/sardu-block-iort-microbit-data.js");
/* harmony import */ var _sardu_block_iort_microbit_actuators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sardu-block-iort-microbit-actuators */ "./src/lib/sardu-block-iort-microbit-actuators.js");
/* harmony import */ var _sardu_block_periodic__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./sardu-block-periodic */ "./src/lib/sardu-block-periodic.js");
/* harmony import */ var _sardu_block_microbit_dashboard__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./sardu-block-microbit-dashboard */ "./src/lib/sardu-block-microbit-dashboard.js");
/* harmony import */ var _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./sardu-block-board-info */ "./src/lib/sardu-block-board-info.js");
/* harmony import */ var _open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../open-modules/firmware/live-radio-profiles.cjs */ "./open-modules/firmware/live-radio-profiles.cjs");
/* harmony import */ var _open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var _sardu_block_runtime_transport__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./sardu-block-runtime-transport */ "./src/lib/sardu-block-runtime-transport.js");
/* harmony import */ var _sardu_block_matrix12x8_presets_json__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./sardu-block-matrix12x8-presets.json */ "./src/lib/sardu-block-matrix12x8-presets.json");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.


















// Values are the extension protocol names used by the historical VM.
const ArgumentType = {
  STRING: 'string',
  NUMBER: 'number',
  MATRIX_12X8: 'matrix12x8'
};
const BlockType = {
  EVENT: 'event',
  HAT: 'hat',
  COMMAND: 'command',
  REPORTER: 'reporter',
  CONDITIONAL: 'conditional'
};
const ARDUINO_VARIABLE_TYPES = new Set(['bool', 'byte', 'int', 'unsigned int', 'long', 'unsigned long', 'float', 'double', 'char', 'String']);
const normalizeArduinoVariableName = name => {
  const normalized = String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9_]/g, '_');
  const prefixed = /^[A-Za-z_]/.test(normalized) ? normalized : "v_".concat(normalized);
  return "sardu_".concat(prefixed || 'variable');
};
const parseArduinoInteger = value => {
  const match = String(value).match(/^\s*[+-]?\d+/);
  return match ? Number(match[0]) : 0;
};
const parseArduinoFloat = value => {
  const parsed = Number.parseFloat(String(value));
  return Number.isNaN(parsed) ? 0 : parsed;
};
const wrapArduinoInteger = (value, bits, signed) => {
  if (!Number.isFinite(value)) return 0;
  const modulus = 2 ** bits;
  const wrapped = (Math.trunc(value) % modulus + modulus) % modulus;
  return signed && wrapped >= modulus / 2 ? wrapped - modulus : wrapped;
};
const convertArduinoValue = (value, type, boardId, sourceType) => {
  var _getBoard;
  if (!ARDUINO_VARIABLE_TYPES.has(type)) throw new Error("Unsupported Arduino variable type: ".concat(type));
  const fromString = sourceType === 'String' || sourceType === undefined && typeof value === 'string';
  if (type === 'String') return typeof value === 'boolean' ? value ? '1' : '0' : String(value);
  const numericInput = sourceType === 'char' && typeof value === 'string' ? value.charCodeAt(0) || 0 : value;
  if (type === 'char') {
    if (fromString) return String(value).charAt(0) || '\0';
    return String.fromCharCode(wrapArduinoInteger(Number(numericInput), 8, false));
  }
  if (type === 'bool') {
    if (fromString) {
      const text = String(value).trim();
      return text.toLowerCase() === 'true' || parseArduinoInteger(text) !== 0;
    }
    return Number(numericInput) !== 0;
  }
  let numericValue;
  if (fromString) {
    numericValue = type === 'float' || type === 'double' ? parseArduinoFloat(value) : parseArduinoInteger(value);
  } else {
    numericValue = Number(numericInput);
  }
  if (type === 'float') return Math.fround(numericValue);
  const isAvr = ['avr', 'megaavr'].includes((_getBoard = (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_2__.getBoard)(boardId)) === null || _getBoard === void 0 || (_getBoard = _getBoard.fqbn) === null || _getBoard === void 0 ? void 0 : _getBoard.split(':')[1]);
  if (type === 'double') return isAvr ? Math.fround(numericValue) : numericValue;
  if (type === 'byte') return wrapArduinoInteger(numericValue, 8, false);
  if (type === 'int' || type === 'unsigned int') {
    return wrapArduinoInteger(numericValue, isAvr ? 16 : 32, type === 'int');
  }
  if (type === 'long') return wrapArduinoInteger(numericValue, 32, true);
  if (type === 'unsigned long') return wrapArduinoInteger(numericValue, 32, false);
  return numericValue;
};
const standaloneProgramText = (formatMessage, hardwareName) => [formatMessage({
  id: 'sarduBoard.program.start',
  default: 'when the {board} starts',
  description: 'First label of the standalone board program'
}, {
  board: hardwareName
}), formatMessage({
  id: 'sarduBoard.program.loop',
  default: 'forever',
  description: 'Second label of the standalone board program'
}, {
  board: hardwareName
})];
class Scratch3SarduBoard {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
    this.arduinoVariables = new Map();
    this.periodicTimers = new _sardu_block_periodic__WEBPACK_IMPORTED_MODULE_11__.PeriodicTimers();
    this.runtime.on('PROJECT_CHANGED', this.clearArduinoVariables.bind(this));
    this.runtime.on('PROJECT_START', () => this.periodicTimers.reset());
    this.runtime.on('PROJECT_STOP_ALL', () => this.periodicTimers.reset());
  }
  getInfo() {
    var _this$runtime, _selection$boardId, _this$runtime2, _this$runtime3, _this$runtime$sarduBl, _selection$digitalOut, _selection$analogInpu, _selection$pwmPins, _this$runtime$sarduBl2, _this$runtime$sarduBl3, _selection$busPins;
    const formatMessage = this.formatMessage;
    const selection = (_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 ? void 0 : _this$runtime.hardwareSelection;
    const microbit = ['microbit-more', 'sardu-block-microbit'].includes(selection === null || selection === void 0 ? void 0 : selection.backendId);
    const boardName = (selection === null || selection === void 0 ? void 0 : selection.boardName) || (selection === null || selection === void 0 || (_selection$boardId = selection.boardId) === null || _selection$boardId === void 0 ? void 0 : _selection$boardId.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')) || 'Board';
    const robotName = (_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduBlockRobotNames) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.get(selection === null || selection === void 0 ? void 0 : selection.robotId);
    const family = (_this$runtime3 = this.runtime) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.sarduBlock) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.families) === null || _this$runtime3 === void 0 ? void 0 : _this$runtime3.find(item => item.id === this.runtime.sarduBlock.activeFamilyId);
    const nameOpcode = (family === null || family === void 0 ? void 0 : family.productKind) === 'aio' ? 'aioName' : (family === null || family === void 0 ? void 0 : family.productKind) === 'robot' || selection !== null && selection !== void 0 && selection.robotId ? 'robotName' : 'boardName';
    const defaultDeviceName = nameOpcode === 'boardName' ? boardName : nameOpcode === 'robotName' && !(family !== null && family !== void 0 && family.productCatalogId) ? robotName || (family === null || family === void 0 ? void 0 : family.name) || boardName : (family === null || family === void 0 ? void 0 : family.name) || robotName || boardName;
    const hardwareName = family && (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_5__.familyDeviceDisplayName)(family, (_this$runtime$sarduBl = this.runtime.sarduBlockFamilies) === null || _this$runtime$sarduBl === void 0 ? void 0 : _this$runtime$sarduBl.session(family.id)) || (robotName ? "".concat(robotName, " (").concat(boardName, ")") : boardName);
    const message = (id, defaultMessage, description) => formatMessage({
      id,
      default: defaultMessage,
      description
    }, {
      board: hardwareName
    });
    const programText = standaloneProgramText(formatMessage, hardwareName);
    if ((selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime') programText[0] = message('sarduBoard.program.offlineStart', 'Offline: when the {board} starts', 'Identifies a preserved Offline program in a Live project');
    const digitalOutputPins = selection !== null && selection !== void 0 && (_selection$digitalOut = selection.digitalOutputPins) !== null && _selection$digitalOut !== void 0 && _selection$digitalOut.length ? selection.digitalOutputPins : ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
    const analogInputPins = selection !== null && selection !== void 0 && (_selection$analogInpu = selection.analogInputPins) !== null && _selection$analogInpu !== void 0 && _selection$analogInpu.length ? selection.analogInputPins : ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'];
    const pwmPins = selection !== null && selection !== void 0 && (_selection$pwmPins = selection.pwmPins) !== null && _selection$pwmPins !== void 0 && _selection$pwmPins.length ? selection.pwmPins : ['3', '5', '6', '9', '10', '11'];
    const offlineOnly = (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'standalone';
    const matrixUnavailable = !(0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_2__.hasInternalMatrix)(selection);
    const builtinLedUnavailable = !this._builtinLedPin();
    const matrixOpcodes = new Set(['showMatrixFrame', 'showMatrixFrameFor', 'showMatrixPreset', 'scrollMatrixText', 'clearMatrix']);
    const microbitInfo = (0,_sardu_block_microbit_offline__WEBPACK_IMPORTED_MODULE_8__.microbitOfflineInfo)(selection, formatMessage, this.runtime.sarduBlockLiveTransport);
    const cameraInfo = (0,_sardu_block_camera_blocks__WEBPACK_IMPORTED_MODULE_0__.cameraBlockInfo)(selection, message);
    return {
      id: 'sarduBoard',
      name: "".concat(hardwareName).concat((selection === null || selection === void 0 ? void 0 : selection.backendId) === 'arduino-cpp' && (selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime' && ((_this$runtime$sarduBl2 = this.runtime.sarduBlockLiveTransport) === null || _this$runtime$sarduBl2 === void 0 ? void 0 : _this$runtime$sarduBl2.connected) === true ? ' · Firmata' : ''),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_1__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_1__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_1__.hardwareColorAt)(0),
      showStatusButton: false,
      blocks: [{
        opcode: 'microbitDashboard',
        blockType: BlockType.COMMAND,
        text: message('sarduBoard.microbitDashboard', 'show Micro:bit data in panel'),
        tooltip: message('sarduBoard.microbitDashboard.tooltip', 'Live USB/Bluetooth: opens the sensor panel and updates readings automatically while it is visible. Closing the panel stops its readings.'),
        hideFromPalette: !(0,_sardu_block_microbit_dashboard__WEBPACK_IMPORTED_MODULE_12__.dashboardAvailable)(selection)
      }, {
        opcode: 'microbitStart',
        blockType: BlockType.EVENT,
        isEdgeActivated: false,
        text: message('sarduBoard.program.start', 'when the {board} starts', 'Board startup label'),
        tooltip: message('sarduBoard.microbit.Start.tooltip', 'Runs the startup instructions once. The Scratch forever block below it is the main loop.', 'Offline micro:bit startup'),
        hideFromPalette: !(0,_sardu_block_microbit_offline__WEBPACK_IMPORTED_MODULE_8__.microbitOffline)(selection)
      }, ...microbitInfo.blocks, ...cameraInfo.blocks, {
        opcode: 'liveSetup',
        text: message('sarduBoard.program.start', 'when the {board} starts', 'Board startup label'),
        tooltip: message('sarduBoard.liveSetup.tooltip', 'Runs once when Live communication is ready. After Stop, runs again before the next event.', 'Tooltip for the Live board setup'),
        blockType: BlockType.EVENT,
        isEdgeActivated: false,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime'
      }, {
        opcode: 'program',
        text: programText,
        tooltip: message('sarduBoard.program.tooltip', 'Runs the first section once, then repeats the second section.', 'Tooltip for the standalone board program'),
        blockType: BlockType.HAT,
        branchCount: 2,
        isEdgeActivated: false,
        terminal: true,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'standalone'
      }, {
        opcode: 'robotId',
        text: hardwareName,
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: !family || !this.runtime.sarduBlockIoRT || ((_this$runtime$sarduBl3 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl3 === void 0 || (_this$runtime$sarduBl3 = _this$runtime$sarduBl3.iort) === null || _this$runtime$sarduBl3 === void 0 ? void 0 : _this$runtime$sarduBl3.schemaVersion) !== 1,
        tooltip: message('sarduBoard.robotId.tooltip', 'Identifies this device. Drag this oval into “when I receive from” in IoRT. ' + 'Renaming the device preserves its unique ID.')
      }, {
        opcode: 'renameBoard',
        text: message('sarduBoard.renameBoard', 'Save name [NAME] [MODE]'),
        tooltip: message('sarduBoard.renameBoard.tooltip', 'Live only. Saves the name for this session or in the board firmware.'),
        blockType: BlockType.COMMAND,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime',
        arguments: {
          NAME: {
            type: ArgumentType.STRING,
            defaultValue: defaultDeviceName
          },
          MODE: {
            type: ArgumentType.STRING,
            menu: 'DEVICE_NAME_MODE',
            defaultValue: 'session'
          }
        }
      }, ..._sardu_block_families__WEBPACK_IMPORTED_MODULE_4__.deviceNameOpcodes.map((opcode, index) => ({
        opcode,
        text: message("sarduBoard.".concat(opcode), ['Robot Name', 'Board Name', 'AIO Name'][index], 'Name of the device in the current project'),
        tooltip: message('sarduBoard.deviceName.tooltip', 'Returns the project name of this device.', 'Tooltip for the device name reporter'),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: !family || opcode !== nameOpcode
      })), {
        opcode: 'setPinMode',
        text: message('sarduBoard.setPinMode', 'set pin [PIN] mode to [MODE]', 'Configure the board pin input or output mode'),
        tooltip: message('sarduBoard.setPinMode.tooltip', 'Sets INPUT, OUTPUT or INPUT_PULLUP without changing the digital state.', 'Tooltip for the pin mode configuration block'),
        blockType: BlockType.COMMAND,
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: microbit ? '1' : '13'
          },
          MODE: {
            type: ArgumentType.STRING,
            menu: 'PIN_MODE',
            defaultValue: 'OUTPUT'
          }
        }
      }, {
        opcode: 'setDigitalPin',
        text: formatMessage({
          id: 'sarduBoard.setDigitalPin',
          default: 'set digital pin [PIN] to [LEVEL]',
          description: 'Set a board digital output pin high or low'
        }),
        blockType: BlockType.COMMAND,
        tooltip: message('sarduBoard.setDigitalPin.tooltip', 'Sets a digital output to HIGH or LOW.', 'Tooltip for digital output block'),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: microbit ? '1' : '13'
          },
          LEVEL: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_LEVEL',
            defaultValue: 'HIGH'
          }
        }
      }, {
        opcode: 'setBuiltinLed',
        text: message('sarduBoard.setBuiltinLed', 'set built-in LED [STATE]', 'Set the board built-in LED on or off'),
        tooltip: message('sarduBoard.setBuiltinLed.tooltip', 'Sets the built-in LED pin to OUTPUT and turns the LED on or off.', 'Tooltip for the built-in LED block'),
        blockType: BlockType.COMMAND,
        hideFromPalette: builtinLedUnavailable,
        arguments: {
          STATE: {
            type: ArgumentType.STRING,
            menu: 'BUILTIN_LED_STATE',
            defaultValue: 'HIGH'
          }
        }
      }, {
        opcode: 'setBuiltinRgbLed',
        text: message('sarduBoard.setBuiltinRgbLed', 'set board RGB LED color [COLOR]', 'Sets the built-in RGB LED on the Arduino Nano ESP32'),
        tooltip: message('sarduBoard.setBuiltinRgbLed.tooltip', 'Choose a color or insert an RGB value to set the Nano ESP32 board LED.', 'Built-in RGB LED tooltip'),
        blockType: BlockType.COMMAND,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.boardId) !== _open_modules_firmware_nano_esp32_rgb_json__WEBPACK_IMPORTED_MODULE_7__.boardId || Boolean(selection === null || selection === void 0 ? void 0 : selection.robotId),
        arguments: {
          COLOR: {
            type: ArgumentType.STRING,
            menu: 'BUILTIN_RGB_COLOR',
            defaultValue: _sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_6__.NEO_PIXEL_COLORS[0].value
          }
        }
      }, {
        opcode: 'builtinRgbValue',
        text: message('sarduBoard.builtinRgbValue', 'RGB [RGB]', 'RGB color value'),
        tooltip: message('sarduBoard.builtinRgbValue.tooltip', 'Enter red, green and blue from 0 to 255, separated by commas.', 'RGB value tooltip'),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.boardId) !== _open_modules_firmware_nano_esp32_rgb_json__WEBPACK_IMPORTED_MODULE_7__.boardId || Boolean(selection === null || selection === void 0 ? void 0 : selection.robotId),
        arguments: {
          RGB: {
            type: ArgumentType.STRING,
            defaultValue: '255,255,255'
          }
        }
      }, {
        opcode: 'setBuiltinLedBrightness',
        text: message('sarduBoard.setBuiltinLedBrightness', 'set built-in LED brightness to [BRIGHTNESS] percent', 'Built-in LED PWM brightness'),
        tooltip: message('sarduBoard.setBuiltinLedBrightness.tooltip', 'Sets built-in LED brightness from 0 to 100 percent when its pin supports PWM.', 'Built-in LED PWM tooltip'),
        blockType: BlockType.COMMAND,
        hideFromPalette: builtinLedUnavailable,
        arguments: {
          BRIGHTNESS: {
            type: ArgumentType.NUMBER,
            defaultValue: 100
          }
        }
      }, {
        opcode: 'showMatrixFrame',
        text: formatMessage({
          id: 'sarduBoard.showMatrixFrame',
          default: 'show matrix frame [FRAME]',
          description: 'Show a user-drawn frame on the Arduino UNO R4 WiFi matrix'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: matrixUnavailable,
        tooltip: message('sarduBoard.showMatrixFrame.tooltip', 'Shows the 12 x 8 drawing on the built-in LED matrix.', 'Tooltip for the Arduino UNO R4 WiFi matrix frame block'),
        arguments: {
          FRAME: {
            type: ArgumentType.MATRIX_12X8,
            defaultValue: '0'.repeat(96)
          }
        }
      }, {
        opcode: 'showMatrixFrameFor',
        text: formatMessage({
          id: 'sarduBoard.showMatrixFrameFor',
          default: 'show matrix frame [FRAME] for [DURATION] ms',
          description: 'Show one animation frame for a duration on the Arduino UNO R4 WiFi matrix'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: matrixUnavailable,
        tooltip: message('sarduBoard.showMatrixFrameFor.tooltip', 'Shows one 12 x 8 animation frame for the selected duration.', 'Tooltip for the timed Arduino UNO R4 WiFi matrix frame block'),
        arguments: {
          FRAME: {
            type: ArgumentType.MATRIX_12X8,
            defaultValue: '0'.repeat(96)
          },
          DURATION: {
            type: ArgumentType.NUMBER,
            defaultValue: 100
          }
        }
      }, {
        opcode: 'showMatrixPreset',
        text: formatMessage({
          id: 'sarduBoard.showMatrixPreset',
          default: 'show matrix image [IMAGE]',
          description: 'Show a precompiled image on the Arduino UNO R4 WiFi matrix'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: matrixUnavailable,
        tooltip: message('sarduBoard.showMatrixPreset.tooltip', 'Shows the selected precompiled image on the built-in LED matrix.', 'Tooltip for the Arduino UNO R4 WiFi matrix preset block'),
        arguments: {
          IMAGE: {
            type: ArgumentType.STRING,
            menu: 'MATRIX_IMAGE',
            defaultValue: 'ARDUINO_LOGO'
          }
        }
      }, {
        opcode: 'scrollMatrixText',
        text: formatMessage({
          id: 'sarduBoard.scrollMatrixText',
          default: 'scroll matrix text [TEXT] every [SPEED] ms',
          description: 'Scroll text on the Arduino UNO R4 WiFi matrix'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: matrixUnavailable,
        tooltip: message('sarduBoard.scrollMatrixText.tooltip', 'Scrolls the text from right to left at the selected speed.', 'Tooltip for the Arduino UNO R4 WiFi scrolling text block'),
        arguments: {
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: 'SARDU-Block'
          },
          SPEED: {
            type: ArgumentType.NUMBER,
            defaultValue: 100
          }
        }
      }, {
        opcode: 'clearMatrix',
        text: formatMessage({
          id: 'sarduBoard.clearMatrix',
          default: 'clear matrix',
          description: 'Turn off every LED on the Arduino UNO R4 WiFi matrix'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: matrixUnavailable,
        tooltip: message('sarduBoard.clearMatrix.tooltip', 'Turns off every LED on the built-in matrix.', 'Tooltip for the Arduino UNO R4 WiFi clear matrix block')
      }, {
        opcode: 'readAnalogPin',
        text: formatMessage({
          id: 'sarduBoard.readAnalogPin',
          default: 'read analog pin [PIN]',
          description: 'Read an Arduino analog input'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: false,
        tooltip: message('sarduBoard.readAnalogPin.tooltip', 'Reads a value from 0 to 1023.', 'Tooltip for analog input reporter'),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'ANALOG_PIN',
            defaultValue: microbit ? '1' : analogInputPins[0]
          }
        }
      }, {
        opcode: 'readDigitalPin',
        text: formatMessage({
          id: 'sarduBoard.readDigitalPin',
          default: 'read digital pin [PIN]',
          description: 'Read an Arduino digital input'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: false,
        tooltip: message('sarduBoard.readDigitalPin.tooltip', 'Reads HIGH or LOW from a digital pin.', 'Tooltip for digital input reporter'),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: '2'
          }
        }
      }, {
        opcode: 'setPwmPin',
        text: formatMessage({
          id: 'sarduBoard.setPwmPin',
          default: 'set PWM pin [PIN] to [VALUE]',
          description: 'Write an Arduino PWM output'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: false,
        tooltip: message('sarduBoard.setPwmPin.tooltip', 'Writes a PWM value from 0 to 255.', 'Tooltip for PWM output block'),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'PWM_PIN',
            defaultValue: microbit ? '1' : '3'
          },
          VALUE: {
            type: ArgumentType.NUMBER,
            defaultValue: 128
          }
        }
      }, {
        opcode: 'interrupt',
        text: formatMessage({
          id: 'sarduBoard.interrupt',
          default: 'when pin [PIN] detects [MODE]',
          description: 'Arduino external interrupt handler'
        }),
        blockType: BlockType.HAT,
        branchCount: 1,
        isEdgeActivated: false,
        isTerminal: true,
        hideFromPalette: offlineOnly,
        tooltip: message('sarduBoard.interrupt.tooltip', 'Runs when the selected external interrupt occurs.', 'Tooltip for Arduino interrupt block'),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'INTERRUPT_PIN',
            defaultValue: '2'
          },
          MODE: {
            type: ArgumentType.STRING,
            menu: 'INTERRUPT_MODE',
            defaultValue: 'CHANGE'
          }
        }
      }, {
        opcode: 'shortComment',
        text: formatMessage({
          id: 'sarduBoard.shortComment',
          default: 'add note [TEXT]',
          description: 'Add a one-line Arduino comment'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: offlineOnly,
        tooltip: message('sarduBoard.shortComment.tooltip', 'Adds a // comment to the generated code.', 'Tooltip for one-line Arduino comment'),
        arguments: {
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: 'note'
          }
        }
      }, {
        opcode: 'longComment',
        text: formatMessage({
          id: 'sarduBoard.longComment',
          default: 'add long note [TEXT]',
          description: 'Add a multiline Arduino comment'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: offlineOnly,
        tooltip: message('sarduBoard.longComment.tooltip', 'Adds a multiline /* */ comment.', 'Tooltip for multiline Arduino comment'),
        arguments: {
          TEXT: {
            type: 'multiline',
            defaultValue: 'long note'
          }
        }
      }, {
        opcode: 'declareArduinoVariable',
        text: formatMessage({
          id: 'sarduBoard.declareArduinoVariable',
          default: 'create board variable [TYPE] [NAME] as [VALUE]',
          description: 'Declare a typed Arduino variable'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: message('sarduBoard.declareArduinoVariable.tooltip', 'Creates a typed variable in the generated Arduino code.', 'Tooltip for Arduino variable declaration'),
        arguments: {
          TYPE: {
            type: ArgumentType.STRING,
            menu: 'VARIABLE_TYPE',
            defaultValue: 'int'
          },
          NAME: {
            type: ArgumentType.STRING,
            defaultValue: 'value'
          },
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: '0'
          }
        }
      }, {
        opcode: 'setArduinoVariable',
        text: formatMessage({
          id: 'sarduBoard.setArduinoVariable',
          default: 'set board variable [NAME] to [VALUE]',
          description: 'Assign a typed Arduino variable'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: message('sarduBoard.setArduinoVariable.tooltip', 'Assigns a value to an Arduino variable.', 'Tooltip for Arduino variable assignment'),
        arguments: {
          NAME: {
            type: ArgumentType.STRING,
            defaultValue: 'value'
          },
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: '0'
          }
        }
      }, {
        opcode: 'arduinoVariable',
        text: formatMessage({
          id: 'sarduBoard.arduinoVariable',
          default: 'board variable [NAME]',
          description: 'Use a typed Arduino variable'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: message('sarduBoard.arduinoVariable.tooltip', 'Uses the named Arduino variable.', 'Tooltip for Arduino variable reporter'),
        arguments: {
          NAME: {
            type: ArgumentType.STRING,
            defaultValue: 'value'
          }
        }
      }, {
        opcode: 'convertValue',
        text: formatMessage({
          id: 'sarduBoard.convertValue',
          default: 'convert [VALUE] from [FROM] to [TYPE]',
          description: 'Convert an Arduino value to another type'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: message('sarduBoard.convertValue.tooltip', 'Converts a value to the selected Arduino type.', 'Tooltip for Arduino type conversion'),
        arguments: {
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: '0'
          },
          FROM: {
            type: ArgumentType.STRING,
            menu: 'VARIABLE_TYPE',
            defaultValue: 'String'
          },
          TYPE: {
            type: ArgumentType.STRING,
            menu: 'VARIABLE_TYPE',
            defaultValue: 'String'
          }
        }
      }, {
        opcode: 'waitMilliseconds',
        text: formatMessage({
          id: 'sarduBoard.waitMilliseconds',
          default: 'wait [MILLIS] milliseconds',
          description: 'Wait in the generated board program'
        }),
        blockType: BlockType.COMMAND,
        tooltip: message('sarduBoard.waitMilliseconds.tooltip', 'Pauses the program for the specified time.', 'Tooltip for millisecond wait block'),
        arguments: {
          MILLIS: {
            type: ArgumentType.NUMBER,
            defaultValue: 1000
          }
        }
      }, {
        opcode: 'customCode',
        text: formatMessage({
          id: 'sarduBoard.customCode',
          default: 'custom Arduino code [CODE]',
          description: 'Insert multiline custom Arduino C++ at this exact stack position'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: false,
        tooltip: message('sarduBoard.customCode.tooltip', 'Inserts these C/C++ lines exactly at this position.', 'Tooltip for the multiline custom Arduino code block'),
        arguments: {
          CODE: {
            type: 'multiline',
            defaultValue: '// C/C++'
          }
        }
      }, {
        opcode: 'serialBegin',
        text: formatMessage({
          id: 'sarduBoard.serialBegin',
          default: 'start serial at [BAUD] baud',
          description: 'Initialize Arduino serial communication'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: false,
        tooltip: message('sarduBoard.serialBegin.tooltip', 'Offline starts serial at the selected speed. Live uses a fixed 115200 baud connection.', 'Tooltip for Arduino serial initialization'),
        arguments: {
          BAUD: {
            type: ArgumentType.NUMBER,
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.mode) === 'realtime' ? 115200 : 9600
          }
        }
      }, {
        opcode: 'serialPrint',
        text: formatMessage({
          id: 'sarduBoard.serialPrint',
          default: 'serial print [VALUE]',
          description: 'Write a value to Arduino serial output'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: false,
        tooltip: message('sarduBoard.serialPrint.tooltip', 'Offline writes to the serial port. Live shows the value in the app serial panel.', 'Tooltip for Arduino Serial.print'),
        arguments: {
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: 'hello'
          }
        }
      }, {
        opcode: 'serialPrintln',
        text: formatMessage({
          id: 'sarduBoard.serialPrintln',
          default: 'serial println [VALUE]',
          description: 'Write a value and newline to Arduino serial output'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: false,
        tooltip: message('sarduBoard.serialPrintln.tooltip', 'Offline writes to the serial port and starts a new line. Live shows the value in the app serial panel.', 'Tooltip for Arduino Serial.println'),
        arguments: {
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: 'hello'
          }
        }
      }, {
        opcode: 'i2cScan',
        text: message('sarduBoard.i2cScan', 'scan I2C and write to serial', 'Scan the configured I2C bus'),
        blockType: BlockType.COMMAND,
        hideFromPalette: microbit || !(selection !== null && selection !== void 0 && (_selection$busPins = selection.busPins) !== null && _selection$busPins !== void 0 && _selection$busPins.i2c),
        tooltip: message('sarduBoard.i2cScan.tooltip', 'Scans the configured I2C bus (0x08–0x77), without sending data. Offline requires serial initialization. Live writes the report to Output. Does not switch multiplexer channels.', 'Tooltip for the I2C scanner')
      }, {
        opcode: 'configureLiveRadio',
        text: message('sarduBoard.configureLiveRadio', 'configure Live [FIELD] [VALUE]'),
        tooltip: message('sarduBoard.configureLiveRadio.tooltip', 'Saves the radio setting on the board. Changes apply when the radio is next started.'),
        blockType: BlockType.COMMAND,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime' || (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'esp32visioncar' || !(0,_sardu_block_runtime_transport__WEBPACK_IMPORTED_MODULE_15__.supportsNativeRobotBluetooth)(selection) && !Object.prototype.hasOwnProperty.call((_open_modules_firmware_live_radio_profiles_cjs__WEBPACK_IMPORTED_MODULE_14___default().wifiOnlyBoards), selection === null || selection === void 0 ? void 0 : selection.boardId),
        arguments: {
          FIELD: {
            type: ArgumentType.STRING,
            menu: 'LIVE_RADIO_FIELD',
            defaultValue: (0,_sardu_block_runtime_transport__WEBPACK_IMPORTED_MODULE_15__.supportsNativeRobotBluetooth)(selection) ? 'BluetoothName' : 'WifiName'
          },
          VALUE: {
            type: ArgumentType.STRING,
            defaultValue: boardName
          }
        }
      }, {
        opcode: 'boardInfo',
        text: message('sarduBoard.boardInfo', _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__.BOARD_INFO_MESSAGES['sarduBoard.boardInfo'][0]),
        tooltip: message('sarduBoard.boardInfo.tooltip', _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__.BOARD_INFO_MESSAGES['sarduBoard.boardInfo.tooltip'][0]),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: (selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime',
        arguments: {
          FIELD: {
            type: ArgumentType.STRING,
            menu: 'BOARD_INFO',
            defaultValue: 'flashBytes'
          }
        }
      }, {
        opcode: 'millis',
        text: message('sarduBoard.millis', 'millis', 'Elapsed milliseconds reporter'),
        tooltip: message('sarduBoard.millis.tooltip', 'Milliseconds elapsed since the board started.', 'Tooltip for elapsed milliseconds reporter'),
        blockType: BlockType.REPORTER,
        disableMonitor: true
      }, {
        opcode: 'micros',
        text: message('sarduBoard.micros', 'micros', 'Elapsed microseconds reporter'),
        tooltip: message('sarduBoard.micros.tooltip', 'Microseconds elapsed since the board started.', 'Tooltip for elapsed microseconds reporter'),
        blockType: BlockType.REPORTER,
        disableMonitor: true
      }, {
        opcode: 'periodic',
        text: message('sarduBoard.periodic', 'every [INTERVAL] [UNIT]'),
        tooltip: message('sarduBoard.periodic.tooltip', 'Place inside forever. After each positive interval, runs the blocks inside once. ' + 'Otherwise continues immediately. Each copy has its own timer; ' + 'the interval accepts numeric ovals.'),
        blockType: BlockType.CONDITIONAL,
        branchCount: 1,
        arguments: {
          INTERVAL: {
            type: ArgumentType.NUMBER,
            defaultValue: 500
          },
          UNIT: {
            type: ArgumentType.STRING,
            menu: 'TIME_UNIT',
            defaultValue: 'ms'
          }
        }
      }].map(block => selection ? block : _objectSpread(_objectSpread({}, block), {}, {
        hideFromPalette: true
      })).sort((left, right) => Number(matrixOpcodes.has(left.opcode)) - Number(matrixOpcodes.has(right.opcode))),
      customFieldTypes: {
        microbitMelody: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockAudio: 'melody'
          }
        },
        microbitSound: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockAudio: 'sound'
          }
        },
        matrix12x8: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockMatrix: {
              columns: 12,
              rows: 8
            }
          }
        },
        multiline: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduMultiline: true
          }
        }
      },
      menus: _objectSpread(_objectSpread(_objectSpread({}, microbitInfo.menus), cameraInfo.menus), {}, {
        TIME_UNIT: {
          acceptReporters: false,
          items: [{
            text: message('sarduBoard.timeUnit.milliseconds', 'milliseconds'),
            value: 'ms'
          }, {
            text: message('sarduBoard.timeUnit.microseconds', 'microseconds'),
            value: 'us'
          }]
        },
        DEVICE_NAME_MODE: {
          acceptReporters: false,
          items: [{
            text: message('sarduBoard.renameBoard.session', 'Session'),
            value: 'session'
          }, {
            text: message('sarduBoard.renameBoard.board', 'Permanent'),
            value: 'board'
          }]
        },
        LIVE_RADIO_FIELD: {
          acceptReporters: false,
          items: [['BluetoothName', 'bluetoothName', 'Bluetooth name'], ['WifiName', 'wifiName', 'Wi-Fi name'], ['WifiIP', 'wifiIP', 'Wi-Fi IP address'], ['WifiPort', 'wifiPort', 'Wi-Fi port']].filter(_ref => {
            let [value] = _ref;
            return value !== 'BluetoothName' || (0,_sardu_block_runtime_transport__WEBPACK_IMPORTED_MODULE_15__.supportsNativeRobotBluetooth)(selection);
          }).map(_ref2 => {
            let [value, key, label] = _ref2;
            return {
              text: message('sarduBoard.liveRadio.' + key, label),
              value
            };
          })
        },
        BOARD_INFO: {
          acceptReporters: false,
          items: _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__.BOARD_INFO_FIELDS.map(_ref3 => {
            let [value, en] = _ref3;
            return {
              text: message('sarduBoard.boardInfo.' + value, en),
              value
            };
          })
        },
        ANALOG_PIN: {
          acceptReporters: false,
          items: analogInputPins
        },
        DIGITAL_PIN: {
          acceptReporters: false,
          items: digitalOutputPins
        },
        DIGITAL_LEVEL: {
          acceptReporters: false,
          items: ['HIGH', 'LOW']
        },
        BUILTIN_LED_STATE: {
          acceptReporters: false,
          items: [{
            text: message('sarduBoard.builtinLed.on', 'on', 'Built-in LED on state'),
            value: 'HIGH'
          }, {
            text: message('sarduBoard.builtinLed.off', 'off', 'Built-in LED off state'),
            value: 'LOW'
          }]
        },
        PIN_MODE: {
          acceptReporters: false,
          items: [{
            text: message('sarduBoard.pinMode.input', 'Input', 'Pin input mode'),
            value: 'INPUT'
          }, {
            text: message('sarduBoard.pinMode.output', 'Output', 'Pin output mode'),
            value: 'OUTPUT'
          }, {
            text: message('sarduBoard.pinMode.pullup', 'Input with pull-up', 'Pin input mode with pull-up'),
            value: 'INPUT_PULLUP'
          }]
        },
        BUILTIN_RGB_COLOR: (0,_sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_6__.rgbColorMenu)(formatMessage),
        INTERRUPT_MODE: {
          acceptReporters: false,
          items: [{
            value: 'RISING',
            text: message('sarduBoard.interruptMode.rising', 'RISING', 'Interrupt triggered on a transition from low to high.')
          }, {
            value: 'FALLING',
            text: message('sarduBoard.interruptMode.falling', 'FALLING', 'Interrupt triggered on a transition from high to low.')
          }, {
            value: 'CHANGE',
            text: message('sarduBoard.interruptMode.change', 'CHANGE', 'Interrupt triggered on any change of the pin logic level.')
          }, {
            value: 'LOW',
            text: message('sarduBoard.interruptMode.low', 'LOW', 'Interrupt triggered while the pin is at a low logic level.')
          }]
        },
        INTERRUPT_PIN: {
          acceptReporters: false,
          items: ['2', '3']
        },
        MATRIX_IMAGE: {
          acceptReporters: false,
          items: [{
            text: message('sarduBoard.matrixImage.arduinoLogo', 'Arduino logo', 'Arduino logo matrix image'),
            value: 'ARDUINO_LOGO'
          }, {
            text: message('sarduBoard.matrixImage.heart', 'Heart', 'Heart matrix image'),
            value: 'HEART'
          }, {
            text: message('sarduBoard.matrixImage.smile', 'Smile', 'Smile matrix image'),
            value: 'SMILE'
          }]
        },
        PWM_PIN: {
          acceptReporters: false,
          items: pwmPins
        },
        VARIABLE_TYPE: {
          acceptReporters: false,
          items: ['bool', 'byte', 'int', 'unsigned int', 'long', 'unsigned long', 'float', 'double', 'char', 'String']
        }
      })
    };
  }
  program() {
    return false;
  }
  setPinMode(args) {
    var _this$runtime4;
    if (((_this$runtime4 = this.runtime) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.sarduEdu) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.hardwareSelection) === null || _this$runtime4 === void 0 ? void 0 : _this$runtime4.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) {
      return Promise.reject(new Error('SARDU-Block live transport is not connected in setPinMode'));
    }
    return transport.setPinMode(String(args.PIN), String(args.MODE));
  }
  _builtinLedPin() {
    var _this$runtime5;
    return _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_2__.BUILTIN_LED_PINS[(_this$runtime5 = this.runtime) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.sarduEdu) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.hardwareSelection) === null || _this$runtime5 === void 0 ? void 0 : _this$runtime5.boardId];
  }
  setBuiltinLed(args) {
    var _this$runtime6;
    if (((_this$runtime6 = this.runtime) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.sarduEdu) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.hardwareSelection) === null || _this$runtime6 === void 0 ? void 0 : _this$runtime6.mode) !== 'realtime') return;
    const pin = this._builtinLedPin();
    const transport = this.runtime.sarduEduLiveTransport;
    if (!pin || !['HIGH', 'LOW'].includes(String(args.STATE))) {
      return Promise.reject(new Error('SARDU-Block built-in LED is unavailable or its state is invalid'));
    }
    if (!(transport !== null && transport !== void 0 && transport.connected)) {
      return Promise.reject(new Error('SARDU-Block Live transport is not connected in setBuiltinLed'));
    }
    return transport.writeBuiltinLed(pin, String(args.STATE));
  }
  setBuiltinLedBrightness(args) {
    return (0,_sardu_block_led_pwm__WEBPACK_IMPORTED_MODULE_3__.runLedBrightness)(this.runtime, this._builtinLedPin(), args.BRIGHTNESS, this.formatMessage);
  }
  builtinRgbValue(args) {
    return String(args.RGB);
  }
  setBuiltinRgbLed(args) {
    var _this$runtime7;
    const selection = (_this$runtime7 = this.runtime) === null || _this$runtime7 === void 0 || (_this$runtime7 = _this$runtime7.sarduEdu) === null || _this$runtime7 === void 0 ? void 0 : _this$runtime7.hardwareSelection;
    if ((selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    const channels = (0,_sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_6__.parseNeoPixelRgb)(args.COLOR);
    if (selection.boardId !== _open_modules_firmware_nano_esp32_rgb_json__WEBPACK_IMPORTED_MODULE_7__.boardId || selection.robotId || !channels || !(transport !== null && transport !== void 0 && transport.connected) || !transport.writeBuiltinRgbLed) {
      return Promise.reject(new Error('Invalid RGB value or Nano ESP32 RGB LED unavailable'));
    }
    return transport.writeBuiltinRgbLed(channels);
  }
  setDigitalPin(args) {
    var _this$runtime8;
    if (((_this$runtime8 = this.runtime) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.sarduEdu) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.hardwareSelection) === null || _this$runtime8 === void 0 ? void 0 : _this$runtime8.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) {
      return Promise.reject(new Error('SARDU-Block live transport is not connected in setDigitalPin'));
    }
    return transport.writeDigital(String(args.PIN), String(args.LEVEL));
  }
  waitMilliseconds(args) {
    var _this$runtime9;
    if (((_this$runtime9 = this.runtime) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.sarduEdu) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.hardwareSelection) === null || _this$runtime9 === void 0 ? void 0 : _this$runtime9.mode) !== 'realtime') return;
    const milliseconds = Math.max(0, Number(args.MILLIS));
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }
  readAnalogPin(args) {
    var _this$runtime10;
    if (((_this$runtime10 = this.runtime) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.sarduEdu) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.hardwareSelection) === null || _this$runtime10 === void 0 ? void 0 : _this$runtime10.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block Live transport is not connected in readAnalogPin'));
    const pin = String(args.PIN);
    const leonardoAlias = /^A([0-9]+)$/.exec(pin);
    const livePin = this.runtime.sarduEdu.hardwareSelection.boardId === 'arduino-leonardo' && leonardoAlias ? String(18 + Number(leonardoAlias[1])) : pin;
    return transport.readAnalog(livePin);
  }
  readDigitalPin(args) {
    var _this$runtime11;
    if (((_this$runtime11 = this.runtime) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.sarduEdu) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.hardwareSelection) === null || _this$runtime11 === void 0 ? void 0 : _this$runtime11.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block Live transport is not connected in readDigitalPin'));
    return transport.readDigital(String(args.PIN));
  }
  setPwmPin(args) {
    var _this$runtime12;
    if (((_this$runtime12 = this.runtime) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.sarduEdu) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.hardwareSelection) === null || _this$runtime12 === void 0 ? void 0 : _this$runtime12.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block Live transport is not connected in setPwmPin'));
    return transport.writePwm(String(args.PIN), this.runtime.sarduEdu.hardwareSelection.backendId === 'sardu-block-microbit' ? Math.max(0, Math.min(255, Number(args.VALUE))) * 100 / 255 : Number(args.VALUE));
  }
  _matrixTransport() {
    var _this$runtime13, _selection$firmataExc;
    const selection = (_this$runtime13 = this.runtime) === null || _this$runtime13 === void 0 || (_this$runtime13 = _this$runtime13.sarduEdu) === null || _this$runtime13 === void 0 ? void 0 : _this$runtime13.hardwareSelection;
    if ((selection === null || selection === void 0 ? void 0 : selection.mode) !== 'realtime') return null;
    const transport = this.runtime.sarduEduLiveTransport;
    if (selection.boardId !== 'arduino-uno-r4-wifi' || !(transport !== null && transport !== void 0 && transport.connected) || (_selection$firmataExc = selection.firmataExcludedComponents) !== null && _selection$firmataExc !== void 0 && _selection$firmataExc.includes('internalMatrix')) {
      throw new Error('SARDU-Block Live LED matrix is unavailable');
    }
    return transport;
  }
  showMatrixFrame(args) {
    var _this = this;
    return _asyncToGenerator(function* () {
      var _this$_matrixTranspor;
      yield (_this$_matrixTranspor = _this._matrixTransport()) === null || _this$_matrixTranspor === void 0 ? void 0 : _this$_matrixTranspor.writeInternalMatrixFrame(String(args.FRAME));
    })();
  }
  showMatrixFrameFor(args) {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      const transport = _this2._matrixTransport();
      if (!transport) return;
      const epoch = transport.epoch;
      yield transport.writeInternalMatrixFrame(String(args.FRAME));
      if (transport.connected && transport.epoch === epoch) yield transport.pause(Math.max(0, Number(args.DURATION) || 0));
    })();
  }
  showMatrixPreset(args) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      var _this3$_matrixTranspo;
      yield (_this3$_matrixTranspo = _this3._matrixTransport()) === null || _this3$_matrixTranspo === void 0 ? void 0 : _this3$_matrixTranspo.writeInternalMatrixFrame(_sardu_block_matrix12x8_presets_json__WEBPACK_IMPORTED_MODULE_16__[args.IMAGE]);
    })();
  }
  scrollMatrixText(args) {
    var _this4 = this;
    return _asyncToGenerator(function* () {
      var _this4$_matrixTranspo;
      yield (_this4$_matrixTranspo = _this4._matrixTransport()) === null || _this4$_matrixTranspo === void 0 ? void 0 : _this4$_matrixTranspo.graphics.scrollInternalMatrix(args.TEXT, args.SPEED);
    })();
  }
  clearMatrix() {
    var _this5 = this;
    return _asyncToGenerator(function* () {
      var _this5$_matrixTranspo;
      yield (_this5$_matrixTranspo = _this5._matrixTransport()) === null || _this5$_matrixTranspo === void 0 ? void 0 : _this5$_matrixTranspo.writeInternalMatrixFrame('0'.repeat(96));
    })();
  }
  interrupt() {
    return false;
  }
  shortComment() {}
  longComment() {}
  clearArduinoVariables() {
    this.arduinoVariables.clear();
  }
  declareArduinoVariable(args) {
    var _this$runtime$sarduEd;
    const name = normalizeArduinoVariableName(args.NAME);
    this.arduinoVariables.set(name, {
      type: args.TYPE,
      value: convertArduinoValue(args.VALUE, args.TYPE, (_this$runtime$sarduEd = this.runtime.sarduEdu) === null || _this$runtime$sarduEd === void 0 || (_this$runtime$sarduEd = _this$runtime$sarduEd.hardwareSelection) === null || _this$runtime$sarduEd === void 0 ? void 0 : _this$runtime$sarduEd.boardId)
    });
  }
  setArduinoVariable(args) {
    var _this$runtime$sarduEd2;
    const name = normalizeArduinoVariableName(args.NAME);
    const variable = this.arduinoVariables.get(name);
    if (!variable) throw new Error("Arduino variable ".concat(name, " has not been created"));
    variable.value = convertArduinoValue(args.VALUE, variable.type, (_this$runtime$sarduEd2 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd2 === void 0 || (_this$runtime$sarduEd2 = _this$runtime$sarduEd2.hardwareSelection) === null || _this$runtime$sarduEd2 === void 0 ? void 0 : _this$runtime$sarduEd2.boardId);
  }
  arduinoVariable(args) {
    const name = normalizeArduinoVariableName(args.NAME);
    const variable = this.arduinoVariables.get(name);
    if (!variable) throw new Error("Arduino variable ".concat(name, " has not been created"));
    return variable.value;
  }
  convertValue(args) {
    var _this$runtime$sarduEd3;
    return convertArduinoValue(args.VALUE, args.TYPE, (_this$runtime$sarduEd3 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd3 === void 0 || (_this$runtime$sarduEd3 = _this$runtime$sarduEd3.hardwareSelection) === null || _this$runtime$sarduEd3 === void 0 ? void 0 : _this$runtime$sarduEd3.boardId, args.FROM);
  }
  customCode() {}
  serialBegin(args) {
    var _this$runtime14, _this$runtime$sarduEd4;
    if (((_this$runtime14 = this.runtime) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.sarduEdu) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.hardwareSelection) === null || _this$runtime14 === void 0 ? void 0 : _this$runtime14.mode) !== 'realtime') return;
    if (Number(args.BAUD) !== 115200) {
      return Promise.reject(new Error('SARDU-Block Live uses a fixed serial speed of 115200 baud'));
    }
    if (!((_this$runtime$sarduEd4 = this.runtime.sarduEduLiveTransport) !== null && _this$runtime$sarduEd4 !== void 0 && _this$runtime$sarduEd4.connected)) {
      return Promise.reject(new Error('SARDU-Block live transport is not connected for serial initialization'));
    }
    return Promise.resolve();
  }
  _serialOutput(args, newline) {
    var _this$runtime15;
    if (((_this$runtime15 = this.runtime) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.sarduEdu) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.hardwareSelection) === null || _this$runtime15 === void 0 ? void 0 : _this$runtime15.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected for serial output'));
    return transport.runSerialOutput(String(args.VALUE), newline).then(value => {
      this.runtime.emit('SARDU_SERIAL_OUTPUT', value);
    });
  }
  serialPrint(args) {
    return this._serialOutput(args, false);
  }
  serialPrintln(args) {
    return this._serialOutput(args, true);
  }
  i2cScan() {
    var _this6 = this;
    return _asyncToGenerator(function* () {
      var _this6$runtime, _this6$runtime$sarduB;
      if (((_this6$runtime = _this6.runtime) === null || _this6$runtime === void 0 || (_this6$runtime = _this6$runtime.sarduEdu) === null || _this6$runtime === void 0 || (_this6$runtime = _this6$runtime.hardwareSelection) === null || _this6$runtime === void 0 ? void 0 : _this6$runtime.mode) !== 'realtime') return;
      const transport = _this6.runtime.sarduEduLiveTransport;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDU-Block live transport is not connected for I2C scan');
      const addresses = yield transport.scanI2c();
      const report = ['I2C scan', ...addresses.map(address => "I2C 0x".concat(address.toString(16).padStart(2, '0').toUpperCase())), "I2C scan: ".concat(addresses.length)].join('\n');
      const output = yield transport.runSerialOutput(report, true);
      _this6.runtime.emit('SARDU_SERIAL_OUTPUT', output, {
        diagnostic: true,
        familyId: (_this6$runtime$sarduB = _this6.runtime.sarduBlock) === null || _this6$runtime$sarduB === void 0 ? void 0 : _this6$runtime$sarduB.activeFamilyId
      });
    })();
  }
  configureLiveRadio(args) {
    var _this$runtime16;
    if (((_this$runtime16 = this.runtime) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.sarduEdu) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.hardwareSelection) === null || _this$runtime16 === void 0 ? void 0 : _this$runtime16.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDU-Block Live transport is not connected in configureLiveRadio');
    return transport.configureLiveRadio(String(args.FIELD), String(args.VALUE));
  }
  robotId() {
    return this.runtime.sarduBlock.activeFamilyId;
  }
  renameBoard(args) {
    var _this$runtime17;
    if (((_this$runtime17 = this.runtime) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.sarduEdu) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.hardwareSelection) === null || _this$runtime17 === void 0 ? void 0 : _this$runtime17.mode) !== 'realtime') return;
    return (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_5__.renameLiveDevice)(this.runtime, args.NAME, args.MODE);
  }
  robotName() {
    var _this$runtime$sarduBl4;
    const assignedName = (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_5__.assignedLiveDeviceName)(this.runtime);
    if (assignedName) return assignedName;
    const project = this.runtime.sarduBlock;
    const family = project === null || project === void 0 ? void 0 : project.families.find(item => item.id === project.activeFamilyId);
    return family ? (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_5__.familyDeviceDisplayName)(family, (_this$runtime$sarduBl4 = this.runtime.sarduBlockFamilies) === null || _this$runtime$sarduBl4 === void 0 ? void 0 : _this$runtime$sarduBl4.session(family.id)) : '';
  }
  boardName() {
    return this.robotName();
  }
  aioName() {
    return this.robotName();
  }
  boardInfo(args) {
    var _this7 = this;
    return _asyncToGenerator(function* () {
      var _this7$runtime, _this7$runtime$sarduB, _this7$runtime$sarduE;
      const transport = _this7.runtime.sarduEduLiveTransport;
      const unavailable = () => _this7.formatMessage({
        id: 'sarduBoard.boardInfo.unavailable',
        default: 'not available'
      });
      if (((_this7$runtime = _this7.runtime) === null || _this7$runtime === void 0 || (_this7$runtime = _this7$runtime.sarduEdu) === null || _this7$runtime === void 0 || (_this7$runtime = _this7$runtime.hardwareSelection) === null || _this7$runtime === void 0 ? void 0 : _this7$runtime.mode) !== 'realtime') return unavailable();
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDU-Block live transport is not connected in boardInfo');
      if (!transport.readBoardInfo && !transport.readHardwareInfo) return unavailable();
      if (!_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__.BOARD_INFO_FIELDS.some(_ref4 => {
        let [field] = _ref4;
        return field === args.FIELD;
      })) throw new Error('Invalid board information field');
      const service = _this7.runtime.sarduBlockHardwareInformation;
      const familyId = ((_this7$runtime$sarduB = _this7.runtime.sarduBlock) === null || _this7$runtime$sarduB === void 0 ? void 0 : _this7$runtime$sarduB.activeFamilyId) || ((_this7$runtime$sarduE = _this7.runtime.sarduEdu) === null || _this7$runtime$sarduE === void 0 ? void 0 : _this7$runtime$sarduE.activeFamilyId);
      const report = service && familyId ? yield service.load(familyId) : yield (0,_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_13__.readHardwareInformation)(transport);
      const info = report ? _objectSpread(_objectSpread({}, report.values), {}, {
        firmwareVersion: transport.firmwareVersion,
        modules: transport.modules
      }) : null;
      if (!info) return unavailable();
      if (args.FIELD === 'all') return JSON.stringify(info);
      const value = info[args.FIELD];
      return value !== null && typeof value === 'object' ? JSON.stringify(value) : value !== null && value !== void 0 ? value : unavailable();
    })();
  }
  getIoRTDataReader(block, symbol) {
    let {
      vm
    } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    if (!block.opcode.startsWith('sarduBoard_microbit')) return null;
    return (0,_sardu_block_iort_microbit_data__WEBPACK_IMPORTED_MODULE_9__.createMicrobitIoRTReader)(vm, block, symbol);
  }
  getIoRTAction(action) {
    return (0,_sardu_block_iort_microbit_actuators__WEBPACK_IMPORTED_MODULE_10__.compileIoRTMicrobitAction)(action);
  }
  cancelPendingOperations() {
    this.periodicTimers.reset();
  }
  periodic(args, util) {
    var _this$runtime18;
    if (((_this$runtime18 = this.runtime) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.sarduEdu) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.hardwareSelection) === null || _this$runtime18 === void 0 ? void 0 : _this$runtime18.mode) !== 'realtime') return;
    const unit = String(args.UNIT);
    if (!['ms', 'us'].includes(unit)) return;
    const timers = this.periodicTimers;
    let clock = util.stackFrame.sarduBlockPeriodicClock;
    if (!clock || clock.unit !== unit) {
      clock = {
        pending: true,
        generation: timers.generation,
        unit
      };
      util.stackFrame.sarduBlockPeriodicClock = clock;
      // BlockUtility is shared by the VM. Never use it in the asynchronous callback.
      Promise.resolve().then(() => unit === 'ms' ? this.millis() : this.micros()).then(now => {
        clock.now = now;
        clock.pending = false;
      }, error => {
        clock.error = error;
        clock.pending = false;
      });
      util.yield();
      return;
    }
    if (clock.pending) {
      util.yield();
      return;
    }
    if (clock.generation !== timers.generation) return;
    if (clock.error) throw clock.error;
    const block = util.target.blocks.getBlock(util.thread.peekStack());
    if (block && timers.due(block, clock.now, args.INTERVAL, unit)) util.startBranch(1, false);
  }
  millis() {
    var _this$runtime19;
    if (((_this$runtime19 = this.runtime) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.sarduEdu) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.hardwareSelection) === null || _this$runtime19 === void 0 ? void 0 : _this$runtime19.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in millis'));
    return transport.readMillis();
  }
  micros() {
    var _this$runtime20;
    if (((_this$runtime20 = this.runtime) === null || _this$runtime20 === void 0 || (_this$runtime20 = _this$runtime20.sarduEdu) === null || _this$runtime20 === void 0 || (_this$runtime20 = _this$runtime20.hardwareSelection) === null || _this$runtime20 === void 0 ? void 0 : _this$runtime20.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in micros'));
    return transport.readMicros();
  }
}
Scratch3SarduBoard.prototype.microbitStart = () => false;
Scratch3SarduBoard.prototype.microbitDashboard = /*#__PURE__*/_asyncToGenerator(function* () {
  yield this.runtime.sarduBlockMicrobitDashboard.capture(this.runtime.sarduBlock.activeFamilyId, this.runtime);
});
for (const [name, shape] of _sardu_block_microbit_offline__WEBPACK_IMPORTED_MODULE_8__.MICROBIT_BLOCKS) {
  Scratch3SarduBoard.prototype['microbit' + name] = function (args, util) {
    var _this$runtime$sarduBl5;
    if (((_this$runtime$sarduBl5 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl5 === void 0 || (_this$runtime$sarduBl5 = _this$runtime$sarduBl5.hardwareSelection) === null || _this$runtime$sarduBl5 === void 0 ? void 0 : _this$runtime$sarduBl5.mode) === 'realtime') {
      const transport = this.runtime.sarduBlockLiveTransport;
      if (!(transport !== null && transport !== void 0 && transport.connected) || !transport.executeMicrobit) {
        if (shape === 'event') return false;
        throw new Error('SARDUBLOCK_MICROBIT_USB_UNSUPPORTED');
      }
      return transport.executeMicrobit(name, args, util);
    }
    return shape === 'event' || shape === 'Boolean' ? false : shape === 'reporter' ? 0 : undefined;
  };
}
Object.assign(Scratch3SarduBoard.prototype, _sardu_block_camera_blocks__WEBPACK_IMPORTED_MODULE_0__.cameraBlockMethods);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduBoard);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduBoard.4be1f60dd15d8afaccb9.js.map
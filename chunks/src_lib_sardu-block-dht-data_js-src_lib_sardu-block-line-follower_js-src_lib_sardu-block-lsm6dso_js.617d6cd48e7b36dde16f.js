"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["src_lib_sardu-block-dht-data_js-src_lib_sardu-block-line-follower_js-src_lib_sardu-block-lsm6dso_js"],{

/***/ "./src/lib/sardu-block-dht-data.js":
/*!*****************************************!*\
  !*** ./src/lib/sardu-block-dht-data.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DHT_CONFIGURE: () => (/* binding */ DHT_CONFIGURE),
/* harmony export */   DHT_READ_HUMIDITY: () => (/* binding */ DHT_READ_HUMIDITY),
/* harmony export */   DHT_READ_TEMPERATURE: () => (/* binding */ DHT_READ_TEMPERATURE),
/* harmony export */   createDhtIoRTReader: () => (/* binding */ createDhtIoRTReader),
/* harmony export */   dhtStartupFields: () => (/* binding */ dhtStartupFields)
/* harmony export */ });
/* harmony import */ var _sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-component-startup */ "./src/lib/sardu-block-component-startup.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const DHT_CONFIGURE = 'sarduSensors_dhtConfigure';
const DHT_READ_TEMPERATURE = 'sarduSensors_dhtReadTemperature';
const DHT_READ_HUMIDITY = 'sarduSensors_dhtReadHumidity';
const dhtStartupFields = (targets, sensor, startupOpcode) => (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__.componentStartupFields)(targets, sensor, startupOpcode, DHT_CONFIGURE, {
  MODEL: ['DHT_MODEL', 'MODEL'],
  PIN: ['DIGITAL_PIN', 'PIN']
}, {
  missing: 'SARDUBLOCK_DHT_CONFIGURE_AT_STARTUP',
  invalid: 'SARDUBLOCK_DHT_INVALID_CONFIGURATION'
});
const createDhtIoRTReader = (_ref, symbol, resolvePin) => {
  let {
    model,
    pin,
    humidity
  } = _ref;
  if (model !== 'DHT11' && model !== 'DHT22') throw new Error('SARDUBLOCK_IORT_INVALID_DHT_MODEL');
  const modelNumber = model === 'DHT11' ? 11 : 22;
  const dataPin = resolvePin(pin, 'outputPins');
  return {
    valueType: 'number',
    cppType: 'int32_t',
    requiredModules: ['dht'],
    minimumIntervalMs: 2000,
    captureKey: "dht:".concat(modelNumber, ":").concat(dataPin),
    declaration: "SarduBlockDhtReader ".concat(symbol, "(").concat(modelNumber, ", ").concat(dataPin, ", ").concat(Boolean(humidity), ");"),
    request: (client, now) => "".concat(symbol, ".request(").concat(client, ", ").concat(now, ")"),
    accept: reply => "".concat(symbol, ".accept(").concat(reply, ")"),
    readValue: value => "".concat(symbol, ".readValue(").concat(value, ")"),
    invalidate: "".concat(symbol, ".invalidate();"),
    sourceFiles: protocol => [{
      name: 'SarduBlockDhtReader.h',
      source: "#pragma once\n#include <math.h>\n#include <string.h>\nclass SarduBlockDhtReader {\n  uint8_t model, pin;\n  bool humidity;\n  int32_t reading = 0;\n  bool valid = false;\npublic:\n  SarduBlockDhtReader(uint8_t sensorModel, uint8_t dataPin, bool readHumidity)\n    : model(sensorModel), pin(dataPin), humidity(readHumidity) {}\n  void invalidate() { valid = false; }\n  bool request(SarduBlockFirmataClient &client, uint32_t now) {\n    invalidate();\n    const uint8_t args[] = {model, pin};\n    return client.request(".concat(protocol.peripheral.operations.dht, ", args, sizeof(args), now);\n  }\n  bool accept(const SarduBlockFirmataClient::Reply &reply) {\n    invalidate();\n    if (reply.operation != ").concat(protocol.peripheral.operations.dht, " || reply.status || reply.length != 8) return false;\n    float value;\n    memcpy(&value, reply.data + (humidity ? sizeof(value) : 0), sizeof(value));\n    if (!isfinite(value) || (humidity ? (value < 0 || value > 100) : (value < -40 || value > 80))) return false;\n    reading = (int32_t)value; valid = true; return true;\n  }\n  bool readValue(int32_t &value) const {\n    if (!valid) return false;\n    value = reading; return true;\n  }\n};\n")
    }]
  };
};

/***/ }),

/***/ "./src/lib/sardu-block-line-follower.js":
/*!**********************************************!*\
  !*** ./src/lib/sardu-block-line-follower.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   lineFollowerBlocks: () => (/* binding */ lineFollowerBlocks),
/* harmony export */   lineFollowerPin: () => (/* binding */ lineFollowerPin)
/* harmony export */ });
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const lineFollowerBlocks = (selection, formatMessage) => {
  var _selection$componentI, _selection$analogInpu, _selection$analogInpu2;
  return [{
    opcode: 'lineFollowerRead',
    blockType: 'reporter',
    disableMonitor: true,
    hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI = selection.componentIds) !== null && _selection$componentI !== void 0 && _selection$componentI.includes('qre1113gr-dual')),
    text: formatMessage({
      id: 'sarduSensors.lineFollowerRead',
      default: 'line sensor [SIDE] left pin [LEFT_PIN] right pin [RIGHT_PIN]',
      description: 'Read one side of an analog dual reflectance sensor'
    }),
    tooltip: formatMessage({
      id: 'sarduSensors.lineFollowerRead.tooltip',
      default: 'Reads analog reflectance from 0 to 1023. Choose the two signal pins and compare readings on light and dark surfaces.',
      description: 'Dual analog line follower tooltip'
    }),
    arguments: {
      SIDE: {
        type: 'string',
        menu: 'LINE_SIDE',
        defaultValue: 'left'
      },
      LEFT_PIN: {
        type: 'string',
        menu: 'ANALOG_PIN',
        defaultValue: (selection === null || selection === void 0 || (_selection$analogInpu = selection.analogInputPins) === null || _selection$analogInpu === void 0 ? void 0 : _selection$analogInpu[0]) || 'A0'
      },
      RIGHT_PIN: {
        type: 'string',
        menu: 'ANALOG_PIN',
        defaultValue: (selection === null || selection === void 0 || (_selection$analogInpu2 = selection.analogInputPins) === null || _selection$analogInpu2 === void 0 ? void 0 : _selection$analogInpu2[1]) || 'A1'
      }
    }
  }];
};
const lineFollowerPin = args => {
  if (!['left', 'right'].includes(args.SIDE) || String(args.LEFT_PIN) === String(args.RIGHT_PIN) || [args.LEFT_PIN, args.RIGHT_PIN].some(pin => !/^(?:A\d+|\d+)$/.test(String(pin)))) {
    throw new Error('SARDUBLOCK_LINE_FOLLOWER_INVALID_CONFIGURATION');
  }
  return String(args.SIDE === 'left' ? args.LEFT_PIN : args.RIGHT_PIN);
};

/***/ }),

/***/ "./src/lib/sardu-block-lsm6dso.js":
/*!****************************************!*\
  !*** ./src/lib/sardu-block-lsm6dso.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   lsm6dsoAddress: () => (/* binding */ lsm6dsoAddress),
/* harmony export */   lsm6dsoAxis: () => (/* binding */ lsm6dsoAxis),
/* harmony export */   lsm6dsoBlocks: () => (/* binding */ lsm6dsoBlocks)
/* harmony export */ });
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const lsm6dsoAddress = value => {
  const address = Number(value);
  if (![0x6A, 0x6B].includes(address)) throw new Error('SARDUBLOCK_LSM6DSO_INVALID_ADDRESS');
  return address;
};
const lsm6dsoAxis = value => {
  const axis = Number(value);
  if (!Number.isInteger(axis) || axis < 0 || axis > 2) throw new Error('SARDUBLOCK_LSM6DSO_INVALID_AXIS');
  return axis;
};
const lsm6dsoBlocks = (selection, formatMessage) => [['lsm6dsoAcceleration', 'LSM6DSO [ADDRESS] acceleration [AXIS] (g)', 'Reads acceleration on the selected axis in units of Earth gravity. Uses the board hardware I2C bus.'], ['lsm6dsoGyroscope', 'LSM6DSO [ADDRESS] angular speed [AXIS] (°/s)', 'Reads angular speed on the selected axis in degrees per second. Uses the board hardware I2C bus.']].map(_ref => {
  var _selection$componentI;
  let [opcode, text, tooltip] = _ref;
  return {
    opcode,
    blockType: 'reporter',
    disableMonitor: true,
    hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI = selection.componentIds) !== null && _selection$componentI !== void 0 && _selection$componentI.includes('lsm6dso')),
    text: formatMessage({
      id: "sarduSensors.".concat(opcode),
      default: text
    }),
    tooltip: formatMessage({
      id: "sarduSensors.".concat(opcode, ".tooltip"),
      default: tooltip
    }),
    arguments: {
      ADDRESS: {
        type: 'string',
        menu: 'LSM6DSO_ADDRESS',
        defaultValue: '0x6B'
      },
      AXIS: {
        type: 'string',
        menu: 'LSM6DSO_AXIS',
        defaultValue: '0'
      }
    }
  };
});

/***/ })

}]);
//# sourceMappingURL=src_lib_sardu-block-dht-data_js-src_lib_sardu-block-line-follower_js-src_lib_sardu-block-lsm6dso_js.617d6cd48e7b36dde16f.js.map
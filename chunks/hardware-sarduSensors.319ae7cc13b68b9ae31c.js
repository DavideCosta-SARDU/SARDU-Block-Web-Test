"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduSensors"],{

/***/ "./src/lib/sardu-block-sensors-extension.js":
/*!**************************************************!*\
  !*** ./src/lib/sardu-block-sensors-extension.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-kit-peripherals */ "./src/lib/sardu-block-kit-peripherals.js");
/* harmony import */ var _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-component-defaults */ "./src/lib/sardu-block-component-defaults.js");
/* harmony import */ var _sardu_block_line_follower__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-line-follower */ "./src/lib/sardu-block-line-follower.js");
/* harmony import */ var _sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sardu-block-basic-peripherals */ "./src/lib/sardu-block-basic-peripherals.js");
/* harmony import */ var _sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./sardu-block-environment */ "./src/lib/sardu-block-environment.js");
/* harmony import */ var _sardu_block_lsm6dso__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./sardu-block-lsm6dso */ "./src/lib/sardu-block-lsm6dso.js");
/* harmony import */ var _sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./sardu-block-ultrasonic-data */ "./src/lib/sardu-block-ultrasonic-data.js");
/* harmony import */ var _sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sardu-block-dht-data */ "./src/lib/sardu-block-dht-data.js");
/* harmony import */ var _sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sardu-block-firmata-profile */ "./src/lib/sardu-block-firmata-profile.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
  BOOLEAN: 'Boolean'
};
class Scratch3SarduSensors {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
    this.rfidConfigurations = {
      PN532: null,
      RC522: null
    };
    (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.registerBasicStartupBlocks)(this, 'sarduSensors');
    for (const opcode of _sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.ENVIRONMENT_CONFIGURATIONS) {
      this[opcode.slice('sarduSensors_'.length)] = (args, util) => {
        var _this$runtime$sarduEd;
        if (((_this$runtime$sarduEd = this.runtime.sarduEdu) === null || _this$runtime$sarduEd === void 0 || (_this$runtime$sarduEd = _this$runtime$sarduEd.hardwareSelection) === null || _this$runtime$sarduEd === void 0 ? void 0 : _this$runtime$sarduEd.mode) !== 'realtime') return;
        const fields = this._environmentStartup(opcode, {}, util);
        (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentConfiguration)((0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentKind)(opcode), fields, this.runtime.sarduEdu.hardwareSelection.boardId);
      };
    }
    for (const [opcode, operation] of Object.entries(_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.ENVIRONMENT_OPERATIONS)) {
      this[opcode.slice('sarduSensors_'.length)] = (args, util) => {
        var _this$runtime$sarduEd2;
        if (((_this$runtime$sarduEd2 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd2 === void 0 || (_this$runtime$sarduEd2 = _this$runtime$sarduEd2.hardwareSelection) === null || _this$runtime$sarduEd2 === void 0 ? void 0 : _this$runtime$sarduEd2.mode) !== 'realtime') return 0;
        return this[operation](_objectSpread(_objectSpread({}, args), this._environmentStartup(opcode, args, util)));
      };
    }
  }
  getInfo() {
    var _this$runtime, _selection$digitalOut, _getBoard, _selection$componentI, _selection$componentI2, _selection$componentI3, _selection$componentI4, _selection$componentI5, _selection$componentI6, _selection$componentI7, _selection$componentI9, _selection$busPins, _selection$busPins2, _selection$componentI10, _selection$componentI11, _selection$componentI12, _selection$componentI13, _selection$componentI14, _selection$componentI15, _selection$componentI16, _selection$componentI17;
    const formatMessage = this.formatMessage;
    const selection = (_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 ? void 0 : _this$runtime.hardwareSelection;
    const microbit = ['microbit-more', 'sardu-block-microbit'].includes(selection === null || selection === void 0 ? void 0 : selection.backendId);
    const analogPins = (selection === null || selection === void 0 ? void 0 : selection.analogInputPins) || ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6'];
    const pins = selection !== null && selection !== void 0 && (_selection$digitalOut = selection.digitalOutputPins) !== null && _selection$digitalOut !== void 0 && _selection$digitalOut.length ? selection.digitalOutputPins : ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
    const touchPins = microbit ? pins : ((_getBoard = (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__.getBoard)(selection === null || selection === void 0 ? void 0 : selection.boardId, selection)) === null || _getBoard === void 0 ? void 0 : _getBoard.pins.filter(pin => pin.capabilities.includes('digital-input')).map(pin => pin.id)) || [];
    const touchDefault = microbit ? '1' : touchPins.includes('A0') ? 'A0' : touchPins[0];
    const dhtUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI = selection.componentIds) !== null && _selection$componentI !== void 0 && _selection$componentI.includes('dht11-dht22'));
    const dhtArguments = {
      MODEL: {
        type: ArgumentType.STRING,
        menu: 'DHT_MODEL',
        defaultValue: 'DHT11'
      },
      PIN: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: '2'
      }
    };
    const ultrasonicUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI2 = selection.componentIds) !== null && _selection$componentI2 !== void 0 && _selection$componentI2.includes('hc-sr04'));
    const ultrasonicPinArguments = {
      TRIGGER: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: microbit ? '1' : '7'
      },
      ECHO: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: microbit ? '2' : '8'
      }
    };
    const touchUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI3 = selection.componentIds) !== null && _selection$componentI3 !== void 0 && _selection$componentI3.includes('touch'));
    const buttonUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI4 = selection.componentIds) !== null && _selection$componentI4 !== void 0 && _selection$componentI4.includes('button'));
    const soundUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI5 = selection.componentIds) !== null && _selection$componentI5 !== void 0 && _selection$componentI5.includes('sound-sensor'));
    const lightUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI6 = selection.componentIds) !== null && _selection$componentI6 !== void 0 && _selection$componentI6.includes('photoresistor'));
    const laserUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI7 = selection.componentIds) !== null && _selection$componentI7 !== void 0 && _selection$componentI7.includes('vl53l0x'));
    const carrierAvailable = ['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
      var _selection$componentI8;
      return selection === null || selection === void 0 || (_selection$componentI8 = selection.componentIds) === null || _selection$componentI8 === void 0 ? void 0 : _selection$componentI8.includes(id);
    });
    const carrierRev2 = selection === null || selection === void 0 || (_selection$componentI9 = selection.componentIds) === null || _selection$componentI9 === void 0 ? void 0 : _selection$componentI9.includes('mkr-iot-carrier-rev2');
    const i2cPins = (selection === null || selection === void 0 || (_selection$busPins = selection.busPins) === null || _selection$busPins === void 0 ? void 0 : _selection$busPins.i2c) || {};
    const spiPins = (selection === null || selection === void 0 || (_selection$busPins2 = selection.busPins) === null || _selection$busPins2 === void 0 ? void 0 : _selection$busPins2.spi) || {};
    const basic = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.basicSensorInfo)(selection, formatMessage);
    const kit = (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_2__.kitPeripheralInfo)(selection, formatMessage, 'sarduSensors');
    const environment = (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentBlockInfo)(selection, formatMessage);
    const rfidArguments = {
      SDA: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: i2cPins.sda || pins[0]
      },
      SCL: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: i2cPins.scl || pins[1] || pins[0]
      },
      MOSI: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: spiPins.mosi || pins[0]
      },
      MISO: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: spiPins.miso || pins[1] || pins[0]
      },
      SCK: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: spiPins.sck || pins[2] || pins[0]
      },
      SS: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: spiPins.ss || pins[3] || pins[0]
      },
      IRQ: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: '2'
      },
      RESET: {
        type: ArgumentType.STRING,
        menu: 'DIGITAL_PIN',
        defaultValue: microbit ? '1' : '3'
      }
    };
    return {
      id: 'sarduSensors',
      name: formatMessage({
        id: 'sarduSensors.name',
        default: 'Sensors',
        description: 'SARDU-Block sensors block category'
      }),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.withBasicStartupBlocks)('sarduSensors', [...[['carrierTemperature', 'Carrier temperature (°C)'], ['carrierHumidity', 'Carrier humidity (%)'], ['carrierPressure', 'Carrier pressure (hPa)'], ['carrierAccelerationX', 'Carrier acceleration X (g)'], ['carrierAccelerationY', 'Carrier acceleration Y (g)'], ['carrierAccelerationZ', 'Carrier acceleration Z (g)'], ['carrierGyroscopeX', 'Carrier gyroscope X (°/s)'], ['carrierGyroscopeY', 'Carrier gyroscope Y (°/s)'], ['carrierGyroscopeZ', 'Carrier gyroscope Z (°/s)'], ['carrierColorRed', 'Carrier color red'], ['carrierColorGreen', 'Carrier color green'], ['carrierColorBlue', 'Carrier color blue'], ['carrierColorClear', 'Carrier ambient light'], ['carrierProximity', 'Carrier proximity'], ['carrierGesture', 'Carrier gesture (0 up, 1 down, 2 left, 3 right)']].map(_ref => {
        let [opcode, text] = _ref;
        return {
          opcode,
          text: formatMessage({
            id: "sarduSensors.".concat(opcode),
            default: text,
            description: "MKR IoT Carrier sensor ".concat(opcode)
          }),
          blockType: BlockType.REPORTER,
          disableMonitor: true,
          hideFromPalette: !carrierAvailable,
          tooltip: formatMessage({
            id: "sarduSensors.".concat(opcode, ".tooltip"),
            default: text,
            description: "MKR IoT Carrier sensor ".concat(opcode, " tooltip")
          })
        };
      }), {
        opcode: 'carrierColorAvailable',
        text: formatMessage({
          id: 'sarduSensors.carrierColorAvailable',
          default: 'Carrier color reading available?',
          description: 'Check APDS9960 color availability'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: !carrierAvailable,
        tooltip: formatMessage({
          id: 'sarduSensors.carrierColorAvailable.tooltip',
          default: 'Checks whether the APDS9960 has a color reading ready.',
          description: 'APDS9960 color availability tooltip'
        })
      }, {
        opcode: 'carrierProximityAvailable',
        text: formatMessage({
          id: 'sarduSensors.carrierProximityAvailable',
          default: 'Carrier proximity reading available?',
          description: 'Check APDS9960 proximity availability'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: !carrierAvailable,
        tooltip: formatMessage({
          id: 'sarduSensors.carrierProximityAvailable.tooltip',
          default: 'Checks whether the APDS9960 proximity reading is ready.',
          description: 'APDS9960 proximity availability tooltip'
        })
      }, {
        opcode: 'carrierGestureAvailable',
        text: formatMessage({
          id: 'sarduSensors.carrierGestureAvailable',
          default: 'Carrier gesture available?',
          description: 'Check APDS9960 gesture availability'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: !carrierAvailable,
        tooltip: formatMessage({
          id: 'sarduSensors.carrierGestureAvailable.tooltip',
          default: 'Checks whether the APDS9960 detected a gesture.',
          description: 'APDS9960 gesture availability tooltip'
        })
      }, {
        opcode: 'carrierTouchDown',
        text: formatMessage({
          id: 'sarduSensors.carrierTouchDown',
          default: 'Carrier touch pad [PAD] pressed?',
          description: 'Check a capacitive touch pad on the MKR IoT Carrier'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: !carrierAvailable,
        tooltip: formatMessage({
          id: 'sarduSensors.carrierTouchDown.tooltip',
          default: 'Checks whether the selected Carrier touch pad is pressed.',
          description: 'Tooltip for Carrier touch input'
        }),
        arguments: {
          PAD: {
            type: ArgumentType.NUMBER,
            menu: 'CARRIER_TOUCH_PAD',
            defaultValue: 0
          }
        }
      }, {
        opcode: 'carrierGasResistance',
        text: formatMessage({
          id: 'sarduSensors.carrierGasResistance',
          default: 'Carrier gas resistance (Ω)',
          description: 'Read gas resistance from MKR IoT Carrier Rev2'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: !carrierRev2,
        tooltip: formatMessage({
          id: 'sarduSensors.carrierGasResistance.tooltip',
          default: 'Reads the BME688 gas resistance. Available on Carrier Rev2.',
          description: 'Tooltip for Rev2 gas resistance'
        })
      }, ...[['carrierCO2', 'Carrier CO₂ equivalent (ppm)', 'readCO2'], ['carrierVOC', 'Carrier breath VOC equivalent (ppm)', 'readVOC'], ['carrierIAQ', 'Carrier IAQ'], ['carrierStaticIAQ', 'Carrier static IAQ'], ['carrierIAQAccuracy', 'Carrier IAQ accuracy']].map(_ref2 => {
        let [opcode, text] = _ref2;
        return {
          opcode,
          text: formatMessage({
            id: "sarduSensors.".concat(opcode),
            default: text,
            description: "MKR IoT Carrier Rev2 sensor ".concat(opcode)
          }),
          blockType: BlockType.REPORTER,
          disableMonitor: true,
          hideFromPalette: !carrierRev2,
          tooltip: formatMessage({
            id: "sarduSensors.".concat(opcode, ".tooltip"),
            default: "".concat(text, ". Available on Carrier Rev2."),
            description: "MKR IoT Carrier Rev2 sensor ".concat(opcode, " tooltip")
          })
        };
      }), {
        opcode: 'dhtTemperature',
        text: formatMessage({
          id: 'sarduSensors.dhtTemperature',
          default: '[MODEL] temperature on pin [PIN]',
          description: 'Read integer temperature from a DHT sensor'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.dhtTemperature.tooltip',
          default: 'Reads the DHT temperature as an integer.',
          description: 'Tooltip for DHT temperature reporter'
        }),
        arguments: dhtArguments
      }, {
        opcode: 'dhtHumidity',
        text: formatMessage({
          id: 'sarduSensors.dhtHumidity',
          default: '[MODEL] humidity on pin [PIN]',
          description: 'Read integer humidity from a DHT sensor'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.dhtHumidity.tooltip',
          default: 'Reads the DHT humidity as an integer.',
          description: 'Tooltip for DHT humidity reporter'
        }),
        arguments: dhtArguments
      }, {
        opcode: 'dhtConfigure',
        text: formatMessage({
          id: 'sarduSensors.dhtConfigure',
          default: 'configure [MODEL] on pin [PIN]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: dhtUnavailable,
        arguments: dhtArguments
      }, {
        opcode: 'dhtReadTemperature',
        text: formatMessage({
          id: 'sarduSensors.dhtReadTemperature',
          default: 'DHT temperature (°C)'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: dhtUnavailable
      }, {
        opcode: 'dhtReadHumidity',
        text: formatMessage({
          id: 'sarduSensors.dhtReadHumidity',
          default: 'DHT humidity (%)'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: dhtUnavailable
      }, {
        opcode: 'ultrasonicDistance',
        text: formatMessage({
          id: 'sarduSensors.ultrasonicDistance',
          default: 'HC-SR04 distance trigger [TRIGGER] echo [ECHO] in [UNIT]',
          description: 'Read distance from an HC-SR04 ultrasonic sensor'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.ultrasonicDistance.tooltip',
          default: 'Measures distance with an HC-SR04 in centimetres or inches.',
          description: 'Tooltip for HC-SR04 distance reporter'
        }),
        arguments: _objectSpread(_objectSpread({}, ultrasonicPinArguments), {}, {
          UNIT: {
            type: ArgumentType.STRING,
            menu: 'DISTANCE_UNIT',
            defaultValue: 'cm'
          }
        })
      }, {
        opcode: 'ultrasonicConfigure',
        text: formatMessage({
          id: 'sarduSensors.ultrasonicConfigure',
          default: 'configure HC-SR04 trigger [TRIGGER] echo [ECHO]',
          description: 'Set the HC-SR04 wiring in the board startup stack'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: ultrasonicUnavailable,
        arguments: ultrasonicPinArguments
      }, {
        opcode: 'ultrasonicReadDistance',
        text: formatMessage({
          id: 'sarduSensors.ultrasonicReadDistance',
          default: 'HC-SR04 distance in [UNIT]',
          description: 'Read an HC-SR04 configured at board startup'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: ultrasonicUnavailable,
        arguments: {
          UNIT: {
            type: ArgumentType.STRING,
            menu: 'DISTANCE_UNIT',
            defaultValue: 'cm'
          }
        }
      }, {
        opcode: 'laserConfigure',
        text: formatMessage({
          id: 'sarduSensors.laserConfigure',
          default: 'VL53L0X I2C [BUS] SDA [SDA] SCL [SCL]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: laserUnavailable || microbit,
        tooltip: formatMessage({
          id: 'sarduSensors.laserConfigure.tooltip',
          default: 'Selects the existing hardware I2C bus or an independent software bus on the selected pins. The motor and camera buses remain separate.'
        }),
        arguments: {
          BUS: {
            type: ArgumentType.STRING,
            menu: 'LASER_BUS',
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'esp32visioncar' ? 'SOFTWARE' : 'HARDWARE'
          },
          SDA: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'esp32visioncar' ? '14' : i2cPins.sda || pins[0]
          },
          SCL: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'esp32visioncar' ? '15' : i2cPins.scl || pins[1]
          }
        }
      }, {
        opcode: 'laserDistance',
        text: formatMessage({
          id: 'sarduSensors.laserDistance',
          default: 'VL53L0X distance in [UNIT]',
          description: 'VL53L0X distance reporter'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: laserUnavailable,
        tooltip: formatMessage({
          id: 'sarduSensors.laserDistance.tooltip',
          default: 'Reads the laser time-of-flight distance over I2C.',
          description: 'VL53L0X distance tooltip'
        }),
        arguments: {
          UNIT: {
            type: ArgumentType.STRING,
            menu: 'LASER_UNIT',
            defaultValue: 'mm'
          }
        }
      }, {
        opcode: 'touch',
        text: formatMessage({
          id: 'sarduSensors.touch',
          default: 'touch [PIN]',
          description: 'Touch sensor Boolean reporter'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: touchUnavailable,
        tooltip: formatMessage({
          id: 'sarduSensors.touch.tooltip',
          default: 'Returns true when the digital touch sensor is active.',
          description: 'Touch Boolean reporter tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'TOUCH_PIN',
            defaultValue: touchDefault
          }
        }
      }, {
        opcode: 'configureButton',
        text: formatMessage({
          id: 'sarduSensors.configureButton',
          default: 'configure button on pin [PIN]',
          description: 'Configure push button block'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.configureButton.tooltip',
          default: 'Configures the selected pin for the button mode used by its Boolean block.',
          description: 'Configure push button tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: '2'
          }
        }
      }, {
        opcode: 'buttonPressedLow',
        text: formatMessage({
          id: 'sarduSensors.buttonPressedLow',
          default: 'button on pin [PIN] pressed = LOW',
          description: 'Active-low push button Boolean reporter'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.buttonPressedLow.tooltip',
          default: 'Uses INPUT_PULLUP and returns true when the pin reads LOW.',
          description: 'Active-low push button tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: '2'
          }
        }
      }, {
        opcode: 'buttonPressedHigh',
        text: formatMessage({
          id: 'sarduSensors.buttonPressedHigh',
          default: 'button on pin [PIN] pressed = HIGH',
          description: 'Active-high push button Boolean reporter'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduSensors.buttonPressedHigh.tooltip',
          default: 'Uses INPUT and returns true when the pin reads HIGH.',
          description: 'Active-high push button tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: '2'
          }
        }
      }, {
        opcode: 'configureButtonInput',
        text: formatMessage({
          id: 'sarduSensors.configureButtonInput',
          default: 'configure button on pin [PIN] pressed = [LEVEL]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: buttonUnavailable,
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: '2'
          },
          LEVEL: {
            type: ArgumentType.STRING,
            menu: 'REED_LEVEL',
            defaultValue: 'LOW'
          }
        }
      }, {
        opcode: 'buttonPressed',
        text: formatMessage({
          id: 'sarduSensors.buttonPressed',
          default: 'button pressed?'
        }),
        blockType: BlockType.BOOLEAN,
        disableMonitor: true,
        hideFromPalette: buttonUnavailable
      }, {
        opcode: 'soundLevel',
        text: formatMessage({
          id: 'sarduSensors.soundLevel',
          default: 'sound level on [PIN] as [FORMAT]',
          description: 'Sound level reporter'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: soundUnavailable,
        tooltip: formatMessage({
          id: 'sarduSensors.soundLevel.tooltip',
          default: 'Reads the microphone input as 0-1023 or 0-100 percent.',
          description: 'Sound level tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'ANALOG_PIN',
            defaultValue: microbit ? '1' : 'A1'
          },
          FORMAT: {
            type: ArgumentType.STRING,
            menu: 'VALUE_FORMAT',
            defaultValue: 'raw'
          }
        }
      }, {
        opcode: 'lightLevel',
        text: formatMessage({
          id: 'sarduSensors.lightLevel',
          default: 'light level on [PIN] as [FORMAT]',
          description: 'Light level reporter'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: lightUnavailable,
        tooltip: formatMessage({
          id: 'sarduSensors.lightLevel.tooltip',
          default: 'Reads the light input; in percent mode 100 means maximum brightness.',
          description: 'Light level tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'ANALOG_PIN',
            defaultValue: microbit ? '1' : 'A6'
          },
          FORMAT: {
            type: ArgumentType.STRING,
            menu: 'VALUE_FORMAT',
            defaultValue: 'percent'
          }
        }
      }, {
        opcode: 'rfidConfigurePn532I2c',
        text: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532I2c',
          default: 'configure PN532 I2C SDA [SDA] SCL [SCL]',
          description: 'Configure PN532 using simple I2C wiring'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI10 = selection.componentIds) !== null && _selection$componentI10 !== void 0 && _selection$componentI10.includes('pn532')),
        tooltip: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532I2c.tooltip',
          default: 'Uses the Adafruit PN532 library over I2C; IRQ and reset may remain disconnected.',
          description: 'Simple PN532 I2C configuration tooltip'
        }),
        arguments: {
          SDA: rfidArguments.SDA,
          SCL: rfidArguments.SCL
        }
      }, {
        opcode: 'rfidConfigurePn532I2cAdvanced',
        text: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532I2cAdvanced',
          default: 'configure PN532 I2C advanced SDA [SDA] SCL [SCL] IRQ [IRQ] reset [RESET]',
          description: 'Configure PN532 using I2C with IRQ and reset'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI11 = selection.componentIds) !== null && _selection$componentI11 !== void 0 && _selection$componentI11.includes('pn532')),
        tooltip: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532I2cAdvanced.tooltip',
          default: 'Uses PN532 I2C with explicit IRQ and reset pins.',
          description: 'Advanced PN532 I2C configuration tooltip'
        }),
        arguments: {
          SDA: rfidArguments.SDA,
          SCL: rfidArguments.SCL,
          IRQ: rfidArguments.IRQ,
          RESET: rfidArguments.RESET
        }
      }, {
        opcode: 'rfidConfigurePn532Spi',
        text: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532Spi',
          default: 'configure PN532 SPI MOSI [MOSI] MISO [MISO] SCK [SCK] SS [SS]',
          description: 'Configure PN532 using SPI'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI12 = selection.componentIds) !== null && _selection$componentI12 !== void 0 && _selection$componentI12.includes('pn532')),
        tooltip: formatMessage({
          id: 'sarduSensors.rfidConfigurePn532Spi.tooltip',
          default: 'Uses PN532 over SPI with configurable bus pins.',
          description: 'PN532 SPI configuration tooltip'
        }),
        arguments: {
          MOSI: rfidArguments.MOSI,
          MISO: rfidArguments.MISO,
          SCK: rfidArguments.SCK,
          SS: rfidArguments.SS
        }
      }, {
        opcode: 'rfidConfigureRc522Spi',
        text: formatMessage({
          id: 'sarduSensors.rfidConfigureRc522Spi',
          default: 'configure RC522 SPI MOSI [MOSI] MISO [MISO] SCK [SCK] SS [SS] reset [RESET]',
          description: 'Configure RC522 using SPI'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI13 = selection.componentIds) !== null && _selection$componentI13 !== void 0 && _selection$componentI13.includes('rc522')),
        tooltip: formatMessage({
          id: 'sarduSensors.rfidConfigureRc522Spi.tooltip',
          default: 'Uses RC522 over SPI with configurable bus and reset pins.',
          description: 'RC522 SPI configuration tooltip'
        }),
        arguments: {
          MOSI: rfidArguments.MOSI,
          MISO: rfidArguments.MISO,
          SCK: rfidArguments.SCK,
          SS: rfidArguments.SS,
          RESET: rfidArguments.RESET
        }
      }, ...this._rfidBlocks(formatMessage, 'pn532', !(selection !== null && selection !== void 0 && (_selection$componentI14 = selection.componentIds) !== null && _selection$componentI14 !== void 0 && _selection$componentI14.includes('pn532')), false), ...this._rfidBlocks(formatMessage, 'rc522', !(selection !== null && selection !== void 0 && (_selection$componentI15 = selection.componentIds) !== null && _selection$componentI15 !== void 0 && _selection$componentI15.includes('rc522')), false), ...this._rfidBlocks(formatMessage, 'pn532', !(selection !== null && selection !== void 0 && (_selection$componentI16 = selection.componentIds) !== null && _selection$componentI16 !== void 0 && _selection$componentI16.includes('pn532')), true), ...this._rfidBlocks(formatMessage, 'rc522', !(selection !== null && selection !== void 0 && (_selection$componentI17 = selection.componentIds) !== null && _selection$componentI17 !== void 0 && _selection$componentI17.includes('rc522')), true), ...(0,_sardu_block_line_follower__WEBPACK_IMPORTED_MODULE_4__.lineFollowerBlocks)(selection, formatMessage), ...(0,_sardu_block_lsm6dso__WEBPACK_IMPORTED_MODULE_7__.lsm6dsoBlocks)(selection, formatMessage), ...basic.blocks, ...environment.blocks, ...kit.blocks], formatMessage).filter(_ref3 => {
        let {
          opcode
        } = _ref3;
        return !(0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.isObsoleteBasicBlock)('sarduSensors', opcode) && !Object.values(_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.MQ2_OPERATIONS).includes(opcode) && !Object.values(_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.ENVIRONMENT_OPERATIONS).includes(opcode) && !['ultrasonicDistance', 'dhtTemperature', 'dhtHumidity', 'configureButton', 'buttonPressedLow', 'buttonPressedHigh'].includes(opcode);
      }),
      menus: _objectSpread(_objectSpread(_objectSpread(_objectSpread({}, basic.menus), kit.menus), environment.menus), {}, {
        LSM6DSO_ADDRESS: {
          acceptReporters: false,
          items: ['0x6A', '0x6B']
        },
        LSM6DSO_AXIS: {
          acceptReporters: false,
          items: ['X', 'Y', 'Z'].map((text, axis) => ({
            text,
            value: String(axis)
          }))
        },
        LINE_SIDE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduSensors.lineLeft',
              default: 'left'
            }),
            value: 'left'
          }, {
            text: formatMessage({
              id: 'sarduSensors.lineRight',
              default: 'right'
            }),
            value: 'right'
          }]
        },
        DHT_MODEL: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_3__.DHT_MODELS]
        },
        DIGITAL_PIN: {
          acceptReporters: false,
          items: pins
        },
        DISTANCE_UNIT: {
          acceptReporters: false,
          items: [{
            text: 'cm',
            value: 'cm'
          }, {
            text: formatMessage({
              id: 'sarduSensors.menu.inches',
              default: 'inches'
            }),
            value: 'inch'
          }]
        },
        LASER_UNIT: {
          acceptReporters: false,
          items: ['mm', 'cm']
        },
        LASER_BUS: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduSensors.hardwareBus',
              default: 'hardware'
            }),
            value: 'HARDWARE'
          }, {
            text: formatMessage({
              id: 'sarduSensors.softwareBus',
              default: 'software'
            }),
            value: 'SOFTWARE'
          }]
        },
        TOUCH_PIN: {
          acceptReporters: false,
          items: touchPins
        },
        ANALOG_PIN: {
          acceptReporters: false,
          items: (selection === null || selection === void 0 ? void 0 : selection.analogInputPins) || ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6']
        },
        VALUE_FORMAT: {
          acceptReporters: false,
          items: [{
            text: '0-1023',
            value: 'raw'
          }, {
            text: '0-100%',
            value: 'percent'
          }]
        },
        RFID_KEY_TYPE: {
          acceptReporters: false,
          items: ['A', 'B']
        },
        CARRIER_TOUCH_PAD: {
          acceptReporters: false,
          items: ['0', '1', '2', '3', '4']
        }
      })
    };
  }
  carrierTemperature() {
    return this._carrierRead('T');
  }
  carrierHumidity() {
    return this._carrierRead('H');
  }
  carrierPressure() {
    return this._carrierRead('P');
  }
  carrierAccelerationX() {
    return this._carrierRead('A', 0);
  }
  carrierAccelerationY() {
    return this._carrierRead('A', 1);
  }
  carrierAccelerationZ() {
    return this._carrierRead('A', 2);
  }
  carrierGyroscopeX() {
    return this._carrierRead('G', 0);
  }
  carrierGyroscopeY() {
    return this._carrierRead('G', 1);
  }
  carrierGyroscopeZ() {
    return this._carrierRead('G', 2);
  }
  carrierTouchDown(args) {
    const value = this._carrierRead('U', args.PAD);
    return value && typeof value.then === 'function' ? value.then(result => result === 1) : Boolean(value);
  }
  carrierGasResistance() {
    return this._carrierRead('Q');
  }
  carrierColorAvailable() {
    return this._carrierBoolean('O', 0);
  }
  carrierColorRed() {
    return this._carrierRead('O', 1);
  }
  carrierColorGreen() {
    return this._carrierRead('O', 2);
  }
  carrierColorBlue() {
    return this._carrierRead('O', 3);
  }
  carrierColorClear() {
    return this._carrierRead('O', 4);
  }
  carrierProximityAvailable() {
    return this._carrierBoolean('O', 5);
  }
  carrierProximity() {
    return this._carrierRead('O', 6);
  }
  carrierGestureAvailable() {
    return this._carrierBoolean('O', 7);
  }
  carrierGesture() {
    return this._carrierRead('O', 8);
  }
  carrierCO2() {
    return this._carrierRead('O', 9);
  }
  carrierVOC() {
    return this._carrierRead('O', 10);
  }
  carrierIAQ() {
    return this._carrierRead('O', 11);
  }
  carrierStaticIAQ() {
    return this._carrierRead('O', 12);
  }
  carrierIAQAccuracy() {
    return this._carrierRead('O', 13);
  }
  _carrierBoolean(action, value) {
    const result = this._carrierRead(action, value);
    return result && typeof result.then === 'function' ? result.then(reading => reading === 1) : Boolean(result);
  }
  _carrierRead(action) {
    var _this$runtime2;
    if (((_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduEdu) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.hardwareSelection) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block Live transport is not connected for Carrier ".concat(action)));
    for (var _len = arguments.length, values = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      values[_key - 1] = arguments[_key];
    }
    return transport.runCarrier(action, ...values);
  }
  dhtTemperature(args) {
    var _this$runtime3;
    if (((_this$runtime3 = this.runtime) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.sarduEdu) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.hardwareSelection) === null || _this$runtime3 === void 0 ? void 0 : _this$runtime3.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in dhtTemperature'));
    return transport.readDht(String(args.MODEL), String(args.PIN), 'temperature').then(value => Math.trunc(value));
  }
  dhtHumidity(args) {
    var _this$runtime4;
    if (((_this$runtime4 = this.runtime) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.sarduEdu) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.hardwareSelection) === null || _this$runtime4 === void 0 ? void 0 : _this$runtime4.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in dhtHumidity'));
    return transport.readDht(String(args.MODEL), String(args.PIN), 'humidity').then(value => Math.trunc(value));
  }
  _dhtLiveFields(args, util, sourceBlock) {
    var _util$target, _util$thread;
    const block = sourceBlock || (args.mutation ? {
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target = util.target) === null || _util$target === void 0 ? void 0 : _util$target.blocks.getBlock((_util$thread = util.thread) === null || _util$thread === void 0 ? void 0 : _util$thread.peekStack()));
    return (0,_sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.dhtStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
  }
  dhtConfigure(args, util) {
    var _this$runtime5;
    if (((_this$runtime5 = this.runtime) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.sarduEdu) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.hardwareSelection) === null || _this$runtime5 === void 0 ? void 0 : _this$runtime5.mode) === 'realtime') {
      this._dhtLiveFields({}, util);
    }
  }
  dhtReadTemperature(args, util, sourceBlock) {
    var _this$runtime6;
    if (((_this$runtime6 = this.runtime) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.sarduEdu) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.hardwareSelection) === null || _this$runtime6 === void 0 ? void 0 : _this$runtime6.mode) !== 'realtime') return 0;
    return this.dhtTemperature(this._dhtLiveFields(args, util, sourceBlock));
  }
  dhtReadHumidity(args, util, sourceBlock) {
    var _this$runtime7;
    if (((_this$runtime7 = this.runtime) === null || _this$runtime7 === void 0 || (_this$runtime7 = _this$runtime7.sarduEdu) === null || _this$runtime7 === void 0 || (_this$runtime7 = _this$runtime7.hardwareSelection) === null || _this$runtime7 === void 0 ? void 0 : _this$runtime7.mode) !== 'realtime') return 0;
    return this.dhtHumidity(this._dhtLiveFields(args, util, sourceBlock));
  }
  ultrasonicDistance(args) {
    var _this$runtime8;
    if (((_this$runtime8 = this.runtime) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.sarduEdu) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.hardwareSelection) === null || _this$runtime8 === void 0 ? void 0 : _this$runtime8.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in ultrasonicDistance'));
    return transport.readUltrasonic(String(args.TRIGGER), String(args.ECHO), String(args.UNIT));
  }
  ultrasonicConfigure(args, util) {
    var _this$runtime9, _util$target2, _util$thread2;
    if (((_this$runtime9 = this.runtime) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.sarduEdu) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.hardwareSelection) === null || _this$runtime9 === void 0 ? void 0 : _this$runtime9.mode) !== 'realtime') return;
    const block = util === null || util === void 0 || (_util$target2 = util.target) === null || _util$target2 === void 0 ? void 0 : _util$target2.blocks.getBlock((_util$thread2 = util.thread) === null || _util$thread2 === void 0 ? void 0 : _util$thread2.peekStack());
    (0,_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.ultrasonicStartupPins)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
  }
  ultrasonicReadDistance(args, util, sourceBlock) {
    var _this$runtime10, _util$target3, _util$thread3;
    if (((_this$runtime10 = this.runtime) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.sarduEdu) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.hardwareSelection) === null || _this$runtime10 === void 0 ? void 0 : _this$runtime10.mode) !== 'realtime') return 0;
    const block = sourceBlock || (args.mutation ? {
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target3 = util.target) === null || _util$target3 === void 0 ? void 0 : _util$target3.blocks.getBlock((_util$thread3 = util.thread) === null || _util$thread3 === void 0 ? void 0 : _util$thread3.peekStack()));
    const {
      trigger,
      echo
    } = (0,_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.ultrasonicStartupPins)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
    return this.ultrasonicDistance(_objectSpread(_objectSpread({}, args), {}, {
      TRIGGER: trigger,
      ECHO: echo
    }));
  }
  getIoRTDataReader(block, symbol) {
    var _block$fields$TRIGGER, _block$fields$ECHO, _block$fields$UNIT;
    let {
      vm
    } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    const configuredDht = [_sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.DHT_READ_TEMPERATURE, _sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.DHT_READ_HUMIDITY].includes(block.opcode);
    const dht = configuredDht || ['sarduSensors_dhtTemperature', 'sarduSensors_dhtHumidity'].includes(block.opcode);
    if (!dht && !['sarduSensors_ultrasonicDistance', _sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.ULTRASONIC_DISTANCE].includes(block.opcode)) return null;
    const selection = this.runtime.sarduEdu.hardwareSelection;
    const profile = (0,_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_10__.getSarduBlockFirmataBoardProfile)(selection.boardId, selection);
    const resolvePin = (id, capability) => {
      const pin = (0,_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_10__.getSarduBlockFirmataPin)(selection.boardId, String(id), selection);
      if (!profile[capability].includes(pin)) throw new Error('SARDUBLOCK_IORT_INVALID_SENSOR_PIN');
      return pin;
    };
    if (dht) {
      var _block$fields$MODEL, _block$fields$PIN;
      const fields = configuredDht ? (0,_sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.dhtStartupFields)((vm || this).runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_program') : {
        MODEL: (_block$fields$MODEL = block.fields.MODEL) === null || _block$fields$MODEL === void 0 ? void 0 : _block$fields$MODEL.value,
        PIN: (_block$fields$PIN = block.fields.PIN) === null || _block$fields$PIN === void 0 ? void 0 : _block$fields$PIN.value
      };
      return (0,_sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.createDhtIoRTReader)({
        model: fields.MODEL,
        pin: fields.PIN,
        humidity: [_sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_9__.DHT_READ_HUMIDITY, 'sarduSensors_dhtHumidity'].includes(block.opcode)
      }, symbol, resolvePin);
    }
    const pins = block.opcode === _sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.ULTRASONIC_DISTANCE ? (0,_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.ultrasonicStartupPins)((vm || this).runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_program') : {
      trigger: (_block$fields$TRIGGER = block.fields.TRIGGER) === null || _block$fields$TRIGGER === void 0 ? void 0 : _block$fields$TRIGGER.value,
      echo: (_block$fields$ECHO = block.fields.ECHO) === null || _block$fields$ECHO === void 0 ? void 0 : _block$fields$ECHO.value
    };
    return (0,_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_8__.createUltrasonicIoRTReader)(_objectSpread(_objectSpread({}, pins), {}, {
      unit: (_block$fields$UNIT = block.fields.UNIT) === null || _block$fields$UNIT === void 0 ? void 0 : _block$fields$UNIT.value
    }), symbol, resolvePin);
  }
  laserConfigure(args) {
    var _this$runtime11;
    if (((_this$runtime11 = this.runtime) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.sarduEdu) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.hardwareSelection) === null || _this$runtime11 === void 0 ? void 0 : _this$runtime11.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block Live transport is not connected in laserConfigure'));
    return transport.configureLaser(String(args.BUS), String(args.SDA), String(args.SCL));
  }
  laserDistance(args) {
    var _this$runtime12;
    if (((_this$runtime12 = this.runtime) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.sarduEdu) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.hardwareSelection) === null || _this$runtime12 === void 0 ? void 0 : _this$runtime12.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in laserDistance'));
    return transport.readLaserDistance(String(args.UNIT));
  }
  touch(args) {
    var _this$runtime13;
    if (((_this$runtime13 = this.runtime) === null || _this$runtime13 === void 0 || (_this$runtime13 = _this$runtime13.sarduEdu) === null || _this$runtime13 === void 0 || (_this$runtime13 = _this$runtime13.hardwareSelection) === null || _this$runtime13 === void 0 ? void 0 : _this$runtime13.mode) !== 'realtime') return false;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return false;
    return transport.readDigital(String(args.PIN)).then(value => value === 1);
  }
  configureButton() {
    return undefined;
  }
  configureButtonInput(args, util) {
    var _this$runtime14, _util$target4, _util$thread4;
    if (((_this$runtime14 = this.runtime) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.sarduEdu) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.hardwareSelection) === null || _this$runtime14 === void 0 ? void 0 : _this$runtime14.mode) !== 'realtime') return;
    const block = util === null || util === void 0 || (_util$target4 = util.target) === null || _util$target4 === void 0 ? void 0 : _util$target4.blocks.getBlock((_util$thread4 = util.thread) === null || _util$thread4 === void 0 ? void 0 : _util$thread4.peekStack());
    (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.buttonStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
  }
  buttonPressed(args, util, sourceBlock) {
    var _this$runtime15, _util$target5, _util$thread5;
    if (((_this$runtime15 = this.runtime) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.sarduEdu) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.hardwareSelection) === null || _this$runtime15 === void 0 ? void 0 : _this$runtime15.mode) !== 'realtime') return false;
    const block = sourceBlock || (args.mutation ? {
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target5 = util.target) === null || _util$target5 === void 0 ? void 0 : _util$target5.blocks.getBlock((_util$thread5 = util.thread) === null || _util$thread5 === void 0 ? void 0 : _util$thread5.peekStack()));
    const {
      PIN,
      LEVEL
    } = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.buttonStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
    return LEVEL === 'LOW' ? this.buttonPressedLow({
      PIN
    }) : this.buttonPressedHigh({
      PIN
    });
  }
  pirMotion(args) {
    return this._buttonPressed({
      PIN: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.peripheralPin)(args.PIN)
    }, false, 1);
  }
  potentiometerValue(args) {
    return this._analogLevel({
      PIN: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.peripheralPin)(args.PIN),
      FORMAT: 'raw'
    }, false);
  }
  lm35Raw(args) {
    return this.potentiometerValue(args);
  }
  lm35Temperature(args) {
    var _this = this;
    return _asyncToGenerator(function* () {
      const reference = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.lm35Reference)(args.REFERENCE);
      return (yield _this.lm35Raw(args)) * reference / 10240;
    })();
  }
  mq2Raw(args) {
    return this.potentiometerValue(args);
  }
  mq2Detected(args) {
    return this._buttonPressed({
      PIN: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.peripheralPin)(args.PIN)
    }, false, 0);
  }
  _mq2Startup(opcode, args, util) {
    var _util$target6, _util$thread6;
    const block = args.mutation ? {
      opcode,
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target6 = util.target) === null || _util$target6 === void 0 ? void 0 : _util$target6.blocks.getBlock((_util$thread6 = util.thread) === null || _util$thread6 === void 0 ? void 0 : _util$thread6.peekStack());
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.mq2StartupPin)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
  }
  mq2AnalogConfigure(args, util) {
    var _this$runtime$sarduEd3;
    if (((_this$runtime$sarduEd3 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd3 === void 0 || (_this$runtime$sarduEd3 = _this$runtime$sarduEd3.hardwareSelection) === null || _this$runtime$sarduEd3 === void 0 ? void 0 : _this$runtime$sarduEd3.mode) === 'realtime') this._mq2Startup(null, {}, util);
  }
  mq2DigitalConfigure(args, util) {
    return this.mq2AnalogConfigure(args, util);
  }
  mq2AnalogValue(args, util) {
    var _this$runtime$sarduEd4;
    if (((_this$runtime$sarduEd4 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd4 === void 0 || (_this$runtime$sarduEd4 = _this$runtime$sarduEd4.hardwareSelection) === null || _this$runtime$sarduEd4 === void 0 ? void 0 : _this$runtime$sarduEd4.mode) === 'realtime') {
      return this.mq2Raw(this._mq2Startup('sarduSensors_mq2AnalogValue', args, util));
    }
    return 0;
  }
  mq2DigitalDetected(args, util) {
    var _this$runtime$sarduEd5;
    if (((_this$runtime$sarduEd5 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd5 === void 0 || (_this$runtime$sarduEd5 = _this$runtime$sarduEd5.hardwareSelection) === null || _this$runtime$sarduEd5 === void 0 ? void 0 : _this$runtime$sarduEd5.mode) === 'realtime') {
      return this.mq2Detected(this._mq2Startup('sarduSensors_mq2DigitalDetected', args, util));
    }
    return false;
  }
  rainRaw(args) {
    return this.potentiometerValue(args);
  }
  soilMoistureRaw(args) {
    return this.potentiometerValue(args);
  }
  reedClosed(args) {
    var _this$runtime16;
    if (!['LOW', 'HIGH'].includes(args.LEVEL)) throw new Error('SARDUBLOCK_REED_LEVEL');
    if (((_this$runtime16 = this.runtime) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.sarduEdu) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.hardwareSelection) === null || _this$runtime16 === void 0 ? void 0 : _this$runtime16.mode) !== 'realtime') return false;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_REED_NOT_CONNECTED');
    return transport.readDigital((0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.peripheralPin)(args.PIN)).then(value => value === (args.LEVEL === 'HIGH' ? 1 : 0));
  }
  irCommand(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_2__.runKitPeripheral)(this.runtime, 'irCommand', args);
  }
  analogButtonsValue(args) {
    return this._analogLevel({
      PIN: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.peripheralPin)(args.PIN),
      FORMAT: 'raw'
    }, false);
  }
  analogButtonPressed(args) {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      const [low, high] = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.analogButtonRange)(args.LOW, args.HIGH);
      const value = yield _this2.analogButtonsValue(args);
      return value >= low && value <= high;
    })();
  }
  joystickValue(args) {
    return this._analogLevel({
      PIN: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_5__.joystickPin)(args),
      FORMAT: 'raw'
    }, false);
  }
  _environmentStartup(opcode, args, util) {
    var _util$target7, _util$thread7;
    const block = args.mutation ? {
      opcode,
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target7 = util.target) === null || _util$target7 === void 0 ? void 0 : _util$target7.blocks.getBlock((_util$thread7 = util.thread) === null || _util$thread7 === void 0 ? void 0 : _util$thread7.peekStack());
    return (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
  }
  aht20Read(args) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      if (!['temperature', 'humidity'].includes(args.MEASUREMENT)) throw new Error('SARDUBLOCK_ENVIRONMENT_INVALID_MEASUREMENT');
      return (yield (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(_this3.runtime, 0, args))[args.MEASUREMENT === 'temperature' ? 0 : 1];
    })();
  }
  bmp388Read(args) {
    var _this4 = this;
    return _asyncToGenerator(function* () {
      if (!['temperature', 'pressure'].includes(args.MEASUREMENT)) throw new Error('SARDUBLOCK_ENVIRONMENT_INVALID_MEASUREMENT');
      return (yield (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(_this4.runtime, 1, args))[args.MEASUREMENT === 'temperature' ? 0 : 1];
    })();
  }
  bmp388Altitude(args) {
    var _this5 = this;
    return _asyncToGenerator(function* () {
      return (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.barometricAltitude)((yield (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(_this5.runtime, 1, args))[1], Number(args.SEA_LEVEL));
    })();
  }
  ak8975Read(args) {
    var _this6 = this;
    return _asyncToGenerator(function* () {
      const index = ['X', 'Y', 'Z'].indexOf(args.AXIS);
      if (index < 0) throw new Error('SARDUBLOCK_ENVIRONMENT_INVALID_AXIS');
      return (yield (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(_this6.runtime, 2, args))[index];
    })();
  }
  ak8975Heading(args) {
    var _this7 = this;
    return _asyncToGenerator(function* () {
      return (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.magneticHeading)(yield (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(_this7.runtime, 2, args), args);
    })();
  }
  rc522I2cUid(args) {
    return (0,_sardu_block_environment__WEBPACK_IMPORTED_MODULE_6__.environmentRead)(this.runtime, 3, args);
  }
  rc522I2cPresent(args) {
    var _this8 = this;
    return _asyncToGenerator(function* () {
      return Boolean(yield _this8.rc522I2cUid(args));
    })();
  }
  buttonPressedLow(args) {
    return this._buttonPressed(args, true, 0);
  }
  buttonPressedHigh(args) {
    return this._buttonPressed(args, false, 1);
  }
  _buttonPressed(args, pullup, pressedLevel) {
    var _this$runtime17;
    if (((_this$runtime17 = this.runtime) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.sarduEdu) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.hardwareSelection) === null || _this$runtime17 === void 0 ? void 0 : _this$runtime17.mode) !== 'realtime') return false;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return false;
    return transport.readButton(String(args.PIN), pullup).then(value => value === pressedLevel);
  }
  soundLevel(args) {
    return this._analogLevel(args, false);
  }
  lightLevel(args) {
    return this._analogLevel(args, true);
  }
  lineFollowerRead(args) {
    return this._analogLevel({
      PIN: (0,_sardu_block_line_follower__WEBPACK_IMPORTED_MODULE_4__.lineFollowerPin)(args),
      FORMAT: 'raw'
    }, false);
  }
  _lsm6dso(args, offset) {
    var _this9 = this;
    return _asyncToGenerator(function* () {
      var _this9$runtime;
      const address = (0,_sardu_block_lsm6dso__WEBPACK_IMPORTED_MODULE_7__.lsm6dsoAddress)(args.ADDRESS),
        axis = (0,_sardu_block_lsm6dso__WEBPACK_IMPORTED_MODULE_7__.lsm6dsoAxis)(args.AXIS);
      if (((_this9$runtime = _this9.runtime) === null || _this9$runtime === void 0 || (_this9$runtime = _this9$runtime.sarduEdu) === null || _this9$runtime === void 0 || (_this9$runtime = _this9$runtime.hardwareSelection) === null || _this9$runtime === void 0 ? void 0 : _this9$runtime.mode) !== 'realtime') return 0;
      const transport = _this9.runtime.sarduEduLiveTransport;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_LSM6DSO_NOT_CONNECTED');
      const values = yield transport.readLsm6dso(address);
      return values[axis + offset];
    })();
  }
  lsm6dsoAcceleration(args) {
    return this._lsm6dso(args, 0);
  }
  lsm6dsoGyroscope(args) {
    return this._lsm6dso(args, 3);
  }
  rfidConfigurePn532I2c(args) {
    this._configureRfid('PN532', 'I2C', args);
  }
  rfidConfigurePn532I2cAdvanced(args) {
    this._configureRfid('PN532', 'I2C_IRQ', args);
  }
  rfidConfigurePn532Spi(args) {
    this._configureRfid('PN532', 'SPI', args);
  }
  rfidConfigureRc522Spi(args) {
    this._configureRfid('RC522', 'SPI', args);
  }
  pn532TagPresent() {
    return this._rfid('PN532', 'P').then(value => value === '1');
  }
  pn532Uid() {
    return this._rfid('PN532', 'U');
  }
  pn532TagType() {
    return this._rfid('PN532', 'T');
  }
  pn532ReadBlock(args) {
    return this._rfid('PN532', 'R', args.BLOCK);
  }
  pn532Authenticate(args) {
    return this._rfid('PN532', 'A', args.BLOCK, args.KEY_TYPE, args.KEY).then(value => value === '1');
  }
  pn532WriteBlock(args) {
    return this._rfid('PN532', 'W', args.BLOCK, args.DATA).then(value => value === '1');
  }
  rc522TagPresent() {
    return this._rfid('RC522', 'P').then(value => value === '1');
  }
  rc522Uid() {
    return this._rfid('RC522', 'U');
  }
  rc522TagType() {
    return this._rfid('RC522', 'T');
  }
  rc522ReadBlock(args) {
    return this._rfid('RC522', 'R', args.BLOCK);
  }
  rc522Authenticate(args) {
    return this._rfid('RC522', 'A', args.BLOCK, args.KEY_TYPE, args.KEY).then(value => value === '1');
  }
  rc522WriteBlock(args) {
    return this._rfid('RC522', 'W', args.BLOCK, args.DATA).then(value => value === '1');
  }

  // Common RFID opcodes resolve to PN532 so saved projects have deterministic behavior.
  rfidTagPresent() {
    return this.pn532TagPresent();
  }
  rfidUid() {
    return this.pn532Uid();
  }
  rfidTagType() {
    return this.pn532TagType();
  }
  rfidReadBlock(args) {
    return this.pn532ReadBlock(args);
  }
  rfidAuthenticate(args) {
    return this.pn532Authenticate(args);
  }
  rfidWriteBlock(args) {
    return this.pn532WriteBlock(args);
  }
  _rfid(reader, action) {
    var _this$runtime18;
    if (((_this$runtime18 = this.runtime) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.sarduEdu) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.hardwareSelection) === null || _this$runtime18 === void 0 ? void 0 : _this$runtime18.mode) !== 'realtime') return Promise.resolve('');
    const configuration = this.rfidConfigurations[reader];
    if (!configuration) return Promise.reject(new Error("Configure the ".concat(reader, " reader before using it")));
    const bus = String(configuration.BUS).toUpperCase();
    if (reader === 'RC522' && bus !== 'SPI') return Promise.reject(new Error('RC522 supports SPI only'));
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in RFID operation'));
    for (var _len2 = arguments.length, values = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
      values[_key2 - 2] = arguments[_key2];
    }
    return transport.runRfid(reader, bus, configuration.SDA, configuration.SCL, configuration.MOSI, configuration.MISO, configuration.SCK, configuration.SS, configuration.IRQ, configuration.RESET, action, ...values);
  }
  _configureRfid(reader, bus, args) {
    var _args$SDA, _args$SCL, _args$MOSI, _args$MISO, _args$SCK, _args$SS, _args$IRQ, _args$RESET;
    this.rfidConfigurations[reader] = {
      READER: reader,
      BUS: bus,
      SDA: (_args$SDA = args.SDA) !== null && _args$SDA !== void 0 ? _args$SDA : -1,
      SCL: (_args$SCL = args.SCL) !== null && _args$SCL !== void 0 ? _args$SCL : -1,
      MOSI: (_args$MOSI = args.MOSI) !== null && _args$MOSI !== void 0 ? _args$MOSI : -1,
      MISO: (_args$MISO = args.MISO) !== null && _args$MISO !== void 0 ? _args$MISO : -1,
      SCK: (_args$SCK = args.SCK) !== null && _args$SCK !== void 0 ? _args$SCK : -1,
      SS: (_args$SS = args.SS) !== null && _args$SS !== void 0 ? _args$SS : -1,
      IRQ: (_args$IRQ = args.IRQ) !== null && _args$IRQ !== void 0 ? _args$IRQ : -1,
      RESET: (_args$RESET = args.RESET) !== null && _args$RESET !== void 0 ? _args$RESET : -1
    };
  }
  _rfidBlocks(formatMessage, prefix, hidden, advanced) {
    const common = (suffix, blockType, text, tooltip, blockArguments) => _objectSpread({
      opcode: "".concat(prefix).concat(suffix),
      text,
      blockType,
      disableMonitor: blockType !== BlockType.COMMAND,
      hideFromPalette: hidden,
      tooltip
    }, blockArguments ? {
      arguments: blockArguments
    } : {});
    const messages = prefix === 'pn532' ? {
      tagPresent: formatMessage({
        id: 'sarduSensors.pn532TagPresent',
        default: 'PN532 tag present?',
        description: 'PN532 RFID tag presence block'
      }),
      tagPresentTooltip: formatMessage({
        id: 'sarduSensors.pn532TagPresent.tooltip',
        default: 'Checks whether the PN532 detects a tag.',
        description: 'PN532 RFID tag presence tooltip'
      }),
      uid: formatMessage({
        id: 'sarduSensors.pn532Uid',
        default: 'PN532 tag UID',
        description: 'PN532 RFID UID block'
      }),
      uidTooltip: formatMessage({
        id: 'sarduSensors.pn532Uid.tooltip',
        default: 'Returns the PN532 tag UID.',
        description: 'PN532 RFID UID tooltip'
      }),
      type: formatMessage({
        id: 'sarduSensors.pn532TagType',
        default: 'PN532 tag type',
        description: 'PN532 RFID tag type block'
      }),
      typeTooltip: formatMessage({
        id: 'sarduSensors.pn532TagType.tooltip',
        default: 'Returns the PN532 tag type.',
        description: 'PN532 RFID tag type tooltip'
      }),
      authenticate: formatMessage({
        id: 'sarduSensors.pn532Authenticate',
        default: 'PN532 authenticate block [BLOCK] key [KEY_TYPE] [KEY]',
        description: 'PN532 RFID authentication block'
      }),
      authenticateTooltip: formatMessage({
        id: 'sarduSensors.pn532Authenticate.tooltip',
        default: 'Authenticates a PN532 block.',
        description: 'PN532 RFID authentication tooltip'
      }),
      read: formatMessage({
        id: 'sarduSensors.pn532ReadBlock',
        default: 'PN532 read block [BLOCK]',
        description: 'PN532 RFID read block'
      }),
      readTooltip: formatMessage({
        id: 'sarduSensors.pn532ReadBlock.tooltip',
        default: 'Reads 16 bytes from the PN532.',
        description: 'PN532 RFID read tooltip'
      }),
      write: formatMessage({
        id: 'sarduSensors.pn532WriteBlock',
        default: 'PN532 write block [BLOCK] data [DATA]',
        description: 'PN532 RFID write block'
      }),
      writeTooltip: formatMessage({
        id: 'sarduSensors.pn532WriteBlock.tooltip',
        default: 'Writes 16 bytes with the PN532.',
        description: 'PN532 RFID write tooltip'
      })
    } : {
      tagPresent: formatMessage({
        id: 'sarduSensors.rc522TagPresent',
        default: 'RC522 tag present?',
        description: 'RC522 RFID tag presence block'
      }),
      tagPresentTooltip: formatMessage({
        id: 'sarduSensors.rc522TagPresent.tooltip',
        default: 'Checks whether the RC522 detects a tag.',
        description: 'RC522 RFID tag presence tooltip'
      }),
      uid: formatMessage({
        id: 'sarduSensors.rc522Uid',
        default: 'RC522 tag UID',
        description: 'RC522 RFID UID block'
      }),
      uidTooltip: formatMessage({
        id: 'sarduSensors.rc522Uid.tooltip',
        default: 'Returns the RC522 tag UID.',
        description: 'RC522 RFID UID tooltip'
      }),
      type: formatMessage({
        id: 'sarduSensors.rc522TagType',
        default: 'RC522 tag type',
        description: 'RC522 RFID tag type block'
      }),
      typeTooltip: formatMessage({
        id: 'sarduSensors.rc522TagType.tooltip',
        default: 'Returns the RC522 tag type.',
        description: 'RC522 RFID tag type tooltip'
      }),
      authenticate: formatMessage({
        id: 'sarduSensors.rc522Authenticate',
        default: 'RC522 authenticate block [BLOCK] key [KEY_TYPE] [KEY]',
        description: 'RC522 RFID authentication block'
      }),
      authenticateTooltip: formatMessage({
        id: 'sarduSensors.rc522Authenticate.tooltip',
        default: 'Authenticates an RC522 block.',
        description: 'RC522 RFID authentication tooltip'
      }),
      read: formatMessage({
        id: 'sarduSensors.rc522ReadBlock',
        default: 'RC522 read block [BLOCK]',
        description: 'RC522 RFID read block'
      }),
      readTooltip: formatMessage({
        id: 'sarduSensors.rc522ReadBlock.tooltip',
        default: 'Reads 16 bytes from the RC522.',
        description: 'RC522 RFID read tooltip'
      }),
      write: formatMessage({
        id: 'sarduSensors.rc522WriteBlock',
        default: 'RC522 write block [BLOCK] data [DATA]',
        description: 'RC522 RFID write block'
      }),
      writeTooltip: formatMessage({
        id: 'sarduSensors.rc522WriteBlock.tooltip',
        default: 'Writes 16 bytes with the RC522.',
        description: 'RC522 RFID write tooltip'
      })
    };
    const commonBlocks = [common('TagPresent', BlockType.BOOLEAN, messages.tagPresent, messages.tagPresentTooltip), common('Uid', BlockType.REPORTER, messages.uid, messages.uidTooltip), common('TagType', BlockType.REPORTER, messages.type, messages.typeTooltip)];
    const advancedBlocks = [common('Authenticate', BlockType.BOOLEAN, messages.authenticate, messages.authenticateTooltip, {
      BLOCK: {
        type: ArgumentType.NUMBER,
        defaultValue: 4
      },
      KEY_TYPE: {
        type: ArgumentType.STRING,
        menu: 'RFID_KEY_TYPE',
        defaultValue: 'A'
      },
      KEY: {
        type: ArgumentType.STRING,
        defaultValue: 'FFFFFFFFFFFF'
      }
    }), common('ReadBlock', BlockType.REPORTER, messages.read, messages.readTooltip, {
      BLOCK: {
        type: ArgumentType.NUMBER,
        defaultValue: 4
      }
    }), common('WriteBlock', BlockType.COMMAND, messages.write, messages.writeTooltip, {
      BLOCK: {
        type: ArgumentType.NUMBER,
        defaultValue: 4
      },
      DATA: {
        type: ArgumentType.STRING,
        defaultValue: '00000000000000000000000000000000'
      }
    })];
    return advanced ? advancedBlocks : commonBlocks;
  }
  _analogLevel(args, invert) {
    var _this$runtime19;
    if (((_this$runtime19 = this.runtime) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.sarduEdu) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.hardwareSelection) === null || _this$runtime19 === void 0 ? void 0 : _this$runtime19.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected'));
    return transport.readAnalog(String(args.PIN)).then(raw => args.FORMAT === 'percent' ? Math.round((invert ? 1023 - raw : raw) * 100 / 1023) : raw);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduSensors);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduSensors.319ae7cc13b68b9ae31c.js.map
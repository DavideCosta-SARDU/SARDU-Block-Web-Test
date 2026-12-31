"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduEsp32VisionCar"],{

/***/ "./src/lib/sardu-block-esp32-vision-car-extension.js":
/*!***********************************************************!*\
  !*** ./src/lib/sardu-block-esp32-vision-car-extension.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ESP32_VISION_CAR_MOVEMENTS: () => (/* reexport safe */ _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.ESP32_VISION_CAR_MOVEMENTS),
/* harmony export */   createEsp32VisionCarFormatter: () => (/* reexport safe */ _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.createEsp32VisionCarFormatter),
/* harmony export */   "default": () => (/* binding */ SarduBlockEsp32VisionCarExtension),
/* harmony export */   esp32VisionCarMessages: () => (/* reexport safe */ _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.esp32VisionCarMessages)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_device_name__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-device-name */ "./src/lib/sardu-block-device-name.js");
/* harmony import */ var _sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-resource-inventory */ "./src/lib/sardu-block-resource-inventory.js");
/* harmony import */ var _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-esp32-vision-car-contract */ "./src/lib/sardu-block-esp32-vision-car-contract.js");
/* harmony import */ var _sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-component-startup */ "./src/lib/sardu-block-component-startup.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const percent = value => Math.round(Math.max(0, Math.min(100, Number(value) || 0)) * 255 / 100);
const motorSpeed = value => Math.round(Math.max(0, Math.min(255, Number(value) || 0)));

class SarduBlockEsp32VisionCarExtension {
  constructor(runtime, formatMessage) {
    this.runtime = runtime;
    this.formatMessage = formatMessage;
  }
  getInfo() {
    var _this$runtime$sarduBl, _this$runtime$sarduBl2, _this$runtime$sarduBl3, _this$runtime$sarduBl4;
    const message = key => this.formatMessage({
      id: "sarduEsp32VisionCar.".concat(key),
      default: _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.esp32VisionCarMessages[key][0]
    });
    const hidden = ((_this$runtime$sarduBl = this.runtime.sarduBlock) === null || _this$runtime$sarduBl === void 0 || (_this$runtime$sarduBl = _this$runtime$sarduBl.hardwareSelection) === null || _this$runtime$sarduBl === void 0 ? void 0 : _this$runtime$sarduBl.robotId) !== 'esp32visioncar';
    const command = function command(opcode) {
      let args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      let blockType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'command';
      return {
        opcode,
        text: message(opcode),
        tooltip: message(opcode + 'Help'),
        blockType,
        hideFromPalette: hidden,
        disableMonitor: true,
        arguments: args
      };
    };
    const menu = values => ({
      acceptReporters: false,
      items: values.map(value => ({
        value,
        text: message(value)
      }))
    });
    return {
      id: 'sarduEsp32VisionCar',
      name: message('name'),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [_objectSpread(_objectSpread({}, command('configureName', {
        NAME: {
          type: 'string',
          defaultValue: 'Esp32 Vision Car'
        }
      })), {}, {
        hideFromPalette: hidden || ((_this$runtime$sarduBl2 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl2 === void 0 || (_this$runtime$sarduBl2 = _this$runtime$sarduBl2.hardwareSelection) === null || _this$runtime$sarduBl2 === void 0 ? void 0 : _this$runtime$sarduBl2.mode) === 'realtime'
      }), command('configure', Object.fromEntries(Object.entries({
        SDA: 16,
        SCL: 13,
        ADDRESS: 24,
        LIGHT: 12
      }).map(_ref => {
        let [name, defaultValue] = _ref;
        return [name, {
          type: 'number',
          defaultValue
        }];
      }))), command('movePercent', {
        DIRECTION: {
          type: 'string',
          menu: 'DIRECTION',
          defaultValue: 'forward'
        },
        SPEED: {
          type: 'number',
          defaultValue: 16
        }
      }), command('move', {
        DIRECTION: {
          type: 'string',
          menu: 'DIRECTION',
          defaultValue: 'forward'
        },
        SPEED: {
          type: 'number',
          defaultValue: 40
        }
      }), command('stop'), command('configureDifferential', {
        PERIOD: {
          type: 'number',
          defaultValue: 30
        },
        GAP: {
          type: 'number',
          defaultValue: 2
        }
      }), command('configureLaunch', {
        MINIMUM: {
          type: 'number',
          defaultValue: 0
        },
        POWER: {
          type: 'number',
          defaultValue: 0
        },
        DURATION: {
          type: 'number',
          defaultValue: 0
        }
      }), command('differentialSimple', {
        DIRECTION: {
          type: 'string',
          menu: 'TRAVEL',
          defaultValue: 'forward'
        },
        SPEED: {
          type: 'number',
          defaultValue: 40
        },
        INNER: {
          type: 'string',
          menu: 'INNER',
          defaultValue: 'insideLeft'
        },
        RATIO: {
          type: 'number',
          defaultValue: 100
        }
      }), command('differentialAdvanced', {
        LEFT: {
          type: 'number',
          defaultValue: 40
        },
        RIGHT: {
          type: 'number',
          defaultValue: 40
        }
      }), command('lights', {
        POWER: {
          type: 'number',
          defaultValue: 0
        }
      }), command('cameraLight', {
        POWER: {
          type: 'number',
          defaultValue: 0
        }
      }), _objectSpread(_objectSpread({}, command('configureWebLights', {
        FRONT: {
          type: 'number',
          defaultValue: 33
        },
        REAR: {
          type: 'number',
          defaultValue: 2
        }
      })), {}, {
        hideFromPalette: hidden || !((_this$runtime$sarduBl3 = this.runtime.sarduBlock) !== null && _this$runtime$sarduBl3 !== void 0 && (_this$runtime$sarduBl3 = _this$runtime$sarduBl3.hardwareSelection) !== null && _this$runtime$sarduBl3 !== void 0 && (_this$runtime$sarduBl3 = _this$runtime$sarduBl3.componentIds) !== null && _this$runtime$sarduBl3 !== void 0 && _this$runtime$sarduBl3.includes('neopixel'))
      }), command('configureNetwork', {
        NAME: {
          type: 'string',
          defaultValue: 'ESP32-Car'
        },
        IP: {
          type: 'string',
          defaultValue: '192.168.4.1'
        }
      }), command('cameraStart'), command('cameraStop'), command('serialBaud', {
        VALUE: {
          type: 'string',
          menu: 'BAUD',
          defaultValue: '115200'
        }
      }), command('cameraResolution', {
        VALUE: {
          type: 'string',
          menu: 'RESOLUTION',
          defaultValue: '3'
        }
      }), command('cameraQuality', {
        VALUE: {
          type: 'string',
          menu: 'QUALITY',
          defaultValue: '2'
        }
      }), command('cameraBrightness', {
        VALUE: {
          type: 'number',
          defaultValue: 0
        }
      }), command('cameraAutoExposure', {
        VALUE: {
          type: 'string',
          menu: 'AUTO_EXPOSURE',
          defaultValue: '1'
        }
      }), command('cameraExposure', {
        VALUE: {
          type: 'number',
          defaultValue: 490
        }
      }), _objectSpread(_objectSpread({}, command('openControlPage')), {}, {
        hideFromPalette: hidden || ((_this$runtime$sarduBl4 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl4 === void 0 || (_this$runtime$sarduBl4 = _this$runtime$sarduBl4.hardwareSelection) === null || _this$runtime$sarduBl4 === void 0 ? void 0 : _this$runtime$sarduBl4.mode) !== 'realtime'
      }), command('cameraUrl', {
        IMAGE: {
          type: 'string',
          menu: 'IMAGE',
          defaultValue: 'stream'
        }
      }, 'reporter')],
      menus: {
        DIRECTION: menu(Object.keys(_sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.ESP32_VISION_CAR_MOVEMENTS)),
        IMAGE: menu(['capture', 'stream', 'controlPage']),
        TRAVEL: menu(['forward', 'backward']),
        INNER: menu(['insideLeft', 'insideRight']),
        BAUD: {
          acceptReporters: false,
          items: ['115200', '460800', '921600']
        },
        RESOLUTION: {
          acceptReporters: false,
          items: ['160×120', '240×176', '320×240'].map((text, index) => ({
            text,
            value: String(index + 1)
          }))
        },
        QUALITY: {
          acceptReporters: false,
          items: ['qualityLow', 'qualityStandard', 'qualityHigh'].map((key, index) => ({
            text: message(key),
            value: String(index + 1)
          }))
        },
        AUTO_EXPOSURE: {
          acceptReporters: false,
          items: ['disabled', 'enabled'].map((key, index) => ({
            text: message(key),
            value: String(index)
          }))
        }
      }
    };
  }
  _transport() {
    var _this$runtime$sarduBl5;
    const selection = (_this$runtime$sarduBl5 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl5 === void 0 ? void 0 : _this$runtime$sarduBl5.hardwareSelection;
    if ((selection === null || selection === void 0 ? void 0 : selection.robotId) !== 'esp32visioncar') throw new Error('SARDUBLOCK_ESP32_VISION_CAR_REQUIRED');
    if (selection.mode !== 'realtime') return null;
    const transport = this.runtime.sarduBlockLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_NOT_CONNECTED');
    return transport;
  }
  _run(data) {
    const transport = this._transport();
    return transport ? transport.runEsp32VisionCar(data) : Promise.resolve([]);
  }
  move(args) {
    const direction = _sardu_block_esp32_vision_car_contract__WEBPACK_IMPORTED_MODULE_3__.ESP32_VISION_CAR_MOVEMENTS[args.DIRECTION];
    if (!direction) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_DIRECTION');
    return this._run([1, ...direction, motorSpeed(args.SPEED)]);
  }
  movePercent(args) {
    return this.move(_objectSpread(_objectSpread({}, args), {}, {
      SPEED: percent(args.SPEED)
    }));
  }
  configure(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(this.runtime, util);
    const values = ['SDA', 'SCL', 'ADDRESS', 'LIGHT'].map(name => Number(args[name]));
    if (values.some(value => !Number.isInteger(value) || value < 0 || value > 127)) {
      throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    }
    return this._run([0, ...values]);
  }
  stop() {
    return this._run([1, 0, 0, 0]);
  }
  differentialAdvanced(args) {
    const values = [args.LEFT, args.RIGHT].map(value => Math.round(Math.max(-255, Math.min(255, Number(value) || 0))));
    return this._run([9, ...values.flatMap(value => [value < 0 ? 2 : value > 0 ? 1 : 0, Math.abs(value)])]);
  }
  differentialSimple(args) {
    if (!['forward', 'backward'].includes(args.DIRECTION) || !['insideLeft', 'insideRight'].includes(args.INNER)) {
      throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_DIRECTION');
    }
    const sign = args.DIRECTION === 'backward' ? -1 : 1;
    const power = motorSpeed(args.SPEED) * sign;
    const inside = Math.round(Math.abs(power) * Math.max(0, Math.min(100, Number(args.RATIO) || 0)) / 100) * sign;
    return this.differentialAdvanced({
      LEFT: args.INNER === 'insideLeft' ? inside : power,
      RIGHT: args.INNER === 'insideRight' ? inside : power
    });
  }
  configureDifferential(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(this.runtime, util);
    const values = [Number(args.PERIOD), Number(args.GAP)];
    if (values.some(value => !Number.isFinite(value)) || values[0] < 1 || values[0] > 1000 || values[1] < 0 || values[1] > 100) {
      throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    }
    return this._run([21, ...values.flatMap(value => {
      const micros = Math.round(value * 1000);
      return [micros & 255, micros >>> 8 & 255, micros >>> 16 & 255, micros >>> 24 & 255];
    })]);
  }
  configureLaunch(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(this.runtime, util);
    const duration = Number(args.DURATION);
    if (!Number.isFinite(duration) || duration < 0 || duration > 500) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    const milliseconds = Math.round(duration);
    return this._run([22, motorSpeed(args.MINIMUM), motorSpeed(args.POWER), milliseconds & 255, milliseconds >>> 8]);
  }
  lights(args) {
    return this._run([2, percent(args.POWER)]);
  }
  cameraLight(args) {
    return this._run([7, percent(args.POWER)]);
  }
  configureWebLights(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(this.runtime, util);
    const pins = [args.FRONT, args.REAR].map(Number);
    if (pins.some(pin => !Number.isInteger(pin) || pin < 0 || pin > 39) || pins[0] === pins[1]) {
      throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    }
    return this._run([8, ...pins]);
  }
  cameraStart() {
    return this._run([3]);
  }
  cameraStop() {
    return this._run([4]);
  }
  _cameraSetting(command, value, minimum, maximum) {
    value = Number(value);
    if (!Number.isInteger(value) || value < minimum || value > maximum) {
      throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    }
    const transport = this._transport();
    if (!transport) return Promise.resolve();
    return transport.runCarWebRequest('/control', "cmd=".concat(command, "&angle=").concat(value)).then(result => {
      if (result.status !== 200) throw new Error(result.body);
    });
  }
  cameraResolution(args) {
    return this._cameraSetting('Resolution', args.VALUE, 1, 3);
  }
  serialBaud(args) {
    const baud = Number(args.VALUE);
    if (![115200, 460800, 921600].includes(baud)) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
    const transport = this._transport();
    return transport ? transport.changeCarBaud(baud) : Promise.resolve();
  }
  cameraQuality(args) {
    return this._cameraSetting('Quality', args.VALUE, 1, 3);
  }
  cameraBrightness(args) {
    return this._cameraSetting('Brightness', args.VALUE, -2, 2);
  }
  cameraAutoExposure(args) {
    return this._cameraSetting('ExposureAuto', args.VALUE, 0, 1);
  }
  cameraExposure(args) {
    return this._cameraSetting('Exposure', args.VALUE, 0, 1200);
  }
  openControlPage() {
    if (!this._transport()) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_CONTROL_PAGE_REQUIRES_LIVE');
    const hardware = (0,_sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__.getResourceRobotHost)();
    if (!(hardware !== null && hardware !== void 0 && hardware.openRobotControlPage)) throw new Error('SARDUBLOCK_CAR_WEB_TRANSPORT_UNAVAILABLE');
    return hardware.openRobotControlPage({
      familyId: this.runtime.sarduBlock.activeFamilyId
    });
  }
  configureNetwork(args, util) {
    var _this = this;
    return _asyncToGenerator(function* () {
      (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(_this.runtime, util);
      const name = String(args.NAME).trim(),
        ip = String(args.IP).trim();
      const octets = ip.split('.');
      if (!name.length || new TextEncoder().encode(name).length > 32 || /[\u0000-\u001f\u007f]/.test(name) || octets.length !== 4 || octets.some(value => !/^\d{1,3}$/.test(value) || Number(value) > 255) || !Number(octets[0]) || Number(octets[0]) === 127 || Number(octets[0]) >= 224 || !Number(octets[3]) || Number(octets[3]) === 255) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
      const transport = _this._transport();
      if (!transport) return;
      const query = "cmd=Network&name=".concat(encodeURIComponent(name), "&ip=").concat(octets.map(Number).join('.'));
      const result = yield transport.runCarWebRequest('/control', query);
      if (result.status !== 200) throw new Error(result.body);
    })();
  }
  configureName(args, util) {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      var _this2$runtime$sarduB;
      (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_4__.validateRobotLiveStartup)(_this2.runtime, util);
      const name = String(args.NAME).trim();
      if (!name || new TextEncoder().encode(name).length > 26 || /[\u0000-\u001f\u007f]/.test(name)) {
        throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_CONFIGURATION');
      }
      if (((_this2$runtime$sarduB = _this2.runtime.sarduBlock) === null || _this2$runtime$sarduB === void 0 || (_this2$runtime$sarduB = _this2$runtime$sarduB.hardwareSelection) === null || _this2$runtime$sarduB === void 0 ? void 0 : _this2$runtime$sarduB.mode) === 'realtime') {
        return (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_1__.renameLiveDevice)(_this2.runtime, name, 'session');
      }
      const transport = _this2._transport();
      if (!transport) return;
      const result = yield transport.runCarWebRequest('/control', "cmd=RobotName&name=".concat(encodeURIComponent(name)));
      if (result.status !== 200) throw new Error(result.body);
    })();
  }
  cameraUrl(args) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      if (!['capture', 'stream', 'controlPage'].includes(args.IMAGE)) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_IMAGE');
      const reply = yield _this3._run([5]);
      if (!reply.length) return '';
      if (reply.length !== 9 || reply[0] > 1) throw new Error('SARDUBLOCK_ESP32_VISION_CAR_INVALID_STATUS');
      if (!reply[0]) return '';
      return "http://".concat(reply.slice(1, 5).join('.')).concat(args.IMAGE === 'stream' ? ':81/stream' : args.IMAGE === 'capture' ? '/capture' : '/');
    })();
  }
}

/***/ })

}]);
//# sourceMappingURL=hardware-sarduEsp32VisionCar.630a85150911e32da94b.js.map
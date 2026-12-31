"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduAlvik"],{

/***/ "./src/lib/sardu-block-alvik-extension.js":
/*!************************************************!*\
  !*** ./src/lib/sardu-block-alvik-extension.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   alvikBooleanReading: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikBooleanReading),
/* harmony export */   alvikDirections: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikDirections),
/* harmony export */   alvikMenuIndex: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex),
/* harmony export */   alvikMessages: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMessages),
/* harmony export */   alvikReaderMenus: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikReaderMenus),
/* harmony export */   alvikReading: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikReading),
/* harmony export */   alvikTextReadings: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikTextReadings),
/* harmony export */   createAlvikFormatter: () => (/* reexport safe */ _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.createAlvikFormatter),
/* harmony export */   "default": () => (/* binding */ SarduBlockAlvikExtension)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-alvik-contract */ "./src/lib/sardu-block-alvik-contract.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



class SarduBlockAlvikExtension {
  constructor(runtime, formatMessage) {
    this.runtime = runtime;
    this.formatMessage = formatMessage;
  }
  getInfo() {
    var _this$runtime$sarduBl;
    const text = key => this.formatMessage({
      id: 'sarduAlvik.' + key,
      default: _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMessages[key][0]
    });
    const selection = (_this$runtime$sarduBl = this.runtime.sarduBlock) === null || _this$runtime$sarduBl === void 0 ? void 0 : _this$runtime$sarduBl.hardwareSelection;
    const hidden = (selection === null || selection === void 0 ? void 0 : selection.robotId) !== 'alvik';
    const block = function block(opcode, blockType) {
      let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      return {
        opcode,
        blockType,
        text: text(opcode),
        tooltip: text(opcode + 'Help'),
        arguments: args,
        hideFromPalette: hidden,
        disableMonitor: true
      };
    };
    const menuArg = menu => ({
      type: 'string',
      menu,
      defaultValue: _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenus[menu][0]
    });
    return {
      id: 'sarduAlvik',
      name: 'Arduino Alvik',
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [block('wheels', 'command', {
        LEFT: {
          type: 'number',
          defaultValue: 20
        },
        RIGHT: {
          type: 'number',
          defaultValue: 20
        }
      }), block('wheelsPercent', 'command', {
        LEFT: {
          type: 'number',
          defaultValue: 30
        },
        RIGHT: {
          type: 'number',
          defaultValue: 30
        }
      }), block('resetEncoder', 'command', {
        SIDE: menuArg('SIDE')
      }), block('stop', 'command'), block('distance', 'reporter', {
        DIRECTION: _objectSpread(_objectSpread({}, menuArg('DIRECTION')), {}, {
          defaultValue: 'center'
        })
      }), ...Object.entries(_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikReaderMenus).map(_ref => {
        let [key, menu] = _ref;
        return block(key, (0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikBooleanReading)(key) ? 'Boolean' : 'reporter', menu ? {
          VALUE: menuArg(menu)
        } : {});
      }), ...Object.keys(_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikTextReadings).map(key => block(key, 'reporter')), block('led', 'command', {
        SIDE: menuArg('SIDE'),
        COLOR: menuArg('LED_COLOR')
      }), block('servo', 'command', {
        PORT: menuArg('SERVO'),
        ANGLE: {
          type: 'number',
          defaultValue: 90
        }
      }), block('illuminator', 'command', {
        STATE: menuArg('STATE')
      }), block('resetPose', 'command')],
      menus: Object.fromEntries(Object.entries(_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenus).map(_ref2 => {
        let [id, values] = _ref2;
        return [id, {
          acceptReporters: false,
          items: values.map(value => ({
            value,
            text: text(value)
          }))
        }];
      }))
    };
  }
  _live() {
    var _this$runtime$sarduBl2;
    if (((_this$runtime$sarduBl2 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl2 === void 0 || (_this$runtime$sarduBl2 = _this$runtime$sarduBl2.hardwareSelection) === null || _this$runtime$sarduBl2 === void 0 ? void 0 : _this$runtime$sarduBl2.mode) !== 'realtime') return null;
    const transport = this.runtime.sarduBlockLiveTransport || this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_ALVIK_NOT_CONNECTED');
    return transport;
  }
  wheels(args) {
    var _this$_live;
    return (_this$_live = this._live()) === null || _this$_live === void 0 ? void 0 : _this$_live.setAlvikWheels(args.LEFT, args.RIGHT);
  }
  wheelsPercent(args) {
    const rpm = value => Math.max(-100, Math.min(100, Number(value))) * 70 / 100;
    return this.wheels({
      LEFT: rpm(args.LEFT),
      RIGHT: rpm(args.RIGHT)
    });
  }
  resetEncoder(args) {
    var _this$_live2;
    return (_this$_live2 = this._live()) === null || _this$_live2 === void 0 ? void 0 : _this$_live2.writeAlvikHardware('resetEncoder', [(0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex)('SIDE', args.SIDE)]);
  }
  stop() {
    var _this$_live3;
    return (_this$_live3 = this._live()) === null || _this$_live3 === void 0 ? void 0 : _this$_live3.stopAlvik();
  }
  distance(args) {
    const direction = _sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikDirections.indexOf(args.DIRECTION);
    const live = this._live();
    return live ? live.readAlvikDistance(direction) : '';
  }
  _read(key, value) {
    var _this = this;
    return _asyncToGenerator(function* () {
      const live = _this._live();
      if (!live) return (0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikBooleanReading)(key) ? false : '';
      const result = yield live.readAlvikHardware(...(0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikReading)(key, value));
      return (0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikBooleanReading)(key) ? result === 1 : result;
    })();
  }
  line(args) {
    return this._read('line', args.VALUE);
  }
  color(args) {
    return this._read('color', args.VALUE);
  }
  acceleration(args) {
    return this._read('acceleration', args.VALUE);
  }
  gyro(args) {
    return this._read('gyro', args.VALUE);
  }
  orientation(args) {
    return this._read('orientation', args.VALUE);
  }
  touch(args) {
    return this._read('touch', args.VALUE);
  }
  wheelSpeed(args) {
    return this._read('wheelSpeed', args.VALUE);
  }
  wheelPosition(args) {
    return this._read('wheelPosition', args.VALUE);
  }
  battery() {
    return this._read('battery');
  }
  charging() {
    return this._read('charging');
  }
  servoPosition(args) {
    return this._read('servoPosition', args.VALUE);
  }
  verticalDistance(args) {
    return this._read('verticalDistance', args.VALUE);
  }
  anyTouch() {
    return this._read('anyTouch');
  }
  shaken() {
    return this._read('shaken');
  }
  lifted() {
    return this._read('lifted');
  }
  pose(args) {
    return this._read('pose', args.VALUE);
  }
  driveSpeed(args) {
    return this._read('driveSpeed', args.VALUE);
  }
  detectedColor() {
    var _this$_live$readAlvik, _this$_live4;
    return (_this$_live$readAlvik = (_this$_live4 = this._live()) === null || _this$_live4 === void 0 ? void 0 : _this$_live4.readAlvikText(_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikTextReadings.detectedColor)) !== null && _this$_live$readAlvik !== void 0 ? _this$_live$readAlvik : '';
  }
  tilt() {
    var _this$_live$readAlvik2, _this$_live5;
    return (_this$_live$readAlvik2 = (_this$_live5 = this._live()) === null || _this$_live5 === void 0 ? void 0 : _this$_live5.readAlvikText(_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikTextReadings.tilt)) !== null && _this$_live$readAlvik2 !== void 0 ? _this$_live$readAlvik2 : '';
  }
  resetPose() {
    var _this$_live6;
    return (_this$_live6 = this._live()) === null || _this$_live6 === void 0 ? void 0 : _this$_live6.writeAlvikHardware('resetPose', []);
  }
  led(args) {
    var _this$_live7;
    return (_this$_live7 = this._live()) === null || _this$_live7 === void 0 ? void 0 : _this$_live7.writeAlvikHardware('led', [(0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex)('SIDE', args.SIDE), (0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex)('LED_COLOR', args.COLOR)]);
  }
  servo(args) {
    var _this$_live8;
    const angle = Number(args.ANGLE);
    if (!Number.isFinite(angle)) throw new Error('Invalid Alvik servo angle');
    return (_this$_live8 = this._live()) === null || _this$_live8 === void 0 ? void 0 : _this$_live8.writeAlvikHardware('servo', [(0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex)('SERVO', args.PORT), Math.trunc(Math.max(0, Math.min(180, angle)))]);
  }
  illuminator(args) {
    var _this$_live9;
    return (_this$_live9 = this._live()) === null || _this$_live9 === void 0 ? void 0 : _this$_live9.writeAlvikHardware('illuminator', [(0,_sardu_block_alvik_contract__WEBPACK_IMPORTED_MODULE_1__.alvikMenuIndex)('STATE', args.STATE)]);
  }
}

/***/ })

}]);
//# sourceMappingURL=hardware-sarduAlvik.de18ab3c76929573fda1.js.map
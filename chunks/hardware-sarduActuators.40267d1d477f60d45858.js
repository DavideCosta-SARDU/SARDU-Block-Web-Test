"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduActuators"],{

/***/ "./src/lib/sardu-block-actuators-extension.js":
/*!****************************************************!*\
  !*** ./src/lib/sardu-block-actuators-extension.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-neopixel-color */ "./src/lib/sardu-block-neopixel-color.js");
/* harmony import */ var _sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-neopixel-startup */ "./src/lib/sardu-block-neopixel-startup.js");
/* harmony import */ var _sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-shared-subscription */ "./src/lib/sardu-block-shared-subscription.js");
/* harmony import */ var _sardu_block_led_pwm__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-led-pwm */ "./src/lib/sardu-block-led-pwm.js");
/* harmony import */ var _sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sardu-block-servo-profile */ "./src/lib/sardu-block-servo-profile.js");
/* harmony import */ var _sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./sardu-block-dc-motor */ "./src/lib/sardu-block-dc-motor.js");
/* harmony import */ var _sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./sardu-block-basic-peripherals */ "./src/lib/sardu-block-basic-peripherals.js");
/* harmony import */ var _sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./sardu-block-kit-peripherals */ "./src/lib/sardu-block-kit-peripherals.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sardu-block-ht16k33 */ "./src/lib/sardu-block-ht16k33.js");
/* harmony import */ var _sardu_block_clock_blocks__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./sardu-block-clock-blocks */ "./src/lib/sardu-block-clock-blocks.js");
/* harmony import */ var _sardu_block_time_source_blocks__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./sardu-block-time-source-blocks */ "./src/lib/sardu-block-time-source-blocks.js");
/* harmony import */ var _sardu_block_time_sources__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./sardu-block-time-sources */ "./src/lib/sardu-block-time-sources.js");
/* harmony import */ var _sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./sardu-block-clock */ "./src/lib/sardu-block-clock.js");
/* harmony import */ var _sardu_block_matrix_presets_json__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./sardu-block-matrix-presets.json */ "./src/lib/sardu-block-matrix-presets.json");
/* harmony import */ var _sardu_block_matrix_geometry__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./sardu-block-matrix-geometry */ "./src/lib/sardu-block-matrix-geometry.js");
/* harmony import */ var _open_modules_firmware_protocol_contract_json__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../open-modules/firmware/protocol-contract.json */ "./open-modules/firmware/protocol-contract.json");
/* harmony import */ var _sardu_block_iort_ssd1306__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./sardu-block-iort-ssd1306 */ "./src/lib/sardu-block-iort-ssd1306.js");
/* harmony import */ var _sardu_block_matrix8x8_images__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./sardu-block-matrix8x8-images */ "./src/lib/sardu-block-matrix8x8-images.js");
/* harmony import */ var _sardu_block_oled_fonts__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./sardu-block-oled-fonts */ "./src/lib/sardu-block-oled-fonts.js");
/* harmony import */ var _sardu_block_pca9685__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./sardu-block-pca9685 */ "./src/lib/sardu-block-pca9685.js");
/* harmony import */ var _sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./sardu-block-pca9685-profile */ "./src/lib/sardu-block-pca9685-profile.js");
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_block_sound_blocks__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./sardu-block-sound-blocks */ "./src/lib/sardu-block-sound-blocks.js");
/* harmony import */ var _sardu_block_sound_playback__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./sardu-block-sound-playback */ "./src/lib/sardu-block-sound-playback.js");
/* harmony import */ var _sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./sardu-block-music-notes */ "./src/lib/sardu-block-music-notes.js");
/* harmony import */ var _sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./sardu-block-microbit-audio-model */ "./src/lib/sardu-block-microbit-audio-model.js");
/* harmony import */ var _sardu_block_gc9a01_live__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./sardu-block-gc9a01-live */ "./src/lib/sardu-block-gc9a01-live.js");
/* harmony import */ var _sardu_block_gc9a01__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./sardu-block-gc9a01 */ "./src/lib/sardu-block-gc9a01.js");
/* harmony import */ var _sardu_block_gc9a01_artwork__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./sardu-block-gc9a01-artwork */ "./src/lib/sardu-block-gc9a01-artwork.js");
/* harmony import */ var _sardu_block_gc9a01_blocks__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./sardu-block-gc9a01-blocks */ "./src/lib/sardu-block-gc9a01-blocks.js");
/* harmony import */ var _sardu_block_st7735_blocks__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./sardu-block-st7735-blocks */ "./src/lib/sardu-block-st7735-blocks.js");
/* harmony import */ var _clock_models_sardu_block_watch_placement__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-placement */ "./src/lib/clock-models/sardu-block-watch-placement.js");
/* harmony import */ var _clock_models_sardu_block_watch_blocks__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-blocks */ "./src/lib/clock-models/sardu-block-watch-blocks.js");
/* harmony import */ var _clock_models_sardu_block_watch_profiles__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-profiles */ "./src/lib/clock-models/sardu-block-watch-profiles.js");
/* harmony import */ var _clock_models_sardu_block_watch_catalog__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-catalog */ "./src/lib/clock-models/sardu-block-watch-catalog.js");
/* harmony import */ var _sardu_block_display_profiles__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./sardu-block-display-profiles */ "./src/lib/sardu-block-display-profiles.js");
/* harmony import */ var _clock_models_sardu_block_watch_loading__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-loading */ "./src/lib/clock-models/sardu-block-watch-loading.js");
/* harmony import */ var _clock_models_sardu_block_watch_raster__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./clock-models/sardu-block-watch-raster */ "./src/lib/clock-models/sardu-block-watch-raster.js");
/* harmony import */ var _clock_models_sardu_block_tft_frame_writer__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./clock-models/sardu-block-tft-frame-writer */ "./src/lib/clock-models/sardu-block-tft-frame-writer.js");
/* harmony import */ var _sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./sardu-block-lcd */ "./src/lib/sardu-block-lcd.js");
/* harmony import */ var _sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./sardu-block-display-catalog */ "./src/lib/sardu-block-display-catalog.js");
/* harmony import */ var _sardu_block_oled_instruments__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./sardu-block-oled-instruments */ "./src/lib/sardu-block-oled-instruments.js");
/* harmony import */ var _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ./sardu-block-component-defaults */ "./src/lib/sardu-block-component-defaults.js");
const _excluded = ["PIN", "STOP_PIN"];
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.













































const ArgumentType = {
  STRING: 'string',
  NUMBER: 'number',
  MATRIX_8X16: 'matrix8x16'
};
const BlockType = {
  COMMAND: 'command',
  REPORTER: 'reporter'
};

// Break after a complete group of inputs, keeping the translated labels and input IDs.
const displayRowEnds = {
  printOledAt: ['TEXT'],
  printSh1106At: ['TEXT'],
  carrierDisplayText: ['TEXT'],
  drawOledLine: ['Y0'],
  drawSh1106Line: ['Y0'],
  drawOledRect: ['Y'],
  fillOledRect: ['Y'],
  drawSh1106Rect: ['Y'],
  fillSh1106Rect: ['Y'],
  drawOledRoundRect: ['Y'],
  fillOledRoundRect: ['Y'],
  drawSh1106RoundRect: ['Y'],
  fillSh1106RoundRect: ['Y'],
  drawOledTriangle: ['Y0', 'Y1'],
  fillOledTriangle: ['Y0', 'Y1'],
  drawSh1106Triangle: ['Y0', 'Y1'],
  fillSh1106Triangle: ['Y0', 'Y1'],
  drawOledImage: ['IMAGE'],
  drawSh1106Image: ['IMAGE'],
  carrierDrawImage: ['IMAGE'],
  drawOledInstrument: ['MAX'],
  drawSh1106Instrument: ['MAX'],
  carrierDrawInstrument: ['MAX'],
  initializeGc9a01: ['RST'],
  printGc9a01At: ['TEXT'],
  printGc9a01Centered: ['TEXT'],
  drawGc9a01Line: ['Y'],
  drawGc9a01Rect: ['HEIGHT'],
  drawGc9a01Image: ['IMAGE'],
  drawGc9a01Instrument: ['MAX'],
  setNeoPixelHsv: ['PIXEL'],
  fillNeoPixelHsv: ['LAST'],
  configureNeoPixelMatrix: ['MODULES_Y', 'PATH'],
  drawNeoPixelMatrixLine: ['Y1'],
  drawNeoPixelMatrixRect: ['HEIGHT'],
  fillNeoPixelMatrixRect: ['HEIGHT'],
  drawNeoPixelMatrixCircle: ['RADIUS'],
  fillNeoPixelMatrixCircle: ['RADIUS'],
  drawNeoPixelMatrixIcon: ['Y', 'BLUE'],
  drawNeoPixelMatrixBitmap: ['Y'],
  printNeoPixelMatrixText: ['Y', 'ALIGN'],
  printNeoPixelMatrixGradientText: ['Y', 'SIZE'],
  printNeoPixelMatrixHslGradientText: ['Y', 'SIZE'],
  printNeoPixelMatrixBrightnessGradientText: ['Y', 'SIZE'],
  scrollNeoPixelMatrixText: ['Y', 'COMPOSE'],
  runNeoPixelMatrixEffect: ['BRIGHTNESS', 'INTERVAL']
};
const layoutDisplayBlock = block => {
  var _block$opcode;
  const rowEnds = displayRowEnds[(_block$opcode = block.opcode) === null || _block$opcode === void 0 ? void 0 : _block$opcode.replace('St7735', 'Gc9a01')];
  if (!rowEnds) return block;
  const rows = [];
  let remaining = block.text;
  for (const argument of rowEnds) {
    const marker = "[".concat(argument, "]");
    const index = remaining.indexOf(marker);
    if (index < 0 || !remaining.slice(index + marker.length).trim()) return block;
    const end = index + marker.length;
    rows.push(remaining.slice(0, end).trim());
    remaining = remaining.slice(end);
  }
  return _objectSpread(_objectSpread({}, block), {}, {
    text: [...rows, remaining.trim()]
  });
};
class Scratch3SarduActuators {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
    this.sounds = new _sardu_block_sound_playback__WEBPACK_IMPORTED_MODULE_25__["default"]();
    (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.registerBasicStartupBlocks)(this, 'sarduActuators');
    this.neoPixelMatrixConfigurations = new Map();
    this.ht8Configurations = new Map();
    this.max8Configurations = new Map();
    this.neoPixelMatrixScrollTokens = new Map();
    this.neoPixelMatrixScrollQueues = new Map();
    this.pendingWaits = new Map();
    this.directServoProfiles = new Map();
    this.operationEpoch = 0;
    this.clockWatches = new Map();
    this.clockDisplayEpochs = new Map();
    this.clockRefreshTimer = null;
    this.clockRefreshRunning = false;
    this.timeSources = new _sardu_block_time_sources__WEBPACK_IMPORTED_MODULE_13__["default"](runtime, () => this._clock(), this.formatMessage);
    this.pca9685 = new _sardu_block_pca9685__WEBPACK_IMPORTED_MODULE_21__["default"](() => this.runtime.sarduEduLiveTransport);
    this.gc9a01 = new _sardu_block_gc9a01_live__WEBPACK_IMPORTED_MODULE_28__["default"](() => this.runtime.sarduEduLiveTransport);
    // Use the common graphics implementation while retaining independent block identities.
    for (const name of Object.getOwnPropertyNames(Object.getPrototypeOf(this))) {
      if (name.includes('Gc9a01') || name === 'gc9a01Color') this[(0,_sardu_block_st7735_blocks__WEBPACK_IMPORTED_MODULE_32__.st7735Opcode)(name)] = this[name].bind(this);
      if ((0,_sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__.isConfiguredNeoPixelOperation)(name)) {
        const operation = this[name].bind(this);
        this[name] = (args, util) => {
          var _this$runtime$sarduEd, _util$target, _util$thread;
          if (args.PIN !== undefined || ((_this$runtime$sarduEd = this.runtime.sarduEdu) === null || _this$runtime$sarduEd === void 0 || (_this$runtime$sarduEd = _this$runtime$sarduEd.hardwareSelection) === null || _this$runtime$sarduEd === void 0 ? void 0 : _this$runtime$sarduEd.mode) !== 'realtime') {
            return operation(args, util);
          }
          const block = args.mutation ? {
            opcode: name,
            mutation: args.mutation
          } : util === null || util === void 0 || (_util$target = util.target) === null || _util$target === void 0 ? void 0 : _util$target.blocks.getBlock((_util$thread = util.thread) === null || _util$thread === void 0 ? void 0 : _util$thread.peekStack());
          const fields = (0,_sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__.neoPixelStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
          return operation(_objectSpread(_objectSpread({}, args), fields), util);
        };
      }
    }
    this.watchProfiles = new _clock_models_sardu_block_watch_profiles__WEBPACK_IMPORTED_MODULE_35__["default"]();
    this.liveSetupReset = null;
    this.carrierFrameWriter = null;
    this.carrierFrameTransport = null;
    this.pcaServoProfiles = new Map();
    this.pcaAddressOwners = new Map();
    (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__.subscribeSharedEvent)(runtime, 'PROJECT_STOP_ALL', () => this.cancelPendingOperations());
    runtime.on('SARDU_BLOCK_LIVE_SETUP_STARTED', familyId => {
      var _ref;
      if (familyId !== ((_ref = runtime.sarduBlock || runtime.sarduEdu) === null || _ref === void 0 ? void 0 : _ref.activeFamilyId)) return;
      this.cancelPendingOperations();
      const transport = runtime.sarduEduLiveTransport;
      if (transport !== null && transport !== void 0 && transport.connected && typeof transport.stop === 'function') {
        this.liveSetupReset = Promise.resolve(transport.stop());
        // The next initialization awaits this same reset and presents a failure through the normal VM path.
        this.liveSetupReset.catch(() => {});
      }
    });
  }
  _wait(milliseconds, epoch) {
    if (epoch !== this.operationEpoch) return Promise.resolve();
    return new Promise(resolve => {
      const timer = setTimeout(() => {
        this.pendingWaits.delete(timer);
        resolve();
      }, milliseconds);
      this.pendingWaits.set(timer, resolve);
    });
  }
  cancelPendingOperations() {
    var _this$carrierFrameWri;
    this.sounds.cancelAll();
    this.directServoProfiles.clear();
    this.ht8Configurations.clear();
    this.max8Configurations.clear();
    this.liveSetupReset = null;
    this.timeSources.cancel();
    this._cancelClockRefresh();
    this.clock = null;
    this.operationEpoch++;
    this.pca9685.cancel();
    this.gc9a01.cancel();
    this.watchProfiles.clear();
    (_this$carrierFrameWri = this.carrierFrameWriter) === null || _this$carrierFrameWri === void 0 || _this$carrierFrameWri.invalidate();
    this.carrierFrameWriter = null;
    this.carrierFrameTransport = null;
    this.pcaServoProfiles.clear();
    this.pcaAddressOwners.clear();
    for (const [pin, token] of this.neoPixelMatrixScrollTokens) {
      this.neoPixelMatrixScrollTokens.set(pin, token + 1);
    }
    for (const [timer, resolve] of this.pendingWaits) {
      clearTimeout(timer);
      resolve();
    }
    this.pendingWaits.clear();
  }
  getInfo() {
    var _this$runtime, _selection$busPins, _getBoard, _selection$digitalOut, _selection$componentI, _selection$componentI2, _selection$componentI3, _selection$componentI4, _selection$componentI5, _selection$componentI7, _selection$boardId, _selection$componentI8, _selection$pwmPins, _servoPreset, _servoPreset2, _servoPreset3, _servoPreset4, _selection$componentI17, _selection$busPins2, _selection$busPins3;
    const formatMessage = this.formatMessage;
    const selection = (_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 ? void 0 : _this$runtime.hardwareSelection;
    const sound = (0,_sardu_block_sound_blocks__WEBPACK_IMPORTED_MODULE_24__.soundBlockInfo)(selection, formatMessage);
    const dcMotor = (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.dcMotorBlockInfo)(selection, formatMessage);
    const hBridge = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.hBridgeInfo)(selection, formatMessage);
    const kit = (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.kitPeripheralInfo)(selection, formatMessage, 'sarduActuators');
    const ht8 = (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.ht8Info)(selection, formatMessage);
    const i2cPins = (selection === null || selection === void 0 || (_selection$busPins = selection.busPins) === null || _selection$busPins === void 0 ? void 0 : _selection$busPins.i2c) || ((_getBoard = (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_9__.getBoard)(selection === null || selection === void 0 ? void 0 : selection.boardId)) === null || _getBoard === void 0 || (_getBoard = _getBoard.buses.find(bus => bus.type === 'i2c')) === null || _getBoard === void 0 ? void 0 : _getBoard.signals) || {};
    const microbit = ['microbit-more', 'sardu-block-microbit'].includes(selection === null || selection === void 0 ? void 0 : selection.backendId);
    const pins = selection !== null && selection !== void 0 && (_selection$digitalOut = selection.digitalOutputPins) !== null && _selection$digitalOut !== void 0 && _selection$digitalOut.length ? selection.digitalOutputPins : ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
    const neoPixelUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI = selection.componentIds) !== null && _selection$componentI !== void 0 && _selection$componentI.includes('neopixel'));
    const neoPixelMatrixUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI2 = selection.componentIds) !== null && _selection$componentI2 !== void 0 && _selection$componentI2.includes('neopixel-matrix'));
    const displayUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI3 = selection.componentIds) !== null && _selection$componentI3 !== void 0 && _selection$componentI3.includes('lcd-i2c'));
    const oledUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI4 = selection.componentIds) !== null && _selection$componentI4 !== void 0 && _selection$componentI4.includes('oled-ssd1306'));
    const sh1106Unavailable = !(selection !== null && selection !== void 0 && (_selection$componentI5 = selection.componentIds) !== null && _selection$componentI5 !== void 0 && _selection$componentI5.includes('oled-sh1106'));
    const carrierUnavailable = !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
      var _selection$componentI6;
      return selection === null || selection === void 0 || (_selection$componentI6 = selection.componentIds) === null || _selection$componentI6 === void 0 ? void 0 : _selection$componentI6.includes(id);
    });
    const matrix8x16Unavailable = !(selection !== null && selection !== void 0 && (_selection$componentI7 = selection.componentIds) !== null && _selection$componentI7 !== void 0 && _selection$componentI7.includes('matrix-8x16'));
    const customI2cUnavailable = displayUnavailable || !(selection !== null && selection !== void 0 && (_selection$boardId = selection.boardId) !== null && _selection$boardId !== void 0 && _selection$boardId.startsWith('esp32-'));
    const ledUnavailable = !(selection !== null && selection !== void 0 && (_selection$componentI8 = selection.componentIds) !== null && _selection$componentI8 !== void 0 && _selection$componentI8.includes('led'));
    const pwmPins = selection !== null && selection !== void 0 && (_selection$pwmPins = selection.pwmPins) !== null && _selection$pwmPins !== void 0 && _selection$pwmPins.length ? selection.pwmPins : ['3', '5', '6', '9', '10', '11'];
    const neoOperation = definition => {
      if (!(0,_sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__.isConfiguredNeoPixelOperation)(definition.opcode)) return definition;
      const _definition$arguments = definition.arguments,
        {
          PIN,
          STOP_PIN
        } = _definition$arguments,
        args = _objectWithoutProperties(_definition$arguments, _excluded);
      const withoutPins = text => text.replace(/ (?:sul |on )?pin \[PIN\]/g, '').replace(/ (?:stop button pin|pin pulsante stop) \[STOP_PIN\]/g, '');
      return _objectSpread(_objectSpread({}, definition), {}, {
        text: withoutPins(definition.text),
        tooltip: withoutPins(definition.tooltip),
        arguments: args
      });
    };
    const neoBlock = function neoBlock(opcode, text, args) {
      let legacy = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
      return neoOperation({
        opcode,
        text: formatMessage({
          id: "sarduActuators.".concat(opcode),
          default: text,
          description: "NeoPixel ".concat(opcode, " block")
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: neoPixelUnavailable || legacy,
        tooltip: formatMessage({
          id: "sarduActuators.".concat(opcode, ".tooltip"),
          default: text,
          description: "NeoPixel ".concat(opcode, " tooltip")
        }),
        arguments: args
      });
    };
    const neoMatrixBlock = (opcode, text, args) => neoOperation({
      opcode,
      text: formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: text,
        description: "NeoPixel matrix ".concat(opcode, " block")
      }),
      blockType: BlockType.COMMAND,
      hideFromPalette: neoPixelMatrixUnavailable,
      tooltip: formatMessage({
        id: "sarduActuators.".concat(opcode, ".tooltip"),
        default: text,
        description: "NeoPixel matrix ".concat(opcode, " tooltip")
      }),
      arguments: args
    });
    const neoMatrixReporter = (opcode, text) => neoOperation({
      opcode,
      text: formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: text,
        description: "NeoPixel matrix ".concat(opcode, " reporter")
      }),
      blockType: BlockType.REPORTER,
      disableMonitor: true,
      hideFromPalette: neoPixelMatrixUnavailable,
      tooltip: formatMessage({
        id: "sarduActuators.".concat(opcode, ".tooltip"),
        default: text,
        description: "NeoPixel matrix ".concat(opcode, " tooltip")
      }),
      arguments: {
        PIN: pinArg
      }
    });
    const pinArg = {
      type: ArgumentType.STRING,
      menu: 'DIGITAL_PIN',
      defaultValue: microbit ? '1' : '6'
    };
    const neoColorArg = {
      type: ArgumentType.STRING,
      menu: 'NEO_COLOR',
      defaultValue: _sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_1__.NEO_PIXEL_COLORS[0].value
    };
    const stopButtonPinArg = {
      type: ArgumentType.STRING,
      menu: 'DIGITAL_PIN',
      defaultValue: '2'
    };
    const numberArg = defaultValue => ({
      type: ArgumentType.NUMBER,
      defaultValue
    });
    const servoPin = {
      type: ArgumentType.STRING,
      menu: 'SERVO_PIN',
      defaultValue: (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'xrp' ? '16' : microbit ? '1' : '9'
    };
    const servoBlock = function servoBlock(opcode, text, args) {
      var _selection$componentI9;
      let blockType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : BlockType.COMMAND;
      let hidden = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
      return {
        opcode,
        text: formatMessage({
          id: "sarduActuators.".concat(opcode),
          default: text
        }),
        tooltip: formatMessage({
          id: "sarduActuators.".concat(opcode, ".tooltip"),
          default: text
        }),
        blockType,
        arguments: args,
        disableMonitor: true,
        hideFromPalette: hidden || !(selection !== null && selection !== void 0 && (_selection$componentI9 = selection.componentIds) !== null && _selection$componentI9 !== void 0 && _selection$componentI9.includes('servo'))
      };
    };
    const instrumentArgs = () => ({
      INSTRUMENT: {
        type: ArgumentType.STRING,
        menu: 'OLED_INSTRUMENT',
        defaultValue: 'velocita'
      },
      VALUE: numberArg(0),
      MIN: numberArg(0),
      MAX: numberArg(100),
      SIZE: {
        type: ArgumentType.STRING,
        menu: 'OLED_INSTRUMENT_SIZE',
        defaultValue: '32'
      },
      X: numberArg(0),
      Y: numberArg(0)
    });
    const lcdBlock = (opcode, text, args) => ({
      opcode,
      text: formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: text
      }),
      tooltip: formatMessage({
        id: "sarduActuators.".concat(opcode, ".tooltip"),
        default: text
      }),
      blockType: BlockType.COMMAND,
      hideFromPalette: displayUnavailable,
      arguments: args
    });
    const positionedTextArgs = {
      SIZE: {
        type: ArgumentType.STRING,
        menu: 'OLED_TEXT_SIZE',
        defaultValue: '1'
      },
      COLOR: {
        type: ArgumentType.STRING,
        menu: 'OLED_COLOR',
        defaultValue: 'WHITE'
      },
      BACKGROUND: {
        type: ArgumentType.STRING,
        menu: 'OLED_COLOR',
        defaultValue: 'BLACK'
      },
      X: numberArg(0),
      Y: numberArg(0),
      TEXT: {
        type: ArgumentType.STRING,
        defaultValue: 'Hello SARDU-Block'
      },
      ENDING: {
        type: ArgumentType.STRING,
        menu: 'OLED_PRINT_ENDING',
        defaultValue: 'NEWLINE'
      }
    };
    const oledBlock = function oledBlock(opcode, defaultText) {
      let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      const text = formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: defaultText,
        description: "OLED ".concat(opcode, " block and tooltip")
      });
      return {
        opcode,
        text,
        blockType: BlockType.COMMAND,
        hideFromPalette: oledUnavailable,
        tooltip: opcode === 'drawOledInstrument' ? formatMessage({
          id: 'sarduActuators.instrument.tooltip',
          default: text
        }) : opcode === 'drawOledLogo' ? formatMessage({
          id: 'sarduActuators.drawOledLogo.tooltip',
          default: 'Draws the logo at its original size from the current cursor. Use a 128x64 OLED and cursor (0,0) to show it completely.',
          description: 'OLED logo display guidance'
        }) : opcode.endsWith('DisplayMode') ? formatMessage({
          id: 'sarduActuators.displayMode.tooltip',
          default: 'Normal: white pixels on black. Inverted: swaps black and white across the entire display without changing its drawing buffer.',
          description: 'OLED display inversion tooltip'
        }) : /^(type|scroll)/.test(opcode) ? formatMessage({
          id: "sarduActuators.".concat(opcode, ".tooltip"),
          default: text
        }) : text,
        arguments: args
      };
    };
    const sh1106Block = function sh1106Block(opcode, defaultText) {
      let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      const text = formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: defaultText,
        description: "SH1106 ".concat(opcode, " block and tooltip")
      });
      return {
        opcode,
        text,
        blockType: BlockType.COMMAND,
        hideFromPalette: sh1106Unavailable,
        tooltip: opcode === 'drawSh1106Instrument' ? formatMessage({
          id: 'sarduActuators.instrument.tooltip',
          default: text
        }) : opcode === 'drawSh1106Logo' ? formatMessage({
          id: 'sarduActuators.drawSh1106Logo.tooltip',
          default: 'Draws the logo at its original size from the current cursor. Use cursor (0,0) to show it completely.',
          description: 'SH1106 logo display guidance'
        }) : opcode.endsWith('DisplayMode') ? formatMessage({
          id: 'sarduActuators.displayMode.tooltip',
          default: 'Normal: white pixels on black. Inverted: swaps black and white across the entire display without changing its drawing buffer.',
          description: 'OLED display inversion tooltip'
        }) : /^(type|scroll)/.test(opcode) ? formatMessage({
          id: "sarduActuators.".concat(opcode, ".tooltip"),
          default: text
        }) : text,
        arguments: args
      };
    };
    const matrix8x16Block = function matrix8x16Block(opcode, defaultText) {
      let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      const text = formatMessage({
        id: "sarduActuators.".concat(opcode),
        default: defaultText,
        description: "Adafruit 8x16 LED matrix ".concat(opcode, " block and tooltip")
      });
      return {
        opcode,
        text,
        blockType: BlockType.COMMAND,
        hideFromPalette: matrix8x16Unavailable,
        tooltip: opcode === 'initializeMatrix8x16' ? formatMessage({
          id: 'sarduActuators.initializeMatrix8x16.tooltip',
          default: 'Rotates the whole matrix using Adafruit orientation: 0 and 2 give an 8x16 area; 1 and 3 give a 16x8 area. The editor and previews use the same coordinate system.',
          description: 'Explains independent segment rotation on the 16x8 matrix'
        }) : opcode === 'showMatrix8x16Expression' ? formatMessage({
          id: 'sarduActuators.showMatrix8x16Expression.tooltip',
          default: 'Shows the selected complete expression on both 8x8 segments.',
          description: 'Paired expression display tooltip'
        }) : opcode === 'showMatrix8x16Segments' ? formatMessage({
          id: 'sarduActuators.showMatrix8x16Segments.tooltip',
          default: 'Selects a drawing independently for each 8x8 segment. Left-eye and right-eye variants preserve the distinct drawings of a complete expression.',
          description: 'Independent eye selection tooltip'
        }) : opcode === 'clearMatrix8x16' ? formatMessage({
          id: 'sarduActuators.clearMatrix8x16.tooltip',
          default: 'Turns off all matrix pixels and updates the display. The address and whole-matrix rotation remain configured.',
          description: 'Matrix clear tooltip'
        }) : text,
        arguments: args
      };
    };
    const matrixExpressionMenu = [{
      value: 'EYES',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.EYES',
        default: 'Eyes',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'EYES1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.EYES1',
        default: 'Eyes 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'EYES2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.EYES2',
        default: 'Eyes 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'HAPPY1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.HAPPY1',
        default: 'Happy 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'HAPPY2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.HAPPY2',
        default: 'Happy 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'HAPPY3',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.HAPPY3',
        default: 'Happy 3',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'HAPPY4',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.HAPPY4',
        default: 'Happy 4',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'SAD1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.SAD1',
        default: 'Sad 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'SAD2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.SAD2',
        default: 'Sad 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'SAD3',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.SAD3',
        default: 'Sad 3',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'ANGRY1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.ANGRY1',
        default: 'Angry 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'ANGRY2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.ANGRY2',
        default: 'Angry 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'LOVE1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.LOVE1',
        default: 'Love 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'LOVE2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.LOVE2',
        default: 'Love 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'SLEEP1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.SLEEP1',
        default: 'Sleepy 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'SLEEP2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.SLEEP2',
        default: 'Sleepy 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'CONFUSED',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.CONFUSED',
        default: 'Confused',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'DIZZY1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.DIZZY1',
        default: 'Dizzy 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'DIZZY2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.DIZZY2',
        default: 'Dizzy 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'WAVE1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.WAVE1',
        default: 'Wave 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'WAVE2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.WAVE2',
        default: 'Wave 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'WAVE3',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.WAVE3',
        default: 'Wave 3',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'MAGIC1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.MAGIC1',
        default: 'Magic 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'MAGIC2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.MAGIC2',
        default: 'Magic 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'MAGIC3',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.MAGIC3',
        default: 'Magic 3',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'FAIL',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.FAIL',
        default: 'Failure',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'FRETFUL1',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.FRETFUL1',
        default: 'Worried 1',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'FRETFUL2',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.FRETFUL2',
        default: 'Worried 2',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'FRETFUL3',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.FRETFUL3',
        default: 'Worried 3',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'CROSSES_SMALL',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.CROSSES_SMALL',
        default: 'Small crosses',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'CROSSES_LARGE',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.CROSSES_LARGE',
        default: 'Large crosses',
        description: 'Paired matrix expression'
      })
    }, {
      value: 'FULL',
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.expression.FULL',
        default: 'All pixels on',
        description: 'Paired matrix expression'
      })
    }];
    const matrixSegmentMenu = matrixExpressionMenu.filter(item => item.value !== 'EYES').flatMap(_ref2 => {
      let {
        value,
        text
      } = _ref2;
      const rows = _sardu_block_matrix_presets_json__WEBPACK_IMPORTED_MODULE_15__.expressions[value];
      if (rows.slice(0, 8).join('') === rows.slice(8).join('')) return [{
        value,
        text
      }];
      return ['LEFT', 'RIGHT'].map(side => ({
        value: "".concat(value, "_").concat(side),
        text: formatMessage({
          id: 'sarduActuators.matrix8x16.segmentVariant',
          default: '{expression} — {side}',
          description: 'Identifies each distinct eye of a paired matrix expression'
        }, {
          expression: text,
          side: side === 'LEFT' ? formatMessage({
            id: 'sarduActuators.matrix8x16.leftEye',
            default: 'left eye',
            description: 'Left-eye variant'
          }) : formatMessage({
            id: 'sarduActuators.matrix8x16.rightEye',
            default: 'right eye',
            description: 'Right-eye variant'
          })
        })
      }));
    });
    const oledImageMenu = Object.entries(_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.OLED_ICONS).map(_ref3 => {
      let [value, entry] = _ref3;
      return {
        text: formatMessage({
          id: "sarduActuators.image.".concat(value.toLowerCase()),
          default: entry.en,
          description: 'OLED image name'
        }),
        value
      };
    });
    const categoryMenu = names => names.map(value => ({
      value,
      text: formatMessage({
        id: "sarduActuators.imageCategory.".concat(value),
        default: _sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.DISPLAY_CATEGORIES[value].en,
        description: 'Display image category'
      })
    }));
    const matrixIconMenu = [{
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.eyes',
        default: 'Eyes'
      }),
      value: 'EYES'
    }, ...matrixSegmentMenu.filter(item => !['CROSSES_SMALL', 'CROSSES_LARGE', 'FULL'].some(value => item.value.startsWith(value))), {
      text: formatMessage({
        id: 'sarduActuators.image.happy',
        default: 'Happy face'
      }),
      value: 'HAPPY'
    }, {
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.faceSmile',
        default: 'Smiling face (outline)'
      }),
      value: 'FACE_SMILE'
    }, {
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.faceNeutral',
        default: 'Neutral face (outline)'
      }),
      value: 'FACE_NEUTRAL'
    }, {
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.faceSad',
        default: 'Sad face (outline)'
      }),
      value: 'FACE_SAD'
    }, {
      text: formatMessage({
        id: 'sarduActuators.image.heart',
        default: 'Heart'
      }),
      value: 'HEART'
    }, {
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.heartOutline',
        default: 'Heart (outline)'
      }),
      value: 'HEART_OUTLINE'
    }, ...matrixSegmentMenu.filter(item => ['CROSSES_SMALL', 'CROSSES_LARGE', 'FULL'].some(value => item.value.startsWith(value))), {
      text: formatMessage({
        id: 'sarduActuators.matrix8x16.image.blank',
        default: 'Blank'
      }),
      value: 'BLANK'
    }];
    const info = (0,_sardu_block_time_source_blocks__WEBPACK_IMPORTED_MODULE_12__.withTimeSourceBlocks)((0,_sardu_block_st7735_blocks__WEBPACK_IMPORTED_MODULE_32__.withSt7735Blocks)((0,_clock_models_sardu_block_watch_blocks__WEBPACK_IMPORTED_MODULE_34__.withWatchBlocks)((0,_sardu_block_clock_blocks__WEBPACK_IMPORTED_MODULE_11__.withClockBlocks)((0,_sardu_block_gc9a01_blocks__WEBPACK_IMPORTED_MODULE_31__.withGc9a01Blocks)({
      id: 'sarduActuators',
      customFieldTypes: {
        matrix8x8: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockMatrix: {
              columns: 8,
              rows: 8
            }
          }
        },
        matrix8x16: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockMatrix: {
              columns: 8,
              rows: 16
            }
          }
        },
        matrix5x8: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockMatrix: {
              columns: 5,
              rows: 8
            }
          }
        },
        microbitMelody: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockAudio: 'melody'
          }
        },
        musicNote: {
          output: 'String',
          outputShape: 2,
          implementation: {
            sarduBlockAudio: 'note'
          }
        }
      },
      name: formatMessage({
        id: 'sarduActuators.name',
        default: 'Actuators',
        description: 'SARDU-Block actuators block category'
      }),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.withBasicStartupBlocks)('sarduActuators', [...[['pca9685ConfigureServos', 'configure PCA9685 servos I2C [ADDRESS]', {
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'PCA9685_ADDRESS',
          defaultValue: '0x40'
        }
      }], ['pca9685ConfigureCustom', ['configure custom PCA9685', 'I2C address [ADDRESS]', 'frequency [FREQUENCY] Hz', 'oscillator [OSCILLATOR] Hz', 'minimum pulse [MIN] µs', 'maximum pulse [MAX] µs'], {
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'PCA9685_ADDRESS',
          defaultValue: '0x40'
        },
        FREQUENCY: numberArg(_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.PCA9685_SERVO_PRESET.FREQUENCY),
        OSCILLATOR: numberArg(_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.PCA9685_SERVO_PRESET.OSCILLATOR),
        MIN: numberArg(_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.PCA9685_SERVO_PRESET.MIN),
        MAX: numberArg(_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.PCA9685_SERVO_PRESET.MAX)
      }], ['pca9685MoveServo', 'PCA9685 motor [CHANNEL] to [ANGLE] degrees', {
        CHANNEL: {
          type: ArgumentType.STRING,
          menu: 'PCA9685_CHANNEL',
          defaultValue: '0'
        },
        ANGLE: numberArg(90)
      }], ['pca9685StopServo', 'PCA9685 turn off motor [CHANNEL]', {
        CHANNEL: {
          type: ArgumentType.STRING,
          menu: 'PCA9685_CHANNEL',
          defaultValue: '0'
        }
      }]].map(_ref4 => {
        var _selection$componentI10;
        let [opcode, text, args] = _ref4;
        return {
          opcode,
          text: Array.isArray(text) ? text.map((line, index) => formatMessage({
            id: "sarduActuators.".concat(opcode, ".").concat(index),
            default: line
          })) : formatMessage({
            id: "sarduActuators.".concat(opcode),
            default: text
          }),
          tooltip: formatMessage({
            id: "sarduActuators.".concat(opcode, ".tooltip"),
            default: Array.isArray(text) ? text.join(' ') : text
          }),
          blockType: BlockType.COMMAND,
          hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI10 = selection.componentIds) !== null && _selection$componentI10 !== void 0 && _selection$componentI10.includes('pca9685')),
          arguments: args
        };
      }), ...[['pca9685Initialize', 'initialize PCA9685 I2C [ADDRESS] frequency [FREQUENCY] Hz', {
        ADDRESS: numberArg(64),
        FREQUENCY: numberArg(50)
      }], ['pca9685Servo', 'PCA9685 I2C [ADDRESS] channel [CHANNEL] servo [ANGLE] degrees pulse [MIN] to [MAX] µs', {
        ADDRESS: numberArg(64),
        CHANNEL: numberArg(0),
        ANGLE: numberArg(90),
        MIN: numberArg(1000),
        MAX: numberArg(2000)
      }], ['pca9685Pwm', 'PCA9685 I2C [ADDRESS] channel [CHANNEL] PWM [TICKS] (0–4096)', {
        ADDRESS: numberArg(64),
        CHANNEL: numberArg(0),
        TICKS: numberArg(2048)
      }], ['pca9685Off', 'PCA9685 I2C [ADDRESS] turn off channel [CHANNEL]', {
        ADDRESS: numberArg(64),
        CHANNEL: numberArg(0)
      }]].map(_ref5 => {
        let [opcode, text, args] = _ref5;
        return {
          opcode,
          text: formatMessage({
            id: "sarduActuators.".concat(opcode),
            default: text
          }),
          tooltip: formatMessage({
            id: "sarduActuators.".concat(opcode, ".tooltip"),
            default: text
          }),
          blockType: BlockType.COMMAND,
          hideFromPalette: true,
          arguments: args
        };
      }), {
        opcode: 'carrierDrawImage',
        text: formatMessage({
          id: 'sarduActuators.carrierDrawImage',
          default: 'Carrier image [CATEGORY] [IMAGE] size [SCALE] x [X] y [Y]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: carrierUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.carrierDrawImage.tooltip',
          default: 'Draws the original image in white on black at the selected coordinates.'
        }),
        arguments: {
          CATEGORY: {
            type: ArgumentType.STRING,
            menu: 'OLED_IMAGE_CATEGORY',
            defaultValue: 'ROBOTICS'
          },
          IMAGE: {
            type: ArgumentType.STRING,
            menu: 'OLED_IMAGE',
            defaultValue: 'robotica_robot'
          },
          SCALE: {
            type: ArgumentType.STRING,
            menu: 'OLED_IMAGE_SCALE',
            defaultValue: '32'
          },
          X: numberArg(104),
          Y: numberArg(104)
        }
      }, {
        opcode: 'carrierDrawInstrument',
        text: formatMessage({
          id: 'sarduActuators.carrierDrawInstrument',
          default: 'Carrier instrument [INSTRUMENT] value [VALUE] minimum [MIN] maximum [MAX] size [SIZE] x [X] y [Y]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: carrierUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.carrierDrawInstrument.tooltip',
          default: 'Draws the dial and needle immediately within its own rectangle, using the selected value range. Add units with text blocks.'
        }),
        arguments: _objectSpread(_objectSpread({}, instrumentArgs()), {}, {
          X: numberArg(104),
          Y: numberArg(104)
        })
      }, {
        opcode: 'carrierDisplayText',
        text: formatMessage({
          id: 'sarduActuators.carrierDisplayText',
          default: 'Carrier display text [TEXT] at x [X] y [Y]',
          description: 'Print text on the MKR IoT Carrier display'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI11;
          return selection === null || selection === void 0 || (_selection$componentI11 = selection.componentIds) === null || _selection$componentI11 === void 0 ? void 0 : _selection$componentI11.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierDisplayText.tooltip',
          default: 'Writes text at the selected display coordinates.',
          description: 'Tooltip for writing text on the Carrier display'
        }),
        arguments: {
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: 'Ciao'
          },
          X: {
            type: ArgumentType.NUMBER,
            defaultValue: 0
          },
          Y: {
            type: ArgumentType.NUMBER,
            defaultValue: 0
          }
        }
      }, {
        opcode: 'carrierClearDisplay',
        text: formatMessage({
          id: 'sarduActuators.carrierClearDisplay',
          default: 'clear Carrier display',
          description: 'Clear the MKR IoT Carrier display'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI12;
          return selection === null || selection === void 0 || (_selection$componentI12 = selection.componentIds) === null || _selection$componentI12 === void 0 ? void 0 : _selection$componentI12.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierClearDisplay.tooltip',
          default: 'Clears the Carrier display.',
          description: 'Tooltip for clearing the Carrier display'
        })
      }, {
        opcode: 'carrierSetLed',
        text: formatMessage({
          id: 'sarduActuators.carrierSetLed',
          default: 'Carrier LED [LED] red [RED] green [GREEN] blue [BLUE]',
          description: 'Set an RGB LED on the MKR IoT Carrier'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI13;
          return selection === null || selection === void 0 || (_selection$componentI13 = selection.componentIds) === null || _selection$componentI13 === void 0 ? void 0 : _selection$componentI13.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierSetLed.tooltip',
          default: 'Sets one of the five Carrier RGB LEDs.',
          description: 'Tooltip for setting a Carrier RGB LED'
        }),
        arguments: {
          LED: {
            type: ArgumentType.NUMBER,
            defaultValue: 0
          },
          RED: {
            type: ArgumentType.NUMBER,
            defaultValue: 0
          },
          GREEN: {
            type: ArgumentType.NUMBER,
            defaultValue: 0
          },
          BLUE: {
            type: ArgumentType.NUMBER,
            defaultValue: 255
          }
        }
      }, {
        opcode: 'carrierBuzzerSound',
        text: formatMessage({
          id: 'sarduActuators.carrierBuzzerSound',
          default: 'Carrier buzzer sound at [FREQUENCY] Hz',
          description: 'Set MKR IoT Carrier buzzer frequency'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI14;
          return selection === null || selection === void 0 || (_selection$componentI14 = selection.componentIds) === null || _selection$componentI14 === void 0 ? void 0 : _selection$componentI14.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierBuzzerSound.tooltip',
          default: 'Plays a tone on the Carrier buzzer.',
          description: 'Tooltip for the Carrier buzzer'
        }),
        arguments: {
          FREQUENCY: {
            type: ArgumentType.NUMBER,
            defaultValue: 440
          }
        }
      }, {
        opcode: 'carrierBuzzerOff',
        text: formatMessage({
          id: 'sarduActuators.carrierBuzzerOff',
          default: 'turn Carrier buzzer off',
          description: 'Stop the MKR IoT Carrier buzzer'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI15;
          return selection === null || selection === void 0 || (_selection$componentI15 = selection.componentIds) === null || _selection$componentI15 === void 0 ? void 0 : _selection$componentI15.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierBuzzerOff.tooltip',
          default: 'Stops the Carrier buzzer.',
          description: 'Tooltip for stopping the Carrier buzzer'
        })
      }, {
        opcode: 'carrierRelay',
        text: formatMessage({
          id: 'sarduActuators.carrierRelay',
          default: 'Carrier relay [RELAY] [STATE]',
          description: 'Set an MKR IoT Carrier relay'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !['mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2'].some(id => {
          var _selection$componentI16;
          return selection === null || selection === void 0 || (_selection$componentI16 = selection.componentIds) === null || _selection$componentI16 === void 0 ? void 0 : _selection$componentI16.includes(id);
        }),
        tooltip: formatMessage({
          id: 'sarduActuators.carrierRelay.tooltip',
          default: 'Opens or closes one of the Carrier relays.',
          description: 'Tooltip for Carrier relays'
        }),
        arguments: {
          RELAY: {
            type: ArgumentType.NUMBER,
            defaultValue: 1
          },
          STATE: {
            type: ArgumentType.STRING,
            menu: 'CARRIER_RELAY_STATE',
            defaultValue: 'OPEN'
          }
        }
      }, {
        opcode: 'carrierDrawLogo',
        text: formatMessage({
          id: 'sarduActuators.carrierDrawLogo',
          default: 'Carrier show logo [LOGO] x [X] y [Y]'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: carrierUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.carrierDrawLogo.tooltip',
          default: 'Draws the original logo immediately at the selected display coordinates.'
        }),
        arguments: {
          LOGO: {
            type: ArgumentType.STRING,
            menu: 'OLED_LOGO',
            defaultValue: 'ARDUINO'
          },
          X: numberArg(56),
          Y: numberArg(88)
        }
      }, {
        opcode: 'setLed',
        text: formatMessage({
          id: 'sarduActuators.setLed',
          default: 'set LED on pin [PIN] to [STATE]',
          description: 'Set a standard LED on or off'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: ledUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.setLed.tooltip',
          default: 'Turns a standard LED connected to the selected digital pin on or off.',
          description: 'Standard LED digital tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: microbit ? '1' : '13'
          },
          STATE: {
            type: ArgumentType.STRING,
            menu: 'LED_STATE',
            defaultValue: 'HIGH'
          }
        }
      }, {
        opcode: 'setLedBrightness',
        text: formatMessage({
          id: 'sarduActuators.setLedBrightness',
          default: 'set LED brightness on PWM pin [PIN] to [BRIGHTNESS] percent',
          description: 'Set the PWM brightness of a standard LED'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: ledUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.setLedBrightness.tooltip',
          default: 'Sets LED brightness from 0 to 100 percent on a PWM-capable pin.',
          description: 'Standard LED PWM tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: microbit ? '1' : pwmPins[0]
          },
          BRIGHTNESS: {
            type: ArgumentType.NUMBER,
            defaultValue: 100
          }
        }
      }, servoBlock('servoConfigure', 'configure servo pin [PIN]', {
        PIN: servoPin
      }), servoBlock('servoConfigureCustom', 'configure servo pin [PIN] pulse min [MIN] max [MAX] µs', {
        PIN: servoPin,
        MIN: numberArg(((_servoPreset = (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoPreset)(selection)) === null || _servoPreset === void 0 ? void 0 : _servoPreset.minimum) || 544),
        MAX: numberArg(((_servoPreset2 = (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoPreset)(selection)) === null || _servoPreset2 === void 0 ? void 0 : _servoPreset2.maximum) || 2400)
      }, BlockType.COMMAND, microbit), servoBlock('servoMove', 'move servo to [ANGLE] degrees', {
        ANGLE: numberArg(90)
      }), servoBlock('servoMoveAndWait', 'move servo to [ANGLE] degrees and wait [MILLIS] ms', {
        ANGLE: numberArg(90),
        MILLIS: numberArg(200)
      }), servoBlock('servoReadAngle', 'servo angle', {}, BlockType.REPORTER), {
        opcode: 'setServoAngle',
        text: formatMessage({
          id: 'sarduActuators.setServoAngle',
          default: 'set servo on pin [PIN] to [ANGLE] degrees',
          description: 'Set a servomotor angle'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduActuators.setServoAngle.tooltip',
          default: 'Moves the independent servo instance for this pin to an angle from 0 to 180 degrees.',
          description: 'Tooltip for servomotor angle block'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'SERVO_PIN',
            defaultValue: microbit ? '1' : '9'
          },
          ANGLE: {
            type: ArgumentType.NUMBER,
            defaultValue: 90
          }
        }
      }, {
        opcode: 'setServoAngleCustom',
        text: formatMessage({
          id: 'sarduActuators.setServoAngleCustom',
          default: 'set servo on pin [PIN] to [ANGLE] degrees pulse min [MIN] max [MAX] µs',
          description: 'Move a servo with explicit pulse calibration'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduActuators.setServoAngleCustom.tooltip',
          default: 'Sets the pulses corresponding to 0 and 180 degrees for this command. Use the servo manufacturer specifications.',
          description: 'Servo pulse calibration tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'SERVO_PIN',
            defaultValue: (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'xrp' ? '16' : '9'
          },
          ANGLE: {
            type: ArgumentType.NUMBER,
            defaultValue: 90
          },
          MIN: {
            type: ArgumentType.NUMBER,
            defaultValue: ((_servoPreset3 = (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoPreset)(selection)) === null || _servoPreset3 === void 0 ? void 0 : _servoPreset3.minimum) || 544
          },
          MAX: {
            type: ArgumentType.NUMBER,
            defaultValue: ((_servoPreset4 = (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoPreset)(selection)) === null || _servoPreset4 === void 0 ? void 0 : _servoPreset4.maximum) || 2400
          }
        }
      }, {
        opcode: 'setServoAngleAndWait',
        text: formatMessage({
          id: 'sarduActuators.setServoAngleAndWait',
          default: 'set servo on pin [PIN] to [ANGLE] degrees and wait [MILLIS] milliseconds',
          description: 'Set a servomotor angle and wait'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduActuators.setServoAngleAndWait.tooltip',
          default: 'Moves this pin servo, then waits for the selected time.',
          description: 'Tooltip for servomotor angle and wait block'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'SERVO_PIN',
            defaultValue: microbit ? '1' : '9'
          },
          ANGLE: {
            type: ArgumentType.NUMBER,
            defaultValue: 90
          },
          MILLIS: {
            type: ArgumentType.NUMBER,
            defaultValue: 200
          }
        }
      }, {
        opcode: 'servoAngle',
        text: formatMessage({
          id: 'sarduActuators.servoAngle',
          default: 'servo angle on pin [PIN]',
          description: 'Read the last servomotor angle'
        }),
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: true,
        tooltip: formatMessage({
          id: 'sarduActuators.servoAngle.tooltip',
          default: 'Returns the integer angle stored by the servo instance for this pin.',
          description: 'Tooltip for servomotor angle reporter'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'SERVO_PIN',
            defaultValue: microbit ? '1' : '9'
          }
        }
      }, ...sound.blocks, {
        opcode: 'playTone',
        text: formatMessage({
          id: 'sarduActuators.playTone',
          default: 'play buzzer pin [PIN] frequency [FREQUENCY] Hz for [MILLIS] ms',
          description: 'Play buzzer tone'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: !(selection !== null && selection !== void 0 && (_selection$componentI17 = selection.componentIds) !== null && _selection$componentI17 !== void 0 && _selection$componentI17.some(id => ['buzzer', 'speaker'].includes(id))),
        tooltip: formatMessage({
          id: 'sarduActuators.playTone.tooltip',
          default: 'Plays a tone on the selected buzzer pin for the specified duration.',
          description: 'Buzzer tone tooltip'
        }),
        arguments: {
          PIN: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: microbit ? '0' : '13'
          },
          FREQUENCY: {
            type: ArgumentType.NUMBER,
            defaultValue: 440
          },
          MILLIS: {
            type: ArgumentType.NUMBER,
            defaultValue: 200
          }
        }
      }, neoBlock('configureNeoPixel', 'configure NeoPixel pin [PIN] with [COUNT] pixels in [COLOR_ORDER] order', {
        PIN: pinArg,
        COUNT: numberArg(8),
        COLOR_ORDER: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_COLOR_ORDER',
          defaultValue: 'GRB'
        }
      }), neoBlock('setNeoPixelColor', 'NeoPixel pin [PIN] pixel [PIXEL] color [COLOR]', {
        PIN: pinArg,
        PIXEL: numberArg(0),
        COLOR: neoColorArg
      }), neoBlock('setNeoPixelRgb', 'NeoPixel pin [PIN] pixel [PIXEL] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        PIXEL: numberArg(0),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }, true), neoBlock('setNeoPixelHsv', 'NeoPixel pin [PIN] pixel [PIXEL] hue [HUE] saturation [SATURATION] brightness [BRIGHTNESS]', {
        PIN: pinArg,
        PIXEL: numberArg(0),
        HUE: numberArg(0),
        SATURATION: numberArg(100),
        BRIGHTNESS: numberArg(100)
      }), neoBlock('fillNeoPixelColor', 'NeoPixel pin [PIN] from [FIRST] to [LAST] color [COLOR]', {
        PIN: pinArg,
        FIRST: numberArg(0),
        LAST: numberArg(7),
        COLOR: neoColorArg
      }), neoBlock('fillNeoPixelRgb', 'NeoPixel pin [PIN] from [FIRST] to [LAST] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        FIRST: numberArg(0),
        LAST: numberArg(7),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }, true), _objectSpread(_objectSpread({}, neoBlock('neoPixelRgbValue', 'RGB [RGB]', {
        RGB: {
          type: ArgumentType.STRING,
          defaultValue: '255,255,255'
        }
      })), {}, {
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: neoPixelUnavailable && neoPixelMatrixUnavailable
      }), _objectSpread(_objectSpread({}, neoBlock('neoPixelRgbwValue', 'RGBW [RGB]', {
        RGB: {
          type: ArgumentType.STRING,
          defaultValue: '0,0,0,255'
        }
      })), {}, {
        blockType: BlockType.REPORTER,
        disableMonitor: true,
        hideFromPalette: neoPixelUnavailable && neoPixelMatrixUnavailable
      }), neoBlock('fillNeoPixelHsv', 'NeoPixel pin [PIN] from [FIRST] to [LAST] hue [HUE] saturation [SATURATION] brightness [BRIGHTNESS]', {
        PIN: pinArg,
        FIRST: numberArg(0),
        LAST: numberArg(7),
        HUE: numberArg(0),
        SATURATION: numberArg(100),
        BRIGHTNESS: numberArg(100)
      }), neoBlock('setNeoPixelBrightness', 'NeoPixel pin [PIN] global brightness [BRIGHTNESS] percent', {
        PIN: pinArg,
        BRIGHTNESS: numberArg(100)
      }), neoBlock('clearNeoPixels', 'clear NeoPixel pin [PIN]', {
        PIN: pinArg
      }), neoBlock('showNeoPixels', 'show NeoPixel pin [PIN]', {
        PIN: pinArg
      }), neoBlock('rotateNeoPixels', 'rotate NeoPixel pin [PIN] by [POSITIONS]', {
        PIN: pinArg,
        POSITIONS: numberArg(1)
      }), neoBlock('shiftNeoPixels', 'shift NeoPixel pin [PIN] by [POSITIONS]', {
        PIN: pinArg,
        POSITIONS: numberArg(1)
      }), neoBlock('rainbowNeoPixels', 'NeoPixel pin [PIN] rainbow from hue [HUE] repetitions [REPETITIONS]', {
        PIN: pinArg,
        HUE: numberArg(0),
        REPETITIONS: numberArg(1)
      }), neoMatrixBlock('configureNeoPixelMatrix', 'configure NeoPixel matrix pin [PIN] panel [SIZE] tiles [MODULES_X] by [MODULES_Y] first pixel [ORIGIN] scan [AXIS] path [PATH] tile origin [TILE_ORIGIN] scan [TILE_AXIS] path [TILE_PATH] color order [COLOR_ORDER] stop button pin [STOP_PIN]', {
        PIN: pinArg,
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_SIZE',
          defaultValue: '8x8'
        },
        MODULES_X: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_MODULES',
          defaultValue: '1'
        },
        MODULES_Y: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_MODULES',
          defaultValue: '1'
        },
        ORIGIN: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ORIGIN',
          defaultValue: 'TOP_LEFT'
        },
        AXIS: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_AXIS',
          defaultValue: 'ROWS'
        },
        PATH: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_PATH',
          defaultValue: 'ZIGZAG'
        },
        TILE_ORIGIN: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ORIGIN',
          defaultValue: 'TOP_LEFT'
        },
        TILE_AXIS: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_AXIS',
          defaultValue: 'ROWS'
        },
        TILE_PATH: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_PATH',
          defaultValue: 'ZIGZAG'
        },
        COLOR_ORDER: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_COLOR_ORDER',
          defaultValue: 'GRB'
        },
        STOP_PIN: stopButtonPinArg
      }), neoMatrixBlock('drawNeoPixelMatrixPixelColor', 'NeoPixel matrix pin [PIN] draw pixel x [X] y [Y] color [COLOR]', {
        PIN: pinArg,
        X: numberArg(0),
        Y: numberArg(0),
        COLOR: neoColorArg
      }), neoMatrixBlock('fillNeoPixelMatrixColor', 'NeoPixel matrix pin [PIN] fill color [COLOR]', {
        PIN: pinArg,
        COLOR: neoColorArg
      }), neoMatrixBlock('drawNeoPixelMatrixPixel', 'NeoPixel matrix pin [PIN] draw pixel x [X] y [Y] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X: numberArg(0),
        Y: numberArg(0),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('drawNeoPixelMatrixLine', 'NeoPixel matrix pin [PIN] draw line from x [X0] y [Y0] to x [X1] y [Y1] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(7),
        Y1: numberArg(7),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('drawNeoPixelMatrixRect', 'NeoPixel matrix pin [PIN] draw rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(8),
        HEIGHT: numberArg(8),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('fillNeoPixelMatrixRect', 'NeoPixel matrix pin [PIN] fill rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(8),
        HEIGHT: numberArg(8),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('drawNeoPixelMatrixCircle', 'NeoPixel matrix pin [PIN] draw circle center x [X] y [Y] radius [RADIUS] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X: numberArg(3),
        Y: numberArg(3),
        RADIUS: numberArg(2),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('fillNeoPixelMatrixCircle', 'NeoPixel matrix pin [PIN] fill circle center x [X] y [Y] radius [RADIUS] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        X: numberArg(3),
        Y: numberArg(3),
        RADIUS: numberArg(2),
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('fillNeoPixelMatrix', 'fill NeoPixel matrix pin [PIN] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0)
      }), neoMatrixBlock('drawNeoPixelMatrixPixelHsl', 'NeoPixel matrix pin [PIN] draw pixel x [X] y [Y] HSL [HUE] [SATURATION] [LIGHTNESS]', {
        PIN: pinArg,
        X: numberArg(0),
        Y: numberArg(0),
        HUE: numberArg(0),
        SATURATION: numberArg(100),
        LIGHTNESS: numberArg(50)
      }), neoMatrixBlock('fillNeoPixelMatrixHsl', 'fill NeoPixel matrix pin [PIN] HSL [HUE] [SATURATION] [LIGHTNESS]', {
        PIN: pinArg,
        HUE: numberArg(0),
        SATURATION: numberArg(100),
        LIGHTNESS: numberArg(50)
      }), neoMatrixBlock('drawNeoPixelMatrixIcon', 'NeoPixel matrix pin [PIN] draw icon [ICON] at x [X] y [Y] gradient [GRADIENT] from RGB [RED] [GREEN] [BLUE] to RGB [RED2] [GREEN2] [BLUE2]', {
        PIN: pinArg,
        ICON: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ICON',
          defaultValue: 'HEART'
        },
        X: numberArg(0),
        Y: numberArg(0),
        GRADIENT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ICON_GRADIENT',
          defaultValue: 'NONE'
        },
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0),
        RED2: numberArg(0),
        GREEN2: numberArg(0),
        BLUE2: numberArg(255)
      }), neoMatrixBlock('drawNeoPixelMatrixBitmap', 'NeoPixel matrix pin [PIN] draw Graphics grid [BITMAP] size [SIZE] at x [X] y [Y] selected RGB [RED] [GREEN] [BLUE] mode [MODE]', {
        PIN: pinArg,
        BITMAP: {
          type: ArgumentType.STRING,
          defaultValue: '1111111110000110000011000001100000011000000110000001100000011111'
        },
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_GRAPHICS_SIZE',
          defaultValue: '8x8'
        },
        X: numberArg(0),
        Y: numberArg(0),
        RED: numberArg(255),
        GREEN: numberArg(255),
        BLUE: numberArg(255),
        MODE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_GRAPHICS_MODE',
          defaultValue: 'OVERLAY'
        }
      }), neoMatrixBlock('printNeoPixelMatrixText', 'NeoPixel matrix pin [PIN] print [TEXT] at x [X] y [Y] font [FONT] size [SIZE] rotation [ROTATION] align [ALIGN] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao'
        },
        X: numberArg(0),
        Y: numberArg(0),
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_TEXT_SIZE',
          defaultValue: '1'
        },
        FONT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_FONT',
          defaultValue: 'CLASSIC'
        },
        ROTATION: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ROTATION',
          defaultValue: '0'
        },
        ALIGN: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_ALIGN',
          defaultValue: 'LEFT'
        },
        RED: numberArg(255),
        GREEN: numberArg(255),
        BLUE: numberArg(255)
      }), neoMatrixBlock('printNeoPixelMatrixGradientText', 'NeoPixel matrix pin [PIN] print gradient [TEXT] at x [X] y [Y] font [FONT] size [SIZE] from RGB [RED1] [GREEN1] [BLUE1] to RGB [RED2] [GREEN2] [BLUE2]', {
        PIN: pinArg,
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'SARDU'
        },
        X: numberArg(0),
        Y: numberArg(0),
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_TEXT_SIZE',
          defaultValue: '1'
        },
        FONT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_FONT',
          defaultValue: 'CLASSIC'
        },
        RED1: numberArg(255),
        GREEN1: numberArg(0),
        BLUE1: numberArg(0),
        RED2: numberArg(0),
        GREEN2: numberArg(0),
        BLUE2: numberArg(255)
      }), neoMatrixBlock('printNeoPixelMatrixHslGradientText', 'NeoPixel matrix pin [PIN] print HSL gradient [TEXT] at x [X] y [Y] font [FONT] size [SIZE] from HSL [HUE1] [SATURATION1] [LIGHTNESS1] to HSL [HUE2] [SATURATION2] [LIGHTNESS2]', {
        PIN: pinArg,
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'SARDU'
        },
        X: numberArg(0),
        Y: numberArg(0),
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_TEXT_SIZE',
          defaultValue: '1'
        },
        FONT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_FONT',
          defaultValue: 'CLASSIC'
        },
        HUE1: numberArg(0),
        SATURATION1: numberArg(100),
        LIGHTNESS1: numberArg(50),
        HUE2: numberArg(240),
        SATURATION2: numberArg(100),
        LIGHTNESS2: numberArg(50)
      }), neoMatrixBlock('printNeoPixelMatrixBrightnessGradientText', 'NeoPixel matrix pin [PIN] print brightness gradient [TEXT] at x [X] y [Y] font [FONT] size [SIZE] RGB [RED] [GREEN] [BLUE] brightness [BRIGHTNESS1] to [BRIGHTNESS2] direction [DIRECTION]', {
        PIN: pinArg,
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'SARDU'
        },
        X: numberArg(0),
        Y: numberArg(0),
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_TEXT_SIZE',
          defaultValue: '1'
        },
        FONT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_FONT',
          defaultValue: 'CLASSIC'
        },
        RED: numberArg(255),
        GREEN: numberArg(0),
        BLUE: numberArg(0),
        BRIGHTNESS1: numberArg(128),
        BRIGHTNESS2: numberArg(8),
        DIRECTION: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_BRIGHTNESS_DIRECTION',
          defaultValue: 'FORWARD'
        }
      }), neoMatrixBlock('scrollNeoPixelMatrixText', 'scroll NeoPixel matrix pin [PIN] text [TEXT] direction [EDGE] from x [X] y [Y] every [SPEED] ms compose [COMPOSE] RGB [RED] [GREEN] [BLUE]', {
        PIN: pinArg,
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao'
        },
        EDGE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_EDGE',
          defaultValue: 'LEFT'
        },
        X: numberArg(0),
        Y: numberArg(0),
        SPEED: numberArg(40),
        COMPOSE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_COMPOSE',
          defaultValue: 'FALSE'
        },
        RED: numberArg(255),
        GREEN: numberArg(255),
        BLUE: numberArg(255)
      }), neoMatrixBlock('stopNeoPixelMatrixScroll', 'stop NeoPixel matrix scrolling on pin [PIN]', {
        PIN: pinArg
      }), neoMatrixBlock('runNeoPixelMatrixEffect', 'NeoPixel matrix pin [PIN] effect [EFFECT] color [COLOR] brightness [BRIGHTNESS] duration [DURATION] ms frames [FRAMES] interval [INTERVAL] ms stop button pin [STOP_PIN] end [END_STATE]', {
        PIN: pinArg,
        STOP_PIN: stopButtonPinArg,
        EFFECT: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_EFFECT',
          defaultValue: 'FADE'
        },
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_EFFECT_COLOR',
          defaultValue: 'BLACK'
        },
        DURATION: numberArg(1000),
        FRAMES: numberArg(20),
        INTERVAL: numberArg(50),
        BRIGHTNESS: numberArg(128),
        END_STATE: {
          type: ArgumentType.STRING,
          menu: 'NEO_MATRIX_EFFECT_END',
          defaultValue: 'LEAVE'
        }
      }), neoMatrixBlock('stopAndClearNeoPixelMatrix', 'stop and clear NeoPixel matrix pin [PIN]', {
        PIN: pinArg
      }), neoMatrixBlock('clearNeoPixelMatrix', 'clear NeoPixel matrix pin [PIN]', {
        PIN: pinArg
      }), neoMatrixBlock('showNeoPixelMatrix', 'show NeoPixel matrix pin [PIN]', {
        PIN: pinArg
      }), neoMatrixBlock('setNeoPixelMatrixBrightness', 'set NeoPixel matrix pin [PIN] brightness to [BRIGHTNESS] percent', {
        PIN: pinArg,
        BRIGHTNESS: numberArg(40)
      }), neoMatrixReporter('neoPixelMatrixWidth', 'NeoPixel matrix pin [PIN] width in pixels'), neoMatrixReporter('neoPixelMatrixHeight', 'NeoPixel matrix pin [PIN] height in pixels'), neoMatrixReporter('neoPixelMatrixLedCount', 'NeoPixel matrix pin [PIN] LED count'), oledBlock('initializeOled', 'initialize OLED SSD1306 format [FORMAT] I2C address [ADDRESS]', {
        FORMAT: {
          type: ArgumentType.STRING,
          menu: 'OLED_FORMAT',
          defaultValue: '128x64'
        },
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'OLED_ADDRESS',
          defaultValue: '0x3C'
        }
      }), oledBlock('initializeOledCustom', 'initialize OLED SSD1306 width [WIDTH] height [HEIGHT] I2C address [ADDRESS]', {
        WIDTH: numberArg(128),
        HEIGHT: numberArg(64),
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'OLED_ADDRESS',
          defaultValue: '0x3C'
        }
      }), oledBlock('setOledDisplayMode', 'OLED SSD1306 set display [MODE]', {
        MODE: {
          type: ArgumentType.STRING,
          menu: 'OLED_DISPLAY_MODE',
          defaultValue: 'NORMAL'
        }
      }), oledBlock('showOled', 'update OLED SSD1306'), oledBlock('printOledAt', 'OLED SSD1306 print [TEXT] x [X] y [Y] font [SIZE] color [COLOR] background [BACKGROUND] [ENDING]', positionedTextArgs), oledBlock('setOledCursor', 'OLED SSD1306 set cursor x [X] y [Y]', {
        X: numberArg(0),
        Y: numberArg(0)
      }), oledBlock('setOledText', 'OLED SSD1306 set text size [SIZE] color [COLOR] background [BACKGROUND]', {
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'OLED_TEXT_SIZE',
          defaultValue: '1'
        },
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        },
        BACKGROUND: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'BLACK'
        }
      }), oledBlock('printOled', 'OLED SSD1306 print [TEXT] [ENDING]', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Hello SARDU-Block'
        },
        ENDING: {
          type: ArgumentType.STRING,
          menu: 'OLED_PRINT_ENDING',
          defaultValue: 'NEWLINE'
        }
      }), oledBlock('typeOledText', 'OLED SSD1306 type [TEXT] one character every [INTERVAL] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        INTERVAL: numberArg(150)
      }), oledBlock('scrollOledText', 'OLED SSD1306 scroll [TEXT] at y [Y] every [INTERVAL] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        Y: numberArg(0),
        INTERVAL: numberArg(50)
      }), oledBlock('clearOled', 'clear OLED SSD1306'), oledBlock('drawOledLine', 'OLED SSD1306 draw line x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(32),
        Y1: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('drawOledRect', 'OLED SSD1306 draw rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('fillOledRect', 'OLED SSD1306 fill rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('drawOledCircle', 'OLED SSD1306 draw circle x [X] y [Y] radius [RADIUS] color [COLOR]', {
        X: numberArg(16),
        Y: numberArg(16),
        RADIUS: numberArg(8),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('fillOledCircle', 'OLED SSD1306 fill circle x [X] y [Y] radius [RADIUS] color [COLOR]', {
        X: numberArg(16),
        Y: numberArg(16),
        RADIUS: numberArg(8),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('drawOledRoundRect', 'OLED SSD1306 draw rounded rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] radius [RADIUS] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        RADIUS: numberArg(4),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('fillOledRoundRect', 'OLED SSD1306 fill rounded rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] radius [RADIUS] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        RADIUS: numberArg(4),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('drawOledTriangle', 'OLED SSD1306 draw triangle x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(16),
        Y1: numberArg(0),
        X2: numberArg(8),
        Y2: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('fillOledTriangle', 'OLED SSD1306 fill triangle x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(16),
        Y1: numberArg(0),
        X2: numberArg(8),
        Y2: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), oledBlock('drawOledImage', 'OLED SSD1306 image [CATEGORY] [IMAGE] size [SCALE] x [X] y [Y]', {
        CATEGORY: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE_CATEGORY',
          defaultValue: 'ROBOTICS'
        },
        IMAGE: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE',
          defaultValue: 'robotica_robot'
        },
        SCALE: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE_SCALE',
          defaultValue: '32'
        },
        X: numberArg(0),
        Y: numberArg(0)
      }), oledBlock('drawOledInstrument', 'OLED SSD1306 instrument [INSTRUMENT] value [VALUE] minimum [MIN] maximum [MAX] size [SIZE] x [X] y [Y]', instrumentArgs()), oledBlock('drawOledLogo', 'OLED SSD1306 show logo [LOGO]', {
        LOGO: {
          type: ArgumentType.STRING,
          menu: 'OLED_LOGO',
          defaultValue: 'ARDUINO'
        }
      }), sh1106Block('initializeSh1106', 'initialize SH1106 OLED 128x64 I2C address [ADDRESS]', {
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'OLED_ADDRESS',
          defaultValue: '0x3C'
        }
      }), sh1106Block('initializeSh1106WithPins', 'initialize SH1106 OLED [ADDRESS] SDA [SDA] SCL [SCL]', {
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'OLED_ADDRESS',
          defaultValue: '0x3C'
        },
        SDA: {
          type: ArgumentType.STRING,
          menu: 'DIGITAL_PIN',
          defaultValue: i2cPins.sda || pins[0]
        },
        SCL: {
          type: ArgumentType.STRING,
          menu: 'DIGITAL_PIN',
          defaultValue: i2cPins.scl || pins[1]
        }
      }), sh1106Block('setSh1106DisplayMode', 'SH1106 set display [MODE]', {
        MODE: {
          type: ArgumentType.STRING,
          menu: 'OLED_DISPLAY_MODE',
          defaultValue: 'NORMAL'
        }
      }), sh1106Block('showSh1106', 'update SH1106 OLED'), sh1106Block('printSh1106At', 'SH1106 print [TEXT] x [X] y [Y] font [SIZE] color [COLOR] background [BACKGROUND] [ENDING]', positionedTextArgs), sh1106Block('setSh1106Cursor', 'SH1106 set cursor x [X] y [Y]', {
        X: numberArg(0),
        Y: numberArg(0)
      }), sh1106Block('setSh1106Text', 'SH1106 set text size [SIZE] color [COLOR] background [BACKGROUND]', {
        SIZE: {
          type: ArgumentType.STRING,
          menu: 'OLED_TEXT_SIZE',
          defaultValue: '1'
        },
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        },
        BACKGROUND: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'BLACK'
        }
      }), sh1106Block('printSh1106', 'SH1106 print [TEXT] [ENDING]', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Hello SARDU-Block'
        },
        ENDING: {
          type: ArgumentType.STRING,
          menu: 'OLED_PRINT_ENDING',
          defaultValue: 'NEWLINE'
        }
      }), sh1106Block('typeSh1106Text', 'SH1106 type [TEXT] one character every [INTERVAL] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        INTERVAL: numberArg(150)
      }), sh1106Block('scrollSh1106Text', 'SH1106 scroll [TEXT] at y [Y] every [INTERVAL] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        Y: numberArg(0),
        INTERVAL: numberArg(50)
      }), sh1106Block('clearSh1106', 'clear SH1106 OLED'), sh1106Block('drawSh1106Line', 'SH1106 draw line x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(32),
        Y1: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('drawSh1106Rect', 'SH1106 draw rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('fillSh1106Rect', 'SH1106 fill rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('drawSh1106Circle', 'SH1106 draw circle x [X] y [Y] radius [RADIUS] color [COLOR]', {
        X: numberArg(16),
        Y: numberArg(16),
        RADIUS: numberArg(8),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('fillSh1106Circle', 'SH1106 fill circle x [X] y [Y] radius [RADIUS] color [COLOR]', {
        X: numberArg(16),
        Y: numberArg(16),
        RADIUS: numberArg(8),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('drawSh1106RoundRect', 'SH1106 draw rounded rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] radius [RADIUS] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        RADIUS: numberArg(4),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('fillSh1106RoundRect', 'SH1106 fill rounded rectangle x [X] y [Y] width [WIDTH] height [HEIGHT] radius [RADIUS] color [COLOR]', {
        X: numberArg(0),
        Y: numberArg(0),
        WIDTH: numberArg(32),
        HEIGHT: numberArg(16),
        RADIUS: numberArg(4),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('drawSh1106Triangle', 'SH1106 draw triangle x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(16),
        Y1: numberArg(0),
        X2: numberArg(8),
        Y2: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('fillSh1106Triangle', 'SH1106 fill triangle x0 [X0] y0 [Y0] x1 [X1] y1 [Y1] x2 [X2] y2 [Y2] color [COLOR]', {
        X0: numberArg(0),
        Y0: numberArg(0),
        X1: numberArg(16),
        Y1: numberArg(0),
        X2: numberArg(8),
        Y2: numberArg(16),
        COLOR: {
          type: ArgumentType.STRING,
          menu: 'OLED_COLOR',
          defaultValue: 'WHITE'
        }
      }), sh1106Block('drawSh1106Image', 'SH1106 image [CATEGORY] [IMAGE] size [SCALE] x [X] y [Y]', {
        CATEGORY: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE_CATEGORY',
          defaultValue: 'ROBOTICS'
        },
        IMAGE: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE',
          defaultValue: 'robotica_robot'
        },
        SCALE: {
          type: ArgumentType.STRING,
          menu: 'OLED_IMAGE_SCALE',
          defaultValue: '32'
        },
        X: numberArg(0),
        Y: numberArg(0)
      }), sh1106Block('drawSh1106Instrument', 'SH1106 instrument [INSTRUMENT] value [VALUE] minimum [MIN] maximum [MAX] size [SIZE] x [X] y [Y]', instrumentArgs()), sh1106Block('drawSh1106Logo', 'SH1106 show logo [LOGO]', {
        LOGO: {
          type: ArgumentType.STRING,
          menu: 'OLED_LOGO',
          defaultValue: 'ARDUINO'
        }
      }), matrix8x16Block('initializeMatrix8x16', 'initialize 16×8 matrix I2C address [ADDRESS] rotation [ROTATION] blink [BLINK]', {
        ADDRESS: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_ADDRESS',
          defaultValue: '0x70'
        },
        ROTATION: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_ROTATION',
          defaultValue: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.HT16K33_RECTANGULAR_DEFAULT_ROTATION
        },
        BLINK: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_BLINK',
          defaultValue: '0'
        }
      }), matrix8x16Block('showMatrix8x16Frame', 'show 16×8 matrix frame [FRAME]', {
        FRAME: {
          type: ArgumentType.MATRIX_8X16,
          defaultValue: '0'.repeat(128)
        }
      }), matrix8x16Block('showMatrix8x16Expression', 'show matrix expression [EXPRESSION]', {
        EXPRESSION: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_EXPRESSION',
          defaultValue: 'EYES'
        }
      }), matrix8x16Block('showMatrix8x16Segments', 'show first segment [TOP] and second segment [BOTTOM]', {
        TOP: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_ICON',
          defaultValue: 'HEART'
        },
        BOTTOM: {
          type: ArgumentType.STRING,
          menu: 'MATRIX_8X16_ICON',
          defaultValue: 'HEART'
        }
      }), matrix8x16Block('showMatrix8x16Text', 'show static matrix text [TEXT]', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'A A'
        }
      }), matrix8x16Block('scrollMatrix8x16Text', 'scroll 16×8 matrix text [TEXT] every [SPEED] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        SPEED: numberArg(100)
      }), matrix8x16Block('clearMatrix8x16', 'clear 16×8 matrix'), {
        opcode: 'initializeDisplay',
        text: formatMessage({
          id: 'sarduActuators.initializeDisplay',
          default: 'initialize [MODEL] I2C display at address [ADDRESS]',
          description: 'Initialize an I2C LCD using the board default pins'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.initializeDisplay.tooltip',
          default: 'Initializes the selected 16- or 20-column display using the board default I2C pins.',
          description: 'Default-pin I2C LCD initialization tooltip'
        }),
        arguments: {
          MODEL: {
            type: ArgumentType.STRING,
            menu: 'DISPLAY_MODEL',
            defaultValue: '1602'
          },
          ADDRESS: {
            type: ArgumentType.STRING,
            menu: 'DISPLAY_ADDRESS',
            defaultValue: '0x27'
          }
        }
      }, {
        opcode: 'initializeDisplayWithPins',
        text: formatMessage({
          id: 'sarduActuators.initializeDisplayWithPins',
          default: 'initialize [MODEL] I2C display at address [ADDRESS] with SDA [SDA] and SCL [SCL]',
          description: 'Initialize an I2C LCD using custom ESP32 pins'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: customI2cUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.initializeDisplayWithPins.tooltip',
          default: 'Initializes the display using selectable SDA and SCL pins on an ESP32 board.',
          description: 'Custom-pin I2C LCD initialization tooltip'
        }),
        arguments: {
          MODEL: {
            type: ArgumentType.STRING,
            menu: 'DISPLAY_MODEL',
            defaultValue: '1602'
          },
          ADDRESS: {
            type: ArgumentType.STRING,
            menu: 'DISPLAY_ADDRESS',
            defaultValue: '0x27'
          },
          SDA: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: (selection === null || selection === void 0 || (_selection$busPins2 = selection.busPins) === null || _selection$busPins2 === void 0 || (_selection$busPins2 = _selection$busPins2.i2c) === null || _selection$busPins2 === void 0 ? void 0 : _selection$busPins2.sda) || pins[0]
          },
          SCL: {
            type: ArgumentType.STRING,
            menu: 'DIGITAL_PIN',
            defaultValue: (selection === null || selection === void 0 || (_selection$busPins3 = selection.busPins) === null || _selection$busPins3 === void 0 || (_selection$busPins3 = _selection$busPins3.i2c) === null || _selection$busPins3 === void 0 ? void 0 : _selection$busPins3.scl) || pins[1] || pins[0]
          }
        }
      }, {
        opcode: 'setDisplayCursor',
        text: formatMessage({
          id: 'sarduActuators.setDisplayCursor',
          default: 'set display cursor position X [X] Y [Y]',
          description: 'Set the I2C LCD cursor position'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.setDisplayCursor.tooltip',
          default: 'Sets the cursor using zero-based coordinates limited to the initialized display.',
          description: 'I2C LCD cursor tooltip'
        }),
        arguments: {
          X: numberArg(0),
          Y: numberArg(0)
        }
      }, {
        opcode: 'printDisplay',
        text: formatMessage({
          id: 'sarduActuators.printDisplay',
          default: 'print on display [TEXT]',
          description: 'Print text on the I2C LCD'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.printDisplay.tooltip',
          default: 'Prints text or a value at the current display cursor position.',
          description: 'I2C LCD print tooltip'
        }),
        arguments: {
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: 'Hello!'
          }
        }
      }, lcdBlock('defineDisplayCharacter', 'define LCD character [SLOT] with 5x8 grid [BITMAP]', {
        SLOT: {
          type: ArgumentType.STRING,
          menu: 'DISPLAY_SLOT',
          defaultValue: '0'
        },
        BITMAP: {
          type: 'matrix5x8',
          defaultValue: (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdIconBitmap)('HEART')
        }
      }), lcdBlock('writeDisplayCharacter', 'write LCD character code [CODE]', {
        CODE: numberArg(0)
      }), lcdBlock('drawDisplayIcon', 'LCD image [CATEGORY] [ICON] in character [SLOT] column [X] row [Y]', {
        CATEGORY: {
          type: ArgumentType.STRING,
          menu: 'DISPLAY_ICON_CATEGORY',
          defaultValue: 'ROBOTICS'
        },
        ICON: {
          type: ArgumentType.STRING,
          menu: 'DISPLAY_ICON',
          defaultValue: 'HEART'
        },
        SLOT: {
          type: ArgumentType.STRING,
          menu: 'DISPLAY_SLOT',
          defaultValue: '0'
        },
        X: numberArg(0),
        Y: numberArg(0)
      }), lcdBlock('typeDisplayText', 'type on LCD [TEXT] one character every [INTERVAL] ms', {
        TEXT: {
          type: ArgumentType.STRING,
          defaultValue: 'Ciao!'
        },
        INTERVAL: numberArg(150)
      }), lcdBlock('scrollDisplay', 'scroll LCD [DIRECTION] by [STEPS] positions every [INTERVAL] ms', {
        DIRECTION: {
          type: ArgumentType.STRING,
          menu: 'DISPLAY_DIRECTION',
          defaultValue: 'LEFT'
        },
        STEPS: numberArg(16),
        INTERVAL: numberArg(150)
      }), {
        opcode: 'clearDisplay',
        text: formatMessage({
          id: 'sarduActuators.clearDisplay',
          default: 'clear display',
          description: 'Clear the I2C LCD'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.clearDisplay.tooltip',
          default: 'Clears all text from the display.',
          description: 'I2C LCD clear tooltip'
        })
      }, {
        opcode: 'setDisplayBacklight',
        text: formatMessage({
          id: 'sarduActuators.setDisplayBacklight',
          default: 'set display backlight to [STATE]',
          description: 'Set the I2C LCD backlight'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.setDisplayBacklight.tooltip',
          default: 'Turns the display backlight on or off.',
          description: 'I2C LCD backlight tooltip'
        }),
        arguments: {
          STATE: {
            type: ArgumentType.STRING,
            menu: 'ON_OFF',
            defaultValue: 'ON'
          }
        }
      }, {
        opcode: 'setDisplayCursorStyle',
        text: formatMessage({
          id: 'sarduActuators.setDisplayCursorStyle',
          default: 'set display cursor [VISIBILITY] style [BLINK]',
          description: 'Set the I2C LCD cursor visibility and blink style'
        }),
        blockType: BlockType.COMMAND,
        hideFromPalette: displayUnavailable,
        tooltip: formatMessage({
          id: 'sarduActuators.setDisplayCursorStyle.tooltip',
          default: 'Shows or hides the cursor and enables or disables blinking.',
          description: 'I2C LCD cursor style tooltip'
        }),
        arguments: {
          VISIBILITY: {
            type: ArgumentType.STRING,
            menu: 'SHOW_HIDE',
            defaultValue: 'SHOW'
          },
          BLINK: {
            type: ArgumentType.STRING,
            menu: 'BLINK_STYLE',
            defaultValue: 'BLINK'
          }
        }
      }, ...dcMotor.blocks, ...hBridge.blocks, ...kit.blocks, ...ht8.blocks], formatMessage).filter(_ref6 => {
        let {
          opcode
        } = _ref6;
        return !(0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.isObsoleteBasicBlock)('sarduActuators', opcode) && !Object.values(_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.TM1650_OPERATIONS).includes(opcode) && !['setServoAngle', 'setServoAngleCustom', 'setServoAngleAndWait', 'servoAngle', 'pca9685Initialize', 'pca9685Servo', 'pca9685Pwm', 'pca9685Off', 'ht8Frame', 'max7219Frame'].includes(opcode);
      }),
      menus: _objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, sound.menus), dcMotor.menus), hBridge.menus), kit.menus), ht8.menus), {}, {
        PCA9685_ADDRESS: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.PCA_ADDRESSES]
        },
        PCA9685_CHANNEL: {
          acceptReporters: true,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.PCA_CHANNELS]
        },
        DIGITAL_PIN: {
          acceptReporters: false,
          items: pins
        },
        SERVO_PIN: {
          acceptReporters: false,
          items: pins.map(pin => (selection === null || selection === void 0 ? void 0 : selection.robotId) === 'xrp' && ['16', '17'].includes(pin) ? {
            text: formatMessage({
              id: 'sarduActuators.servoConnector',
              default: 'Servo {connector} (GP{pin})',
              description: 'XRP connector and GPIO'
            }, {
              connector: String(Number(pin) - 15),
              pin
            }),
            value: pin
          } : pin)
        },
        NEO_COLOR: (0,_sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_1__.rgbColorMenu)(formatMessage),
        NEO_MATRIX_SIZE: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_SIZES]
        },
        NEO_MATRIX_GRAPHICS_SIZE: {
          acceptReporters: false,
          items: ['5x5', '8x8', '16x16', '32x8', '8x32', '16x8', '8x16']
        },
        NEO_MATRIX_GRAPHICS_MODE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.graphics.overlay',
              default: 'overlay'
            }),
            value: 'OVERLAY'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.graphics.replace',
              default: 'replace area'
            }),
            value: 'REPLACE'
          }]
        },
        NEO_MATRIX_ICON: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.icon.heart',
              default: 'heart',
              description: 'NeoPixel matrix icon'
            }),
            value: 'HEART'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.icon.smile',
              default: 'smile',
              description: 'NeoPixel matrix icon'
            }),
            value: 'SMILE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.icon.arrowUp',
              default: 'arrow up',
              description: 'NeoPixel matrix icon'
            }),
            value: 'ARROW_UP'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.icon.check',
              default: 'check',
              description: 'NeoPixel matrix icon'
            }),
            value: 'CHECK'
          }, ...matrixIconMenu.map(item => item.value === 'HEART' ? {
            value: 'HEART_8X16',
            text: formatMessage({
              id: 'sarduActuators.matrix8x8.segmentHeart',
              default: 'Heart (8×16 segment)'
            })
          } : item)]
        },
        NEO_MATRIX_ICON_GRADIENT: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.iconGradient.none',
              default: 'solid'
            }),
            value: 'NONE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.iconGradient.horizontal',
              default: 'horizontal'
            }),
            value: 'HORIZONTAL'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.iconGradient.vertical',
              default: 'vertical'
            }),
            value: 'VERTICAL'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.iconGradient.diagonal',
              default: 'diagonal'
            }),
            value: 'DIAGONAL'
          }]
        },
        NEO_MATRIX_MODULES: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_MODULES]
        },
        NEO_MATRIX_TEXT_SIZE: {
          acceptReporters: false,
          items: ['1', '2', '3', '4']
        },
        NEO_MATRIX_COMPOSE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.compose.replace',
              default: 'replace background',
              description: 'NeoPixel matrix scroll rendering mode'
            }),
            value: 'FALSE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.compose.keep',
              default: 'keep background',
              description: 'NeoPixel matrix scroll rendering mode'
            }),
            value: 'TRUE'
          }]
        },
        NEO_MATRIX_FONT: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.font.classic',
              default: 'classic 5x7',
              description: 'NeoPixel matrix font'
            }),
            value: 'CLASSIC'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.font.mono',
              default: 'SARDU-Block Mono',
              description: 'NeoPixel matrix font'
            }),
            value: 'FREE_MONO'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.font.sans',
              default: 'SARDU-Block Sans',
              description: 'NeoPixel matrix font'
            }),
            value: 'FREE_SANS'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.font.serif',
              default: 'SARDU-Block Serif',
              description: 'NeoPixel matrix font'
            }),
            value: 'FREE_SERIF'
          }]
        },
        NEO_MATRIX_ROTATION: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ROTATIONS]
        },
        NEO_MATRIX_ALIGN: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.align.left',
              default: 'left',
              description: 'NeoPixel matrix text alignment'
            }),
            value: 'LEFT'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.align.centerX',
              default: 'center horizontally',
              description: 'NeoPixel matrix text alignment'
            }),
            value: 'CENTER_X'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.align.centerY',
              default: 'center vertically',
              description: 'NeoPixel matrix text alignment'
            }),
            value: 'CENTER_Y'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.align.center',
              default: 'center',
              description: 'NeoPixel matrix text alignment'
            }),
            value: 'CENTER'
          }]
        },
        NEO_MATRIX_BRIGHTNESS_DIRECTION: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.brightnessDirection.forward',
              default: 'left to right'
            }),
            value: 'FORWARD'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.brightnessDirection.reverse',
              default: 'right to left'
            }),
            value: 'REVERSE'
          }]
        },
        NEO_MATRIX_EDGE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.edge.left',
              default: 'to the left',
              description: 'NeoPixel matrix text scroll direction'
            }),
            value: 'LEFT'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.edge.right',
              default: 'to the right',
              description: 'NeoPixel matrix text scroll direction'
            }),
            value: 'RIGHT'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.edge.top',
              default: 'upward',
              description: 'NeoPixel matrix text scroll direction'
            }),
            value: 'TOP'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.edge.bottom',
              default: 'downward',
              description: 'NeoPixel matrix text scroll direction'
            }),
            value: 'BOTTOM'
          }]
        },
        NEO_MATRIX_ORIGIN: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.origin.topLeft',
              default: 'top left',
              description: 'NeoPixel matrix origin'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ORIGINS.TOP_LEFT
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.origin.topRight',
              default: 'top right',
              description: 'NeoPixel matrix origin'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ORIGINS.TOP_RIGHT
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.origin.bottomLeft',
              default: 'bottom left',
              description: 'NeoPixel matrix origin'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ORIGINS.BOTTOM_LEFT
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.origin.bottomRight',
              default: 'bottom right',
              description: 'NeoPixel matrix origin'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ORIGINS.BOTTOM_RIGHT
          }]
        },
        NEO_MATRIX_AXIS: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.axis.rows',
              default: 'rows',
              description: 'NeoPixel matrix scan axis'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_AXES.ROWS
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.axis.columns',
              default: 'columns',
              description: 'NeoPixel matrix scan axis'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_AXES.COLUMNS
          }]
        },
        NEO_MATRIX_PATH: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.path.progressive',
              default: 'progressive',
              description: 'NeoPixel matrix wiring path'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_PATHS.PROGRESSIVE
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.path.zigzag',
              default: 'ZigZag',
              description: 'NeoPixel matrix wiring path'
            }),
            value: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_PATHS.ZIGZAG
          }]
        },
        NEO_MATRIX_COLOR_ORDER: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_COLOR_ORDERS]
        },
        NEO_MATRIX_EFFECT: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.effect.fade',
              default: 'fade'
            }),
            value: 'FADE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.effect.blink',
              default: 'blink'
            }),
            value: 'BLINK'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.effect.wipe',
              default: 'color wipe'
            }),
            value: 'WIPE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.effect.rainbow',
              default: 'rainbow'
            }),
            value: 'RAINBOW'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.effect.sparkles',
              default: 'sparkles'
            }),
            value: 'SPARKLES'
          }]
        },
        NEO_MATRIX_EFFECT_COLOR: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.color.black',
              default: 'black'
            }),
            value: 'BLACK'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.color.red',
              default: 'red'
            }),
            value: 'RED'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.color.green',
              default: 'green'
            }),
            value: 'GREEN'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.color.blue',
              default: 'blue'
            }),
            value: 'BLUE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.color.white',
              default: 'white'
            }),
            value: 'WHITE'
          }]
        },
        NEO_MATRIX_EFFECT_END: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.end.leave',
              default: 'leave'
            }),
            value: 'LEAVE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.end.restore',
              default: 'restore'
            }),
            value: 'RESTORE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.neoMatrix.end.clear',
              default: 'clear'
            }),
            value: 'CLEAR'
          }]
        },
        PWM_PIN: {
          acceptReporters: false,
          items: pwmPins
        },
        CARRIER_RELAY_STATE: {
          acceptReporters: false,
          items: ['OPEN', 'CLOSED']
        },
        LED_STATE: {
          acceptReporters: false,
          items: ['HIGH', 'LOW']
        },
        DISPLAY_MODEL: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.LCD_MODELS]
        },
        DISPLAY_SLOT: {
          acceptReporters: false,
          items: Array.from({
            length: 8
          }, (_, index) => String(index))
        },
        DISPLAY_ICON_CATEGORY: {
          acceptReporters: false,
          items: categoryMenu(Object.keys(_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.LCD_CATEGORIES))
        },
        DISPLAY_ICON: {
          acceptReporters: false,
          items: Object.keys(_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.LCD_CATALOG).map(value => ({
            value,
            text: formatMessage({
              id: "sarduActuators.display.icon.".concat(value),
              default: _sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.LCD_CATALOG[value].en
            })
          }))
        },
        DISPLAY_DIRECTION: {
          acceptReporters: false,
          items: ['LEFT', 'RIGHT'].map(value => ({
            value,
            text: formatMessage({
              id: "sarduActuators.display.direction.".concat(value),
              default: value
            })
          }))
        },
        DISPLAY_ADDRESS: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.LCD_ADDRESSES]
        },
        OLED_FORMAT: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.OLED_FORMATS]
        },
        OLED_ADDRESS: {
          acceptReporters: false,
          items: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.OLED_ADDRESSES.map(item => _objectSpread({}, item))
        },
        OLED_DISPLAY_MODE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.normalDisplay',
              default: 'Normal',
              description: 'OLED display mode'
            }),
            value: 'NORMAL'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.invertedDisplay',
              default: 'Inverted',
              description: 'OLED display mode'
            }),
            value: 'INVERTED'
          }]
        },
        OLED_COLOR: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.white',
              default: 'White',
              description: 'OLED white color'
            }),
            value: 'WHITE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.black',
              default: 'Black',
              description: 'OLED black color'
            }),
            value: 'BLACK'
          }]
        },
        OLED_TEXT_SIZE: {
          acceptReporters: false,
          items: (0,_sardu_block_oled_fonts__WEBPACK_IMPORTED_MODULE_20__.oledFontMenu)()
        },
        OLED_PRINT_ENDING: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.newLine',
              default: 'New line',
              description: 'OLED print newline'
            }),
            value: 'NEWLINE'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.sameLine',
              default: 'Same line',
              description: 'OLED print same line'
            }),
            value: 'SAME_LINE'
          }]
        },
        OLED_IMAGE: {
          acceptReporters: false,
          items: oledImageMenu
        },
        OLED_INSTRUMENT: {
          acceptReporters: false,
          items: Object.entries(_sardu_block_oled_instruments__WEBPACK_IMPORTED_MODULE_43__.OLED_INSTRUMENTS).map(_ref7 => {
            let [value, entry] = _ref7;
            return {
              value,
              text: formatMessage({
                id: 'sarduActuators.instrument.' + value,
                default: entry.en
              })
            };
          })
        },
        OLED_INSTRUMENT_SIZE: {
          acceptReporters: false,
          items: ['32', '48', '64']
        },
        OLED_IMAGE_CATEGORY: {
          acceptReporters: false,
          items: categoryMenu(Object.keys(_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.DISPLAY_CATEGORIES))
        },
        OLED_IMAGE_SCALE: {
          acceptReporters: false,
          items: [{
            text: '16x16',
            value: '16'
          }, {
            text: '32x32',
            value: '32'
          }, {
            text: '48x48',
            value: '48'
          }, {
            text: '64x64',
            value: '64'
          }]
        },
        MATRIX_8X16_ADDRESS: {
          acceptReporters: false,
          items: _sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.HT16K33_ADDRESSES.map(value => ({
            text: value,
            value
          }))
        },
        MATRIX_8X16_ROTATION: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.MATRIX_ROTATIONS]
        },
        MATRIX_8X16_BLINK: {
          acceptReporters: false,
          items: [..._sardu_block_component_defaults__WEBPACK_IMPORTED_MODULE_44__.HT16K33_BLINK]
        },
        MATRIX_8X16_EXPRESSION: {
          acceptReporters: false,
          items: matrixExpressionMenu
        },
        OLED_LOGO: {
          acceptReporters: false,
          items: [{
            text: 'Arduino',
            value: 'ARDUINO'
          }, {
            text: 'Otto',
            value: 'OTTO'
          }, {
            text: 'Espressif',
            value: 'ESPRESSIF'
          }, {
            text: 'Adafruit',
            value: 'ADAFRUIT'
          }, {
            text: 'Bluetooth',
            value: 'BLUETOOTH'
          }]
        },
        MATRIX_8X16_ICON: {
          acceptReporters: false,
          items: matrixIconMenu
        },
        ON_OFF: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.on',
              default: 'On',
              description: 'On menu item'
            }),
            value: 'ON'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.off',
              default: 'Off',
              description: 'Off menu item'
            }),
            value: 'OFF'
          }]
        },
        SHOW_HIDE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.show',
              default: 'Show',
              description: 'Show menu item'
            }),
            value: 'SHOW'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.hide',
              default: 'Hide',
              description: 'Hide menu item'
            }),
            value: 'HIDE'
          }]
        },
        BLINK_STYLE: {
          acceptReporters: false,
          items: [{
            text: formatMessage({
              id: 'sarduActuators.menu.blink',
              default: 'Blinking',
              description: 'Blinking cursor menu item'
            }),
            value: 'BLINK'
          }, {
            text: formatMessage({
              id: 'sarduActuators.menu.noBlink',
              default: 'Not blinking',
              description: 'Non-blinking cursor menu item'
            }),
            value: 'NO_BLINK'
          }]
        }
      })
    }, formatMessage, selection), formatMessage, selection), formatMessage, selection), selection), formatMessage, selection);
    return _objectSpread(_objectSpread({}, info), {}, {
      blocks: info.blocks.map(layoutDisplayBlock)
    });
  }
  _clock() {
    if (!this.clock) this.clock = new _sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.SarduBlockClock();
    return this.clock;
  }
  clockSetTimeZone(args) {
    this._clock().setTimeZone(String(args.ZONE));
  }
  clockSyncInternet(args) {
    return this.timeSources.synchronize(args);
  }
  clockSynchronized() {
    return this.timeSources.synchronized;
  }
  rtcInitialize(args) {
    return this.timeSources.configure(args);
  }
  rtcUse() {
    return this.timeSources.useRtc().then(() => this._scheduleClockRefresh());
  }
  rtcInternalUse() {
    return this.timeSources.useRtc(true).then(() => this._scheduleClockRefresh());
  }
  rtcInternalSetFromClock() {
    return this.timeSources.saveClock(true);
  }
  rtcPart(args) {
    return this.timeSources.part(args);
  }
  rtcValid() {
    return this.timeSources.valid();
  }
  rtcSet(args) {
    return this.timeSources.setRtc(args);
  }
  rtcSetFromClock() {
    return this.timeSources.saveClock();
  }
  clockSet(args) {
    this.timeSources.set(args);
  }
  clockPart(args) {
    if (!_sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.CLOCK_PARTS.includes(args.PART)) throw new RangeError('Invalid clock part');
    return this._clock().parts()[args.PART];
  }
  clockChronograph(args) {
    this._clock().chrono(args.ACTION);
  }
  clockChronographStart() {
    this._clock().chrono('START');
  }
  clockChronographPause() {
    this._clock().chrono('PAUSE');
  }
  clockChronographReset() {
    this._clock().chrono('RESET');
  }
  clockElapsed(args) {
    if (!['MILLIS', 'SECONDS'].includes(args.UNIT)) throw new RangeError('Invalid chronograph unit');
    return this._clock().chronoMillis() / (args.UNIT === 'SECONDS' ? 1000 : 1);
  }
  _cancelClockRefresh(model) {
    if (model) {
      this.clockDisplayEpochs.set(model, (this.clockDisplayEpochs.get(model) || 0) + 1);
      for (const [key, entry] of this.clockWatches) if (entry.model === model) this.clockWatches.delete(key);
    } else {
      this.clockWatches.clear();
      this.timeSources.cancelSources();
    }
    if (!this.clockWatches.size && !this.timeSources.activeRtc && this.clockRefreshTimer !== null) {
      clearTimeout(this.clockRefreshTimer);
      this.clockRefreshTimer = null;
    }
  }
  _scheduleClockRefresh() {
    if (!this.clockWatches.size && !this.timeSources.activeRtc || this.clockRefreshTimer !== null || this.clockRefreshRunning) return;
    // Rendering and transfer time must not shift the next civil-second boundary.
    this.clockRefreshTimer = setTimeout(() => {
      this.clockRefreshTimer = null;
      void this._refreshClocks();
    }, Math.ceil(1000 - this._clock().utcMillis() % 1000));
  }
  _showClock(model) {
    if (model === 'Carrier') return Promise.resolve();
    return this[model === 'Oled' ? '_oled' : '_sh1106']('U', {});
  }
  _refreshClocks() {
    var _this = this;
    return _asyncToGenerator(function* () {
      if (_this.clockRefreshRunning) return;
      const epoch = _this.operationEpoch;
      _this.clockRefreshRunning = true;
      try {
        if (_this.timeSources.activeRtc) {
          var _this$runtime$sarduEd2, _this$runtime$sarduEd3;
          if (((_this$runtime$sarduEd2 = _this.runtime.sarduEdu) === null || _this$runtime$sarduEd2 === void 0 || (_this$runtime$sarduEd2 = _this$runtime$sarduEd2.hardwareSelection) === null || _this$runtime$sarduEd2 === void 0 ? void 0 : _this$runtime$sarduEd2.mode) !== 'realtime' || !((_this$runtime$sarduEd3 = _this.runtime.sarduEduLiveTransport) !== null && _this$runtime$sarduEd3 !== void 0 && _this$runtime$sarduEd3.connected)) {
            _this.timeSources.cancelSources();
          } else yield _this.timeSources.refreshRtc();
        }
        for (const [key, entry] of [..._this.clockWatches]) {
          var _this$runtime$sarduEd4;
          if (_this.clockWatches.get(key) !== entry) continue;
          if (((_this$runtime$sarduEd4 = _this.runtime.sarduEdu) === null || _this$runtime$sarduEd4 === void 0 || (_this$runtime$sarduEd4 = _this$runtime$sarduEd4.hardwareSelection) === null || _this$runtime$sarduEd4 === void 0 ? void 0 : _this$runtime$sarduEd4.mode) !== 'realtime' || !entry.transport.connected || entry.transport !== _this.runtime.sarduEduLiveTransport) {
            _this.clockWatches.delete(key);
            continue;
          }
          if (entry.render) yield entry.render();else {
            yield _this._renderClock(entry.model, entry.kind, entry.args);
            if (_this.clockWatches.get(key) === entry) yield _this._showClock(entry.model);
          }
        }
      } catch (error) {
        if (epoch !== _this.operationEpoch) return;
        _this._cancelClockRefresh();
        console.warn('SARDU-Block _refreshClocks: display refresh stopped', error);
      } finally {
        _this.clockRefreshRunning = false;
        _this._scheduleClockRefresh();
      }
    })();
  }
  _drawClock(model, kind, args, util) {
    var _this$runtime$sarduEd5,
      _this2 = this;
    const epoch = this.operationEpoch,
      version = this.clockDisplayEpochs.get(model) || 0;
    const transport = this.runtime.sarduEduLiveTransport;
    const result = this._renderClock(model, kind, args);
    if (((_this$runtime$sarduEd5 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd5 === void 0 || (_this$runtime$sarduEd5 = _this$runtime$sarduEd5.hardwareSelection) === null || _this$runtime$sarduEd5 === void 0 ? void 0 : _this$runtime$sarduEd5.mode) !== 'realtime' || !(transport !== null && transport !== void 0 && transport.connected)) return result;
    const current = () => epoch === this.operationEpoch && version === (this.clockDisplayEpochs.get(model) || 0) && transport === this.runtime.sarduEduLiveTransport && transport.connected;
    return Promise.resolve(result).then(/*#__PURE__*/_asyncToGenerator(function* () {
      var _util$thread2, _util$thread2$peekSta;
      if (!current()) return;
      yield _this2._showClock(model);
      if (!current()) return;
      const key = model + ':' + ((util === null || util === void 0 || (_util$thread2 = util.thread) === null || _util$thread2 === void 0 || (_util$thread2$peekSta = _util$thread2.peekStack) === null || _util$thread2$peekSta === void 0 ? void 0 : _util$thread2$peekSta.call(_util$thread2)) || "".concat(kind, ":").concat(args.X, ":").concat(args.Y));
      _this2.clockWatches.set(key, {
        model,
        kind,
        args: _objectSpread({}, args),
        transport
      });
      _this2._scheduleClockRefresh();
    }));
  }
  _renderClock(model, kind, args) {
    const fontReady = (0,_sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.prepareClockFont)(kind, args);
    if (fontReady) {
      const epoch = this.operationEpoch,
        transport = this.runtime.sarduEduLiveTransport;
      const version = this.clockDisplayEpochs.get(model) || 0;
      return fontReady.then(() => {
        if (epoch !== this.operationEpoch || transport !== this.runtime.sarduEduLiveTransport || version !== (this.clockDisplayEpochs.get(model) || 0)) return;
        return this._renderClock(model, kind, args);
      });
    }
    const clock = this._clock();
    const frame = (0,_sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.clockFrame)(kind, _objectSpread(_objectSpread({}, args), {}, {
      WEEKDAYS: this.formatMessage({
        id: 'sarduActuators.clock.weekdays',
        default: 'MTWTFSS'
      })
    }), clock.parts(), clock.chronoMillis());
    if (model !== 'Carrier') return this[model === 'Oled' ? '_oled' : '_sh1106']('CLOCK_FRAME', _objectSpread({
      FRAME: frame
    }, args), 'FRAME', 'X', 'Y');
    const epoch = this.operationEpoch,
      transport = this.runtime.sarduEduLiveTransport;
    let pending = Promise.resolve();
    const stride = Math.ceil(frame.width / 8);
    for (let top = 0; top < frame.height; top += 64) for (let left = 0; left < frame.width; left += 64) {
      const width = Math.min(64, frame.width - left),
        height = Math.min(64, frame.height - top);
      let hex = '';
      for (let y = 0; y < height; y++) for (let x = 0; x < Math.ceil(width / 8); x++) {
        hex += frame.data[(top + y) * stride + left / 8 + x].toString(16).padStart(2, '0');
      }
      pending = pending.then(() => {
        if (epoch !== this.operationEpoch || transport !== this.runtime.sarduEduLiveTransport) return;
        return this._carrier('M', Number(args.X) + left, Number(args.Y) + top, width, height, hex);
      });
    }
    return pending;
  }
  drawOledAnalogClock(args, util) {
    return this._drawClock('Oled', 'A', args, util);
  }
  drawOledDigitalClock(args, util) {
    return this._drawClock('Oled', 'D', args, util);
  }
  drawOledCalendar(args, util) {
    return this._drawClock('Oled', 'C', args, util);
  }
  drawSh1106AnalogClock(args, util) {
    return this._drawClock('Sh1106', 'A', args, util);
  }
  drawSh1106DigitalClock(args, util) {
    return this._drawClock('Sh1106', 'D', args, util);
  }
  drawSh1106Calendar(args, util) {
    return this._drawClock('Sh1106', 'C', args, util);
  }
  carrierDrawAnalogClock(args, util) {
    return this._drawClock('Carrier', 'A', args, util);
  }
  carrierDrawDigitalClock(args, util) {
    return this._drawClock('Carrier', 'D', args, util);
  }
  carrierDrawCalendar(args, util) {
    return this._drawClock('Carrier', 'C', args, util);
  }
  _watchContext(display, util) {
    var _util$thread3, _util$thread3$peekSta;
    if (display === 'Gc9a01') {
      const context = this._gc9a01Context(util);
      return _objectSpread(_objectSpread({}, context), {}, {
        profile: 'Gc9a01:' + context.owner,
        model: 'Gc9a01:' + context.owner
      });
    }
    return {
      owner: 'Carrier',
      profile: 'Carrier',
      model: 'Carrier',
      key: (util === null || util === void 0 || (_util$thread3 = util.thread) === null || _util$thread3 === void 0 || (_util$thread3$peekSta = _util$thread3.peekStack) === null || _util$thread3$peekSta === void 0 ? void 0 : _util$thread3$peekSta.call(_util$thread3)) || 'styled'
    };
  }
  _setWatchStyle(display, args, util) {
    var _this$runtime$sarduEd6;
    if (((_this$runtime$sarduEd6 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd6 === void 0 || (_this$runtime$sarduEd6 = _this$runtime$sarduEd6.hardwareSelection) === null || _this$runtime$sarduEd6 === void 0 ? void 0 : _this$runtime$sarduEd6.mode) !== 'realtime') return;
    const context = this._watchContext(display, util);
    this.watchProfiles.configure(context.profile, args, (0,_sardu_block_display_profiles__WEBPACK_IMPORTED_MODULE_37__.displayProfile)(context.componentId || 'mkr-iot-carrier-rev1'));
  }
  _setWatchColors(display, args, util) {
    var _this$runtime$sarduEd7;
    if (((_this$runtime$sarduEd7 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd7 === void 0 || (_this$runtime$sarduEd7 = _this$runtime$sarduEd7.hardwareSelection) === null || _this$runtime$sarduEd7 === void 0 ? void 0 : _this$runtime$sarduEd7.mode) !== 'realtime') return;
    this.watchProfiles.colors(this._watchContext(display, util).profile, args);
  }
  setGc9a01ClockStyle(args, util) {
    return this._setWatchStyle('Gc9a01', args, util);
  }
  setGc9a01ClockColors(args, util) {
    return this._setWatchColors('Gc9a01', args, util);
  }
  carrierSetClockStyle(args, util) {
    return this._setWatchStyle('Carrier', args, util);
  }
  carrierSetClockColors(args, util) {
    return this._setWatchColors('Carrier', args, util);
  }
  clockStyleColor(args) {
    return (0,_clock_models_sardu_block_watch_profiles__WEBPACK_IMPORTED_MODULE_35__.watchPresetColor)(args);
  }
  _drawStyledWatch(display, kind, args, util) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      var _this3$runtime$sarduE;
      if (((_this3$runtime$sarduE = _this3.runtime.sarduEdu) === null || _this3$runtime$sarduE === void 0 || (_this3$runtime$sarduE = _this3$runtime$sarduE.hardwareSelection) === null || _this3$runtime$sarduE === void 0 ? void 0 : _this3$runtime$sarduE.mode) !== 'realtime') return;
      const context = _this3._watchContext(display, util),
        options = _this3.watchProfiles.snapshot(context.profile, kind);
      (0,_clock_models_sardu_block_watch_catalog__WEBPACK_IMPORTED_MODULE_36__.requireWatchDisplay)(options.model, (0,_sardu_block_display_profiles__WEBPACK_IMPORTED_MODULE_37__.displayProfile)(context.componentId || 'mkr-iot-carrier-rev1'));
      const clock = _this3._clock(),
        transport = _this3.runtime.sarduEduLiveTransport,
        epoch = _this3.operationEpoch;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('Clock: Live transport is not connected');
      const version = _this3.clockDisplayEpochs.get(context.model) || 0;
      const current = () => epoch === _this3.operationEpoch && version === (_this3.clockDisplayEpochs.get(context.model) || 0) && transport === _this3.runtime.sarduEduLiveTransport && transport.connected;
      const asset = yield (0,_clock_models_sardu_block_watch_loading__WEBPACK_IMPORTED_MODULE_38__.loadWatchAsset)(options.model);
      if (!current()) return;
      if (display === 'Carrier' && _this3.carrierFrameTransport !== transport) {
        var _this3$carrierFrameWr;
        (_this3$carrierFrameWr = _this3.carrierFrameWriter) === null || _this3$carrierFrameWr === void 0 || _this3$carrierFrameWr.invalidate();
        _this3.carrierFrameTransport = transport;
        _this3.carrierFrameWriter = new _clock_models_sardu_block_tft_frame_writer__WEBPACK_IMPORTED_MODULE_40__["default"]((bounds, pixels, valid) => transport.writeCarrierColorRegion(bounds.x, bounds.y, bounds.width, bounds.height, pixels, valid), transport.writeTftRegions ? (regions, valid) => transport.writeTftRegions('carrierColor', 0, regions, valid) : null);
      }
      const writer = _this3.carrierFrameWriter;
      const render = () => {
        if (!current()) return Promise.resolve();
        const profile = asset.panel ? display === 'Gc9a01' ? _this3.gc9a01.profile(context.owner) : (0,_sardu_block_display_profiles__WEBPACK_IMPORTED_MODULE_37__.displayProfile)(context.componentId || 'mkr-iot-carrier-rev1') : undefined;
        const frame = (0,_clock_models_sardu_block_watch_raster__WEBPACK_IMPORTED_MODULE_39__.watchFrame)(asset, _objectSpread(_objectSpread({}, options), {}, {
          weekdays: _this3.formatMessage({
            id: 'sarduActuators.clock.weekdays',
            default: 'MTWTFSS'
          }) === 'MTWTFSS' ? 'EN' : 'IT'
        }), clock.parts(), clock.chronoMillis(), profile);
        const placement = (0,_clock_models_sardu_block_watch_placement__WEBPACK_IMPORTED_MODULE_33__.watchPlacement)(asset, options, display === 'Gc9a01' ? _this3.gc9a01.profile(context.owner) : {
          width: 240,
          height: 240
        }, frame);
        if (display === 'Gc9a01') return _this3.gc9a01.frame(context.owner, context.key, frame, placement);
        if (placement.positioned) {
          const x = Math.max(0, placement.x),
            y = Math.max(0, placement.y),
            right = Math.min(240, placement.x + frame.width),
            bottom = Math.min(240, placement.y + frame.height);
          if (x >= right || y >= bottom) return Promise.resolve();
          const pixels = new Uint16Array((right - x) * (bottom - y));
          for (let row = y; row < bottom; row++) pixels.set(frame.pixels.subarray((row - placement.y) * frame.width + x - placement.x, (row - placement.y) * frame.width + right - placement.x), (row - y) * (right - x));
          return writer.write({
            x,
            y,
            width: right - x,
            height: bottom - y
          }, pixels, current);
        }
        let pixels = frame.pixels;
        if (frame.width !== 240 || frame.height !== 240) {
          pixels = new Uint16Array(240 * 240);
          pixels.fill(options.background);
          const left = Math.floor((240 - frame.width) / 2),
            top = Math.floor((240 - frame.height) / 2);
          for (let y = 0; y < frame.height; y++) pixels.set(frame.pixels.subarray(y * frame.width, (y + 1) * frame.width), (top + y) * 240 + left);
        }
        return writer.write({
          x: 0,
          y: 0,
          width: 240,
          height: 240
        }, pixels, current);
      };
      return Promise.resolve(render()).then(() => {
        if (!current()) return;
        _this3.clockWatches.set(context.model + ':' + context.key, {
          model: context.model,
          kind,
          args: options,
          transport,
          render
        });
        _this3._scheduleClockRefresh();
      });
    })();
  }
  drawGc9a01StyledAnalogClock(args, util) {
    return this._drawStyledWatch('Gc9a01', 'A', args, util);
  }
  drawGc9a01StyledDigitalClock(args, util) {
    return this._drawStyledWatch('Gc9a01', 'D', args, util);
  }
  carrierDrawStyledAnalogClock(args, util) {
    return this._drawStyledWatch('Carrier', 'A', args, util);
  }
  carrierDrawStyledDigitalClock(args, util) {
    return this._drawStyledWatch('Carrier', 'D', args, util);
  }
  _drawConfiguredWatch(display, kind, args, util) {
    var _this$runtime$sarduEd8;
    if (((_this$runtime$sarduEd8 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd8 === void 0 || (_this$runtime$sarduEd8 = _this$runtime$sarduEd8.hardwareSelection) === null || _this$runtime$sarduEd8 === void 0 ? void 0 : _this$runtime$sarduEd8.mode) !== 'realtime') return;
    this._setWatchStyle(display, args, util);
    this._setWatchColors(display, args, util);
    return this._drawStyledWatch(display, kind, args, util);
  }
  drawGc9a01AnalogWatch(args, util) {
    return this._drawConfiguredWatch('Gc9a01', 'A', args, util);
  }
  drawGc9a01DigitalWatch(args, util) {
    return this._drawConfiguredWatch('Gc9a01', 'D', args, util);
  }
  carrierDrawAnalogWatch(args, util) {
    return this._drawConfiguredWatch('Carrier', 'A', args, util);
  }
  carrierDrawDigitalWatch(args, util) {
    return this._drawConfiguredWatch('Carrier', 'D', args, util);
  }
  _gc9a01Context(util) {
    var _project$families;
    const block = (util === null || util === void 0 ? void 0 : util.thread) && util.target.blocks.getBlock(util.thread.peekStack());
    const project = this.runtime.sarduEdu;
    const family = project === null || project === void 0 || (_project$families = project.families) === null || _project$families === void 0 ? void 0 : _project$families.find(item => item.id === project.activeFamilyId);
    const components = (family === null || family === void 0 ? void 0 : family.components.filter(item => ['tft-gc9a01', 'tft-rb-tft18'].includes(item.componentId))) || [];
    const owner = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_23__.getBlockComponentId)(block) || (components.length === 1 ? components[0].id : null);
    const slot = components.findIndex(item => item.id === owner) + 1;
    if (!owner || slot < 1 || slot > 2 || !(block !== null && block !== void 0 && block.id)) throw new Error('GC9A01: block has no matching display owner');
    return {
      owner,
      slot,
      key: block.id,
      componentId: components[slot - 1].componentId
    };
  }
  gc9a01Color(args) {
    return (0,_sardu_block_gc9a01__WEBPACK_IMPORTED_MODULE_29__.rgb565)(args.RED, args.GREEN, args.BLUE);
  }
  initializeGc9a01(args, util) {
    var _this4 = this;
    return _asyncToGenerator(function* () {
      var _this4$runtime$sarduE;
      if (((_this4$runtime$sarduE = _this4.runtime.sarduEdu) === null || _this4$runtime$sarduE === void 0 || (_this4$runtime$sarduE = _this4$runtime$sarduE.hardwareSelection) === null || _this4$runtime$sarduE === void 0 ? void 0 : _this4$runtime$sarduE.mode) !== 'realtime') return;
      const epoch = _this4.operationEpoch;
      const reset = _this4.liveSetupReset;
      if (reset) try {
        yield reset;
      } finally {
        if (_this4.liveSetupReset === reset) _this4.liveSetupReset = null;
      }
      if (epoch !== _this4.operationEpoch) return;
      const {
        owner,
        slot,
        componentId
      } = _this4._gc9a01Context(util);
      _this4._cancelClockRefresh('Gc9a01:' + owner);
      return _this4.gc9a01.configure(owner, slot, _objectSpread(_objectSpread({}, args), {}, {
        PROFILE: componentId
      }));
    })();
  }
  setGc9a01Background(args, util) {
    var _this$runtime$sarduEd9;
    if (((_this$runtime$sarduEd9 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd9 === void 0 || (_this$runtime$sarduEd9 = _this$runtime$sarduEd9.hardwareSelection) === null || _this$runtime$sarduEd9 === void 0 ? void 0 : _this$runtime$sarduEd9.mode) !== 'realtime') return;
    return this.gc9a01.background(this._gc9a01Context(util).owner, args.COLOR);
  }
  clearGc9a01(args, util) {
    var _this$runtime$sarduEd10;
    if (((_this$runtime$sarduEd10 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd10 === void 0 || (_this$runtime$sarduEd10 = _this$runtime$sarduEd10.hardwareSelection) === null || _this$runtime$sarduEd10 === void 0 ? void 0 : _this$runtime$sarduEd10.mode) !== 'realtime') return;
    const {
      owner
    } = this._gc9a01Context(util);
    this._cancelClockRefresh('Gc9a01:' + owner);
    return this.gc9a01.clear(owner);
  }
  setGc9a01Offset(args, util) {
    var _this$runtime$sarduEd11;
    if (((_this$runtime$sarduEd11 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd11 === void 0 || (_this$runtime$sarduEd11 = _this$runtime$sarduEd11.hardwareSelection) === null || _this$runtime$sarduEd11 === void 0 ? void 0 : _this$runtime$sarduEd11.mode) !== 'realtime') return;
    return this.gc9a01.offset(this._gc9a01Context(util).owner, args.X, args.Y);
  }
  setGc9a01PanelProfile(args, util) {
    var _this$runtime$sarduEd12;
    if (((_this$runtime$sarduEd12 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd12 === void 0 || (_this$runtime$sarduEd12 = _this$runtime$sarduEd12.hardwareSelection) === null || _this$runtime$sarduEd12 === void 0 ? void 0 : _this$runtime$sarduEd12.mode) !== 'realtime') return;
    return this.gc9a01.panelProfile(this._gc9a01Context(util).owner, args.PROFILE);
  }
  _gc9a01Shape(kind, args, util) {
    var _this$runtime$sarduEd13;
    if (((_this$runtime$sarduEd13 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd13 === void 0 || (_this$runtime$sarduEd13 = _this$runtime$sarduEd13.hardwareSelection) === null || _this$runtime$sarduEd13 === void 0 ? void 0 : _this$runtime$sarduEd13.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    return this.gc9a01.shape(owner, key, kind, args);
  }
  drawGc9a01Line(args, util) {
    return this._gc9a01Shape('line', args, util);
  }
  drawGc9a01Rect(args, util) {
    return this._gc9a01Shape('rect', args, util);
  }
  drawGc9a01Circle(args, util) {
    return this._gc9a01Shape('circle', args, util);
  }
  drawGc9a01Eye(args, util) {
    var _this$runtime$sarduEd14;
    if (((_this$runtime$sarduEd14 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd14 === void 0 || (_this$runtime$sarduEd14 = _this$runtime$sarduEd14.hardwareSelection) === null || _this$runtime$sarduEd14 === void 0 ? void 0 : _this$runtime$sarduEd14.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    return this.gc9a01.eye(owner, key, args);
  }
  _gc9a01Text(args, util, centered) {
    var _this$runtime$sarduEd15;
    if (((_this$runtime$sarduEd15 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd15 === void 0 || (_this$runtime$sarduEd15 = _this$runtime$sarduEd15.hardwareSelection) === null || _this$runtime$sarduEd15 === void 0 ? void 0 : _this$runtime$sarduEd15.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    return this.gc9a01.text(owner, key, args, centered);
  }
  printGc9a01At(args, util) {
    return this._gc9a01Text(args, util, false);
  }
  printGc9a01Centered(args, util) {
    return this._gc9a01Text(args, util, true);
  }
  _gc9a01Clock(kind, args, util) {
    var _this$runtime$sarduEd16;
    if (((_this$runtime$sarduEd16 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd16 === void 0 || (_this$runtime$sarduEd16 = _this$runtime$sarduEd16.hardwareSelection) === null || _this$runtime$sarduEd16 === void 0 ? void 0 : _this$runtime$sarduEd16.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    const clock = this._clock(),
      transport = this.runtime.sarduEduLiveTransport;
    const epoch = this.operationEpoch,
      model = 'Gc9a01:' + owner;
    const version = this.clockDisplayEpochs.get(model) || 0;
    const options = _objectSpread(_objectSpread({}, args), {}, {
      SOURCE: 'CLOCK',
      WEEKDAYS: this.formatMessage({
        id: 'sarduActuators.clock.weekdays',
        default: 'MTWTFSS'
      })
    });
    const render = () => this.gc9a01.bitmap(owner, key, (0,_sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.clockFrame)(kind, options, clock.parts(), clock.chronoMillis()), options);
    const current = () => epoch === this.operationEpoch && version === (this.clockDisplayEpochs.get(model) || 0) && transport === this.runtime.sarduEduLiveTransport && (transport === null || transport === void 0 ? void 0 : transport.connected);
    const pending = (0,_sardu_block_clock__WEBPACK_IMPORTED_MODULE_14__.prepareClockFont)(kind, options);
    const rendered = pending ? pending.then(() => current() ? render() : undefined) : render();
    return Promise.resolve(rendered).then(() => {
      if (!current()) return;
      this.clockWatches.set(model + ':' + key, {
        model,
        transport,
        render
      });
      this._scheduleClockRefresh();
    });
  }
  drawGc9a01AnalogClock(args, util) {
    return this._gc9a01Clock('A', args, util);
  }
  drawGc9a01DigitalClock(args, util) {
    return this._gc9a01Clock('D', args, util);
  }
  drawGc9a01Calendar(args, util) {
    return this._gc9a01Clock('C', args, util);
  }
  _gc9a01Bitmap(args, util, logo) {
    var _this$runtime$sarduEd17;
    if (((_this$runtime$sarduEd17 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd17 === void 0 || (_this$runtime$sarduEd17 = _this$runtime$sarduEd17.hardwareSelection) === null || _this$runtime$sarduEd17 === void 0 ? void 0 : _this$runtime$sarduEd17.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    const frame = (0,_sardu_block_gc9a01_artwork__WEBPACK_IMPORTED_MODULE_30__.gc9a01Bitmap)(logo ? args.LOGO : args.IMAGE, args.SCALE, logo);
    return this.gc9a01.bitmap(owner, key, frame, logo ? _objectSpread(_objectSpread({}, args), {}, {
      COLOR: '#ffffff'
    }) : args, logo);
  }
  drawGc9a01Image(args, util) {
    return this._gc9a01Bitmap(args, util, false);
  }
  drawGc9a01Logo(args, util) {
    return this._gc9a01Bitmap(args, util, true);
  }
  drawGc9a01Instrument(args, util) {
    var _this$runtime$sarduEd18;
    if (((_this$runtime$sarduEd18 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd18 === void 0 || (_this$runtime$sarduEd18 = _this$runtime$sarduEd18.hardwareSelection) === null || _this$runtime$sarduEd18 === void 0 ? void 0 : _this$runtime$sarduEd18.mode) !== 'realtime') return;
    const {
      owner,
      key
    } = this._gc9a01Context(util);
    return this.gc9a01.bitmap(owner, key, (0,_sardu_block_oled_instruments__WEBPACK_IMPORTED_MODULE_43__.instrumentFrame)(args.INSTRUMENT, args.SIZE, args.VALUE, args.MIN, args.MAX), args);
  }
  setLed(args) {
    var _this$runtime2;
    if (((_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduEdu) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.hardwareSelection) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in setLed'));
    return typeof transport.writeLed === 'function' ? transport.writeLed(String(args.PIN), String(args.STATE)) : transport.writeDigital(String(args.PIN), String(args.STATE));
  }
  setLedBrightness(args) {
    return (0,_sardu_block_led_pwm__WEBPACK_IMPORTED_MODULE_4__.runLedBrightness)(this.runtime, args.PIN, args.BRIGHTNESS, this.formatMessage);
  }
  rgbLedColor(args) {
    var _this5 = this;
    return _asyncToGenerator(function* () {
      var _this5$runtime;
      const selection = (_this5$runtime = _this5.runtime) === null || _this5$runtime === void 0 || (_this5$runtime = _this5$runtime.sarduEdu) === null || _this5$runtime === void 0 ? void 0 : _this5$runtime.hardwareSelection;
      const {
        pins,
        values
      } = (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.rgbLedConfiguration)(selection, args);
      if (selection.mode !== 'realtime') return;
      const transport = _this5.runtime.sarduEduLiveTransport,
        epoch = _this5.operationEpoch;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_RGB_NOT_CONNECTED');
      const percentPwm = ['microbit-more', 'sardu-block-microbit'].includes(selection.backendId);
      for (let index = 0; index < pins.length; index++) {
        if (epoch !== _this5.operationEpoch) return;
        yield transport.writePwm(pins[index], percentPwm ? values[index] * 100 / 255 : values[index]);
      }
    })();
  }
  _matrix8x8Startup(args, util) {
    var _this$runtime$sarduEd19;
    if (!util || ((_this$runtime$sarduEd19 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd19 === void 0 || (_this$runtime$sarduEd19 = _this$runtime$sarduEd19.hardwareSelection) === null || _this$runtime$sarduEd19 === void 0 ? void 0 : _this$runtime$sarduEd19.mode) !== 'realtime') return args;
    const block = util.target.blocks.getBlock(util.thread.peekStack());
    const wiring = (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.matrix8x8Startup)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
    return _objectSpread(_objectSpread({}, args), wiring);
  }
  ht8Initialize(args, util) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Initialize', this._matrix8x8Startup(args, util), this.ht8Configurations);
  }
  ht8Frame(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Frame', args, this.ht8Configurations);
  }
  ht8Image(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Image', args, this.ht8Configurations);
  }
  ht8Drawing(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Drawing', args, this.ht8Configurations);
  }
  ht8ScrollText(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8ScrollText', args, this.ht8Configurations);
  }
  ht8Pixel(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Pixel', args, this.ht8Configurations);
  }
  ht8Text(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Text', args, this.ht8Configurations);
  }
  ht8Brightness(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Brightness', args, this.ht8Configurations);
  }
  ht8Clear(args) {
    return (0,_sardu_block_ht16k33__WEBPACK_IMPORTED_MODULE_10__.runHt8)(this.runtime, 'ht8Clear', args, this.ht8Configurations);
  }
  _pcaComponent(util) {
    var _project$families2;
    const block = (util === null || util === void 0 ? void 0 : util.thread) && util.target.blocks.getBlock(util.thread.peekStack());
    const project = this.runtime.sarduEdu;
    const family = project === null || project === void 0 || (_project$families2 = project.families) === null || _project$families2 === void 0 ? void 0 : _project$families2.find(item => item.id === project.activeFamilyId);
    const components = (family === null || family === void 0 ? void 0 : family.components.filter(item => item.componentId === 'pca9685')) || [];
    for (const [address, owner] of this.pcaAddressOwners) {
      if (!components.some(item => item.id === owner)) {
        this.pcaAddressOwners.delete(address);
        this.pcaServoProfiles.delete(owner);
      }
    }
    const id = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_23__.getBlockComponentId)(block) || (components.length === 1 ? components[0].id : null);
    if (!id || !components.some(item => item.id === id)) throw new Error('PCA9685: block has no matching module owner');
    return id;
  }
  _configurePcaServos(args, util) {
    var _this6 = this;
    return _asyncToGenerator(function* () {
      var _this6$runtime;
      if (((_this6$runtime = _this6.runtime) === null || _this6$runtime === void 0 || (_this6$runtime = _this6$runtime.sarduEdu) === null || _this6$runtime === void 0 || (_this6$runtime = _this6$runtime.hardwareSelection) === null || _this6$runtime === void 0 ? void 0 : _this6$runtime.mode) !== 'realtime') return;
      const block = (util === null || util === void 0 ? void 0 : util.thread) && util.target.blocks.getBlock(util.thread.peekStack());
      (0,_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.validatePca9685Startup)(_this6.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup');
      const id = _this6._pcaComponent(util),
        profile = (0,_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.pcaServoProfile)(args),
        epoch = _this6.operationEpoch;
      const owner = _this6.pcaAddressOwners.get(profile.ADDRESS);
      if (owner && owner !== id) throw new Error('PCA9685: this I2C address belongs to another module');
      for (const [address, component] of _this6.pcaAddressOwners) if (component === id) _this6.pcaAddressOwners.delete(address);
      _this6.pcaAddressOwners.set(profile.ADDRESS, id);
      _this6.pcaServoProfiles.delete(id);
      try {
        yield _this6.pca9685.configure(profile);
        if (epoch === _this6.operationEpoch && _this6.pca9685.configurations.has(profile.ADDRESS)) _this6.pcaServoProfiles.set(id, profile);
      } catch (error) {
        if (epoch === _this6.operationEpoch && _this6.pcaAddressOwners.get(profile.ADDRESS) === id) _this6.pcaAddressOwners.delete(profile.ADDRESS);
        throw error;
      }
    })();
  }
  dcMotorConfigure(args) {
    return (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.runDcMotorComponent)(this.runtime, 'configure', args);
  }
  hBridgePower(args) {
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.runHBridge)(this.runtime, args);
  }
  hBridgeStop(args) {
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.runHBridge)(this.runtime, args, true);
  }
  fanPower(args) {
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.runHBridge)(this.runtime, args, false, true);
  }
  setRelay(args) {
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.runRelay)(this.runtime, args);
  }
  setActiveBuzzer(args) {
    return (0,_sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_7__.runActiveBuzzer)(this.runtime, args);
  }
  tm1650Text(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runKitPeripheral)(this.runtime, 'tm1650Text', args);
  }
  tm1650Brightness(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runKitPeripheral)(this.runtime, 'tm1650Brightness', args);
  }
  tm1650Clear(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runKitPeripheral)(this.runtime, 'tm1650Clear', args);
  }
  _tm1650StartupPins(util) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.tm1650StartupPins)(this.runtime.targets.filter(target => target.isOriginal !== false), (util === null || util === void 0 ? void 0 : util.thread) && util.target.blocks.getBlock(util.thread.peekStack()), 'sarduBoard_liveSetup');
  }
  tm1650Configure(args, util) {
    var _this$runtime3;
    if (((_this$runtime3 = this.runtime) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.sarduEdu) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.hardwareSelection) === null || _this$runtime3 === void 0 ? void 0 : _this$runtime3.mode) === 'realtime') {
      return this.tm1650Clear(this._tm1650StartupPins(util));
    }
  }
  _runConfiguredTm1650(opcode, args, util) {
    var _this$runtime4;
    if (((_this$runtime4 = this.runtime) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.sarduEdu) === null || _this$runtime4 === void 0 || (_this$runtime4 = _this$runtime4.hardwareSelection) === null || _this$runtime4 === void 0 ? void 0 : _this$runtime4.mode) === 'realtime') {
      return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runKitPeripheral)(this.runtime, opcode, _objectSpread(_objectSpread({}, args), this._tm1650StartupPins(util)));
    }
  }
  tm1650Show(args, util) {
    return this._runConfiguredTm1650('tm1650Text', args, util);
  }
  tm1650SetBrightness(args, util) {
    return this._runConfiguredTm1650('tm1650Brightness', args, util);
  }
  tm1650Erase(args, util) {
    return this._runConfiguredTm1650('tm1650Clear', args, util);
  }
  max7219Frame(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runKitPeripheral)(this.runtime, 'max7219Frame', args);
  }
  max7219Initialize(args, util) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Initialize', this._matrix8x8Startup(args, util), this.max8Configurations);
  }
  max7219Image(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Image', args, this.max8Configurations);
  }
  max7219Drawing(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Drawing', args, this.max8Configurations);
  }
  max7219Pixel(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Pixel', args, this.max8Configurations);
  }
  max7219Text(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Text', args, this.max8Configurations);
  }
  max7219ScrollText(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219ScrollText', args, this.max8Configurations);
  }
  max7219Brightness(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Brightness', args, this.max8Configurations);
  }
  max7219Clear(args) {
    return (0,_sardu_block_kit_peripherals__WEBPACK_IMPORTED_MODULE_8__.runMaxMatrix)(this.runtime, 'max7219Clear', args, this.max8Configurations);
  }
  dcMotorPower(args) {
    return (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.runDcMotorComponent)(this.runtime, 'power', args);
  }
  dcMotorStop(args) {
    return (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.runDcMotorComponent)(this.runtime, 'stop', args);
  }
  dcMotorEncoder(args) {
    return (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.runDcMotorComponent)(this.runtime, 'encoder', args);
  }
  dcMotorResetEncoder(args) {
    return (0,_sardu_block_dc_motor__WEBPACK_IMPORTED_MODULE_6__.runDcMotorComponent)(this.runtime, 'reset', args);
  }
  pca9685ConfigureServos(args, util) {
    return this._configurePcaServos(_objectSpread(_objectSpread({}, _sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.PCA9685_SERVO_PRESET), {}, {
      ADDRESS: args.ADDRESS
    }), util);
  }
  pca9685ConfigureCustom(args, util) {
    return this._configurePcaServos(args, util);
  }
  _pcaServoProfile(util) {
    const profile = this.pcaServoProfiles.get(this._pcaComponent(util));
    const configured = profile && this.pca9685.configurations.get(profile.ADDRESS);
    if (!profile || (configured === null || configured === void 0 ? void 0 : configured.prescale) !== profile.prescale || configured.transport !== this.runtime.sarduEduLiveTransport) throw new Error('PCA9685: configure this module before moving its motors');
    return profile;
  }
  pca9685MoveServo(args, util) {
    var _this$runtime5;
    if (((_this$runtime5 = this.runtime) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.sarduEdu) === null || _this$runtime5 === void 0 || (_this$runtime5 = _this$runtime5.hardwareSelection) === null || _this$runtime5 === void 0 ? void 0 : _this$runtime5.mode) !== 'realtime') return;
    const profile = this._pcaServoProfile(util);
    return this.pca9685.output({
      ADDRESS: profile.ADDRESS,
      CHANNEL: args.CHANNEL,
      TICKS: (0,_sardu_block_pca9685_profile__WEBPACK_IMPORTED_MODULE_22__.pcaServoTicks)(args.ANGLE, profile)
    });
  }
  pca9685StopServo(args, util) {
    var _this$runtime6;
    if (((_this$runtime6 = this.runtime) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.sarduEdu) === null || _this$runtime6 === void 0 || (_this$runtime6 = _this$runtime6.hardwareSelection) === null || _this$runtime6 === void 0 ? void 0 : _this$runtime6.mode) !== 'realtime') return;
    return this.pca9685.output({
      ADDRESS: this._pcaServoProfile(util).ADDRESS,
      CHANNEL: args.CHANNEL,
      TICKS: 0
    });
  }
  pca9685Initialize(args) {
    var _this$runtime7;
    if (((_this$runtime7 = this.runtime) === null || _this$runtime7 === void 0 || (_this$runtime7 = _this$runtime7.sarduEdu) === null || _this$runtime7 === void 0 || (_this$runtime7 = _this$runtime7.hardwareSelection) === null || _this$runtime7 === void 0 ? void 0 : _this$runtime7.mode) === 'realtime') return this.pca9685.configure(args);
  }
  pca9685Servo(args) {
    var _this$runtime8;
    if (((_this$runtime8 = this.runtime) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.sarduEdu) === null || _this$runtime8 === void 0 || (_this$runtime8 = _this$runtime8.hardwareSelection) === null || _this$runtime8 === void 0 ? void 0 : _this$runtime8.mode) === 'realtime') return this.pca9685.output(args, true);
  }
  pca9685Pwm(args) {
    var _this$runtime9;
    if (((_this$runtime9 = this.runtime) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.sarduEdu) === null || _this$runtime9 === void 0 || (_this$runtime9 = _this$runtime9.hardwareSelection) === null || _this$runtime9 === void 0 ? void 0 : _this$runtime9.mode) === 'realtime') return this.pca9685.output(args);
  }
  pca9685Off(args) {
    return this.pca9685Pwm(_objectSpread(_objectSpread({}, args), {}, {
      TICKS: 0
    }));
  }
  _servoStartup(args, util) {
    var _util$target2, _util$thread4;
    const block = args.mutation ? {
      mutation: args.mutation
    } : util === null || util === void 0 || (_util$target2 = util.target) === null || _util$target2 === void 0 ? void 0 : _util$target2.blocks.getBlock((_util$thread4 = util.thread) === null || _util$thread4 === void 0 ? void 0 : _util$thread4.peekStack());
    return (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup', this.runtime.sarduEdu.hardwareSelection);
  }
  servoConfigure(args, util) {
    var _this7 = this;
    return _asyncToGenerator(function* () {
      var _this7$runtime$sarduE, _transport$configureS;
      if (((_this7$runtime$sarduE = _this7.runtime.sarduEdu) === null || _this7$runtime$sarduE === void 0 || (_this7$runtime$sarduE = _this7$runtime$sarduE.hardwareSelection) === null || _this7$runtime$sarduE === void 0 ? void 0 : _this7$runtime$sarduE.mode) !== 'realtime') return;
      const {
        pin,
        calibration
      } = _this7._servoStartup({}, util);
      const transport = _this7.runtime.sarduEduLiveTransport;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_SERVO_NOT_CONNECTED');
      if (calibration && !transport.configureServo) throw new Error('SARDUBLOCK_SERVO_CALIBRATION_UNSUPPORTED');
      const epoch = _this7.operationEpoch;
      yield (_transport$configureS = transport.configureServo) === null || _transport$configureS === void 0 ? void 0 : _transport$configureS.call(transport, pin, calibration);
      if (epoch === _this7.operationEpoch) _this7.directServoProfiles.set(pin, {
        transport,
        calibration
      });
    })();
  }
  servoConfigureCustom(args, util) {
    return this.servoConfigure(args, util);
  }
  _configuredServo(args, util) {
    var _profile$calibration, _profile$calibration2;
    const {
      pin,
      calibration
    } = this._servoStartup(args, util);
    const profile = this.directServoProfiles.get(pin);
    if (!profile || profile.transport !== this.runtime.sarduEduLiveTransport || ((_profile$calibration = profile.calibration) === null || _profile$calibration === void 0 ? void 0 : _profile$calibration.minimum) !== (calibration === null || calibration === void 0 ? void 0 : calibration.minimum) || ((_profile$calibration2 = profile.calibration) === null || _profile$calibration2 === void 0 ? void 0 : _profile$calibration2.maximum) !== (calibration === null || calibration === void 0 ? void 0 : calibration.maximum)) {
      throw new Error('SARDUBLOCK_SERVO_CONFIGURE_AT_STARTUP');
    }
    return {
      pin,
      transport: profile.transport
    };
  }
  servoMove(args, util) {
    var _this$runtime$sarduEd20;
    if (((_this$runtime$sarduEd20 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd20 === void 0 || (_this$runtime$sarduEd20 = _this$runtime$sarduEd20.hardwareSelection) === null || _this$runtime$sarduEd20 === void 0 ? void 0 : _this$runtime$sarduEd20.mode) !== 'realtime') return;
    const {
      pin,
      transport
    } = this._configuredServo(args, util);
    const write = transport.writeConfiguredServo || transport.writeServo;
    return write.call(transport, pin, Math.max(0, Math.min(180, Number(args.ANGLE))));
  }
  servoMoveAndWait(args, util) {
    var _this8 = this;
    return _asyncToGenerator(function* () {
      var _this8$runtime$sarduE;
      if (((_this8$runtime$sarduE = _this8.runtime.sarduEdu) === null || _this8$runtime$sarduE === void 0 || (_this8$runtime$sarduE = _this8$runtime$sarduE.hardwareSelection) === null || _this8$runtime$sarduE === void 0 ? void 0 : _this8$runtime$sarduE.mode) !== 'realtime') return;
      const epoch = _this8.operationEpoch;
      yield _this8.servoMove(args, util);
      return _this8._wait(Math.max(0, Number(args.MILLIS)), epoch);
    })();
  }
  servoReadAngle(args, util) {
    var _this$runtime$sarduEd21;
    if (((_this$runtime$sarduEd21 = this.runtime.sarduEdu) === null || _this$runtime$sarduEd21 === void 0 || (_this$runtime$sarduEd21 = _this$runtime$sarduEd21.hardwareSelection) === null || _this$runtime$sarduEd21 === void 0 ? void 0 : _this$runtime$sarduEd21.mode) !== 'realtime') return 0;
    const {
      pin
    } = this._configuredServo(args, util);
    return this.servoAngle({
      PIN: pin
    });
  }
  setServoAngle(args) {
    var _this$runtime10;
    if (((_this$runtime10 = this.runtime) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.sarduEdu) === null || _this$runtime10 === void 0 || (_this$runtime10 = _this$runtime10.hardwareSelection) === null || _this$runtime10 === void 0 ? void 0 : _this$runtime10.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in setServoAngle'));
    const angle = Math.max(0, Math.min(180, Number(args.ANGLE)));
    const calibration = (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoPreset)(this.runtime.sarduEdu.hardwareSelection);
    return calibration ? transport.writeServo(String(args.PIN), angle, calibration) : transport.writeServo(String(args.PIN), angle);
  }
  setServoAngleCustom(args) {
    var _this$runtime11;
    if (((_this$runtime11 = this.runtime) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.sarduEdu) === null || _this$runtime11 === void 0 || (_this$runtime11 = _this$runtime11.hardwareSelection) === null || _this$runtime11 === void 0 ? void 0 : _this$runtime11.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in setServoAngleCustom'));
    return transport.writeServo(String(args.PIN), Math.max(0, Math.min(180, Number(args.ANGLE))), (0,_sardu_block_servo_profile__WEBPACK_IMPORTED_MODULE_5__.servoCalibration)(args.MIN, args.MAX));
  }
  setServoAngleAndWait(args) {
    var _this$runtime12;
    const epoch = this.operationEpoch;
    const angleResult = this.setServoAngle(args);
    if (((_this$runtime12 = this.runtime) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.sarduEdu) === null || _this$runtime12 === void 0 || (_this$runtime12 = _this$runtime12.hardwareSelection) === null || _this$runtime12 === void 0 ? void 0 : _this$runtime12.mode) !== 'realtime') return;
    const milliseconds = Math.max(0, Number(args.MILLIS));
    return Promise.resolve(angleResult).then(() => this._wait(milliseconds, epoch));
  }
  servoAngle(args) {
    var _this$runtime13;
    if (((_this$runtime13 = this.runtime) === null || _this$runtime13 === void 0 || (_this$runtime13 = _this$runtime13.sarduEdu) === null || _this$runtime13 === void 0 || (_this$runtime13 = _this$runtime13.hardwareSelection) === null || _this$runtime13 === void 0 ? void 0 : _this$runtime13.mode) !== 'realtime') return 0;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in servoAngle'));
    return transport.readServo(String(args.PIN)).then(value => Math.trunc(value));
  }
  playTone(args) {
    var _this$runtime14;
    if (((_this$runtime14 = this.runtime) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.sarduEdu) === null || _this$runtime14 === void 0 || (_this$runtime14 = _this$runtime14.hardwareSelection) === null || _this$runtime14 === void 0 ? void 0 : _this$runtime14.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected in playTone'));
    return transport.playTone(String(args.PIN), Number(args.FREQUENCY), Number(args.MILLIS));
  }
  _soundContext(util) {
    var _project$families3;
    const transport = this.runtime.sarduEduLiveTransport;
    const project = this.runtime.sarduEdu;
    const family = project === null || project === void 0 || (_project$families3 = project.families) === null || _project$families3 === void 0 ? void 0 : _project$families3.find(item => item.id === project.activeFamilyId);
    const block = (util === null || util === void 0 ? void 0 : util.thread) && util.target.blocks.getBlock(util.thread.peekStack());
    const component = (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.soundComponent)((family === null || family === void 0 ? void 0 : family.components) || [], (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_23__.getBlockComponentId)(block));
    const activeBuzzer = component.componentId === 'active-buzzer';
    const pin = (0,_sardu_block_sound_blocks__WEBPACK_IMPORTED_MODULE_24__.soundOutputPin)(this.runtime.targets.filter(target => target.isOriginal !== false), block, 'sarduBoard_liveSetup', component);
    return {
      key: family.id,
      transport,
      pin: String(pin !== null && pin !== void 0 ? pin : ''),
      activeBuzzer,
      otto: component.robotRole === 'BUZZER'
    };
  }
  _soundPlay(context, frames, mode) {
    var _this$runtime15, _context$transport;
    if (((_this$runtime15 = this.runtime) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.sarduEdu) === null || _this$runtime15 === void 0 || (_this$runtime15 = _this$runtime15.hardwareSelection) === null || _this$runtime15 === void 0 ? void 0 : _this$runtime15.mode) !== 'realtime') return;
    if (!((_context$transport = context.transport) !== null && _context$transport !== void 0 && _context$transport.connected)) throw new Error('SARDU-Block live transport is not connected for sound');
    return this.sounds.play(context, frames, mode);
  }
  soundNote(args, util) {
    var _this$runtime16;
    if (((_this$runtime16 = this.runtime) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.sarduEdu) === null || _this$runtime16 === void 0 || (_this$runtime16 = _this$runtime16.hardwareSelection) === null || _this$runtime16 === void 0 ? void 0 : _this$runtime16.mode) !== 'realtime') return;
    const context = this._soundContext(util);
    const {
      note,
      octave
    } = (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.musicNoteSelection)(args.NOTE);
    return this._soundPlay(context, [[(0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.musicNoteFrequency)(note, octave), (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.soundBeatDuration)(args.BEATS, this.sounds.getTempo(context.key))]], args.PLAYBACK);
  }
  soundBeat(args, util) {
    var _this$runtime17;
    if (((_this$runtime17 = this.runtime) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.sarduEdu) === null || _this$runtime17 === void 0 || (_this$runtime17 = _this$runtime17.hardwareSelection) === null || _this$runtime17 === void 0 ? void 0 : _this$runtime17.mode) !== 'realtime') return;
    const context = this._soundContext(util);
    return this._soundPlay(context, [[1, (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.soundBeatDuration)(args.BEATS, this.sounds.getTempo(context.key))]], args.PLAYBACK);
  }
  soundRest(args, util) {
    var _this$runtime18;
    if (((_this$runtime18 = this.runtime) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.sarduEdu) === null || _this$runtime18 === void 0 || (_this$runtime18 = _this$runtime18.hardwareSelection) === null || _this$runtime18 === void 0 ? void 0 : _this$runtime18.mode) !== 'realtime') return;
    const context = this._soundContext(util);
    return this._soundPlay(context, [[0, (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.soundBeatDuration)(args.BEATS, this.sounds.getTempo(context.key))]], 'wait');
  }
  soundMelody(args, util) {
    var _this$runtime19;
    if (((_this$runtime19 = this.runtime) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.sarduEdu) === null || _this$runtime19 === void 0 || (_this$runtime19 = _this$runtime19.hardwareSelection) === null || _this$runtime19 === void 0 ? void 0 : _this$runtime19.mode) !== 'realtime') return;
    const context = this._soundContext(util);
    const tempo = this.sounds.getTempo(context.key);
    return this._soundPlay(_objectSpread(_objectSpread({}, context), {}, {
      articulate: true
    }), (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_27__.melodySteps)(args.NOTES).map(step => [step.frequency, (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.soundBeatDuration)(step.units / 4, tempo)]), args.PLAYBACK);
  }
  soundSong(args, util) {
    return this.soundMelody(_objectSpread(_objectSpread({}, args), {}, {
      NOTES: _sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_27__.MELODY_PRESETS[args.SONG][args.PART]
    }), util);
  }
  soundSetTempo(args, util) {
    this.sounds.setTempo(this._soundContext(util).key, args.BPM);
  }
  soundChangeTempo(args, util) {
    const {
      key
    } = this._soundContext(util);
    this.sounds.setTempo(key, this.sounds.getTempo(key) + Number(args.BPM));
  }
  soundTempo(args, util) {
    return this.sounds.getTempo(this._soundContext(util).key);
  }
  soundStop(args, util) {
    return this.sounds.stop(this._soundContext(util).key);
  }
  soundPlaying(args, util) {
    return this.sounds.playing(this._soundContext(util).key);
  }
  soundRingNote(args, util) {
    var _this$runtime20;
    if (((_this$runtime20 = this.runtime) === null || _this$runtime20 === void 0 || (_this$runtime20 = _this$runtime20.sarduEdu) === null || _this$runtime20 === void 0 || (_this$runtime20 = _this$runtime20.hardwareSelection) === null || _this$runtime20 === void 0 ? void 0 : _this$runtime20.mode) !== 'realtime') return;
    const context = this._soundContext(util);
    const {
      note,
      octave
    } = (0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.musicNoteSelection)(args.NOTE);
    return this._soundPlay(context, [[(0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_26__.musicNoteFrequency)(note, octave), null]], 'background');
  }
  soundFrequency(args, util) {
    var _this$runtime21;
    if (((_this$runtime21 = this.runtime) === null || _this$runtime21 === void 0 || (_this$runtime21 = _this$runtime21.sarduEdu) === null || _this$runtime21 === void 0 || (_this$runtime21 = _this$runtime21.hardwareSelection) === null || _this$runtime21 === void 0 ? void 0 : _this$runtime21.mode) !== 'realtime') return;
    const frequency = Number(args.FREQUENCY),
      milliseconds = Number(args.MILLIS);
    if (!Number.isFinite(frequency) || frequency < 1 || frequency > 65535 || !Number.isFinite(milliseconds) || milliseconds <= 0 || milliseconds > 0x7FFFFFFF) {
      throw new Error('SARDUBLOCK_INVALID_SOUND_FREQUENCY');
    }
    return this._soundPlay(this._soundContext(util), [[Math.trunc(frequency), Math.trunc(milliseconds)]], 'wait');
  }
  _neoPixel(action, args) {
    var _this$runtime22;
    if (((_this$runtime22 = this.runtime) === null || _this$runtime22 === void 0 || (_this$runtime22 = _this$runtime22.sarduEdu) === null || _this$runtime22 === void 0 || (_this$runtime22 = _this$runtime22.hardwareSelection) === null || _this$runtime22 === void 0 ? void 0 : _this$runtime22.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block live transport is not connected in ".concat(action)));
    for (var _len = arguments.length, names = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
      names[_key - 2] = arguments[_key];
    }
    return transport.runNeoPixel(action, String(args.PIN), ...names.map(name => Number(args[name])));
  }
  configureNeoPixel(args, util) {
    var _this$runtime23;
    if (((_this$runtime23 = this.runtime) === null || _this$runtime23 === void 0 || (_this$runtime23 = _this$runtime23.sarduEdu) === null || _this$runtime23 === void 0 || (_this$runtime23 = _this$runtime23.hardwareSelection) === null || _this$runtime23 === void 0 ? void 0 : _this$runtime23.mode) !== 'realtime') return;
    if (util) (0,_sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__.neoPixelStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), util.target.blocks.getBlock(util.thread.peekStack()), 'sarduBoard_liveSetup');
    const order = args.COLOR_ORDER || 'GRB';
    const transport = this.runtime.sarduEduLiveTransport;
    if (!_sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_1__.NEO_PIXEL_ORDERS.includes(order) || !(transport !== null && transport !== void 0 && transport.connected)) {
      return Promise.reject(new Error('Invalid NeoPixel color order or Live transport disconnected'));
    }
    return transport.runNeoPixel('C', String(args.PIN), Number(args.COUNT), order);
  }
  neoPixelRgbValue(args) {
    return String(args.RGB);
  }
  neoPixelRgbwValue(args) {
    return String(args.RGB);
  }
  _neoPixelRgbText(action, args) {
    var _this$runtime24;
    if (((_this$runtime24 = this.runtime) === null || _this$runtime24 === void 0 || (_this$runtime24 = _this$runtime24.sarduEdu) === null || _this$runtime24 === void 0 || (_this$runtime24 = _this$runtime24.hardwareSelection) === null || _this$runtime24 === void 0 ? void 0 : _this$runtime24.mode) !== 'realtime') return;
    const channels = (0,_sardu_block_neopixel_color__WEBPACK_IMPORTED_MODULE_1__.parseNeoPixelColor)(args.COLOR);
    if (!channels) return Promise.reject(new Error('NeoPixel RGB/RGBW requires three or four integers from 0 to 255'));
    const [RED, GREEN, BLUE, WHITE] = channels;
    for (var _len2 = arguments.length, names = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
      names[_key2 - 2] = arguments[_key2];
    }
    return this._neoPixel(action, _objectSpread(_objectSpread({}, args), {}, {
      RED,
      GREEN,
      BLUE,
      WHITE
    }), ...names, 'RED', 'GREEN', 'BLUE', ...(channels.length === 4 ? ['WHITE'] : []));
  }
  setNeoPixelColor(args) {
    return this._neoPixelRgbText('R', args, 'PIXEL');
  }
  fillNeoPixelColor(args) {
    return this._neoPixelRgbText('F', args, 'FIRST', 'LAST');
  }
  setNeoPixelRgb(args) {
    return this._neoPixel('R', args, 'PIXEL', 'RED', 'GREEN', 'BLUE');
  }
  setNeoPixelHsv(args) {
    return this._neoPixel('H', args, 'PIXEL', 'HUE', 'SATURATION', 'BRIGHTNESS');
  }
  fillNeoPixelRgb(args) {
    return this._neoPixel('F', args, 'FIRST', 'LAST', 'RED', 'GREEN', 'BLUE');
  }
  fillNeoPixelHsv(args) {
    return this._neoPixel('G', args, 'FIRST', 'LAST', 'HUE', 'SATURATION', 'BRIGHTNESS');
  }
  setNeoPixelBrightness(args) {
    return this._neoPixel('B', args, 'BRIGHTNESS');
  }
  clearNeoPixels(args) {
    return this._neoPixel('X', args);
  }
  showNeoPixels(args) {
    return this._neoPixel('S', args);
  }
  rotateNeoPixels(args) {
    return this._neoPixel('O', args, 'POSITIONS');
  }
  shiftNeoPixels(args) {
    return this._neoPixel('T', args, 'POSITIONS');
  }
  rainbowNeoPixels(args) {
    return this._neoPixel('W', args, 'HUE', 'REPETITIONS');
  }
  _neoPixelMatrix(action, args) {
    var _this$runtime25;
    if (((_this$runtime25 = this.runtime) === null || _this$runtime25 === void 0 || (_this$runtime25 = _this$runtime25.sarduEdu) === null || _this$runtime25 === void 0 || (_this$runtime25 = _this$runtime25.hardwareSelection) === null || _this$runtime25 === void 0 ? void 0 : _this$runtime25.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block live transport is not connected in NeoPixel matrix ".concat(action)));
    for (var _len3 = arguments.length, names = new Array(_len3 > 2 ? _len3 - 2 : 0), _key3 = 2; _key3 < _len3; _key3++) {
      names[_key3 - 2] = arguments[_key3];
    }
    return transport.runNeoPixelMatrix(action, args.PIN, ...names.map(name => args[name])).then(result => {
      if (!result) throw new Error("SARDU-Block Live firmware rejected NeoPixel matrix action ".concat(action, " on pin ").concat(args.PIN));
      return result;
    });
  }
  configureNeoPixelMatrix(args, util) {
    var _this$runtime26;
    if (util && ((_this$runtime26 = this.runtime) === null || _this$runtime26 === void 0 || (_this$runtime26 = _this$runtime26.sarduEdu) === null || _this$runtime26 === void 0 || (_this$runtime26 = _this$runtime26.hardwareSelection) === null || _this$runtime26 === void 0 ? void 0 : _this$runtime26.mode) === 'realtime') {
      (0,_sardu_block_neopixel_startup__WEBPACK_IMPORTED_MODULE_2__.neoPixelStartupFields)(this.runtime.targets.filter(target => target.isOriginal !== false), util.target.blocks.getBlock(util.thread.peekStack()), 'sarduBoard_liveSetup');
    }
    const sizes = {
      '8x8': [8, 8],
      '8x16': [8, 16],
      '16x8': [16, 8],
      '16x16': [16, 16],
      '32x8': [32, 8],
      '8x32': [8, 32]
    };
    const [width, height] = sizes[args.SIZE] || [];
    const modulesX = Number(args.MODULES_X);
    const modulesY = Number(args.MODULES_Y);
    if (!width || !height || !Number.isInteger(modulesX) || modulesX < 1 || modulesX > 6 || !Number.isInteger(modulesY) || modulesY < 1 || modulesY > 6) {
      return Promise.reject(new Error('Invalid NeoPixel matrix dimensions or tile count'));
    }
    const pin = String(args.PIN);
    this.neoPixelMatrixScrollTokens.set(pin, (this.neoPixelMatrixScrollTokens.get(pin) || 0) + 1);
    const result = this._neoPixelMatrix('I', args, 'SIZE', 'MODULES_X', 'MODULES_Y', 'ORIGIN', 'AXIS', 'PATH', 'TILE_ORIGIN', 'TILE_AXIS', 'TILE_PATH', 'COLOR_ORDER');
    if (!result) {
      this.neoPixelMatrixConfigurations.set(pin, {
        width: width * modulesX,
        height: height * modulesY,
        rotation: 0
      });
      return;
    }
    return result.then(value => {
      this.neoPixelMatrixConfigurations.set(pin, {
        width: width * modulesX,
        height: height * modulesY,
        rotation: 0
      });
      return value;
    });
  }
  drawNeoPixelMatrixPixel(args) {
    return this._neoPixelMatrix('P', args, 'X', 'Y', 'RED', 'GREEN', 'BLUE');
  }
  drawNeoPixelMatrixPixelColor(args) {
    return this._neoPixelMatrix('J', args, 'X', 'Y', 'COLOR');
  }
  fillNeoPixelMatrixColor(args) {
    return this._neoPixelMatrix('j', args, 'COLOR');
  }
  drawNeoPixelMatrixLine(args) {
    return this._neoPixelMatrix('L', args, 'X0', 'Y0', 'X1', 'Y1', 'RED', 'GREEN', 'BLUE');
  }
  drawNeoPixelMatrixRect(args) {
    return this._neoPixelMatrix('R', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RED', 'GREEN', 'BLUE');
  }
  fillNeoPixelMatrixRect(args) {
    return this._neoPixelMatrix('G', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RED', 'GREEN', 'BLUE');
  }
  drawNeoPixelMatrixCircle(args) {
    return this._neoPixelMatrix('D', args, 'X', 'Y', 'RADIUS', 'RED', 'GREEN', 'BLUE');
  }
  fillNeoPixelMatrixCircle(args) {
    return this._neoPixelMatrix('c', args, 'X', 'Y', 'RADIUS', 'RED', 'GREEN', 'BLUE');
  }
  fillNeoPixelMatrix(args) {
    return this._neoPixelMatrix('F', args, 'RED', 'GREEN', 'BLUE');
  }
  drawNeoPixelMatrixPixelHsl(args) {
    return this._neoPixelMatrix('h', args, 'X', 'Y', 'HUE', 'SATURATION', 'LIGHTNESS');
  }
  fillNeoPixelMatrixHsl(args) {
    return this._neoPixelMatrix('H', args, 'HUE', 'SATURATION', 'LIGHTNESS');
  }
  drawNeoPixelMatrixIcon(args) {
    return this._neoPixelMatrix('i', _objectSpread(_objectSpread({}, args), {}, {
      GRADIENT: args.GRADIENT || 'NONE'
    }), 'ICON', 'X', 'Y', 'RED', 'GREEN', 'BLUE', 'GRADIENT', 'RED2', 'GREEN2', 'BLUE2');
  }
  drawNeoPixelMatrixBitmap(args) {
    const dimensions = {
      '5x5': 25,
      '8x8': 64,
      '16x16': 256,
      '32x8': 256,
      '8x32': 256,
      '16x8': 128,
      '8x16': 128
    };
    const bitmap = String(args.BITMAP);
    const pixelCount = dimensions[args.SIZE];
    const mode = String(args.MODE || 'OVERLAY');
    if (!pixelCount || bitmap.length !== pixelCount || !/^[0-9A-F]+$/.test(bitmap) || !['OVERLAY', 'REPLACE'].includes(mode)) {
      return Promise.reject(new Error('NeoPixel matrix Graphics grid requires one hexadecimal palette index per cell and a supported size and mode'));
    }
    return this._neoPixelMatrix('b', _objectSpread(_objectSpread({}, args), {}, {
      BITMAP: bitmap,
      MODE: mode
    }), 'SIZE', 'X', 'Y', 'RED', 'GREEN', 'BLUE', 'MODE', 'BITMAP');
  }
  printNeoPixelMatrixText(args) {
    const updateRotation = () => {
      const dimensions = this.neoPixelMatrixConfigurations.get(String(args.PIN));
      if (dimensions) dimensions.rotation = Number(args.ROTATION) || 0;
    };
    const result = this._neoPixelMatrix('T', _objectSpread(_objectSpread({}, args), {}, {
      FONT: args.FONT || 'CLASSIC'
    }), 'TEXT', 'X', 'Y', 'RED', 'GREEN', 'BLUE', 'SIZE', 'ROTATION', 'ALIGN', 'FONT');
    if (result !== null && result !== void 0 && result.then) return result.then(value => {
      updateRotation();
      return value;
    });
    updateRotation();
    return result;
  }
  printNeoPixelMatrixGradientText(args) {
    return this._neoPixelMatrix('g', _objectSpread(_objectSpread({}, args), {}, {
      FONT: args.FONT || 'CLASSIC'
    }), 'TEXT', 'X', 'Y', 'SIZE', 'RED1', 'GREEN1', 'BLUE1', 'RED2', 'GREEN2', 'BLUE2', 'FONT');
  }
  printNeoPixelMatrixHslGradientText(args) {
    return this._neoPixelMatrix('k', _objectSpread(_objectSpread({}, args), {}, {
      FONT: args.FONT || 'CLASSIC'
    }), 'TEXT', 'X', 'Y', 'SIZE', 'HUE1', 'SATURATION1', 'LIGHTNESS1', 'HUE2', 'SATURATION2', 'LIGHTNESS2', 'FONT');
  }
  printNeoPixelMatrixBrightnessGradientText(args) {
    return this._neoPixelMatrix('m', args, 'TEXT', 'X', 'Y', 'SIZE', 'FONT', 'RED', 'GREEN', 'BLUE', 'BRIGHTNESS1', 'BRIGHTNESS2', 'DIRECTION');
  }
  scrollNeoPixelMatrixText(args) {
    var _this$runtime27;
    if (((_this$runtime27 = this.runtime) === null || _this$runtime27 === void 0 || (_this$runtime27 = _this$runtime27.sarduEdu) === null || _this$runtime27 === void 0 || (_this$runtime27 = _this$runtime27.hardwareSelection) === null || _this$runtime27 === void 0 ? void 0 : _this$runtime27.mode) !== 'realtime') return;
    const pin = String(args.PIN);
    if (!this.neoPixelMatrixConfigurations.has(pin)) throw new Error("Configure NeoPixel matrix pin ".concat(pin, " before scrolling text"));
    if (String(args.TEXT).length > 256) throw new Error('NeoPixel matrix scrolling text is limited to 256 characters');
    const token = this.neoPixelMatrixScrollTokens.get(pin) || 0;
    const previous = this.neoPixelMatrixScrollQueues.get(pin) || Promise.resolve();
    const task = previous.catch(() => {}).then(() => this._runNeoPixelMatrixScroll(args, pin, token));
    const queuedTask = task.finally(() => {
      if (this.neoPixelMatrixScrollQueues.get(pin) === queuedTask) this.neoPixelMatrixScrollQueues.delete(pin);
    });
    this.neoPixelMatrixScrollQueues.set(pin, queuedTask);
    return queuedTask;
  }
  _runNeoPixelMatrixScroll(args, pin, token) {
    var _this9 = this;
    return _asyncToGenerator(function* () {
      const epoch = _this9.operationEpoch;
      if (_this9.neoPixelMatrixScrollTokens.get(pin) !== token) return;
      const dimensions = _this9.neoPixelMatrixConfigurations.get(pin);
      if (!dimensions) throw new Error("Configure NeoPixel matrix pin ".concat(pin, " before scrolling text"));
      const text = String(args.TEXT);
      dimensions.rotation = 0;
      const edge = String(args.EDGE);
      const horizontal = edge === 'LEFT' || edge === 'RIGHT';
      if (!horizontal && edge !== 'TOP' && edge !== 'BOTTOM') throw new Error("Invalid NeoPixel matrix scroll edge ".concat(edge));
      const step = edge === 'LEFT' || edge === 'TOP' ? -1 : 1;
      let position = horizontal ? Math.trunc(Number(args.X) || 0) : Math.trunc(Number(args.Y) || 0);
      const end = horizontal ? step < 0 ? -6 * text.length : dimensions.width : step < 0 ? -8 : dimensions.height;
      const speed = Math.max(1, Math.min(2000, Math.trunc(Number(args.SPEED) || 1)));
      while (step < 0 ? position >= end : position <= end) {
        if (_this9.neoPixelMatrixScrollTokens.get(pin) !== token) return;
        const frameArgs = _objectSpread(_objectSpread({}, args), {}, {
          X: horizontal ? position : Math.trunc(Number(args.X) || 0),
          Y: horizontal ? Math.trunc(Number(args.Y) || 0) : position,
          COMPOSE: String(args.COMPOSE) === 'TRUE' ? 1 : 0
        });
        yield _this9._neoPixelMatrix('s', frameArgs, 'TEXT', 'X', 'Y', 'RED', 'GREEN', 'BLUE', 'COMPOSE');
        position += step;
        yield _this9._wait(speed, epoch);
      }
    })();
  }
  stopNeoPixelMatrixScroll(args) {
    const pin = String(args.PIN);
    this.neoPixelMatrixScrollTokens.set(pin, (this.neoPixelMatrixScrollTokens.get(pin) || 0) + 1);
  }
  runNeoPixelMatrixEffect(args) {
    var _this10 = this;
    return _asyncToGenerator(function* () {
      var _this10$runtime;
      const epoch = _this10.operationEpoch;
      if (((_this10$runtime = _this10.runtime) === null || _this10$runtime === void 0 || (_this10$runtime = _this10$runtime.sarduEdu) === null || _this10$runtime === void 0 || (_this10$runtime = _this10$runtime.hardwareSelection) === null || _this10$runtime === void 0 ? void 0 : _this10$runtime.mode) !== 'realtime') return;
      const pin = String(args.PIN);
      const token = (_this10.neoPixelMatrixScrollTokens.get(pin) || 0) + 1;
      _this10.neoPixelMatrixScrollTokens.set(pin, token);
      const frameCount = Math.max(1, Math.min(255, Math.trunc(Number(args.FRAMES) || 1)));
      const duration = Math.max(0, Math.min(600000, Math.trunc(Number(args.DURATION) || 0)));
      const interval = Math.max(0, Math.min(600000, Math.max(Math.trunc(Number(args.INTERVAL) || 0), Math.ceil(duration / frameCount))));
      yield _this10._neoPixelMatrix('a', _objectSpread(_objectSpread({}, args), {}, {
        PIN: pin
      }), 'EFFECT', 'COLOR', 'DURATION', 'FRAMES', 'INTERVAL', 'END_STATE', 'BRIGHTNESS');
      try {
        for (let frame = 0; frame < frameCount; frame++) {
          if (_this10.neoPixelMatrixScrollTokens.get(pin) !== token) break;
          const complete = yield _this10._neoPixelMatrix('f', {
            PIN: pin
          });
          if (!complete) break;
          if (frame + 1 < frameCount) yield _this10._wait(interval, epoch);
        }
      } finally {
        const endState = _this10.neoPixelMatrixScrollTokens.get(pin) === token ? args.END_STATE : 'CLEAR';
        yield _this10._neoPixelMatrix('z', {
          PIN: pin,
          END_STATE: endState
        }, 'END_STATE');
      }
    })();
  }
  stopAndClearNeoPixelMatrix(args) {
    const pin = String(args.PIN);
    this.neoPixelMatrixScrollTokens.set(pin, (this.neoPixelMatrixScrollTokens.get(pin) || 0) + 1);
    return this._neoPixelMatrix('x', args);
  }
  clearNeoPixelMatrix(args) {
    return this._neoPixelMatrix('C', args);
  }
  showNeoPixelMatrix(args) {
    return this._neoPixelMatrix('S', args);
  }
  setNeoPixelMatrixBrightness(args) {
    return this._neoPixelMatrix('B', args, 'BRIGHTNESS');
  }
  _neoPixelMatrixDimension(args, name) {
    const dimensions = this.neoPixelMatrixConfigurations.get(String(args.PIN));
    if (!dimensions) throw new Error("Configure NeoPixel matrix pin ".concat(args.PIN, " before reading its dimensions"));
    const rotated = Number(dimensions.rotation) % 2 === 1;
    return name === 'width' ? rotated ? dimensions.height : dimensions.width : rotated ? dimensions.width : dimensions.height;
  }
  neoPixelMatrixWidth(args) {
    return this._neoPixelMatrixDimension(args, 'width');
  }
  neoPixelMatrixHeight(args) {
    return this._neoPixelMatrixDimension(args, 'height');
  }
  neoPixelMatrixLedCount(args) {
    const dimensions = this.neoPixelMatrixConfigurations.get(String(args.PIN));
    if (!dimensions) throw new Error("Configure NeoPixel matrix pin ".concat(args.PIN, " before reading its LED count"));
    return dimensions.width * dimensions.height;
  }
  _oled(action, args) {
    var _this$runtime28;
    if (action === 'I' || action === 'X') this._cancelClockRefresh('Oled');
    if (((_this$runtime28 = this.runtime) === null || _this$runtime28 === void 0 || (_this$runtime28 = _this$runtime28.sarduEdu) === null || _this$runtime28 === void 0 || (_this$runtime28 = _this$runtime28.hardwareSelection) === null || _this$runtime28 === void 0 ? void 0 : _this$runtime28.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block live transport is not connected in OLED ".concat(action)));
    for (var _len4 = arguments.length, names = new Array(_len4 > 2 ? _len4 - 2 : 0), _key4 = 2; _key4 < _len4; _key4++) {
      names[_key4 - 2] = arguments[_key4];
    }
    return transport.runOled(action, ...names.map(name => {
      if (name === 'COLOR' || name === 'BACKGROUND') return String(args[name]) === 'WHITE' ? 1 : 0;
      if (name === 'ENDING') return String(args[name]) === 'NEWLINE' ? 1 : 0;
      return args[name];
    }));
  }
  initializeOled(args) {
    const [width, height] = String(args.FORMAT).split('x');
    return this._oled('I', _objectSpread(_objectSpread({}, args), {}, {
      WIDTH: width,
      HEIGHT: height
    }), 'WIDTH', 'HEIGHT', 'ADDRESS');
  }
  initializeOledCustom(args) {
    return this._oled('I', args, 'WIDTH', 'HEIGHT', 'ADDRESS');
  }
  drawOledLine(args) {
    return this._oled('L', args, 'X0', 'Y0', 'X1', 'Y1', 'COLOR');
  }
  drawOledRect(args) {
    return this._oled('R', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'COLOR');
  }
  fillOledRect(args) {
    return this._oled('F', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'COLOR');
  }
  drawOledCircle(args) {
    return this._oled('C', args, 'X', 'Y', 'RADIUS', 'COLOR');
  }
  fillOledCircle(args) {
    return this._oled('D', args, 'X', 'Y', 'RADIUS', 'COLOR');
  }
  drawOledRoundRect(args) {
    return this._oled('J', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RADIUS', 'COLOR');
  }
  fillOledRoundRect(args) {
    return this._oled('K', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RADIUS', 'COLOR');
  }
  drawOledTriangle(args) {
    return this._oled('G', args, 'X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2', 'COLOR');
  }
  fillOledTriangle(args) {
    return this._oled('H', args, 'X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2', 'COLOR');
  }
  setOledText(args) {
    return this._oled('S', args, 'SIZE', 'COLOR', 'BACKGROUND');
  }
  setOledCursor(args) {
    return this._oled('P', args, 'X', 'Y');
  }
  printOled(args) {
    return this._oled('T', args, 'TEXT', 'ENDING');
  }
  printOledAt(args) {
    return Promise.resolve(this.setOledText(args)).then(() => this.setOledCursor(args)).then(() => this.printOled(args));
  }
  typeOledText(args) {
    return this._oled('A', args, 'TEXT', 'INTERVAL');
  }
  scrollOledText(args) {
    return this._oled('Z', args, 'TEXT', 'Y', 'INTERVAL');
  }
  _oledImageArguments(args) {
    const image = (0,_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.resolveOledImage)(args.IMAGE, args.SCALE);
    return {
      IMAGE: image.name,
      SCALE: image.scale
    };
  }
  drawOledImage(args) {
    const draw = () => this._oled('B', this._oledImageArguments(args), 'IMAGE', 'SCALE');
    if (args.X === undefined && args.Y === undefined) return draw();
    return Promise.resolve(this.setOledCursor(args)).then(draw);
  }
  _oledLogoArguments(args) {
    const key = (0,_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.displayLogoKey)(args.LOGO);
    if (!key) {
      throw new Error('Unsupported OLED logo');
    }
    return {
      IMAGE: key,
      SCALE: '1'
    };
  }
  drawOledLogo(args) {
    return this._oled('B', this._oledLogoArguments(args), 'IMAGE', 'SCALE');
  }
  drawOledInstrument(args) {
    return this._oled('INSTRUMENT', args, 'INSTRUMENT', 'SIZE', 'VALUE', 'MIN', 'MAX', 'X', 'Y');
  }
  clearOled(args) {
    return this._oled('X', args);
  }
  setOledDisplayMode(args) {
    return this._oled('V', {
      INVERT: String(args.MODE) === 'INVERTED' ? 1 : 0
    }, 'INVERT');
  }
  showOled(args) {
    return this._oled('U', args);
  }
  _sh1106(action, args) {
    var _this$runtime29;
    if (action === 'I' || action === 'X') this._cancelClockRefresh('Sh1106');
    if (((_this$runtime29 = this.runtime) === null || _this$runtime29 === void 0 || (_this$runtime29 = _this$runtime29.sarduEdu) === null || _this$runtime29 === void 0 || (_this$runtime29 = _this$runtime29.hardwareSelection) === null || _this$runtime29 === void 0 ? void 0 : _this$runtime29.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block live transport is not connected in SH1106 ".concat(action)));
    for (var _len5 = arguments.length, names = new Array(_len5 > 2 ? _len5 - 2 : 0), _key5 = 2; _key5 < _len5; _key5++) {
      names[_key5 - 2] = arguments[_key5];
    }
    return transport.runSh1106(action, ...names.map(name => {
      if (name === 'COLOR') return String(args[name]) === 'WHITE' ? 1 : 0;
      if (name === 'ENDING') return String(args[name]) === 'NEWLINE' ? 1 : 0;
      if (name === 'TEXT' && typeof args[name] === 'string') {
        return args[name].replace(/—/g, '-');
      }
      return args[name];
    }));
  }
  initializeSh1106(args) {
    return this._sh1106('I', args, 'ADDRESS');
  }
  initializeSh1106WithPins(args) {
    var _this11 = this;
    return _asyncToGenerator(function* () {
      var _this11$runtime;
      if (((_this11$runtime = _this11.runtime) === null || _this11$runtime === void 0 || (_this11$runtime = _this11$runtime.sarduEdu) === null || _this11$runtime === void 0 || (_this11$runtime = _this11$runtime.hardwareSelection) === null || _this11$runtime === void 0 ? void 0 : _this11$runtime.mode) !== 'realtime') return;
      const transport = _this11.runtime.sarduEduLiveTransport;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_ENVIRONMENT_NOT_CONNECTED');
      yield transport.configureI2cPins(String(args.SDA), String(args.SCL));
      return _this11.initializeSh1106(args);
    })();
  }
  drawSh1106Line(args) {
    return this._sh1106('L', args, 'X0', 'Y0', 'X1', 'Y1', 'COLOR');
  }
  drawSh1106Rect(args) {
    return this._sh1106('R', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'COLOR');
  }
  fillSh1106Rect(args) {
    return this._sh1106('F', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'COLOR');
  }
  drawSh1106Circle(args) {
    return this._sh1106('C', args, 'X', 'Y', 'RADIUS', 'COLOR');
  }
  fillSh1106Circle(args) {
    return this._sh1106('D', args, 'X', 'Y', 'RADIUS', 'COLOR');
  }
  drawSh1106RoundRect(args) {
    return this._sh1106('J', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RADIUS', 'COLOR');
  }
  fillSh1106RoundRect(args) {
    return this._sh1106('K', args, 'X', 'Y', 'WIDTH', 'HEIGHT', 'RADIUS', 'COLOR');
  }
  drawSh1106Triangle(args) {
    return this._sh1106('G', args, 'X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2', 'COLOR');
  }
  fillSh1106Triangle(args) {
    return this._sh1106('H', args, 'X0', 'Y0', 'X1', 'Y1', 'X2', 'Y2', 'COLOR');
  }
  setSh1106Text(args) {
    return this._sh1106('S', args, 'SIZE', 'COLOR', 'BACKGROUND');
  }
  setSh1106Cursor(args) {
    return this._sh1106('P', args, 'X', 'Y');
  }
  printSh1106(args) {
    return this._sh1106('T', args, 'TEXT', 'ENDING');
  }
  printSh1106At(args) {
    return Promise.resolve(this.setSh1106Text(args)).then(() => this.setSh1106Cursor(args)).then(() => this.printSh1106(args));
  }
  typeSh1106Text(args) {
    return this._sh1106('A', args, 'TEXT', 'INTERVAL');
  }
  scrollSh1106Text(args) {
    return this._sh1106('Z', args, 'TEXT', 'Y', 'INTERVAL');
  }
  drawSh1106Image(args) {
    const draw = () => this._sh1106('B', this._oledImageArguments(args), 'IMAGE', 'SCALE');
    if (args.X === undefined && args.Y === undefined) return draw();
    return Promise.resolve(this.setSh1106Cursor(args)).then(draw);
  }
  drawSh1106Logo(args) {
    return this._sh1106('B', this._oledLogoArguments(args), 'IMAGE', 'SCALE');
  }
  drawSh1106Instrument(args) {
    return this._sh1106('INSTRUMENT', args, 'INSTRUMENT', 'SIZE', 'VALUE', 'MIN', 'MAX', 'X', 'Y');
  }
  clearSh1106(args) {
    return this._sh1106('X', args);
  }
  setSh1106DisplayMode(args) {
    return this._sh1106('V', {
      INVERT: String(args.MODE) === 'INVERTED' ? 1 : 0
    }, 'INVERT');
  }
  showSh1106(args) {
    return this._sh1106('U', args);
  }
  _matrix8x16(action) {
    var _this$runtime30;
    let values = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    if (((_this$runtime30 = this.runtime) === null || _this$runtime30 === void 0 || (_this$runtime30 = _this$runtime30.sarduEdu) === null || _this$runtime30 === void 0 || (_this$runtime30 = _this$runtime30.hardwareSelection) === null || _this$runtime30 === void 0 ? void 0 : _this$runtime30.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block live transport is not connected in 8x16 matrix ".concat(action)));
    return transport.runMatrix8x16(action, ...values).then(result => {
      if (!result) throw new Error("Adafruit 8x16 matrix rejected action ".concat(action));
      return result;
    });
  }
  initializeMatrix8x16(args) {
    return this._matrix8x16('I', [Number(args.ADDRESS), Number(args.ROTATION), Number(args.BLINK)]);
  }
  _showMatrix8x16Bitmap(frame, action) {
    frame = String(frame);
    if (!/^[01]{128}$/.test(frame)) return Promise.reject(new Error('Invalid Adafruit 8x16 matrix bitmap'));
    const bytes = Array.from({
      length: 16
    }, (_, row) => parseInt(frame.slice(row * 8, row * 8 + 8), 2) || 0);
    return this._matrix8x16(action, [bytes.map(value => value.toString(16).padStart(2, '0')).join('').toUpperCase()]);
  }
  showMatrix8x16Frame(args) {
    return this._showMatrix8x16Bitmap(args.FRAME, 'B');
  }
  showMatrix8x16Segments(args) {
    if (!_sardu_block_matrix8x8_images__WEBPACK_IMPORTED_MODULE_19__.matrix8x8Images[args.TOP] || !_sardu_block_matrix8x8_images__WEBPACK_IMPORTED_MODULE_19__.matrix8x8Images[args.BOTTOM]) {
      return Promise.reject(new Error('Invalid Adafruit 8x16 matrix segment preset'));
    }
    const top = _sardu_block_matrix8x8_images__WEBPACK_IMPORTED_MODULE_19__.matrix8x8Images[args.TOP];
    const bottom = _sardu_block_matrix8x8_images__WEBPACK_IMPORTED_MODULE_19__.matrix8x8Images[args.BOTTOM];
    return this._showMatrix8x16Bitmap(top.concat(bottom).join(''), 'P');
  }
  getIoRTAction(action) {
    var _block$fields$EXPRESS;
    const {
      block,
      peer,
      allocateOwner,
      matrixConfiguration
    } = action;
    if (block.opcode !== 'sarduActuators_showMatrix8x16Expression') return (0,_sardu_block_iort_ssd1306__WEBPACK_IMPORTED_MODULE_18__.compileIoRTSsd1306Action)(action);
    const frame = _sardu_block_matrix_presets_json__WEBPACK_IMPORTED_MODULE_15__.expressions[(_block$fields$EXPRESS = block.fields.EXPRESSION) === null || _block$fields$EXPRESS === void 0 ? void 0 : _block$fields$EXPRESS.value];
    if (!frame) throw new Error('SARDUBLOCK_IORT_INVALID_COMMAND: matrix expression');
    const {
      address,
      rotation
    } = matrixConfiguration();
    return {
      requiresI2c: true,
      requiredModules: [],
      variables: [],
      operations: [{
        type: 'remote-command',
        peer,
        owner: allocateOwner(),
        operation: _open_modules_firmware_protocol_contract_json__WEBPACK_IMPORTED_MODULE_17__.peripheral.operations.i2cStatus,
        data: [address, 0, ...(0,_sardu_block_matrix_geometry__WEBPACK_IMPORTED_MODULE_16__.matrix8x16RamFrame)(frame.join(''), rotation, true)]
      }]
    };
  }
  showMatrix8x16Expression(args) {
    const frame = _sardu_block_matrix_presets_json__WEBPACK_IMPORTED_MODULE_15__.expressions[args.EXPRESSION];
    if (!frame) return Promise.reject(new Error('Invalid Adafruit 8x16 matrix expression'));
    return this._showMatrix8x16Bitmap(frame.join(''), 'P');
  }
  showMatrix8x16Text(args) {
    return this._matrix8x16('S', [String(args.TEXT)]);
  }
  scrollMatrix8x16Text(args) {
    return this._matrix8x16('T', [String(args.TEXT), Math.max(1, Number(args.SPEED) || 1)]);
  }
  clearMatrix8x16() {
    return this._matrix8x16('X');
  }
  carrierDisplayText(args) {
    return this._carrier('D', args.X, args.Y, String(args.TEXT));
  }
  carrierDrawImage(args) {
    const selected = (0,_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.resolveOledImage)(args.IMAGE, args.SCALE);
    const image = _sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.OLED_IMAGE_DATA[selected.name];
    const hex = image.data.split(',').map(byte => parseInt(byte, 16).toString(16).padStart(2, '0')).join('');
    return this._carrier('M', args.X, args.Y, image.size, image.height || image.size, hex);
  }
  carrierDrawInstrument(args) {
    const frame = (0,_sardu_block_oled_instruments__WEBPACK_IMPORTED_MODULE_43__.instrumentFrame)(args.INSTRUMENT, args.SIZE, args.VALUE, args.MIN, args.MAX);
    const hex = Array.from(frame.data, byte => byte.toString(16).padStart(2, '0')).join('');
    return this._carrier('M', args.X, args.Y, frame.width, frame.height, hex);
  }
  carrierDrawLogo(args) {
    var _this$runtime31;
    const {
      IMAGE
    } = this._oledLogoArguments(args);
    if (((_this$runtime31 = this.runtime) === null || _this$runtime31 === void 0 || (_this$runtime31 = _this$runtime31.sarduEdu) === null || _this$runtime31 === void 0 || (_this$runtime31 = _this$runtime31.hardwareSelection) === null || _this$runtime31 === void 0 ? void 0 : _this$runtime31.mode) !== 'realtime') return;
    const image = (0,_sardu_block_display_catalog__WEBPACK_IMPORTED_MODULE_42__.getDisplayBitmap)(IMAGE);
    const stride = Math.ceil(image.width / 8);
    const bytes = image.data;
    const epoch = this.operationEpoch,
      transport = this.runtime.sarduEduLiveTransport;
    let pending = Promise.resolve();
    // Preserve the original bitmap while respecting the existing 64x64 transfer limit.
    for (let top = 0; top < image.height; top += 64) for (let left = 0; left < image.width; left += 64) {
      const width = Math.min(64, image.width - left),
        height = Math.min(64, image.height - top);
      let hex = '';
      for (let y = 0; y < height; y++) for (let x = 0; x < Math.ceil(width / 8); x++) {
        hex += bytes[(top + y) * stride + left / 8 + x].toString(16).padStart(2, '0');
      }
      pending = pending.then(() => {
        if (epoch !== this.operationEpoch || transport !== this.runtime.sarduEduLiveTransport) return;
        return this._carrier('M', Number(args.X) + left, Number(args.Y) + top, width, height, hex);
      });
    }
    return pending;
  }
  carrierClearDisplay() {
    return this._carrier('C');
  }
  carrierSetLed(args) {
    return this._carrier('L', args.LED, args.RED, args.GREEN, args.BLUE);
  }
  carrierBuzzerSound(args) {
    return this._carrier('B', args.FREQUENCY);
  }
  carrierBuzzerOff() {
    return this._carrier('B', 0);
  }
  carrierRelay(args) {
    return this._carrier('R', args.RELAY, args.STATE === 'OPEN' ? 1 : 0);
  }
  _carrier(action) {
    var _this$carrierFrameWri2, _this$runtime32;
    if (action === 'C' || action === 'I') this._cancelClockRefresh('Carrier');
    if (['C', 'I', 'D', 'M'].includes(action)) (_this$carrierFrameWri2 = this.carrierFrameWriter) === null || _this$carrierFrameWri2 === void 0 || _this$carrierFrameWri2.invalidate();
    if (((_this$runtime32 = this.runtime) === null || _this$runtime32 === void 0 || (_this$runtime32 = _this$runtime32.sarduEdu) === null || _this$runtime32 === void 0 || (_this$runtime32 = _this$runtime32.hardwareSelection) === null || _this$runtime32 === void 0 ? void 0 : _this$runtime32.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error("SARDU-Block Live transport is not connected for Carrier ".concat(action)));
    for (var _len6 = arguments.length, values = new Array(_len6 > 1 ? _len6 - 1 : 0), _key6 = 1; _key6 < _len6; _key6++) {
      values[_key6 - 1] = arguments[_key6];
    }
    return transport.runCarrier(action, ...values);
  }
  _display(action) {
    var _this$runtime33;
    if (((_this$runtime33 = this.runtime) === null || _this$runtime33 === void 0 || (_this$runtime33 = _this$runtime33.sarduEdu) === null || _this$runtime33 === void 0 || (_this$runtime33 = _this$runtime33.hardwareSelection) === null || _this$runtime33 === void 0 ? void 0 : _this$runtime33.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) {
      return Promise.reject(new Error("SARDU-Block live transport is not connected in display ".concat(action)));
    }
    for (var _len7 = arguments.length, values = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
      values[_key7 - 1] = arguments[_key7];
    }
    return transport.runDisplay(action, ...values);
  }
  initializeDisplay(args) {
    const {
      columns,
      rows
    } = (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdModelDimensions)(args.MODEL);
    this.displayColumns = columns;
    this.displayRows = rows;
    return this._display('I', Number(args.ADDRESS), columns, rows, -1, -1);
  }
  initializeDisplayWithPins(args) {
    const {
      columns,
      rows
    } = (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdModelDimensions)(args.MODEL);
    this.displayColumns = columns;
    this.displayRows = rows;
    return this._display('I', Number(args.ADDRESS), columns, rows, String(args.SDA), String(args.SCL));
  }
  setDisplayCursor(args) {
    const x = Math.max(0, Math.min((this.displayColumns || 16) - 1, Math.trunc(Number(args.X)) || 0));
    const y = Math.max(0, Math.min((this.displayRows || 2) - 1, Math.trunc(Number(args.Y)) || 0));
    return this._display('C', x, y);
  }
  printDisplay(args) {
    return this._display('T', String(args.TEXT));
  }
  defineDisplayCharacter(args) {
    const slot = (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdCharacterCode)(args.SLOT, 7);
    (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdCharacterRows)(args.BITMAP);
    return this._display('G', slot, String(args.BITMAP));
  }
  writeDisplayCharacter(args) {
    return this._display('W', (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdCharacterCode)(args.CODE));
  }
  drawDisplayIcon(args) {
    const slot = (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdCharacterCode)(args.SLOT, 7);
    const cells = (0,_sardu_block_lcd__WEBPACK_IMPORTED_MODULE_41__.lcdIconCells)(args.ICON);
    const draw = () => cells.length === 1 ? this._display('K', slot, cells[0]) : cells.reduce((pending, cell, index) => pending.then(() => this._display('K', (slot + index) % 8, cell)), Promise.resolve());
    if (args.X === undefined && args.Y === undefined) return draw();
    return Promise.resolve(this.setDisplayCursor(args)).then(draw);
  }
  typeDisplayText(args) {
    return this._display('A', String(args.TEXT), Number(args.INTERVAL));
  }
  scrollDisplay(args) {
    return this._display('R', String(args.DIRECTION), Number(args.STEPS), Number(args.INTERVAL));
  }
  clearDisplay() {
    return this._display('X');
  }
  setDisplayBacklight(args) {
    return this._display('B', String(args.STATE) === 'ON' ? 1 : 0);
  }
  setDisplayCursorStyle(args) {
    return this._display('U', String(args.VISIBILITY) === 'SHOW' ? 1 : 0, String(args.BLINK) === 'BLINK' ? 1 : 0);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduActuators);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduActuators.40267d1d477f60d45858.js.map
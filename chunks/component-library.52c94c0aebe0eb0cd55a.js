(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["component-library"],{

/***/ "./src/components/arduino-updates/arduino-updates.jsx":
/*!************************************************************!*\
  !*** ./src/components/arduino-updates/arduino-updates.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ArduinoUpdates)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




/** Shared board/library control: unknown or failed checks never expose Update. */
class ArduinoUpdates extends react__WEBPACK_IMPORTED_MODULE_0__.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      updates: null,
      busy: false,
      output: ''
    };
    this.alive = true;
    this.busy = false;
    this.check = this.check.bind(this);
    this.update = this.update.bind(this);
  }
  componentWillUnmount() {
    this.alive = false;
  }
  message(id, defaultMessage) {
    return this.props.intl.formatMessage({
      id,
      defaultMessage
    });
  }
  check() {
    var _this = this;
    return _asyncToGenerator(function* () {
      if (_this.busy || !_this.alive) return;
      _this.busy = true;
      _this.setState({
        busy: true,
        updates: null,
        output: _this.message('gui.sardu.updatesChecking', 'Checking for updates…')
      });
      try {
        const result = yield _this.props.hardware[_this.props.kind === 'board' ? 'checkBoardUpdates' : 'checkLibraryUpdates']();
        if (!_this.alive) return;
        _this.setState({
          updates: result.updates,
          output: result.updates.length ? result.updates.map(item => "".concat(item.name, ": ").concat(item.installedVersion, " \u2192 ").concat(item.availableVersion)).join('\n') : _this.message('gui.sardu.updatesComplete', 'No updates are available.')
        });
      } catch (error) {
        console.error('ArduinoUpdates.check', {
          kind: _this.props.kind,
          error
        });
        if (_this.alive) _this.setState({
          updates: null,
          output: error.message
        });
      } finally {
        _this.busy = false;
        if (_this.alive) _this.setState({
          busy: false
        });
      }
    })();
  }
  update() {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      var _this2$state$updates;
      if (_this2.busy || !((_this2$state$updates = _this2.state.updates) !== null && _this2$state$updates !== void 0 && _this2$state$updates.length)) return;
      _this2.busy = true;
      _this2.setState({
        busy: true
      });
      try {
        var _this2$props$onInstal, _this2$props;
        yield _this2.props.hardware[_this2.props.kind === 'board' ? 'updateBoardCores' : 'updateLibraries']();
        if (_this2.alive) yield (_this2$props$onInstal = (_this2$props = _this2.props).onInstalled) === null || _this2$props$onInstal === void 0 ? void 0 : _this2$props$onInstal.call(_this2$props);
      } catch (error) {
        console.error('ArduinoUpdates.update', {
          kind: _this2.props.kind,
          error
        });
        if (_this2.alive) _this2.setState({
          updates: null,
          output: error.message
        });
        _this2.busy = false;
        if (_this2.alive) _this2.setState({
          busy: false
        });
        return;
      }
      _this2.busy = false;
      if (_this2.alive) yield _this2.check();
    })();
  }
  render() {
    var _this$state$updates;
    const board = this.props.kind === 'board';
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: this.props.actionsClassName
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      disabled: this.state.busy,
      type: "button",
      onClick: this.check
    }, board ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      id: "gui.sardu.checkUpdates",
      defaultMessage: "Check for updates"
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      id: "gui.sarduBlock.libraryCheckUpdates",
      defaultMessage: "Check for updates"
    })), ((_this$state$updates = this.state.updates) === null || _this$state$updates === void 0 ? void 0 : _this$state$updates.length) > 0 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      disabled: this.state.busy,
      type: "button",
      onClick: this.update
    }, board ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      id: "gui.sardu.updateNow",
      defaultMessage: "Update now"
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      id: "gui.sarduBlock.libraryUpdateNow",
      defaultMessage: "Update now"
    })) : null), this.state.output ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("pre", {
      role: "status",
      className: this.props.outputClassName
    }, this.state.output) : null);
  }
}
ArduinoUpdates.propTypes = {
  kind: prop_types__WEBPACK_IMPORTED_MODULE_2___default().oneOf(['board', 'library']).isRequired,
  hardware: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().object).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  actionsClassName: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().string),
  outputClassName: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().string),
  onInstalled: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().func)
};

/***/ }),

/***/ "./src/components/component-library/component-library-items.jsx":
/*!**********************************************************************!*\
  !*** ./src/components/component-library/component-library-items.jsx ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   COMPONENT_ITEMS: () => (/* binding */ COMPONENT_ITEMS),
/* harmony export */   componentCategoryTags: () => (/* binding */ componentCategoryTags)
/* harmony export */ });
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../hardware/artwork.cjs */ "./src/hardware/artwork.cjs");
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-tooltips */ "./src/lib/sardu-block-hardware-tooltips.js");
/* harmony import */ var _component_library_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./component-library.css */ "./src/components/component-library/component-library.css");
var _artworkVariants$butt;
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.






const arduinoReference = 'https://docs.arduino.cc/learn/programming/reference';
const fanMotorReference = 'https://wiki.kidsbits.cc/projects/KD2124/en/latest/docs/KidsBlockDesktop/3.13%20FanMotor%20Module.html';
const metadataLabel = value => _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_3__.componentMetadata[value] ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_3__.componentMetadata[value]) : value;
const summary = (description, connection, maintainer, version, url) => categoryTags => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, description), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dl", {
  className: _component_library_css__WEBPACK_IMPORTED_MODULE_5__["default"].componentMetadata
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dt", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.componentCategories",
  defaultMessage: "Categories"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dd", null, categoryTags.map((tag, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
  key: tag
}, index ? ', ' : '', metadataLabel(tag)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dt", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.componentConnection",
  defaultMessage: "Connection"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dd", null, metadataLabel(connection)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dt", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.componentMaintainer",
  defaultMessage: "Code maintainer"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dd", null, maintainer), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dt", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.componentVersion",
  defaultMessage: "Library version"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("dd", null, metadataLabel(version))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
  href: url,
  rel: "noreferrer",
  target: "_blank",
  onClick: event => event.stopPropagation()
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.componentReference",
  defaultMessage: "Manufacturer or technical reference"
})));
const carrierCategoryTags = ['Display', 'Temperature', 'Humidity', 'Atmospheric pressure'];
const componentTopics = [['sensors', 'Controls', {
  button: 'Button',
  'analog-buttons': 'Button',
  touch: 'Touch',
  'joystick-xy': 'Joystick',
  potentiometer: 'Potentiometer',
  reed: 'Magnetic contact'
}], ['sensors', 'Distance', {
  'hc-sr04': 'Ultrasound',
  vl53l0x: 'Laser'
}], ['sensors', 'Motion and orientation', {
  pir: 'Motion',
  'qre1113gr-dual': 'Line following',
  ak8975: 'Magnetometer'
}], ['sensors', 'Light', {
  photoresistor: 'Photoresistor'
}], ['sensors', 'Sound', {
  'sound-sensor': 'Microphone'
}], ['sensors', 'Temperature and humidity', {
  'dht11-dht22': null,
  aht20: null,
  lm35: 'Temperature'
}], ['sensors', 'Atmospheric pressure', {
  bmp388: null
}], ['sensors', 'Rain and soil', {
  'rain-sensor': 'Rain',
  'soil-moisture': 'Soil moisture'
}], ['sensors', 'Gas', {
  mq2: 'Analog',
  'mq2-digital': 'Digital'
}], ['actuators', 'Motors', {
  servo: 'Servomotor',
  pca9685: 'Servo driver',
  'dc-motor-encoder': 'Encoder',
  'dc-motor-in1-in2': 'Fans',
  'dc-fan-in1-in2': 'Fans'
}], ['actuators', 'Relays', {
  'gpio-relay': null
}], ['actuators', 'Sound', {
  buzzer: 'Buzzer',
  'active-buzzer': 'Buzzer',
  speaker: 'Buzzer'
}], ['actuators', 'Light', {
  led: 'LED',
  'rgb-led': 'RGB LED',
  neopixel: 'Addressable LEDs'
}], ['actuators', 'Display', {
  'neopixel-matrix': 'LED matrix',
  'matrix-8x16': 'LED matrix',
  max7219: 'LED matrix',
  'matrix-8x8-ht16k33': 'LED matrix',
  tm1650: '7 segment',
  'lcd-i2c': 'LCD',
  'oled-ssd1306': 'OLED',
  'oled-sh1106': 'OLED',
  'tft-gc9a01': 'TFT',
  'tft-rb-tft18': 'TFT'
}], ['modules', 'Communication', {
  'bluetooth-serial': 'Bluetooth',
  'ir-receiver': 'Infrared'
}], ['modules', 'Identification', {
  pn532: 'RFID/NFC',
  rc522: 'RFID',
  'rc522-i2c': 'RFID'
}], ['modules', 'Clock', {
  'rtc-ds3231': 'RTC'
}], ['modules', 'AIO', {
  'mkr-iot-carrier-rev1': carrierCategoryTags,
  'mkr-iot-carrier-rev2': [...carrierCategoryTags, 'Gas']
}]];
const subtypeOrder = ['Servomotor', 'Servo driver', 'LED', 'RGB LED', 'LED matrix', '7 segment', 'LCD', 'OLED', 'TFT'];
const componentTopicById = new Map(componentTopics.flatMap((_ref, order) => {
  let [section, topic, members] = _ref;
  return Object.entries(members).map(_ref2 => {
    let [id, subtype] = _ref2;
    return [id, {
      section,
      order,
      subtypeOrder: subtypeOrder.indexOf(subtype) + 1 || subtypeOrder.length + 1,
      categoryTags: Array.isArray(subtype) ? [topic, ...subtype] : subtype ? [subtype, topic] : [topic]
    }];
  });
}));
const componentCategoryTags = [...new Set([...componentTopicById.values()].flatMap(topic => topic.categoryTags))];
const componentItemsWithSummaries = [{
  category: 'actuators',
  componentId: 'pca9685',
  featured: true,
  name: 'PCA9685 — 16×12 bit I²C',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['pca9685'],
  tags: ['pca9685', 'servo', 'pwm', 'i2c', '16x12'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.pca9685Description",
    defaultMessage: "16-channel, 12-bit PWM and servo driver. Select the I2C address, shared frequency and channel 0\u201315."
  }), 'I2C', 'Davide Costa', 'No external library', 'https://learn.adafruit.com/16-channel-pwm-servo-driver?view=all')
}, {
  category: 'actuators',
  componentId: 'bluetooth-serial',
  featured: true,
  name: 'Bluetooth HC-05 / HC-06',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['bluetooth-serial'],
  tags: ['bluetooth', 'wireless', 'serial', 'seriale', 'hc05', 'hc06'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.bluetoothAdapterDescription",
    defaultMessage: "External serial Bluetooth adapter for boards without integrated Bluetooth. RX, TX and baud rate are configurable."
  }), 'UART (RX/TX)', 'Davide Costa', 'Arduino core', 'https://www.az-delivery.de/it/products/hc-05-6-pin')
}, {
  category: 'sensors',
  componentId: 'dht11-dht22',
  featured: true,
  name: 'DHT11/DHT22',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['dht11-dht22'],
  tags: ['temperature', 'temperatura', 'humidity', 'umidità', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.dhtDescription",
    defaultMessage: "Digital sensor that measures temperature and humidity. The library also supports other DHT models."
  }), 'Digital', 'Adafruit', 'DHT sensor library 1.4.7', 'https://github.com/adafruit/DHT-sensor-library')
}, {
  category: 'sensors',
  componentId: 'hc-sr04',
  featured: true,
  name: 'HC-SR04',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['hc-sr04'],
  tags: ['distance', 'distanza', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.hcSr04Description",
    defaultMessage: "Ultrasonic sensor that measures distance using separate trigger and echo pins."
  })), 'Digital', 'Erick Simões', 'Ultrasonic 3.0.0', 'https://github.com/ErickSimoes/Ultrasonic')
}, {
  category: 'sensors',
  componentId: 'touch',
  featured: true,
  name: 'Touch',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['touch'],
  tags: ['touch', 'tocco', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.touchDescription",
    defaultMessage: "Digital touch sensor. It detects HIGH or LOW on a selectable input pin."
  }), 'Digital', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/digital/Button/')
}, {
  category: 'sensors',
  componentId: 'button',
  featured: true,
  name: 'Pulsante',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['button'],
  boardProfileIcons: {
    'kidsbits-coding-box-v1': (_artworkVariants$butt = _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artworkVariants.button) === null || _artworkVariants$butt === void 0 ? void 0 : _artworkVariants$butt['kidsbits-coding-box-v1']
  },
  thumbnailCrop: {
    inset: 'inset(2% 31.28571% 2% 31.25%)',
    ratio: '104.9 / 96'
  },
  tags: ['button', 'pulsante', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.buttonDescription",
    defaultMessage: "Digital push button with selectable active-low or active-high wiring."
  }), 'Digital', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/digital/Button/')
}, {
  category: 'sensors',
  componentId: 'sound-sensor',
  featured: true,
  name: 'Sound sensor',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['sound-sensor'],
  tags: ['sound', 'rumore', 'microphone', 'microfono', 'analog', 'analogico'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.soundSensorDescription",
    defaultMessage: "Analog microphone module. It reports the sound level as a raw value or percentage."
  }), 'Analog', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/')
}, {
  category: 'sensors',
  componentId: 'photoresistor',
  featured: true,
  name: 'Photoresistor',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['photoresistor'],
  tags: ['light', 'luce', 'photoresistor', 'fotoresistore', 'analog', 'analogico'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.photoresistorDescription",
    defaultMessage: "Analog light sensor. It reports the raw reading or brightness percentage."
  }), 'Analog', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/')
}, {
  category: 'sensors',
  componentId: 'vl53l0x',
  featured: true,
  name: 'VL53L0X',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['vl53l0x'],
  tags: ['laser', 'distance', 'distanza', 'i2c'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.vl53l0xDescription",
    defaultMessage: "Laser time-of-flight distance sensor connected through I2C."
  }), 'I2C (SDA/SCL)', 'Pololu', 'VL53L0X 1.3.1', 'https://www.pololu.com/product/2490')
}, {
  category: 'sensors',
  componentId: 'qre1113gr-dual',
  featured: true,
  name: 'QRE1113GR dual line follower',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['qre1113gr-dual'],
  tags: ['line', 'linea', 'seguilinea', 'reflectance', 'riflettanza', 'qre1113gr', 'sen-24048'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.lineFollowerDescription",
    defaultMessage: "Dual analog reflectance sensor with configurable signal pins. SparkFun SEN-24048, as supplied with XRP."
  }), 'Analog (left/right)', 'SparkFun', 'No external library', 'https://www.sparkfun.com/line-follower-sensor.html')
}, {
  category: 'sensors',
  componentId: 'pn532',
  featured: true,
  name: 'PN532',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['pn532'],
  tags: ['nfc', 'rfid', 'tag', 'i2c', 'spi'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.pn532Description",
    defaultMessage: "NFC/RFID reader and writer with selectable I2C or SPI connection."
  }), 'I2C or SPI', 'Adafruit', 'Adafruit PN532 1.3.4', 'https://github.com/adafruit/Adafruit-PN532')
}, {
  category: 'sensors',
  componentId: 'rc522',
  featured: true,
  name: 'RC522',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['rc522'],
  tags: ['rfid', 'tag', 'mifare', 'spi'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.rc522Description",
    defaultMessage: "RFID reader and writer for ISO/IEC 14443A and MIFARE tags over SPI."
  }), 'SPI (MOSI/MISO/SCK/CS)', 'miguelbalboa', 'MFRC522 1.4.12', 'https://github.com/miguelbalboa/rfid')
}, {
  category: 'actuators',
  componentId: 'servo',
  featured: true,
  name: 'Servomotor',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['servo'],
  tags: ['servo', 'servomotor', 'servomotore', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.servoDescription",
    defaultMessage: "Position-controlled servomotor. Each selected pin uses an independent servo instance."
  })), 'Digital / PWM control signal', 'Arduino', 'Servo 1.3.0', 'https://docs.arduino.cc/libraries/servo/')
}, {
  category: 'actuators',
  componentId: 'dc-motor-encoder',
  featured: true,
  name: 'DC motor with encoder',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['dc-motor-encoder'],
  tags: ['motor', 'motore', 'encoder', 'dc', 'drv8835', 'ph', 'pwm', 'rob-24053'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.dcMotorDescription",
    defaultMessage: "DC motor with quadrature encoder, driven through a PH/EN H-bridge. Configurable pins and direction; includes the SparkFun ROB-24053 motor used by XRP."
  }), 'PH/EN H-bridge; encoder A/B', 'Davide Costa', 'Arduino core', 'https://www.sparkfun.com/hobby-motor-with-encoder-plastic-gear-pair-red.html')
}, {
  category: 'actuators',
  componentId: 'buzzer',
  featured: true,
  name: 'Buzzer',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['buzzer'],
  tags: ['buzzer', 'sound', 'suono', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.buzzerDescription",
    defaultMessage: "Piezoelectric buzzer for tones, beeps and melodies."
  }), 'Digital', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/digital/toneMelody/')
}, {
  category: 'actuators',
  componentId: 'speaker',
  name: 'Speaker',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork.speaker,
  tags: ['speaker', 'altoparlante', 'sound', 'suono', 'melody', 'melodia'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.speakerDescription",
    defaultMessage: "Speaker with a suitable audio driver or amplifier for notes and melodies."
  }), 'Digital', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/digital/toneMelody/')
}, {
  category: 'actuators',
  componentId: 'led',
  featured: true,
  name: 'LED',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['led'],
  tags: ['led', 'light', 'luce', 'digital', 'digitale', 'pwm'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.ledDescription",
    defaultMessage: "Standard light-emitting diode controlled digitally or with PWM brightness."
  }), 'Digital / PWM', 'Davide Costa', 'No external library', 'https://docs.arduino.cc/built-in-examples/basics/Fade/')
}, {
  category: 'actuators',
  componentId: 'neopixel',
  featured: true,
  name: 'NeoPixel',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['neopixel'],
  tags: ['led', 'rgb', 'neopixel', 'digital', 'digitale'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.neoPixelDescription",
    defaultMessage: "Individually addressable RGB LED pixels and strips."
  }), 'Digital, single wire', 'Adafruit', 'Adafruit NeoPixel 1.16.0', 'https://www.adafruit.com/category/168')
}, {
  category: 'actuators',
  componentId: 'neopixel-matrix',
  featured: true,
  name: 'NeoPixel LED matrix',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['neopixel-matrix'],
  tags: ['led', 'rgb', 'neopixel', 'matrix', 'matrice', 'digital'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.neoPixelMatrixDescription",
    defaultMessage: "Configurable RGB LED matrices and tiled panels."
  }), 'Digital, single wire', 'Adafruit', 'Adafruit NeoMatrix 1.3.3; NeoPixel 1.15.5; GFX 1.12.6', 'https://github.com/adafruit/Adafruit_NeoMatrix')
}, {
  category: 'actuators',
  componentId: 'lcd-i2c',
  featured: true,
  name: 'Display 1602/1604 I2C',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['lcd-i2c'],
  tags: ['display', 'lcd', '1602', '1604', 'i2c', 'schermo'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.lcdI2cDescription",
    defaultMessage: "16-column LCD display with 2 or 4 rows and a PCF8574 I2C adapter."
  }), 'I2C (SDA/SCL)', 'Matthias Hertel', 'LiquidCrystal_PCF8574 2.3.0', 'https://github.com/mathertel/LiquidCrystal_PCF8574')
}, {
  category: 'sensors',
  componentId: 'rtc-ds3231',
  featured: true,
  name: 'RTC DS3231',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['rtc-ds3231'],
  tags: ['rtc', 'ds3231', 'hw-084', 'i2c', 'clock', 'orologio'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.ds3231Description",
    defaultMessage: "Battery-backed I2C real-time clock. Stores UTC independently of the selected display time zone."
  }), 'I2C (VCC/GND/SDA/SCL)', 'Adafruit', 'RTClib 2.1.4', 'https://www.analog.com/en/products/ds3231.html')
}, {
  category: 'actuators',
  componentId: 'oled-ssd1306',
  featured: true,
  name: 'OLED SSD1306 I2C',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['oled-ssd1306'],
  tags: ['display', 'oled', 'ssd1306', 'i2c', 'schermo'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.oledDescription",
    defaultMessage: "Monochrome OLED display with selectable 128x64 or 128x32 format."
  }), 'I2C (VCC/GND/SDA/SCL)', 'Adafruit', 'Adafruit SSD1306 2.5.18; Adafruit GFX 2.0.1', 'https://github.com/adafruit/Adafruit_SSD1306')
}, {
  category: 'actuators',
  componentId: 'oled-sh1106',
  featured: true,
  name: 'OLED SH1106 1.3" I2C',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['oled-sh1106'],
  tags: ['display', 'oled', 'sh1106', '1.3', 'i2c', 'schermo'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.sh1106Description",
    defaultMessage: "Monochrome 128x64 OLED display using the SH1106 controller."
  }), 'I2C (VCC/GND/SDA/SCL)', 'Adafruit', 'Adafruit SH110X 2.1.15; Adafruit GFX 2.0.1', 'https://github.com/adafruit/Adafruit_SH110x')
}, {
  category: 'actuators',
  componentId: 'tft-gc9a01',
  featured: true,
  name: 'GC9A01 round TFT',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['tft-gc9a01'],
  tags: ['display', 'tft', 'gc9a01', '240x240', 'spi', 'round', 'rotondo', 'colori'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.gc9a01Description",
    defaultMessage: "Round 240x240 color TFT display using the GC9A01 controller and configurable SPI pins."
  }), 'SPI (CS/DC/RST/MOSI/SCK)', 'Adafruit', 'Adafruit GC9A01A 1.2.0; Adafruit GFX 2.0.1', 'https://github.com/adafruit/Adafruit_GC9A01A')
}, {
  category: 'actuators',
  componentId: 'tft-rb-tft18',
  featured: true,
  name: 'RB-TFT1.8',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['tft-rb-tft18'],
  tags: ['display', 'tft', 'st7735', '128x160', 'spi', 'joy-it', 'rb-tft1.8', 'colori'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.st7735Description",
    defaultMessage: "Rectangular 128x160 color TFT display. SPI signals and power use 3.3 V; 5 V boards require level shifting."
  }), 'SPI (CS/DC/RST/MOSI/SCK)', 'Adafruit', 'Adafruit ST7735 and ST7789 Library 1.12.0; Adafruit GFX 2.0.1', 'https://joy-it.net/en/products/RB-TFT1.8')
}, {
  category: 'actuators',
  componentId: 'matrix-8x16',
  featured: true,
  name: '16×8 I2C LED matrix',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['matrix-8x16'],
  tags: ['display', 'led', 'matrix', '16x8', '8x16', 'i2c', 'matrice'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.matrix8x16Description",
    defaultMessage: "Monochrome I2C LED matrix with 16 columns and 8 rows, scrolling text, bitmap and per-pixel editing."
  }), 'I2C (VCC/GND/SDA/SCL)', 'Adafruit', 'Adafruit LED Backpack Library 1.5.1; Adafruit GFX 2.0.1', 'https://github.com/adafruit/Adafruit_LED_Backpack')
}, {
  category: 'sensors',
  componentId: 'mkr-iot-carrier-rev1',
  featured: true,
  name: 'MKR IoT Carrier Rev1',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['mkr-iot-carrier-rev1'],
  tags: ['carrier', 'sensori', 'mkr', 'rev1', 'temperatura', 'umidità', 'pressione', 'luce', 'gesti'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.carrierRev1Description",
    defaultMessage: "Sensors and controls integrated in the Arduino MKR IoT Carrier, revision 1."
  }), 'I2C; integrated', 'Arduino', 'Arduino_MKRIoTCarrier 2.1.0', 'https://docs.arduino.cc/hardware/mkr-iot-carrier')
}, {
  category: 'sensors',
  componentId: 'mkr-iot-carrier-rev2',
  featured: true,
  name: 'MKR IoT Carrier Rev2',
  rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['mkr-iot-carrier-rev2'],
  tags: ['carrier', 'sensori', 'mkr', 'rev2', 'temperatura', 'umidità', 'pressione', 'gas', 'luce', 'gesti'],
  description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.sardu.carrierRev2Description",
    defaultMessage: "Sensors and controls integrated in the Arduino MKR IoT Carrier, revision 2, including gas readings."
  }), 'I2C; integrated', 'Arduino', 'Arduino_MKRIoTCarrier 2.1.0', 'https://docs.arduino.cc/hardware/mkr-iot-carrier-rev2')
}, ...[['pir', 'PIR', 'sensors', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.component.pir.description",
  defaultMessage: "PIR motion detector with a configurable signal pin."
}), 'Digital', 'https://wiki.kidsbits.cc/projects/KD2124/en/latest/docs/KidsBlockDesktop/3.3%20PIR%20Motion%20Sensor.html'], ['analog-buttons', 'Analog buttons', 'sensors', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.component.analog-buttons.description",
  defaultMessage: "Multiple buttons sharing one analog input, with configurable detection ranges."
}), 'Analog', 'https://wiki.kidsbits.cc/projects/KD2124/en/latest/docs/KidsBlockDesktop/3.6%20AD%20Button.html'], ['joystick-xy', 'Joystick X/Y', 'sensors', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.component.joystick-xy.description",
  defaultMessage: "Two analog joystick axes with independent configurable signal pins."
}), 'Analog', 'https://wiki.kidsbits.cc/projects/KD2124/en/latest/docs/MicroBlocksTutorial/3.9%20Axis-X%26Y%20Joystick%20Module.html'], ['dc-motor-in1-in2', 'IN1/IN2 motor or fan', 'actuators', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.component.dc-motor-in1-in2.description",
  defaultMessage: "Motor or fan controlled through an IN1/IN2 H-bridge, with configurable PWM pins and signed power."
}), 'Digital', fanMotorReference]].map(_ref3 => {
  let [componentId, name, category, description, connection, url] = _ref3;
  return _objectSpread(_objectSpread({
    componentId,
    name,
    category,
    featured: true,
    tags: [componentId]
  }, _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId] ? {
    rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId]
  } : {}), {}, {
    description: summary(description, connection, 'Davide Costa', 'Arduino core', url)
  });
}), ...[['aht20', 'AHT20', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.aht20Description",
  defaultMessage: "Temperature and humidity sensor with configurable I2C pins and CRC verification."
}), 'DFRobot', 'DFRobot_AHT20 1.0.0', 'https://github.com/DFRobot/DFRobot_AHT20'], ['bmp388', 'BMP388', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.bmp388Description",
  defaultMessage: "Atmospheric pressure and temperature sensor; barometric altitude uses your sea-level pressure reference."
}), 'Adafruit', 'Adafruit BMP3XX 2.1.6', 'https://github.com/adafruit/Adafruit_BMP3XX'], ['ak8975', 'AK8975', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.ak8975Description",
  defaultMessage: "Three-axis magnetometer with configurable I2C address, pins and heading calibration."
}), 'Jeff Rowberg', 'I2Cdevlib AK8975 (a988057)', 'https://github.com/jrowberg/i2cdevlib/tree/a98805775f5c14b618387742d5ac6ac9c14e215e/Arduino/AK8975'], ['rc522-i2c', 'RC522 I2C', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.rc522I2cDescription",
  defaultMessage: "ISO14443A RFID reader over I2C, with configurable address and pins."
}), 'kkloesener', 'MFRC522_I2C 1.0.0', 'https://github.com/kkloesener/MFRC522_I2C']].map(_ref4 => {
  let [componentId, name, description, maintainer, version, url] = _ref4;
  return _objectSpread(_objectSpread({
    componentId,
    name,
    category: 'sensors',
    featured: true,
    tags: [componentId, 'i2c']
  }, _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId] ? {
    rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId]
  } : {}), {}, {
    description: summary(description, 'I2C (SDA/SCL)', maintainer, version, url)
  });
}), ...[['potentiometer', 'Potentiometer', 'sensors', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.potentiometerDescription",
  defaultMessage: "Adjustable analog input, 0\u20131023. Use map to control brightness or angle."
}), 'Analog', 'Davide Costa', 'Arduino core', 'https://docs.arduino.cc/built-in-examples/basics/AnalogReadSerial/'], ['active-buzzer', 'Active buzzer', 'actuators', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.activeBuzzerDescription",
  defaultMessage: "Active-high buzzer with digital on/off control. The 8002 speaker uses the separate tone blocks."
}), 'Digital', 'Davide Costa', 'Arduino core', 'https://docs.keyestudio.com/projects/FKS0001/en/latest/'], ['tm1650', 'TM1650 four-digit display', 'actuators', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.tm1650Description",
  defaultMessage: "Four-digit seven-segment display with configurable I2C pins, text, brightness and clear."
}), 'I2C', 'Anatoli Arkhipenko', 'TM1650 1.1.0', 'https://github.com/arkhipenko/TM1650'], ['max7219', 'MAX7219 8x8 LED matrix', 'actuators', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.max7219Description",
  defaultMessage: "One 8\xD78 matrix with editable DIN, CLK and CS signals, eight-row images and brightness."
}), 'SPI', 'Eberhard Fahle', 'LedControl 1.0.6', 'https://github.com/wayoda/LedControl'], ['ir-receiver', 'NEC infrared receiver', 'sensors', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.infraredDescription",
  defaultMessage: "Receives NEC remote commands without the tone timer. Use an interrupt-capable input pin."
}), 'Digital', 'Ken Shirriff, Rafi Khan, Armin Joachimsmeyer et al.', 'IRremote 4.4.1 (TinyIRReceiver)', 'https://github.com/Arduino-IRremote/Arduino-IRremote/tree/v4.4.1']].map(_ref5 => {
  let [componentId, name, category, description, connection, maintainer, version, url] = _ref5;
  return _objectSpread(_objectSpread({
    componentId,
    name,
    category,
    featured: true,
    tags: [componentId]
  }, _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId] ? {
    rawURL: _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork[componentId]
  } : {}), {}, {
    description: summary(description, connection, maintainer, version, url)
  });
}), ...[['lm35', 'LM35', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['lm35'], 'Analog', 'Arduino core', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.codingBoxComponent.lm35",
  defaultMessage: "Analog temperature input with raw readings and an adjustable ADC reference."
})], ['mq2', 'MQ-2', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['mq2'], 'Analog', 'Arduino core', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.codingBoxComponent.mq2",
  defaultMessage: "Raw gas sensor input, 0\u20131023. Does not report a calibrated concentration in ppm."
})], ['reed', 'Magnetic reed contact', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['reed'], 'Digital', 'Arduino core', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.codingBoxComponent.reed",
  defaultMessage: "Magnetic contact with a configurable signal pin and active level."
})], ['rgb-led', 'RGB LED', 'actuators', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['rgb-led'], 'PWM', 'Arduino core', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.codingBoxComponent.rgb-led",
  defaultMessage: "Common-cathode RGB LED with three independently configurable PWM pins."
})], ['matrix-8x8-ht16k33', 'HT16K33 8×8 LED matrix', 'actuators', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['matrix-8x8-ht16k33'], 'I2C', 'Adafruit LED Backpack 1.5.1', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
  id: "gui.sardu.codingBoxComponent.matrix-8x8-ht16k33",
  defaultMessage: "8\xD78 LED matrix with configurable address, supported I2C pins, pixels, frames and text."
})]].map(_ref6 => {
  let [componentId, name, category, rawURL, connection, version, description] = _ref6;
  return {
    componentId,
    name,
    category,
    rawURL,
    featured: true,
    tags: [componentId],
    description: summary(description, connection, 'Davide Costa', version, 'https://wiki.kidsbits.cc/projects/KD0001/en/latest/Arduino/arduino.html')
  };
}), ...[['rain-sensor', 'Analog rain sensor', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['rain-sensor'], 'Analog'], ['soil-moisture', 'Analog soil moisture sensor', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['soil-moisture'], 'Analog'], ['mq2-digital', 'MQ-2 digital gas sensor', 'sensors', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['mq2-digital'], 'Digital'], ['gpio-relay', 'Active-high relay', 'actuators', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['gpio-relay'], 'Digital', 'https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalwrite'], ['dc-fan-in1-in2', 'IN1/IN2 fan with one PWM input', 'actuators', _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artwork['dc-fan-in1-in2'], 'Digital / PWM', fanMotorReference]].map(_ref7 => {
  let [componentId, name, category, rawURL, connection, reference = arduinoReference] = _ref7;
  const helpId = "gui.sardu.hardwareHelp.".concat(componentId);
  const helpMessage = {
    id: helpId,
    defaultMessage: _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_4__.hardwareTooltipMessages.en[helpId]
  };
  return {
    componentId,
    name,
    category,
    rawURL,
    featured: true,
    tags: [componentId],
    description: summary(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, helpMessage), connection, 'Davide Costa', 'Arduino core', reference)
  };
})];
const COMPONENT_ITEMS = componentItemsWithSummaries.map(item => {
  const topic = componentTopicById.get(item.componentId);
  return _objectSpread(_objectSpread(_objectSpread({}, item), topic), {}, {
    description: item.description(topic.categoryTags)
  });
});

/***/ }),

/***/ "./src/components/component-library/component-library.jsx":
/*!****************************************************************!*\
  !*** ./src/components/component-library/component-library.jsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   COMPONENT_ITEMS: () => (/* reexport safe */ _component_library_items_jsx__WEBPACK_IMPORTED_MODULE_16__.COMPONENT_ITEMS),
/* harmony export */   ComponentLibrary: () => (/* binding */ ComponentLibrary),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_17__);
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/sardu-block-family-selection */ "./src/lib/sardu-block-family-selection.js");
/* harmony import */ var _library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../library/hardware-resource-status.jsx */ "./src/components/library/hardware-resource-status.jsx");
/* harmony import */ var _lib_sardu_block_library_resources__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-library-resources */ "./src/lib/sardu-block-library-resources.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _library_library_settings_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../library/library-settings.jsx */ "./src/components/library/library-settings.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-availability */ "./src/lib/sardu-block-hardware-availability.js");
/* harmony import */ var _lib_sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/sardu-block-microbit-native-profile */ "./src/lib/sardu-block-microbit-native-profile.js");
/* harmony import */ var _library_library_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../library/library.jsx */ "./src/components/library/library.jsx");
/* harmony import */ var _arduino_updates_arduino_updates_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../arduino-updates/arduino-updates.jsx */ "./src/components/arduino-updates/arduino-updates.jsx");
/* harmony import */ var _component_library_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./component-library.css */ "./src/components/component-library/component-library.css");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _lib_sardu_desktop_api__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/sardu-desktop-api */ "./src/lib/sardu-desktop-api.js");
/* harmony import */ var _component_library_items_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./component-library-items.jsx */ "./src/components/component-library/component-library-items.jsx");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



















const CATEGORY_MESSAGES = {
  sensors: {
    id: 'gui.sardu.sensorsSection',
    defaultMessage: 'Sensors',
    description: 'Sensors section in the component library'
  },
  actuators: {
    id: 'gui.sardu.actuatorsSection',
    defaultMessage: 'Actuators',
    description: 'Actuators section in the component library'
  },
  modules: {
    id: 'gui.sardu.modulesSection',
    defaultMessage: 'Modules and accessories',
    description: 'Modules and accessories section in the component library'
  }
};
const ComponentLibrary = _ref => {
  var _vm$getSarduBlockProj, _resources$ownership;
  let {
    onRequestClose,
    vm,
    intl,
    statusMessage
  } = _ref;
  const resources = (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_2__.useHardwareResourceStatus)();
  const resourceDownload = (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_2__.useProductResourceDownload)(resources, intl);
  const [settingsOpen, setSettingsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_4__.useState)(false);
  const selection = (_vm$getSarduBlockProj = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj === void 0 ? void 0 : _vm$getSarduBlockProj.hardwareSelection;
  const selectedIds = (selection === null || selection === void 0 ? void 0 : selection.componentIds) || [];
  const componentFamilies = item => {
    var _vm$getSarduBlockProj2;
    return (((_vm$getSarduBlockProj2 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj2 === void 0 ? void 0 : _vm$getSarduBlockProj2.families) || []).filter(family => (0,_lib_sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_10__.microbitComponentAvailable)(family.selection, item.componentId) && (0,_lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_8__.checkHardwareSelection)(_objectSpread(_objectSpread({}, family.selection), {}, {
      componentIds: [...new Set([...family.selection.componentIds, item.componentId])]
    })).length === 0);
  };
  const categoryLabel = tag => _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__.componentMetadata[tag] ? intl.formatMessage(_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__.componentMetadata[tag]) : tag;
  const componentItems = _component_library_items_jsx__WEBPACK_IMPORTED_MODULE_16__.COMPONENT_ITEMS.filter(item => (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_9__.hardwareComponentAvailable)(vm, item.componentId) && (!selection || componentFamilies(item).length)).sort((a, b) => a.order - b.order || a.subtypeOrder - b.subtypeOrder).map(item => {
    const families = componentFamilies(item);
    const context = families.find(family => family.selection === selection) || families[0];
    return _objectSpread(_objectSpread(_objectSpread({}, item), {}, {
      category: item.section,
      name: (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__.getComponentName)(item.componentId, item.name, intl)
    }, (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_2__.productResourceFields)(item, context === null || context === void 0 ? void 0 : context.selection, resources, intl, vm, resourceDownload)), {}, {
      tags: [...item.tags, ...item.categoryTags.map(categoryLabel)]
    });
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_library_library_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    statusMessage: statusMessage,
    data: componentItems,
    hardwareProducts: Object.entries(((_resources$ownership = resources.ownership) === null || _resources$ownership === void 0 ? void 0 : _resources$ownership.boardUsers) || {}).filter(_ref2 => {
      let [id] = _ref2;
      return id.startsWith('component:');
    }).flatMap(_ref3 => {
      let [id, names] = _ref3;
      return names.map(name => ({
        name,
        components: [{
          componentId: id.slice('component:'.length)
        }]
      }));
    }),
    categoryMessages: CATEGORY_MESSAGES,
    categoryOrder: ['sensors', 'actuators', 'modules'],
    categoryClassName: _component_library_css__WEBPACK_IMPORTED_MODULE_13__["default"].componentSection,
    emptyMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement("p", {
      role: "status"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_6__.FormattedMessage, {
      id: "gui.sardu.products.noComponents",
      defaultMessage: "No components found."
    })),
    categoryFilter: {
      label: intl.formatMessage({
        id: 'gui.sardu.componentCategoryFilter',
        defaultMessage: 'Filter by category'
      }),
      all: intl.formatMessage({
        id: 'gui.sardu.componentAllCategories',
        defaultMessage: 'All categories'
      }),
      options: _component_library_items_jsx__WEBPACK_IMPORTED_MODULE_16__.componentCategoryTags.map(value => ({
        value,
        label: categoryLabel(value)
      })).sort((a, b) => a.label.localeCompare(b.label, intl.locale))
    },
    filterable: true,
    headerAction: (0,_lib_sardu_desktop_api__WEBPACK_IMPORTED_MODULE_15__["default"])() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_library_library_settings_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      label: intl.formatMessage({
        id: 'gui.sardu.arduinoLibrariesSection',
        defaultMessage: 'Arduino libraries',
        description: 'Accessible label for Arduino library updates'
      }),
      open: settingsOpen,
      styles: _component_library_css__WEBPACK_IMPORTED_MODULE_13__["default"],
      onToggle: () => setSettingsOpen(open => !open)
    }, settingsOpen ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(react__WEBPACK_IMPORTED_MODULE_4__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement("h2", {
      className: _component_library_css__WEBPACK_IMPORTED_MODULE_13__["default"].settingsTitle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_6__.FormattedMessage, {
      id: "gui.sardu.arduinoLibrariesSection",
      defaultMessage: "Arduino libraries"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_6__.FormattedMessage, {
      id: "gui.sardu.allArduinoLibrariesNote",
      defaultMessage: "These actions check and update all Arduino libraries installed in SARDU-Block, not only the components shown here."
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4__.createElement(_arduino_updates_arduino_updates_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
      kind: "library",
      hardware: (0,_lib_sardu_desktop_api__WEBPACK_IMPORTED_MODULE_15__["default"])(),
      intl: intl,
      actionsClassName: _component_library_css__WEBPACK_IMPORTED_MODULE_13__["default"].updateActions,
      outputClassName: _component_library_css__WEBPACK_IMPORTED_MODULE_13__["default"].updateOutput
    })) : null) : null,
    hardwareThumbnails: true,
    id: "componentLibrary",
    title: intl.formatMessage({
      id: 'gui.sardu.componentLibraryTitle',
      defaultMessage: 'Choose sensors and actuators',
      description: 'Title of the SARDU-Block component library'
    }),
    onItemSelected: (/*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(function* (item) {
        var _vm$getSarduBlockProj3;
        if (!((_vm$getSarduBlockProj3 = vm.getSarduBlockProjectData()) !== null && _vm$getSarduBlockProj3 !== void 0 && _vm$getSarduBlockProj3.hardwareSelection)) {
          yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.showEditorAlert)(intl.formatMessage({
            id: 'gui.sardu.components.requireHardware',
            defaultMessage: 'Select a board or robot before adding sensors and actuators.'
          }));
          return;
        }
        const candidates = componentFamilies(item);
        if (!candidates.length) return;
        const id = yield (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_1__.chooseFamily)(intl, candidates);
        if (!id) return;
        try {
          var _candidates$find, _vm$getSarduBlockProj4;
          const selection = (_candidates$find = candidates.find(family => family.id === id)) === null || _candidates$find === void 0 ? void 0 : _candidates$find.selection;
          if (!selection || !(yield (0,_lib_sardu_block_library_resources__WEBPACK_IMPORTED_MODULE_3__.prepareLibraryResources)(selection, [item.componentId]))) return;
          const current = (_vm$getSarduBlockProj4 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj4 === void 0 || (_vm$getSarduBlockProj4 = _vm$getSarduBlockProj4.families.find(family => family.id === id)) === null || _vm$getSarduBlockProj4 === void 0 ? void 0 : _vm$getSarduBlockProj4.selection;
          if ((current === null || current === void 0 ? void 0 : current.boardId) !== selection.boardId || current.mode !== selection.mode || current.robotId !== selection.robotId) return;
          vm.addSarduBlockComponent(id, item.componentId);
          yield vm.persistSarduBlockProductFamily(id);
          onRequestClose();
        } catch (error) {
          console.error('SARDU-Block product component XML save failed', error);
          yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.showAlert)(error.message || intl.formatMessage({
            id: 'gui.sardu.products.failed'
          }));
        }
      });
      return function (_x) {
        return _ref4.apply(this, arguments);
      };
    }()),
    onItemRemove: (/*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(function* (item) {
        const project = vm.getSarduBlockProjectData();
        const family = project.families.find(candidate => candidate.id === project.activeFamilyId);
        const instances = family.components.filter(component => component.componentId === item.componentId);
        if (!instances.length) return;
        const id = instances.length === 1 ? instances[0].id : yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.requestChoice)(item.name, instances.map(component => ({
          id: component.id,
          name: (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__.getComponentInstanceName)(component, family.components, intl)
        })));
        if (!id) return;
        const name = (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_14__.getComponentInstanceName)(instances.find(component => component.id === id), family.components, intl);
        if (yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.confirmRemoval)(intl, name, intl.formatMessage({
          id: 'gui.sardu.families.removeComponent',
          defaultMessage: 'Remove “{name}” and its blocks?'
        }, {
          name
        }))) {
          try {
            vm.removeSarduBlockComponent(family.id, id, true);
            yield vm.persistSarduBlockProductFamily(family.id);
          } catch (error) {
            console.error('SARDU-Block product component XML removal failed', error);
            yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.showAlert)(intl.formatMessage({
              id: 'gui.sardu.products.failed'
            }));
          }
        }
      });
      return function (_x2) {
        return _ref5.apply(this, arguments);
      };
    }()),
    onRequestClose: onRequestClose,
    removeItemLabel: intl.formatMessage({
      id: 'gui.sardu.removeComponent',
      defaultMessage: 'Remove selected sensor or actuator',
      description: 'Tooltip for removing a selected SARDU-Block component'
    }),
    selectedItemIds: componentItems.filter(item => selectedIds.includes(item.componentId)).map(item => item.name),
    withCategories: true
  });
};
ComponentLibrary.propTypes = {
  statusMessage: (prop_types__WEBPACK_IMPORTED_MODULE_17___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_6__.intlShape.isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_17___default().func).isRequired,
  vm: prop_types__WEBPACK_IMPORTED_MODULE_17___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_7___default())).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_6__.injectIntl)(ComponentLibrary));

/***/ }),

/***/ "./src/components/filter/filter.jsx":
/*!******************************************!*\
  !*** ./src/components/filter/filter.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _icon_filter_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon--filter.svg */ "./src/components/filter/icon--filter.svg");
/* harmony import */ var _icon_x_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./icon--x.svg */ "./src/components/filter/icon--x.svg");
/* harmony import */ var _filter_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./filter.css */ "./src/components/filter/filter.css");






const FilterComponent = props => {
  const {
    className,
    onChange,
    onClear,
    placeholderText,
    filterQuery,
    inputClassName
  } = props;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(className, _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filter, {
      [_filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].isActive]: filterQuery.length > 0
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filterIcon,
    src: _icon_filter_svg__WEBPACK_IMPORTED_MODULE_2__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filterInput, inputClassName),
    placeholder: placeholderText,
    type: "text",
    value: filterQuery,
    onChange: onChange
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].xIconWrapper,
    onClick: onClear
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].xIcon,
    src: _icon_x_svg__WEBPACK_IMPORTED_MODULE_3__
  })));
};
FilterComponent.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  filterQuery: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  inputClassName: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  onChange: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
  onClear: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
  placeholderText: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)
};
FilterComponent.defaultProps = {
  placeholderText: 'Search'
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FilterComponent);

/***/ }),

/***/ "./src/components/library-item/library-item.jsx":
/*!******************************************************!*\
  !*** ./src/components/library-item/library-item.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   libraryItemPresentationPropTypes: () => (/* binding */ libraryItemPresentationPropTypes)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _containers_play_button_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/play-button.jsx */ "./src/containers/play-button.jsx");
/* harmony import */ var _library_item_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./library-item.css */ "./src/components/library-item/library-item.css");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _bluetooth_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./bluetooth.svg */ "./src/components/library-item/bluetooth.svg");
/* harmony import */ var _internet_connection_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./internet-connection.svg */ "./src/components/library-item/internet-connection.svg");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }











/* eslint-disable react/prefer-stateless-function */
class LibraryItemComponent extends react__WEBPACK_IMPORTED_MODULE_1__.PureComponent {
  render() {
    const crop = this.props.thumbnailCrop;
    const thumbnailStyle = this.props.hardwareThumbnails && crop ? {
      '--sardu-block-thumbnail-crop': crop.inset,
      '--sardu-block-thumbnail-ratio': crop.ratio
    } : undefined;
    return this.props.featured ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItem, _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredItem, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareCard]: this.props.hardwareThumbnails
      }, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].disabled]: this.props.disabled
      }, this.props.hidden ? _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hidden : null),
      role: this.props.hardwareThumbnails || this.props.tooltip ? 'button' : undefined,
      "data-extension-id": this.props.extensionId,
      "data-sardu-block-preserve-artwork": "true",
      "data-tip": this.props.tooltip,
      "data-for": this.props.tooltipId,
      "aria-describedby": this.props.tooltip ? this.props.tooltipId : undefined,
      tabIndex: this.props.hardwareThumbnails || this.props.tooltip ? 0 : undefined,
      "aria-disabled": this.props.hardwareThumbnails || this.props.tooltip ? this.props.disabled : undefined,
      onKeyPress: this.props.hardwareThumbnails || this.props.tooltip ? this.props.onKeyPress : undefined,
      onFocus: event => {
        this.props.onFocus(event);
        if (this.props.tooltip) react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].show(event.currentTarget);
      },
      onBlur: event => {
        this.props.onBlur(event);
        if (this.props.tooltip) react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide();
      },
      onClick: this.props.onClick
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredImageContainer
    }, this.props.disabled && this.props.showDisabledLabel !== false ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].comingSoonText
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Coming Soon",
      id: "gui.extensionLibrary.comingSoon"
    })) : null, this.props.hardwareThumbnails && !this.props.iconURL ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      id: "gui.sardu.hardwareImagePending",
      defaultMessage: "Image to be added"
    })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredImage, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareFeaturedImage]: this.props.hardwareThumbnails
      }),
      src: this.props.iconURL,
      style: thumbnailStyle
    })), this.props.insetIconURL ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemInsetImageContainer
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemInsetImage,
      src: this.props.insetIconURL
    })) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: this.props.extensionId ? classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionText, _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredText) : _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredText
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemName
    }, this.props.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("br", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredDescription
    }, this.props.description)), this.props.bluetoothRequired || this.props.internetConnectionRequired || this.props.collaborator || this.props.manufacturer ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadata
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionRequirement
    }, this.props.bluetoothRequired || this.props.internetConnectionRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Requires",
      id: "gui.extensionLibrary.requires"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadataDetail
    }, this.props.bluetoothRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      src: _bluetooth_svg__WEBPACK_IMPORTED_MODULE_7__
    }) : null, this.props.internetConnectionRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      src: _internet_connection_svg__WEBPACK_IMPORTED_MODULE_8__
    }) : null)) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionCollaboration
    }, this.props.collaborator || this.props.manufacturer ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, this.props.collaborator ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Collaboration with",
      id: "gui.extensionLibrary.collaboration"
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      id: "gui.sardu.externalExtension.developedBy",
      defaultMessage: "Developed by"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadataDetail
    }, this.props.collaborator || this.props.manufacturer)) : null)) : null) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItem, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareCard]: this.props.hardwareThumbnails,
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hidden]: this.props.hidden
      }),
      role: "button",
      "data-sardu-block-preserve-artwork": "true",
      "data-tip": this.props.tooltip,
      "data-for": this.props.tooltipId,
      "aria-describedby": this.props.tooltip ? this.props.tooltipId : undefined,
      tabIndex: "0",
      onBlur: this.props.onBlur,
      onClick: this.props.onClick,
      onFocus: this.props.onFocus,
      onKeyPress: this.props.onKeyPress,
      onMouseEnter: this.props.showPlayButton ? null : this.props.onMouseEnter,
      onMouseLeave: this.props.showPlayButton ? null : this.props.onMouseLeave
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImageContainerWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImageContainer,
      onMouseEnter: this.props.showPlayButton ? this.props.onMouseEnter : null,
      onMouseLeave: this.props.showPlayButton ? this.props.onMouseLeave : null
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImage,
      src: this.props.iconURL,
      style: thumbnailStyle
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemName
    }, this.props.name), this.props.showPlayButton ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_containers_play_button_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      isPlaying: this.props.isPlaying,
      onPlay: this.props.onPlay,
      onStop: this.props.onStop
    }) : null);
  }
}
/* eslint-enable react/prefer-stateless-function */

const libraryItemPresentationPropTypes = {
  tooltip: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  tooltipId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  thumbnailCrop: prop_types__WEBPACK_IMPORTED_MODULE_9___default().shape({
    inset: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
    ratio: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired
  }),
  bluetoothRequired: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  collaborator: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  manufacturer: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node),
  description: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_9___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node)]),
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  featured: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  hardwareThumbnails: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  showDisabledLabel: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  hidden: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  insetIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  internetConnectionRequired: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  name: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_9___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node)]),
  showPlayButton: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool)
};
LibraryItemComponent.propTypes = _objectSpread(_objectSpread({}, libraryItemPresentationPropTypes), {}, {
  iconURL: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  onBlur: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onFocus: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onKeyPress: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onStop: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired
});
LibraryItemComponent.defaultProps = {
  disabled: false,
  showPlayButton: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LibraryItemComponent);

/***/ }),

/***/ "./src/components/library/library-settings.jsx":
/*!*****************************************************!*\
  !*** ./src/components/library/library-settings.jsx ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.


const LibrarySettings = _ref => {
  let {
    children,
    label,
    onToggle,
    open,
    styles,
    title
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: styles.settings
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    "aria-expanded": open,
    "aria-label": label,
    className: styles.settingsButton,
    title: title,
    type: "button",
    onClick: onToggle
  }, "..."), open ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: styles.settingsPanel
  }, children) : null);
};
LibrarySettings.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().node),
  label: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired,
  onToggle: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  open: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool).isRequired,
  styles: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    settings: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
    settingsButton: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
    settingsPanel: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string)
  }).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LibrarySettings);

/***/ }),

/***/ "./src/components/library/library.jsx":
/*!********************************************!*\
  !*** ./src/components/library/library.jsx ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LibraryComponent: () => (/* binding */ LibraryComponent),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _catalog_bar_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./catalog-bar.jsx */ "./src/components/library/catalog-bar.jsx");
/* harmony import */ var _containers_library_item_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../containers/library-item.jsx */ "./src/containers/library-item.jsx");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _divider_divider_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _filter_filter_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../filter/filter.jsx */ "./src/components/filter/filter.jsx");
/* harmony import */ var _containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../containers/tag-button.jsx */ "./src/containers/tag-button.jsx");
/* harmony import */ var _spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _resource_trash_icon_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./resource-trash-icon.jsx */ "./src/components/library/resource-trash-icon.jsx");
/* harmony import */ var _resource_download_icon_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./resource-download-icon.jsx */ "./src/components/library/resource-download-icon.jsx");
/* harmony import */ var _lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/sardu-block-download-window */ "./src/lib/sardu-block-download-window.js");
/* harmony import */ var _lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/libraries/decks/metadata */ "./src/lib/libraries/decks/metadata.js");
/* harmony import */ var _library_css__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./library.css */ "./src/components/library/library.css");
/* harmony import */ var _menu_bar_icon_edit_svg__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../menu-bar/icon--edit.svg */ "./src/components/menu-bar/icon--edit.svg");
/* harmony import */ var _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-tooltips */ "./src/lib/sardu-block-hardware-tooltips.js");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }





















const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  filterPlaceholder: {
    "id": "gui.library.filterPlaceholder",
    "defaultMessage": "Search"
  },
  allTag: {
    "id": "gui.library.allTag",
    "defaultMessage": "All"
  },
  // Strings here need to be defined statically
  // https://formatjs.io/docs/getting-started/message-declaration/#pre-declaring-using-definemessage-for-later-consumption-less-recommended
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.gettingStarted]: {
    "id": "gui.library.gettingStarted",
    "defaultMessage": "Getting Started"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.basics]: {
    "id": "gui.library.basics",
    "defaultMessage": "Basics"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.intermediate]: {
    "id": "gui.library.intermediate",
    "defaultMessage": "Intermediate"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.prompts]: {
    "id": "gui.library.prompts",
    "defaultMessage": "Prompts"
  }
});
const ALL_TAG = {
  tag: 'all',
  intlLabel: messages.allTag
};
const tagListPrefix = [ALL_TAG];
class LibraryComponent extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleClose', 'handleTooltipKeyDown', 'handleFilterChange', 'handleFilterClear', 'handleMouseEnter', 'handleMouseLeave', 'handlePlayingEnd', 'handleSelect', 'handleTagClick', 'setFilteredDataRef']);
    this.state = {
      playingItem: null,
      filterQuery: '',
      selectedCategoryTag: '',
      selectedTag: ALL_TAG.tag,
      loaded: Boolean(props.hardwareThumbnails)
    };
  }
  componentDidMount() {
    if (this.state.loaded) {
      (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.focusDownloadCard)(this.filteredDataRef);
    } else {
      // Allow large media libraries to show the spinner before rendering their contents.
      this.loadTimer = setTimeout(() => this.setState({
        loaded: true
      }));
    }
    if (this.props.setStopHandler) this.props.setStopHandler(this.handlePlayingEnd);
    if (this.props.hardwareThumbnails || this.props.briefTooltips) window.addEventListener('keydown', this.handleTooltipKeyDown);
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.filterQuery !== this.state.filterQuery || prevState.selectedCategoryTag !== this.state.selectedCategoryTag || prevState.selectedTag !== this.state.selectedTag) {
      this.scrollToTop();
    }
    if (this.props.hardwareThumbnails || this.props.briefTooltips) {
      react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
      react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].rebuild();
    }
    if (this.state.loaded) (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.focusDownloadCard)(this.filteredDataRef);
  }
  componentWillUnmount() {
    clearTimeout(this.loadTimer);
    if (this.props.hardwareThumbnails || this.props.briefTooltips) react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
    window.removeEventListener('keydown', this.handleTooltipKeyDown);
  }
  handleTooltipKeyDown(event) {
    if (event.key === 'Escape') react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
  }
  handleSelect(id) {
    const item = this.getFilteredData().find(entry => this.constructKey(entry) === id);
    if (item.disabled) return;
    if (!this.props.onItemRemove) this.handleClose();
    return this.props.onItemSelected(item);
  }
  handleClose() {
    this.props.onRequestClose();
  }
  handleTagClick(tag) {
    if (this.state.playingItem === null) {
      this.setState({
        filterQuery: '',
        selectedTag: tag.toLowerCase()
      });
    } else {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === this.state.playingItem));
      this.setState({
        filterQuery: '',
        playingItem: null,
        selectedTag: tag.toLowerCase()
      });
    }
  }
  handleMouseEnter(id) {
    // don't restart if mouse over already playing item
    if (this.props.onItemMouseEnter && this.state.playingItem !== id) {
      this.props.onItemMouseEnter(this.getFilteredData().find(item => this.constructKey(item) === id));
      this.setState({
        playingItem: id
      });
    }
  }
  handleMouseLeave(id) {
    if (this.props.onItemMouseLeave) {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === id));
      this.setState({
        playingItem: null
      });
    }
  }
  handlePlayingEnd() {
    if (this.state.playingItem !== null) {
      this.setState({
        playingItem: null
      });
    }
  }
  handleFilterChange(event) {
    if (this.state.playingItem === null) {
      this.setState({
        filterQuery: event.target.value,
        selectedTag: ALL_TAG.tag
      });
    } else {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === this.state.playingItem));
      this.setState({
        filterQuery: event.target.value,
        playingItem: null,
        selectedTag: ALL_TAG.tag
      });
    }
  }
  handleFilterClear() {
    this.setState({
      filterQuery: ''
    });
  }
  getFilteredData() {
    const {
      selectedCategoryTag
    } = this.state;
    const data = selectedCategoryTag ? this.props.data.filter(item => {
      var _item$categoryTags;
      return (_item$categoryTags = item.categoryTags) === null || _item$categoryTags === void 0 ? void 0 : _item$categoryTags.includes(selectedCategoryTag);
    }) : this.props.data;
    if (this.state.selectedTag === ALL_TAG.tag) {
      if (!this.state.filterQuery) return data;
      return data.filter(dataItem => (dataItem.tags || []
      // Second argument to map sets `this`
      ).map(String.prototype.toLowerCase.call, String.prototype.toLowerCase).concat(dataItem.name ? (typeof dataItem.name === 'string' ?
      // Use the name if it is a string, else use formatMessage to get the translated name
      dataItem.name : this.props.intl.formatMessage(dataItem.name.props)).toLowerCase() : null).join('\n') // unlikely to partially match newlines
      .indexOf(this.state.filterQuery.toLowerCase()) !== -1);
    }
    return data.filter(dataItem => dataItem.tags && dataItem.tags.map(String.prototype.toLowerCase.call, String.prototype.toLowerCase).indexOf(this.state.selectedTag) !== -1);
  }
  constructKey(data) {
    if (data.catalogId) return "sarduBlockProduct-".concat(data.catalogId);
    if (this.props.id === 'extensionLibrary' && data.extensionId) return data.extensionId;
    return typeof data.name === 'string' ? data.name : data.rawURL;
  }
  scrollToTop() {
    this.filteredDataRef.scrollTop = 0;
  }
  setFilteredDataRef(ref) {
    this.filteredDataRef = ref;
  }
  renderElement(data) {
    const key = this.constructKey(data);
    const onContextMenu = this.props.onItemContextAction && !data.disabled ? event => {
      if (this.props.onItemContextAction(data) === false) return;
      event.preventDefault();
      event.stopPropagation();
    } : undefined;
    const item = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_library_item_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      bluetoothRequired: data.bluetoothRequired,
      collaborator: data.collaborator,
      manufacturer: this.props.id === 'extensionLibrary' || data.extensionId === 'microbitMore' ? data.manufacturer : undefined,
      description: data.resourceVersion ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, data.description, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].resourceVersion
      }, data.resourceVersion.text, data.resourceVersion.open ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
        type: "button",
        onKeyPress: event => event.stopPropagation(),
        onClick: event => {
          event.stopPropagation();
          data.resourceVersion.open();
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
        id: "gui.sardu.inventory.details",
        defaultMessage: "Resource details"
      })) : null)) : data.description,
      disabled: data.disabled,
      extensionId: data.extensionId,
      featured: data.featured,
      hardwareThumbnails: this.props.hardwareThumbnails,
      thumbnailCrop: data.thumbnailCrop,
      tooltip: this.props.briefTooltips ? (0,_lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.briefLibraryTooltip)(data, this.props.intl) : this.props.hardwareThumbnails ? (0,_lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.hardwareLibraryTooltip)(data, this.props.intl, this.props.hardwareProducts) : undefined,
      tooltipId: this.props.hardwareThumbnails || this.props.briefTooltips ? "sardu-block-library-".concat(this.props.id) : undefined,
      showDisabledLabel: data.showDisabledLabel,
      hidden: data.hidden,
      iconMd5: data.costumes ? data.costumes[0].md5ext : data.md5ext,
      iconRawURL: data.rawURL,
      icons: data.costumes,
      id: key,
      insetIconURL: data.insetIconURL,
      internetConnectionRequired: data.internetConnectionRequired,
      isPlaying: this.state.playingItem === key,
      key: key,
      name: data.name,
      showPlayButton: this.props.showPlayButton,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onSelect: this.handleSelect
    });
    const isOriginalProduct = data.isBuiltinOriginal || data.originalCardKey && !data.copyOf;
    const canView = this.props.onProductView && (data.familyId || data.catalogId || data.presetId || data.robotId);
    const removal = data.resourceDownload ? null : data.resourceRemoval;
    const resourceAction = data.resourceDownload || removal;
    const resources = data.resourceStatus ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceFooter
    }, data.resourceStatus, resourceAction ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      type: "button",
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceDownload,
      "aria-label": resourceAction.tooltip,
      "aria-disabled": resourceAction.busy,
      onClick: event => {
        event.stopPropagation();
        if (resourceAction.busy) return;
        const card = event.currentTarget.closest(".".concat(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem));
        const clearOrigin = data.resourceDownload && card ? (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.rememberDownloadOrigin)(card) : null;
        const operation = resourceAction.onClick();
        if (clearOrigin && operation !== null && operation !== void 0 && operation.then) void operation.then(clearOrigin, clearOrigin);
      }
    }, removal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_resource_trash_icon_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_resource_download_icon_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceDownloadTooltip,
      role: "tooltip"
    }, resourceAction.tooltip)) : null) : null;
    const resourceClasses = {
      [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResources]: Boolean(resources)
    };
    if ((data.familyId || data.catalogId) && this.props.onProductDelete || canView) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: key,
      "data-sardu-download-card": key,
      onContextMenu: onContextMenu,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productItem, resourceClasses, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareSelected]: Boolean(data.familyId)
      })
    }, item, resources, data.familyId && this.props.onItemRemove ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareRemove,
      type: "button",
      title: this.props.removeItemLabel,
      "aria-label": this.props.removeItemLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onItemRemove(data);
      }
    }, "\xD7") : null, data.customized ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productCustomized
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      id: "gui.sardu.products.customized",
      defaultMessage: "Customized"
    })) : null, this.props.onProductEdit && (data.familyId || data.catalogId && !isOriginalProduct) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productEdit,
      type: "button",
      title: this.props.productEditLabel(data),
      "aria-label": this.props.productEditLabel(data),
      onClick: event => {
        event.stopPropagation();
        this.props.onProductEdit(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      alt: "",
      src: _menu_bar_icon_edit_svg__WEBPACK_IMPORTED_MODULE_18__
    })) : null, data.catalogId && !isOriginalProduct ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productDelete,
      type: "button",
      title: this.props.deleteProductLabel,
      "aria-label": this.props.deleteProductLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onProductDelete(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"
    }))) : null, canView ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productView,
      type: "button",
      title: this.props.viewProductLabel,
      "aria-label": this.props.viewProductLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onProductView(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "2.5"
    }))) : null);
    if (!this.props.onItemRemove && !onContextMenu && !resources) return item;
    const selected = this.props.selectedItemId === key || (this.props.selectedItemIds || []).includes(key);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: key,
      "data-sardu-download-card": key,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem, resourceClasses, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareSelected]: selected
      }),
      onContextMenu: onContextMenu
    }, item, resources, data.favoriteLabel && this.props.onItemFavorite ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      type: "button",
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].extensionFavorite, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].extensionFavoriteSelected]: data.favorite
      }),
      "aria-pressed": Boolean(data.favorite),
      "aria-label": data.favoriteLabel,
      title: data.favoriteLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onItemFavorite(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M12 2.5 15 8.6 21.7 9.6 16.9 14.3 18 21 12 17.8 6 21 7.1 14.3 2.3 9.6 9 8.6Z"
    }))) : null, selected && this.props.onItemRemove ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareRemove,
      "aria-label": data.removeItemLabel || this.props.removeItemLabel,
      title: data.removeItemLabel || this.props.removeItemLabel,
      type: "button",
      onClick: event => {
        event.stopPropagation();
        this.props.onItemRemove(data);
      }
    }, "\xD7") : null);
  }
  renderData(data) {
    if (this.state.selectedTag !== ALL_TAG.tag || !this.props.withCategories) {
      return data.map(item => this.renderElement(item));
    }
    const dataByCategory = Object.groupBy(data, el => el.category);
    const categoriesOrder = this.props.categoryOrder || Object.values(_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES);
    return Object.entries(dataByCategory).sort((_ref, _ref2) => {
      let [key1] = _ref;
      let [key2] = _ref2;
      return categoriesOrder.indexOf(key1) - categoriesOrder.indexOf(key2);
    }).map(_ref3 => {
      var _this$props$categoryL;
      let [key, values] = _ref3;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
        key: key,
        className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategory, this.props.categoryClassName),
        style: this.props.id === 'sarduBlockAIOLibrary' ? {
          '--aio-group-size': values.length
        } : undefined
      }, key === 'undefined' ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategoryTitle
      }, ((_this$props$categoryL = this.props.categoryLabels) === null || _this$props$categoryL === void 0 ? void 0 : _this$props$categoryL[key]) || this.props.intl.formatMessage((this.props.categoryMessages || messages)[key])), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategoryItems
      }, values.map(item => this.renderElement(item))));
    });
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
      fullScreen: true,
      contentLabel: this.props.title,
      id: this.props.id,
      onRequestClose: this.handleClose
    }, (this.props.filterable || this.props.tags || this.props.headerAction) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBar
    }, this.props.filterable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_filter_filter_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filter),
      filterQuery: this.state.filterQuery,
      inputClassName: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterInput,
      placeholderText: this.props.intl.formatMessage(messages.filterPlaceholder),
      onChange: this.handleFilterChange,
      onClear: this.handleFilterClear
    }), this.props.categoryFilter ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("select", {
      "aria-label": this.props.categoryFilter.label,
      title: this.props.categoryFilter.label,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].categoryFilter),
      value: this.state.selectedCategoryTag,
      onChange: event => this.setState({
        selectedCategoryTag: event.target.value
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("option", {
      value: ""
    }, this.props.categoryFilter.all), this.props.categoryFilter.options.map(_ref4 => {
      let {
        value,
        label
      } = _ref4;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("option", {
        key: value,
        value: value
      }, label);
    })) : null, this.props.filterable && this.props.tags && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].divider)
    }), this.props.tags && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].tagWrapper
    }, tagListPrefix.concat(this.props.tags).map((tagProps, id) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], _extends({
      active: this.state.selectedTag === tagProps.tag.toLowerCase(),
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].tagButton, tagProps.className),
      key: "tag-button-".concat(id),
      onClick: this.handleTagClick
    }, tagProps)))), this.props.headerAction, this.props.statusMessage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      role: "status",
      "aria-live": "polite"
    }, this.props.statusMessage) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryScrollGrid, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].withFilterBar]: this.props.filterable || this.props.tags || this.props.headerAction
      }),
      ref: this.setFilteredDataRef,
      "data-sardu-block-library": this.props.id,
      "data-sardu-hardware-catalog": this.props.hardwareThumbnails ? '' : undefined,
      onScroll: this.props.hardwareThumbnails || this.props.briefTooltips ? () => react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide() : undefined
    }, this.state.loaded ? this.getFilteredData().length ? this.renderData(this.getFilteredData()) : this.props.emptyMessage : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].spinnerWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
      large: true,
      level: "primary"
    }))), this.props.hardwareThumbnails || this.props.briefTooltips ? /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_3__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"], {
      id: "sardu-block-library-".concat(this.props.id),
      effect: "solid",
      place: "bottom",
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareTooltip, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].catalogTooltip]: this.props.briefTooltips
      }),
      clickable: this.props.briefTooltips,
      overridePosition: this.props.briefTooltips ? _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.catalogTooltipPosition : undefined,
      getContent: text => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", null, text)
    }), document.body) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_catalog_bar_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      id: this.props.id,
      onClose: this.handleClose
    }));
  }
}
LibraryComponent.propTypes = {
  hardwareProducts: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().array),
  onItemContextAction: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductDelete: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductEdit: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductView: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  viewProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  productEditLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductDisconnect: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  productConnected: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  deleteProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  disconnectProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  headerAction: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node),
  emptyMessage: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node),
  categoryOrder: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  categoryMessages: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().object),
  categoryLabels: prop_types__WEBPACK_IMPORTED_MODULE_20___default().objectOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  categoryClassName: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  categoryFilter: prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
    label: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
    all: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
    options: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
      value: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
      label: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired
    })).isRequired
  }),
  selectedItemId: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  selectedItemIds: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  removeItemLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  onItemRemove: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemFavorite: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  hardwareThumbnails: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  briefTooltips: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  statusMessage: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  data: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(/* eslint-disable react/no-unused-prop-types, lines-around-comment */
  // An item in the library
  prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
    // @todo remove md5/rawURL prop from library, refactor to use storage
    md5: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
    name: prop_types__WEBPACK_IMPORTED_MODULE_20___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_20___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node)]),
    rawURL: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)
  })
  /* eslint-enable react/no-unused-prop-types, lines-around-comment */),
  filterable: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  withCategories: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape.isRequired,
  onItemMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemSelected: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  setStopHandler: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  showPlayButton: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  tags: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape(_containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"].propTypes)),
  title: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired
};
LibraryComponent.defaultProps = {
  filterable: true,
  showPlayButton: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)(LibraryComponent));


/***/ }),

/***/ "./src/components/library/resource-trash-icon.jsx":
/*!********************************************************!*\
  !*** ./src/components/library/resource-trash-icon.jsx ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const ResourceTrashIcon = () => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
  d: "M4 7h16M9 7V4h6v3m2 0-1 13H8L7 7m3 4v5m4-5v5"
}));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ResourceTrashIcon);

/***/ }),

/***/ "./src/components/play-button/play-button.jsx":
/*!****************************************************!*\
  !*** ./src/components/play-button/play-button.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _play_button_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./play-button.css */ "./src/components/play-button/play-button.css");
/* harmony import */ var _icon_play_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./icon--play.svg */ "./src/components/play-button/icon--play.svg");
/* harmony import */ var _icon_stop_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icon--stop.svg */ "./src/components/play-button/icon--stop.svg");
const _excluded = ["className", "intl", "isPlaying", "onClick", "onMouseDown", "onMouseEnter", "onMouseLeave", "setButtonRef"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }







const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  play: {
    "id": "gui.playButton.play",
    "defaultMessage": "Play"
  },
  stop: {
    "id": "gui.playButton.stop",
    "defaultMessage": "Stop"
  }
});
const PlayButtonComponent = _ref => {
  let {
      className,
      intl,
      isPlaying,
      onClick,
      onMouseDown,
      onMouseEnter,
      onMouseLeave,
      setButtonRef
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  const label = isPlaying ? intl.formatMessage(messages.stop) : intl.formatMessage(messages.play);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", _extends({
    "aria-label": label,
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playButton, className, {
      [_play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playing]: isPlaying
    }),
    onClick: onClick,
    onMouseDown: onMouseDown,
    onMouseEnter: onMouseEnter,
    onMouseLeave: onMouseLeave,
    ref: setButtonRef
  }, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playIcon,
    draggable: false,
    src: isPlaying ? _icon_stop_svg__WEBPACK_IMPORTED_MODULE_5__ : _icon_play_svg__WEBPACK_IMPORTED_MODULE_4__
  }));
};
PlayButtonComponent.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape,
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool).isRequired,
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  setButtonRef: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(PlayButtonComponent));

/***/ }),

/***/ "./src/components/tag-button/tag-button.jsx":
/*!**************************************************!*\
  !*** ./src/components/tag-button/tag-button.jsx ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _tag_button_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./tag-button.css */ "./src/components/tag-button/tag-button.css");
const _excluded = ["active", "iconClassName", "className", "tag", "intlLabel"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }






const TagButtonComponent = _ref => {
  let {
      active,
      iconClassName,
      className,
      tag,
      // eslint-disable-line no-unused-vars
      intlLabel
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_button_button_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], _extends({
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagButton, className, {
      [_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].active]: active
    }),
    iconClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagButtonIcon, iconClassName)
  }, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, intlLabel)));
};
TagButtonComponent.propTypes = _objectSpread(_objectSpread({}, _button_button_jsx__WEBPACK_IMPORTED_MODULE_3__["default"].propTypes), {}, {
  active: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().bool),
  intlLabel: prop_types__WEBPACK_IMPORTED_MODULE_5___default().shape({
    defaultMessage: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
    description: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
    id: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)
  }).isRequired,
  tag: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string).isRequired
});
TagButtonComponent.defaultProps = {
  active: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TagButtonComponent);

/***/ }),

/***/ "./src/containers/library-item.jsx":
/*!*****************************************!*\
  !*** ./src/containers/library-item.jsx ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _lib_default_project_mangone_costumes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../lib/default-project/mangone-costumes */ "./src/lib/default-project/mangone-costumes.js");
/* harmony import */ var _lib_libraries_sardegna_backdrops__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../lib/libraries/sardegna-backdrops */ "./src/lib/libraries/sardegna-backdrops.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/library-item/library-item.jsx */ "./src/components/library-item/library-item.jsx");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }







class LibraryItem extends react__WEBPACK_IMPORTED_MODULE_3__.PureComponent {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleBlur', 'handleClick', 'handleFocus', 'handleKeyPress', 'handleMouseEnter', 'handleMouseLeave', 'handlePlay', 'handleStop', 'rotateIcon', 'startRotatingIcons', 'stopRotatingIcons']);
    this.state = {
      iconIndex: 0,
      isRotatingIcon: false
    };
  }
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }
  handleBlur(id) {
    this.handleMouseLeave(id);
  }
  handleClick(e) {
    if (!this.props.disabled) {
      this.props.onSelect(this.props.id);
    }
    e.preventDefault();
  }
  handleFocus(id) {
    if (!this.props.showPlayButton) {
      this.handleMouseEnter(id);
    }
  }
  handleKeyPress(e) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.props.onSelect(this.props.id);
    }
  }
  handleMouseEnter() {
    // only show hover effects on the item if not showing a play button
    if (!this.props.showPlayButton) {
      this.props.onMouseEnter(this.props.id);
      if (this.props.icons && this.props.icons.length) {
        this.stopRotatingIcons();
        this.setState({
          isRotatingIcon: true
        }, this.startRotatingIcons);
      }
    }
  }
  handleMouseLeave() {
    // only show hover effects on the item if not showing a play button
    if (!this.props.showPlayButton) {
      this.props.onMouseLeave(this.props.id);
      if (this.props.icons && this.props.icons.length) {
        this.setState({
          isRotatingIcon: false
        }, this.stopRotatingIcons);
      }
    }
  }
  handlePlay() {
    this.props.onMouseEnter(this.props.id);
  }
  handleStop() {
    this.props.onMouseLeave(this.props.id);
  }
  startRotatingIcons() {
    this.rotateIcon();
    this.intervalId = setInterval(this.rotateIcon, 300);
  }
  stopRotatingIcons() {
    if (this.intervalId) {
      this.intervalId = clearInterval(this.intervalId);
    }
  }
  rotateIcon() {
    const nextIconIndex = (this.state.iconIndex + 1) % this.props.icons.length;
    this.setState({
      iconIndex: nextIconIndex
    });
  }
  curIconMd5() {
    const iconMd5Prop = this.props.iconMd5;
    if (this.props.icons && this.state.isRotatingIcon && this.state.iconIndex < this.props.icons.length) {
      const icon = this.props.icons[this.state.iconIndex] || {};
      return icon.md5ext ||
      // 3.0 library format
      icon.baseLayerMD5 ||
      // 2.0 library format, TODO GH-5084
      iconMd5Prop;
    }
    return iconMd5Prop;
  }
  render() {
    const iconMd5 = this.curIconMd5();
    const iconURL = iconMd5 ? (0,_lib_libraries_sardegna_backdrops__WEBPACK_IMPORTED_MODULE_2__.sardegnaPreview)(iconMd5) || (0,_lib_default_project_mangone_costumes__WEBPACK_IMPORTED_MODULE_1__.mangonePreview)(iconMd5) || "https://cdn.assets.scratch.mit.edu/internalapi/asset/".concat(iconMd5, "/get/") : this.props.iconRawURL;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      bluetoothRequired: this.props.bluetoothRequired,
      collaborator: this.props.collaborator,
      description: this.props.description,
      disabled: this.props.disabled,
      extensionId: this.props.extensionId,
      featured: this.props.featured,
      hardwareThumbnails: this.props.hardwareThumbnails,
      thumbnailCrop: this.props.thumbnailCrop,
      tooltip: this.props.tooltip,
      tooltipId: this.props.tooltipId,
      showDisabledLabel: this.props.showDisabledLabel,
      hidden: this.props.hidden,
      iconURL: iconURL,
      icons: this.props.icons,
      id: this.props.id,
      insetIconURL: this.props.insetIconURL,
      internetConnectionRequired: this.props.internetConnectionRequired,
      isPlaying: this.props.isPlaying,
      manufacturer: this.props.manufacturer,
      name: this.props.name,
      showPlayButton: this.props.showPlayButton,
      onBlur: this.handleBlur,
      onClick: this.handleClick,
      onFocus: this.handleFocus,
      onKeyPress: this.handleKeyPress,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onPlay: this.handlePlay,
      onStop: this.handleStop
    });
  }
}
LibraryItem.propTypes = _objectSpread(_objectSpread({}, _components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__.libraryItemPresentationPropTypes), {}, {
  iconMd5: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  iconRawURL: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  icons: prop_types__WEBPACK_IMPORTED_MODULE_6___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_6___default().shape({
    baseLayerMD5: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
    // 2.0 library format, TODO GH-5084
    md5ext: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string) // 3.0 library format
  })),
  id: prop_types__WEBPACK_IMPORTED_MODULE_6___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_6___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string)]).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onSelect: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)(LibraryItem));

/***/ }),

/***/ "./src/containers/play-button.jsx":
/*!****************************************!*\
  !*** ./src/containers/play-button.jsx ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_play_button_play_button_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/play-button/play-button.jsx */ "./src/components/play-button/play-button.jsx");




class PlayButton extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleClick', 'handleMouseDown', 'handleMouseEnter', 'handleMouseLeave', 'handleTouchStart', 'setButtonRef']);
    this.state = {
      touchStarted: false
    };
  }
  getDerivedStateFromProps(props, state) {
    // if touchStarted is true and it's not playing, the sound must have ended.
    // reset the touchStarted state to allow the sound to be replayed
    if (state.touchStarted && !props.isPlaying) {
      return {
        touchStarted: false
      };
    }
    return null; // nothing changed
  }
  componentDidMount() {
    // Touch start
    this.buttonRef.addEventListener('touchstart', this.handleTouchStart);
  }
  componentWillUnmount() {
    this.buttonRef.removeEventListener('touchstart', this.handleTouchStart);
  }
  handleClick(e) {
    //  stop the click from propagating out of the button
    e.stopPropagation();
  }
  handleMouseDown(e) {
    // prevent default (focus) on mouseDown
    e.preventDefault();
    if (this.props.isPlaying) {
      // stop sound and reset touch state
      this.props.onStop();
      if (this.state.touchstarted) this.setState({
        touchStarted: false
      });
    } else {
      this.props.onPlay();
      if (this.state.touchstarted) {
        // started on touch, but now clicked mouse
        this.setState({
          touchStarted: false
        });
      }
    }
  }
  handleTouchStart(e) {
    if (this.props.isPlaying) {
      // If playing, stop sound, and reset touch state
      e.preventDefault();
      this.setState({
        touchStarted: false
      });
      this.props.onStop();
    } else {
      // otherwise start playing, and set touch state
      e.preventDefault();
      this.setState({
        touchStarted: true
      });
      this.props.onPlay();
    }
  }
  handleMouseEnter(e) {
    // start the sound if it's not already playing
    e.preventDefault();
    if (!this.props.isPlaying) {
      this.props.onPlay();
    }
  }
  handleMouseLeave() {
    // stop the sound unless it was started by touch
    if (this.props.isPlaying && !this.state.touchstarted) {
      this.props.onStop();
    }
  }
  setButtonRef(ref) {
    this.buttonRef = ref;
  }
  render() {
    const {
      className,
      isPlaying,
      onPlay,
      // eslint-disable-line no-unused-vars
      onStop // eslint-disable-line no-unused-vars
    } = this.props;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_play_button_play_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      className: className,
      isPlaying: isPlaying,
      onClick: this.handleClick,
      onMouseDown: this.handleMouseDown,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      setButtonRef: this.setButtonRef
    });
  }
}
PlayButton.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired,
  onStop: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PlayButton);

/***/ }),

/***/ "./src/containers/tag-button.jsx":
/*!***************************************!*\
  !*** ./src/containers/tag-button.jsx ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/tag-button/tag-button.jsx */ "./src/components/tag-button/tag-button.jsx");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }




class TagButton extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleClick']);
  }
  handleClick(event) {
    const selection = event.detail > 0 && window.getSelection();
    if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
    this.props.onClick(this.props.tag);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _extends({}, this.props, {
      onClick: this.handleClick
    }));
  }
}
TagButton.propTypes = _objectSpread(_objectSpread({}, _components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"].propTypes), {}, {
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func)
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TagButton);

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/component-library/component-library.css":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/component-library/component-library.css ***!
  \********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../library/library-settings.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library/library-settings.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .component-library_component-section_9xU81 {\n    box-sizing: border-box;\n    flex: 1 1 calc(50% - 1.5rem);\n    align-self: stretch;\n    margin: 0.75rem;\n    padding: 1rem;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    background: hsla(0, 100%, 100%, 1);\n} .component-library_component-metadata_\\+NMse {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n    gap: 0.2rem 0.5rem;\n    margin: 0.5rem 0;\n    text-align: left;\n    font-size: 12px;\n    line-height: 16px;\n} .component-library_component-metadata_\\+NMse dt,\n.component-library_component-metadata_\\+NMse dd { min-width: 0; overflow-wrap: anywhere; } .component-library_component-metadata_\\+NMse dt {\n    font-weight: bold;\n} .component-library_component-metadata_\\+NMse dd {\n    margin: 0;\n} .component-library_settings_pJYzR {\n} .component-library_settings-button_aEH1E {\n} .component-library_settings-panel_C\\+4FA {\n    position: absolute;\n    z-index: 2;\n    top: calc(100% + 0.5rem);\n    width: 24rem;\n    max-width: calc(100vw - 2rem);\n    max-height: calc(100vh - 10rem);\n    overflow-y: auto;\n    padding: 1rem;\n    border: 1px solid rgba(0, 0, 0, 0.2);\n    border-radius: 0.5rem;\n    color: #333;\n    background: #fff;\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.25);\n    font-size: 0.875rem;\n    font-weight: normal;\n} .component-library_settings-title_ripMJ {\n    margin: 0 0 0.75rem;\n    font-size: 1rem;\n} .component-library_update-actions_eEsKG {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n} .component-library_update-output_erbQi {\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/component-library/component-library.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,sBAAsB;IACtB,4BAA4B;IAC5B,mBAAmB;IACnB,eAAe;IACf,aAAa;IACb,uCAAuC;IACvC,qBAAqB;IACrB,kCAAqB;AACzB,EAEA;IACI,aAAa;IACb,oDAAoD;IACpD,kBAAkB;IAClB,gBAAgB;IAChB,gBAAgB;IAChB,eAAe;IACf,iBAAiB;AACrB,EAEA;kDACyB,YAAY,EAAE,uBAAuB,EAAE,EAEhE;IACI,iBAAiB;AACrB,EAEA;IACI,SAAS;AACb,EAEA;AAEA,EAEA;AAEA,EAEA;IAEI,kBAAkB;IAClB,UAAU;IACV,wBAAwB;IACxB,YAAY;IACZ,6BAA6B;IAC7B,+BAA+B;IAC/B,gBAAgB;IAChB,aAAa;IACb,oCAAoC;IACpC,qBAAqB;IACrB,WAAW;IACX,gBAAgB;IAChB,8CAA8C;IAC9C,mBAAmB;IACnB,mBAAmB;AACvB,EAEA;IACI,mBAAmB;IACnB,eAAe;AACnB,EAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;AACf,EAEA;AAEA","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.component-section {\n    box-sizing: border-box;\n    flex: 1 1 calc(50% - 1.5rem);\n    align-self: stretch;\n    margin: 0.75rem;\n    padding: 1rem;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 0.5rem;\n    background: $ui-white;\n}\n\n.component-metadata {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n    gap: 0.2rem 0.5rem;\n    margin: 0.5rem 0;\n    text-align: left;\n    font-size: 12px;\n    line-height: 16px;\n}\n\n.component-metadata dt,\n.component-metadata dd { min-width: 0; overflow-wrap: anywhere; }\n\n.component-metadata dt {\n    font-weight: bold;\n}\n\n.component-metadata dd {\n    margin: 0;\n}\n\n.settings {\n    composes: settings from \"../library/library-settings.css\";\n}\n\n.settings-button {\n    composes: settings-button from \"../library/library-settings.css\";\n}\n\n.settings-panel {\n    composes: settings-panel from \"../library/library-settings.css\";\n    position: absolute;\n    z-index: 2;\n    top: calc(100% + 0.5rem);\n    width: 24rem;\n    max-width: calc(100vw - 2rem);\n    max-height: calc(100vh - 10rem);\n    overflow-y: auto;\n    padding: 1rem;\n    border: 1px solid rgba(0, 0, 0, 0.2);\n    border-radius: 0.5rem;\n    color: #333;\n    background: #fff;\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.25);\n    font-size: 0.875rem;\n    font-weight: normal;\n}\n\n.settings-title {\n    margin: 0 0 0.75rem;\n    font-size: 1rem;\n}\n\n.update-actions {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n}\n\n.update-output {\n    composes: update-output from \"../library/library-settings.css\";\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"component-section": "component-library_component-section_9xU81",
	"componentSection": "component-library_component-section_9xU81",
	"component-metadata": "component-library_component-metadata_+NMse",
	"componentMetadata": "component-library_component-metadata_+NMse",
	"settings": "component-library_settings_pJYzR " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["settings"] + "",
	"settings-button": "component-library_settings-button_aEH1E " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["settings-button"] + "",
	"settingsButton": "component-library_settings-button_aEH1E " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["settings-button"] + "",
	"settings-panel": "component-library_settings-panel_C+4FA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["settings-panel"] + "",
	"settingsPanel": "component-library_settings-panel_C+4FA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["settings-panel"] + "",
	"settings-title": "component-library_settings-title_ripMJ",
	"settingsTitle": "component-library_settings-title_ripMJ",
	"update-actions": "component-library_update-actions_eEsKG",
	"updateActions": "component-library_update-actions_eEsKG",
	"update-output": "component-library_update-output_erbQi " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["update-output"] + "",
	"updateOutput": "component-library_update-output_erbQi " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["update-output"] + ""
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css":
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css ***!
  \**********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .library-item_library-item_ZWtjO {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    flex-basis: 160px;\n    position: relative;\n    height: 160px;\n    max-width: 160px;\n    margin: 0.5rem;\n    padding: 1rem 1rem 0 1rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: hsla(225, 15%, 40%, 1);\n    background: white;\n    border-width: 2px;\n    border-style: solid;\n    border-color: hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    text-align: center;\n    cursor: pointer;\n} .library-item_library-item_ZWtjO:hover {\n    border-width: 2px;\n    border-color: #003366;\n} @media (hover: hover) {\n    .library-item_library-item_ZWtjO:hover:not(.library-item_disabled_0zaue) {\n        background-color: #CCCC66;\n    }\n} .library-item_hidden_iq4Cl {\n    display: none;\n} .library-item_disabled_0zaue {\n    opacity: .5;\n    cursor: auto;\n} .library-item_disabled_0zaue:hover {\n    border-color: hsla(0, 0%, 0%, 0.15);\n} .library-item_library-item-image-container-wrapper_OalOy {\n    height: 100px;\n    width: 100%;\n    position: relative;\n} .library-item_library-item-image-container_fpl0l {\n    position: absolute;\n    height: 100px;\n    width: 100%;\n} .library-item_library-item-inset-image-container_UOrAk {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-top: -2.5rem;\n    align-self: flex-start;\n    background-color: hsla(163, 85%, 40%, 1);\n    width: 3.5rem;\n    height: 3.5rem;\n    border-radius: 0.5rem;\n    border: 0.25rem solid hsla(0, 100%, 100%, 1);\n} [dir=\"ltr\"] .library-item_library-item-inset-image-container_UOrAk {\n    margin-left: 1rem;\n} [dir=\"rtl\"] .library-item_library-item-inset-image-container_UOrAk {\n    margin-right: 1rem;\n} .library-item_library-item-image_tIZIX {\n    max-width: 100%;\n    max-height: 100%;\n} .library-item_library-item-inset-image_w31jP {\n    width: 2.5rem;\n} .library-item_library-item-name_vl1hx {\n    width: 80%;\n    margin: 0.25rem 0;\n    text-align: center;\n\n    /*\n        For truncating overflowing text gracefully\n        Min-width is for a bug: https://css-tricks.com/flexbox-truncated-text\n    */\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n} .library-item_featured-item_fGM2V {\n    align-self: stretch;\n    flex-basis: 300px;\n    max-width: 300px;\n    height: auto;\n    overflow: hidden;\n    padding: 0;\n} .library-item_featured-image-container_fats8 {\n    position: relative;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-item_fGM2V {\n    box-sizing: border-box;\n    width: 100%;\n    min-width: 0;\n    max-width: none;\n    margin: 0;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-text_w6k94 {\n    box-sizing: border-box;\n    width: auto;\n    min-width: 0;\n    align-self: stretch;\n    overflow-wrap: anywhere;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_library-item-name_vl1hx {\n    display: inline-block;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n    max-width: 100%;\n    white-space: normal;\n    overflow: visible;\n    overflow-wrap: anywhere;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-text_w6k94 > br {\n    display: none;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-image-container_fats8 {\n    width: 100%;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-image_y-Akr {\n    display: block;\n    height: auto;\n    max-height: 11rem;\n    object-fit: contain;\n    object-position: center top;\n} [data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"faceSensing\"] .library-item_featured-image_y-Akr {\n    aspect-ratio: 600 / 372;\n    background-color: #003366;\n    object-position: center;\n} [data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"sarduBlockCaesar\"] .library-item_featured-image_y-Akr {\n    background-color: #0b2444;\n} .library-item_featured-image_y-Akr {\n    width: 100%;\n} .library-item_hardware-featured-image_dBQDg {\n    box-sizing: border-box;\n    width: 220px;\n    height: 140px;\n    object-fit: contain;\n} .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    box-sizing: border-box;\n    flex: 0 0 304px;\n    width: 304px;\n    max-width: 304px;\n    min-height: 0;\n    height: auto;\n    padding: 0;\n    overflow: hidden;\n} .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container-wrapper_OalOy,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container_fpl0l {\n    box-sizing: border-box;\n    flex: 0 0 210px;\n    height: 210px;\n    min-height: 210px;\n    width: 300px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n} .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container-wrapper_OalOy { margin-top: 12px; } .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container_fpl0l > img {\n    width: 220px;\n    height: 140px;\n    max-width: 220px;\n    max-height: 140px;\n    object-fit: contain;\n    flex: none;\n} :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    width: var(--catalog-card-width);\n    max-width: var(--catalog-card-width);\n    flex-basis: var(--catalog-card-width);\n} :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"boardLibrary\"]) .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    max-width: 100%;\n} :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    flex-basis: auto;\n    align-items: flex-start;\n} [data-sardu-block-library=\"componentLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    --catalog-image-frame-height: 8.75rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n} :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 { margin-top: 0; } :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n[data-sardu-block-library=\"robotLibrary\"]\n.library-item_hardware-card_Srj3E:not([data-extension-id=\"boost\"], [data-extension-id=\"ev3\"], [data-extension-id=\"wedo2\"])\n.library-item_featured-image-container_fats8 { margin-top: 0.335rem; } :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n    display: block;\n    width: 100%;\n    height: auto;\n    max-width: 100%;\n    margin-inline: auto;\n    object-position: center top;\n} [data-sardu-block-library=\"componentLibrary\"] .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg { max-height: 8.75rem; } :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg { max-height: 11rem; } [data-sardu-block-library=\"boardLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    width: min(100%, 18.75rem);\n    --catalog-image-frame-height: 13.125rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n    margin-inline: auto;\n} [data-sardu-block-library=\"boardLibrary\"] .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n    width: 100%;\n    height: 8.75rem;\n    max-width: 13.75rem;\n    max-height: 8.75rem;\n    object-position: center;\n} @supports (object-view-box: inset(0)) {\n    :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"componentLibrary\"])\n    .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n        object-view-box: var(--sardu-block-thumbnail-crop, none);\n        aspect-ratio: var(--sardu-block-thumbnail-ratio, auto);\n    }\n} .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 {\n    box-sizing: border-box;\n    width: 100%;\n    min-height: 0;\n    flex: 0 0 auto;\n    overflow: visible;\n    font-size: 14px;\n    line-height: 20px;\n    overflow-wrap: anywhere;\n} .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 > br { display: none; } .library-item_hardware-card_Srj3E .library-item_library-item-name_vl1hx {\n    color: #003366;\n    display: block;\n    width: 100%;\n    white-space: normal;\n    overflow-wrap: anywhere;\n    font-size: 14px;\n    line-height: 20px;\n} .library-item_hardware-card_Srj3E .library-item_featured-description_8IPAP { font-size: 13px; line-height: 18px; } @supports (grid-template-rows: subgrid) {\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 3;\n        max-width: 100%;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n        align-items: center;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 2;\n    }\n} .library-item_hardware-card_Srj3E .library-item_featured-extension-metadata_Lz7ET {\n    box-sizing: border-box;\n    flex: 0 0 auto;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 6px;\n    font-size: 12px;\n    line-height: 16px;\n} .library-item_hardware-card_Srj3E .library-item_featured-extension-requirement_2i8ay:empty,\n.library-item_hardware-card_Srj3E .library-item_featured-extension-collaboration_m0bjq:empty { display: none; } .library-item_hardware-card_Srj3E .library-item_featured-extension-requirement_2i8ay > div > div:first-child,\n.library-item_hardware-card_Srj3E .library-item_featured-extension-collaboration_m0bjq > div > div:first-child { white-space: nowrap; } .library-item_featured-text_w6k94 {\n    font-weight: bold;\n    padding: 10px;\n    /* height: 140px; */\n    width: 300px;\n} [dir=\"ltr\"] .library-item_featured-extension-text_8ZWmf {\n    text-align: left;\n    padding-left: 1.25rem;\n} [dir=\"rtl\"] .library-item_featured-extension-text_8ZWmf {\n    text-align: right;\n    padding-right: 1.25rem;\n} .library-item_featured-description_8IPAP {\n    display: block;\n    font-weight: normal;\n    line-height: 1.375rem;\n    padding-top: .3125rem;\n    padding-bottom: .25rem;\n} .library-item_featured-extension-metadata_Lz7ET {\n    width: 100%;\n    padding: 0 1.25rem 1rem 1.25rem;\n    display: flex;\n    flex-direction: row;\n    align-items: flex-start;\n    font-size: 12px;\n    color: hsla(225, 15%, 40%, 1);\n    opacity: 0.75;\n} [dir=\"ltr\"] .library-item_featured-extension-metadata_Lz7ET {\n    text-align: left;\n} [dir=\"rtl\"] .library-item_featured-extension-metadata_Lz7ET {\n    text-align: right;\n} .library-item_featured-extension-requirement_2i8ay {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n} .library-item_featured-extension-collaboration_m0bjq {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n} .library-item_featured-extension-metadata-detail_U-OT3 {\n    height: 100%;\n    padding-top: 0.4rem;\n    font-weight: bold;\n} .library-item_featured-extension-metadata-detail_U-OT3 img{\n    margin-right: 0.25rem;\n} .library-item_coming-soon-text_NzbhQ {\n    position: absolute;\n    background-color: #CCCC66;\n    border-radius: 1rem;\n    box-shadow: 0 0 .5rem hsla(0, 0%, 0%, .25);\n    padding: .5rem 1rem;\n    font-size: .875rem;\n    font-weight: bold;\n    color: #003366;\n} [dir=\"ltr\"] .library-item_coming-soon-text_NzbhQ {\n    transform: translate(calc(2 * 0.5rem), calc(2 * 0.5rem));\n} [dir=\"rtl\"] .library-item_coming-soon-text_NzbhQ {\n    transform: translate(calc(-2 * 0.5rem), calc(2 * 0.5rem));\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/library-item/library-item.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,2BAA2B;IAC3B,iBAAiB;IACjB,kBAAkB;IAClB,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,yBAAyB;IACzB,uFAAuF;IACvF,6BAAoB;IACpB,iBAAiB;IACjB,iBAAiB;IACjB,mBAAmB;IACnB,mCAAmC;IACnC,qBAAqB;IACrB,kBAAkB;IAClB,eAAe;AACnB,EAEA;IACI,iBAAiB;IACjB,qBAA8B;AAClC,EAEA;IACI;QACI,yBAAkC;IACtC;AACJ,EAEA;IACI,aAAa;AACjB,EAEA;IACI,WAAW;IACX,YAAY;AAChB,EAEA;IACI,mCAAmC;AACvC,EAEA;IACI,aAAa;IACb,WAAW;IACX,kBAAkB;AACtB,EAEA;IACI,kBAAkB;IAClB,aAAa;IACb,WAAW;AACf,EAEA;IACI,kBAAkB;IAClB,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;IACnB,sBAAsB;IACtB,wCAA8B;IAC9B,aAAa;IACb,cAAc;IACd,qBAAqB;IACrB,4CAA+B;AACnC,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,UAAU;IACV,iBAAiB;IACjB,kBAAkB;;IAElB;;;KAGC;IACD,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB,EAEA;IACI,mBAAmB;IACnB,iBAAiB;IACjB,gBAAgB;IAChB,YAAY;IACZ,gBAAgB;IAChB,UAAU;AACd,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,YAAY;IACZ,eAAe;IACf,SAAS;AACb,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,YAAY;IACZ,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,qBAAqB;IACrB,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,eAAe;IACf,mBAAmB;IACnB,iBAAiB;IACjB,uBAAuB;AAC3B,EAEA;IACI,aAAa;AACjB,EAEA;IACI,WAAW;AACf,EAEA;IACI,cAAc;IACd,YAAY;IACZ,iBAAiB;IACjB,mBAAmB;IACnB,2BAA2B;AAC/B,EAEA;IACI,uBAAuB;IACvB,yBAAgC;IAChC,uBAAuB;AAC3B,EAEA;IACI,yBAAyB;AAC7B,EAEA;IACI,WAAW;AACf,EAEA;IACI,sBAAsB;IACtB,YAAY;IACZ,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,sBAAsB;IACtB,eAAe;IACf,YAAY;IACZ,gBAAgB;IAChB,aAAa;IACb,YAAY;IACZ,UAAU;IACV,gBAAgB;AACpB,EACA;;;IAGI,sBAAsB;IACtB,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,YAAY;IACZ,aAAa;IACb,mBAAmB;IACnB,uBAAuB;AAC3B,EACA;6FACuD,gBAAgB,EAAE,EACzE;;IAEI,YAAY;IACZ,aAAa;IACb,gBAAgB;IAChB,iBAAiB;IACjB,mBAAmB;IACnB,UAAU;AACd,EAEA;;;IAGI,gCAAgC;IAChC,oCAAoC;IACpC,qCAAqC;AACzC,EAEA;IACI,eAAe;AACnB,EAEA;;;IAGI,WAAW;IACX,YAAY;IACZ,aAAa;IACb,gBAAgB;IAChB,uBAAuB;AAC3B,EAEA;IACI,qCAAqC;IACrC,yCAAyC;IACzC,2CAA2C;IAC3C,mBAAmB;AACvB,EACA;;iFAE2C,aAAa,EAAE,EAE1D;;;;+CAI4B,oBAAoB,EAAE,EAElD;;;IAGI,cAAc;IACd,WAAW;IACX,YAAY;IACZ,eAAe;IACf,mBAAmB;IACnB,2BAA2B;AAC/B,EAEA,8HAAwF,mBAAmB,EAAE,EAC7G;;gFAE0C,iBAAiB,EAAE,EAE7D;IACI,0BAA0B;IAC1B,uCAAuC;IACvC,yCAAyC;IACzC,2CAA2C;IAC3C,mBAAmB;IACnB,mBAAmB;AACvB,EAEA;IACI,WAAW;IACX,eAAe;IACf,mBAAmB;IACnB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI;;QAEI,wDAAwD;QACxD,sDAAsD;IAC1D;AACJ,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,aAAa;IACb,cAAc;IACd,iBAAiB;IACjB,eAAe;IACf,iBAAiB;IACjB,uBAAuB;AAC3B,EACA,2EAAqC,aAAa,EAAE,EACpD;IACI,cAAqB;IACrB,cAAc;IACd,WAAW;IACX,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,iBAAiB;AACrB,EACA,6EAAuC,eAAe,EAAE,iBAAiB,EAAE,EAE3E;IACI;QACI,aAAa;QACb,2BAA2B;QAC3B,gBAAgB;QAChB,eAAe;IACnB;;IAEA;QACI,mBAAmB;IACvB;;IAEA;QACI,aAAa;QACb,2BAA2B;QAC3B,gBAAgB;IACpB;AACJ,EACA;IACI,sBAAsB;IACtB,cAAc;IACd,aAAa;IACb,qCAAqC;IACrC,QAAQ;IACR,eAAe;IACf,iBAAiB;AACrB,EACA;+FACyD,aAAa,EAAE,EACxE;iHAC2E,mBAAmB,EAAE,EAEhG;IACI,iBAAiB;IACjB,aAAa;IACb,mBAAmB;IACnB,YAAY;AAChB,EAEA;IACI,gBAAgB;IAChB,qBAAqB;AACzB,EAEA;IACI,iBAAiB;IACjB,sBAAsB;AAC1B,EAEA;IACI,cAAc;IACd,mBAAmB;IACnB,qBAAqB;IACrB,qBAAqB;IACrB,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,+BAA+B;IAC/B,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,6BAAoB;IACpB,aAAa;AACjB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,YAAY;IACZ,mBAAmB;IACnB,iBAAiB;AACrB,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI,kBAAkB;IAClB,yBAAkC;IAClC,mBAAmB;IACnB,0CAA0C;IAC1C,mBAAmB;IACnB,kBAAkB;IAClB,iBAAiB;IACjB,cAAqB;AACzB,EAEA;IACI,wDAAwD;AAC5D,EAEA;IACI,yDAAyD;AAC7D","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.library-item {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    flex-basis: 160px;\n    position: relative;\n    height: 160px;\n    max-width: 160px;\n    margin: $space;\n    padding: 1rem 1rem 0 1rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: $text-primary;\n    background: white;\n    border-width: 2px;\n    border-style: solid;\n    border-color: $ui-black-transparent;\n    border-radius: $space;\n    text-align: center;\n    cursor: pointer;\n}\n\n.library-item:hover {\n    border-width: 2px;\n    border-color: $looks-secondary;\n}\n\n@media (hover: hover) {\n    .library-item:hover:not(.disabled) {\n        background-color: $sardu-secondary;\n    }\n}\n\n.hidden {\n    display: none;\n}\n\n.disabled {\n    opacity: .5;\n    cursor: auto;\n}\n\n.disabled:hover {\n    border-color: $ui-black-transparent;\n}\n\n.library-item-image-container-wrapper {\n    height: 100px;\n    width: 100%;\n    position: relative;\n}\n\n.library-item-image-container {\n    position: absolute;\n    height: 100px;\n    width: 100%;\n}\n\n.library-item-inset-image-container {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-top: -2.5rem;\n    align-self: flex-start;\n    background-color: $pen-primary;\n    width: 3.5rem;\n    height: 3.5rem;\n    border-radius: 0.5rem;\n    border: 0.25rem solid $ui-white;\n}\n\n[dir=\"ltr\"] .library-item-inset-image-container {\n    margin-left: 1rem;\n}\n\n[dir=\"rtl\"] .library-item-inset-image-container {\n    margin-right: 1rem;\n}\n\n.library-item-image {\n    max-width: 100%;\n    max-height: 100%;\n}\n\n.library-item-inset-image {\n    width: 2.5rem;\n}\n\n.library-item-name {\n    width: 80%;\n    margin: 0.25rem 0;\n    text-align: center;\n\n    /*\n        For truncating overflowing text gracefully\n        Min-width is for a bug: https://css-tricks.com/flexbox-truncated-text\n    */\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n}\n\n.featured-item {\n    align-self: stretch;\n    flex-basis: 300px;\n    max-width: 300px;\n    height: auto;\n    overflow: hidden;\n    padding: 0;\n}\n\n.featured-image-container {\n    position: relative;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-item {\n    box-sizing: border-box;\n    width: 100%;\n    min-width: 0;\n    max-width: none;\n    margin: 0;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-text {\n    box-sizing: border-box;\n    width: auto;\n    min-width: 0;\n    align-self: stretch;\n    overflow-wrap: anywhere;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .library-item-name {\n    display: inline-block;\n    width: max-content;\n    max-width: 100%;\n    white-space: normal;\n    overflow: visible;\n    overflow-wrap: anywhere;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-text > br {\n    display: none;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-image-container {\n    width: 100%;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-image {\n    display: block;\n    height: auto;\n    max-height: 11rem;\n    object-fit: contain;\n    object-position: center top;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"faceSensing\"] .featured-image {\n    aspect-ratio: 600 / 372;\n    background-color: $sardu-primary;\n    object-position: center;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"sarduBlockCaesar\"] .featured-image {\n    background-color: #0b2444;\n}\n\n.featured-image {\n    width: 100%;\n}\n\n.hardware-featured-image {\n    box-sizing: border-box;\n    width: 220px;\n    height: 140px;\n    object-fit: contain;\n}\n\n.library-item.hardware-card {\n    box-sizing: border-box;\n    flex: 0 0 304px;\n    width: 304px;\n    max-width: 304px;\n    min-height: 0;\n    height: auto;\n    padding: 0;\n    overflow: hidden;\n}\n.hardware-card .featured-image-container,\n.hardware-card .library-item-image-container-wrapper,\n.hardware-card .library-item-image-container {\n    box-sizing: border-box;\n    flex: 0 0 210px;\n    height: 210px;\n    min-height: 210px;\n    width: 300px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n.hardware-card .featured-image-container,\n.hardware-card .library-item-image-container-wrapper { margin-top: 12px; }\n.hardware-card .hardware-featured-image,\n.hardware-card .library-item-image-container > img {\n    width: 220px;\n    height: 140px;\n    max-width: 220px;\n    max-height: 140px;\n    object-fit: contain;\n    flex: none;\n}\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item.hardware-card {\n    width: var(--catalog-card-width);\n    max-width: var(--catalog-card-width);\n    flex-basis: var(--catalog-card-width);\n}\n\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"boardLibrary\"]) .library-item.hardware-card {\n    max-width: 100%;\n}\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .featured-image-container {\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    flex-basis: auto;\n    align-items: flex-start;\n}\n\n[data-sardu-block-library=\"componentLibrary\"] .hardware-card .featured-image-container {\n    --catalog-image-frame-height: 8.75rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n}\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .featured-image-container { margin-top: 0; }\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"])\n.hardware-card .featured-image-container,\n[data-sardu-block-library=\"robotLibrary\"]\n.hardware-card:not([data-extension-id=\"boost\"], [data-extension-id=\"ev3\"], [data-extension-id=\"wedo2\"])\n.featured-image-container { margin-top: 0.335rem; }\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .hardware-featured-image {\n    display: block;\n    width: 100%;\n    height: auto;\n    max-width: 100%;\n    margin-inline: auto;\n    object-position: center top;\n}\n\n[data-sardu-block-library=\"componentLibrary\"] .hardware-card .hardware-featured-image { max-height: 8.75rem; }\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .hardware-featured-image { max-height: 11rem; }\n\n[data-sardu-block-library=\"boardLibrary\"] .hardware-card .featured-image-container {\n    width: min(100%, 18.75rem);\n    --catalog-image-frame-height: 13.125rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n    margin-inline: auto;\n}\n\n[data-sardu-block-library=\"boardLibrary\"] .hardware-card .hardware-featured-image {\n    width: 100%;\n    height: 8.75rem;\n    max-width: 13.75rem;\n    max-height: 8.75rem;\n    object-position: center;\n}\n\n@supports (object-view-box: inset(0)) {\n    :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"componentLibrary\"])\n    .hardware-card .hardware-featured-image {\n        object-view-box: var(--sardu-block-thumbnail-crop, none);\n        aspect-ratio: var(--sardu-block-thumbnail-ratio, auto);\n    }\n}\n\n.hardware-card .featured-text {\n    box-sizing: border-box;\n    width: 100%;\n    min-height: 0;\n    flex: 0 0 auto;\n    overflow: visible;\n    font-size: 14px;\n    line-height: 20px;\n    overflow-wrap: anywhere;\n}\n.hardware-card .featured-text > br { display: none; }\n.hardware-card .library-item-name {\n    color: $sardu-primary;\n    display: block;\n    width: 100%;\n    white-space: normal;\n    overflow-wrap: anywhere;\n    font-size: 14px;\n    line-height: 20px;\n}\n.hardware-card .featured-description { font-size: 13px; line-height: 18px; }\n\n@supports (grid-template-rows: subgrid) {\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item.hardware-card {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 3;\n        max-width: 100%;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .hardware-card .featured-image-container {\n        align-items: center;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .hardware-card .featured-text {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 2;\n    }\n}\n.hardware-card .featured-extension-metadata {\n    box-sizing: border-box;\n    flex: 0 0 auto;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 6px;\n    font-size: 12px;\n    line-height: 16px;\n}\n.hardware-card .featured-extension-requirement:empty,\n.hardware-card .featured-extension-collaboration:empty { display: none; }\n.hardware-card .featured-extension-requirement > div > div:first-child,\n.hardware-card .featured-extension-collaboration > div > div:first-child { white-space: nowrap; }\n\n.featured-text {\n    font-weight: bold;\n    padding: 10px;\n    /* height: 140px; */\n    width: 300px;\n}\n\n[dir=\"ltr\"] .featured-extension-text {\n    text-align: left;\n    padding-left: 1.25rem;\n}\n\n[dir=\"rtl\"] .featured-extension-text {\n    text-align: right;\n    padding-right: 1.25rem;\n}\n\n.featured-description {\n    display: block;\n    font-weight: normal;\n    line-height: 1.375rem;\n    padding-top: .3125rem;\n    padding-bottom: .25rem;\n}\n\n.featured-extension-metadata {\n    width: 100%;\n    padding: 0 1.25rem 1rem 1.25rem;\n    display: flex;\n    flex-direction: row;\n    align-items: flex-start;\n    font-size: 12px;\n    color: $text-primary;\n    opacity: 0.75;\n}\n\n[dir=\"ltr\"] .featured-extension-metadata {\n    text-align: left;\n}\n\n[dir=\"rtl\"] .featured-extension-metadata {\n    text-align: right;\n}\n\n.featured-extension-requirement {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n}\n\n.featured-extension-collaboration {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n}\n\n.featured-extension-metadata-detail {\n    height: 100%;\n    padding-top: 0.4rem;\n    font-weight: bold;\n}\n\n.featured-extension-metadata-detail img{\n    margin-right: 0.25rem;\n}\n\n.coming-soon-text {\n    position: absolute;\n    background-color: $sardu-secondary;\n    border-radius: 1rem;\n    box-shadow: 0 0 .5rem hsla(0, 0%, 0%, .25);\n    padding: .5rem 1rem;\n    font-size: .875rem;\n    font-weight: bold;\n    color: $sardu-primary;\n}\n\n[dir=\"ltr\"] .coming-soon-text {\n    transform: translate(calc(2 * $space), calc(2 * $space));\n}\n\n[dir=\"rtl\"] .coming-soon-text {\n    transform: translate(calc(-2 * $space), calc(2 * $space));\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"library-item": "library-item_library-item_ZWtjO",
	"libraryItem": "library-item_library-item_ZWtjO",
	"disabled": "library-item_disabled_0zaue",
	"hidden": "library-item_hidden_iq4Cl",
	"library-item-image-container-wrapper": "library-item_library-item-image-container-wrapper_OalOy",
	"libraryItemImageContainerWrapper": "library-item_library-item-image-container-wrapper_OalOy",
	"library-item-image-container": "library-item_library-item-image-container_fpl0l",
	"libraryItemImageContainer": "library-item_library-item-image-container_fpl0l",
	"library-item-inset-image-container": "library-item_library-item-inset-image-container_UOrAk",
	"libraryItemInsetImageContainer": "library-item_library-item-inset-image-container_UOrAk",
	"library-item-image": "library-item_library-item-image_tIZIX",
	"libraryItemImage": "library-item_library-item-image_tIZIX",
	"library-item-inset-image": "library-item_library-item-inset-image_w31jP",
	"libraryItemInsetImage": "library-item_library-item-inset-image_w31jP",
	"library-item-name": "library-item_library-item-name_vl1hx",
	"libraryItemName": "library-item_library-item-name_vl1hx",
	"featured-item": "library-item_featured-item_fGM2V",
	"featuredItem": "library-item_featured-item_fGM2V",
	"featured-image-container": "library-item_featured-image-container_fats8",
	"featuredImageContainer": "library-item_featured-image-container_fats8",
	"featured-text": "library-item_featured-text_w6k94",
	"featuredText": "library-item_featured-text_w6k94",
	"featured-image": "library-item_featured-image_y-Akr",
	"featuredImage": "library-item_featured-image_y-Akr",
	"hardware-featured-image": "library-item_hardware-featured-image_dBQDg",
	"hardwareFeaturedImage": "library-item_hardware-featured-image_dBQDg",
	"hardware-card": "library-item_hardware-card_Srj3E",
	"hardwareCard": "library-item_hardware-card_Srj3E",
	"featured-description": "library-item_featured-description_8IPAP",
	"featuredDescription": "library-item_featured-description_8IPAP",
	"featured-extension-metadata": "library-item_featured-extension-metadata_Lz7ET",
	"featuredExtensionMetadata": "library-item_featured-extension-metadata_Lz7ET",
	"featured-extension-requirement": "library-item_featured-extension-requirement_2i8ay",
	"featuredExtensionRequirement": "library-item_featured-extension-requirement_2i8ay",
	"featured-extension-collaboration": "library-item_featured-extension-collaboration_m0bjq",
	"featuredExtensionCollaboration": "library-item_featured-extension-collaboration_m0bjq",
	"featured-extension-text": "library-item_featured-extension-text_8ZWmf",
	"featuredExtensionText": "library-item_featured-extension-text_8ZWmf",
	"featured-extension-metadata-detail": "library-item_featured-extension-metadata-detail_U-OT3",
	"featuredExtensionMetadataDetail": "library-item_featured-extension-metadata-detail_U-OT3",
	"coming-soon-text": "library-item_coming-soon-text_NzbhQ",
	"comingSoonText": "library-item_coming-soon-text_NzbhQ"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css":
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css ***!
  \********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .play-button_play-button_\\+\\+Odj {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n    overflow: hidden;  /* Mask the icon animation */\n    width: 2.5rem;\n    height: 2.5rem;\n    background-color: hsla(300, 53%, 60%, 1);\n    color: hsla(0, 100%, 100%, 1);\n    border-radius: 50%;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    cursor: pointer;\n    transition: all 0.15s ease-out;\n} .play-button_play-button_\\+\\+Odj {\n    position: absolute;\n    top: .5rem;\n    z-index: auto;\n} .play-button_play-button_\\+\\+Odj:focus {\n    outline: none;\n} .play-button_play-icon_Q3cJz {\n  width: 50%;\n} [dir=\"ltr\"] .play-button_play-button_\\+\\+Odj {\n    right: .5rem;\n} [dir=\"rtl\"] .play-button_play-button_\\+\\+Odj {\n    left: .5rem;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/play-button/play-button.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,ECjB/C;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;;IAEvB,gBAAgB,GAAG,4BAA4B;IAC/C,aAAa;IACb,cAAc;IACd,wCAAgC;IAChC,6BAAgB;IAChB,kBAAkB;IAClB,uFAAuF;IACvF,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,eAAe;IACf,8BAA8B;AAClC,EAEA;IACI,kBAAkB;IAClB,UAAU;IACV,aAAa;AACjB,EAEA;IACI,aAAa;AACjB,EAEA;EACE,UAAU;AACZ,EAEA;IACI,YAAY;AAChB,EAEA;IACI,WAAW;AACf","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","\n@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.play-button {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n    overflow: hidden;  /* Mask the icon animation */\n    width: 2.5rem;\n    height: 2.5rem;\n    background-color: $sound-primary;\n    color: $ui-white;\n    border-radius: 50%;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    user-select: none;\n    cursor: pointer;\n    transition: all 0.15s ease-out;\n}\n\n.play-button {\n    position: absolute;\n    top: .5rem;\n    z-index: auto;\n}\n\n.play-button:focus {\n    outline: none;\n}\n\n.play-icon {\n  width: 50%;\n}\n\n[dir=\"ltr\"] .play-button {\n    right: .5rem;\n}\n\n[dir=\"rtl\"] .play-button {\n    left: .5rem;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"play-button": "play-button_play-button_++Odj",
	"playButton": "play-button_play-button_++Odj",
	"play-icon": "play-button_play-icon_Q3cJz",
	"playIcon": "play-button_play-icon_Q3cJz"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css":
/*!******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css ***!
  \******************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .tag-button_tag-button_PwnYC {\n    padding: .625rem 1rem;\n    background: #003366;\n    border-radius: 1.375rem;\n    color: hsla(0, 100%, 100%, 1);\n    height: 2.5rem;\n} .tag-button_tag-button-icon_tRWjt {\n    max-width: 1rem;\n    max-height: 1rem;\n} .tag-button_tag-label_mg\\+j8 {\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n} .tag-button_active_seO6K {\n    background: #CCCC66;\n    color: #003366;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/tag-button/tag-button.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,qBAAqB;IACrB,mBAA4B;IAC5B,uBAAuB;IACvB,6BAAgB;IAChB,cAAkC;AACtC,EAEA;IACI,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,mBAA4B;IAC5B,cAAqB;AACzB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.tag-button {\n    padding: .625rem 1rem;\n    background: $looks-secondary;\n    border-radius: 1.375rem;\n    color: $ui-white;\n    height: $library-filter-bar-height;\n}\n\n.tag-button-icon {\n    max-width: 1rem;\n    max-height: 1rem;\n}\n\n.tag-label {\n    user-select: text;\n}\n\n.active {\n    background: $sardu-secondary;\n    color: $sardu-primary;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"tag-button": "tag-button_tag-button_PwnYC",
	"tagButton": "tag-button_tag-button_PwnYC",
	"tag-button-icon": "tag-button_tag-button-icon_tRWjt",
	"tagButtonIcon": "tag-button_tag-button-icon_tRWjt",
	"tag-label": "tag-button_tag-label_mg+j8",
	"tagLabel": "tag-button_tag-label_mg+j8",
	"active": "tag-button_active_seO6K"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/component-library/component-library.css":
/*!****************************************************************!*\
  !*** ./src/components/component-library/component-library.css ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./component-library.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/component-library/component-library.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_component_library_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/library-item/library-item.css":
/*!******************************************************!*\
  !*** ./src/components/library-item/library-item.css ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./library-item.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/play-button/play-button.css":
/*!****************************************************!*\
  !*** ./src/components/play-button/play-button.css ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./play-button.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/tag-button/tag-button.css":
/*!**************************************************!*\
  !*** ./src/components/tag-button/tag-button.css ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./tag-button.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/filter/icon--filter.svg":
/*!************************************************!*\
  !*** ./src/components/filter/icon--filter.svg ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNC41IiBoZWlnaHQ9IjE0LjYiIHZpZXdCb3g9IjAgMCAxNC41IDE0LjYiPgogIDxwYXRoIGZpbGw9IiMwMDMzNjYiIGQ9Ik0xMC40IDkuMmwtLjgtLjEtLjItLjJjLjUtLjUuOC0xIDEtMS42LjItLjYuMy0xLjIuMy0xLjkgMC0xLS4yLTEuOS0uNy0yLjctLjQtLjktMS4xLTEuNS0xLjktMkM3LjMuMiA2LjMgMCA1LjQgMGMtLjkgMC0xLjkuMi0yLjcuNy0uOS41LTEuNSAxLjItMiAyUzAgNC40IDAgNS40cy4yIDEuOS43IDIuOGMuNS44IDEuMiAxLjQgMiAxLjlzMS43LjcgMi43LjdjLjcgMCAxLjMtLjEgMS45LS4zLjYtLjMgMS4xLS42IDEuNi0xbC4yLjN2LjZsNC4xIDQuMiAxLjMtMS4zLTQuMS00LjF6TTguNyA3LjNjLS40LjYtLjggMS4xLTEuNCAxLjQtLjYuMy0xLjIuNS0xLjkuNS0uNiAwLTEuMy0uMi0xLjgtLjUtLjYtLjQtMS4xLS44LTEuNC0xLjQtLjMtLjYtLjUtMS4yLS41LTEuOXMuMi0xLjQuNS0xLjkuOC0xIDEuNC0xLjNjLjUtLjQgMS4xLS41IDEuOC0uNXMxLjMuMSAxLjkuNWMuNi4zIDEgLjggMS40IDEuMy4zLjYuNSAxLjIuNSAxLjlTOSA2LjcgOC43IDcuM3oiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/filter/icon--x.svg":
/*!*******************************************!*\
  !*** ./src/components/filter/icon--x.svg ***!
  \*******************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5IiBoZWlnaHQ9IjgiIHZpZXdCb3g9IjAgMCA5IDgiPgogIDxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRDOTdGRiIgc3Ryb2tlLXdpZHRoPSIyIiBkPSJNMSA3LjMzM0w3LjMzMyAxTTEgMUw3LjMzMyA3LjMzMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/library-item/bluetooth.svg":
/*!***************************************************!*\
  !*** ./src/components/library-item/bluetooth.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL0Nvbm5lY3Rpb24vQmx1ZXRvb3RoPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPHBhdGggZD0iTTEwLjAwNjc5MjksMTIuMTA2NzUwNSBMMTIuMzk1NzM4NywxNC4wMDE2NjA4IEwxMC4wMDY3OTI5LDE1LjkxNzg5NTkgTDEwLjAwNjc5MjksMTIuMTA2NzUwNSBaIE0xMC4wMDY3OTI5LDQuMDg5Mjg0MTMgTDEyLjM4NTQzNDQsNS45OTQ1MjM2MiBMMTAuMDA2NzkyOSw3Ljg3OTEwNDY5IEwxMC4wMDY3OTI5LDQuMDg5Mjg0MTMgWiBNOC44ODQ5NDg5NiwxLjAwNjg0Nzg3IEM4LjM4MzM2MDA4LDEuMDcwMTU1OTMgOC4wMDg0MTQ5MiwxLjQ5OTk4NDM2IDguMDEyNDAzNjksMi4wMDY3ODIwNiBMOC4wMTI0MDM2OSw3Ljk2MjQwNDc3IEw2LjY0MTI2MTEzLDYuODc5NTAzNyBDNi40MzE4NTAyNiw2LjcwNzkwNTUzIDYuMTYxOTQyOTIsNi42MjkyNzAyNSA1Ljg5MzM2NTE4LDYuNjYwOTI0MjggQzUuMzQ1NTcyOTUsNi43MTg1Njc5NCA0Ljk0ODAyNDcsNy4yMTAwMzg0MyA1LjAwNTUyOTU5LDcuNzU5MTUyNTcgQzUuMDM0MTE1ODQsOC4wMzQwNDI4NCA1LjE3NTA1MjY3LDguMjg0OTQyNjkgNS4zOTQ3Njc4OCw4LjQ1MTg3NjA2IEw3LjM0NzYwNzMsOS45OTI5Mjc1OSBMNS4zOTQ3Njc4OCwxMS41NDQzMDgzIEM0Ljk2MTY1MzAzLDExLjg4OTUwMzkgNC44ODk1MjI2MiwxMi41MjEyNTE3IDUuMjMzODg3MTUsMTIuOTU1MDc4NSBDNS41Nzc5MTkyOSwxMy4zODk1NzE4IDYuMjA4MTQ2MjcsMTMuNDYxNTQzIDYuNjQxMjYxMTMsMTMuMTE2NjgwNyBMOC4wMTI0MDM2OSwxMi4wMjM0NTA0IEw4LjAxMjQwMzY5LDE4LjAwMDA2NDcgQzguMDEyNDAzNjksMTguNTUyMTc3NyA4LjQ1ODQ4MjA4LDE4Ljk5OTk5ODkgOS4wMDkyNjU4OSwxOC45OTk5OTg5IEM5LjIzNTk2MTQ2LDE5LjAwMDMzMjEgOS40NTYwMDkwNywxOC45MjMwMjk3IDkuNjMyODQ0OTEsMTguNzgxMDg2MyBMMTQuNjE4ODE3OSwxNC43ODI2ODIzIEMxNS4wNTE5MzI3LDE0LjQ0MTgxODQgMTUuMTI3MDU0NywxMy44MTMwNjk0IDE0Ljc4NzAxMTQsMTMuMzc4OTA5MyBDMTQuNzM3ODE2NCwxMy4zMTYyNjc3IDE0LjY4MTMwODcsMTMuMjU5NjIzNiAxNC42MTg4MTc5LDEzLjIxMDMxIEwxMC41Njc1NDg2LDEwLjAwMzI1NjggTDE0LjYxODgxNzksNi43ODU4NzQ0MSBDMTUuMDQ4OTQxMiw2LjQ0MTM0NTI2IDE1LjExOTA3NzIsNS44MTE5Mjk4NCAxNC43NzUzNzc0LDUuMzgwNzY4NjEgQzE0LjcyOTE3NDEsNS4zMjI3OTE3NSAxNC42NzY2NTUyLDUuMjcwMTQ2MSAxNC42MTg4MTc5LDUuMjIzODMxMjYgTDkuNjMyODQ0OTEsMS4yMjU0MjcyOSBDOS40MjM0MzQwNSwxLjA1NDE2MjMyIDkuMTUzNTI2NzEsMC45NzUxOTM4MzggOC44ODQ5NDg5NiwxLjAwNjg0Nzg3IFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJFeHRlbnNpb25zL0Nvbm5lY3Rpb24vQmx1ZXRvb3RoIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8bWFzayBpZD0ibWFzay0yIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPC9tYXNrPgogICAgICAgIDx1c2UgaWQ9ImJsdWV0b290aCIgZmlsbD0iIzREOTdGRiIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPGcgaWQ9IkNvbG9yLzFfQmx1ZSIgbWFzaz0idXJsKCNtYXNrLTIpIiBmaWxsPSIjNTc1RTc1Ij4KICAgICAgICAgICAgPGcgaWQ9IkNvbG9yL0dyYXkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IkNvbG9yIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiPjwvcmVjdD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/library-item/internet-connection.svg":
/*!*************************************************************!*\
  !*** ./src/components/library-item/internet-connection.svg ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL0Nvbm5lY3Rpb24vV2lmaTwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxwYXRoIGQ9Ik0xNC4yNTg4NzQ5LDkuODIzMjE0MzMgQzE0LjcyOTA5NjQsMTAuMjYyNDIxMiAxNC43NDkxMDU5LDEwLjk4Mzc2MTEgMTQuMzE4OTAzMiwxMS40NTM5ODI2IEMxNC4wOTk4LDExLjY5NDA5NTcgMTMuNzg4NjUzNCwxMS44MjQxNTcgMTMuNDc4NTA3MywxMS44MjQxNTcgQzEzLjE5ODM3NTMsMTEuODI0MTU3IDEyLjkxODI0MzQsMTEuNzE0MTA1MSAxMi42OTgxMzk3LDExLjUxMzAxMDQgQzExLjIyNzQ0NjksMTAuMTQzMzY1MiA4Ljc3NzI5MjYyLDEwLjEyMzM1NTcgNy4yODU1ODk5LDExLjQ1Mzk4MjYgQzYuODA1MzYzNjcsMTEuODc0MTgwNSA2LjA4NTAyNDMzLDExLjgzNDE2MTcgNS42NTQ4MjE2NiwxMS4zNTM5MzU0IEM1LjIzNDYyMzcxLDEwLjg4MzcxMzkgNS4yNzU2NDMwNCwxMC4xNTMzNjk5IDUuNzU0ODY4OCw5LjczMzE3MTkyIEM2LjkxNTQxNTUxLDguNzAyNjg2NDcgOC40MDYxMTc3Nyw4LjEzMjQxNzgyIDkuOTU2ODQ4Myw4LjEzMjQxNzgyIEMxMS41NTc2MDI0LDguMTMyNDE3ODIgMTMuMDg4MzIzNSw4LjczMjcwMDYxIDE0LjI1ODg3NDksOS44MjMyMTQzMyBaIE0xMi4wMzgwMjg3LDE0LjQxNTE3NzYgQzEyLjAzODAyODcsMTUuNDc2Njc3NiAxMS4xNjc2MTg3LDE2LjM0NjA4NzIgMTAuMTA3MTE5MSwxNi4zNDYwODcyIEM5LjAzNjYxNDc5LDE2LjM0NjA4NzIgOC4xNjYyMDQ3NSwxNS40NzY2Nzc2IDguMTY2MjA0NzUsMTQuNDE1MTc3NiBDOC4xNjYyMDQ3NSwxMy4zNDQ2NzMzIDkuMDM2NjE0NzksMTIuNDc1MjYzNyAxMC4xMDcxMTkxLDEyLjQ3NTI2MzcgQzExLjE2NzYxODcsMTIuNDc1MjYzNyAxMi4wMzgwMjg3LDEzLjM0NDY3MzMgMTIuMDM4MDI4NywxNC40MTUxNzc2IFogTTE3LjY1MDA3MjUsNi4xMTE0NjU3NyBDMTguMTAxMjg1LDYuNTUwNjcyNjggMTguMTIxMjk0NSw3LjI3MjAxMjQ5IDE3LjY4MDA4NjYsNy43MzIyMjkzIEMxNy40NTA5Nzg3LDcuOTcyMzQyNDEgMTcuMTQ5ODM2OCw4LjA4MjM5NDI2IDE2Ljg1MDY5NTksOC4wODIzOTQyNiBDMTYuNTU5NTU4OCw4LjA4MjM5NDI2IDE2LjI3MDQyMjUsNy45ODIzNDcxMiAxNi4wNDkzMTg0LDcuNzYxMjQyOTYgQzE0LjQwOTU0NTksNi4xODE0OTg3NyAxMi4yMzg1MjMyLDUuMzAwMDgzNTQgOS45NTc0NDg1OCw1LjMwMDA4MzU0IEM3LjcwNjM4ODEzLDUuMzAwMDgzNTQgNS41NzUzODQyNCw2LjE1MTQ4NDYzIDMuOTM0NjExMjksNy42OTIyMTA0NCBDMy40NzMzOTQwMiw4LjEyMjQxMzExIDIuNzQ0MDUwNDMsOC4xMDI0MDM2OCAyLjMxMjg0NzMsNy42NDIxODY4OCBDMS44NzI2Mzk5Miw3LjE4MTk3MDA4IDEuOTAzNjU0NTMsNi40NTE2MjYwMiAyLjM2Mzg3MTM0LDYuMDEwNDE4MTcgQzQuNDIzODQxNzYsNC4wNzA1MDQzIDcuMTI1MTE0MywzIDkuOTU3NDQ4NTgsMyBDMTIuODM3ODA1NSwzIDE1LjU2OTA5MjIsNC4xMTA1MjMxNSAxNy42NTAwNzI1LDYuMTExNDY1NzcgWiIgaWQ9InBhdGgtMSI+PC9wYXRoPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IkV4dGVuc2lvbnMvQ29ubmVjdGlvbi9XaWZpIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8bWFzayBpZD0ibWFzay0yIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPC9tYXNrPgogICAgICAgIDx1c2UgaWQ9IndpZmkiIGZpbGw9IiM0Qzk3RkYiIHhsaW5rOmhyZWY9IiNwYXRoLTEiPjwvdXNlPgogICAgICAgIDxnIGlkPSJDb2xvci8xX0JsdWUiIG1hc2s9InVybCgjbWFzay0yKSIgZmlsbD0iIzU3NUU3NSI+CiAgICAgICAgICAgIDxnIGlkPSJDb2xvci9HcmF5Ij4KICAgICAgICAgICAgICAgIDxnIGlkPSJDb2xvciI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48L3JlY3Q+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/play-button/icon--play.svg":
/*!***************************************************!*\
  !*** ./src/components/play-button/icon--play.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjQ5cHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iLTUgMCA0OSA0OCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDMuMiAoMzkwNjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPnBsYXk8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTcuMjIxNDY1MSw4LjM0NDk5NDQzIEMxOS43NzY2NDE5LDQuMDg2MzY2NTMgMjMuOTIzNDA1Nyw0LjA5MzAzOTQ2IDI2LjQ3NDU3ODcsOC4zNDQ5OTQ0MyBMNDAuMTUyMDk3NCwzMS4xNDA4NTkgQzQyLjcwNzI3NDEsMzUuMzk5NDg2OSA0MC43NDg5NjcyLDM4Ljg1MTc4NjkgMzUuNzcyNjYzNywzOC44NTE3ODY5IEw3LjkyMzM4MDA2LDM4Ljg1MTc4NjkgQzIuOTQ5NTA4OSwzOC44NTE3ODY5IDAuOTkyNzczNDI5LDM1LjM5MjgxNCAzLjU0Mzk0NjQxLDMxLjE0MDg1OSBMMTcuMjIxNDY1MSw4LjM0NDk5NDQzIFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xNi43JSIgeT0iLTE5LjMlIiB3aWR0aD0iMTMzLjUlIiBoZWlnaHQ9IjEzOC42JSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMi41IiBvcGVyYXRvcj0iZGlsYXRlIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93U3ByZWFkT3V0ZXIxIj48L2ZlTW9ycGhvbG9neT4KICAgICAgICAgICAgPGZlT2Zmc2V0IGR4PSIwIiBkeT0iMCIgaW49InNoYWRvd1NwcmVhZE91dGVyMSIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVPZmZzZXQ+CiAgICAgICAgICAgIDxmZUNvbXBvc2l0ZSBpbj0ic2hhZG93T2Zmc2V0T3V0ZXIxIiBpbjI9IlNvdXJjZUFscGhhIiBvcGVyYXRvcj0ib3V0IiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbXBvc2l0ZT4KICAgICAgICAgICAgPGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAuMjk4MDM5MjE2ICAgMCAwIDAgMCAwLjU5MjE1Njg2MyAgIDAgMCAwIDAgMSAgMCAwIDAgMC4xIDAiIHR5cGU9Im1hdHJpeCIgaW49InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbG9yTWF0cml4PgogICAgICAgIDwvZmlsdGVyPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IkRlc2t0b3AtLS0xMjgweDcyMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTYyMy4wMDAwMDAsIC0zNDcuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSJTdGVwLTMtLS1BbHRlcmluZy1TdWdnZXN0ZWQtVHJpbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDQyLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IlBsYXktLy1SZWNvcmQtLy1TdG9wIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MjMuMDAwMDAwLCAzMDcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPGcgaWQ9InBsYXkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIxLjg0OTEzMSwgMjIuMDAyNjU2KSByb3RhdGUoOTAuMDAwMDAwKSB0cmFuc2xhdGUoLTIxLjg0OTEzMSwgLTIyLjAwMjY1NikgIj4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBmaWxsPSJibGFjayIgZmlsbC1vcGFjaXR5PSIxIiBmaWx0ZXI9InVybCgjZmlsdGVyLTIpIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/play-button/icon--stop.svg":
/*!***************************************************!*\
  !*** ./src/components/play-button/icon--stop.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjUycHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iMCAwIDUyIDUyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+c3RvcC1wbGF5YmFjazwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxyZWN0IGlkPSJwYXRoLTEiIHg9IjAiIHk9IjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSI0NCIgcng9IjQiPjwvcmVjdD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xMy42JSIgeT0iLTEzLjYlIiB3aWR0aD0iMTI3LjMlIiBoZWlnaHQ9IjEyNy4zJSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMiIgb3BlcmF0b3I9ImRpbGF0ZSIgaW49IlNvdXJjZUFscGhhIiByZXN1bHQ9InNoYWRvd1NwcmVhZE91dGVyMSI+PC9mZU1vcnBob2xvZ3k+CiAgICAgICAgICAgIDxmZU9mZnNldCBkeD0iMCIgZHk9IjAiIGluPSJzaGFkb3dTcHJlYWRPdXRlcjEiIHJlc3VsdD0ic2hhZG93T2Zmc2V0T3V0ZXIxIj48L2ZlT2Zmc2V0PgogICAgICAgICAgICA8ZmVDb21wb3NpdGUgaW49InNoYWRvd09mZnNldE91dGVyMSIgaW4yPSJTb3VyY2VBbHBoYSIgb3BlcmF0b3I9Im91dCIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb21wb3NpdGU+CiAgICAgICAgICAgIDxmZUNvbG9yTWF0cml4IHZhbHVlcz0iMCAwIDAgMCAwLjI5ODAzOTIxNiAgIDAgMCAwIDAgMC41OTIxNTY4NjMgICAwIDAgMCAwIDEgIDAgMCAwIDAuMSAwIiB0eXBlPSJtYXRyaXgiIGluPSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICA8L2ZpbHRlcj4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MTkuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC00LS0tUGxheWluZy1UcmltIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUGxheS0vLVJlY29yZC0vLVN0b3AiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYyMy4wMDAwMDAsIDMwNy4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8ZyBpZD0ic3RvcC1wbGF5YmFjayI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMSIgZmlsdGVyPSJ1cmwoI2ZpbHRlci0yKSIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHJlY3Qgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjEiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNDMiIGhlaWdodD0iNDMiIHJ4PSI0Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ })

}]);
//# sourceMappingURL=component-library.52c94c0aebe0eb0cd55a.js.map
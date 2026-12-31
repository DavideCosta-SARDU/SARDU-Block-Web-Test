(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["product-editor"],{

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

/***/ "./src/components/product-editor/product-component-picker.jsx":
/*!********************************************************************!*\
  !*** ./src/components/product-editor/product-component-picker.jsx ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductComponentPicker)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _component_library_component_library_items_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../component-library/component-library-items.jsx */ "./src/components/component-library/component-library-items.jsx");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
/* harmony import */ var _library_library_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../library/library.css */ "./src/components/library/library.css");
/* harmony import */ var _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-tooltips */ "./src/lib/sardu-block-hardware-tooltips.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.










const sections = [{
  id: 'sensors',
  categories: [['climate', ['dht11-dht22']], ['distance', ['hc-sr04', 'vl53l0x']], ['contact', ['touch', 'button']], ['lightSound', ['sound-sensor', 'photoresistor']], ['rfid', ['pn532', 'rc522']], ['multifunction', ['rtc-ds3231', 'mkr-iot-carrier-rev1', 'mkr-iot-carrier-rev2']]]
}, {
  id: 'actuators',
  categories: [['movement', ['servo', 'pca9685']], ['lights', ['led', 'neopixel', 'neopixel-matrix', 'matrix-8x16']], ['displays', ['lcd-i2c', 'oled-ssd1306', 'oled-sh1106', 'tft-gc9a01', 'tft-rb-tft18']], ['sound', ['buzzer', 'active-buzzer', 'speaker']], ['communication', ['bluetooth-serial']]]
}];
function ProductComponentPicker(_ref) {
  let {
    components,
    products = [],
    intl,
    onConfirm,
    onCancel
  } = _ref;
  const [selected, setSelected] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide();
    react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].rebuild();
  }, [query, intl]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const hide = event => {
      if (event.key === 'Escape') react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide();
    };
    window.addEventListener('keydown', hide);
    return () => {
      window.removeEventListener('keydown', hide);
      react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide();
    };
  }, []);
  const text = (id, values) => intl.formatMessage({
    id: "gui.sardu.products.".concat(id)
  }, values);
  const allowed = new Set(components.map(component => component.id));
  const items = _component_library_component_library_items_jsx__WEBPACK_IMPORTED_MODULE_4__.COMPONENT_ITEMS.filter(item => allowed.has(item.componentId)).map(item => _objectSpread(_objectSpread({}, item), {}, {
    name: (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_5__.getComponentName)(item.componentId, item.name, intl)
  }));
  const requests = items.filter(item => {
    var _selected$item$compon;
    return (_selected$item$compon = selected[item.componentId]) === null || _selected$item$compon === void 0 ? void 0 : _selected$item$compon.checked;
  }).map(item => ({
    componentId: item.componentId,
    quantity: Number(selected[item.componentId].quantity)
  }));
  const valid = requests.length > 0 && requests.every(item => Number.isSafeInteger(item.quantity) && item.quantity > 0);
  const change = (id, value) => setSelected(current => _objectSpread(_objectSpread({}, current), {}, {
    [id]: _objectSpread(_objectSpread({
      checked: false,
      quantity: '1'
    }, current[id]), value)
  }));
  const matching = item => [item.name, ...(item.tags || [])].join(' ').toLowerCase().includes(query.trim().toLowerCase());
  const visible = items.filter(matching);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].body, " ").concat(_product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerBody)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    type: "search",
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerSearch,
    title: text('searchComponents'),
    "aria-label": text('searchComponents'),
    placeholder: text('searchComponents'),
    value: query,
    onChange: event => setQuery(event.target.value)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerColumns,
    onScroll: () => react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide()
  }, sections.map(section => {
    const own = visible.filter(item => item.category === section.id);
    if (!own.length) return null;
    const known = new Set(section.categories.flatMap(_ref2 => {
      let [, ids] = _ref2;
      return ids;
    }));
    const categories = [...section.categories, ['otherComponents', own.filter(item => !known.has(item.componentId)).map(item => item.componentId)]];
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
      key: section.id,
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerSection
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, text("picker".concat(section.id))), categories.map(_ref3 => {
      let [category, ids] = _ref3;
      const entries = own.filter(item => ids.includes(item.componentId));
      if (!entries.length) return null;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
        key: category
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h4", null, text("picker".concat(category))), entries.map(item => {
        var _value$quantity;
        const value = selected[item.componentId];
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
          key: item.componentId,
          className: _product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerRow,
          "data-tip": (0,_lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_8__.hardwareLibraryTooltip)(item, intl, products),
          "data-for": "sardu-block-component-picker",
          "aria-describedby": "sardu-block-component-picker",
          onFocus: event => react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].show(event.currentTarget),
          onBlur: () => react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide()
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
          type: "checkbox",
          checked: Boolean(value === null || value === void 0 ? void 0 : value.checked),
          title: text('selectComponent', {
            name: item.name
          }),
          onChange: event => change(item.componentId, {
            checked: event.target.checked
          })
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, item.name)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
          type: "number",
          min: "1",
          step: "1",
          value: (_value$quantity = value === null || value === void 0 ? void 0 : value.quantity) !== null && _value$quantity !== void 0 ? _value$quantity : '1',
          disabled: !(value !== null && value !== void 0 && value.checked),
          title: text('componentQuantity', {
            name: item.name
          }),
          "aria-label": text('componentQuantity', {
            name: item.name
          }),
          onChange: event => change(item.componentId, {
            quantity: event.target.value
          })
        }));
      }));
    }));
  }), !visible.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('noComponents')) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_6__["default"].pickerActions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('cancel'),
    onClick: onCancel
  }, text('cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('addComponents'),
    disabled: !valid,
    onClick: () => {
      if (valid) onConfirm(requests);
    }
  }, text('addComponents'))), /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"], {
    id: "sardu-block-component-picker",
    effect: "solid",
    place: "bottom",
    className: _library_library_css__WEBPACK_IMPORTED_MODULE_7__["default"].hardwareTooltip,
    getContent: value => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, value)
  }), document.body));
}
ProductComponentPicker.propTypes = {
  components: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().array).isRequired,
  products: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().array),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape.isRequired,
  onConfirm: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired
};

/***/ }),

/***/ "./src/components/product-editor/product-editor.jsx":
/*!**********************************************************!*\
  !*** ./src/components/product-editor/product-editor.jsx ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductConfiguration: () => (/* binding */ ProductConfiguration),
/* harmony export */   ProductEditor: () => (/* binding */ ProductEditor),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-products */ "./src/lib/sardu-block-products.js");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
/* harmony import */ var _lib_download_blob__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/download-blob */ "./src/lib/download-blob.js");
/* harmony import */ var _product_group_select_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./product-group-select.jsx */ "./src/components/product-editor/product-group-select.jsx");
/* harmony import */ var _lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/sardu-block-product-groups */ "./src/lib/sardu-block-product-groups.js");
/* harmony import */ var _product_component_picker_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./product-component-picker.jsx */ "./src/components/product-editor/product-component-picker.jsx");
/* harmony import */ var _lib_sardu_block_product_components__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/sardu-block-product-components */ "./src/lib/sardu-block-product-components.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-availability */ "./src/lib/sardu-block-hardware-availability.js");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
















const ProductConfiguration = _ref => {
  let {
    vm,
    intl,
    product,
    onRequestClose
  } = _ref;
  const text = id => intl.formatMessage({
    id: "gui.sardu.products.".concat(id)
  });
  const board = _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.PRODUCT_BOARDS.find(item => item.id === product.boardId);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    id: "sarduBlockProductConfiguration",
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].editor,
    contentLabel: "".concat(text('viewConfiguration'), " \u2014 ").concat(product.name),
    onRequestClose: onRequestClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, text('board')), " ", (board === null || board === void 0 ? void 0 : board.name) || product.boardId), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, text('components')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].components
  }, product.components.map((component, index) => {
    const fields = (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.productConfigurationFields)(vm, product.boardId, component.componentId, product.robotId, product);
    const pins = _objectSpread(_objectSpread({}, Object.fromEntries(fields.filter(field => field.kind === 'pin').map(field => [field.name, field.value]))), component.pins);
    const componentName = (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentName)(component.componentId, component.componentId, intl);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].component,
      key: index
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, component.name || "".concat(componentName, " ").concat(index + 1)), Object.entries(pins).map(_ref2 => {
      let [name, value] = _ref2;
      return value === '' || value == null ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
        key: name
      }, (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentPinLabel)(name), " ", value);
    }));
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    onClick: onRequestClose
  }, text('close'))))));
};
ProductConfiguration.propTypes = {
  vm: prop_types__WEBPACK_IMPORTED_MODULE_15___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_2___default())).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  product: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().object).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().func).isRequired
};
const ProductEditor = _ref3 => {
  var _PRODUCT_BOARDS$find, _vm$getSarduBlockProj, _vm$sarduBlockProduct, _vm$getSarduBlockProj2, _vm$getSarduBlockProj3, _vm$sarduBlockProduct2;
  let {
    vm,
    intl,
    kind,
    initialProduct,
    onRequestClose: _onRequestClose
  } = _ref3;
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialProduct || {
    kind,
    name: '',
    boardId: (_PRODUCT_BOARDS$find = _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.PRODUCT_BOARDS.find(board => (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_14__.hardwareItemAvailable)(vm, board.id))) === null || _PRODUCT_BOARDS$find === void 0 ? void 0 : _PRODUCT_BOARDS$find.id,
    components: []
  });
  const [pickerOpen, setPickerOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [groupPending, setGroupPending] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [groupRevision, setGroupRevision] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const input = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const imageInput = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const text = id => intl.formatMessage({
    id: "gui.sardu.products.".concat(id)
  });
  const components = draft.boardId ? (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.compatibleProductComponents)(draft.boardId).filter(component => (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_14__.hardwareComponentAvailable)(vm, component.id)) : [];
  const existingFamily = (_vm$getSarduBlockProj = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj === void 0 ? void 0 : _vm$getSarduBlockProj.families.find(family => (family.id === draft.sourceFamilyId || draft.catalogId && family.productCatalogId === draft.catalogId) && family.selection.boardId === draft.boardId && (family.selection.robotId || null) === (draft.robotId || null));
  const productData = () => _objectSpread(_objectSpread(_objectSpread({}, draft), kind === 'aio' ? {
    group: (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_10__.canonicalProductGroup)(draft.group)
  } : {}), {}, {
    components: draft.components.map(component => {
      const defaults = Object.fromEntries((component.robotRole ? [] : (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.productConfigurationFields)(vm, draft.boardId, component.componentId, draft.robotId, draft)).filter(field => field.kind === 'default').map(field => [field.name, field.value]));
      return _objectSpread(_objectSpread({}, component), Object.keys(defaults).length ? {
        defaults: _objectSpread(_objectSpread({}, defaults), component.defaults)
      } : {});
    })
  });
  const fail = reason => {
    console.error('ProductEditor operation failed', {
      boardId: draft.boardId,
      kind: draft.kind,
      error: reason
    });
    if (reason.message === 'gui.sardu.families.nameDistinct') {
      setError(intl.formatMessage({
        id: reason.message
      }));
      return;
    }
    if (reason.message === 'gui.sardu.products.boardComponents') {
      setError(intl.formatMessage({
        id: reason.message
      }, {
        components: reason.components.map(component => component.name || (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentName)(component.componentId, component.componentId, intl)).join(', ')
      }));
      return;
    }
    setError(text(reason.message === 'gui.sardu.products.invalid' ? 'invalid' : reason.message === 'gui.sardu.products.imageInvalid' ? 'imageInvalid' : 'failed'));
  };
  const update = (index, change) => setDraft(value => _objectSpread(_objectSpread({}, value), {}, {
    components: value.components.map((item, position) => position === index ? _objectSpread(_objectSpread({}, item), change) : item)
  }));
  const add = requests => {
    const additions = (0,_lib_sardu_block_product_components__WEBPACK_IMPORTED_MODULE_12__.createProductComponentInstances)(vm, draft.boardId, requests);
    setDraft(value => _objectSpread(_objectSpread({}, value), {}, {
      components: [...value.components, ...additions]
    }));
    setPickerOpen(false);
  };
  const save = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(function () {
      let exportXml = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return function* () {
        if (busy || groupPending) return;
        setBusy(true);
        try {
          const saved = yield vm.sarduBlockProducts.save(productData(), existingFamily === null || existingFamily === void 0 ? void 0 : existingFamily.id);
          if (!saved) return;
          if (exportXml) {
            setDraft(_objectSpread(_objectSpread({}, saved), {}, {
              sourceFamilyId: draft.sourceFamilyId
            }));
            const data = (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.serializeProduct)(saved);
            const name = "".concat(saved.name.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') || 'SARDU-Block', ".xml");
            (0,_lib_download_blob__WEBPACK_IMPORTED_MODULE_8__["default"])(name, new Blob([data], {
              type: 'application/xml'
            }));
            setError('');
          }
        } catch (reason) {
          fail(reason);
          return;
        } finally {
          setBusy(false);
        }
        if (!exportXml) _onRequestClose();
      }();
    });
    return function save() {
      return _ref4.apply(this, arguments);
    };
  }();
  const load = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(function* (event) {
      const file = event.target.files[0];
      if (!file) return;
      event.target.value = '';
      try {
        const value = yield vm.sarduBlockProducts.import(yield (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.readProductFile)(file, kind, vm), name => (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_13__.confirmAction)(intl.formatMessage({
          id: 'gui.sardu.products.replaceXML'
        }, {
          name
        })));
        if (!value) return;
        setDraft(value);
        setError('');
        setGroupPending(false);
        setGroupRevision(revision => revision + 1);
      } catch (reason) {
        fail(reason);
      }
    });
    return function load(_x) {
      return _ref5.apply(this, arguments);
    };
  }();
  const install = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(function* () {
      if (busy || groupPending) return;
      setBusy(true);
      try {
        if (existingFamily) {
          const retained = new Map(draft.components.map(component => [component.catalogComponentId, component.componentId]));
          if (existingFamily.components.some(component => retained.get(component.catalogComponentId || component.id) !== component.componentId) && !(yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_13__.confirmAction)(intl.formatMessage({
            id: 'gui.sardu.products.updateRemoved'
          })))) {
            setBusy(false);
            return;
          }
        }
        const saved = yield vm.sarduBlockProducts.save(productData(), existingFamily === null || existingFamily === void 0 ? void 0 : existingFamily.id);
        if (!saved) {
          setBusy(false);
          return;
        }
        setDraft(saved);
        if (existingFamily) vm.updateSarduBlockProduct(existingFamily.id, saved, true);else vm.addSarduBlockProduct(saved);
        yield vm.sarduBlockProof.session.refreshing;
        setBusy(false);
        _onRequestClose();
      } catch (reason) {
        fail(reason);
        setBusy(false);
      }
    });
    return function install() {
      return _ref6.apply(this, arguments);
    };
  }();
  const loadImage = event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.validateProductImage)(reader.result);
        setDraft(value => _objectSpread(_objectSpread({}, value), {}, {
          image: reader.result
        }));
        setError('');
      } catch (reason) {
        fail(reason);
      }
    };
    reader.onerror = () => fail(new Error('gui.sardu.products.imageInvalid'));
    reader.readAsDataURL(file);
    event.target.value = '';
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    id: "sarduBlockProductEditor",
    className: "".concat(_product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].editor, " ").concat(pickerOpen ? _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].pickerEditor : ''),
    contentLabel: text(pickerOpen ? 'chooseComponents' : kind === 'robot' ? 'robotTitle' : 'aioTitle'),
    onRequestClose: () => {
      if (!busy) {
        if (pickerOpen) setPickerOpen(false);else _onRequestClose();
      }
    }
  }, pickerOpen ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_component_picker_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    components: components,
    intl: intl,
    products: [...(((_vm$sarduBlockProduct = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct === void 0 ? void 0 : _vm$sarduBlockProduct.entries()) || []), ...(((_vm$getSarduBlockProj2 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj2 === void 0 ? void 0 : _vm$getSarduBlockProj2.families) || [])],
    onConfirm: add,
    onCancel: () => setPickerOpen(false)
  }) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].body,
    style: pickerOpen ? {
      display: 'none'
    } : undefined
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].imageRow
  }, draft.image ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: draft.image,
    alt: text('image')
  }) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    ref: imageInput,
    type: "file",
    accept: "image/png,image/jpeg,image/svg+xml",
    hidden: true,
    onChange: loadImage
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('chooseImage'),
    onClick: () => imageInput.current.click()
  }, text('chooseImage')), draft.image ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('removeImage'),
    onClick: () => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      image: null
    }))
  }, text('removeImage')) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].identity
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, text('name'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    title: text('name'),
    value: draft.name,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      name: event.target.value
    }))
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, text('board'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
    title: text('board'),
    value: draft.boardId,
    disabled: Boolean(draft.robotId),
    onChange: event => {
      try {
        setDraft((0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.changeProductBoard)(vm, draft, event.target.value));
        setError('');
      } catch (reason) {
        fail(reason);
      }
    }
  }, _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.PRODUCT_BOARDS.filter(board => board.id === draft.boardId || (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_14__.hardwareItemAvailable)(vm, board.id)).map(board => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    key: board.id,
    value: board.id
  }, board.name, board.backendId === 'microbit-more' ? ' · Microbit More' : ''))))), kind === 'aio' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_group_select_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    key: groupRevision,
    families: [...(((_vm$getSarduBlockProj3 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj3 === void 0 ? void 0 : _vm$getSarduBlockProj3.families) || []), ...(((_vm$sarduBlockProduct2 = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct2 === void 0 ? void 0 : _vm$sarduBlockProduct2.entries()) || []).filter(product => product.kind === 'aio').map(product => ({
      productKind: 'aio',
      productGroup: product.group
    }))],
    group: draft.group,
    intl: intl,
    disabled: busy,
    onChange: group => setDraft(value => _objectSpread(_objectSpread({}, value), {}, {
      group
    })),
    onPending: setGroupPending
  }) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, text('components')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].addRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].chooseComponents,
    type: "button",
    title: text('chooseComponents'),
    onClick: () => setPickerOpen(true)
  }, text('addComponents'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].components
  }, draft.components.map((component, index) => {
    const fields = (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_5__.productConfigurationFields)(vm, draft.boardId, component.componentId, draft.robotId, draft);
    const defaults = component.robotRole ? [] : fields.filter(field => field.kind === 'default');
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].component,
      key: index
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentName)(component.componentId, component.componentId, intl), " ", index + 1), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
      title: text('componentName'),
      "aria-label": text('componentName'),
      placeholder: text('componentName'),
      value: component.name,
      onChange: event => update(index, {
        name: event.target.value
      })
    }), fields.filter(field => field.kind === 'pin').map(field => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      key: field.name
    }, (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentPinLabel)(field.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
      title: "".concat((0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentName)(component.componentId, component.componentId, intl), " \u2014 ").concat((0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentPinLabel)(field.name)),
      value: component.pins[field.name] || field.value,
      onChange: event => update(index, {
        pins: _objectSpread(_objectSpread({}, component.pins), {}, {
          [field.name]: event.target.value
        })
      })
    }, field.options.map(option => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
      key: option.value,
      value: option.value
    }, option.text))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      type: "button",
      title: text('removeComponent'),
      "aria-label": text('removeComponent'),
      onClick: () => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
        components: draft.components.filter((item, position) => position !== index)
      }))
    }, "\xD7"), defaults.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].componentDefaults
    }, defaults.map(field => {
      var _component$defaults$f, _component$defaults;
      const label = text(component.componentId === 'matrix-8x8-ht16k33' && field.name === 'BRIGHTNESS' ? 'defaultHT8BRIGHTNESS' : "default".concat(field.name));
      const title = intl.formatMessage({
        id: 'gui.sardu.products.defaultHelp'
      }, {
        component: component.name || (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_6__.getComponentName)(component.componentId, component.componentId, intl),
        parameter: label
      });
      const props = {
        title,
        'aria-label': label,
        value: (_component$defaults$f = (_component$defaults = component.defaults) === null || _component$defaults === void 0 ? void 0 : _component$defaults[field.name]) !== null && _component$defaults$f !== void 0 ? _component$defaults$f : field.value,
        onChange: event => update(index, {
          defaults: _objectSpread(_objectSpread({}, component.defaults), {}, {
            [field.name]: event.target.value
          })
        })
      };
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
        key: field.name
      }, label, field.options ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", props, field.options.map(option => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
        key: option.value,
        value: option.value
      }, option.text))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", _extends({}, props, {
        type: "number",
        min: field.min,
        max: field.max,
        step: field.step
      })));
    })) : null);
  })), error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert"
  }, error) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_7__["default"].actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    ref: input,
    type: "file",
    accept: ".xml",
    hidden: true,
    onChange: load
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('load'),
    disabled: busy,
    onClick: () => input.current.click()
  }, text('load')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('save'),
    disabled: busy || groupPending,
    onClick: () => save(true)
  }, text('save'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('cancel'),
    disabled: busy,
    onClick: _onRequestClose
  }, text('cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text(existingFamily ? 'updateProject' : 'addProject'),
    disabled: busy || groupPending,
    onClick: install
  }, text(existingFamily ? 'updateProject' : 'addProject')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('saveLibraryHelp'),
    disabled: busy || groupPending,
    onClick: () => save()
  }, text('saveLibrary'))))));
};
ProductEditor.propTypes = {
  vm: prop_types__WEBPACK_IMPORTED_MODULE_15___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_2___default())).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  initialProduct: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().object),
  kind: prop_types__WEBPACK_IMPORTED_MODULE_15___default().oneOf(['robot', 'aio']).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(ProductEditor));

/***/ }),

/***/ "./src/components/product-editor/product-group-select.jsx":
/*!****************************************************************!*\
  !*** ./src/components/product-editor/product-group-select.jsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductGroupSelect)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-product-groups */ "./src/lib/sardu-block-product-groups.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





function ProductGroupSelect(_ref) {
  let {
    families,
    group,
    intl,
    disabled,
    onChange,
    onPending
  } = _ref;
  const [creating, setCreating] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [name, setName] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [created, setCreated] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const options = (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.productGroupOptions)(families, intl, [...created, group]);
  const text = (id, values) => intl.formatMessage({
    id: "gui.sardu.products.".concat(id)
  }, values);
  const choose = selected => {
    onChange(selected);
    setCreating(false);
    setName('');
    onPending(false);
  };
  const add = () => {
    if (!name.trim()) return;
    const selected = (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.canonicalProductGroup)({
      name
    }, options.map(option => option.group));
    if (!options.some(option => option.value === (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.productGroupKey)(selected))) setCreated([...created, selected]);
    choose(selected);
  };
  const similar = creating ? (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.similarProductGroups)(name, options) : [];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].group
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, text('group'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
    title: text('group'),
    "aria-label": text('group'),
    disabled: disabled,
    value: creating ? 'new' : (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.productGroupKey)((0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_2__.canonicalProductGroup)(group)),
    onChange: event => {
      if (event.target.value === 'new') {
        setCreating(true);
        onPending(true);
      } else choose(options.find(option => option.value === event.target.value).group);
    }
  }, options.map(option => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    key: option.value,
    value: option.value
  }, option.label)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
    value: "new"
  }, text('newGroup')))), creating ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].newGroup
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    "aria-label": text('groupName'),
    title: text('groupName'),
    placeholder: text('groupName'),
    value: name,
    disabled: disabled,
    onChange: event => setName(event.target.value),
    onKeyDown: event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        add();
      }
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    title: text('addGroup'),
    disabled: disabled || !name.trim(),
    onClick: add
  }, text('addGroup'))) : null, similar.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].groupSuggestions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, text('existingGroups')), similar.map(option => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    key: option.value,
    disabled: disabled,
    title: text('useGroup', {
      name: option.label
    }),
    onClick: () => choose(option.group)
  }, option.label))) : null);
}
ProductGroupSelect.propTypes = {
  families: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().array).isRequired,
  group: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  onChange: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  onPending: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired
};

/***/ }),

/***/ "./src/lib/sardu-block-product-components.js":
/*!***************************************************!*\
  !*** ./src/lib/sardu-block-product-components.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createProductComponentInstances: () => (/* binding */ createProductComponentInstances)
/* harmony export */ });
/* harmony import */ var _sardu_block_products__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-products */ "./src/lib/sardu-block-products.js");
/* harmony import */ var _sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-hardware-availability */ "./src/lib/sardu-block-hardware-availability.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



/** Create independent component instances from the user's selected models and quantities. */
const createProductComponentInstances = (vm, boardId, requests) => {
  const allowed = new Set((0,_sardu_block_products__WEBPACK_IMPORTED_MODULE_0__.compatibleProductComponents)(boardId).map(component => component.id));
  return requests.flatMap(_ref => {
    let {
      componentId,
      quantity
    } = _ref;
    if (!allowed.has(componentId) || !(0,_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_1__.hardwareComponentAvailable)(vm, componentId) || !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error('gui.sardu.products.invalid');
    }
    const fields = (0,_sardu_block_products__WEBPACK_IMPORTED_MODULE_0__.productConfigurationFields)(vm, boardId, componentId);
    const pins = Object.fromEntries(fields.filter(field => field.kind === 'pin').map(field => [field.name, field.value]));
    const defaults = Object.fromEntries(fields.filter(field => field.kind === 'default').map(field => [field.name, field.value]));
    return Array.from({
      length: quantity
    }, () => _objectSpread({
      componentId,
      name: '',
      pins: _objectSpread({}, pins)
    }, Object.keys(defaults).length ? {
      defaults: _objectSpread({}, defaults)
    } : {}));
  });
};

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

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css":
/*!**************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css ***!
  \**************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".product-editor_editor_teP7a { width: 700px; max-width: calc(100% - 2rem); background: white; color: #003366; }\n.product-editor_picker-editor_qHTyU { width: 960px; }\n.product-editor_body_uj1bV { display: flex; flex-direction: column; padding: 20px; max-height: calc(100vh - 12rem); overflow: hidden; }\n.product-editor_body_uj1bV > * { flex-shrink: 0; }\n.product-editor_image-row_skWL4 { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }\n.product-editor_image-row_skWL4 img { width: 64px; height: 64px; object-fit: contain; }\n.product-editor_identity_fG0WX { display: flex; gap: 16px; }\n.product-editor_identity_fG0WX label { flex: 1; min-width: 0; }\n.product-editor_identity_fG0WX input, .product-editor_identity_fG0WX select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.product-editor_group_yXqcS { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }\n.product-editor_group_yXqcS select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.product-editor_new-group_33VyN { display: flex; gap: 10px; }\n.product-editor_new-group_33VyN input { flex: 1; }\n.product-editor_group-suggestions_cAbFH { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.product-editor_group-section_29fq\\+ {\n    --aio-group-padding: 12px;\n    --aio-group-border: 1px;\n    flex: 0 1 auto;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n    max-width: calc(100% - 1rem);\n    min-width: 0;\n    align-self: stretch;\n    margin: 8px;\n    padding: var(--aio-group-padding);\n    box-sizing: border-box;\n    border: var(--aio-group-border) solid #ccd5df;\n    border-radius: 8px;\n    background: white;\n}\n@supports (grid-template-rows: subgrid) {\n    .product-editor_group-section_29fq\\+ {\n        width: calc(var(--aio-group-size) * var(--aio-card-track) + 2 * (var(--aio-group-padding) + var(--aio-group-border)));\n    }\n}\n.product-editor_group-section_29fq\\+ > span {\n    padding: 0 10px 8px;\n    font-size: 20px;\n    color: #003366;\n    text-align: center;\n}\n.product-editor_group-section_29fq\\+ > div { padding-bottom: 0; }\n.product-editor_body_uj1bV input, .product-editor_body_uj1bV select, .product-editor_body_uj1bV button { padding: 8px; font: inherit; color: #003366;\n    background: white; border: 1px solid #a7b7c8; border-radius: 4px; min-width: 0; }\n.product-editor_body_uj1bV button { cursor: pointer; }\n.product-editor_body_uj1bV button:disabled { opacity: 0.6; cursor: default; }\n.product-editor_body_uj1bV h3 { margin: 20px 0 12px; }\n.product-editor_add-row_nlqRg { display: flex; gap: 10px; margin-bottom: 12px; }\n.product-editor_body_uj1bV .product-editor_choose-components_JEyz0 { height: 40px; padding: 0 22px; border-radius: 20px; background: #003366; color: white; font-weight: 600; }\n.product-editor_picker-body_v4tRF { box-sizing: border-box; gap: 12px; }\n.product-editor_body_uj1bV .product-editor_picker-search_NJsCP { padding: 10px; border-radius: 20px; }\n.product-editor_picker-columns_NzvYv { display: flex; flex-wrap: wrap; gap: 16px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }\n.product-editor_picker-section_nJ-Fq { flex: 1 1 340px; min-width: 0; padding: 12px; box-sizing: border-box; border: 1px solid #ccd5df; border-radius: 8px; }\n.product-editor_picker-section_nJ-Fq h3 { margin: 0 0 12px; text-align: center; font-size: 20px; }\n.product-editor_picker-section_nJ-Fq h4 { margin: 12px 0 6px; font-size: 14px; }\n.product-editor_picker-row_PVFQj { display: flex; align-items: center; gap: 8px; min-height: 38px; }\n.product-editor_picker-row_PVFQj label { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }\n.product-editor_picker-row_PVFQj input[type=\"number\"] { width: 60px; box-sizing: border-box; padding: 6px; }\n.product-editor_picker-actions_LpEhZ { display: flex; justify-content: space-between; gap: 12px; }\n.product-editor_picker-actions_LpEhZ button { padding: 10px 20px; border-radius: 20px; border-color: #003366; }\n.product-editor_picker-actions_LpEhZ button:last-child { background: #003366; color: white; }\n.product-editor_components_syNNw { flex: 0 1 auto; min-height: 0; overflow-y: auto; border: 1px solid #ccd5df; border-radius: 6px; }\n.product-editor_component_XebJC { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px; }\n.product-editor_component_XebJC + .product-editor_component_XebJC { border-top: 1px solid #ccd5df; }\n.product-editor_component_XebJC strong { flex-basis: 100%; }\n.product-editor_component_XebJC input { flex: 1; }\n.product-editor_component_XebJC label { display: flex; align-items: center; gap: 4px; }\n.product-editor_component-defaults_tUdUS { display: flex; flex-wrap: wrap; gap: 8px; flex-basis: 100%; }\n.product-editor_component-defaults_tUdUS input { flex: 0 1 90px; width: 90px; }\n.product-editor_actions_IvEKH { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 22px; }\n.product-editor_actions_IvEKH > div { display: flex; flex-wrap: wrap; min-width: 0; max-width: 100%; gap: 8px; }\n.product-editor_actions_IvEKH > div > button { max-width: 100%; overflow-wrap: anywhere; }\n.product-editor_actions_IvEKH > div:last-child > button:last-child { background: #003366; color: white; }\n.product-editor_body_uj1bV [role=\"alert\"] { color: #b91c1c; }\n.product-editor_body_uj1bV :focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.product-editor_library-actions_dugqB { display: flex; align-items: center; gap: 12px; margin-left: 12px; }\n.product-editor_library-action_26dDg {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    height: 40px;\n    box-sizing: border-box;\n    padding: 0 22px;\n    background: #003366;\n    color: white;\n    border: 1px solid #003366;\n    border-radius: 20px;\n    font: 600 14px var(--sardu-block-font-ui, \"Helvetica Neue\", Arial, sans-serif);\n    white-space: nowrap;\n    cursor: pointer;\n    flex-shrink: 0;\n}\n.product-editor_library-action_26dDg:hover { background: #004580; }\n.product-editor_library-action_26dDg:focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.product-editor_library-action_26dDg:disabled { opacity: 0.6; cursor: default; }\n.product-editor_add-symbol_xnmKz { font-size: 22px; line-height: 1; font-weight: 400; }\n.product-editor_contents_nBHve { margin-top: 12px; padding-top: 10px; border-top: 1px solid #d5dce4;\n    font-size: 13px; font-weight: normal; line-height: 22px; color: #003366; }\n.product-editor_contents_nBHve ul { list-style: none; padding: 0; margin: 0; text-align: left;\n    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));\n    column-gap: .75rem; row-gap: .3rem; }\n.product-editor_contents_nBHve li { white-space: normal; overflow-wrap: break-word; }\n.product-editor_hardware-summary_zJcEU { color: #3f4650; text-align: left; }\n.product-editor_hardware-introduction_dQsgY { font-size: 13px; line-height: 18px; text-align: center; }\n.product-editor_hardware-board_LUI0R { margin-top: 10px; font-size: 14px; line-height: 20px; }\n.product-editor_hardware-heading_OFiMj { color: #003366; font-size: 12px; font-weight: 600; line-height: 18px; }\n.product-editor_hardware-summary_zJcEU .product-editor_contents_nBHve { margin-top: 10px; padding-top: 8px; color: #3f4650; line-height: 20px; }\n.product-editor_hardware-summary_zJcEU .product-editor_contents_nBHve ul { margin-top: 4px; }\n.product-editor_added-components_oP0aD {\n    margin-top: 0.75rem;\n    padding: 0.625rem;\n    border: 1px solid #a7b7c8;\n    border-radius: 0.375rem;\n    background: rgba(255, 255, 255, 0.65);\n}\n.product-editor_hardware-summary_zJcEU .product-editor_added-components_oP0aD .product-editor_contents_nBHve { margin: 0; padding: 0; border: 0; color: #003366; }\n.product-editor_added-components_oP0aD .product-editor_contents_nBHve ul { grid-template-columns: minmax(0, 1fr); }\n", "",{"version":3,"sources":["webpack://./src/components/product-editor/product-editor.css"],"names":[],"mappings":"AAAA,+BAAU,YAAY,EAAE,4BAA4B,EAAE,iBAAiB,EAAE,cAAc,EAAE;AACzF,sCAAiB,YAAY,EAAE;AAC/B,6BAAQ,aAAa,EAAE,sBAAsB,EAAE,aAAa,EAAE,+BAA+B,EAAE,gBAAgB,EAAE;AACjH,iCAAY,cAAc,EAAE;AAC5B,kCAAa,aAAa,EAAE,mBAAmB,EAAE,SAAS,EAAE,mBAAmB,EAAE;AACjF,sCAAiB,WAAW,EAAE,YAAY,EAAE,mBAAmB,EAAE;AACjE,iCAAY,aAAa,EAAE,SAAS,EAAE;AACtC,uCAAkB,OAAO,EAAE,YAAY,EAAE;AACzC,8EAAoC,cAAc,EAAE,WAAW,EAAE,eAAe,EAAE,sBAAsB,EAAE;AAC1G,8BAAS,aAAa,EAAE,sBAAsB,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAC5E,qCAAgB,cAAc,EAAE,WAAW,EAAE,eAAe,EAAE,sBAAsB,EAAE;AACtF,kCAAa,aAAa,EAAE,SAAS,EAAE;AACvC,wCAAmB,OAAO,EAAE;AAC5B,0CAAqB,aAAa,EAAE,eAAe,EAAE,mBAAmB,EAAE,QAAQ,EAAE;AACpF;IACI,yBAAyB;IACzB,uBAAuB;IACvB,cAAc;IACd,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,4BAA4B;IAC5B,YAAY;IACZ,mBAAmB;IACnB,WAAW;IACX,iCAAiC;IACjC,sBAAsB;IACtB,6CAA6C;IAC7C,kBAAkB;IAClB,iBAAiB;AACrB;AACA;IACI;QACI,qHAAqH;IACzH;AACJ;AACA;IACI,mBAAmB;IACnB,eAAe;IACf,cAAc;IACd,kBAAkB;AACtB;AACA,6CAAuB,iBAAiB,EAAE;AAC1C,yGAA0C,YAAY,EAAE,aAAa,EAAE,cAAc;IACjF,iBAAiB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE,YAAY,EAAE;AACpF,oCAAe,eAAe,EAAE;AAChC,6CAAwB,YAAY,EAAE,eAAe,EAAE;AACvD,gCAAW,mBAAmB,EAAE;AAChC,gCAAW,aAAa,EAAE,SAAS,EAAE,mBAAmB,EAAE;AAC1D,qEAA2B,YAAY,EAAE,eAAe,EAAE,mBAAmB,EAAE,mBAAmB,EAAE,YAAY,EAAE,gBAAgB,EAAE;AACpI,oCAAe,sBAAsB,EAAE,SAAS,EAAE;AAClD,iEAAuB,aAAa,EAAE,mBAAmB,EAAE;AAC3D,uCAAkB,aAAa,EAAE,eAAe,EAAE,SAAS,EAAE,cAAc,EAAE,aAAa,EAAE,gBAAgB,EAAE;AAC9G,uCAAkB,eAAe,EAAE,YAAY,EAAE,aAAa,EAAE,sBAAsB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE;AACvI,0CAAqB,gBAAgB,EAAE,kBAAkB,EAAE,eAAe,EAAE;AAC5E,0CAAqB,kBAAkB,EAAE,eAAe,EAAE;AAC1D,mCAAc,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAC9E,yCAAoB,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE,OAAO,EAAE,YAAY,EAAE;AACzF,wDAAmC,WAAW,EAAE,sBAAsB,EAAE,YAAY,EAAE;AACtF,uCAAkB,aAAa,EAAE,8BAA8B,EAAE,SAAS,EAAE;AAC5E,8CAAyB,kBAAkB,EAAE,mBAAmB,EAAE,qBAAqB,EAAE;AACzF,yDAAoC,mBAAmB,EAAE,YAAY,EAAE;AACvE,mCAAc,cAAc,EAAE,aAAa,EAAE,gBAAgB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE;AAC9G,kCAAa,aAAa,EAAE,eAAe,EAAE,mBAAmB,EAAE,QAAQ,EAAE,aAAa,EAAE;AAC3F,oEAA0B,6BAA6B,EAAE;AACzD,yCAAoB,gBAAgB,EAAE;AACtC,wCAAmB,OAAO,EAAE;AAC5B,wCAAmB,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE;AACjE,2CAAsB,aAAa,EAAE,eAAe,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAClF,iDAA4B,cAAc,EAAE,WAAW,EAAE;AACzD,gCAAW,aAAa,EAAE,eAAe,EAAE,8BAA8B,EAAE,SAAS,EAAE,gBAAgB,EAAE;AACxG,sCAAiB,aAAa,EAAE,eAAe,EAAE,YAAY,EAAE,eAAe,EAAE,QAAQ,EAAE;AAC1F,+CAA0B,eAAe,EAAE,uBAAuB,EAAE;AACpE,qEAAgD,mBAAmB,EAAE,YAAY,EAAE;AACnF,4CAAuB,cAAc,EAAE;AACvC,4CAAuB,0BAA0B,EAAE,mBAAmB,EAAE;AAExE,wCAAmB,aAAa,EAAE,mBAAmB,EAAE,SAAS,EAAE,iBAAiB,EAAE;AACrF;IACI,oBAAoB;IACpB,mBAAmB;IACnB,uBAAuB;IACvB,QAAQ;IACR,YAAY;IACZ,sBAAsB;IACtB,eAAe;IACf,mBAAmB;IACnB,YAAY;IACZ,yBAAyB;IACzB,mBAAmB;IACnB,8EAA8E;IAC9E,mBAAmB;IACnB,eAAe;IACf,cAAc;AAClB;AACA,6CAAwB,mBAAmB,EAAE;AAC7C,qDAAgC,0BAA0B,EAAE,mBAAmB,EAAE;AACjF,gDAA2B,YAAY,EAAE,eAAe,EAAE;AAC1D,mCAAc,eAAe,EAAE,cAAc,EAAE,gBAAgB,EAAE;AAEjE,iCAAY,gBAAgB,EAAE,iBAAiB,EAAE,6BAA6B;IAC1E,eAAe,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,cAAc,EAAE;AAC7E,oCAAe,gBAAgB,EAAE,UAAU,EAAE,SAAS,EAAE,gBAAgB;IACpE,aAAa,EAAE,gDAAgD;IAC/D,kBAAkB,EAAE,cAAc,EAAE;AACxC,oCAAe,mBAAmB,EAAE,yBAAyB,EAAE;AAE/D,yCAAoB,cAAc,EAAE,gBAAgB,EAAE;AACtD,8CAAyB,eAAe,EAAE,iBAAiB,EAAE,kBAAkB,EAAE;AACjF,uCAAkB,gBAAgB,EAAE,eAAe,EAAE,iBAAiB,EAAE;AACxE,yCAAoB,cAAc,EAAE,eAAe,EAAE,gBAAgB,EAAE,iBAAiB,EAAE;AAC1F,wEAA8B,gBAAgB,EAAE,gBAAgB,EAAE,cAAc,EAAE,iBAAiB,EAAE;AACrG,2EAAiC,eAAe,EAAE;AAClD;IACI,mBAAmB;IACnB,iBAAiB;IACjB,yBAAyB;IACzB,uBAAuB;IACvB,qCAAqC;AACzC;AACA,+GAAgD,SAAS,EAAE,UAAU,EAAE,SAAS,EAAE,cAAc,EAAE;AAClG,2EAAiC,qCAAqC,EAAE","sourcesContent":[".editor { width: 700px; max-width: calc(100% - 2rem); background: white; color: #003366; }\n.picker-editor { width: 960px; }\n.body { display: flex; flex-direction: column; padding: 20px; max-height: calc(100vh - 12rem); overflow: hidden; }\n.body > * { flex-shrink: 0; }\n.image-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }\n.image-row img { width: 64px; height: 64px; object-fit: contain; }\n.identity { display: flex; gap: 16px; }\n.identity label { flex: 1; min-width: 0; }\n.identity input, .identity select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.group { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }\n.group select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.new-group { display: flex; gap: 10px; }\n.new-group input { flex: 1; }\n.group-suggestions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.group-section {\n    --aio-group-padding: 12px;\n    --aio-group-border: 1px;\n    flex: 0 1 auto;\n    width: max-content;\n    max-width: calc(100% - 1rem);\n    min-width: 0;\n    align-self: stretch;\n    margin: 8px;\n    padding: var(--aio-group-padding);\n    box-sizing: border-box;\n    border: var(--aio-group-border) solid #ccd5df;\n    border-radius: 8px;\n    background: white;\n}\n@supports (grid-template-rows: subgrid) {\n    .group-section {\n        width: calc(var(--aio-group-size) * var(--aio-card-track) + 2 * (var(--aio-group-padding) + var(--aio-group-border)));\n    }\n}\n.group-section > span {\n    padding: 0 10px 8px;\n    font-size: 20px;\n    color: #003366;\n    text-align: center;\n}\n.group-section > div { padding-bottom: 0; }\n.body input, .body select, .body button { padding: 8px; font: inherit; color: #003366;\n    background: white; border: 1px solid #a7b7c8; border-radius: 4px; min-width: 0; }\n.body button { cursor: pointer; }\n.body button:disabled { opacity: 0.6; cursor: default; }\n.body h3 { margin: 20px 0 12px; }\n.add-row { display: flex; gap: 10px; margin-bottom: 12px; }\n.body .choose-components { height: 40px; padding: 0 22px; border-radius: 20px; background: #003366; color: white; font-weight: 600; }\n.picker-body { box-sizing: border-box; gap: 12px; }\n.body .picker-search { padding: 10px; border-radius: 20px; }\n.picker-columns { display: flex; flex-wrap: wrap; gap: 16px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }\n.picker-section { flex: 1 1 340px; min-width: 0; padding: 12px; box-sizing: border-box; border: 1px solid #ccd5df; border-radius: 8px; }\n.picker-section h3 { margin: 0 0 12px; text-align: center; font-size: 20px; }\n.picker-section h4 { margin: 12px 0 6px; font-size: 14px; }\n.picker-row { display: flex; align-items: center; gap: 8px; min-height: 38px; }\n.picker-row label { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }\n.picker-row input[type=\"number\"] { width: 60px; box-sizing: border-box; padding: 6px; }\n.picker-actions { display: flex; justify-content: space-between; gap: 12px; }\n.picker-actions button { padding: 10px 20px; border-radius: 20px; border-color: #003366; }\n.picker-actions button:last-child { background: #003366; color: white; }\n.components { flex: 0 1 auto; min-height: 0; overflow-y: auto; border: 1px solid #ccd5df; border-radius: 6px; }\n.component { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px; }\n.component + .component { border-top: 1px solid #ccd5df; }\n.component strong { flex-basis: 100%; }\n.component input { flex: 1; }\n.component label { display: flex; align-items: center; gap: 4px; }\n.component-defaults { display: flex; flex-wrap: wrap; gap: 8px; flex-basis: 100%; }\n.component-defaults input { flex: 0 1 90px; width: 90px; }\n.actions { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 22px; }\n.actions > div { display: flex; flex-wrap: wrap; min-width: 0; max-width: 100%; gap: 8px; }\n.actions > div > button { max-width: 100%; overflow-wrap: anywhere; }\n.actions > div:last-child > button:last-child { background: #003366; color: white; }\n.body [role=\"alert\"] { color: #b91c1c; }\n.body :focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n\n.library-actions { display: flex; align-items: center; gap: 12px; margin-left: 12px; }\n.library-action {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    height: 40px;\n    box-sizing: border-box;\n    padding: 0 22px;\n    background: #003366;\n    color: white;\n    border: 1px solid #003366;\n    border-radius: 20px;\n    font: 600 14px var(--sardu-block-font-ui, \"Helvetica Neue\", Arial, sans-serif);\n    white-space: nowrap;\n    cursor: pointer;\n    flex-shrink: 0;\n}\n.library-action:hover { background: #004580; }\n.library-action:focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.library-action:disabled { opacity: 0.6; cursor: default; }\n.add-symbol { font-size: 22px; line-height: 1; font-weight: 400; }\n\n.contents { margin-top: 12px; padding-top: 10px; border-top: 1px solid #d5dce4;\n    font-size: 13px; font-weight: normal; line-height: 22px; color: #003366; }\n.contents ul { list-style: none; padding: 0; margin: 0; text-align: left;\n    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));\n    column-gap: .75rem; row-gap: .3rem; }\n.contents li { white-space: normal; overflow-wrap: break-word; }\n\n.hardware-summary { color: #3f4650; text-align: left; }\n.hardware-introduction { font-size: 13px; line-height: 18px; text-align: center; }\n.hardware-board { margin-top: 10px; font-size: 14px; line-height: 20px; }\n.hardware-heading { color: #003366; font-size: 12px; font-weight: 600; line-height: 18px; }\n.hardware-summary .contents { margin-top: 10px; padding-top: 8px; color: #3f4650; line-height: 20px; }\n.hardware-summary .contents ul { margin-top: 4px; }\n.added-components {\n    margin-top: 0.75rem;\n    padding: 0.625rem;\n    border: 1px solid #a7b7c8;\n    border-radius: 0.375rem;\n    background: rgba(255, 255, 255, 0.65);\n}\n.hardware-summary .added-components .contents { margin: 0; padding: 0; border: 0; color: #003366; }\n.added-components .contents ul { grid-template-columns: minmax(0, 1fr); }\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"editor": "product-editor_editor_teP7a",
	"picker-editor": "product-editor_picker-editor_qHTyU",
	"pickerEditor": "product-editor_picker-editor_qHTyU",
	"body": "product-editor_body_uj1bV",
	"image-row": "product-editor_image-row_skWL4",
	"imageRow": "product-editor_image-row_skWL4",
	"identity": "product-editor_identity_fG0WX",
	"group": "product-editor_group_yXqcS",
	"new-group": "product-editor_new-group_33VyN",
	"newGroup": "product-editor_new-group_33VyN",
	"group-suggestions": "product-editor_group-suggestions_cAbFH",
	"groupSuggestions": "product-editor_group-suggestions_cAbFH",
	"group-section": "product-editor_group-section_29fq+",
	"groupSection": "product-editor_group-section_29fq+",
	"add-row": "product-editor_add-row_nlqRg",
	"addRow": "product-editor_add-row_nlqRg",
	"choose-components": "product-editor_choose-components_JEyz0",
	"chooseComponents": "product-editor_choose-components_JEyz0",
	"picker-body": "product-editor_picker-body_v4tRF",
	"pickerBody": "product-editor_picker-body_v4tRF",
	"picker-search": "product-editor_picker-search_NJsCP",
	"pickerSearch": "product-editor_picker-search_NJsCP",
	"picker-columns": "product-editor_picker-columns_NzvYv",
	"pickerColumns": "product-editor_picker-columns_NzvYv",
	"picker-section": "product-editor_picker-section_nJ-Fq",
	"pickerSection": "product-editor_picker-section_nJ-Fq",
	"picker-row": "product-editor_picker-row_PVFQj",
	"pickerRow": "product-editor_picker-row_PVFQj",
	"picker-actions": "product-editor_picker-actions_LpEhZ",
	"pickerActions": "product-editor_picker-actions_LpEhZ",
	"components": "product-editor_components_syNNw",
	"component": "product-editor_component_XebJC",
	"component-defaults": "product-editor_component-defaults_tUdUS",
	"componentDefaults": "product-editor_component-defaults_tUdUS",
	"actions": "product-editor_actions_IvEKH",
	"library-actions": "product-editor_library-actions_dugqB",
	"libraryActions": "product-editor_library-actions_dugqB",
	"library-action": "product-editor_library-action_26dDg",
	"libraryAction": "product-editor_library-action_26dDg",
	"add-symbol": "product-editor_add-symbol_xnmKz",
	"addSymbol": "product-editor_add-symbol_xnmKz",
	"contents": "product-editor_contents_nBHve",
	"hardware-summary": "product-editor_hardware-summary_zJcEU",
	"hardwareSummary": "product-editor_hardware-summary_zJcEU",
	"hardware-introduction": "product-editor_hardware-introduction_dQsgY",
	"hardwareIntroduction": "product-editor_hardware-introduction_dQsgY",
	"hardware-board": "product-editor_hardware-board_LUI0R",
	"hardwareBoard": "product-editor_hardware-board_LUI0R",
	"hardware-heading": "product-editor_hardware-heading_OFiMj",
	"hardwareHeading": "product-editor_hardware-heading_OFiMj",
	"added-components": "product-editor_added-components_oP0aD",
	"addedComponents": "product-editor_added-components_oP0aD"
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

/***/ "./src/components/product-editor/product-editor.css":
/*!**********************************************************!*\
  !*** ./src/components/product-editor/product-editor.css ***!
  \**********************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./product-editor.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=product-editor.7d3c58a3f682c0da40c4.js.map
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["microbit-dashboard"],{

/***/ "./src/components/microbit-dashboard/dashboard-window.jsx":
/*!****************************************************************!*\
  !*** ./src/components/microbit-dashboard/dashboard-window.jsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./microbit-dashboard.css */ "./src/components/microbit-dashboard/microbit-dashboard.css");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const DashboardWindow = _ref => {
  let {
    layout,
    panelAttribute,
    text,
    name,
    onClose,
    footer,
    children
  } = _ref;
  const {
    bounds,
    panelRef,
    headerProps,
    resizeProps
  } = layout;
  return /*#__PURE__*/react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    [panelAttribute]: true,
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].panel,
    style: bounds,
    ref: panelRef
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("header", _extends({
    className: "".concat(_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].header, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].header)
  }, headerProps, {
    title: text('move')
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, text('title')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].identity,
    title: name
  }, name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].headerButton,
    title: text('close'),
    "aria-label": text('close'),
    onClick: onClose
  }, "\xD7")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].grid
  }, children)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("footer", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].footer
  }, footer), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", _extends({
    type: "button",
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_3__["default"].resize
  }, resizeProps, {
    title: text('resize'),
    "aria-label": text('resize')
  }), "\u2194")), document.body);
};
DashboardWindow.propTypes = {
  layout: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object).isRequired,
  panelAttribute: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
  text: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  name: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  footer: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node).isRequired,
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DashboardWindow);

/***/ }),

/***/ "./src/components/microbit-dashboard/microbit-dashboard.jsx":
/*!******************************************************************!*\
  !*** ./src/components/microbit-dashboard/microbit-dashboard.jsx ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MicrobitDashboard: () => (/* binding */ MicrobitDashboard),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../hardware/artwork.cjs */ "./src/hardware/artwork.cjs");
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_microbit_dashboard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-microbit-dashboard */ "./src/lib/sardu-block-microbit-dashboard.js");
/* harmony import */ var _lib_use_sardu_block_dashboard_bounds__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/use-sardu-block-dashboard-bounds */ "./src/lib/use-sardu-block-dashboard-bounds.js");
/* harmony import */ var _lib_use_sardu_block_dashboard_snapshot__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/use-sardu-block-dashboard-snapshot */ "./src/lib/use-sardu-block-dashboard-snapshot.js");
/* harmony import */ var _dashboard_window_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dashboard-window.jsx */ "./src/components/microbit-dashboard/dashboard-window.jsx");
/* harmony import */ var _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./microbit-dashboard.css */ "./src/components/microbit-dashboard/microbit-dashboard.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.










const messages = {
  title: ['Micro:bit data', 'Dati Micro:bit'],
  close: ['Close panel', 'Chiudi pannello'],
  move: ['Drag the window. Double-click to restore the Stage area. Arrow keys move it.', 'Trascina la finestra. Doppio clic per ripristinare l’area Stage. Le frecce la spostano.'],
  resize: ['Resize the data window. Arrow keys change its size.', 'Ridimensiona la finestra dei dati. Le frecce cambiano le dimensioni.'],
  temperature: ['Board temperature', 'Temperatura scheda'],
  light: ['Light level', 'Luminosità'],
  sound: ['Sound level', 'Livello sonoro'],
  buttons: ['Button A / B', 'Pulsante A / B'],
  ab: ['Button A+B', 'Pulsante A+B'],
  touch: ['Touch logo', 'Touch logo'],
  free: ['free', 'libero'],
  pressed: ['pressed', 'premuto'],
  touched: ['touched', 'toccato'],
  longPressed: ['long press', 'pressione lunga'],
  acceleration: ['Acceleration', 'Accelerazione'],
  rotation: ['Tilt', 'Inclinazione'],
  magnetic: ['Magnetic field', 'Campo magnetico'],
  compass: ['Compass heading', 'Direzione bussola'],
  gesture: ['Last gesture', 'Ultimo gesto'],
  level: ['Level 0–255', 'Livello 0–255'],
  readCompass: ['Read compass', 'Leggi bussola'],
  compassHelp: ['Reads compass; the board may request calibration.', 'Legge la bussola; la scheda può richiedere calibrazione.'],
  compassPending: ['Reading; follow calibration on the board if requested.', 'Lettura in corso; segui la calibrazione sulla scheda se richiesta.'],
  compassError: ['Compass reading failed', 'Lettura bussola non completata'],
  compassReady: ['Heading read from the board', 'Direzione letta dalla scheda'],
  temperatureHelp: ['Temperature measured inside the board in degrees Celsius (°C); it may differ from the air temperature.', 'Temperatura misurata nella scheda in gradi Celsius (°C). Può essere diversa dalla temperatura dell’ambiente.'],
  lightHelp: ['Light reaching the LED display, on a relative scale from 0 (dark) to 255 (bright).', 'Luce che raggiunge il display LED, su una scala relativa da 0 (buio) a 255 (molta luce).'],
  soundHelp: ['Sound detected by the microphone on a relative scale from 0 to 255, without decibels.', 'Livello del suono rilevato dal microfono, su una scala relativa da 0 a 255, senza decibel.'],
  buttonsHelp: ['Shows whether A, B or both buttons are pressed.', 'Indica se il pulsante A, B o entrambi sono premuti.'],
  touchHelp: ['Shows whether the conductive logo is being touched.', 'Indica se si sta toccando il logo conduttivo.'],
  accelerationHelp: ['Acceleration describes changes in movement, and the sensor also detects gravity when the board is still. Measured on the X, Y and Z axes in milli-g (mg); 1000 mg equals about 9.81 m/s².', 'L’accelerazione descrive quanto cambia la velocità di movimento. Il sensore rileva anche la gravità quando la scheda è ferma. Si misura sui tre assi X, Y e Z in millesimi di g (mg); 1000 mg corrispondono a circa 9,81 m/s².'],
  rotationHelp: ['Measures how far the board is tilted about its two horizontal axes, in degrees (°).', 'Misura l’inclinazione della scheda intorno ai due assi orizzontali, in gradi (°).'],
  pitchHelp: ['Pitch is the forward or backward tilt of the board, measured in degrees (°).', 'Pitch è l’inclinazione della scheda in avanti o indietro, misurata in gradi (°).'],
  rollHelp: ['Roll is the sideways tilt of the board, measured in degrees (°).', 'Roll è l’inclinazione laterale della scheda, misurata in gradi (°).'],
  magneticHelp: ['Measures the magnetic field along the X, Y and Z axes in microtesla (µT), including the Earth’s field and nearby magnets.', 'Misura il campo magnetico lungo gli assi X, Y e Z in microtesla (µT), compresi il campo terrestre e quello di eventuali calamite vicine.'],
  compassDirectionHelp: ['Direction in degrees (°) clockwise from magnetic north. Calibration may be required.', 'Direzione in gradi (°) dal nord magnetico, in senso orario. Può richiedere la calibrazione.'],
  gestureHelp: ['Last movement recognized by the accelerometer, such as a shake or a tilt.', 'Ultimo movimento riconosciuto dall’accelerometro, ad esempio uno scuotimento o un’inclinazione.'],
  snapshot: ['Automatic Live readings', 'Letture Live automatiche'],
  readError: ['Update failed · last reading', 'Aggiornamento non riuscito · ultima lettura'],
  disconnected: ['Disconnected · last reading', 'Scollegato · ultima lettura'],
  SHAKE: ['Shaken', 'Scosso'],
  TILT_UP: ['Logo up', 'Logo verso alto'],
  TILT_DOWN: ['Logo down', 'Logo verso basso'],
  TILT_LEFT: ['Tilt left', 'Inclinato a sinistra'],
  TILT_RIGHT: ['Tilt right', 'Inclinato a destra'],
  FACE_UP: ['Screen up', 'Schermo in alto'],
  FACE_DOWN: ['Screen down', 'Schermo in basso'],
  FREEFALL: ['Free fall', 'Caduta libera'],
  G3: ['3 g', '3 g'],
  G6: ['6 g', '6 g'],
  G8: ['8 g', '8 g']
};
const number = value => Number.isFinite(value) ? Math.round(value * 10) / 10 : '—';
const axes = values => values.map((value, index) => "".concat(['X', 'Y', 'Z'][index], " ").concat(number(value))).join(' · ');
const MicrobitDashboard = _ref => {
  var _snapshot$transport, _snapshot$transport2;
  let {
    vm,
    intl,
    activeFamilyId,
    viewMode,
    visible
  } = _ref;
  const service = vm.runtime.sarduBlockMicrobitDashboard;
  const icons = _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artworkVariants['microbit-v2'] || _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_0__.artworkVariants['microbit-v1'] || {};
  const snapshot = (0,_lib_use_sardu_block_dashboard_snapshot__WEBPACK_IMPORTED_MODULE_5__["default"])(vm.runtime, service, _lib_sardu_block_microbit_dashboard__WEBPACK_IMPORTED_MODULE_3__.MICROBIT_DASHBOARD_EVENT, activeFamilyId, visible);
  const layout = (0,_lib_use_sardu_block_dashboard_bounds__WEBPACK_IMPORTED_MODULE_4__["default"])(vm, visible && (snapshot === null || snapshot === void 0 ? void 0 : snapshot.open), viewMode, activeFamilyId);
  const [compassState, setCompassState] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const text = key => intl.formatMessage({
    id: "gui.sarduBlock.microbitDashboard.".concat(key),
    defaultMessage: messages[key][String(vm.getLocale()).startsWith('it') ? 1 : 0]
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    setCompassState(null);
  }, [activeFamilyId]);
  if (!visible || !(snapshot !== null && snapshot !== void 0 && snapshot.open) || !layout.bounds) return null;
  const image = function image(src) {
    let className = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].icon;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: className,
      src: src,
      alt: "",
      draggable: false
    });
  };
  const card = function card(key, icon, value, detail) {
    let meter = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].card,
      key: key,
      title: text("".concat(key, "Help"))
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].heading
    }, image(icon), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label
    }, text(key))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].value
    }, value), detail ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].detail
    }, detail) : null, meter ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("progress", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].meter,
      max: 255,
      value: snapshot[key],
      "aria-label": text(key)
    }) : null);
  };
  const button = (src, label, pressed) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].buttonState
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].buttonIcon,
    src: src,
    alt: label,
    draggable: false
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].value, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].state)
  }, text(pressed ? 'pressed' : 'free')));
  const [pitch, roll, ...magnetic] = snapshot.motion;
  const readCompass = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* () {
      setCompassState('compassPending');
      try {
        yield service.readCompass(activeFamilyId);
        setCompassState(null);
      } catch (error) {
        console.warn('SARDU-Block Micro:bit dashboard compass', {
          familyId: activeFamilyId,
          error
        });
        setCompassState('compassError');
      }
    });
    return function readCompass() {
      return _ref2.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dashboard_window_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    layout: layout,
    panelAttribute: "data-sardu-block-microbit-dashboard",
    text: text,
    name: snapshot.name,
    onClose: () => service.close(activeFamilyId),
    footer: text(!snapshot.connected ? 'disconnected' : snapshot.readError ? 'readError' : 'snapshot')
  }, card('temperature', icons.temperatureIcon, "".concat(number(snapshot.temperature), " \xB0C")), card('light', icons.lightIcon, number(snapshot.light), text('level'), true), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].card,
    title: text('buttonsHelp')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].wide)
  }, text('buttons')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].buttons
  }, button(icons.aIcon, 'A', snapshot.a), button(icons.bIcon, 'B', snapshot.b), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].wide)
  }, text('ab')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].wide
  }, button(icons.abIcon, 'A+B', snapshot.a && snapshot.b)))), snapshot.logo !== null ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].card, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].center),
    title: text('touchHelp')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label
  }, text('touch')), image(icons.touchIcon, "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].icon, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].touchIcon)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].value, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].state)
  }, text(snapshot.logo))) : null, snapshot.sound !== null ? card('sound', icons.soundIcon, number(snapshot.sound), "".concat(text('level'), " \xB7 V2"), true) : null, card('acceleration', icons.accelerationIcon, "".concat(number(Math.round(Math.hypot(...snapshot.acceleration))), " mg"), axes(snapshot.acceleration)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].card,
    title: text('rotationHelp')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: "".concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].wide)
  }, text('rotation')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].buttons
  }, [['Pitch', icons.rotationIcon, pitch], ['Roll', icons.rollIcon, roll]].map(_ref3 => {
    let [label, icon, value] = _ref3;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].buttonState,
      key: label,
      title: text("".concat(label.toLowerCase(), "Help"))
    }, image(icon), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label
    }, label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].value
    }, number(value), "\xB0"));
  }))), card('magnetic', icons.magneticIcon, "".concat(number(Math.round(Math.hypot(...magnetic))), " \xB5T"), axes(magnetic)), !((_snapshot$transport = snapshot.transport) !== null && _snapshot$transport !== void 0 && (_snapshot$transport = _snapshot$transport.peripheral) !== null && _snapshot$transport !== void 0 && _snapshot$transport.compact) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].card,
    title: text('compassDirectionHelp')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].heading
  }, image(icons.compassIcon), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].label
  }, text('compass'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].value
  }, snapshot.compass !== null && snapshot.compass >= 0 ? "".concat(number(snapshot.compass), "\xB0") : '—'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].detail
  }, text(compassState || (snapshot.compass !== null ? 'compassReady' : 'compassHelp'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: "".concat(_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].controlButton, " ").concat(_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_8__["default"].compass),
    disabled: !snapshot.connected || compassState === 'compassPending',
    title: text('compassHelp'),
    onClick: readCompass
  }, text('readCompass'))) : null, !((_snapshot$transport2 = snapshot.transport) !== null && _snapshot$transport2 !== void 0 && (_snapshot$transport2 = _snapshot$transport2.peripheral) !== null && _snapshot$transport2 !== void 0 && _snapshot$transport2.compact) ? card('gesture', icons.gestureIcon, snapshot.gesture ? text(snapshot.gesture) : '—') : null);
};
MicrobitDashboard.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().object).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  activeFamilyId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  viewMode: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
  visible: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(MicrobitDashboard));

/***/ }),

/***/ "./src/lib/use-sardu-block-dashboard-bounds.js":
/*!*****************************************************!*\
  !*** ./src/lib/use-sardu-block-dashboard-bounds.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ useDashboardBounds)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _screen_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./screen-utils */ "./src/lib/screen-utils.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



/** A separate sensor window starts over the full Stage column and retains its own geometry. */
function useDashboardBounds(vm, visible, viewMode, familyId) {
  const panelRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    geometry = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(new Map()),
    base = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    gesture = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [placement, setPlacement] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const minimum = () => {
    const panel = panelRef.current;
    const height = selector => {
      var _panel$querySelector;
      return (panel === null || panel === void 0 || (_panel$querySelector = panel.querySelector(selector)) === null || _panel$querySelector === void 0 ? void 0 : _panel$querySelector.getBoundingClientRect().height) || 0;
    };
    return {
      width: base.current.width,
      height: height('header') + height('footer') + height('section')
    };
  };
  const fit = value => {
    var _document$querySelect;
    const area = base.current;
    if (!area) return value;
    const bottom = ((_document$querySelect = document.querySelector('[data-sardu-block-bottom-bar]')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.getBoundingClientRect().top) || window.innerHeight;
    const width = Math.min(value.width, window.innerWidth),
      height = Math.min(value.height, bottom - area.top);
    return {
      width,
      height,
      left: Math.max(0, Math.min(value.left, window.innerWidth - width)),
      top: Math.max(area.top, Math.min(value.top, bottom - height))
    };
  };
  const place = function place(value) {
    let manual = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
    const bounds = fit(value);
    if (manual) geometry.current.set(familyId, bounds);
    setPlacement(current => (current === null || current === void 0 ? void 0 : current.familyId) === familyId && Object.keys(bounds).every(key => bounds[key] === current.bounds[key]) ? current : {
      familyId,
      bounds
    });
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _vm$renderer;
    if (!visible) return undefined;
    const canvas = (_vm$renderer = vm.renderer) === null || _vm$renderer === void 0 ? void 0 : _vm$renderer.canvas;
    const column = canvas === null || canvas === void 0 ? void 0 : canvas.closest('#sardu-block-stage-pane');
    if (!column) return undefined;
    const viewport = canvas.closest('[data-sardu-block-stage-viewport]');
    const follow = () => {
      var _document$querySelect2;
      const rect = canvas.getBoundingClientRect(),
        outer = column.getBoundingClientRect();
      const host = column.parentElement.getBoundingClientRect();
      const area = viewport === null || viewport === void 0 ? void 0 : viewport.getBoundingClientRect();
      const surface = canvas.closest('[data-sardu-block-stage-surface]');
      const top = rect.height > 0 ? (area === null || area === void 0 ? void 0 : area.height) > 0 && viewMode === 'combined' ? area.top + (parseFloat(getComputedStyle(viewport).paddingTop) || 0) + (surface ? parseFloat(getComputedStyle(surface).borderTopWidth) || 0 : 0) : rect.top : outer.height ? outer.top : host.top;
      const bottom = ((_document$querySelect2 = document.querySelector('[data-sardu-block-bottom-bar]')) === null || _document$querySelect2 === void 0 ? void 0 : _document$querySelect2.getBoundingClientRect().top) || window.innerHeight;
      const width = Math.min(outer.width || (0,_screen_utils__WEBPACK_IMPORTED_MODULE_1__.getArduinoPanelWidth)(column.getAttribute('data-sardu-block-stage-size')), window.innerWidth);
      base.current = {
        left: outer.width ? outer.left : window.innerWidth - width,
        top,
        width,
        height: Math.max(0, Math.min(outer.height ? outer.top + outer.height : host.height ? host.top + host.height : bottom, bottom) - top)
      };
      place(geometry.current.get(familyId) || base.current, false);
    };
    const move = event => {
      const drag = gesture.current;
      if (!drag || drag.familyId !== familyId || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.x,
        dy = event.clientY - drag.y;
      place(drag.resize ? _objectSpread(_objectSpread({}, drag.bounds), {}, {
        width: Math.max(drag.minimum.width, drag.bounds.width + dx),
        height: Math.max(drag.minimum.height, drag.bounds.height + dy)
      }) : _objectSpread(_objectSpread({}, drag.bounds), {}, {
        left: drag.bounds.left + dx,
        top: drag.bounds.top + dy
      }));
    };
    const end = () => {
      gesture.current = null;
    };
    const observer = new ResizeObserver(follow);
    observer.observe(canvas);
    observer.observe(column);
    if (viewport) observer.observe(viewport);
    const bottomBar = document.querySelector('[data-sardu-block-bottom-bar]');
    if (bottomBar) observer.observe(bottomBar);
    follow();
    window.addEventListener('resize', follow);
    window.addEventListener('scroll', follow, true);
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerup', end, true);
    window.addEventListener('pointercancel', end, true);
    window.addEventListener('blur', end);
    return () => {
      end();
      observer.disconnect();
      window.removeEventListener('resize', follow);
      window.removeEventListener('scroll', follow, true);
      window.removeEventListener('pointermove', move, true);
      window.removeEventListener('pointerup', end, true);
      window.removeEventListener('pointercancel', end, true);
      window.removeEventListener('blur', end);
    };
  }, [vm, visible, viewMode, familyId]);
  const start = (event, resize) => {
    if (event.button !== 0 || !resize && event.target.closest('button')) return;
    if (!placement || !base.current) return;
    event.preventDefault();
    event.stopPropagation();
    gesture.current = {
      familyId,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      bounds: placement.bounds,
      resize,
      minimum: minimum()
    };
  };
  const reset = () => {
    if (base.current) {
      geometry.current.delete(familyId);
      place(base.current, false);
    }
  };
  const keyboard = (event, resize) => {
    if (event.target !== event.currentTarget || !placement) return;
    const directions = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    event.stopPropagation();
    const unit = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const [x, y] = direction.map(value => value * unit),
      bounds = placement.bounds,
      limits = minimum();
    place(resize ? _objectSpread(_objectSpread({}, bounds), {}, {
      width: Math.max(limits.width, bounds.width + x),
      height: Math.max(limits.height, bounds.height + y)
    }) : _objectSpread(_objectSpread({}, bounds), {}, {
      left: bounds.left + x,
      top: bounds.top + y
    }));
  };
  return {
    bounds: visible && (placement === null || placement === void 0 ? void 0 : placement.familyId) === familyId ? placement.bounds : null,
    panelRef,
    headerProps: {
      onPointerDown: event => start(event, false),
      onDoubleClick: event => {
        if (!event.target.closest('button')) reset();
      },
      onKeyDown: event => keyboard(event, false),
      tabIndex: 0
    },
    resizeProps: {
      onPointerDown: event => start(event, true),
      onKeyDown: event => keyboard(event, true)
    }
  };
}

/***/ }),

/***/ "./src/lib/use-sardu-block-dashboard-snapshot.js":
/*!*******************************************************!*\
  !*** ./src/lib/use-sardu-block-dashboard-snapshot.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ useDashboardSnapshot)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

function useDashboardSnapshot(runtime, service, event, activeFamilyId, visible) {
  const [snapshot, setSnapshot] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const show = Boolean(visible && (snapshot === null || snapshot === void 0 ? void 0 : snapshot.open));
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const update = () => {
      const next = service === null || service === void 0 ? void 0 : service.snapshots.get(activeFamilyId);
      setSnapshot(next ? _objectSpread({}, next) : null);
    };
    update();
    runtime.on(event, update);
    return () => runtime.removeListener(event, update);
  }, [runtime, service, event, activeFamilyId]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show || !service) return undefined;
    return service.watch(activeFamilyId);
  }, [service, activeFamilyId, show]);
  return snapshot;
}

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \**********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./connection-prompt.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/connection-prompt.css");
var ___CSS_LOADER_ICSS_IMPORT_1___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./hardware-operation-progress.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-operation-progress.css");
var ___CSS_LOADER_ICSS_IMPORT_2___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../controls/output-details.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/controls/output-details.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_1___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_2___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ .arduino-code-panel_live-guide-help_0uJYp {\r\n    -webkit-margin-start: .5em;\r\n            margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-optimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-suboptimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-even-less-good-value { background: #003366; } .arduino-code-panel_firmware-memory_QQNMD meter::-moz-meter-bar { background: #003366; } .arduino-code-panel_memory-meter_s61ho {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter,\r\n.arduino-code-panel_memory-meter_s61ho > svg {\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter { display: block; opacity: 0; } .arduino-code-panel_memory-meter_s61ho > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n} .arduino-code-panel_connection-prompt-backdrop_7f6og { } .arduino-code-panel_connection-prompt_7ftS2 { } .arduino-code-panel_arduino-connection-prompt_Exion { } .arduino-code-panel_arduino-connection-prompt-close_1CRVM { } .arduino-code-panel_connection-prompt-image_LEY\\+Q { } .arduino-code-panel_connection-prompt-content_gKBM4 { } .arduino-code-panel_connection-prompt-port_LVEwT { } .arduino-code-panel_connection-prompt-port-select_AeDr- { } .arduino-code-panel_connection-prompt-detected-version_nv6G0 { } .arduino-code-panel_connection-prompt-revision-warning_XInLA { } .arduino-code-panel_connection-prompt-actions_TrpBp { } .arduino-code-panel_connection-prompt-cancel_MFduj { } .arduino-code-panel_connection-prompt-confirm_CqiDF { } .arduino-code-panel_serial-connection-prompt_cq58D { } .arduino-code-panel_serial-connection-with-devices_swTWu { } .arduino-code-panel_usb-search-dialog_mQ4m9 { } .arduino-code-panel_usb-dialog-product-name_i2S\\+5 { } .arduino-code-panel_detected-usb-devices_IKzog { } .arduino-code-panel_detected-usb-port-choice_MALKE { } .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 42;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    border-radius: 0.5rem;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_output-details_WSQ30 {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-memory_QQNMD,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_live-status_8tquk {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    padding-inline: 0.5rem;\r\n} .arduino-code-panel_code-only_ZBwlh {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n} .arduino-code-panel_code-only_ZBwlh.arduino-code-panel_minimized_0S12P { flex: none; } .arduino-code-panel_full-column_GR7Wp {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: 510;\r\n    border-radius: 0;\r\n    resize: none;\r\n} .arduino-code-panel_minimized_0S12P {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n} .arduino-code-panel_minimized_0S12P > :not(.arduino-code-panel_header_fLHpj) {\r\n    display: none;\r\n} .arduino-code-panel_minimized_0S12P .arduino-code-panel_header_fLHpj {\r\n    cursor: pointer;\r\n} .arduino-code-panel_stage-full-screen_i0R5d:not(.arduino-code-panel_full-column_GR7Wp) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 5000;\r\n} .arduino-code-panel_header_fLHpj {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: #003366;\r\n    cursor: -webkit-grab;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n} .arduino-code-panel_horizontal-resize-handle_vUI3f {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n    touch-action: none;\r\n} .arduino-code-panel_dragging_ExKy2 {\r\n    cursor: -webkit-grabbing;\r\n    cursor: grabbing;\r\n} .arduino-code-panel_title_e9qeo {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"board\"],\r\n.arduino-code-panel_title_e9qeo [data-sardu-block-title-separator] { flex: none; white-space: pre; } .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] ~ .arduino-code-panel_information-button_BUgV2 {\r\n    align-self: flex-start;\r\n    -webkit-margin-before: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n            margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n} .arduino-code-panel_header-actions_MtxLq {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n} .arduino-code-panel_product-select_5iCf8 {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: -webkit-max-content;\r\n    width: -moz-max-content;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_product-select_5iCf8 option {\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n} .arduino-code-panel_header-button_vw1Rd {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n} .arduino-code-panel_header-button_vw1Rd:hover,\r\n.arduino-code-panel_header-button_vw1Rd:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n} .arduino-code-panel_header_fLHpj > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n} .arduino-code-panel_information-button_BUgV2 {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    -webkit-margin-start: 0.5em;\r\n            margin-inline-start: 0.5em;\r\n    -webkit-margin-end: auto;\r\n            margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n} .arduino-code-panel_controls_sbbVk {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_mode-select_zXYFp,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_confirmed-port_VMBnY,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_control-button_o0nAy {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n} .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n} @media (hover: hover) {\r\n    .arduino-code-panel_firmware-install-button_xZ\\+dX:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n} .arduino-code-panel_port-controls_yqnP7 {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n} .arduino-code-panel_microbit-offline-explanation_3M1Oe {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_mode-control_\\+3fQE {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 0 0 auto; } .arduino-code-panel_connection-summary_RcIkK {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n} .arduino-code-panel_connection-row_tHvSe {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_control-hint_SG0d7 { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: -webkit-min-content;\r\n    min-width: -moz-min-content;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { min-width: 0; white-space: normal; flex: 1; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; } .arduino-code-panel_connection-label_mD9Dq { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; } .arduino-code-panel_connection-label_mD9Dq.arduino-code-panel_microbit-device-name_eyndl {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_firmware-verification_tt1Ok {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n} .arduino-code-panel_connection-status_-HuwR {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n} .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connected\"] { background: #238636; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"checking\"],\r\n.arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connecting\"] { background: #b77900; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"error\"] { background: #737d88; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"compatible\"] { color: #238636; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"updateRequired\"] { color: #b77900; } .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n} .arduino-code-panel_live-controls_Za19A {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: contents;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK {\r\n    grid-column: 2;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n} .arduino-code-panel_header_fLHpj > .arduino-code-panel_arduino-header-title_DEHm9[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > .arduino-code-panel_information-button_BUgV2 {\r\n    margin-inline: 0;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    -webkit-margin-start: auto;\r\n            margin-inline-start: auto;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button *,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 { align-self: stretch; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n} .arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_control-hint_SG0d7,\r\n.arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { flex: 1; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK { flex-wrap: nowrap; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK {\r\n    display: block;\r\n    align-self: center;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-status_-HuwR {\r\n    -webkit-margin-end: 0.4rem;\r\n            margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq { display: inline; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_firmware-control_fxpgn {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient(hsla(0, 0%, 0%, 0.15), hsla(0, 0%, 0%, 0.15));\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_microbit-usb-explanation_N2W\\+\\+ { grid-column: 1 / -1; margin: 0; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n} .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n} .arduino-code-panel_firmware-control_fxpgn {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n} .arduino-code-panel_firmware-name_T\\+sFI {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n} [data-sardu-block-firmware-heading],\r\n.arduino-code-panel_firmware-control_fxpgn > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_firmware-control_fxpgn > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n} .arduino-code-panel_firmware-status_xDGXL {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n} .arduino-code-panel_firmware-ready_JCEL8 { background: #238636; } .arduino-code-panel_firmware-pending_o64GX { background: #8793a0; } .arduino-code-panel_firmware-unknown_PZXrk { background: #e49a12; } .arduino-code-panel_firmware-incompatible_H23IF { background: #c93838; } .arduino-code-panel_firmware-memory_QQNMD {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_firmware-memory-row_ogqke {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n} .arduino-code-panel_firmware-memory-row_ogqke > .arduino-code-panel_memory-meter_s61ho {\r\n    -webkit-margin-before: auto;\r\n            margin-block-start: auto;\r\n} .arduino-code-panel_firmware-memory_QQNMD > strong,\r\n.arduino-code-panel_firmware-memory_QQNMD > small,\r\n.arduino-code-panel_firmware-memory_QQNMD > span {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_control-hint_SG0d7 {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_standalone-actions_RGROD,\r\n.arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_standalone-actions_RGROD {\r\n    flex-wrap: wrap;\r\n} .arduino-code-panel_upload-options_S5sKz {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz > summary {\r\n    cursor: pointer;\r\n    width: -webkit-fit-content;\r\n    width: -moz-fit-content;\r\n    width: fit-content;\r\n} .arduino-code-panel_upload-options_S5sKz > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n} .arduino-code-panel_offline-controls_0N-4U {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    -webkit-padding-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n            padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_offline-controls_0N-4U button,\r\n.arduino-code-panel_offline-controls_0N-4U select,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; } .arduino-code-panel_offline-controls_0N-4U > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { width: auto; min-width: 0; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { width: 100%; max-width: none; flex: none; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD { display: contents; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { grid-row: 1; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { grid-row: 1; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH { grid-row: 2; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(1) { grid-row: 2; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(2) { grid-row: 3; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(3) { grid-row: 3; grid-column: 2; } .arduino-code-panel_live-connection-button_OkneE {\r\n    min-width: 7rem;\r\n} .arduino-code-panel_control-hint_SG0d7 button:disabled {\r\n    pointer-events: none;\r\n} .arduino-code-panel_firmware-memory-row_ogqke meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n} .arduino-code-panel_confirmed-port_VMBnY {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_port-select_bKbfC {\r\n    max-width: 12rem;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC {\r\n    text-align: center;\r\n    text-align-last: center;\r\n} .arduino-code-panel_control-button_o0nAy {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_control-button_o0nAy:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n} .arduino-code-panel_live-status_8tquk {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_live-guide_OB-rB {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n} .arduino-code-panel_live-guide_OB-rB ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n} .arduino-code-panel_live-guide_OB-rB li + li {\r\n    margin-top: 0.2rem;\r\n} .arduino-code-panel_step-complete_vLdfC {\r\n    font-weight: bold;\r\n} .arduino-code-panel_step-complete_vLdfC::marker {\r\n    color: #003366;\r\n} .arduino-code-panel_source-area_jNSYy {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n} .arduino-code-panel_private-firmware-message_DYvNe {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_code_fBsBk {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n} .arduino-code-panel_serial-monitor_bgeax {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n} .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n} .arduino-code-panel_hardware-details_sB68v {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_live-guide_OB-rB {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk {\r\n    padding-bottom: 0;\r\n} .arduino-code-panel_combined_2TWZD .arduino-code-panel_serial-monitor-open_cWTee {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n} .arduino-code-panel_live-output_WnDc9 {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n} .arduino-code-panel_live-output_WnDc9:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n} .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J > .arduino-code-panel_control-button_o0nAy { width: auto; flex: none; padding-inline: 0.35rem; } .arduino-code-panel_output-clear-button_ohx4O { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n} .arduino-code-panel_hardware-output-header_H9xZp { flex-wrap: wrap; } .arduino-code-panel_output-details_WSQ30 { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_output-toggle_Uy\\+61 {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 .arduino-code-panel_bottom-panel-tab-active_w7C8e {\r\n    border-bottom-color: #003366;\r\n} .arduino-code-panel_serial-monitor-actions_SfMpk {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT,\r\n.arduino-code-panel_serial-monitor-error_d-qKh {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT {\r\n    color: #003366;\r\n} .arduino-code-panel_serial-monitor-error_d-qKh {\r\n    color: #003366;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_serial-output_xqqW3 {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-output_xqqW3 {\r\n    max-height: none;\r\n} .arduino-code-panel_error_5aatN {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_live-status_8tquk {\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_live-status_8tquk,\r\n.arduino-code-panel_serial-monitor-header_hbX1J,\r\n.arduino-code-panel_serial-output_xqqW3,\r\n.arduino-code-panel_code_fBsBk,\r\n.arduino-code-panel_error_5aatN {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/z-index.css","webpack://./src/components/arduino-code-panel/arduino-code-panel.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;;;;CAIC,EAED,+CAA+C,EAIzB,wDAAwD,EACxD,iCAAiC,EAC1B,+CAA+C,EAIpD,2DAA2D,EAKnF,oEAAoE,EAEpC,wCAAwC,EAOxE,0DAA0D,EC3B1D;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,eAAe;IACf,SAAS;IACT,cAAc;IACd,uBAAuB;IACvB,aAAa;IACb,yDAAyD;IACzD,YAAY;AAChB,EAEA;IACI,WAAW;IACX,qBAAqB;AACzB,EAEA;IACI,mBAAmB;IACnB,yBAAyB;AAC7B,EAEA;;sFAE6D,mBAAmB,EAAE,EAClF,kEAAyC,mBAAmB,EAAE,EAE9D;IACI,cAAc;IACd,kBAAkB;IAClB,YAAY;IACZ,WAAW;AACf,EAEA;;IAEI,WAAW;AACf,EAEA,iDAAwB,cAAc,EAAE,UAAU,EAAE,EACpD;IACI,kBAAkB;IAClB,QAAQ;IACR,iBAAiB;IACjB,kBAAkB;IAClB,sBAAsB;IACtB,yBAAyB;IACzB,oBAAoB;IACpB,2BAA2B;AAC/B,EAEA,uDAAmG,EACnG,8CAAiF,EACjF,sDAAiG,EACjG,4DAA6G,EAC7G,qDAA6F,EAC7F,sDAAiG,EACjG,mDAA2F,EAC3F,0DAAyG,EACzG,+DAAmH,EACnH,+DAAmH,EACnH,sDAAiG,EACjG,qDAA+F,EAC/F,sDAAiG,EACjG,qDAA+F,EAC/F,2DAA2G,EAC3G,8CAAiF,EACjF,qDAA6F,EAC7F,iDAAuF,EACvF,qDAA+F,EAE/F;IACI,uCAAuC;IACvC,6CAA6C;IAC7C,8EAA8E;IAC9E,yCAAyC;IACzC,4DAA4D;IAC5D,kBAAkB;IAClB,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,WAAkC;IAClC,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,4BAA4B;IAC5B,iCAAiC;IACjC,iBAAiB;IACjB,gBAAgB;IAChB,YAAY;IACZ,uCAAuC;IACvC,qBAAqB;IACrB,kCAAqB;IACrB,8CAA8C;AAClD,EAEA;IACI,8CAA8C;IAC9C,2EAA2E;IAC3E,yCAAyC;AAC7C,EAEA;IACI,+CAA+C;AACnD,EAEA;;IAEI,+CAA+C;AACnD,EAEA;IACI,sBAAsB;AAC1B,EAEA;IACI,kBAAkB;IAClB,OAAO;IACP,aAAa;IACb,eAAe;IACf,gBAAgB;IAChB,SAAS;IACT,YAAY;IACZ,YAAY;AAChB,EAEA,yEAAuB,UAAU,EAAE,EAEnC;IACI,0BAA0B;IAC1B,0BAA0B;IAC1B,2BAA2B;IAC3B,YAAY;IACZ,aAAa;IACb,SAAS;IACT,eAAe;IACf,YAAuB;IACvB,gBAAgB;IAChB,YAAY;AAChB,EAEA;IACI,SAAS;IACT,SAAS;IACT,YAAY;IACZ,aAAa;IACb,kBAAkB;AACtB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,eAAe;AACnB,EAEA;IACI,eAAe;IACf,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,aAAuC;AAC3C,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,qDAAqD;IACrD,oDAAoD;IACpD,6BAAgB;IAChB,mBAAmB;IACnB,oBAAY;IAAZ,YAAY;IACZ,kBAAkB;IAClB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,kBAAkB;IAClB,QAAQ;IACR,cAAc;IACd,UAAU;IACV,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,aAAa;IACb,cAAc;IACd,WAAW;IACX,mBAAmB;IACnB,sBAAsB;IACtB,sBAAsB;IACtB,iBAAiB;IACjB,iBAAiB;IACjB,2BAA2B;IAC3B,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,wBAAgB;IAAhB,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,iBAAiB;IACjB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EACA;qEAC4C,UAAU,EAAE,gBAAgB,EAAE,EAC1E;IACI,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,cAAc;IACd,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;AACvB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,sBAAsB;IACtB,2FAAwF;YAAxF,wFAAwF;AAC5F,EAEA;IACI,aAAa;AACjB,EAEA;IACI,aAAa;IACb,UAAU;IACV,WAAW;AACf,EAEA;IACI,eAAe;IACf,cAAc;IACd,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,eAAe;IACf,YAAY;IACZ,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,mBAAmB;IACnB,6BAAgB;IAChB,2CAA2C;IAC3C,sBAAsB;AAC1B,EAEA;IACI,mBAAmB;IACnB,6BAAgB;AACpB,EAEA;IACI,aAAa;IACb,cAAc;IACd,UAAU;IACV,6BAAgB;IAChB,uBAAuB;IACvB,2CAA2C;IAC3C,sBAAsB;IACtB,eAAe;IACf,kBAAkB;IAClB,cAAc;AAClB,EAEA;;IAEI,qCAAqC;AACzC,EAEA;IACI,cAAc;AAClB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,uBAAuB;IACvB,UAAU;IACV,2BAA0B;YAA1B,0BAA0B;IAC1B,wBAAuB;YAAvB,uBAAuB;IACvB,kBAAkB;IAClB,oBAAoB;AACxB,EAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;IACX,eAAe;IACf,gDAAgD;IAChD,kCAAqB;IACrB,8CAA8C;IAC9C,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,gBAAgB;IAChB,sBAAsB;AAC1B,EAEA;;;;IAII,mEAAmE;IACnE,cAAc;IACd,kCAAqB;IACrB,yBAAyB;IACzB,sBAAsB;IACtB,iBAAiB;IACjB,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,YAAY;IACZ,eAAe;IACf,sBAAsB;IACtB,gBAAgB;AACpB,EAEA;;;;IAII,gEAAgE;AACpE,EAEA;IACI,iDAAiD;IACjD,yDAAyD;IACzD,qBAAqB;IACrB,cAAc;AAClB,EAEA;IACI;QACI,mBAAmB;IACvB;AACJ,EAEA;IACI,aAAa;IACb,eAAe;IACf,uBAAuB;IACvB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;AACxB,EAEA,iGAA8C,iBAAiB,EAAE,EACjE;;;IAGI,WAAW;IACX,YAAY;IACZ,eAAe;AACnB,EAEA;IACI,SAAS;IACT,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,aAAa;IACb,cAAc;IACd,WAAW;IACX,sBAAsB;IACtB,WAAW;AACf,EAEA,kFAA+B,cAAc,EAAE,EAE/C;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,eAAe;AACnB,EAEA;IACI,aAAa;IACb,oBAAoB;IACpB,WAAW;IACX,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,mBAAmB;IACnB,cAAc;IACd,mBAAmB;AACvB,EAEA,oFAAkC,cAAc,EAAE,WAAW,EAAE,SAAS,EAAE,aAAa,EAAE,oBAAoB,EAAE,EAC/G;IACI,WAAW;IACX,WAAW;IACX,8BAAsB;IAAtB,2BAAsB;IAAtB,sBAAsB;IACtB,0BAA0B;AAC9B,EACA,sIAA2D,YAAY,EAAE,mBAAmB,EAAE,OAAO,EAAE,EACvG,0FAAwC,cAAc,EAAE,WAAW,EAAE,YAAY,EAAE,SAAS,EAAE,2BAA2B,EAAE,EAE3H,6CAAoB,cAAc,EAAE,iBAAiB,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,cAAc,EAAE,mBAAmB,EAAE,EAEpI;IACI,eAAe;IACf,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,iBAAiB;IACjB,cAAc;AAClB,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,eAAe;IACf,iBAAiB;IACjB,yBAAyB;IACzB,kBAAkB;IAClB,mBAAmB;AACvB,EAEA,iFAAwD,mBAAmB,EAAE,EAC7E;kFACyD,mBAAmB,EAAE,EAC9E,6EAAoD,mBAAmB,EAAE,EACzE,oFAA2D,cAAc,EAAE,EAC3E,wFAA+D,cAAc,EAAE,EAE/E;;;IAGI,WAAW;IACX,cAAc;IACd,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,gDAAgD;IAChD,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,gDAAgD;AACpD,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,mBAAmB;AACvB,EAEA;;IAEI,iDAAiD;AACrD,EAEA;IACI,uEAAuE;IACvE,4EAA4E;AAChF,EAEA;;IAEI,mDAAmD;AACvD,EAEA;IACI,OAAO;IACP,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,cAAc;IACd,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,UAAU;IACV,0BAAyB;YAAzB,yBAAyB;AAC7B,EAEA;IACI,gEAAgE;AACpE,EAEA;;;IAGI,+CAA+C;AACnD,EAEA,oFAAkC,iBAAiB,EAAE,EAErD;;;;;IAKI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,WAAW;IACX,YAAY;IACZ,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA,qIAA0D,mBAAmB,EAAE,EAC/E;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,kBAAkB;IAClB,oBAAoB;IACpB,YAAY;AAChB,EACA;;IAEI,aAAa;IACb,YAAY;IACZ,WAAW;IACX,SAAS;AACb,EACA,mIAAwD,OAAO,EAAE,EACjE,uFAAqC,iBAAiB,EAAE,EACxD;IACI,cAAc;IACd,kBAAkB;AACtB,EACA;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,sBAAsB;AAC1B,EACA,qFAAmC,eAAe,EAAE,EACpD;IACI,YAAY;IACZ,eAAe;IACf,yDAAyD;AAC7D,EAEA;IACI,mBAAmB;IACnB,qBAAqB;IACrB,kFAAkF;IAClF,qBAAqB;IACrB;yFACqF;IACrF,QAAQ;AACZ,EAEA;uIAC0D,OAAO,EAAE,EAEnE,uDAA4B,mBAAmB,EAAE,SAAS,EAAE,EAE5D;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,iBAAiB;IACjB,YAAY;IACZ,YAAY;AAChB,EAEA;IACI,WAAW;IACX,cAAc;AAClB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,QAAQ;IACR,cAAc;IACd,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,2CAA2C;IAC3C,aAAa;IACb,oBAAoB;AACxB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;AACf,EAEA;;IAEI,yDAAyD;AAC7D,EAEA;IACI,cAAc;IACd,sBAAsB;AAC1B,EAEA;IACI,qBAAqB;IACrB,gBAAgB;IAChB,aAAa;IACb,cAAc;IACd,kBAAkB;IAClB,yBAAyB;AAC7B,EAEA,2CAAkB,mBAAmB,EAAE,EACvC,6CAAoB,mBAAmB,EAAE,EACzC,6CAAoB,mBAAmB,EAAE,EACzC,kDAAyB,mBAAmB,EAAE,EAE9C;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;IACpB,aAAa;IACb,cAAc;IACd,sBAAsB;IACtB,WAAW;IACX,gBAAgB;IAChB,0BAA0B;IAC1B,gBAAgB;IAChB,cAAc;IACd,8CAA8C;IAC9C,iBAAiB;IACjB,gBAAgB;IAChB,uBAAuB;IACvB,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;AACvB,EAEA;IACI,2BAAwB;YAAxB,wBAAwB;AAC5B,EAEA;;;IAGI,mBAAmB;AACvB,EAEA;IACI,oBAAoB;IACpB,cAAc;AAClB,EAEA;;IAEI,aAAa;IACb,cAAc;IACd,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,eAAe;AACnB,EAEA;IACI,yDAAyD;IACzD,oBAAoB;AACxB,EAEA;IACI,eAAe;IACf,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB,EAEA;IACI,eAAe;IACf,aAAa;AACjB,EAEA;IACI,6CAA6C;IAC7C,2CAA2C;IAC3C,wCAAwC;IACxC,aAAa;IACb,oBAAoB;IACpB,gDAAgD;IAChD,aAAa;IACb,iBAAiB;IACjB,uDAAuD;IACvD,gHAA+G;YAA/G,+GAA+G;IAC/G,gBAAgB;IAChB,iBAAiB;AACrB,EACA;;sFAEoC,yDAAyD,EAAE,gBAAgB,EAAE,EAEjH,uFAAqC,iBAAiB,EAAE,EACxD,qFAAkC,WAAW,EAAE,YAAY,EAAE,EAC7D;;sFAEoC,WAAW,EAAE,eAAe,EAAE,UAAU,EAAE,EAC9E,6HAAiD,OAAO,EAAE,EAC1D;IACI,WAAW;IACX,YAAY;IACZ,yDAAyD;IACzD,mBAAmB;IACnB,qBAAqB;AACzB,EACA;IACI,aAAa;IACb,mBAAmB;IACnB,gDAAgD;IAChD,aAAa;AACjB,EACA;IACI,8CAA8C;IAC9C,WAAW;IACX,mBAAmB;IACnB,0DAA0D;AAC9D,EAEA;IACI,yFAAyF;AAC7F,EACA,6HAA2E,iBAAiB,EAAE,EAC9F,wHAAqE,WAAW,EAAE,cAAc,EAAE,EAClG;yHACuE,WAAW,EAAE,cAAc,EAAE,EACpG,yHAAuE,WAAW,EAAE,cAAc,EAAE,EACpG,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAE9H;IACI,eAAe;AACnB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;AACpB,EAEA;;IAEI,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,eAAe;IACf,UAAU;IACV,cAAc;IACd,qBAAqB;IACrB,kEAAkE;AACtE,EAEA;IACI,sBAAsB;IACtB,cAAc;IACd,mBAAmB;IACnB,8CAA8C;IAC9C,kBAAkB;IAClB,cAAc;IACd,gBAAgB;IAChB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;IAChB,wBAAwB;IACxB,cAAc;IACd,oCAAoC;IACpC,8CAA8C;IAC9C,iBAAiB;IACjB,cAAc;IACd,gBAAgB;AACpB,EAEA;IACI,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,aAAa;IACb,OAAO;IACP,sBAAsB;IACtB,aAAa;AACjB,EAEA;IACI,OAAO;IACP,SAAS;IACT,gBAAgB;AACpB,EAEA;IACI,OAAO;IACP,aAAa;IACb,WAAW;IACX,gBAAgB;IAChB,YAAY;IACZ,cAAc;IACd,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;AACrB,EAEA;IACI,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,sBAAsB;IACtB,6BAA6B;IAC7B,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,kBAAkB;IAClB,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,cAAc;IACd,aAAa;IACb,gBAAgB;AACpB,EAEA;;;IAGI,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,iBAAiB;AACrB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,0BAA0B;IAC1B,eAAe;AACnB,EAEA;IACI,WAAW;IACX,YAAY;IACZ,0BAA0B;IAC1B,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,cAAc;IACd,aAAa;AACjB,EAEA;IACI,WAAW;IACX,aAAa;IACb,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,cAAc;IACd,iBAAiB;AACrB,EAEA,6FAA2C,WAAW,EAAE,UAAU,EAAE,uBAAuB,EAAE,EAC7F,gDAA+F,EAE/F;;IAEI,oBAAoB;IACpB,oBAAoB;IACpB,oBAAoB;AACxB,EAEA,mDAA0B,eAAe,EAAE,EAC3C,2CAAkF,EAClF;;IAEI,yDAAyD;AAC7D,EACA;IACI,aAAa;IACb,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,eAAe;AACnB,EAEA;IACI,aAAa;IACb,UAAU;IACV,YAAY;AAChB,EAEA;IACI,uBAAuB;IACvB,mBAAmB;IACnB,UAAU;IACV,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,oCAAoC;IACpC,eAAe;IACf,iBAAiB;AACrB,EAEA;IACI,4BAA4B;AAChC,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,iBAAiB;IACjB,YAAY;IACZ,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,YAAY;IACZ,kBAAkB;AACtB,EAEA;IACI,eAAe;IACf,cAAc;IACd,gBAAgB;IAChB,yBAAyB;IACzB,sBAAsB;AAC1B,EAEA;;IAEI,yBAAyB;IACzB,kBAAkB;AACtB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,cAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,WAAW;IACX,SAAS;IACT,aAAa;IACb,6BAA6B;IAC7B,eAAe;IACf,YAAY;IACZ,gBAAgB;IAChB,gBAAgB;IAChB,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;IACjB,cAAc;IACd,gBAAgB;IAChB,qBAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,SAAS;IACT,UAAU;IACV,iBAAiB;IACjB,cAAc;IACd,kCAAqB;IACrB,eAAe;IACf,gBAAgB;IAChB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;;;;;;;IAOI,+FAA+F;AACnG","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\r\n@import \"../../css/z-index.css\";\r\n\r\n.live-guide-help {\r\n    margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n}\r\n\r\n.firmware-memory meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-optimum-value,\r\n.firmware-memory meter::-webkit-meter-suboptimum-value,\r\n.firmware-memory meter::-webkit-meter-even-less-good-value { background: #003366; }\r\n.firmware-memory meter::-moz-meter-bar { background: #003366; }\r\n\r\n.memory-meter {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter,\r\n.memory-meter > svg {\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter { display: block; opacity: 0; }\r\n.memory-meter > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n}\r\n\r\n.connection-prompt-backdrop { composes: connection-prompt-backdrop from \"./connection-prompt.css\"; }\r\n.connection-prompt { composes: connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt { composes: arduino-connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt-close { composes: arduino-connection-prompt-close from \"./connection-prompt.css\"; }\r\n.connection-prompt-image { composes: connection-prompt-image from \"./connection-prompt.css\"; }\r\n.connection-prompt-content { composes: connection-prompt-content from \"./connection-prompt.css\"; }\r\n.connection-prompt-port { composes: connection-prompt-port from \"./connection-prompt.css\"; }\r\n.connection-prompt-port-select { composes: connection-prompt-port-select from \"./connection-prompt.css\"; }\r\n.connection-prompt-detected-version { composes: connection-prompt-detected-version from \"./connection-prompt.css\"; }\r\n.connection-prompt-revision-warning { composes: connection-prompt-revision-warning from \"./connection-prompt.css\"; }\r\n.connection-prompt-actions { composes: connection-prompt-actions from \"./connection-prompt.css\"; }\r\n.connection-prompt-cancel { composes: connection-prompt-cancel from \"./connection-prompt.css\"; }\r\n.connection-prompt-confirm { composes: connection-prompt-confirm from \"./connection-prompt.css\"; }\r\n.serial-connection-prompt { composes: serial-connection-prompt from \"./connection-prompt.css\"; }\r\n.serial-connection-with-devices { composes: serial-connection-with-devices from \"./connection-prompt.css\"; }\r\n.usb-search-dialog { composes: usb-search-dialog from \"./connection-prompt.css\"; }\r\n.usb-dialog-product-name { composes: usb-dialog-product-name from \"./connection-prompt.css\"; }\r\n.detected-usb-devices { composes: detected-usb-devices from \"./connection-prompt.css\"; }\r\n.detected-usb-port-choice { composes: detected-usb-port-choice from \"./connection-prompt.css\"; }\r\n\r\n.panel {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-extension-button;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid $ui-black-transparent;\r\n    border-radius: 0.5rem;\r\n    background: $ui-white;\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .output-details {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-memory,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .live-status {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-install-button {\r\n    padding-inline: 0.5rem;\r\n}\r\n\r\n.code-only {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n}\r\n\r\n.code-only.minimized { flex: none; }\r\n\r\n.full-column {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: $z-index-modal;\r\n    border-radius: 0;\r\n    resize: none;\r\n}\r\n\r\n.minimized {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n}\r\n\r\n.minimized > :not(.header) {\r\n    display: none;\r\n}\r\n\r\n.minimized .header {\r\n    cursor: pointer;\r\n}\r\n\r\n.stage-full-screen:not(.full-column) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-stage-wrapper-overlay;\r\n}\r\n\r\n.header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: $ui-white;\r\n    background: #003366;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    user-select: none;\r\n}\r\n\r\n.horizontal-resize-handle {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    user-select: none;\r\n    touch-action: none;\r\n}\r\n\r\n.dragging {\r\n    cursor: grabbing;\r\n}\r\n\r\n.title {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.title[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n.title [data-sardu-block-title-part=\"board\"],\r\n.title [data-sardu-block-title-separator] { flex: none; white-space: pre; }\r\n.title [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] ~ .information-button {\r\n    align-self: flex-start;\r\n    margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n}\r\n\r\n.header-actions {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n}\r\n\r\n.product-select {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: $ui-white;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.product-select option {\r\n    background: #003366;\r\n    color: $ui-white;\r\n}\r\n\r\n.header-button {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: $ui-white;\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n}\r\n\r\n.header-button:hover,\r\n.header-button:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n}\r\n\r\n.header > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n}\r\n\r\n.information-button {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    margin-inline-start: 0.5em;\r\n    margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n}\r\n\r\n.controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: $ui-white;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mode-select,\r\n.port-select,\r\n.confirmed-port,\r\n.control-button {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: $ui-white;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel .mode-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .confirmed-port,\r\n[data-sardu-block-button-rows=\"3\"] .panel .control-button {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n}\r\n\r\n.firmware-install-button {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n}\r\n\r\n@media (hover: hover) {\r\n    .firmware-install-button:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n}\r\n\r\n.port-controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n}\r\n\r\n.microbit-offline-controls {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n}\r\n\r\n.microbit-offline-controls > .port-controls { display: contents; }\r\n.microbit-offline-controls .mode-control,\r\n.microbit-offline-controls .mode-select,\r\n.microbit-offline-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n}\r\n\r\n.microbit-offline-explanation {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.mode-control {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.mode-control > .mode-select { flex: 0 0 auto; }\r\n\r\n.connection-summary {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n}\r\n\r\n.connection-row {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.connection-row > .control-hint { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; }\r\n.connection-row > .live-install-action {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n}\r\n.connection-row > .live-install-action > .control-button { min-width: 0; white-space: normal; flex: 1; }\r\n.connection-row > .connection-summary { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; }\r\n\r\n.connection-label { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; }\r\n\r\n.connection-label.microbit-device-name {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.firmware-verification {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n}\r\n\r\n.connection-status {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n}\r\n\r\n.connection-status[data-connection-state=\"connected\"] { background: #238636; }\r\n.connection-status[data-connection-state=\"checking\"],\r\n.connection-status[data-connection-state=\"connecting\"] { background: #b77900; }\r\n.connection-status[data-connection-state=\"error\"] { background: #737d88; }\r\n.firmware-verification[data-firmware-state=\"compatible\"] { color: #238636; }\r\n.firmware-verification[data-firmware-state=\"updateRequired\"] { color: #b77900; }\r\n\r\n.mode-select,\r\n.port-select,\r\n.control-button {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n}\r\n\r\n.live-controls {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row {\r\n    display: contents;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-summary {\r\n    grid-column: 2;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-actions {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel],\r\n.panel[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n}\r\n\r\n.header > .arduino-header-title[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.arduino-header-title > .information-button {\r\n    margin-inline: 0;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    margin-inline-start: auto;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel[data-sardu-block-arduino-panel] .arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button *,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n.live-controls > .port-controls { display: contents; }\r\n\r\n.live-controls .mode-control,\r\n.live-controls .mode-select,\r\n.live-controls .port-select,\r\n.live-controls .confirmed-port,\r\n.live-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n.live-controls > .connection-row > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row > .live-install-action { align-self: stretch; }\r\n.live-controls > .connection-row > .connection-actions {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n}\r\n.connection-actions > .control-hint,\r\n.connection-actions > .live-install-action {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n}\r\n.live-controls .live-install-action > .control-button { flex: 1; }\r\n.live-controls .connection-summary { flex-wrap: nowrap; }\r\n.live-controls .connection-summary {\r\n    display: block;\r\n    align-self: center;\r\n}\r\n.live-controls .connection-status {\r\n    margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n}\r\n.live-controls .connection-label { display: inline; }\r\n.live-controls .connection-label {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.live-controls > .firmware-control {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient($ui-black-transparent, $ui-black-transparent);\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n}\r\n\r\n.live-controls .mode-control > .mode-select,\r\n.microbit-offline-controls .mode-control > .mode-select { flex: 1; }\r\n\r\n.microbit-usb-explanation { grid-column: 1 / -1; margin: 0; }\r\n\r\n.live-controls > .live-actions {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n}\r\n\r\n.live-install-action {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n}\r\n\r\n.live-install-action > .control-button {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.live-controls > .live-actions > .control-button {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n}\r\n\r\n.firmware-control {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid $ui-black-transparent;\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n}\r\n\r\n.firmware-name {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n}\r\n\r\n[data-sardu-block-firmware-heading],\r\n.firmware-control > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.firmware-control > .control-button {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n}\r\n\r\n.firmware-status {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n}\r\n\r\n.firmware-ready { background: #238636; }\r\n.firmware-pending { background: #8793a0; }\r\n.firmware-unknown { background: #e49a12; }\r\n.firmware-incompatible { background: #c93838; }\r\n\r\n.firmware-memory {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.firmware-memory-row {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n}\r\n\r\n.firmware-memory-row > .memory-meter {\r\n    margin-block-start: auto;\r\n}\r\n\r\n.firmware-memory > strong,\r\n.firmware-memory > small,\r\n.firmware-memory > span {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.control-hint {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.standalone-actions,\r\n.live-actions {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.standalone-actions {\r\n    flex-wrap: wrap;\r\n}\r\n\r\n.upload-options {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n}\r\n\r\n.upload-options > summary {\r\n    cursor: pointer;\r\n    width: fit-content;\r\n}\r\n\r\n.upload-options > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.upload-options select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n}\r\n\r\n.offline-controls {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n.offline-controls button,\r\n.offline-controls select,\r\n.offline-controls .confirmed-port { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; }\r\n\r\n.offline-controls > .port-controls { display: contents; }\r\n.offline-controls .mode-control { width: auto; min-width: 0; }\r\n.offline-controls .mode-select,\r\n.offline-controls .port-select,\r\n.offline-controls .confirmed-port { width: 100%; max-width: none; flex: none; }\r\n.offline-controls .mode-control > .mode-select { flex: 1; }\r\n.offline-controls .refresh-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n.offline-controls .standalone-actions {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n}\r\n.offline-controls .standalone-actions > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n}\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions { display: contents; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .mode-control { grid-row: 1; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .confirmed-port { grid-row: 1; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .refresh-button { grid-row: 2; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(1) { grid-row: 2; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(2) { grid-row: 3; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(3) { grid-row: 3; grid-column: 2; }\r\n\r\n.live-connection-button {\r\n    min-width: 7rem;\r\n}\r\n\r\n.control-hint button:disabled {\r\n    pointer-events: none;\r\n}\r\n\r\n.firmware-memory-row meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n}\r\n\r\n.confirmed-port {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.port-select {\r\n    max-width: 12rem;\r\n}\r\n\r\n.mode-select,\r\n.port-select {\r\n    text-align: center;\r\n    text-align-last: center;\r\n}\r\n\r\n.control-button {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n\r\n.control-button:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n}\r\n\r\n.live-status {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.live-guide {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n}\r\n\r\n.live-guide ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n}\r\n\r\n.live-guide li + li {\r\n    margin-top: 0.2rem;\r\n}\r\n\r\n.step-complete {\r\n    font-weight: bold;\r\n}\r\n\r\n.step-complete::marker {\r\n    color: #003366;\r\n}\r\n\r\n.source-area {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n}\r\n\r\n.private-firmware-message {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .code {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n}\r\n\r\n.serial-monitor {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n}\r\n\r\n.serial-monitor-open {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n}\r\n\r\n.hardware-details {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n}\r\n\r\n.hardware-details > .controls,\r\n.hardware-details > .firmware-memory,\r\n.hardware-details > .live-guide {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n\r\n.hardware-details > .controls {\r\n    padding-bottom: 0;\r\n}\r\n\r\n.combined .serial-monitor-open {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n}\r\n\r\n.live-output {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n}\r\n\r\n.live-output:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n}\r\n\r\n.live-output .serial-monitor-open {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n}\r\n\r\n.serial-monitor-header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n}\r\n\r\n.serial-monitor-header > .control-button { width: auto; flex: none; padding-inline: 0.35rem; }\r\n.output-clear-button { composes: output-clear-button from \"./hardware-operation-progress.css\"; }\r\n\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n}\r\n\r\n.hardware-output-header { flex-wrap: wrap; }\r\n.output-details { composes: output-details from \"../controls/output-details.css\"; }\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n.output-toggle {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.bottom-panel-tabs {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n}\r\n\r\n.bottom-panel-tabs button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n}\r\n\r\n.bottom-panel-tabs .bottom-panel-tab-active {\r\n    border-bottom-color: #003366;\r\n}\r\n\r\n.serial-monitor-actions {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n}\r\n\r\n.serial-monitor-baud {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-baud select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.serial-monitor-hint,\r\n.serial-monitor-error {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-hint {\r\n    color: #003366;\r\n}\r\n\r\n.serial-monitor-error {\r\n    color: $sardu-primary;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .serial-output {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .live-output .serial-output {\r\n    max-height: none;\r\n}\r\n\r\n.error {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: $ui-white;\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    user-select: text;\r\n}\r\n\r\n.live-status {\r\n    user-select: text;\r\n}\r\n\r\n.controls,\r\n.firmware-memory,\r\n.live-status,\r\n.serial-monitor-header,\r\n.serial-output,\r\n.code,\r\n.error {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"live-guide-help": "arduino-code-panel_live-guide-help_0uJYp",
	"liveGuideHelp": "arduino-code-panel_live-guide-help_0uJYp",
	"firmware-memory": "arduino-code-panel_firmware-memory_QQNMD",
	"firmwareMemory": "arduino-code-panel_firmware-memory_QQNMD",
	"memory-meter": "arduino-code-panel_memory-meter_s61ho",
	"memoryMeter": "arduino-code-panel_memory-meter_s61ho",
	"connection-prompt-backdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connectionPromptBackdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connection-prompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"connectionPrompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"arduino-connection-prompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduinoConnectionPrompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduino-connection-prompt-close": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"arduinoConnectionPromptClose": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"connection-prompt-image": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connectionPromptImage": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connection-prompt-content": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connectionPromptContent": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connection-prompt-port": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connectionPromptPort": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connection-prompt-port-select": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connectionPromptPortSelect": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connection-prompt-detected-version": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connectionPromptDetectedVersion": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connection-prompt-revision-warning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connectionPromptRevisionWarning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connection-prompt-actions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connectionPromptActions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connection-prompt-cancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connectionPromptCancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connection-prompt-confirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"connectionPromptConfirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"serial-connection-prompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serialConnectionPrompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serial-connection-with-devices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"serialConnectionWithDevices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"usb-search-dialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usbSearchDialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usb-dialog-product-name": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"usbDialogProductName": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"detected-usb-devices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detectedUsbDevices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detected-usb-port-choice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"detectedUsbPortChoice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"panel": "arduino-code-panel_panel_umDjg",
	"output-details": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"outputDetails": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"live-status": "arduino-code-panel_live-status_8tquk",
	"liveStatus": "arduino-code-panel_live-status_8tquk",
	"firmware-install-button": "arduino-code-panel_firmware-install-button_xZ+dX",
	"firmwareInstallButton": "arduino-code-panel_firmware-install-button_xZ+dX",
	"code-only": "arduino-code-panel_code-only_ZBwlh",
	"codeOnly": "arduino-code-panel_code-only_ZBwlh",
	"minimized": "arduino-code-panel_minimized_0S12P",
	"full-column": "arduino-code-panel_full-column_GR7Wp",
	"fullColumn": "arduino-code-panel_full-column_GR7Wp",
	"header": "arduino-code-panel_header_fLHpj",
	"stage-full-screen": "arduino-code-panel_stage-full-screen_i0R5d",
	"stageFullScreen": "arduino-code-panel_stage-full-screen_i0R5d",
	"horizontal-resize-handle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"horizontalResizeHandle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"dragging": "arduino-code-panel_dragging_ExKy2",
	"title": "arduino-code-panel_title_e9qeo",
	"information-button": "arduino-code-panel_information-button_BUgV2",
	"informationButton": "arduino-code-panel_information-button_BUgV2",
	"header-actions": "arduino-code-panel_header-actions_MtxLq",
	"headerActions": "arduino-code-panel_header-actions_MtxLq",
	"product-select": "arduino-code-panel_product-select_5iCf8",
	"productSelect": "arduino-code-panel_product-select_5iCf8",
	"header-button": "arduino-code-panel_header-button_vw1Rd",
	"headerButton": "arduino-code-panel_header-button_vw1Rd",
	"controls": "arduino-code-panel_controls_sbbVk",
	"mode-select": "arduino-code-panel_mode-select_zXYFp",
	"modeSelect": "arduino-code-panel_mode-select_zXYFp",
	"port-select": "arduino-code-panel_port-select_bKbfC",
	"portSelect": "arduino-code-panel_port-select_bKbfC",
	"confirmed-port": "arduino-code-panel_confirmed-port_VMBnY",
	"confirmedPort": "arduino-code-panel_confirmed-port_VMBnY",
	"control-button": "arduino-code-panel_control-button_o0nAy",
	"controlButton": "arduino-code-panel_control-button_o0nAy",
	"port-controls": "arduino-code-panel_port-controls_yqnP7",
	"portControls": "arduino-code-panel_port-controls_yqnP7",
	"microbit-offline-controls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"microbitOfflineControls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"mode-control": "arduino-code-panel_mode-control_+3fQE",
	"modeControl": "arduino-code-panel_mode-control_+3fQE",
	"microbit-offline-explanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"microbitOfflineExplanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"connection-summary": "arduino-code-panel_connection-summary_RcIkK",
	"connectionSummary": "arduino-code-panel_connection-summary_RcIkK",
	"connection-row": "arduino-code-panel_connection-row_tHvSe",
	"connectionRow": "arduino-code-panel_connection-row_tHvSe",
	"control-hint": "arduino-code-panel_control-hint_SG0d7",
	"controlHint": "arduino-code-panel_control-hint_SG0d7",
	"live-install-action": "arduino-code-panel_live-install-action_ZI153",
	"liveInstallAction": "arduino-code-panel_live-install-action_ZI153",
	"connection-label": "arduino-code-panel_connection-label_mD9Dq",
	"connectionLabel": "arduino-code-panel_connection-label_mD9Dq",
	"microbit-device-name": "arduino-code-panel_microbit-device-name_eyndl",
	"microbitDeviceName": "arduino-code-panel_microbit-device-name_eyndl",
	"firmware-verification": "arduino-code-panel_firmware-verification_tt1Ok",
	"firmwareVerification": "arduino-code-panel_firmware-verification_tt1Ok",
	"connection-status": "arduino-code-panel_connection-status_-HuwR",
	"connectionStatus": "arduino-code-panel_connection-status_-HuwR",
	"live-controls": "arduino-code-panel_live-controls_Za19A",
	"liveControls": "arduino-code-panel_live-controls_Za19A",
	"connection-actions": "arduino-code-panel_connection-actions_IAnse",
	"connectionActions": "arduino-code-panel_connection-actions_IAnse",
	"arduino-header-title": "arduino-code-panel_arduino-header-title_DEHm9",
	"arduinoHeaderTitle": "arduino-code-panel_arduino-header-title_DEHm9",
	"firmware-control": "arduino-code-panel_firmware-control_fxpgn",
	"firmwareControl": "arduino-code-panel_firmware-control_fxpgn",
	"microbit-usb-explanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"microbitUsbExplanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"live-actions": "arduino-code-panel_live-actions_5hvzp",
	"liveActions": "arduino-code-panel_live-actions_5hvzp",
	"firmware-name": "arduino-code-panel_firmware-name_T+sFI",
	"firmwareName": "arduino-code-panel_firmware-name_T+sFI",
	"firmware-status": "arduino-code-panel_firmware-status_xDGXL",
	"firmwareStatus": "arduino-code-panel_firmware-status_xDGXL",
	"firmware-ready": "arduino-code-panel_firmware-ready_JCEL8",
	"firmwareReady": "arduino-code-panel_firmware-ready_JCEL8",
	"firmware-pending": "arduino-code-panel_firmware-pending_o64GX",
	"firmwarePending": "arduino-code-panel_firmware-pending_o64GX",
	"firmware-unknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmwareUnknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmware-incompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmwareIncompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmware-memory-row": "arduino-code-panel_firmware-memory-row_ogqke",
	"firmwareMemoryRow": "arduino-code-panel_firmware-memory-row_ogqke",
	"standalone-actions": "arduino-code-panel_standalone-actions_RGROD",
	"standaloneActions": "arduino-code-panel_standalone-actions_RGROD",
	"upload-options": "arduino-code-panel_upload-options_S5sKz",
	"uploadOptions": "arduino-code-panel_upload-options_S5sKz",
	"offline-controls": "arduino-code-panel_offline-controls_0N-4U",
	"offlineControls": "arduino-code-panel_offline-controls_0N-4U",
	"refresh-button": "arduino-code-panel_refresh-button_FMIHH",
	"refreshButton": "arduino-code-panel_refresh-button_FMIHH",
	"live-connection-button": "arduino-code-panel_live-connection-button_OkneE",
	"liveConnectionButton": "arduino-code-panel_live-connection-button_OkneE",
	"live-guide": "arduino-code-panel_live-guide_OB-rB",
	"liveGuide": "arduino-code-panel_live-guide_OB-rB",
	"step-complete": "arduino-code-panel_step-complete_vLdfC",
	"stepComplete": "arduino-code-panel_step-complete_vLdfC",
	"source-area": "arduino-code-panel_source-area_jNSYy",
	"sourceArea": "arduino-code-panel_source-area_jNSYy",
	"private-firmware-message": "arduino-code-panel_private-firmware-message_DYvNe",
	"privateFirmwareMessage": "arduino-code-panel_private-firmware-message_DYvNe",
	"code": "arduino-code-panel_code_fBsBk",
	"serial-monitor": "arduino-code-panel_serial-monitor_bgeax",
	"serialMonitor": "arduino-code-panel_serial-monitor_bgeax",
	"serial-monitor-open": "arduino-code-panel_serial-monitor-open_cWTee",
	"serialMonitorOpen": "arduino-code-panel_serial-monitor-open_cWTee",
	"hardware-details": "arduino-code-panel_hardware-details_sB68v",
	"hardwareDetails": "arduino-code-panel_hardware-details_sB68v",
	"combined": "arduino-code-panel_combined_2TWZD",
	"live-output": "arduino-code-panel_live-output_WnDc9",
	"liveOutput": "arduino-code-panel_live-output_WnDc9",
	"serial-monitor-header": "arduino-code-panel_serial-monitor-header_hbX1J",
	"serialMonitorHeader": "arduino-code-panel_serial-monitor-header_hbX1J",
	"output-clear-button": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"outputClearButton": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"hardware-output-header": "arduino-code-panel_hardware-output-header_H9xZp",
	"hardwareOutputHeader": "arduino-code-panel_hardware-output-header_H9xZp",
	"output-toggle": "arduino-code-panel_output-toggle_Uy+61",
	"outputToggle": "arduino-code-panel_output-toggle_Uy+61",
	"bottom-panel-tabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottomPanelTabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottom-panel-tab-active": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"bottomPanelTabActive": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"serial-monitor-actions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serialMonitorActions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serial-monitor-baud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serialMonitorBaud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serial-monitor-hint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serialMonitorHint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serial-monitor-error": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serialMonitorError": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serial-output": "arduino-code-panel_serial-output_xqqW3",
	"serialOutput": "arduino-code-panel_serial-output_xqqW3",
	"error": "arduino-code-panel_error_5aatN"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/microbit-dashboard/microbit-dashboard.css":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/microbit-dashboard/microbit-dashboard.css ***!
  \**********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ .microbit-dashboard_panel_nmrUL {\n    position: fixed;\n    display: flex;\n    flex-direction: column;\n    box-sizing: border-box;\n    z-index: 480;\n    overflow: hidden;\n    color: #003366;\n    background: hsla(0, 100%, 100%, 1);\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    --sardu-block-panel-header-inset: 0.7rem;\n} .microbit-dashboard_panel_nmrUL * { box-sizing: border-box; } .microbit-dashboard_header_SMlZL { cursor: move; touch-action: none; flex-wrap: wrap; } .microbit-dashboard_header_SMlZL > strong { min-width: 0; overflow-wrap: anywhere; } .microbit-dashboard_identity_VAK9Y { min-width: 0; font-size: 0.875rem; overflow-wrap: anywhere; } .microbit-dashboard_body_XxknI { flex: 1; min-height: 0; overflow: auto; padding: 0.5rem; } .microbit-dashboard_grid_6FBt6 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; } .microbit-dashboard_card_-JskJ { min-width: 0; padding: 0.5rem; border: 1px solid hsla(0, 0%, 0%, 0.15); border-radius: 0.25rem; } .microbit-dashboard_heading_gYVSx { display: flex; align-items: center; flex-wrap: wrap; gap: 0.5rem; min-width: 0; } .microbit-dashboard_icon_4E9S8 { width: 5.6rem; height: 2rem; object-fit: contain; flex: none; max-width: 100%; } .microbit-dashboard_label_HvBEY { font-size: 0.875rem; line-height: 1.2rem; font-weight: bold; overflow-wrap: anywhere; } .microbit-dashboard_value_hsilz { font-size: 1.35rem; line-height: 1.6rem; font-weight: bold; margin-top: 0.35rem; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; } .microbit-dashboard_detail_VSyZy { font-size: 0.875rem; line-height: 1.25rem; margin-top: 0.25rem; overflow-wrap: anywhere; } .microbit-dashboard_meter_Rf3YP { display: block; width: 100%; height: 0.4rem; margin-top: 0.4rem; accent-color: #003366; } .microbit-dashboard_center_BdE4m { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; } .microbit-dashboard_buttons_iAI4G { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; } .microbit-dashboard_wide_1S9hW { grid-column: 1 / -1; text-align: center; } .microbit-dashboard_button-state_2Jnyj { display: flex; flex-direction: column; align-items: center; min-width: 0; gap: 0.25rem; text-align: center; } .microbit-dashboard_button-icon_PIvcH { width: 4rem; height: 3rem; object-fit: contain; max-width: 100%; } .microbit-dashboard_touch-icon_e5I5m { height: auto; aspect-ratio: 288 / 180; } .microbit-dashboard_state_tIIk0 { margin-top: 0; } .microbit-dashboard_footer_LMzZy { flex: none; padding: 0.5rem; padding-right: 2rem; border-top: 1px solid hsla(0, 0%, 0%, 0.15); font-size: 0.75rem; line-height: 1rem; } .microbit-dashboard_compass_q2y3F { margin-top: 0.35rem; max-width: 100%; white-space: normal; } .microbit-dashboard_resize_78P5s { position: absolute; right: 0; bottom: 0; width: 1.75em; height: 1.75em;\n    padding: 0; color: #fff; background: #003366; border: 1px solid #fff;\n    border-radius: 0.25rem; font-family: inherit; cursor: nwse-resize; touch-action: none; } .microbit-dashboard_resize_78P5s:hover { color: #CCCC66; }\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/z-index.css","webpack://./src/components/microbit-dashboard/microbit-dashboard.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;;;;CAIC,EAED,+CAA+C,EAIzB,wDAAwD,EACxD,iCAAiC,EAC1B,+CAA+C,EAIpD,2DAA2D,EAKnF,oEAAoE,EAEpC,wCAAwC,EAOxE,0DAA0D,EC3B1D;IACI,eAAe;IACf,aAAa;IACb,sBAAsB;IACtB,sBAAsB;IACtB,YAAsB;IACtB,gBAAgB;IAChB,cAAc;IACd,kCAAqB;IACrB,uCAAuC;IACvC,qBAAqB;IACrB,wCAAwC;AAC5C,EACA,oCAAW,sBAAsB,EAAE,EACnC,mCAAU,YAAY,EAAE,kBAAkB,EAAE,eAAe,EAAE,EAC7D,4CAAmB,YAAY,EAAE,uBAAuB,EAAE,EAC1D,qCAAY,YAAY,EAAE,mBAAmB,EAAE,uBAAuB,EAAE,EACxE,iCAAQ,OAAO,EAAE,aAAa,EAAE,cAAc,EAAE,eAAe,EAAE,EACjE,iCAAQ,aAAa,EAAE,gDAAgD,EAAE,WAAW,EAAE,EACtF,iCAAQ,YAAY,EAAE,eAAe,EAAE,uCAAuC,EAAE,sBAAsB,EAAE,EACxG,oCAAW,aAAa,EAAE,mBAAmB,EAAE,eAAe,EAAE,WAAW,EAAE,YAAY,EAAE,EAC3F,iCAAQ,aAAa,EAAE,YAAY,EAAE,mBAAmB,EAAE,UAAU,EAAE,eAAe,EAAE,EACvF,kCAAS,mBAAmB,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,uBAAuB,EAAE,EAC/F,kCAAS,kBAAkB,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,mBAAmB,EAAE,kCAAkC,EAAE,uBAAuB,EAAE,EACvJ,mCAAU,mBAAmB,EAAE,oBAAoB,EAAE,mBAAmB,EAAE,uBAAuB,EAAE,EACnG,kCAAS,cAAc,EAAE,WAAW,EAAE,cAAc,EAAE,kBAAkB,EAAE,qBAAqB,EAAE,EACjG,mCAAU,aAAa,EAAE,sBAAsB,EAAE,mBAAmB,EAAE,kBAAkB,EAAE,WAAW,EAAE,EACvG,oCAAW,aAAa,EAAE,gDAAgD,EAAE,WAAW,EAAE,EACzF,iCAAQ,mBAAmB,EAAE,kBAAkB,EAAE,EACjD,yCAAgB,aAAa,EAAE,sBAAsB,EAAE,mBAAmB,EAAE,YAAY,EAAE,YAAY,EAAE,kBAAkB,EAAE,EAC5H,wCAAe,WAAW,EAAE,YAAY,EAAE,mBAAmB,EAAE,eAAe,EAAE,EAChF,uCAAc,YAAY,EAAE,uBAAuB,EAAE,EACrD,kCAAS,aAAa,EAAE,EACxB,mCAAU,UAAU,EAAE,eAAe,EAAE,mBAAmB,EAAE,2CAA2C,EAAE,kBAAkB,EAAE,iBAAiB,EAAE,EAChJ,oCAAW,mBAAmB,EAAE,eAAe,EAAE,mBAAmB,EAAE,EACtE,mCAAU,kBAAkB,EAAE,QAAQ,EAAE,SAAS,EAAE,aAAa,EAAE,cAAc;IAC5E,UAAU,EAAE,WAAW,EAAE,mBAAmB,EAAE,sBAAsB;IACpE,sBAAsB,EAAE,oBAAoB,EAAE,mBAAmB,EAAE,kBAAkB,EAAE,EAC3F,yCAAgB,cAAc,EAAE","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\n@import \"../../css/z-index.css\";\n\n.panel {\n    position: fixed;\n    display: flex;\n    flex-direction: column;\n    box-sizing: border-box;\n    z-index: $z-index-card;\n    overflow: hidden;\n    color: #003366;\n    background: $ui-white;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 0.5rem;\n    --sardu-block-panel-header-inset: 0.7rem;\n}\n.panel * { box-sizing: border-box; }\n.header { cursor: move; touch-action: none; flex-wrap: wrap; }\n.header > strong { min-width: 0; overflow-wrap: anywhere; }\n.identity { min-width: 0; font-size: 0.875rem; overflow-wrap: anywhere; }\n.body { flex: 1; min-height: 0; overflow: auto; padding: 0.5rem; }\n.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }\n.card { min-width: 0; padding: 0.5rem; border: 1px solid $ui-black-transparent; border-radius: 0.25rem; }\n.heading { display: flex; align-items: center; flex-wrap: wrap; gap: 0.5rem; min-width: 0; }\n.icon { width: 5.6rem; height: 2rem; object-fit: contain; flex: none; max-width: 100%; }\n.label { font-size: 0.875rem; line-height: 1.2rem; font-weight: bold; overflow-wrap: anywhere; }\n.value { font-size: 1.35rem; line-height: 1.6rem; font-weight: bold; margin-top: 0.35rem; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }\n.detail { font-size: 0.875rem; line-height: 1.25rem; margin-top: 0.25rem; overflow-wrap: anywhere; }\n.meter { display: block; width: 100%; height: 0.4rem; margin-top: 0.4rem; accent-color: #003366; }\n.center { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; }\n.buttons { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }\n.wide { grid-column: 1 / -1; text-align: center; }\n.button-state { display: flex; flex-direction: column; align-items: center; min-width: 0; gap: 0.25rem; text-align: center; }\n.button-icon { width: 4rem; height: 3rem; object-fit: contain; max-width: 100%; }\n.touch-icon { height: auto; aspect-ratio: 288 / 180; }\n.state { margin-top: 0; }\n.footer { flex: none; padding: 0.5rem; padding-right: 2rem; border-top: 1px solid $ui-black-transparent; font-size: 0.75rem; line-height: 1rem; }\n.compass { margin-top: 0.35rem; max-width: 100%; white-space: normal; }\n.resize { position: absolute; right: 0; bottom: 0; width: 1.75em; height: 1.75em;\n    padding: 0; color: #fff; background: #003366; border: 1px solid #fff;\n    border-radius: 0.25rem; font-family: inherit; cursor: nwse-resize; touch-action: none; }\n.resize:hover { color: #CCCC66; }\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"panel": "microbit-dashboard_panel_nmrUL",
	"header": "microbit-dashboard_header_SMlZL",
	"identity": "microbit-dashboard_identity_VAK9Y",
	"body": "microbit-dashboard_body_XxknI",
	"grid": "microbit-dashboard_grid_6FBt6",
	"card": "microbit-dashboard_card_-JskJ",
	"heading": "microbit-dashboard_heading_gYVSx",
	"icon": "microbit-dashboard_icon_4E9S8",
	"label": "microbit-dashboard_label_HvBEY",
	"value": "microbit-dashboard_value_hsilz",
	"detail": "microbit-dashboard_detail_VSyZy",
	"meter": "microbit-dashboard_meter_Rf3YP",
	"center": "microbit-dashboard_center_BdE4m",
	"buttons": "microbit-dashboard_buttons_iAI4G",
	"wide": "microbit-dashboard_wide_1S9hW",
	"button-state": "microbit-dashboard_button-state_2Jnyj",
	"buttonState": "microbit-dashboard_button-state_2Jnyj",
	"button-icon": "microbit-dashboard_button-icon_PIvcH",
	"buttonIcon": "microbit-dashboard_button-icon_PIvcH",
	"touch-icon": "microbit-dashboard_touch-icon_e5I5m",
	"touchIcon": "microbit-dashboard_touch-icon_e5I5m",
	"state": "microbit-dashboard_state_tIIk0",
	"footer": "microbit-dashboard_footer_LMzZy",
	"compass": "microbit-dashboard_compass_q2y3F",
	"resize": "microbit-dashboard_resize_78P5s"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/arduino-code-panel/arduino-code-panel.css":
/*!******************************************************************!*\
  !*** ./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \******************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./arduino-code-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/microbit-dashboard/microbit-dashboard.css":
/*!******************************************************************!*\
  !*** ./src/components/microbit-dashboard/microbit-dashboard.css ***!
  \******************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./microbit-dashboard.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/microbit-dashboard/microbit-dashboard.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_microbit_dashboard_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=microbit-dashboard.148488668b4ad7629cbb.js.map
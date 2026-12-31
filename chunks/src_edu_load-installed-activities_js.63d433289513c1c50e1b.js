(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["src_edu_load-installed-activities_js"],{

/***/ "./src/edu/edu-outcome.jsx":
/*!*********************************!*\
  !*** ./src/edu/edu-outcome.jsx ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EduOutcome),
/* harmony export */   eduPraise: () => (/* binding */ eduPraise)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./edu-outcome.css */ "./src/edu/edu-outcome.css");





const eduPraise = (0,react_intl__WEBPACK_IMPORTED_MODULE_1__.defineMessages)({
  5: {
    "id": "gui.edu.outcome.bravissimo",
    "defaultMessage": "Bravissimo"
  },
  3: {
    "id": "gui.edu.outcome.bravo",
    "defaultMessage": "Bravo"
  },
  1: {
    "id": "gui.edu.outcome.bravino",
    "defaultMessage": "Bravino"
  },
  0: {
    "id": "gui.edu.outcome.retryPraise",
    "defaultMessage": "Ripensaci un poco"
  }
});
function EduOutcome(_ref) {
  let {
    resultKey,
    points = 5,
    headline,
    details,
    children,
    onNext,
    onRetry
  } = _ref;
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const dialog = ref.current;
    if (resultKey == null) {
      if (dialog.open) dialog.close();
    } else if (!dialog.open) dialog.showModal();
  }, [resultKey]);
  const action = callback => {
    ref.current.close();
    callback === null || callback === void 0 || callback();
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dialog", {
    className: _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__["default"].dialog,
    ref: ref,
    "aria-labelledby": "sardu-edu-outcome-title"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__["default"].content
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", {
    id: "sardu-edu-outcome-title",
    className: _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__["default"].headline
  }, headline || /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, eduPraise[points])), details && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    className: _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__["default"].details
  }, details), children, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _edu_outcome_css__WEBPACK_IMPORTED_MODULE_3__["default"].actions
  }, onNext && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => action(onNext)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.outcome.next",
    defaultMessage: "Vai avanti"
  })), onRetry && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => action(onRetry)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.outcome.retry",
    defaultMessage: "Riprova"
  })), !onNext && !onRetry && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => action()
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.outcome.close",
    defaultMessage: "Chiudi"
  })))));
}
EduOutcome.propTypes = {
  resultKey: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_4___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object)]),
  points: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
  headline: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  details: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  onNext: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRetry: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func)
};

/***/ }),

/***/ "./src/edu/edu-rules-example.jsx":
/*!***************************************!*\
  !*** ./src/edu/edu-rules-example.jsx ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EduRulesExample)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _edu_rules_example_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./edu-rules-example.css */ "./src/edu/edu-rules-example.css");





function EduRulesExample(_ref) {
  let {
    children
  } = _ref;
  const [show, setShow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (show === false) return null;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _edu_rules_example_css__WEBPACK_IMPORTED_MODULE_3__["default"].example
  }, show ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, children, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => setShow(null)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.example.close",
    defaultMessage: "Chiudi simulazione"
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.example.prompt",
    defaultMessage: "Vuoi vedere un esempio?"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _edu_rules_example_css__WEBPACK_IMPORTED_MODULE_3__["default"].choices
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => setShow(true)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.example.yes",
    defaultMessage: "S\xEC"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_2__["default"].controlButton,
    onClick: () => setShow(false)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.edu.example.no",
    defaultMessage: "No"
  })))));
}
EduRulesExample.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node).isRequired
};

/***/ }),

/***/ "./src/edu/load-installed-activities.js":
/*!**********************************************!*\
  !*** ./src/edu/load-installed-activities.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ loadInstalledActivities),
/* harmony export */   readInstalledActivityCards: () => (/* binding */ readInstalledActivityCards)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! format-message */ "./node_modules/format-message/index.js");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(format_message__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _activity_registry__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./activity-registry */ "./src/edu/activity-registry.js");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./preferences */ "./src/edu/preferences.js");
/* harmony import */ var _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./edu-outcome.jsx */ "./src/edu/edu-outcome.jsx");
/* harmony import */ var _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./edu-rules-example.jsx */ "./src/edu/edu-rules-example.jsx");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/sardu-block-game-events */ "./src/lib/sardu-block-game-events.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/sardu-block-script-overlap */ "./src/lib/sardu-block-script-overlap.js");
/* harmony import */ var _lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/sardu-block-project-file */ "./src/lib/sardu-block-project-file.js");
/* harmony import */ var _components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../components/context-menu/context-menu.jsx */ "./src/components/context-menu/context-menu.jsx");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../components/arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }














const modulePath = /^[A-Z][0-9A-Za-z]*\/[A-Z][0-9A-Za-z]*$/;
const host = Object.freeze({
  React: react__WEBPACK_IMPORTED_MODULE_0__,
  PropTypes: (prop_types__WEBPACK_IMPORTED_MODULE_13___default()),
  ReactIntl: react_intl__WEBPACK_IMPORTED_MODULE_1__,
  formatMessage: (format_message__WEBPACK_IMPORTED_MODULE_2___default()),
  Preferences: _preferences__WEBPACK_IMPORTED_MODULE_4__,
  Outcome: _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_5__,
  RulesExample: _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_6__,
  GameEvents: _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_7__,
  Dialogs: _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_8__,
  ScriptPlacement: _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_9__,
  ProjectFile: _lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__,
  ContextMenu: _components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_11__,
  controlStyles: _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__["default"]
});
const readJSON = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(function* (path) {
    const response = yield fetch(path, {
      cache: 'no-store'
    });
    if (!response.ok) throw new Error("Risorsa Edu non disponibile: ".concat(path));
    return response.json();
  });
  return function readJSON(_x) {
    return _ref.apply(this, arguments);
  };
}();
const loadActivity = path => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  const finish = callback => {
    var _window$SarduEduActiv;
    const activity = (_window$SarduEduActiv = window.SarduEduActivity) === null || _window$SarduEduActiv === void 0 ? void 0 : _window$SarduEduActiv.default;
    delete window.SarduEduActivity;
    script.remove();
    callback(activity);
  };
  // Download concurrently, but execute in insertion order. Each script publishes to the same global.
  script.async = false;
  script.src = path;
  script.onload = () => finish(activity => {
    if (activity) resolve(activity);else reject(new Error('Modulo senza punto di ingresso'));
  });
  script.onerror = () => finish(() => reject(new Error('Impossibile leggere il modulo')));
  document.head.appendChild(script);
});
const readActivityManifest = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(function (_ref3) {
    let {
      directory,
      manifest
    } = _ref3;
    return function* () {
      const location = "./edu/".concat(directory);
      try {
        const activityManifest = manifest !== null && manifest !== void 0 ? manifest : yield readJSON("".concat(location, "/manifest.json"));
        if (!activityManifest || activityManifest.versione !== 1 || typeof activityManifest.id !== 'string') {
          throw new Error('Manifest Edu non valido');
        }
        return {
          directory,
          location,
          manifest: activityManifest
        };
      } catch (error) {
        console.warn('SARDU-Block Edu: modulo ignorato', directory, error);
        return null;
      }
    }();
  });
  return function readActivityManifest(_x2) {
    return _ref2.apply(this, arguments);
  };
}();
const readActivityEntry = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(function (_ref5) {
    let {
      directory,
      location,
      manifest
    } = _ref5;
    return function* () {
      try {
        const activity = yield loadActivity("".concat(location, "/activity.js"));
        return ["./".concat(directory, "/activity.jsx"), _objectSpread(_objectSpread({}, activity), manifest)];
      } catch (error) {
        console.warn('SARDU-Block Edu: modulo ignorato', directory, error);
        return null;
      }
    }();
  });
  return function readActivityEntry(_x3) {
    return _ref4.apply(this, arguments);
  };
}();
let catalogPromise;
const pendingActivities = new Map();
const loadedEntries = new Map();
const readCatalog = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(function* () {
    window.SarduEduHost = host;
    try {
      const catalog = yield readJSON('./edu/modules.json');
      if (!Array.isArray(catalog)) throw new Error('Catalogo Edu non valido');
      const directories = new Map();
      for (const item of catalog) {
        // Desktop discovers installed modules at runtime and publishes their directory names.
        const entry = typeof item === 'string' ? {
          directory: item
        } : item;
        const directory = entry === null || entry === void 0 ? void 0 : entry.directory;
        if (typeof directory === 'string' && modulePath.test(directory) && !directories.has(directory)) {
          directories.set(directory, entry);
        }
      }
      return (yield Promise.all(Array.from(directories.values(), readActivityManifest))).filter(Boolean);
    } catch (error) {
      console.warn('SARDU-Block Edu: catalogo non disponibile', error);
      return null;
    }
  });
  return function readCatalog() {
    return _ref6.apply(this, arguments);
  };
}();
const installedManifests = /*#__PURE__*/function () {
  var _ref7 = _asyncToGenerator(function* () {
    if (!catalogPromise) catalogPromise = readCatalog();
    const request = catalogPromise;
    const manifests = yield request;
    if (!manifests && catalogPromise === request) catalogPromise = null;
    return manifests || [];
  });
  return function installedManifests() {
    return _ref7.apply(this, arguments);
  };
}();
const catalogCard = _ref8 => {
  var _manifest$title, _manifest$description;
  let {
    manifest,
    location
  } = _ref8;
  if (!((_manifest$title = manifest.title) !== null && _manifest$title !== void 0 && _manifest$title.id) || !manifest.title.defaultMessage || !((_manifest$description = manifest.description) !== null && _manifest$description !== void 0 && _manifest$description.id) || !manifest.description.defaultMessage || !Number.isSafeInteger(manifest.catalogOrder) || !/^icon\.(svg|png)$/.test(manifest.icon)) return null;
  return _objectSpread(_objectSpread({}, manifest), {}, {
    iconURL: "".concat(location, "/").concat(manifest.icon)
  });
};
function readInstalledActivityCards() {
  return _readInstalledActivityCards.apply(this, arguments);
}
function _readInstalledActivityCards() {
  _readInstalledActivityCards = _asyncToGenerator(function* () {
    const manifests = yield installedManifests();
    const cards = manifests.map(catalogCard);
    // Older installed activities only expose their card through the executable entry.
    const legacy = new Set(manifests.filter((_, index) => !cards[index]).map(_ref9 => {
      let {
        manifest
      } = _ref9;
      return manifest.id;
    }));
    if (legacy.size) yield loadInstalledActivities(legacy);
    return cards.filter(Boolean);
  });
  return _readInstalledActivityCards.apply(this, arguments);
}
function loadInstalledActivities(_x4) {
  return _loadInstalledActivities.apply(this, arguments);
}
function _loadInstalledActivities() {
  _loadInstalledActivities = _asyncToGenerator(function* (ids) {
    if ([...ids].every(_activity_registry__WEBPACK_IMPORTED_MODULE_3__.getActivity)) return;
    const manifests = yield installedManifests();
    yield Promise.all(manifests.filter(entry => ids.has(entry.manifest.id)).map(entry => {
      if ((0,_activity_registry__WEBPACK_IMPORTED_MODULE_3__.getActivity)(entry.manifest.id)) return null;
      if (!pendingActivities.has(entry.directory)) {
        const pending = readActivityEntry(entry).then(activity => {
          if (!activity) return;
          loadedEntries.set(activity[0], activity[1]);
          (0,_activity_registry__WEBPACK_IMPORTED_MODULE_3__.registerInstalledActivities)([...loadedEntries]);
        }).finally(() => pendingActivities.delete(entry.directory));
        pendingActivities.set(entry.directory, pending);
      }
      return pendingActivities.get(entry.directory);
    }));
  });
  return _loadInstalledActivities.apply(this, arguments);
}

/***/ }),

/***/ "./src/edu/preferences.js":
/*!********************************!*\
  !*** ./src/edu/preferences.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   eduFileAccess: () => (/* binding */ eduFileAccess),
/* harmony export */   parseEduJson: () => (/* binding */ parseEduJson),
/* harmony export */   readEduRules: () => (/* binding */ readEduRules),
/* harmony export */   serializeEduJson: () => (/* binding */ serializeEduJson)
/* harmony export */ });
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
const parseEduJson = text => JSON.parse(text.replace(/^\uFEFF/, ''));
const eduFileAccess = location => ({
  available: () => {
    var _window$sarduBlockDes;
    return Boolean((_window$sarduBlockDes = window.sarduBlockDesktop) === null || _window$sarduBlockDes === void 0 ? void 0 : _window$sarduBlockDes.edu);
  },
  read: kind => {
    var _window$sarduBlockDes2;
    return (_window$sarduBlockDes2 = window.sarduBlockDesktop) === null || _window$sarduBlockDes2 === void 0 || (_window$sarduBlockDes2 = _window$sarduBlockDes2.edu) === null || _window$sarduBlockDes2 === void 0 ? void 0 : _window$sarduBlockDes2.read(location, kind);
  },
  save: text => window.sarduBlockDesktop.edu.save(location, text),
  importFile: () => window.sarduBlockDesktop.edu.importFile(),
  openDirectory: rules => window.sarduBlockDesktop.edu.openDirectory(location, rules)
});
const readEduRules = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(function* (files, bundledPath) {
    var _files$read;
    const local = yield (_files$read = files.read('rules')) === null || _files$read === void 0 ? void 0 : _files$read.catch(() => null);
    if (local !== null && local !== void 0 && local.trim()) return local;
    const response = yield fetch(bundledPath);
    if (!response.ok) throw new Error('Regole.txt');
    return response.text();
  });
  return function readEduRules(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
const serializeEduJson = document => "".concat(JSON.stringify(document, null, 2), "\n");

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
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ .arduino-code-panel_live-guide-help_0uJYp {\r\n    -webkit-margin-start: .5em;\r\n            margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-optimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-suboptimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-even-less-good-value { background: #003366; } .arduino-code-panel_firmware-memory_QQNMD meter::-moz-meter-bar { background: #003366; } .arduino-code-panel_memory-meter_s61ho {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter,\r\n.arduino-code-panel_memory-meter_s61ho > svg {\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter { display: block; opacity: 0; } .arduino-code-panel_memory-meter_s61ho > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n} .arduino-code-panel_connection-prompt-backdrop_7f6og { } .arduino-code-panel_connection-prompt_7ftS2 { } .arduino-code-panel_arduino-connection-prompt_Exion { } .arduino-code-panel_arduino-connection-prompt-close_1CRVM { } .arduino-code-panel_connection-prompt-image_LEY\\+Q { } .arduino-code-panel_connection-prompt-content_gKBM4 { } .arduino-code-panel_connection-prompt-port_LVEwT { } .arduino-code-panel_connection-prompt-port-select_AeDr- { } .arduino-code-panel_connection-prompt-detected-version_nv6G0 { } .arduino-code-panel_connection-prompt-revision-warning_XInLA { } .arduino-code-panel_connection-prompt-actions_TrpBp { } .arduino-code-panel_connection-prompt-cancel_MFduj { } .arduino-code-panel_connection-prompt-confirm_CqiDF { } .arduino-code-panel_serial-connection-prompt_cq58D { } .arduino-code-panel_serial-connection-with-devices_swTWu { } .arduino-code-panel_usb-search-dialog_mQ4m9 { } .arduino-code-panel_usb-dialog-product-name_i2S\\+5 { } .arduino-code-panel_detected-usb-devices_IKzog { } .arduino-code-panel_detected-usb-port-choice_MALKE { } .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 42;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    border-radius: 0.5rem;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_output-details_WSQ30 {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-memory_QQNMD,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_live-status_8tquk {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    padding-inline: 0.5rem;\r\n} .arduino-code-panel_code-only_ZBwlh {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n} .arduino-code-panel_code-only_ZBwlh.arduino-code-panel_minimized_0S12P { flex: none; } .arduino-code-panel_full-column_GR7Wp {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: 510;\r\n    border-radius: 0;\r\n    resize: none;\r\n} .arduino-code-panel_minimized_0S12P {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n} .arduino-code-panel_minimized_0S12P > :not(.arduino-code-panel_header_fLHpj) {\r\n    display: none;\r\n} .arduino-code-panel_minimized_0S12P .arduino-code-panel_header_fLHpj {\r\n    cursor: pointer;\r\n} .arduino-code-panel_stage-full-screen_i0R5d:not(.arduino-code-panel_full-column_GR7Wp) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 5000;\r\n} .arduino-code-panel_header_fLHpj {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: #003366;\r\n    cursor: -webkit-grab;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n} .arduino-code-panel_horizontal-resize-handle_vUI3f {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n    touch-action: none;\r\n} .arduino-code-panel_dragging_ExKy2 {\r\n    cursor: -webkit-grabbing;\r\n    cursor: grabbing;\r\n} .arduino-code-panel_title_e9qeo {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"board\"],\r\n.arduino-code-panel_title_e9qeo [data-sardu-block-title-separator] { flex: none; white-space: pre; } .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] ~ .arduino-code-panel_information-button_BUgV2 {\r\n    align-self: flex-start;\r\n    -webkit-margin-before: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n            margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n} .arduino-code-panel_header-actions_MtxLq {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n} .arduino-code-panel_product-select_5iCf8 {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: -webkit-max-content;\r\n    width: -moz-max-content;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_product-select_5iCf8 option {\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n} .arduino-code-panel_header-button_vw1Rd {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n} .arduino-code-panel_header-button_vw1Rd:hover,\r\n.arduino-code-panel_header-button_vw1Rd:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n} .arduino-code-panel_header_fLHpj > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n} .arduino-code-panel_information-button_BUgV2 {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    -webkit-margin-start: 0.5em;\r\n            margin-inline-start: 0.5em;\r\n    -webkit-margin-end: auto;\r\n            margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n} .arduino-code-panel_controls_sbbVk {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_mode-select_zXYFp,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_confirmed-port_VMBnY,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_control-button_o0nAy {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n} .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n} @media (hover: hover) {\r\n    .arduino-code-panel_firmware-install-button_xZ\\+dX:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n} .arduino-code-panel_port-controls_yqnP7 {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n} .arduino-code-panel_microbit-offline-explanation_3M1Oe {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_mode-control_\\+3fQE {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 0 0 auto; } .arduino-code-panel_connection-summary_RcIkK {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n} .arduino-code-panel_connection-row_tHvSe {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_control-hint_SG0d7 { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: -webkit-min-content;\r\n    min-width: -moz-min-content;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { min-width: 0; white-space: normal; flex: 1; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; } .arduino-code-panel_connection-label_mD9Dq { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; } .arduino-code-panel_connection-label_mD9Dq.arduino-code-panel_microbit-device-name_eyndl {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_firmware-verification_tt1Ok {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n} .arduino-code-panel_connection-status_-HuwR {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n} .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connected\"] { background: #238636; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"checking\"],\r\n.arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connecting\"] { background: #b77900; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"error\"] { background: #737d88; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"compatible\"] { color: #238636; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"updateRequired\"] { color: #b77900; } .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n} .arduino-code-panel_live-controls_Za19A {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: contents;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK {\r\n    grid-column: 2;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n} .arduino-code-panel_header_fLHpj > .arduino-code-panel_arduino-header-title_DEHm9[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > .arduino-code-panel_information-button_BUgV2 {\r\n    margin-inline: 0;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    -webkit-margin-start: auto;\r\n            margin-inline-start: auto;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button *,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 { align-self: stretch; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n} .arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_control-hint_SG0d7,\r\n.arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { flex: 1; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK { flex-wrap: nowrap; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK {\r\n    display: block;\r\n    align-self: center;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-status_-HuwR {\r\n    -webkit-margin-end: 0.4rem;\r\n            margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq { display: inline; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_firmware-control_fxpgn {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient(hsla(0, 0%, 0%, 0.15), hsla(0, 0%, 0%, 0.15));\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_microbit-usb-explanation_N2W\\+\\+ { grid-column: 1 / -1; margin: 0; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n} .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n} .arduino-code-panel_firmware-control_fxpgn {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n} .arduino-code-panel_firmware-name_T\\+sFI {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n} [data-sardu-block-firmware-heading],\r\n.arduino-code-panel_firmware-control_fxpgn > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_firmware-control_fxpgn > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n} .arduino-code-panel_firmware-status_xDGXL {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n} .arduino-code-panel_firmware-ready_JCEL8 { background: #238636; } .arduino-code-panel_firmware-pending_o64GX { background: #8793a0; } .arduino-code-panel_firmware-unknown_PZXrk { background: #e49a12; } .arduino-code-panel_firmware-incompatible_H23IF { background: #c93838; } .arduino-code-panel_firmware-memory_QQNMD {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_firmware-memory-row_ogqke {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n} .arduino-code-panel_firmware-memory-row_ogqke > .arduino-code-panel_memory-meter_s61ho {\r\n    -webkit-margin-before: auto;\r\n            margin-block-start: auto;\r\n} .arduino-code-panel_firmware-memory_QQNMD > strong,\r\n.arduino-code-panel_firmware-memory_QQNMD > small,\r\n.arduino-code-panel_firmware-memory_QQNMD > span {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_control-hint_SG0d7 {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_standalone-actions_RGROD,\r\n.arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_standalone-actions_RGROD {\r\n    flex-wrap: wrap;\r\n} .arduino-code-panel_upload-options_S5sKz {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz > summary {\r\n    cursor: pointer;\r\n    width: -webkit-fit-content;\r\n    width: -moz-fit-content;\r\n    width: fit-content;\r\n} .arduino-code-panel_upload-options_S5sKz > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n} .arduino-code-panel_offline-controls_0N-4U {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    -webkit-padding-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n            padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_offline-controls_0N-4U button,\r\n.arduino-code-panel_offline-controls_0N-4U select,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; } .arduino-code-panel_offline-controls_0N-4U > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { width: auto; min-width: 0; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { width: 100%; max-width: none; flex: none; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD { display: contents; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { grid-row: 1; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { grid-row: 1; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH { grid-row: 2; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(1) { grid-row: 2; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(2) { grid-row: 3; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(3) { grid-row: 3; grid-column: 2; } .arduino-code-panel_live-connection-button_OkneE {\r\n    min-width: 7rem;\r\n} .arduino-code-panel_control-hint_SG0d7 button:disabled {\r\n    pointer-events: none;\r\n} .arduino-code-panel_firmware-memory-row_ogqke meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n} .arduino-code-panel_confirmed-port_VMBnY {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_port-select_bKbfC {\r\n    max-width: 12rem;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC {\r\n    text-align: center;\r\n    text-align-last: center;\r\n} .arduino-code-panel_control-button_o0nAy {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_control-button_o0nAy:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n} .arduino-code-panel_live-status_8tquk {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_live-guide_OB-rB {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n} .arduino-code-panel_live-guide_OB-rB ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n} .arduino-code-panel_live-guide_OB-rB li + li {\r\n    margin-top: 0.2rem;\r\n} .arduino-code-panel_step-complete_vLdfC {\r\n    font-weight: bold;\r\n} .arduino-code-panel_step-complete_vLdfC::marker {\r\n    color: #003366;\r\n} .arduino-code-panel_source-area_jNSYy {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n} .arduino-code-panel_private-firmware-message_DYvNe {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_code_fBsBk {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n} .arduino-code-panel_serial-monitor_bgeax {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n} .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n} .arduino-code-panel_hardware-details_sB68v {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_live-guide_OB-rB {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk {\r\n    padding-bottom: 0;\r\n} .arduino-code-panel_combined_2TWZD .arduino-code-panel_serial-monitor-open_cWTee {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n} .arduino-code-panel_live-output_WnDc9 {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n} .arduino-code-panel_live-output_WnDc9:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n} .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J > .arduino-code-panel_control-button_o0nAy { width: auto; flex: none; padding-inline: 0.35rem; } .arduino-code-panel_output-clear-button_ohx4O { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n} .arduino-code-panel_hardware-output-header_H9xZp { flex-wrap: wrap; } .arduino-code-panel_output-details_WSQ30 { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_output-toggle_Uy\\+61 {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 .arduino-code-panel_bottom-panel-tab-active_w7C8e {\r\n    border-bottom-color: #003366;\r\n} .arduino-code-panel_serial-monitor-actions_SfMpk {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT,\r\n.arduino-code-panel_serial-monitor-error_d-qKh {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT {\r\n    color: #003366;\r\n} .arduino-code-panel_serial-monitor-error_d-qKh {\r\n    color: #003366;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_serial-output_xqqW3 {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-output_xqqW3 {\r\n    max-height: none;\r\n} .arduino-code-panel_error_5aatN {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_live-status_8tquk {\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_live-status_8tquk,\r\n.arduino-code-panel_serial-monitor-header_hbX1J,\r\n.arduino-code-panel_serial-output_xqqW3,\r\n.arduino-code-panel_code_fBsBk,\r\n.arduino-code-panel_error_5aatN {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/z-index.css","webpack://./src/components/arduino-code-panel/arduino-code-panel.css"],"names":[],"mappings":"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","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\r\n@import \"../../css/z-index.css\";\r\n\r\n.live-guide-help {\r\n    margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n}\r\n\r\n.firmware-memory meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-optimum-value,\r\n.firmware-memory meter::-webkit-meter-suboptimum-value,\r\n.firmware-memory meter::-webkit-meter-even-less-good-value { background: #003366; }\r\n.firmware-memory meter::-moz-meter-bar { background: #003366; }\r\n\r\n.memory-meter {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter,\r\n.memory-meter > svg {\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter { display: block; opacity: 0; }\r\n.memory-meter > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n}\r\n\r\n.connection-prompt-backdrop { composes: connection-prompt-backdrop from \"./connection-prompt.css\"; }\r\n.connection-prompt { composes: connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt { composes: arduino-connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt-close { composes: arduino-connection-prompt-close from \"./connection-prompt.css\"; }\r\n.connection-prompt-image { composes: connection-prompt-image from \"./connection-prompt.css\"; }\r\n.connection-prompt-content { composes: connection-prompt-content from \"./connection-prompt.css\"; }\r\n.connection-prompt-port { composes: connection-prompt-port from \"./connection-prompt.css\"; }\r\n.connection-prompt-port-select { composes: connection-prompt-port-select from \"./connection-prompt.css\"; }\r\n.connection-prompt-detected-version { composes: connection-prompt-detected-version from \"./connection-prompt.css\"; }\r\n.connection-prompt-revision-warning { composes: connection-prompt-revision-warning from \"./connection-prompt.css\"; }\r\n.connection-prompt-actions { composes: connection-prompt-actions from \"./connection-prompt.css\"; }\r\n.connection-prompt-cancel { composes: connection-prompt-cancel from \"./connection-prompt.css\"; }\r\n.connection-prompt-confirm { composes: connection-prompt-confirm from \"./connection-prompt.css\"; }\r\n.serial-connection-prompt { composes: serial-connection-prompt from \"./connection-prompt.css\"; }\r\n.serial-connection-with-devices { composes: serial-connection-with-devices from \"./connection-prompt.css\"; }\r\n.usb-search-dialog { composes: usb-search-dialog from \"./connection-prompt.css\"; }\r\n.usb-dialog-product-name { composes: usb-dialog-product-name from \"./connection-prompt.css\"; }\r\n.detected-usb-devices { composes: detected-usb-devices from \"./connection-prompt.css\"; }\r\n.detected-usb-port-choice { composes: detected-usb-port-choice from \"./connection-prompt.css\"; }\r\n\r\n.panel {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-extension-button;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid $ui-black-transparent;\r\n    border-radius: 0.5rem;\r\n    background: $ui-white;\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .output-details {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-memory,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .live-status {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-install-button {\r\n    padding-inline: 0.5rem;\r\n}\r\n\r\n.code-only {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n}\r\n\r\n.code-only.minimized { flex: none; }\r\n\r\n.full-column {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: $z-index-modal;\r\n    border-radius: 0;\r\n    resize: none;\r\n}\r\n\r\n.minimized {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n}\r\n\r\n.minimized > :not(.header) {\r\n    display: none;\r\n}\r\n\r\n.minimized .header {\r\n    cursor: pointer;\r\n}\r\n\r\n.stage-full-screen:not(.full-column) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-stage-wrapper-overlay;\r\n}\r\n\r\n.header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: $ui-white;\r\n    background: #003366;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    user-select: none;\r\n}\r\n\r\n.horizontal-resize-handle {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    user-select: none;\r\n    touch-action: none;\r\n}\r\n\r\n.dragging {\r\n    cursor: grabbing;\r\n}\r\n\r\n.title {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.title[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n.title [data-sardu-block-title-part=\"board\"],\r\n.title [data-sardu-block-title-separator] { flex: none; white-space: pre; }\r\n.title [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] ~ .information-button {\r\n    align-self: flex-start;\r\n    margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n}\r\n\r\n.header-actions {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n}\r\n\r\n.product-select {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: $ui-white;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.product-select option {\r\n    background: #003366;\r\n    color: $ui-white;\r\n}\r\n\r\n.header-button {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: $ui-white;\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n}\r\n\r\n.header-button:hover,\r\n.header-button:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n}\r\n\r\n.header > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n}\r\n\r\n.information-button {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    margin-inline-start: 0.5em;\r\n    margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n}\r\n\r\n.controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: $ui-white;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mode-select,\r\n.port-select,\r\n.confirmed-port,\r\n.control-button {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: $ui-white;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel .mode-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .confirmed-port,\r\n[data-sardu-block-button-rows=\"3\"] .panel .control-button {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n}\r\n\r\n.firmware-install-button {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n}\r\n\r\n@media (hover: hover) {\r\n    .firmware-install-button:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n}\r\n\r\n.port-controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n}\r\n\r\n.microbit-offline-controls {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n}\r\n\r\n.microbit-offline-controls > .port-controls { display: contents; }\r\n.microbit-offline-controls .mode-control,\r\n.microbit-offline-controls .mode-select,\r\n.microbit-offline-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n}\r\n\r\n.microbit-offline-explanation {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.mode-control {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.mode-control > .mode-select { flex: 0 0 auto; }\r\n\r\n.connection-summary {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n}\r\n\r\n.connection-row {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.connection-row > .control-hint { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; }\r\n.connection-row > .live-install-action {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n}\r\n.connection-row > .live-install-action > .control-button { min-width: 0; white-space: normal; flex: 1; }\r\n.connection-row > .connection-summary { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; }\r\n\r\n.connection-label { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; }\r\n\r\n.connection-label.microbit-device-name {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.firmware-verification {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n}\r\n\r\n.connection-status {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n}\r\n\r\n.connection-status[data-connection-state=\"connected\"] { background: #238636; }\r\n.connection-status[data-connection-state=\"checking\"],\r\n.connection-status[data-connection-state=\"connecting\"] { background: #b77900; }\r\n.connection-status[data-connection-state=\"error\"] { background: #737d88; }\r\n.firmware-verification[data-firmware-state=\"compatible\"] { color: #238636; }\r\n.firmware-verification[data-firmware-state=\"updateRequired\"] { color: #b77900; }\r\n\r\n.mode-select,\r\n.port-select,\r\n.control-button {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n}\r\n\r\n.live-controls {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row {\r\n    display: contents;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-summary {\r\n    grid-column: 2;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-actions {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel],\r\n.panel[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n}\r\n\r\n.header > .arduino-header-title[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.arduino-header-title > .information-button {\r\n    margin-inline: 0;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    margin-inline-start: auto;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel[data-sardu-block-arduino-panel] .arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button *,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n.live-controls > .port-controls { display: contents; }\r\n\r\n.live-controls .mode-control,\r\n.live-controls .mode-select,\r\n.live-controls .port-select,\r\n.live-controls .confirmed-port,\r\n.live-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n.live-controls > .connection-row > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row > .live-install-action { align-self: stretch; }\r\n.live-controls > .connection-row > .connection-actions {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n}\r\n.connection-actions > .control-hint,\r\n.connection-actions > .live-install-action {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n}\r\n.live-controls .live-install-action > .control-button { flex: 1; }\r\n.live-controls .connection-summary { flex-wrap: nowrap; }\r\n.live-controls .connection-summary {\r\n    display: block;\r\n    align-self: center;\r\n}\r\n.live-controls .connection-status {\r\n    margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n}\r\n.live-controls .connection-label { display: inline; }\r\n.live-controls .connection-label {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.live-controls > .firmware-control {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient($ui-black-transparent, $ui-black-transparent);\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n}\r\n\r\n.live-controls .mode-control > .mode-select,\r\n.microbit-offline-controls .mode-control > .mode-select { flex: 1; }\r\n\r\n.microbit-usb-explanation { grid-column: 1 / -1; margin: 0; }\r\n\r\n.live-controls > .live-actions {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n}\r\n\r\n.live-install-action {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n}\r\n\r\n.live-install-action > .control-button {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.live-controls > .live-actions > .control-button {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n}\r\n\r\n.firmware-control {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid $ui-black-transparent;\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n}\r\n\r\n.firmware-name {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n}\r\n\r\n[data-sardu-block-firmware-heading],\r\n.firmware-control > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.firmware-control > .control-button {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n}\r\n\r\n.firmware-status {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n}\r\n\r\n.firmware-ready { background: #238636; }\r\n.firmware-pending { background: #8793a0; }\r\n.firmware-unknown { background: #e49a12; }\r\n.firmware-incompatible { background: #c93838; }\r\n\r\n.firmware-memory {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.firmware-memory-row {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n}\r\n\r\n.firmware-memory-row > .memory-meter {\r\n    margin-block-start: auto;\r\n}\r\n\r\n.firmware-memory > strong,\r\n.firmware-memory > small,\r\n.firmware-memory > span {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.control-hint {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.standalone-actions,\r\n.live-actions {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.standalone-actions {\r\n    flex-wrap: wrap;\r\n}\r\n\r\n.upload-options {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n}\r\n\r\n.upload-options > summary {\r\n    cursor: pointer;\r\n    width: fit-content;\r\n}\r\n\r\n.upload-options > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.upload-options select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n}\r\n\r\n.offline-controls {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n.offline-controls button,\r\n.offline-controls select,\r\n.offline-controls .confirmed-port { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; }\r\n\r\n.offline-controls > .port-controls { display: contents; }\r\n.offline-controls .mode-control { width: auto; min-width: 0; }\r\n.offline-controls .mode-select,\r\n.offline-controls .port-select,\r\n.offline-controls .confirmed-port { width: 100%; max-width: none; flex: none; }\r\n.offline-controls .mode-control > .mode-select { flex: 1; }\r\n.offline-controls .refresh-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n.offline-controls .standalone-actions {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n}\r\n.offline-controls .standalone-actions > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n}\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions { display: contents; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .mode-control { grid-row: 1; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .confirmed-port { grid-row: 1; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .refresh-button { grid-row: 2; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(1) { grid-row: 2; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(2) { grid-row: 3; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(3) { grid-row: 3; grid-column: 2; }\r\n\r\n.live-connection-button {\r\n    min-width: 7rem;\r\n}\r\n\r\n.control-hint button:disabled {\r\n    pointer-events: none;\r\n}\r\n\r\n.firmware-memory-row meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n}\r\n\r\n.confirmed-port {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.port-select {\r\n    max-width: 12rem;\r\n}\r\n\r\n.mode-select,\r\n.port-select {\r\n    text-align: center;\r\n    text-align-last: center;\r\n}\r\n\r\n.control-button {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n\r\n.control-button:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n}\r\n\r\n.live-status {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.live-guide {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n}\r\n\r\n.live-guide ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n}\r\n\r\n.live-guide li + li {\r\n    margin-top: 0.2rem;\r\n}\r\n\r\n.step-complete {\r\n    font-weight: bold;\r\n}\r\n\r\n.step-complete::marker {\r\n    color: #003366;\r\n}\r\n\r\n.source-area {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n}\r\n\r\n.private-firmware-message {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .code {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n}\r\n\r\n.serial-monitor {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n}\r\n\r\n.serial-monitor-open {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n}\r\n\r\n.hardware-details {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n}\r\n\r\n.hardware-details > .controls,\r\n.hardware-details > .firmware-memory,\r\n.hardware-details > .live-guide {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n\r\n.hardware-details > .controls {\r\n    padding-bottom: 0;\r\n}\r\n\r\n.combined .serial-monitor-open {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n}\r\n\r\n.live-output {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n}\r\n\r\n.live-output:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n}\r\n\r\n.live-output .serial-monitor-open {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n}\r\n\r\n.serial-monitor-header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n}\r\n\r\n.serial-monitor-header > .control-button { width: auto; flex: none; padding-inline: 0.35rem; }\r\n.output-clear-button { composes: output-clear-button from \"./hardware-operation-progress.css\"; }\r\n\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n}\r\n\r\n.hardware-output-header { flex-wrap: wrap; }\r\n.output-details { composes: output-details from \"../controls/output-details.css\"; }\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n.output-toggle {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.bottom-panel-tabs {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n}\r\n\r\n.bottom-panel-tabs button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n}\r\n\r\n.bottom-panel-tabs .bottom-panel-tab-active {\r\n    border-bottom-color: #003366;\r\n}\r\n\r\n.serial-monitor-actions {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n}\r\n\r\n.serial-monitor-baud {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-baud select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.serial-monitor-hint,\r\n.serial-monitor-error {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-hint {\r\n    color: #003366;\r\n}\r\n\r\n.serial-monitor-error {\r\n    color: $sardu-primary;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .serial-output {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .live-output .serial-output {\r\n    max-height: none;\r\n}\r\n\r\n.error {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: $ui-white;\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    user-select: text;\r\n}\r\n\r\n.live-status {\r\n    user-select: text;\r\n}\r\n\r\n.controls,\r\n.firmware-memory,\r\n.live-status,\r\n.serial-monitor-header,\r\n.serial-output,\r\n.code,\r\n.error {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n"],"sourceRoot":""}]);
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

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-outcome.css":
/*!*************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-outcome.css ***!
  \*************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".edu-outcome_dialog_gWTD3 {\n    position: fixed;\n    inset: 0;\n    max-inline-size: none;\n    max-block-size: none;\n    inline-size: 100%;\n    block-size: 100%;\n    margin: 0;\n    border: 0;\n    box-sizing: border-box;\n    background: #fff;\n    color: #003366;\n}\n\n.edu-outcome_dialog_gWTD3[open] {\n    display: grid;\n    place-items: center;\n}\n\n.edu-outcome_content_iakci {\n    text-align: center;\n}\n\n.edu-outcome_headline_rz34b {\n    margin: 0;\n    font-size: clamp(2.75rem, 10vw, 10rem);\n    line-height: 1.08;\n    font-weight: bold;\n}\n\n.edu-outcome_details_P3-tH {\n    font-size: clamp(1.75rem, 4vw, 4rem);\n    font-weight: bold;\n    margin: 0.6em 0;\n}\n\n.edu-outcome_actions_muCpT {\n    display: flex;\n    justify-content: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    -webkit-margin-before: 1.5rem;\n            margin-block-start: 1.5rem;\n}\n\n.edu-outcome_actions_muCpT > button {\n    inline-size: auto;\n    min-inline-size: 8rem;\n    flex: none;\n    font-size: 1.4rem;\n}\n", "",{"version":3,"sources":["webpack://./src/edu/edu-outcome.css"],"names":[],"mappings":"AAAA;IACI,eAAe;IACf,QAAQ;IACR,qBAAqB;IACrB,oBAAoB;IACpB,iBAAiB;IACjB,gBAAgB;IAChB,SAAS;IACT,SAAS;IACT,sBAAsB;IACtB,gBAAgB;IAChB,cAAc;AAClB;;AAEA;IACI,aAAa;IACb,mBAAmB;AACvB;;AAEA;IACI,kBAAkB;AACtB;;AAEA;IACI,SAAS;IACT,sCAAsC;IACtC,iBAAiB;IACjB,iBAAiB;AACrB;;AAEA;IACI,oCAAoC;IACpC,iBAAiB;IACjB,eAAe;AACnB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,eAAe;IACf,SAAS;IACT,6BAA0B;YAA1B,0BAA0B;AAC9B;;AAEA;IACI,iBAAiB;IACjB,qBAAqB;IACrB,UAAU;IACV,iBAAiB;AACrB","sourcesContent":[".dialog {\n    position: fixed;\n    inset: 0;\n    max-inline-size: none;\n    max-block-size: none;\n    inline-size: 100%;\n    block-size: 100%;\n    margin: 0;\n    border: 0;\n    box-sizing: border-box;\n    background: #fff;\n    color: #003366;\n}\n\n.dialog[open] {\n    display: grid;\n    place-items: center;\n}\n\n.content {\n    text-align: center;\n}\n\n.headline {\n    margin: 0;\n    font-size: clamp(2.75rem, 10vw, 10rem);\n    line-height: 1.08;\n    font-weight: bold;\n}\n\n.details {\n    font-size: clamp(1.75rem, 4vw, 4rem);\n    font-weight: bold;\n    margin: 0.6em 0;\n}\n\n.actions {\n    display: flex;\n    justify-content: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    margin-block-start: 1.5rem;\n}\n\n.actions > button {\n    inline-size: auto;\n    min-inline-size: 8rem;\n    flex: none;\n    font-size: 1.4rem;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"dialog": "edu-outcome_dialog_gWTD3",
	"content": "edu-outcome_content_iakci",
	"headline": "edu-outcome_headline_rz34b",
	"details": "edu-outcome_details_P3-tH",
	"actions": "edu-outcome_actions_muCpT"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-rules-example.css":
/*!*******************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-rules-example.css ***!
  \*******************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".edu-rules-example_example_dzyOk {\n    -webkit-margin-before: 1rem;\n            margin-block-start: 1rem;\n}\n\n.edu-rules-example_choices_uMwLR {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n}\n", "",{"version":3,"sources":["webpack://./src/edu/edu-rules-example.css"],"names":[],"mappings":"AAAA;IACI,2BAAwB;YAAxB,wBAAwB;AAC5B;;AAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;AACf","sourcesContent":[".example {\n    margin-block-start: 1rem;\n}\n\n.choices {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"example": "edu-rules-example_example_dzyOk",
	"choices": "edu-rules-example_choices_uMwLR"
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

/***/ "./src/edu/edu-outcome.css":
/*!*********************************!*\
  !*** ./src/edu/edu-outcome.css ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./edu-outcome.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-outcome.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_outcome_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/edu/edu-rules-example.css":
/*!***************************************!*\
  !*** ./src/edu/edu-rules-example.css ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./edu-rules-example.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/edu-rules-example.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_edu_rules_example_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=src_edu_load-installed-activities_js.63d433289513c1c50e1b.js.map
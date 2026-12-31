/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-files.jsx":
/*!*********************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/caesar-files.jsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/CifrarioDiCesare/extension.js");
/* harmony import */ var _phrases__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./phrases */ "./src/edu/activities/Coding/CifrarioDiCesare/phrases.js");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../preferences */ "../../../preferences");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_preferences__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../components/arduino-code-panel/arduino-code-panel.css */ "../../../../components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./caesar-panel.css */ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css");
/* harmony import */ var _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../edu-rules-example.jsx */ "../../../edu-rules-example.jsx");
/* harmony import */ var _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_8__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }









const emptyPhrase = {
  testo: '',
  azione: 'cifrare'
};
const asDocument = frasi => ({
  versione: 1,
  frasi
});
const rulesPath = './edu/Coding/CifrarioDiCesare/Regole.txt';
const choices = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  standard: {
    "id": "gui.caesar.standardPhrases",
    "defaultMessage": "Standard"
  },
  personal: {
    "id": "gui.caesar.personalPhrases",
    "defaultMessage": "Personalizzato"
  },
  imported: {
    "id": "gui.caesar.importedPhrases",
    "defaultMessage": "File importato"
  },
  add: {
    "id": "gui.caesar.addPhrase",
    "defaultMessage": "Aggiungi frase"
  },
  encode: {
    "id": "gui.caesar.phraseEncode",
    "defaultMessage": "Cifrare"
  },
  decode: {
    "id": "gui.caesar.phraseDecode",
    "defaultMessage": "Decifrare"
  },
  both: {
    "id": "gui.caesar.phraseBoth",
    "defaultMessage": "Entrambe"
  }
});
const CaesarExample = () => {
  const [revealed, setRevealed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const original = 'ABC';
  const key = 2;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (revealed >= original.length) return undefined;
    const timer = setTimeout(() => setRevealed(revealed + 1), 550);
    return () => clearTimeout(timer);
  }, [revealed]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.exampleInstruction",
    defaultMessage: "Con la chiave +2, ogni lettera avanza di due posti."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    "aria-live": "polite"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, original), " ", '→', " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, (0,_extension__WEBPACK_IMPORTED_MODULE_3__.shiftText)(original, key).slice(0, revealed))));
};
const CaesarFiles = _ref => {
  let {
    children,
    intl,
    runtime
  } = _ref;
  const desktop = _phrases__WEBPACK_IMPORTED_MODULE_4__.caesarFiles.available() ? _phrases__WEBPACK_IMPORTED_MODULE_4__.caesarFiles : null;
  const [phrases, setPhrases] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_phrases__WEBPACK_IMPORTED_MODULE_4__.referenceCaesarPhrases);
  const [personal, setPersonal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [source, setSource] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('standard');
  const [editing, setEditing] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [index, setIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(-1);
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(emptyPhrase);
  const [rules, setRules] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!desktop) return undefined;
    let mounted = true;
    setBusy(true);
    desktop.read('data').then(text => {
      if (!mounted || text === null) return;
      const document = (0,_preferences__WEBPACK_IMPORTED_MODULE_5__.parseEduJson)(text);
      const loaded = (0,_phrases__WEBPACK_IMPORTED_MODULE_4__.parseCaesarPhrases)(document);
      (0,_extension__WEBPACK_IMPORTED_MODULE_3__.setCaesarPhrases)(runtime, document);
      setPersonal(loaded);
    }).catch(() => {
      if (mounted) setMessage('error');
    }).finally(() => {
      if (mounted) setBusy(false);
    });
    return () => {
      mounted = false;
    };
  }, [desktop, runtime]);
  const perform = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (action) {
      setBusy(true);
      setMessage(null);
      try {
        yield action();
      } catch (_unused) {
        setMessage('error');
      } finally {
        setBusy(false);
      }
    });
    return function perform(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  const selectPhrase = function selectPhrase(position) {
    let list = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : phrases;
    setIndex(position);
    setDraft(list[position] || emptyPhrase);
  };
  const selectSource = (name, list) => {
    setSource(name);
    setPhrases(list);
    selectPhrase(-1, list);
  };
  const load = () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    const text = yield desktop.read('data');
    const document = text === null ? asDocument(_phrases__WEBPACK_IMPORTED_MODULE_4__.referenceCaesarPhrases) : (0,_preferences__WEBPACK_IMPORTED_MODULE_5__.parseEduJson)(text);
    const loaded = (0,_phrases__WEBPACK_IMPORTED_MODULE_4__.parseCaesarPhrases)(document);
    (0,_extension__WEBPACK_IMPORTED_MODULE_3__.setCaesarPhrases)(runtime, document);
    setPersonal(text === null ? null : loaded);
    selectSource(text === null ? 'standard' : 'personal', loaded);
    setMessage('loaded');
  }));
  const importFile = () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    const text = yield desktop.importFile();
    if (text !== null) selectSource('imported', (0,_phrases__WEBPACK_IMPORTED_MODULE_4__.parseCaesarPhrases)((0,_preferences__WEBPACK_IMPORTED_MODULE_5__.parseEduJson)(text)));
  }));
  const save = event => {
    event.preventDefault();
    perform(/*#__PURE__*/_asyncToGenerator(function* () {
      const updated = phrases.slice();
      const position = index < 0 ? updated.length : index;
      const {
        testo,
        azione,
        chiave
      } = draft;
      if (source !== 'imported' || index >= 0 || testo.trim()) {
        updated[position] = _objectSpread({
          testo,
          azione
        }, chiave === undefined ? {} : {
          chiave: chiave === '' ? null : Number(chiave)
        });
      }
      const validated = (0,_phrases__WEBPACK_IMPORTED_MODULE_4__.parseCaesarPhrases)(asDocument(updated));
      yield desktop.save((0,_preferences__WEBPACK_IMPORTED_MODULE_5__.serializeEduJson)(asDocument(validated)));
      (0,_extension__WEBPACK_IMPORTED_MODULE_3__.setCaesarPhrases)(runtime, asDocument(validated));
      setPersonal(validated);
      setSource('personal');
      setPhrases(validated);
      selectPhrase(position < validated.length ? position : -1, validated);
      setMessage('saved');
    }));
  };
  const toggleRules = () => {
    if (rules !== null) {
      setRules(null);
      return;
    }
    perform(/*#__PURE__*/_asyncToGenerator(function* () {
      setRules(yield (0,_preferences__WEBPACK_IMPORTED_MODULE_5__.readEduRules)(_phrases__WEBPACK_IMPORTED_MODULE_4__.caesarFiles, rulesPath));
    }));
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].fileControls
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    disabled: busy,
    title: intl.formatMessage({
      id: 'gui.caesar.rulesHelp',
      defaultMessage: 'Leggi le regole del cifrario.'
    }),
    "aria-expanded": rules !== null,
    onClick: toggleRules
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.rules",
    defaultMessage: "Regole"
  })), desktop && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    disabled: busy,
    "aria-expanded": editing,
    onClick: () => setEditing(!editing)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.editPhrases",
    defaultMessage: "Modifica frasi"
  }))), editing && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("form", {
    onSubmit: save,
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].phraseEditor
  }, (personal || source === 'imported') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phraseSource",
    defaultMessage: "Elenco da aprire"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: source,
    disabled: busy,
    onChange: event => {
      const next = event.target.value;
      selectSource(next, next === 'personal' ? personal : _phrases__WEBPACK_IMPORTED_MODULE_4__.referenceCaesarPhrases);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "standard"
  }, intl.formatMessage(choices.standard)), personal && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "personal"
  }, intl.formatMessage(choices.personal)), source === 'imported' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "imported"
  }, intl.formatMessage(choices.imported)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.choosePhrase",
    defaultMessage: "Frase da modificare"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: index,
    disabled: busy,
    onChange: event => selectPhrase(Number(event.target.value))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: -1
  }, intl.formatMessage(choices.add)), phrases.map((_ref7, position) => {
    let {
      testo
    } = _ref7;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
      key: position,
      value: position
    }, testo);
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phraseText",
    defaultMessage: "Testo della frase"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("textarea", {
    required: source !== 'imported' || index >= 0,
    value: draft.testo,
    disabled: busy,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      testo: event.target.value
    }))
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phraseAction",
    defaultMessage: "Cosa deve fare il bambino?"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: draft.azione,
    disabled: busy,
    onChange: event => setDraft({
      testo: draft.testo,
      azione: event.target.value
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "cifrare"
  }, intl.formatMessage(choices.encode)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "decifrare"
  }, intl.formatMessage(choices.decode)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "entrambe"
  }, intl.formatMessage(choices.both)))), draft.azione === 'decifrare' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].encryptedOption
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "checkbox",
    checked: draft.chiave !== undefined,
    disabled: busy,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      chiave: event.target.checked ? '' : undefined
    }))
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phraseEncrypted",
    defaultMessage: "La frase \xE8 gi\xE0 cifrata"
  })), draft.chiave !== undefined && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phraseKey",
    defaultMessage: "Chiave originale"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "number",
    step: "1",
    required: true,
    value: draft.chiave,
    disabled: busy,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      chiave: event.target.value
    }))
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].fileControls
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    type: "submit",
    disabled: busy
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.savePhrases",
    defaultMessage: "Salva"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    type: "button",
    disabled: busy,
    onClick: load
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.loadPhrases",
    defaultMessage: "Carica"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    type: "button",
    disabled: busy,
    onClick: importFile
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.importPhrases",
    defaultMessage: "Carica da file"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    type: "button",
    disabled: busy,
    onClick: () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
      return desktop.openDirectory(yield (0,_preferences__WEBPACK_IMPORTED_MODULE_5__.readEduRules)(_phrases__WEBPACK_IMPORTED_MODULE_4__.caesarFiles, rulesPath));
    }))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.openDirectory",
    defaultMessage: "Apri cartella"
  })))), message === 'error' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.fileError",
    defaultMessage: "Operazione non riuscita. Controlla il file e i campi della frase."
  })), message === 'loaded' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "status"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phrasesLoaded",
    defaultMessage: "Frasi caricate."
  })), message === 'saved' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "status"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.phrasesSaved",
    defaultMessage: "Frasi salvate."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].rulesLayout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, children), rules !== null && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("aside", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_7__["default"].rulesText
  }, rules), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((_edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_8___default()), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(CaesarExample, null)))));
};
CaesarFiles.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().node).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  runtime: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CaesarFiles);

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.jsx":
/*!*********************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.jsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/CifrarioDiCesare/extension.js");
/* harmony import */ var _labels__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./labels */ "./src/edu/activities/Coding/CifrarioDiCesare/labels.js");
/* harmony import */ var _cesare_neutro_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./cesare-neutro.png */ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-neutro.png");
/* harmony import */ var _cesare_felice_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cesare-felice.png */ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-felice.png");
/* harmony import */ var _cesare_malinconico_png__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./cesare-malinconico.png */ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-malinconico.png");
/* harmony import */ var _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./caesar-panel.css */ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css");
/* harmony import */ var _caesar_files_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./caesar-files.jsx */ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-files.jsx");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../components/arduino-code-panel/arduino-code-panel.css */ "../../../../components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../edu-outcome.jsx */ "../../../edu-outcome.jsx");
/* harmony import */ var _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(_edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_11__);












const portraits = {
  correct: _cesare_felice_png__WEBPACK_IMPORTED_MODULE_6__,
  incorrect: _cesare_malinconico_png__WEBPACK_IMPORTED_MODULE_7__
};
const difficultyHelp = {
  guided: 'Shows the full alphabet guide and underlines incorrect letters as you type.',
  easy: 'Shows the full alphabet guide. Confirm to check your answer.',
  intermediate: 'Shows the original alphabet only. Use the key to work out each shift.',
  hard: 'Use the key to solve the challenge without an alphabet guide.'
};
const CaesarPanel = _ref => {
  var _challenge$legend;
  let {
    intl,
    vm
  } = _ref;
  const [challenge, setChallenge] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [answer, setAnswer] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const answerInput = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _vm$sarduBlockNativeE;
    const update = next => {
      setChallenge(next);
      if (!next || !next.result) setAnswer('');
    };
    vm.runtime.on(_extension__WEBPACK_IMPORTED_MODULE_3__.caesarUpdated, update);
    update(((_vm$sarduBlockNativeE = vm.sarduBlockNativeExtensions) === null || _vm$sarduBlockNativeE === void 0 || (_vm$sarduBlockNativeE = _vm$sarduBlockNativeE.caesar) === null || _vm$sarduBlockNativeE === void 0 ? void 0 : _vm$sarduBlockNativeE.view) || null);
    return () => vm.runtime.removeListener(_extension__WEBPACK_IMPORTED_MODULE_3__.caesarUpdated, update);
  }, [vm]);
  if (!challenge) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.startFromCode",
    defaultMessage: "Use the challenge block in Code to start playing."
  }));
  const solved = challenge.result === 'correct';
  const cipher = vm.sarduBlockNativeExtensions.caesar;
  const encryptedMessage = challenge.decoding ? challenge.message : solved ? cipher.encode({
    TEXT: challenge.message,
    KEY: challenge.key
  }) : null;
  const legendColumns = (_challenge$legend = challenge.legend) === null || _challenge$legend === void 0 ? void 0 : _challenge$legend.reduce((total, group) => total + group.length, 0);
  const displayedKey = challenge.key > 0 ? "+".concat(challenge.key) : challenge.key;
  const showMappings = challenge.legendMode === 'complete';
  const guided = challenge.difficulty === 'guided';
  const markedLetters = guided && !solved ? cipher.checkLetters(answer) : [];
  const submit = event => {
    event.preventDefault();
    cipher.submit(answer);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].panel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeTitle
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    "aria-hidden": "true",
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeIcon
  }, challenge.decoding ? '🔓' : '🔒'), challenge.decoding ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.decodePrompt",
    defaultMessage: "Decifra la frase."
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.encodePrompt",
    defaultMessage: "Cifra la frase."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeInstruction
  }, challenge.decoding ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.decodeInstruction",
    defaultMessage: "Usa la chiave al contrario e scrivi la frase in chiaro."
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.encodeInstruction",
    defaultMessage: "Sposta i caratteri secondo la chiave e scrivi la frase cifrata."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeSettings
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeKey,
    title: intl.formatMessage({
      id: 'gui.caesar.keyHelp',
      defaultMessage: 'The key tells you how many positions to shift each letter.'
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    "aria-hidden": "true",
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].challengeIcon
  }, "\uD83D\uDD11"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.key",
    defaultMessage: "Chiave: {key}",
    values: {
      key: displayedKey
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    title: intl.formatMessage({
      id: "gui.caesar.difficultyHelp.".concat(challenge.difficulty),
      defaultMessage: difficultyHelp[challenge.difficulty]
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.difficulty",
    defaultMessage: "Difficulty: {level}",
    values: {
      level: (0,_labels__WEBPACK_IMPORTED_MODULE_4__.difficultyLabel)(challenge.difficulty)
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].message
  }, challenge.message), challenge.legend && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    id: "sardu-caesar-legend"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.legend",
    defaultMessage: "Legenda"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].legendScroll,
    tabIndex: 0,
    role: "region",
    "aria-labelledby": "sardu-caesar-legend",
    title: showMappings ? intl.formatMessage(challenge.decoding ? {
      id: 'gui.caesar.decodeLegendHelp',
      defaultMessage: 'The top row shows encrypted letters. The bottom row shows the corresponding original letters.'
    } : {
      id: 'gui.caesar.legendHelp',
      defaultMessage: 'The top row shows the original letters. The bottom row shows the corresponding encrypted letters.'
    }) : intl.formatMessage({
      id: 'gui.caesar.alphabetHelp',
      defaultMessage: 'Use the original alphabet and the key to work out the substitutions.'
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("table", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].legend
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("colgroup", null, challenge.legend.map(group => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("col", {
    key: group[0].from,
    span: group.length,
    style: {
      width: "".concat(100 / legendColumns, "%")
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tbody", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, challenge.legend.map(group => group.map(_ref2 => {
    let {
      from
    } = _ref2;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
      scope: "col",
      key: from
    }, from);
  }))), showMappings && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, challenge.legend.map(group => group.map(_ref3 => {
    let {
      from,
      to
    } = _ref3;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
      key: from
    }, to);
  }))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("form", {
    onSubmit: submit
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    htmlFor: "sardu-caesar-answer"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.answer",
    defaultMessage: "Scrivi la risposta"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].answerControls
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    id: "sardu-caesar-answer",
    type: "text",
    ref: answerInput,
    value: answer,
    readOnly: solved,
    title: intl.formatMessage({
      id: 'gui.caesar.answerHelp',
      defaultMessage: 'Enter the phrase after applying the challenge instructions.'
    }),
    onChange: event => setAnswer(event.target.value)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_10___default().controlButton),
    type: "submit",
    disabled: solved || !answer.trim(),
    title: intl.formatMessage({
      id: 'gui.caesar.confirmHelp',
      defaultMessage: 'Check whether your answer is correct.'
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.confirm",
    defaultMessage: "Conferma"
  }))), markedLetters.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].letterFeedback,
    "aria-hidden": "true"
  }, markedLetters.map((_ref4, index) => {
    let {
      character,
      incorrect
    } = _ref4;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: incorrect ? _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].incorrectLetter : undefined,
      key: index
    }, character);
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    role: "status"
  }, solved && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.correctPoint",
    defaultMessage: "Risposta esatta! Hai guadagnato un punto."
  }), challenge.result === 'incorrect' && (challenge.legend ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.retryWithLegend",
    defaultMessage: "Non \xE8 ancora esatta. Guarda la tabella e riprova!"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.retry",
    defaultMessage: "Non \xE8 ancora esatta. Riprova!"
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].messageBand
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].portrait,
    src: portraits[challenge.result] || _cesare_neutro_png__WEBPACK_IMPORTED_MODULE_5__,
    alt: ""
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].messageDetails
  }, !challenge.decoding && encryptedMessage !== null && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.encodedMessage",
    defaultMessage: "Messaggio cifrato"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].message
  }, encryptedMessage)), challenge.feedback && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].motivation
  }, challenge.feedback), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "".concat(_caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].message, " ").concat(_caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].scoreHeading)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.pointsSummary",
    defaultMessage: "Riepilogo dei punti"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "".concat(_caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].details, " ").concat(_caesar_panel_css__WEBPACK_IMPORTED_MODULE_8__["default"].message),
    "aria-live": "polite"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.challengePoints",
    defaultMessage: "Questa sfida: {points}",
    values: {
      points: solved ? 1 : 0
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.caesar.totalPoints",
    defaultMessage: "Totale: {points}",
    values: {
      points: challenge.score
    }
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((_edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_11___default()), {
    resultKey: challenge.result ? challenge : null,
    points: solved ? 5 : 0,
    onNext: solved ? () => cipher.nextChallenge() : undefined,
    onRetry: challenge.result === 'incorrect' ? () => {
      var _answerInput$current;
      return (_answerInput$current = answerInput.current) === null || _answerInput$current === void 0 ? void 0 : _answerInput$current.focus();
    } : undefined
  }));
};
CaesarPanel.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  vm: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    runtime: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired
  }).isRequired
};
const CaesarActivity = _ref5 => {
  let {
    intl,
    vm
  } = _ref5;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_caesar_files_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    intl: intl,
    runtime: vm.runtime
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(CaesarPanel, {
    intl: intl,
    vm: vm
  }));
};
CaesarActivity.propTypes = CaesarPanel.propTypes;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(CaesarActivity));

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/extension.js":
/*!*****************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/extension.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   caesarId: () => (/* binding */ caesarId),
/* harmony export */   caesarUpdated: () => (/* binding */ caesarUpdated),
/* harmony export */   "default": () => (/* binding */ CaesarExtension),
/* harmony export */   setCaesarPhrases: () => (/* binding */ setCaesarPhrases),
/* harmony export */   shiftText: () => (/* binding */ shiftText)
/* harmony export */ });
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! format-message */ "format-message");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(format_message__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _phrases__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./phrases */ "./src/edu/activities/Coding/CifrarioDiCesare/phrases.js");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../preferences */ "../../../preferences");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_preferences__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _messages_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./messages.json */ "./src/edu/activities/Coding/CifrarioDiCesare/messages.json");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../lib/sardu-block-game-events */ "../../../../lib/sardu-block-game-events");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _labels__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./labels */ "./src/edu/activities/Coding/CifrarioDiCesare/labels.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }






const caesarUpdated = 'SARDU_BLOCK_CAESAR_UPDATED';
const caesarId = 'sarduBlockCaesar';
const configuredPhrases = new WeakMap();
const setCaesarPhrases = (runtime, document) => {
  configuredPhrases.set(runtime, (0,_phrases__WEBPACK_IMPORTED_MODULE_1__.groupCaesarPhrases)((0,_phrases__WEBPACK_IMPORTED_MODULE_1__.parseCaesarPhrases)(document)));
};
const alphabets = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', '0123456789', 'ÀÈÉÌÒÙ'];
const legendFor = shift => alphabets.map(alphabet => Array.from(alphabet, (from, index) => ({
  from,
  to: alphabet[(index + shift % alphabet.length + alphabet.length) % alphabet.length]
})));
const shiftText = (text, shift) => {
  const letters = new Map();
  for (const group of legendFor(shift)) {
    for (const {
      from,
      to
    } of group) {
      letters.set(from, to);
      letters.set(from.toLowerCase(), to.toLowerCase());
    }
  }
  return Array.from(String(text).normalize('NFC'), character => letters.get(character) || character).join('');
};
const normalize = text => String(text).normalize('NFC').trim().toLowerCase();
const keyFrom = value => {
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : 0;
};
class CaesarExtension {
  constructor(runtime) {
    this.runtime = runtime;
    this.view = null;
    this.solution = '';
    this.generation = 0;
    runtime.on('PROJECT_STOP_ALL', () => {
      this.generation++;
      this.publish(null);
    });
  }
  publish(view) {
    this.view = view;
    this.runtime.emit(caesarUpdated, view);
  }
  getInfo() {
    const stringArgs = {
      TEXT: {
        type: 'string',
        defaultValue: 'Ciao!'
      },
      KEY: {
        type: 'number',
        defaultValue: 2
      }
    };
    return {
      id: caesarId,
      name: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
        id: 'sarduBlockCaesar.name',
        default: 'Il cifrario di Cesare'
      }),
      blocks: [{
        opcode: 'encode',
        blockType: 'reporter',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockCaesar.encode',
          default: 'cifra stringa [TEXT] con chiave [KEY]'
        }),
        arguments: stringArgs
      }, {
        opcode: 'decode',
        blockType: 'reporter',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockCaesar.decode',
          default: 'decifra stringa [TEXT] con chiave [KEY]'
        }),
        arguments: stringArgs
      }, {
        opcode: 'start',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockCaesar.startWithDifficulty',
          default: 'mostra sfida da [MODE] con chiave [KEY] e difficoltà [DIFFICULTY]'
        }),
        arguments: {
          MODE: {
            type: 'string',
            menu: 'mode',
            defaultValue: 'encode'
          },
          KEY: stringArgs.KEY,
          DIFFICULTY: {
            type: 'string',
            menu: 'difficulty',
            defaultValue: 'easy'
          }
        }
      }, {
        opcode: 'isAnswerCorrect',
        blockType: 'Boolean',
        disableMonitor: true,
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockCaesar.isAnswerCorrect',
          default: 'risposta giusta?'
        })
      }],
      menus: {
        mode: {
          items: [{
            value: 'encode',
            text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
              id: 'sarduBlockCaesar.modeEncode',
              default: 'cifrare'
            })
          }, {
            value: 'decode',
            text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
              id: 'sarduBlockCaesar.modeDecode',
              default: 'decifrare'
            })
          }]
        },
        difficulty: {
          items: Object.keys(_labels__WEBPACK_IMPORTED_MODULE_5__.difficulties).map(value => ({
            value,
            text: (0,_labels__WEBPACK_IMPORTED_MODULE_5__.difficultyLabel)(value)
          }))
        }
      }
    };
  }
  encode(_ref) {
    let {
      TEXT,
      KEY
    } = _ref;
    return shiftText(TEXT, keyFrom(KEY));
  }
  decode(_ref2) {
    let {
      TEXT,
      KEY
    } = _ref2;
    return shiftText(TEXT, -keyFrom(KEY));
  }
  start(args) {
    if (!this.preferenceLoaded && _phrases__WEBPACK_IMPORTED_MODULE_1__.caesarFiles.available() && !configuredPhrases.has(this.runtime)) {
      const generation = this.generation;
      this.preferenceRead || (this.preferenceRead = _phrases__WEBPACK_IMPORTED_MODULE_1__.caesarFiles.read('data').then(text => {
        if (text !== null && !configuredPhrases.has(this.runtime)) setCaesarPhrases(this.runtime, (0,_preferences__WEBPACK_IMPORTED_MODULE_2__.parseEduJson)(text));
      }).catch(() => undefined).finally(() => {
        this.preferenceLoaded = true;
      }));
      return this.preferenceRead.then(() => {
        if (generation === this.generation) this.startChallenge(args);
      });
    }
    return this.startChallenge(args);
  }
  startChallenge(_ref3) {
    var _phrase$chiave;
    let {
      MODE,
      KEY,
      DIFFICULTY,
      LEGEND
    } = _ref3;
    this.challengeOptions = {
      MODE,
      KEY,
      DIFFICULTY,
      LEGEND
    };
    const difficulty = Object.prototype.hasOwnProperty.call(_labels__WEBPACK_IMPORTED_MODULE_5__.difficulties, DIFFICULTY) ? DIFFICULTY : LEGEND === 'hide' ? 'hard' : 'easy';
    const {
      legend: legendMode,
      phraseLength
    } = _labels__WEBPACK_IMPORTED_MODULE_5__.difficulties[difficulty];
    const decoding = MODE === 'decode';
    const action = decoding ? 'decifrare' : 'cifrare';
    const groups = configuredPhrases.get(this.runtime) || _phrases__WEBPACK_IMPORTED_MODULE_1__.referenceCaesarGroups;
    const configured = groups[phraseLength].filter(phrase => phrase.azione === action || phrase.azione === 'entrambe');
    const phrases = configured.length ? configured : _phrases__WEBPACK_IMPORTED_MODULE_1__.referenceCaesarGroups[phraseLength];
    const alternatives = phrases.filter(phrase => phrase !== this.currentPhrase);
    const choices = alternatives.length ? alternatives : phrases;
    const phrase = choices[Math.floor(Math.random() * choices.length)];
    this.currentPhrase = phrase;
    const key = (_phrase$chiave = phrase.chiave) !== null && _phrase$chiave !== void 0 ? _phrase$chiave : keyFrom(KEY);
    const original = phrase.chiave === undefined ? phrase.testo : shiftText(phrase.testo, -key);
    const encoded = phrase.chiave === undefined ? shiftText(original, key) : phrase.testo;
    this.solution = normalize(decoding ? original : encoded);
    this.publish({
      decoding,
      key,
      difficulty,
      legendMode,
      message: decoding ? encoded : original,
      legend: legendMode === 'none' ? null : legendFor(key).map(group => decoding && legendMode === 'complete' ? group.map(_ref4 => {
        let {
          from,
          to
        } = _ref4;
        return {
          from: to,
          to: from
        };
      }) : group),
      score: this.view ? this.view.score : 0,
      result: null
    });
    this.runtime.emit(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_4__.gameStarted, caesarId);
  }
  nextChallenge() {
    if (this.isAnswerCorrect()) this.startChallenge(this.challengeOptions);
  }
  isAnswerCorrect() {
    var _this$view;
    return ((_this$view = this.view) === null || _this$view === void 0 ? void 0 : _this$view.result) === 'correct';
  }
  checkLetters(answer) {
    const solution = Array.from(this.solution);
    return Array.from(String(answer).normalize('NFC').trimStart(), (character, index) => ({
      character,
      incorrect: /(?:[0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/.test(character) && character.toLowerCase() !== solution[index]
    }));
  }
  submit(answer) {
    if (!this.view || this.view.result === 'correct') return;
    const correct = normalize(answer) === this.solution;
    const result = correct ? 'correct' : 'incorrect';
    const feedback = _messages_json__WEBPACK_IMPORTED_MODULE_3__[Math.floor(Math.random() * _messages_json__WEBPACK_IMPORTED_MODULE_3__.length)];
    this.publish(_objectSpread(_objectSpread({}, this.view), {}, {
      feedback,
      result,
      score: this.view.score + Number(correct)
    }));
  }
}

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/labels.js":
/*!**************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/labels.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   difficulties: () => (/* binding */ difficulties),
/* harmony export */   difficultyLabel: () => (/* binding */ difficultyLabel)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! format-message */ "format-message");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(format_message__WEBPACK_IMPORTED_MODULE_1__);


const difficulties = {
  guided: {
    label: 'Guidato',
    legend: 'complete',
    phraseLength: 'short'
  },
  easy: {
    label: 'Facile',
    legend: 'complete',
    phraseLength: 'short'
  },
  intermediate: {
    label: 'Intermedio',
    legend: 'original',
    phraseLength: 'medium'
  },
  hard: {
    label: 'Difficile',
    legend: 'none',
    phraseLength: 'long'
  }
};
const difficultyLabel = value => format_message__WEBPACK_IMPORTED_MODULE_1___default()({
  id: "sarduBlockCaesar.difficulty.".concat(value),
  default: difficulties[value].label
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_0__.defineMessages)({
  name: {
    "id": "gui.extension.caesar.name",
    "defaultMessage": "Il cifrario di Cesare"
  }
}));

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/phrases.js":
/*!***************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/phrases.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   caesarFiles: () => (/* binding */ caesarFiles),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   groupCaesarPhrases: () => (/* binding */ groupCaesarPhrases),
/* harmony export */   parseCaesarPhrases: () => (/* binding */ parseCaesarPhrases),
/* harmony export */   referenceCaesarGroups: () => (/* binding */ referenceCaesarGroups),
/* harmony export */   referenceCaesarPhrases: () => (/* binding */ referenceCaesarPhrases)
/* harmony export */ });
/* harmony import */ var _frasi_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./frasi.json */ "./src/edu/activities/Coding/CifrarioDiCesare/frasi.json");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../preferences */ "../../../preferences");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_preferences__WEBPACK_IMPORTED_MODULE_1__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


const caesarFiles = (0,_preferences__WEBPACK_IMPORTED_MODULE_1__.eduFileAccess)({
  game: 'CifrarioDiCesare',
  document: 'frasi.json'
});
const parseCaesarPhrases = _ref => {
  let {
    versione,
    frasi
  } = _ref;
  if (versione !== 1 || !Array.isArray(frasi) || !frasi.length) throw new Error('frasi.json');
  return frasi.map(_ref2 => {
    let {
      testo,
      azione,
      chiave
    } = _ref2;
    if (typeof testo !== 'string' || !/(?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/.test(testo) || !['entrambe', 'cifrare', 'decifrare'].includes(azione) || chiave !== undefined && (azione !== 'decifrare' || !Number.isSafeInteger(chiave))) {
      throw new Error('frasi.json');
    }
    return _objectSpread({
      testo: testo.trim().normalize('NFC'),
      azione
    }, chiave === undefined ? {} : {
      chiave
    });
  });
};
const referenceCaesarPhrases = parseCaesarPhrases(_frasi_json__WEBPACK_IMPORTED_MODULE_0__);
const groupCaesarPhrases = phrases => {
  const groups = {
    short: [],
    medium: [],
    long: []
  };
  for (const phrase of phrases) {
    const letters = phrase.testo.match(/(?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/g).length;
    const length = letters <= 18 ? 'short' : letters <= 27 ? 'medium' : 'long';
    groups[length].push(phrase);
  }
  return groups;
};
const referenceCaesarGroups = groupCaesarPhrases(referenceCaesarPhrases);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Object.fromEntries(Object.entries(referenceCaesarGroups).map(_ref3 => {
  let [length, phrases] = _ref3;
  return [length, phrases.map(phrase => phrase.testo)];
})));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css":
/*!*************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css ***!
  \*************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .caesar-panel_fileControls_o4hfJ {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.65rem;\n    margin-block: 0.25rem 0.75rem;\n} .caesar-panel_fileControls_o4hfJ > button {\n    flex: 0 1 auto;\n    width: auto;\n    min-width: min(8rem, 100%);\n    max-width: 100%;\n} .caesar-panel_phraseEditor_nq9q1 {\n    display: grid;\n    gap: 0.5rem;\n    -webkit-margin-after: 0.75rem;\n            margin-block-end: 0.75rem;\n    max-inline-size: 44rem;\n    min-inline-size: 0;\n} .caesar-panel_phraseEditor_nq9q1 label {\n    display: grid;\n    gap: 0.25rem;\n} .caesar-panel_phraseEditor_nq9q1 :is(select, textarea, input) {\n    box-sizing: border-box;\n    font: inherit;\n    max-inline-size: 100%;\n} .caesar-panel_phraseEditor_nq9q1 textarea {\n    min-block-size: 4rem;\n} .caesar-panel_phraseEditor_nq9q1 input[type=\"checkbox\"] {\n    justify-self: start;\n} .caesar-panel_phraseEditor_nq9q1 .caesar-panel_encryptedOption_nNvFY {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n} .caesar-panel_rulesLayout_1PbIV {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 1rem;\n} .caesar-panel_rulesLayout_1PbIV > div {\n    flex: 2 1 24rem;\n    min-width: 0;\n} .caesar-panel_rulesLayout_1PbIV > aside {\n    flex: 1 1 16rem;\n    min-width: 0;\n} .caesar-panel_rulesText_Jd5\\+H {\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n} .caesar-panel_panel_pg9XC {\n    min-width: 0;\n    padding: var(--sardu-block-layout-inset);\n    overflow-wrap: anywhere;\n} .caesar-panel_panel_pg9XC h3 {\n    font: inherit;\n    font-weight: bold;\n} .caesar-panel_challengeTitle_1GAiQ, .caesar-panel_challengeSettings_\\+luvj, .caesar-panel_challengeKey_fRbs6 {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.45rem;\n} .caesar-panel_challengeTitle_1GAiQ {\n    margin: 0;\n    font-size: 1.65em;\n} .caesar-panel_challengeInstruction_Qw0FT {\n    margin-block: 0.35rem 0.6rem;\n} .caesar-panel_challengeSettings_\\+luvj {\n    gap: 0.4rem 1rem;\n} .caesar-panel_challengeIcon_66NKi {\n    font-family: \"Segoe UI Emoji\", sans-serif;\n    line-height: 1.15;\n    flex: none;\n} .caesar-panel_panel_pg9XC input,\n.caesar-panel_panel_pg9XC button {\n    font: inherit;\n} .caesar-panel_panel_pg9XC input,\n.caesar-panel_panel_pg9XC form button {\n    box-sizing: border-box;\n    min-height: 3.25rem;\n} .caesar-panel_panel_pg9XC input {\n    flex: 1 1 auto;\n    min-width: 0;\n    max-width: 100%;\n} .caesar-panel_details_SSv2X {\n    display: flex;\n    flex-wrap: wrap;\n    gap: var(--sardu-block-layout-inset);\n} .caesar-panel_answerControls_BSwdk {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: flex-start;\n    gap: 0.65rem;\n    -webkit-margin-before: 0.35rem;\n            margin-block-start: 0.35rem;\n} .caesar-panel_answerControls_BSwdk > input {\n    flex: 1 1 14rem;\n} .caesar-panel_answerControls_BSwdk > button {\n    flex: 0 0 auto;\n    max-inline-size: 100%;\n} .caesar-panel_legendScroll_TACIG {\n    max-width: 100%;\n    overflow-x: auto;\n} .caesar-panel_legend_C2JjN {\n    width: 100%;\n    border-collapse: collapse;\n    font: inherit;\n    font-size: 1.125em;\n} .caesar-panel_legend_C2JjN th,\n.caesar-panel_legend_C2JjN td {\n    border: 1px solid currentColor;\n    padding: 0.5rem 0.125rem;\n    text-align: center;\n    vertical-align: middle;\n    white-space: nowrap;\n} .caesar-panel_legend_C2JjN td {\n    font-style: italic;\n} .caesar-panel_message_H7AmX,\n.caesar-panel_panel_pg9XC input,\n.caesar-panel_letterFeedback_n\\+c9k,\n.caesar-panel_motivation_eeW5s {\n    font-size: 2em;\n    font-weight: bold;\n} p.caesar-panel_message_H7AmX {\n    font-size: 2.5em;\n} .caesar-panel_letterFeedback_n\\+c9k {\n    margin: 0;\n    white-space: pre-wrap;\n} .caesar-panel_incorrectLetter_vPwO5 {\n    -webkit-text-decoration: underline solid #c00000;\n            text-decoration: underline solid #c00000;\n} .caesar-panel_messageBand_\\+AxdH {\n    -webkit-margin-before: auto;\n            margin-block-start: auto;\n    display: grid;\n    grid-template-columns: minmax(0, min(30%, 16rem)) minmax(0, 1fr);\n    align-items: center;\n    gap: var(--sardu-block-layout-inset);\n    padding: var(--sardu-block-layout-inset);\n    background-color: hsla(215, 100%, 95%, 1);\n} .caesar-panel_portrait_Yy8mW {\n    width: 100%;\n    max-width: 16rem;\n    aspect-ratio: 3 / 4;\n    justify-self: start;\n    align-self: end;\n    object-fit: cover;\n    object-position: center top;\n} .caesar-panel_messageDetails_Plh\\+8 {\n    display: flex;\n    flex-direction: column;\n    align-self: stretch;\n    overflow-wrap: anywhere;\n} .caesar-panel_messageDetails_Plh\\+8 h2,\n.caesar-panel_messageDetails_Plh\\+8 h3,\n.caesar-panel_messageDetails_Plh\\+8 p {\n    margin: 0 0 0.5em;\n} .caesar-panel_messageDetails_Plh\\+8 .caesar-panel_scoreHeading_tKV3c {\n    -webkit-margin-before: auto;\n            margin-block-start: auto;\n}\n\n", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"fileControls": "caesar-panel_fileControls_o4hfJ",
	"phraseEditor": "caesar-panel_phraseEditor_nq9q1",
	"encryptedOption": "caesar-panel_encryptedOption_nNvFY",
	"rulesLayout": "caesar-panel_rulesLayout_1PbIV",
	"rulesText": "caesar-panel_rulesText_Jd5+H",
	"panel": "caesar-panel_panel_pg9XC",
	"challengeTitle": "caesar-panel_challengeTitle_1GAiQ",
	"challengeSettings": "caesar-panel_challengeSettings_+luvj",
	"challengeKey": "caesar-panel_challengeKey_fRbs6",
	"challengeInstruction": "caesar-panel_challengeInstruction_Qw0FT",
	"challengeIcon": "caesar-panel_challengeIcon_66NKi",
	"details": "caesar-panel_details_SSv2X",
	"answerControls": "caesar-panel_answerControls_BSwdk",
	"legendScroll": "caesar-panel_legendScroll_TACIG",
	"legend": "caesar-panel_legend_C2JjN",
	"message": "caesar-panel_message_H7AmX",
	"letterFeedback": "caesar-panel_letterFeedback_n+c9k",
	"motivation": "caesar-panel_motivation_eeW5s",
	"incorrectLetter": "caesar-panel_incorrectLetter_vPwO5",
	"messageBand": "caesar-panel_messageBand_+AxdH",
	"portrait": "caesar-panel_portrait_Yy8mW",
	"messageDetails": "caesar-panel_messageDetails_Plh+8",
	"scoreHeading": "caesar-panel_scoreHeading_tKV3c"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join("");
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === "string") {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, ""]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css":
/*!*********************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./caesar-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_caesar_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/icon.png":
/*!*************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/icon.png ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "icon.png";

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-felice.png":
/*!**********************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/cesare-felice.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/cesare-felice.a264ab4911e87a1cbc6e.png";

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-malinconico.png":
/*!***************************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/cesare-malinconico.png ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/cesare-malinconico.b101675ab33c9f55a1e5.png";

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/cesare-neutro.png":
/*!**********************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/cesare-neutro.png ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/cesare-neutro.a744083cd0c5eb257e85.png";

/***/ }),

/***/ "../../../../lib/sardu-block-game-events":
/*!**********************************************!*\
  !*** external ["SarduEduHost","GameEvents"] ***!
  \**********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["GameEvents"];

/***/ }),

/***/ "../../../edu-outcome.jsx":
/*!*******************************************!*\
  !*** external ["SarduEduHost","Outcome"] ***!
  \*******************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["Outcome"];

/***/ }),

/***/ "../../../preferences":
/*!***********************************************!*\
  !*** external ["SarduEduHost","Preferences"] ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["Preferences"];

/***/ }),

/***/ "prop-types":
/*!*********************************************!*\
  !*** external ["SarduEduHost","PropTypes"] ***!
  \*********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["PropTypes"];

/***/ }),

/***/ "react":
/*!*****************************************!*\
  !*** external ["SarduEduHost","React"] ***!
  \*****************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["React"];

/***/ }),

/***/ "react-intl":
/*!*********************************************!*\
  !*** external ["SarduEduHost","ReactIntl"] ***!
  \*********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ReactIntl"];

/***/ }),

/***/ "../../../edu-rules-example.jsx":
/*!************************************************!*\
  !*** external ["SarduEduHost","RulesExample"] ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["RulesExample"];

/***/ }),

/***/ "../../../../components/arduino-code-panel/arduino-code-panel.css":
/*!*************************************************!*\
  !*** external ["SarduEduHost","controlStyles"] ***!
  \*************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["controlStyles"];

/***/ }),

/***/ "format-message":
/*!*************************************************!*\
  !*** external ["SarduEduHost","formatMessage"] ***!
  \*************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["formatMessage"];

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/frasi.json":
/*!***************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/frasi.json ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"frasi":[{"testo":"Impariamo insieme","azione":"entrambe"},{"testo":"Connetti la mente","azione":"entrambe"},{"testo":"Uso la tecnologia","azione":"entrambe"},{"testo":"Imparo divertendomi","azione":"entrambe"},{"testo":"Imparare è semplice","azione":"entrambe"},{"testo":"Scoprire è bello","azione":"entrambe"},{"testo":"Essere curiosi è bello","azione":"entrambe"},{"testo":"Fare domande ci fa crescere","azione":"entrambe"},{"testo":"Scoprire cose nuove è fantastico","azione":"entrambe"},{"testo":"Ogni giorno imparo qualcosa","azione":"entrambe"},{"testo":"Imparare ci aiuta a crescere","azione":"entrambe"},{"testo":"Le idee crescono insieme","azione":"entrambe"},{"testo":"Sbagliare aiuta a imparare","azione":"entrambe"},{"testo":"Con ciò che imparo posso creare","azione":"entrambe"},{"testo":"Le domande aprono porte","azione":"entrambe"},{"testo":"La curiosità accende le idee","azione":"entrambe"},{"testo":"Mi piace capire come funziona","azione":"entrambe"},{"testo":"Oggi esploro qualcosa di nuovo","azione":"entrambe"},{"testo":"Una domanda può cambiare tutto","azione":"entrambe"},{"testo":"Guardo da vicino e scopro di più","azione":"entrambe"},{"testo":"Ascoltare mi fa scoprire nuove idee","azione":"entrambe"},{"testo":"Leggere mi porta lontano","azione":"entrambe"},{"testo":"Imparare mi rende più libero","azione":"entrambe"},{"testo":"Posso provare in tanti modi","azione":"entrambe"},{"testo":"Condividere le idee è bello","azione":"entrambe"},{"testo":"Un piccolo passo conta","azione":"entrambe"},{"testo":"C\'è sempre qualcosa da scoprire","azione":"entrambe"},{"testo":"Imparo anche quando sbaglio","azione":"entrambe"},{"testo":"Una scoperta tira l\'altra","azione":"entrambe"},{"testo":"Un\'idea può diventare realtà","azione":"entrambe"},{"testo":"La scienza inizia con un perché","azione":"entrambe"},{"testo":"Perché il cielo cambia colore?","azione":"entrambe"},{"testo":"La curiosità non ha età","azione":"entrambe"},{"testo":"Faccio domande e cerco risposte","azione":"entrambe"},{"testo":"Anche un dubbio è un buon inizio","azione":"entrambe"},{"testo":"Con la fantasia posso inventare","azione":"entrambe"},{"testo":"Oggi ho tre domande nuove","azione":"entrambe"},{"testo":"Con due idee ne invento una terza","azione":"entrambe"},{"testo":"Imparare apre nuove strade","azione":"entrambe"},{"testo":"Capire una cosa nuova è una gioia","azione":"entrambe"}]}');

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/manifest.json":
/*!******************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/manifest.json ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"id":"sarduBlockCaesar","serviceKey":"caesar","order":10,"catalogOrder":10,"title":{"id":"gui.extension.caesar.name","defaultMessage":"Il cifrario di Cesare"},"description":{"id":"gui.extension.caesar.description","defaultMessage":"Cifra e decifra messaggi segreti."},"manufacturer":"Davide Costa","icon":"icon.png"}');

/***/ }),

/***/ "./src/edu/activities/Coding/CifrarioDiCesare/messages.json":
/*!******************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/messages.json ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('["Ogni tentativo ti insegna qualcosa.","Puoi chiedere aiuto.","Le idee crescono quando le condividi.","Un piccolo passo è già un inizio.","La curiosità apre nuove porte.","Puoi fare una pausa e riprovare.","È bello imparare insieme!","Imparare richiede tempo, e va bene così."]');

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*****************************************************************!*\
  !*** ./src/edu/activities/Coding/CifrarioDiCesare/activity.jsx ***!
  \*****************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _caesar_panel_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./caesar-panel.jsx */ "./src/edu/activities/Coding/CifrarioDiCesare/caesar-panel.jsx");
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/CifrarioDiCesare/extension.js");
/* harmony import */ var _icon_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon.png */ "./src/edu/activities/Coding/CifrarioDiCesare/icon.png");
/* harmony import */ var _manifest_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./manifest.json */ "./src/edu/activities/Coding/CifrarioDiCesare/manifest.json");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  View: _caesar_panel_jsx__WEBPACK_IMPORTED_MODULE_0__["default"],
  Extension: _extension__WEBPACK_IMPORTED_MODULE_1__["default"],
  title: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.title,
  description: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.description,
  iconURL: _icon_png__WEBPACK_IMPORTED_MODULE_2__,
  manufacturer: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.manufacturer
});
})();

window.SarduEduActivity = __webpack_exports__;
/******/ })()
;
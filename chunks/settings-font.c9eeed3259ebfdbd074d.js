(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["settings-font"],{

/***/ "./src/components/menu-bar/font-dialog.jsx":
/*!*************************************************!*\
  !*** ./src/components/menu-bar/font-dialog.jsx ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FontDialog: () => (/* binding */ FontDialog),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _modal_modal_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../modal/modal.jsx */ "./src/components/modal/modal.jsx");
/* harmony import */ var _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-font-catalog */ "./src/lib/sardu-block-font-catalog.js");
/* harmony import */ var _lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-fonts */ "./src/lib/sardu-block-fonts.js");
/* harmony import */ var _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./font-dialog.css */ "./src/components/menu-bar/font-dialog.css");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.







const FontDialog = _ref => {
  let {
    intl,
    onRequestClose
  } = _ref;
  const [applied, setApplied] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.getFonts);
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.getFonts);
  const [sizes, setSizes] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.getFontSizes);
  const [ready, setReady] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [failed, setFailed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const message = key => intl.formatMessage({
    id: "gui.sarduBlock.font.".concat(key)
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    let active = true;
    (0,_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.initializeFonts)().then(value => {
      if (active) {
        setApplied(value);
        setDraft(value);
        setSizes((0,_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.getFontSizes)());
      }
      return (0,_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.loadFontChoices)();
    }).then(() => {
      if (active) setReady(true);
    }, error => {
      console.error('SARDU-Block FontDialog: local font choices failed to load', error);
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, []);
  const cancel = () => {
    if (!busy) onRequestClose();
  };
  const apply = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (event) {
      event.preventDefault();
      if (!ready || busy) return;
      setBusy(true);
      setFailed(false);
      try {
        yield (0,_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.applyFonts)(draft, sizes);
        onRequestClose();
      } catch (error) {
        console.error('SARDU-Block FontDialog: could not apply preferences', draft, error);
        setFailed(true);
        setBusy(false);
      }
    });
    return function apply(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_modal_modal_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].dialog,
    headerClassName: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].header,
    contentLabel: message('title'),
    onRequestClose: cancel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("form", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].form,
    onSubmit: apply
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].groups
  }, Object.keys(_lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.fontOptions).map(key => {
    const selected = _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.fontOptions[key].find(font => font.id === draft[key]);
    const sampleSize = key === 'blocchi' ? (0,_lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.blockSizeRem)(sizes[key]) * _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.BLOCK_TEXT_SVG_SIZE : sizes[key];
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("fieldset", {
      key: key,
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].group,
      disabled: !ready || busy
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("legend", null, message(key)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].dimension
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "sarduBlockFontSize-".concat(key)
    }, message('size')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("select", {
      id: "sarduBlockFontSize-".concat(key),
      name: "sarduBlockFontSize-".concat(key),
      value: sizes[key],
      onChange: event => {
        const value = Number(event.target.value);
        setSizes(previous => _objectSpread(_objectSpread({}, previous), {}, {
          [key]: value
        }));
      }
    }, (0,_lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.fontSizeOptions)(key).map(value => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("option", {
      key: value,
      value: value
    }, value === _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.defaultFontSizes[key] && !Number.isInteger(value) ? message('defaultOption') : "".concat(intl.formatNumber(value)).concat(key === 'blocchi' ? '' : ' px') + (value === _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.defaultFontSizes[key] ? " (".concat(message('default'), ")") : '')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      type: "button",
      title: "".concat(message('reset'), " \u2014 ").concat(message(key)),
      onClick: () => setSizes(previous => _objectSpread(_objectSpread({}, previous), {}, {
        [key]: _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.defaultFontSizes[key]
      }))
    }, message('reset'))), (0,_lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.currentFirst)(_lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.fontOptions[key], applied[key]).map(font => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      key: font.id,
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].choice
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
      type: "radio",
      name: "sarduBlockFont-".concat(key),
      value: font.id,
      checked: draft[key] === font.id,
      onChange: () => setDraft(previous => _objectSpread(_objectSpread({}, previous), {}, {
        [key]: font.id
      }))
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      style: {
        fontFamily: font.stack
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("strong", null, font.name, font.id === applied[key] ? " (".concat(message('current'), ")") : ''), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].description
    }, message(font.description))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].sample,
      style: {
        fontFamily: selected.stack,
        fontWeight: key === 'blocchi' ? selected.weight : 400,
        fontSize: "".concat(sampleSize / (0,_lib_sardu_block_fonts__WEBPACK_IMPORTED_MODULE_4__.getFontSizes)().interfaccia, "rem")
      }
    }, "Lorem ipsum dolor sit amet."));
  })), (!ready || busy) && !failed ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, message('loading')) : null, failed ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert"
  }, message('failed')) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    disabled: !ready || busy,
    onClick: () => setSizes(_objectSpread({}, _lib_sardu_block_font_catalog__WEBPACK_IMPORTED_MODULE_3__.defaultFontSizes))
  }, message('resetAll')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].spacer
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    disabled: busy,
    onClick: cancel
  }, message('cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "submit",
    disabled: !ready || busy
  }, message('apply')))));
};
FontDialog.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(FontDialog));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/font-dialog.css":
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/font-dialog.css ***!
  \*****************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".font-dialog_dialog_svkEm {\n    --sardu-dialog-control-radius: 0.25rem;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n    max-width: calc(100% - 2rem);\n    max-height: calc(100vh - 4rem);\n    max-height: calc(100dvh - 4rem);\n    margin: 2rem auto;\n    display: flex;\n    flex-direction: column;\n    background: white;\n    border-color: #cccc66;\n}\n.font-dialog_dialog_svkEm > div { display: flex; flex-direction: column; min-height: 0; }\n.font-dialog_header_s--pW {\n    background: #003366;\n    flex-shrink: 0;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    justify-content: stretch;\n    height: auto;\n}\n.font-dialog_dialog_svkEm .font-dialog_header_s--pW > div { grid-area: 1 / 1; margin: 0; min-width: 0; }\n.font-dialog_header_s--pW > div:last-child { justify-self: end; }\n.font-dialog_form_kGRKd { display: flex; flex: 1 1 auto; flex-direction: column; min-height: 0; }\n.font-dialog_body_FPv4C { padding: 1.25rem; overflow: auto; min-height: 0; }\n.font-dialog_groups_CHSJu { display: flex; flex-wrap: wrap; gap: 1rem; }\n.font-dialog_group_mJFYI {\n    flex: 1 1 22ch;\n    min-width: 0;\n    margin: 0;\n    padding: 1rem;\n    border: 1px solid #cccc66;\n    border-radius: .25rem;\n}\n.font-dialog_choice_lYTYa {\n    display: flex;\n    align-items: baseline;\n    gap: .5rem;\n    margin-bottom: .75rem;\n    overflow-wrap: anywhere;\n}\n.font-dialog_choice_lYTYa input { flex-shrink: 0; }\n.font-dialog_description_yW2c8 { display: block; font-size: .85em; line-height: 1.4; }\n.font-dialog_sample_aAQN\\+ { overflow-wrap: anywhere; line-height: 1.5; }\n.font-dialog_dimension_doO88 { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem; margin-bottom:1rem; }\n.font-dialog_dimension_doO88 select { flex:1 1 7rem; min-width:0; }\n.font-dialog_form_kGRKd button, .font-dialog_form_kGRKd select {\n    font:inherit;\n    color:var(--sardu-button-foreground, #003366);\n    background:var(--sardu-button-background, white);\n    border:1px solid var(--sardu-button-border, #003366);\n    border-radius:var(--sardu-dialog-control-radius, .25rem);\n    padding:var(--sardu-button-padding, .5em .75em);\n    font-size:var(--sardu-button-font-size, inherit);\n}\n.font-dialog_form_kGRKd button { cursor:pointer; }\n.font-dialog_form_kGRKd button:hover:not(:disabled) { background:#CCCC66; }\n.font-dialog_form_kGRKd button:focus-visible, .font-dialog_form_kGRKd select:focus-visible { outline:.125rem solid #CCCC66; outline-offset:.125rem; }\n.font-dialog_form_kGRKd button:disabled, .font-dialog_form_kGRKd select:disabled { opacity:.55; cursor:default; }\n.font-dialog_actions_cFzzD { display: flex; flex-shrink: 0; flex-wrap: wrap; align-items: center; gap: .75rem; padding: 0 1.25rem 1.25rem; }\n.font-dialog_actions_cFzzD button, .font-dialog_form_kGRKd .font-dialog_action-button_PBNQG { font: inherit; padding: .5em 1em; }\n.font-dialog_form_kGRKd .font-dialog_action-button_PBNQG:hover:not(:disabled) { color: var(--sardu-button-border, #003366) !important; }\n.font-dialog_spacer_JImKf { flex-grow: 1; }\n", "",{"version":3,"sources":["webpack://./src/components/menu-bar/font-dialog.css"],"names":[],"mappings":"AAAA;IACI,sCAAsC;IACtC,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,4BAA4B;IAC5B,8BAA8B;IAC9B,+BAA+B;IAC/B,iBAAiB;IACjB,aAAa;IACb,sBAAsB;IACtB,iBAAiB;IACjB,qBAAqB;AACzB;AACA,kCAAgB,aAAa,EAAE,sBAAsB,EAAE,aAAa,EAAE;AACtE;IACI,mBAAmB;IACnB,cAAc;IACd,aAAa;IACb,qCAAqC;IACrC,wBAAwB;IACxB,YAAY;AAChB;AACA,4DAAwB,gBAAgB,EAAE,SAAS,EAAE,YAAY,EAAE;AACnE,6CAA2B,iBAAiB,EAAE;AAC9C,0BAAQ,aAAa,EAAE,cAAc,EAAE,sBAAsB,EAAE,aAAa,EAAE;AAC9E,0BAAQ,gBAAgB,EAAE,cAAc,EAAE,aAAa,EAAE;AACzD,4BAAU,aAAa,EAAE,eAAe,EAAE,SAAS,EAAE;AACrD;IACI,cAAc;IACd,YAAY;IACZ,SAAS;IACT,aAAa;IACb,yBAAyB;IACzB,qBAAqB;AACzB;AACA;IACI,aAAa;IACb,qBAAqB;IACrB,UAAU;IACV,qBAAqB;IACrB,uBAAuB;AAC3B;AACA,kCAAgB,cAAc,EAAE;AAChC,iCAAe,cAAc,EAAE,gBAAgB,EAAE,gBAAgB,EAAE;AACnE,6BAAU,uBAAuB,EAAE,gBAAgB,EAAE;AACrD,+BAAa,YAAY,EAAE,cAAc,EAAE,kBAAkB,EAAE,SAAS,EAAE,kBAAkB,EAAE;AAC9F,sCAAoB,aAAa,EAAE,WAAW,EAAE;AAChD;IACI,YAAY;IACZ,6CAA6C;IAC7C,gDAAgD;IAChD,oDAAoD;IACpD,wDAAwD;IACxD,+CAA+C;IAC/C,gDAAgD;AACpD;AACA,iCAAe,cAAc,EAAE;AAC/B,sDAAoC,kBAAkB,EAAE;AACxD,6FAAyD,6BAA6B,EAAE,sBAAsB,EAAE;AAChH,mFAA+C,WAAW,EAAE,cAAc,EAAE;AAC5E,6BAAW,aAAa,EAAE,cAAc,EAAE,eAAe,EAAE,mBAAmB,EAAE,WAAW,EAAE,0BAA0B,EAAE;AACzH,8FAAwC,aAAa,EAAE,iBAAiB,EAAE;AAC1E,gFAA4C,qDAAqD,EAAE;AACnG,4BAAU,YAAY,EAAE","sourcesContent":[".dialog {\n    --sardu-dialog-control-radius: 0.25rem;\n    width: max-content;\n    max-width: calc(100% - 2rem);\n    max-height: calc(100vh - 4rem);\n    max-height: calc(100dvh - 4rem);\n    margin: 2rem auto;\n    display: flex;\n    flex-direction: column;\n    background: white;\n    border-color: #cccc66;\n}\n.dialog > div { display: flex; flex-direction: column; min-height: 0; }\n.header {\n    background: #003366;\n    flex-shrink: 0;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    justify-content: stretch;\n    height: auto;\n}\n.dialog .header > div { grid-area: 1 / 1; margin: 0; min-width: 0; }\n.header > div:last-child { justify-self: end; }\n.form { display: flex; flex: 1 1 auto; flex-direction: column; min-height: 0; }\n.body { padding: 1.25rem; overflow: auto; min-height: 0; }\n.groups { display: flex; flex-wrap: wrap; gap: 1rem; }\n.group {\n    flex: 1 1 22ch;\n    min-width: 0;\n    margin: 0;\n    padding: 1rem;\n    border: 1px solid #cccc66;\n    border-radius: .25rem;\n}\n.choice {\n    display: flex;\n    align-items: baseline;\n    gap: .5rem;\n    margin-bottom: .75rem;\n    overflow-wrap: anywhere;\n}\n.choice input { flex-shrink: 0; }\n.description { display: block; font-size: .85em; line-height: 1.4; }\n.sample { overflow-wrap: anywhere; line-height: 1.5; }\n.dimension { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem; margin-bottom:1rem; }\n.dimension select { flex:1 1 7rem; min-width:0; }\n.form button, .form select {\n    font:inherit;\n    color:var(--sardu-button-foreground, #003366);\n    background:var(--sardu-button-background, white);\n    border:1px solid var(--sardu-button-border, #003366);\n    border-radius:var(--sardu-dialog-control-radius, .25rem);\n    padding:var(--sardu-button-padding, .5em .75em);\n    font-size:var(--sardu-button-font-size, inherit);\n}\n.form button { cursor:pointer; }\n.form button:hover:not(:disabled) { background:#CCCC66; }\n.form button:focus-visible, .form select:focus-visible { outline:.125rem solid #CCCC66; outline-offset:.125rem; }\n.form button:disabled, .form select:disabled { opacity:.55; cursor:default; }\n.actions { display: flex; flex-shrink: 0; flex-wrap: wrap; align-items: center; gap: .75rem; padding: 0 1.25rem 1.25rem; }\n.actions button, .form .action-button { font: inherit; padding: .5em 1em; }\n.form .action-button:hover:not(:disabled) { color: var(--sardu-button-border, #003366) !important; }\n.spacer { flex-grow: 1; }\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"dialog": "font-dialog_dialog_svkEm",
	"header": "font-dialog_header_s--pW",
	"form": "font-dialog_form_kGRKd",
	"body": "font-dialog_body_FPv4C",
	"groups": "font-dialog_groups_CHSJu",
	"group": "font-dialog_group_mJFYI",
	"choice": "font-dialog_choice_lYTYa",
	"description": "font-dialog_description_yW2c8",
	"sample": "font-dialog_sample_aAQN+",
	"dimension": "font-dialog_dimension_doO88",
	"actions": "font-dialog_actions_cFzzD",
	"action-button": "font-dialog_action-button_PBNQG",
	"actionButton": "font-dialog_action-button_PBNQG",
	"spacer": "font-dialog_spacer_JImKf"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/menu-bar/font-dialog.css":
/*!*************************************************!*\
  !*** ./src/components/menu-bar/font-dialog.css ***!
  \*************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./font-dialog.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/font-dialog.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_font_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=settings-font.c9eeed3259ebfdbd074d.js.map
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["settings-administration"],{

/***/ "./src/components/menu-bar/administration-dialog.jsx":
/*!***********************************************************!*\
  !*** ./src/components/menu-bar/administration-dialog.jsx ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _modal_modal_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../modal/modal.jsx */ "./src/components/modal/modal.jsx");
/* harmony import */ var _bar_wordmark_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./bar-wordmark.jsx */ "./src/components/menu-bar/bar-wordmark.jsx");
/* harmony import */ var _lib_sardu_block_administration_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-administration.js */ "./src/lib/sardu-block-administration.js");
/* harmony import */ var _lib_sardu_block_administration_cjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-administration.cjs */ "./src/lib/sardu-block-administration.cjs");
/* harmony import */ var _lib_sardu_block_administration_cjs__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_administration_cjs__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _font_dialog_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./font-dialog.css */ "./src/components/menu-bar/font-dialog.css");
/* harmony import */ var _resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./resource-inventory-dialog.css */ "./src/components/menu-bar/resource-inventory-dialog.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.










const AdministrationDialog = _ref => {
  let {
    intl,
    onRequestClose: _onRequestClose
  } = _ref;
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('unlock');
  const [blocked, setBlocked] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const credential = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)('');
  const running = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const message = (key, defaultMessage) => intl.formatMessage({
    id: "gui.sardu.admin.".concat(key),
    defaultMessage
  });
  const title = message('title', 'Administrator');
  const cancel = () => {
    if (mode === 'change' || mode === 'recover') {
      setMode(mode === 'change' ? 'settings' : 'unlock');
      setError(null);
    } else _onRequestClose();
  };
  const submit = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (event) {
      event.preventDefault();
      if (running.current) return;
      const fields = new FormData(event.currentTarget);
      const administration = (0,_lib_sardu_block_administration_js__WEBPACK_IMPORTED_MODULE_4__.getAdministration)();
      running.current = true;
      setBusy(true);
      setError(null);
      try {
        if (mode === 'unlock') {
          const pin = fields.get('credential');
          const settings = yield administration.unlock(pin);
          if (!settings) {
            setError('credential');
            return;
          }
          credential.current = pin;
          setBlocked(settings.removalBlocked);
          setMode('settings');
        } else if (mode === 'settings') {
          if (yield administration.setRemovalBlocked(credential.current, blocked)) _onRequestClose();else setError('credential');
        } else {
          const newPin = fields.get('newPin');
          if (!(0,_lib_sardu_block_administration_cjs__WEBPACK_IMPORTED_MODULE_5__.validPin)(newPin) || newPin !== fields.get('confirmPin')) {
            setError('pin');
          } else if (yield administration.changePin(fields.get('credential'), newPin)) {
            credential.current = '';
            setMode('unlock');
          } else setError('credential');
        }
      } catch (failure) {
        console.error('SARDU-Block administration:', failure);
        setError('storage');
      } finally {
        running.current = false;
        setBusy(false);
      }
    });
    return function submit(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  const isSettings = mode === 'settings';
  const isUnlock = mode === 'unlock';
  const isRecovery = mode === 'recover';
  const pinInput = function pinInput(name, label) {
    let recovery = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].choice
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
      type: "password",
      name: name,
      inputMode: "numeric",
      autoComplete: "off",
      required: true,
      maxLength: recovery ? 16 : 4,
      pattern: recovery ? '[0-9]{16}' : '[0-9]{4}'
    }));
  };
  const errorText = error === 'pin' ? message('pinsMismatch', 'Enter the same four-digit PIN twice.') : error === 'credential' ? message('invalidCredential', 'Incorrect PIN or recovery code.') : message('saveFailed', 'Unable to access the administration settings.');
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_modal_modal_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    modeless: true,
    draggable: true,
    className: "".concat(_font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].dialog, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].dialog, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].downloadWindow),
    headerClassName: "".concat(_font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].header, " ").concat(_menu_bar_css__WEBPACK_IMPORTED_MODULE_6__["default"].menuBarSurface, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].downloadHeader),
    headerTitleClassName: "".concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].downloadHeaderTitle, " ").concat(_menu_bar_css__WEBPACK_IMPORTED_MODULE_6__["default"].fileGroup),
    headerTitle: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_6__["default"].menuBarItem
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_bar_wordmark_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      label: title
    })),
    contentLabel: title,
    onRequestClose: () => {
      if (!running.current) _onRequestClose();
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("form", {
    key: mode,
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].form,
    onSubmit: submit
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].body, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].body, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].administrationColumns)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: _resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].downloadQueue
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("fieldset", {
    className: _resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].administrationControls,
    disabled: busy
  }, isSettings ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
    className: "".concat(_font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].choice, " ").concat(_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].administrationChoice)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    type: "checkbox",
    checked: blocked,
    "aria-describedby": "sardu-block-administration-removal-help",
    onChange: event => setBlocked(event.target.checked)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, message('blockRemoval', 'Block resource removal')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].administrationTooltip,
    id: "sardu-block-administration-removal-help",
    role: "tooltip"
  }, message('removalHelp', 'Prevents removing installed resources from SARDU-Block.'))) : pinInput('credential', isRecovery ? message('recoveryCode', 'Recovery code') : isUnlock ? message('adminPin', 'Administrator PIN') : message('currentPin', 'Current PIN'), isRecovery), !isUnlock && !isSettings && pinInput('newPin', message('newPin', 'New PIN')), !isUnlock && !isSettings && pinInput('confirmPin', message('confirmPin', 'Confirm PIN'))), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert"
  }, errorText)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: _resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_8__["default"].downloadQueue
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].actions
  }, (isUnlock || isSettings) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    disabled: busy,
    onClick: () => {
      setMode(isUnlock ? 'recover' : 'change');
      setError(null);
    }
  }, isUnlock ? message('recover', 'Recover PIN') : message('changePin', 'Change PIN')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _font_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].spacer
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    disabled: busy,
    onClick: cancel
  }, message('cancel', 'Cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "submit",
    disabled: busy
  }, isUnlock ? message('unlock', 'Sign in') : message('apply', 'Apply')))));
};
AdministrationDialog.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AdministrationDialog);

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

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/resource-inventory-dialog.css":
/*!*******************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/resource-inventory-dialog.css ***!
  \*******************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../library/library.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library/library.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n/* layout contants from `layout-constants.js` */\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-header_bKw79 {\n    box-sizing: content-box;\n    height: var(--sardu-menu-bar-height);\n    align-items: stretch;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-header_bKw79 > * {\n    min-height: 0;\n    padding-block: 0;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-header-title_2WkwK {\n    justify-content: flex-start;\n    flex: 1 1 0;\n    min-width: 0;\n    margin: 0;\n    padding-inline: 0;\n    letter-spacing: normal;\n}\r\n\r\n.resource-inventory-dialog_download-header_bKw79 .resource-inventory-dialog_file-menu_5Xiw\\+ {\n    font: var(--sardu-menu-bar-font);\n}\r\n\r\n.resource-inventory-dialog_download-header_bKw79 .resource-inventory-dialog_download-file-menu_EBUKZ {\n    z-index: 2;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_dialog_CqBph {\n    --sardu-resource-dialog-width: calc(48rem + 50px);\n    width: var(--sardu-resource-dialog-width);\n    height: 32rem;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_download-window_TQmac {\n    --sardu-download-inset: 0.5rem;\n    --sardu-download-panel-border: 1px;\n    left: auto;\n    right: 1rem;\n    right: anchor(--sardu-stage-selector right, 1rem);\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_download-window_TQmac {\n    inset-block-start: anchor(--sardu-editor-tab bottom, 4rem);\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_resource-window_m1-fW {\n    inset-block-start: anchor(--sardu-editor-tab bottom, 4rem);\n    right: 1rem;\n    right: min(anchor(--sardu-stage-selector left, 1rem), max(0px, 100vw - var(--sardu-resource-dialog-width)));\n    width: min(var(--sardu-resource-dialog-width), 100vw);\n    height: 72vh;\n    height: var(--sardu-resource-initial-height, 72dvh);\n    min-width: min(27.5rem, 100vw);\n    min-height: min(17rem, 100dvh);\n    max-width: none;\n    max-height: none;\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n}\r\n\r\n.resource-inventory-dialog_resource-wordmark_8ipYM,\n.resource-inventory-dialog_resource-wordmark_8ipYM svg text {\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n    cursor: text;\n}\r\n\r\n.resource-inventory-dialog_resource-tabs_n7FMF .resource-inventory-dialog_resource-tab-list_ajocl {\n    min-width: 0;\n    width: 100%;\n    justify-content: flex-start;\n    padding-inline: 0;\n}\r\n\r\n.resource-inventory-dialog_resource-tabs_n7FMF .resource-inventory-dialog_resource-tab-list_ajocl [role=\"tab\"] {\n    anchor-name: none;\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n    flex-grow: 0;\n    font: var(--sardu-menu-bar-font);\n}\r\n\r\n.resource-inventory-dialog_resource-tab-panel_Qnoa8 {\n    display: none;\n}\r\n\r\n.resource-inventory-dialog_resource-tab-panel-selected_q4v4o {\n    display: block;\n    flex: 1 1 auto;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_dialog_CqBph > div:last-child {\n    flex: 1 1 auto;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_body_lWyI0 {\n    display: flex;\n    flex: 1 1 auto;\n    flex-direction: column;\n    overflow: hidden;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph.resource-inventory-dialog_download-window_TQmac .resource-inventory-dialog_body_lWyI0 {\n    padding-block: var(--sardu-download-inset) 0.375rem;\n    padding-inline: var(--sardu-download-inset);\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_administration-columns_bnvUL {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: var(--sardu-download-inset);\n}\r\n\r\n.resource-inventory-dialog_administration-controls_xvlxR {\n    display: grid;\n    min-width: 0;\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\r\n\r\n.resource-inventory-dialog_administration-controls_xvlxR input[type=\"password\"] {\n    min-width: 0;\n    max-width: 100%;\n}\r\n\r\n.resource-inventory-dialog_administration-columns_bnvUL .resource-inventory-dialog_administration-choice_Y8w7E {\n    position: relative;\n    justify-self: start;\n}\r\n\r\n.resource-inventory-dialog_administration-tooltip_qONS2 {\n    top: 100%;\n    bottom: auto;\n}\r\n\r\n.resource-inventory-dialog_administration-choice_Y8w7E:hover .resource-inventory-dialog_administration-tooltip_qONS2,\n.resource-inventory-dialog_administration-choice_Y8w7E:focus-within .resource-inventory-dialog_administration-tooltip_qONS2 {\n    display: block;\n}\r\n\r\n.resource-inventory-dialog_download-footer_-S7sy {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.375rem;\n    justify-content: flex-end;\n    align-items: stretch;\n    -webkit-margin-before: 0.5rem;\n            margin-block-start: 0.5rem;\n}\r\n\r\n.resource-inventory-dialog_download-option_Ep2BE {\n    display: flex;\n    align-items: center;\n    gap: 0.7em;\n}\r\n\r\n.resource-inventory-dialog_download-status-bar_GUIJf {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) -webkit-max-content;\n    grid-template-columns: minmax(0, 1fr) max-content;\n    align-items: stretch;\n    -webkit-margin-before: 0.375rem;\n            margin-block-start: 0.375rem;\n    border: 1px solid #a7b7c8;\n    min-height: 1.75em;\n    font-variant-numeric: tabular-nums;\n}\r\n\r\n.resource-inventory-dialog_download-status-transfer_Y2bwx {\n    align-self: center;\n    padding-inline: 0.5em;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\r\n\r\n.resource-inventory-dialog_download-status-remaining_HRUVk {\n    display: grid;\n    place-items: center;\n    min-width: calc(2ch + 1em);\n    padding-inline: 0.5em;\n    -webkit-border-start: 1px solid #a7b7c8;\n            border-inline-start: 1px solid #a7b7c8;\n}\r\n\r\n.resource-inventory-dialog_download-option_Ep2BE select {\n    min-width: 0;\n    padding: 0.125em 0.25em;\n}\r\n\r\n.resource-inventory-dialog_file-menu_5Xiw\\+ {\n    position: relative;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n}\r\n\r\n.resource-inventory-dialog_file-menu_5Xiw\\+ summary {\n    cursor: pointer;\n    list-style: none;\n    padding: 0.25rem 0.5rem;\n}\r\n\r\n.resource-inventory-dialog_file-menu_5Xiw\\+ summary::-webkit-details-marker {\n    display: none;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-file-menu_EBUKZ button {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    padding: 0;\n    border: 0;\n    background: transparent;\n    color: inherit;\n    font: inherit;\n    text-align: start;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-file-menu_EBUKZ button:hover:not(:disabled) {\n    background: transparent;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-file-menu_EBUKZ .resource-inventory-dialog_file-submenu-trigger_ft4H4 {\n    display: flex;\n    justify-content: space-between;\n    gap: 0.75rem;\n}\r\n\r\n.resource-inventory-dialog_download-file-menu_EBUKZ li:focus-within > .resource-inventory-dialog_download-file-submenu_KtbNh {\n    display: block;\n}\r\n\r\n.resource-inventory-dialog_download-table_uqIl2 {\n    display: grid;\n    grid-template-columns: minmax(9em, 1fr) 9em 16em 6.2em 2.8em;\n    --sardu-download-control-gap: 0.3em;\n    --sardu-download-grid-color: rgba(0, 0, 0, 0.08);\n    --sardu-download-row-height: 1.75em;\n    font-family: var(--sardu-block-font-blocks, var(--sardu-block-font-ui, sans-serif));\n    font-weight: var(--sardu-block-font-weight, 400);\n    font-variant-numeric: tabular-nums;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O {\n    display: grid;\n    grid-template-columns: subgrid;\n    grid-column: 1 / -1;\n    align-items: center;\n    min-height: var(--sardu-download-row-height);\n    -webkit-border-after: 1px solid var(--sardu-download-grid-color);\n            border-block-end: 1px solid var(--sardu-download-grid-color);\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span {\n    align-self: stretch;\n    align-content: center;\n    padding-inline: 0.45em;\n    white-space: nowrap;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span:not(:last-child) {\n    position: relative;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span:not(:last-child)::after {\n    content: '';\n    position: absolute;\n    inset-block: 0;\n    inset-inline-end: 0;\n    -webkit-border-end: 1px solid var(--sardu-download-grid-color);\n            border-inline-end: 1px solid var(--sardu-download-grid-color);\n    pointer-events: none;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span:first-child {\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span[role=\"cell\"]:nth-child(2),\n.resource-inventory-dialog_download-row_5Lp8O > span[role=\"cell\"]:nth-child(3) {\n    text-align: end;\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span[role=\"columnheader\"] {\n    text-align: start;\n    font-weight: 600;\n}\r\n\r\n.resource-inventory-dialog_empty-download-table_YdkSc {\n    min-height: 100%;\n    grid-template-rows: -webkit-max-content minmax(var(--sardu-download-row-height), 1fr);\n    grid-template-rows: max-content minmax(var(--sardu-download-row-height), 1fr);\n}\r\n\r\n.resource-inventory-dialog_empty-download-row_bIL9O {\n    background: repeating-linear-gradient(to bottom,\n        transparent 0 calc(var(--sardu-download-row-height) - 1px),\n        var(--sardu-download-grid-color) calc(var(--sardu-download-row-height) - 1px) var(--sardu-download-row-height));\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > .resource-inventory-dialog_download-row-commands_6U5F6 {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: var(--sardu-download-control-gap);\n    padding-inline: 0 var(--sardu-download-control-gap);\n}\r\n\r\n.resource-inventory-dialog_download-row_5Lp8O > span:last-child {\n    padding-inline: 0;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_download-row_5Lp8O button {\n    width: 100%;\n    padding: 0.08em 0.25em;\n    line-height: 1.15;\n}\r\n\r\n.resource-inventory-dialog_download-transfer_bbCkW progress {\n    display: block;\n    width: 100%;\n    height: 0.35em;\n}\r\n\r\n.resource-inventory-dialog_download-boxes_A-D85 {\n    display: grid;\n    flex: 1 1 auto;\n    min-height: 0;\n    grid-template-rows: minmax(0, 3fr) minmax(0, 2fr);\n    gap: var(--sardu-download-inset);\n}\r\n\r\n.resource-inventory-dialog_download-queue_sl-Qr,\n.resource-inventory-dialog_download-log_6sw3D {\n    min-height: 0;\n    overflow: auto;\n    scrollbar-gutter: stable;\n    overflow-wrap: anywhere;\n    padding: 0.5rem;\n    border: var(--sardu-download-panel-border) solid #a7b7c8;\n    border-radius: var(--sardu-dialog-control-radius);\n}\r\n\r\n.resource-inventory-dialog_download-queue_sl-Qr {\n    scrollbar-gutter: auto;\n    -webkit-padding-end: var(--sardu-dialog-control-radius);\n            padding-inline-end: var(--sardu-dialog-control-radius);\n}\r\n\r\n.resource-inventory-dialog_download-log_6sw3D {\n    display: grid;\n    grid-template-rows: minmax(0, 1fr) auto;\n    overflow: hidden;\n    scrollbar-gutter: auto;\n    background: #f8f9fa;\n    font-family: var(--sardu-block-font-code, monospace);\n}\r\n\r\n.resource-inventory-dialog_download-log-messages_hv\\+i\\+ {\n    min-height: 0;\n    overflow: auto;\n}\r\n\r\n.resource-inventory-dialog_download-log-messages_hv\\+i\\+ > ul {\n    margin: 0;\n    -webkit-padding-start: 1.25em;\n            padding-inline-start: 1.25em;\n}\r\n\r\n.resource-inventory-dialog_download-log-actions_tqa3T {\n    display: flex;\n    justify-content: flex-end;\n    font-family: var(--sardu-block-font-ui, sans-serif);\n}\r\n\r\n.resource-inventory-dialog_paused-name_U5jiQ {\n    color: #606870;\n}\r\n\r\n.resource-inventory-dialog_scroll_32ZdE {\n    min-height: 0;\n    overflow: auto;\n    scrollbar-gutter: stable;\n}\r\n\r\n.resource-inventory-dialog_table_oBQ1e {\n    width: 100%;\n    min-width: 36.5rem;\n    border-collapse: collapse;\n    -webkit-margin-after: 1rem;\n            margin-block-end: 1rem;\n    text-align: start;\n    table-layout: fixed;\n}\r\n\r\n.resource-inventory-dialog_resource-installed-column_qvgNw { width: 11.5rem; }\r\n\r\n.resource-inventory-dialog_resource-proposed-column_JBREr { width: 7.75rem; }\r\n\r\n.resource-inventory-dialog_resource-state-column_k0ZSU { width: 5.7rem; }\r\n\r\n.resource-inventory-dialog_resource-action-column_SAD8g { width: 2.5rem; }\r\n\r\n.resource-inventory-dialog_resource-cell-text_tQ6FQ {\n    display: block;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_resource-action_Y8a\\+O {\n    display: inline-grid;\n    place-items: center;\n    width: 1.55rem;\n    height: 1.55rem;\n    padding: 0;\n    margin: 0;\n    vertical-align: middle;\n}\r\n\r\n.resource-inventory-dialog_dialog_CqBph .resource-inventory-dialog_resource-action_Y8a\\+O:hover:not(:disabled) {\n    color: var(--sardu-button-border, #003366) !important;\n}\r\n\r\n.resource-inventory-dialog_resource-action_Y8a\\+O svg {\n    width: 0.82rem;\n    height: 0.82rem;\n}\r\n\r\n.resource-inventory-dialog_metrics_dr-IY {\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n}\r\n\r\n.resource-inventory-dialog_table_oBQ1e caption {\n    text-align: start;\n    font-weight: bold;\n    padding-block: 0.5rem;\n}\r\n\r\n.resource-inventory-dialog_table_oBQ1e th,\n.resource-inventory-dialog_table_oBQ1e td {\n    text-align: start;\n    padding: 0.375rem 0.625rem;\n    border-bottom: 1px solid #a7b7c8;\n    overflow-wrap: anywhere;\n}\r\n\r\n.resource-inventory-dialog_table_oBQ1e thead th:last-child,\n.resource-inventory-dialog_table_oBQ1e tbody td:last-child {\n    text-align: center;\n}\r\n\r\n.resource-inventory-dialog_table_oBQ1e td.resource-inventory-dialog_resource-action-cell_LyOe6,\n.resource-inventory-dialog_table_oBQ1e thead th:last-child {\n    padding-inline: 0.25rem;\n}\r\n\r\n.resource-inventory-dialog_minimized-download_hvKhi {\n    position: fixed;\n    right: 0;\n    right: anchor(--sardu-stage-selector right, 0px);\n    inset-block-end: 0;\n    z-index: 490;\n    width: calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem));\n    width: anchor-size(--sardu-stage-selector width, calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem)));\n    height: calc(var(--sardu-block-library-bar-height, 3.25rem) - 0.4rem);\n    display: grid;\n    place-items: center;\n    border: 0;\n    background: #003366;\n    color: white;\n    cursor: pointer;\n}\r\n\r\n.resource-inventory-dialog_minimized-download_hvKhi.resource-inventory-dialog_minimized-resources_C-Ee0 {\n    right: calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem));\n    right: anchor(--sardu-stage-selector left, calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem)));\n}\n", "",{"version":3,"sources":["webpack://./src/css/units.css","webpack://./src/components/menu-bar/resource-inventory-dialog.css"],"names":[],"mappings":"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","sourcesContent":["/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/units.css\";\n\n.dialog .download-header {\n    box-sizing: content-box;\n    height: var(--sardu-menu-bar-height);\n    align-items: stretch;\n}\n\n.dialog .download-header > * {\n    min-height: 0;\n    padding-block: 0;\n}\n\n.dialog .download-header-title {\n    justify-content: flex-start;\n    flex: 1 1 0;\n    min-width: 0;\n    margin: 0;\n    padding-inline: 0;\n    letter-spacing: normal;\n}\n\n.download-header .file-menu {\n    font: var(--sardu-menu-bar-font);\n}\n\n.download-header .download-file-menu {\n    z-index: 2;\n}\n\n.dialog.dialog {\n    --sardu-resource-dialog-width: calc(48rem + 50px);\n    width: var(--sardu-resource-dialog-width);\n    height: 32rem;\n}\n\n.dialog.download-window {\n    --sardu-download-inset: 0.5rem;\n    --sardu-download-panel-border: 1px;\n    left: auto;\n    right: 1rem;\n    right: anchor(--sardu-stage-selector right, 1rem);\n}\n.dialog.dialog.download-window {\n    inset-block-start: anchor(--sardu-editor-tab bottom, 4rem);\n}\n.dialog.dialog.resource-window {\n    inset-block-start: anchor(--sardu-editor-tab bottom, 4rem);\n    right: 1rem;\n    right: min(anchor(--sardu-stage-selector left, 1rem), max(0px, 100vw - var(--sardu-resource-dialog-width)));\n    width: min(var(--sardu-resource-dialog-width), 100vw);\n    height: 72vh;\n    height: var(--sardu-resource-initial-height, 72dvh);\n    min-width: min(27.5rem, 100vw);\n    min-height: min(17rem, 100dvh);\n    max-width: none;\n    max-height: none;\n    user-select: text;\n}\n.resource-wordmark,\n.resource-wordmark svg text {\n    user-select: text;\n    cursor: text;\n}\n.resource-tabs .resource-tab-list {\n    min-width: 0;\n    width: 100%;\n    justify-content: flex-start;\n    padding-inline: 0;\n}\n.resource-tabs .resource-tab-list [role=\"tab\"] {\n    anchor-name: none;\n    user-select: text;\n    flex-grow: 0;\n    font: var(--sardu-menu-bar-font);\n}\n.resource-tab-panel {\n    display: none;\n}\n.resource-tab-panel-selected {\n    display: block;\n    flex: 1 1 auto;\n}\n\n.dialog.dialog > div:last-child {\n    flex: 1 1 auto;\n}\n\n.dialog .body {\n    display: flex;\n    flex: 1 1 auto;\n    flex-direction: column;\n    overflow: hidden;\n}\n.dialog.download-window .body {\n    padding-block: var(--sardu-download-inset) 0.375rem;\n    padding-inline: var(--sardu-download-inset);\n}\n.dialog .administration-columns {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: var(--sardu-download-inset);\n}\n.administration-controls {\n    display: grid;\n    min-width: 0;\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n.administration-controls input[type=\"password\"] {\n    min-width: 0;\n    max-width: 100%;\n}\n.administration-columns .administration-choice {\n    position: relative;\n    justify-self: start;\n}\n.administration-tooltip {\n    composes: hardware-resource-download-tooltip from \"../library/library.css\";\n    top: 100%;\n    bottom: auto;\n}\n.administration-choice:hover .administration-tooltip,\n.administration-choice:focus-within .administration-tooltip {\n    display: block;\n}\n.download-footer {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.375rem;\n    justify-content: flex-end;\n    align-items: stretch;\n    margin-block-start: 0.5rem;\n}\n.download-option {\n    display: flex;\n    align-items: center;\n    gap: 0.7em;\n}\n.download-status-bar {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) max-content;\n    align-items: stretch;\n    margin-block-start: 0.375rem;\n    border: 1px solid #a7b7c8;\n    min-height: 1.75em;\n    font-variant-numeric: tabular-nums;\n}\n.download-status-transfer {\n    align-self: center;\n    padding-inline: 0.5em;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n.download-status-remaining {\n    display: grid;\n    place-items: center;\n    min-width: calc(2ch + 1em);\n    padding-inline: 0.5em;\n    border-inline-start: 1px solid #a7b7c8;\n}\n.download-option select {\n    min-width: 0;\n    padding: 0.125em 0.25em;\n}\n.file-menu {\n    position: relative;\n    width: max-content;\n}\n.file-menu summary {\n    cursor: pointer;\n    list-style: none;\n    padding: 0.25rem 0.5rem;\n}\n.file-menu summary::-webkit-details-marker {\n    display: none;\n}\n.dialog .download-file-menu button {\n    display: flex;\n    align-items: center;\n    width: 100%;\n    padding: 0;\n    border: 0;\n    background: transparent;\n    color: inherit;\n    font: inherit;\n    text-align: start;\n}\n.dialog .download-file-menu button:hover:not(:disabled) {\n    background: transparent;\n}\n.dialog .download-file-menu .file-submenu-trigger {\n    display: flex;\n    justify-content: space-between;\n    gap: 0.75rem;\n}\n.download-file-menu li:focus-within > .download-file-submenu {\n    display: block;\n}\n.download-table {\n    display: grid;\n    grid-template-columns: minmax(9em, 1fr) 9em 16em 6.2em 2.8em;\n    --sardu-download-control-gap: 0.3em;\n    --sardu-download-grid-color: rgba(0, 0, 0, 0.08);\n    --sardu-download-row-height: 1.75em;\n    font-family: var(--sardu-block-font-blocks, var(--sardu-block-font-ui, sans-serif));\n    font-weight: var(--sardu-block-font-weight, 400);\n    font-variant-numeric: tabular-nums;\n}\n.download-row {\n    display: grid;\n    grid-template-columns: subgrid;\n    grid-column: 1 / -1;\n    align-items: center;\n    min-height: var(--sardu-download-row-height);\n    border-block-end: 1px solid var(--sardu-download-grid-color);\n}\n.download-row > span {\n    align-self: stretch;\n    align-content: center;\n    padding-inline: 0.45em;\n    white-space: nowrap;\n}\n.download-row > span:not(:last-child) {\n    position: relative;\n}\n.download-row > span:not(:last-child)::after {\n    content: '';\n    position: absolute;\n    inset-block: 0;\n    inset-inline-end: 0;\n    border-inline-end: 1px solid var(--sardu-download-grid-color);\n    pointer-events: none;\n}\n.download-row > span:first-child {\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n.download-row > span[role=\"cell\"]:nth-child(2),\n.download-row > span[role=\"cell\"]:nth-child(3) {\n    text-align: end;\n}\n.download-row > span[role=\"columnheader\"] {\n    text-align: start;\n    font-weight: 600;\n}\n.empty-download-table {\n    min-height: 100%;\n    grid-template-rows: max-content minmax(var(--sardu-download-row-height), 1fr);\n}\n.empty-download-row {\n    background: repeating-linear-gradient(to bottom,\n        transparent 0 calc(var(--sardu-download-row-height) - 1px),\n        var(--sardu-download-grid-color) calc(var(--sardu-download-row-height) - 1px) var(--sardu-download-row-height));\n}\n.download-row > .download-row-commands {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: var(--sardu-download-control-gap);\n    padding-inline: 0 var(--sardu-download-control-gap);\n}\n.download-row > span:last-child {\n    padding-inline: 0;\n}\n.dialog .download-row button {\n    width: 100%;\n    padding: 0.08em 0.25em;\n    line-height: 1.15;\n}\n.download-transfer progress {\n    display: block;\n    width: 100%;\n    height: 0.35em;\n}\n.download-boxes {\n    display: grid;\n    flex: 1 1 auto;\n    min-height: 0;\n    grid-template-rows: minmax(0, 3fr) minmax(0, 2fr);\n    gap: var(--sardu-download-inset);\n}\n.download-queue,\n.download-log {\n    min-height: 0;\n    overflow: auto;\n    scrollbar-gutter: stable;\n    overflow-wrap: anywhere;\n    padding: 0.5rem;\n    border: var(--sardu-download-panel-border) solid #a7b7c8;\n    border-radius: var(--sardu-dialog-control-radius);\n}\n.download-queue {\n    scrollbar-gutter: auto;\n    padding-inline-end: var(--sardu-dialog-control-radius);\n}\n.download-log {\n    display: grid;\n    grid-template-rows: minmax(0, 1fr) auto;\n    overflow: hidden;\n    scrollbar-gutter: auto;\n    background: #f8f9fa;\n    font-family: var(--sardu-block-font-code, monospace);\n}\n.download-log-messages {\n    min-height: 0;\n    overflow: auto;\n}\n.download-log-messages > ul {\n    margin: 0;\n    padding-inline-start: 1.25em;\n}\n.download-log-actions {\n    display: flex;\n    justify-content: flex-end;\n    font-family: var(--sardu-block-font-ui, sans-serif);\n}\n.paused-name {\n    color: #606870;\n}\n.scroll {\n    min-height: 0;\n    overflow: auto;\n    scrollbar-gutter: stable;\n}\n\n.table {\n    width: 100%;\n    min-width: 36.5rem;\n    border-collapse: collapse;\n    margin-block-end: 1rem;\n    text-align: start;\n    table-layout: fixed;\n}\n.resource-installed-column { width: 11.5rem; }\n.resource-proposed-column { width: 7.75rem; }\n.resource-state-column { width: 5.7rem; }\n.resource-action-column { width: 2.5rem; }\n.resource-cell-text {\n    display: block;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    user-select: text;\n}\n.dialog .resource-action {\n    display: inline-grid;\n    place-items: center;\n    width: 1.55rem;\n    height: 1.55rem;\n    padding: 0;\n    margin: 0;\n    vertical-align: middle;\n}\n.dialog .resource-action:hover:not(:disabled) {\n    color: var(--sardu-button-border, #003366) !important;\n}\n.resource-action svg {\n    width: 0.82rem;\n    height: 0.82rem;\n}\n.metrics {\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n}\n.table caption {\n    text-align: start;\n    font-weight: bold;\n    padding-block: 0.5rem;\n}\n.table th,\n.table td {\n    text-align: start;\n    padding: 0.375rem 0.625rem;\n    border-bottom: 1px solid #a7b7c8;\n    overflow-wrap: anywhere;\n}\n.table thead th:last-child,\n.table tbody td:last-child {\n    text-align: center;\n}\n.table td.resource-action-cell,\n.table thead th:last-child {\n    padding-inline: 0.25rem;\n}\n\n.minimized-download {\n    position: fixed;\n    right: 0;\n    right: anchor(--sardu-stage-selector right, 0px);\n    inset-block-end: 0;\n    z-index: 490;\n    width: calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem));\n    width: anchor-size(--sardu-stage-selector width, calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem)));\n    height: calc(var(--sardu-block-library-bar-height, 3.25rem) - 0.4rem);\n    display: grid;\n    place-items: center;\n    border: 0;\n    background: #003366;\n    color: white;\n    cursor: pointer;\n}\n.minimized-download.minimized-resources {\n    right: calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem));\n    right: anchor(--sardu-stage-selector left, calc(1.5 * var(--sardu-block-library-bar-height, 3.25rem)));\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"dialog": "resource-inventory-dialog_dialog_CqBph",
	"download-header": "resource-inventory-dialog_download-header_bKw79",
	"downloadHeader": "resource-inventory-dialog_download-header_bKw79",
	"download-header-title": "resource-inventory-dialog_download-header-title_2WkwK",
	"downloadHeaderTitle": "resource-inventory-dialog_download-header-title_2WkwK",
	"file-menu": "resource-inventory-dialog_file-menu_5Xiw+",
	"fileMenu": "resource-inventory-dialog_file-menu_5Xiw+",
	"download-file-menu": "resource-inventory-dialog_download-file-menu_EBUKZ",
	"downloadFileMenu": "resource-inventory-dialog_download-file-menu_EBUKZ",
	"download-window": "resource-inventory-dialog_download-window_TQmac",
	"downloadWindow": "resource-inventory-dialog_download-window_TQmac",
	"resource-window": "resource-inventory-dialog_resource-window_m1-fW",
	"resourceWindow": "resource-inventory-dialog_resource-window_m1-fW",
	"resource-wordmark": "resource-inventory-dialog_resource-wordmark_8ipYM",
	"resourceWordmark": "resource-inventory-dialog_resource-wordmark_8ipYM",
	"resource-tabs": "resource-inventory-dialog_resource-tabs_n7FMF",
	"resourceTabs": "resource-inventory-dialog_resource-tabs_n7FMF",
	"resource-tab-list": "resource-inventory-dialog_resource-tab-list_ajocl",
	"resourceTabList": "resource-inventory-dialog_resource-tab-list_ajocl",
	"resource-tab-panel": "resource-inventory-dialog_resource-tab-panel_Qnoa8",
	"resourceTabPanel": "resource-inventory-dialog_resource-tab-panel_Qnoa8",
	"resource-tab-panel-selected": "resource-inventory-dialog_resource-tab-panel-selected_q4v4o",
	"resourceTabPanelSelected": "resource-inventory-dialog_resource-tab-panel-selected_q4v4o",
	"body": "resource-inventory-dialog_body_lWyI0",
	"administration-columns": "resource-inventory-dialog_administration-columns_bnvUL",
	"administrationColumns": "resource-inventory-dialog_administration-columns_bnvUL",
	"administration-controls": "resource-inventory-dialog_administration-controls_xvlxR",
	"administrationControls": "resource-inventory-dialog_administration-controls_xvlxR",
	"administration-choice": "resource-inventory-dialog_administration-choice_Y8w7E",
	"administrationChoice": "resource-inventory-dialog_administration-choice_Y8w7E",
	"administration-tooltip": "resource-inventory-dialog_administration-tooltip_qONS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["hardware-resource-download-tooltip"] + "",
	"administrationTooltip": "resource-inventory-dialog_administration-tooltip_qONS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["hardware-resource-download-tooltip"] + "",
	"download-footer": "resource-inventory-dialog_download-footer_-S7sy",
	"downloadFooter": "resource-inventory-dialog_download-footer_-S7sy",
	"download-option": "resource-inventory-dialog_download-option_Ep2BE",
	"downloadOption": "resource-inventory-dialog_download-option_Ep2BE",
	"download-status-bar": "resource-inventory-dialog_download-status-bar_GUIJf",
	"downloadStatusBar": "resource-inventory-dialog_download-status-bar_GUIJf",
	"download-status-transfer": "resource-inventory-dialog_download-status-transfer_Y2bwx",
	"downloadStatusTransfer": "resource-inventory-dialog_download-status-transfer_Y2bwx",
	"download-status-remaining": "resource-inventory-dialog_download-status-remaining_HRUVk",
	"downloadStatusRemaining": "resource-inventory-dialog_download-status-remaining_HRUVk",
	"file-submenu-trigger": "resource-inventory-dialog_file-submenu-trigger_ft4H4",
	"fileSubmenuTrigger": "resource-inventory-dialog_file-submenu-trigger_ft4H4",
	"download-file-submenu": "resource-inventory-dialog_download-file-submenu_KtbNh",
	"downloadFileSubmenu": "resource-inventory-dialog_download-file-submenu_KtbNh",
	"download-table": "resource-inventory-dialog_download-table_uqIl2",
	"downloadTable": "resource-inventory-dialog_download-table_uqIl2",
	"download-row": "resource-inventory-dialog_download-row_5Lp8O",
	"downloadRow": "resource-inventory-dialog_download-row_5Lp8O",
	"empty-download-table": "resource-inventory-dialog_empty-download-table_YdkSc",
	"emptyDownloadTable": "resource-inventory-dialog_empty-download-table_YdkSc",
	"empty-download-row": "resource-inventory-dialog_empty-download-row_bIL9O",
	"emptyDownloadRow": "resource-inventory-dialog_empty-download-row_bIL9O",
	"download-row-commands": "resource-inventory-dialog_download-row-commands_6U5F6",
	"downloadRowCommands": "resource-inventory-dialog_download-row-commands_6U5F6",
	"download-transfer": "resource-inventory-dialog_download-transfer_bbCkW",
	"downloadTransfer": "resource-inventory-dialog_download-transfer_bbCkW",
	"download-boxes": "resource-inventory-dialog_download-boxes_A-D85",
	"downloadBoxes": "resource-inventory-dialog_download-boxes_A-D85",
	"download-queue": "resource-inventory-dialog_download-queue_sl-Qr",
	"downloadQueue": "resource-inventory-dialog_download-queue_sl-Qr",
	"download-log": "resource-inventory-dialog_download-log_6sw3D",
	"downloadLog": "resource-inventory-dialog_download-log_6sw3D",
	"download-log-messages": "resource-inventory-dialog_download-log-messages_hv+i+",
	"downloadLogMessages": "resource-inventory-dialog_download-log-messages_hv+i+",
	"download-log-actions": "resource-inventory-dialog_download-log-actions_tqa3T",
	"downloadLogActions": "resource-inventory-dialog_download-log-actions_tqa3T",
	"paused-name": "resource-inventory-dialog_paused-name_U5jiQ",
	"pausedName": "resource-inventory-dialog_paused-name_U5jiQ",
	"scroll": "resource-inventory-dialog_scroll_32ZdE",
	"table": "resource-inventory-dialog_table_oBQ1e",
	"resource-installed-column": "resource-inventory-dialog_resource-installed-column_qvgNw",
	"resourceInstalledColumn": "resource-inventory-dialog_resource-installed-column_qvgNw",
	"resource-proposed-column": "resource-inventory-dialog_resource-proposed-column_JBREr",
	"resourceProposedColumn": "resource-inventory-dialog_resource-proposed-column_JBREr",
	"resource-state-column": "resource-inventory-dialog_resource-state-column_k0ZSU",
	"resourceStateColumn": "resource-inventory-dialog_resource-state-column_k0ZSU",
	"resource-action-column": "resource-inventory-dialog_resource-action-column_SAD8g",
	"resourceActionColumn": "resource-inventory-dialog_resource-action-column_SAD8g",
	"resource-cell-text": "resource-inventory-dialog_resource-cell-text_tQ6FQ",
	"resourceCellText": "resource-inventory-dialog_resource-cell-text_tQ6FQ",
	"resource-action": "resource-inventory-dialog_resource-action_Y8a+O",
	"resourceAction": "resource-inventory-dialog_resource-action_Y8a+O",
	"metrics": "resource-inventory-dialog_metrics_dr-IY",
	"resource-action-cell": "resource-inventory-dialog_resource-action-cell_LyOe6",
	"resourceActionCell": "resource-inventory-dialog_resource-action-cell_LyOe6",
	"minimized-download": "resource-inventory-dialog_minimized-download_hvKhi",
	"minimizedDownload": "resource-inventory-dialog_minimized-download_hvKhi",
	"minimized-resources": "resource-inventory-dialog_minimized-resources_C-Ee0",
	"minimizedResources": "resource-inventory-dialog_minimized-resources_C-Ee0"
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


/***/ }),

/***/ "./src/components/menu-bar/resource-inventory-dialog.css":
/*!***************************************************************!*\
  !*** ./src/components/menu-bar/resource-inventory-dialog.css ***!
  \***************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./resource-inventory-dialog.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/menu-bar/resource-inventory-dialog.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_resource_inventory_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=settings-administration.594ce4a8829a72a0453b.js.map
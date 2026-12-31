(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["webgl-dialog"],{

/***/ "./src/components/webgl-modal/webgl-modal.jsx":
/*!****************************************************!*\
  !*** ./src/components/webgl-modal/webgl-modal.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_modal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-modal */ "./node_modules/react-modal/lib/index.js");
/* harmony import */ var react_modal__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_modal__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./webgl-modal.css */ "./src/components/webgl-modal/webgl-modal.css");
const _excluded = ["intl"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }






const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  label: {
    "id": "gui.webglModal.label",
    "defaultMessage": "Your Browser Does Not Support WebGL"
  }
});
const WebGlModal = _ref => {
  let {
      intl
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement((react_modal__WEBPACK_IMPORTED_MODULE_1___default()), {
    isOpen: true,
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].modalContent,
    contentLabel: intl.formatMessage(_objectSpread({}, messages.label)),
    overlayClassName: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].modalOverlay,
    onRequestClose: props.onBack
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].illustration
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, messages.label)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Unfortunately it looks like your browser or computer {webGlLink}. This technology is needed for Scratch 3.0 to run.",
    id: "gui.webglModal.description",
    values: {
      webGlLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
        className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].faqLink,
        href: "https://get.webgl.org/"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "does not support WebGL",
        id: "gui.webglModal.webgllink"
      }))
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].buttonRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].backButton,
    onClick: props.onBack
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Back",
    id: "gui.webglModal.back"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].faqLinkText
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "To learn more, go to the {previewFaqLink}.",
    id: "gui.webglModal.previewfaq",
    values: {
      previewFaqLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
        className: _webgl_modal_css__WEBPACK_IMPORTED_MODULE_4__["default"].faqLink,
        href: "//scratch.mit.edu/3faq"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "FAQ",
        id: "gui.webglModal.previewfaqlinktext"
      }))
    }
  })))));
};
WebGlModal.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape.isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().bool),
  onBack: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl)(WebGlModal));

/***/ }),

/***/ "./src/containers/webgl-modal.jsx":
/*!****************************************!*\
  !*** ./src/containers/webgl-modal.jsx ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_webgl_modal_webgl_modal_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/webgl-modal/webgl-modal.jsx */ "./src/components/webgl-modal/webgl-modal.jsx");



class WebGlModal extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  handleCancel() {
    window.history.back();
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_webgl_modal_webgl_modal_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
      isRtl: this.props.isRtl,
      onBack: this.handleCancel
    });
  }
}
WebGlModal.propTypes = {
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (WebGlModal);

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/webgl-modal/webgl-modal.css":
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/webgl-modal/webgl-modal.css ***!
  \********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../modal/compatibility-modal.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/modal/compatibility-modal.css");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ./unsupported.png */ "./src/components/webgl-modal/unsupported.png");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ body {\n    font-family: var(--sardu-block-font-ui, \"Liberation Sans\", sans-serif);\n} h2 {\n    font-size: 1.5rem;\n    font-weight: bold;\n} p {\n    font-size: 1rem;\n    line-height: 1.5em;\n} .webgl-modal_modal-overlay_xIrJa {\n} .webgl-modal_modal-content_zIatb {\n} .webgl-modal_illustration_25YLJ {\n    width: 100%;\n    height: 208px;\n    background-color: #003366;\n    background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n    background-size: cover;\n} [dir=\"rtl\"] .webgl-modal_illustration_25YLJ {\n    transform: scaleX(-1);\n} .webgl-modal_body_S02RN {\n} /* Confirmation buttons at the bottom of the modal */ .webgl-modal_button-row_UXOBw {\n} .webgl-modal_faq-link-text_Z8kUs {\n} .webgl-modal_faq-link_ivn-4 {\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/css/typography.css","webpack://./src/components/webgl-modal/webgl-modal.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,ECrB/C;IACI,sEAAsE;AAC1E,EAEA;IACI,iBAAiB;IACjB,iBAAiB;AACrB,EAEA;IACI,eAAe;IACf,kBAAkB;AACtB,ECRA;AAEA,EAEA;AAEA,EAEA;IACI,WAAW;IACX,aAAa;IACb,yBAAkC;IAClC,yDAA0C;IAC1C,sBAAsB;AAC1B,EAEA;IACI,qBAAqB;AACzB,EAEA;AAEA,EAEA,oDAAoD,EACpD;AAEA,EAGA;AAEA,EAEA;AAEA","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","body {\n    font-family: var(--sardu-block-font-ui, \"Liberation Sans\", sans-serif);\n}\n\nh2 {\n    font-size: 1.5rem;\n    font-weight: bold;\n}\n\np {\n    font-size: 1rem;\n    line-height: 1.5em;\n}\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n@import \"../../css/typography.css\";\n\n.modal-overlay {\n    composes: modal-overlay from \"../modal/compatibility-modal.css\";\n}\n\n.modal-content {\n    composes: modal-content from \"../modal/compatibility-modal.css\";\n}\n\n.illustration {\n    width: 100%;\n    height: 208px;\n    background-color: $looks-secondary;\n    background-image: url('./unsupported.png');\n    background-size: cover;\n}\n\n[dir=\"rtl\"] .illustration {\n    transform: scaleX(-1);\n}\n\n.body {\n    composes: body from \"../modal/compatibility-modal.css\";\n}\n\n/* Confirmation buttons at the bottom of the modal */\n.button-row {\n    composes: button-row from \"../modal/compatibility-modal.css\";\n}\n\n\n.faq-link-text {\n    composes: faq-link-text from \"../modal/compatibility-modal.css\";\n}\n\n.faq-link {\n    composes: faq-link from \"../modal/compatibility-modal.css\";\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-overlay": "webgl-modal_modal-overlay_xIrJa " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["modal-overlay"] + "",
	"modalOverlay": "webgl-modal_modal-overlay_xIrJa " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["modal-overlay"] + "",
	"modal-content": "webgl-modal_modal-content_zIatb " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["modal-content"] + "",
	"modalContent": "webgl-modal_modal-content_zIatb " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["modal-content"] + "",
	"illustration": "webgl-modal_illustration_25YLJ",
	"body": "webgl-modal_body_S02RN " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["body"] + "",
	"button-row": "webgl-modal_button-row_UXOBw " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"buttonRow": "webgl-modal_button-row_UXOBw " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"faq-link-text": "webgl-modal_faq-link-text_Z8kUs " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["faq-link-text"] + "",
	"faqLinkText": "webgl-modal_faq-link-text_Z8kUs " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["faq-link-text"] + "",
	"faq-link": "webgl-modal_faq-link_ivn-4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["faq-link"] + "",
	"faqLink": "webgl-modal_faq-link_ivn-4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["faq-link"] + ""
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/webgl-modal/webgl-modal.css":
/*!****************************************************!*\
  !*** ./src/components/webgl-modal/webgl-modal.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./webgl-modal.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/webgl-modal/webgl-modal.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_webgl_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/webgl-modal/unsupported.png":
/*!****************************************************!*\
  !*** ./src/components/webgl-modal/unsupported.png ***!
  \****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/unsupported.aa52a97a8ebf84287c83.png";

/***/ })

}]);
//# sourceMappingURL=webgl-dialog.a628212810d5560d041c.js.map
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["block-variable-dialog"],{

/***/ "./src/components/prompt/prompt.jsx":
/*!******************************************!*\
  !*** ./src/components/prompt/prompt.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _modal_confirm_actions_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../modal/confirm-actions.jsx */ "./src/components/modal/confirm-actions.jsx");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _prompt_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./prompt.css */ "./src/components/prompt/prompt.css");








const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_1__.defineMessages)({
  forAllSpritesMessage: {
    "id": "gui.gui.variableScopeOptionAllSprites",
    "defaultMessage": "For all sprites"
  },
  forThisSpriteMessage: {
    "id": "gui.gui.variableScopeOptionSpriteOnly",
    "defaultMessage": "For this sprite only"
  },
  cloudVarOptionMessage: {
    "id": "gui.gui.cloudVariableOption",
    "defaultMessage": "Cloud variable (stored on server)"
  },
  availableToAllSpritesMessage: {
    "id": "gui.gui.variablePromptAllSpritesMessage",
    "defaultMessage": "This variable will be available to all sprites."
  },
  listAvailableToAllSpritesMessage: {
    "id": "gui.gui.listPromptAllSpritesMessage",
    "defaultMessage": "This list will be available to all sprites."
  }
});
const PromptComponent = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].modalContent,
  contentLabel: props.title,
  onRequestClose: props.onCancel
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].label
}, props.label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
  autoFocus: true,
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].variableNameTextInput,
  defaultValue: props.defaultValue,
  name: props.label,
  onChange: props.onChange,
  onFocus: props.onFocus,
  onKeyPress: props.onKeyPress
})), props.showVariableOptions ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, props.isStage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].infoMessage
}, props.showListMessage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, messages.listAvailableToAllSpritesMessage) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, messages.availableToAllSpritesMessage)) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].optionsRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
  checked: props.globalSelected,
  name: "variableScopeOption",
  type: "radio",
  value: "global",
  onChange: props.onScopeOptionSelection
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, messages.forAllSpritesMessage)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", {
  className: classnames__WEBPACK_IMPORTED_MODULE_0___default()({
    [_prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].disabledLabel]: props.cloudSelected
  })
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
  checked: !props.globalSelected,
  disabled: props.cloudSelected,
  name: "variableScopeOption",
  type: "radio",
  value: "local",
  onChange: props.onScopeOptionSelection
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, messages.forThisSpriteMessage))), props.showCloudOption ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].cloudOption)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", {
  className: classnames__WEBPACK_IMPORTED_MODULE_0___default()({
    [_prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"].disabledLabel]: !props.canAddCloudVariable
  })
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
  checked: props.cloudSelected && props.canAddCloudVariable,
  disabled: !props.canAddCloudVariable,
  type: "checkbox",
  onChange: props.onCloudVarOptionChange
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, messages.cloudVarOptionMessage))) : null) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_modal_confirm_actions_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  cancelLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Cancel",
    id: "gui.prompt.cancel"
  }),
  confirmLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "OK",
    id: "gui.prompt.ok"
  }),
  styles: _prompt_css__WEBPACK_IMPORTED_MODULE_6__["default"],
  onCancel: props.onCancel,
  onOk: props.onOk
})));
PromptComponent.propTypes = {
  canAddCloudVariable: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  cloudSelected: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  defaultValue: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().string),
  globalSelected: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  isStage: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  showListMessage: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  label: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().string).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onChange: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onCloudVarOptionChange: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onFocus: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onKeyPress: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onOk: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onScopeOptionSelection: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  showCloudOption: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  showVariableOptions: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().string).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PromptComponent);

/***/ }),

/***/ "./src/containers/prompt.jsx":
/*!***********************************!*\
  !*** ./src/containers/prompt.jsx ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_prompt_prompt_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/prompt/prompt.jsx */ "./src/components/prompt/prompt.jsx");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);





class Prompt extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleOk', 'handleScopeOptionSelection', 'handleCancel', 'handleChange', 'handleKeyPress', 'handleCloudVariableOptionChange']);
    this.state = {
      inputValue: '',
      globalSelected: true,
      cloudSelected: false,
      canAddCloudVariable: props.vm && props.vm.runtime.canAddCloudVariable() || false
    };
  }
  handleKeyPress(event) {
    if (event.key === 'Enter') this.handleOk();
  }
  handleFocus(event) {
    event.target.select();
  }
  handleOk() {
    this.props.onOk(this.state.inputValue, {
      scope: this.state.globalSelected ? 'global' : 'local',
      isCloud: this.state.cloudSelected
    });
  }
  handleCancel() {
    this.props.onCancel();
  }
  handleChange(e) {
    this.setState({
      inputValue: e.target.value
    });
  }
  handleScopeOptionSelection(e) {
    this.setState({
      globalSelected: e.target.value === 'global'
    });
  }
  handleCloudVariableOptionChange(e) {
    if (!this.props.showCloudOption) return;
    const checked = e.target.checked;
    this.setState({
      cloudSelected: checked
    });
    if (checked) {
      this.setState({
        globalSelected: true
      });
    }
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_prompt_prompt_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      canAddCloudVariable: this.state.canAddCloudVariable,
      cloudSelected: this.state.cloudSelected,
      defaultValue: this.props.defaultValue,
      globalSelected: this.state.globalSelected,
      isStage: this.props.isStage,
      showListMessage: this.props.showListMessage,
      label: this.props.label,
      showCloudOption: this.props.showCloudOption,
      showVariableOptions: this.props.showVariableOptions,
      title: this.props.title,
      onCancel: this.handleCancel,
      onChange: this.handleChange,
      onCloudVarOptionChange: this.handleCloudVariableOptionChange,
      onFocus: this.handleFocus,
      onKeyPress: this.handleKeyPress,
      onOk: this.handleOk,
      onScopeOptionSelection: this.handleScopeOptionSelection
    });
  }
}
Prompt.propTypes = {
  defaultValue: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  isStage: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool).isRequired,
  showListMessage: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool).isRequired,
  label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  onOk: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  showCloudOption: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool).isRequired,
  showVariableOptions: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
  vm: prop_types__WEBPACK_IMPORTED_MODULE_4___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default()))
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Prompt);

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/prompt/prompt.css":
/*!**********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/prompt/prompt.css ***!
  \**********************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../modal/confirm-actions.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/modal/confirm-actions.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .prompt_modal-content_DQ7en {\n    width: 360px;\n} .prompt_body_PD8df {\n    background: hsla(0, 100%, 100%, 1);\n    padding: 1.5rem 2.25rem;\n} .prompt_body_PD8df input[type=\"checkbox\"],\n.prompt_body_PD8df input[type=\"radio\"] {\n    margin: 3px;\n} .prompt_label_kVZxw {\n    font-weight: 500;\n    margin: 0 0 0.75rem;\n} .prompt_disabled-label_32rcE {\n    opacity: 0.5;\n} .prompt_variable-name-text-input_TnOzG {\n    margin-bottom: 1.5rem;\n    width: 100%;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 5px;\n    padding: 0 1rem;\n    height: 3rem;\n    color: hsla(225, 15%, 40%, 0.75);\n    font-size: .875rem;\n} .prompt_info-message_H3Hb0 {\n    font-weight: normal;\n    font-size: .875rem;\n    margin-bottom: 1.5rem;\n    text-align: center;\n} .prompt_options-row_pEL9j {\n    display: flex;\n    font-weight: normal;\n    justify-content: space-between;\n    margin-bottom: 1.5rem;\n} .prompt_button-row_rxSq7 {\n} .prompt_ok-button_9CK92 {\n} .prompt_cloud-option_ngk7F {\n    display:flex;\n    border-top: 1px dashed hsla(0, 0%, 0%, .25);\n    overflow: visible;\n    padding: 1rem 0;\n    text-align: center;\n    width: 100%;\n    margin: 0 auto;\n} .prompt_cloud-option-text_BNY5- {\n    opacity: .5;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/prompt/prompt.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,YAAY;AAChB,EAEA;IACI,kCAAqB;IACrB,uBAAuB;AAC3B,EAEA;;IAEI,WAAW;AACf,EAEA;IACI,gBAAgB;IAChB,mBAAmB;AACvB,EAEA;IACI,YAAY;AAChB,EAEA;IACI,qBAAqB;IACrB,WAAW;IACX,uCAAuC;IACvC,kBAAkB;IAClB,eAAe;IACf,YAAY;IACZ,gCAAgC;IAChC,kBAAkB;AACtB,EAEA;IACI,mBAAmB;IACnB,kBAAkB;IAClB,qBAAqB;IACrB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,qBAAqB;AACzB,EAEA;AAEA,EAEA;AAEA,EAEA;IACI,YAAY;IACZ,2CAA2C;IAC3C,iBAAiB;IACjB,eAAe;IACf,kBAAkB;IAClB,WAAW;IACX,cAAc;AAClB,EAEA;IACI,WAAW;AACf","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.modal-content {\n    width: 360px;\n}\n\n.body {\n    background: $ui-white;\n    padding: 1.5rem 2.25rem;\n}\n\n.body input[type=\"checkbox\"],\n.body input[type=\"radio\"] {\n    margin: 3px;\n}\n\n.label {\n    font-weight: 500;\n    margin: 0 0 0.75rem;\n}\n\n.disabled-label {\n    opacity: 0.5;\n}\n\n.variable-name-text-input {\n    margin-bottom: 1.5rem;\n    width: 100%;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 5px;\n    padding: 0 1rem;\n    height: 3rem;\n    color: $text-primary-transparent;\n    font-size: .875rem;\n}\n\n.info-message {\n    font-weight: normal;\n    font-size: .875rem;\n    margin-bottom: 1.5rem;\n    text-align: center;\n}\n\n.options-row {\n    display: flex;\n    font-weight: normal;\n    justify-content: space-between;\n    margin-bottom: 1.5rem;\n}\n\n.button-row {\n    composes: button-row from \"../modal/confirm-actions.css\";\n}\n\n.ok-button {\n    composes: ok-button from \"../modal/confirm-actions.css\";\n}\n\n.cloud-option {\n    display:flex;\n    border-top: 1px dashed hsla(0, 0%, 0%, .25);\n    overflow: visible;\n    padding: 1rem 0;\n    text-align: center;\n    width: 100%;\n    margin: 0 auto;\n}\n\n.cloud-option-text {\n    opacity: .5;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-content": "prompt_modal-content_DQ7en",
	"modalContent": "prompt_modal-content_DQ7en",
	"body": "prompt_body_PD8df",
	"label": "prompt_label_kVZxw",
	"disabled-label": "prompt_disabled-label_32rcE",
	"disabledLabel": "prompt_disabled-label_32rcE",
	"variable-name-text-input": "prompt_variable-name-text-input_TnOzG",
	"variableNameTextInput": "prompt_variable-name-text-input_TnOzG",
	"info-message": "prompt_info-message_H3Hb0",
	"infoMessage": "prompt_info-message_H3Hb0",
	"options-row": "prompt_options-row_pEL9j",
	"optionsRow": "prompt_options-row_pEL9j",
	"button-row": "prompt_button-row_rxSq7 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"buttonRow": "prompt_button-row_rxSq7 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"ok-button": "prompt_ok-button_9CK92 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["ok-button"] + "",
	"okButton": "prompt_ok-button_9CK92 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["ok-button"] + "",
	"cloud-option": "prompt_cloud-option_ngk7F",
	"cloudOption": "prompt_cloud-option_ngk7F",
	"cloud-option-text": "prompt_cloud-option-text_BNY5-",
	"cloudOptionText": "prompt_cloud-option-text_BNY5-"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/prompt/prompt.css":
/*!******************************************!*\
  !*** ./src/components/prompt/prompt.css ***!
  \******************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./prompt.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/prompt/prompt.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_prompt_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ })

}]);
//# sourceMappingURL=block-variable-dialog.8a303fc0fe730ac3916d.js.map
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["telemetry-dialog"],{

/***/ "./src/components/telemetry-modal/telemetry-modal.jsx":
/*!************************************************************!*\
  !*** ./src/components/telemetry-modal/telemetry-modal.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var react_modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-modal */ "./node_modules/react-modal/lib/index.js");
/* harmony import */ var react_modal__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_modal__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./telemetry-modal.css */ "./src/components/telemetry-modal/telemetry-modal.css");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }







const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  label: {
    "id": "gui.telemetryOptIn.label",
    "defaultMessage": "Report statistics to improve Scratch"
  },
  bodyText1: {
    "id": "gui.telemetryOptIn.body1",
    "defaultMessage": "The Scratch Team is always looking to better understand how Scratch is used around the world. To help support this effort, you can allow Scratch to automatically send usage information to the Scratch Team."
  },
  bodyText2: {
    "id": "gui.telemetryOptIn.body2",
    "defaultMessage": "The information we collect includes language selection, blocks usage, and some events like saving, loading, and uploading a project. We DO NOT collect any personal information. Please see our {privacyPolicyLink} for more information."
  },
  privacyPolicyLink: {
    "id": "gui.telemetryOptIn.privacyPolicyLink",
    "defaultMessage": "Privacy Policy"
  },
  optInText: {
    "id": "gui.telemetryOptIn.optInText",
    "defaultMessage": "Share my usage data with the Scratch Team"
  },
  optInTooltip: {
    "id": "gui.telemetryOptIn.optInTooltip",
    "defaultMessage": "Enable telemetry"
  },
  optOutText: {
    "id": "gui.telemetryOptIn.optOutText",
    "defaultMessage": "Do not share my usage data with the Scratch Team"
  },
  optOutTooltip: {
    "id": "gui.telemetryOptIn.optOutTooltip",
    "defaultMessage": "Disable telemetry"
  },
  settingWasUpdated: {
    "id": "gui.telemetryOptIn.settingWasUpdated",
    "defaultMessage": "Your setting was updated."
  },
  closeButton: {
    "id": "gui.telemetryOptIn.buttonClose",
    "defaultMessage": "Close"
  }
});

// This should be at least as long as the CSS transition
const SETTING_WAS_UPDATED_DURATION_MS = 3000;
class TelemetryModal extends react__WEBPACK_IMPORTED_MODULE_1__.PureComponent {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleCancel', 'handleOptInOutChanged']);
    this.state = {
      // if the settingWasUpdated message is displayed, this will be the ID of its removal timer
      settingWasUpdatedTimer: null
    };
  }
  componentWillUnmount() {
    if (this.state.settingWasUpdatedTimer) {
      clearTimeout(this.state.settingWasUpdatedTimer);
    }
  }
  handleCancel() {
    this.props.onRequestClose();
    if (this.props.onCancel) {
      this.props.onCancel();
    }
  }
  handleOptInOutChanged(e) {
    if (e.target.value === 'true') {
      if (this.props.onOptIn) {
        this.props.onOptIn();
        this.handleSettingWasUpdated();
      }
    } else if (e.target.value === 'false') {
      if (this.props.onOptOut) {
        this.props.onOptOut();
        this.handleSettingWasUpdated();
      }
    }
  }
  handleSettingWasUpdated() {
    if (this.state.settingWasUpdatedTimer) {
      clearTimeout(this.state.settingWasUpdatedTimer);
    }
    const newTimer = setTimeout(() => this.handleSettingWasUpdatedTimeout(newTimer), SETTING_WAS_UPDATED_DURATION_MS);
    this.setState({
      settingWasUpdatedTimer: newTimer
    });
  }
  handleSettingWasUpdatedTimeout(thisTimer) {
    if (thisTimer !== this.state.settingWasUpdatedTimer) {
      // some other timer has taken over
      return;
    }
    this.setState({
      settingWasUpdatedTimer: null
    });
  }
  render() {
    const isUndecided = typeof this.props.isTelemetryEnabled !== 'boolean';
    const isOff = this.props.isTelemetryEnabled === false;
    const isOn = this.props.isTelemetryEnabled === true;
    const settingWasUpdated = this.state.settingWasUpdatedTimer && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.settingWasUpdated);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement((react_modal__WEBPACK_IMPORTED_MODULE_3___default()), {
      isOpen: true,
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].modalContent,
      contentLabel: this.props.intl.formatMessage(messages.label),
      overlayClassName: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].modalOverlay,
      onRequestClose: this.handleCancel
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      dir: this.props.isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].illustration
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].body
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.bodyText1)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, _extends({}, messages.bodyText2, {
      values: {
        privacyPolicyLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
          className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].privacyPolicyLink,
          href: "https://scratch.mit.edu/privacy_policy/",
          onClick: this.props.onShowPrivacyPolicy,
          target: "_blank",
          rel: "noopener noreferrer"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.privacyPolicyLink))
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].radioButtons
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
      className: isOn ? _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].labelSelected : null
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
      name: "optInOut",
      type: "radio",
      value: "true",
      title: this.props.intl.formatMessage(messages.optInTooltip),
      checked: this.props.isTelemetryEnabled === true,
      onChange: this.handleOptInOutChanged
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.optInText)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
      className: isOff ? _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].labelSelected : null
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
      name: "optInOut",
      type: "radio",
      value: "false",
      title: this.props.intl.formatMessage(messages.optOutTooltip),
      checked: this.props.isTelemetryEnabled === false,
      onChange: this.handleOptInOutChanged
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.optOutText))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].buttonRow
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].settingWasUpdated,
      key: this.state.settingWasUpdatedTimer // restart CSS fade when timer changes
    }, settingWasUpdated), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
      className: _telemetry_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].optIn,
      onClick: this.props.onRequestClose,
      disabled: isUndecided
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.closeButton))))));
  }
}
TelemetryModal.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool),
  isTelemetryEnabled: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool),
  // false=disabled, true=enabled, undefined=undecided
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func),
  onOptIn: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onOptOut: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func),
  onShowPrivacyPolicy: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(TelemetryModal));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/telemetry-modal/telemetry-modal.css":
/*!****************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/telemetry-modal/telemetry-modal.css ***!
  \****************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_GET_URL_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
var ___CSS_LOADER_URL_IMPORT_0___ = __webpack_require__(/*! ./telemetry-modal-header.png */ "./src/components/telemetry-modal/telemetry-modal-header.png");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = ___CSS_LOADER_GET_URL_IMPORT___(___CSS_LOADER_URL_IMPORT_0___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ body {\n    font-family: var(--sardu-block-font-ui, \"Liberation Sans\", sans-serif);\n} h2 {\n    font-size: 1.5rem;\n    font-weight: bold;\n} p {\n    font-size: 1rem;\n    line-height: 1.5em;\n} /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ /* from scratch-www */ .telemetry-modal_modal-overlay_c7i9d {\n    position: fixed;\n    top: 0;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    z-index: 510;\n    background-color: hsla(215, 100%, 65%, 0.9);\n} .telemetry-modal_modal-content_S2Es0 {\n    margin: 100px auto;\n    outline: none;\n    border: .25rem solid hsla(0, 100%, 100%, 0.25);\n    padding: 0;\n    border-radius: 0.5rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    width: 640px;\n\n    color: hsla(225, 15%, 40%, 1);\n    overflow: hidden;\n} .telemetry-modal_illustration_S-J7q {\n    width: 100%;\n    height: 123px;\n    background-color: #003366;\n    background-image: url(" + ___CSS_LOADER_URL_REPLACEMENT_0___ + ");\n    background-size: cover;\n} .telemetry-modal_body_jyKD7 {\n    background: hsla(0, 100%, 100%, 1);\n    padding: 1.5rem 2.25rem;\n} .telemetry-modal_privacy-policy-link_ifOKf {\n    color: #003366;\n    text-decoration: none;\n} /* stack the radio buttons vertically, not horizontally */ .telemetry-modal_radio-buttons_F0YFi label {\n    display: block;\n    margin: 0.5rem;\n    transition: all .125s ease;\n    background-color: hsla(0, 0%, 95%, 1);\n    border-radius: .5rem;\n    margin: 0 auto 0.375rem;\n    align-items: center;\n    padding: 1rem 0;\n    vertical-align: middle;\n} .telemetry-modal_radio-buttons_F0YFi label:hover {\n    background-color: hsla(215, 100%, 65%, .1);\n} .telemetry-modal_radio-buttons_F0YFi label.telemetry-modal_label-selected_0wvWx,\n.telemetry-modal_radio-buttons_F0YFi label.telemetry-modal_label-selected_0wvWx:hover {\n    background-color: hsla(215, 100%, 65%, .25);\n} .telemetry-modal_radio-buttons_F0YFi input[type=\"radio\"] {\n    margin: -1px 0.75rem 1px;\n    border: 1px solid hsla(0, 0%, 0%, .1);\n    border-radius: 50%;\n    width: 1rem;\n    height: 1rem;\n    -webkit-appearance: none;\n       -moz-appearance: none;\n            appearance: none;\n    background-color: hsla(0, 100%, 100%, 1);\n    vertical-align: middle;\n} .telemetry-modal_radio-buttons_F0YFi input[type=\"radio\"]:checked,\n.telemetry-modal_radio-buttons_F0YFi input[type=\"radio\"]:focus {\n    box-shadow: 0 0 0 2px hsla(215, 100%, 65%, .25);\n    outline: none;\n} .telemetry-modal_radio-buttons_F0YFi input[type=\"radio\"]:checked {\n    transition: all .25s ease;\n    background-color: hsla(0, 100%, 100%, 1);\n    border: 1px solid #003366;\n} .telemetry-modal_radio-buttons_F0YFi input[type=\"radio\"]:checked::after {\n    display: block;\n    margin: 0.125rem;\n    border-radius: 50%;\n    background-color: #003366;\n    width: .625rem;\n    height: .625rem;\n    content: \"\";\n} /* Confirmation buttons at the bottom of the modal */ .telemetry-modal_button-row_kldVn {\n    display: flex;\n    flex-flow: row nowrap;\n    justify-content: space-between;\n    align-items: baseline;\n\n    margin: 1.5rem 0;\n    font-weight: bolder;\n} @keyframes telemetry-modal_fade-out_2jmXw {\n    0% {opacity: 1}\n    100% {opacity: 0}\n} .telemetry-modal_setting-was-updated_VQSxV {\n    animation: telemetry-modal_fade-out_2jmXw 3s ease-out;\n    color: hsla(163, 85%, 40%, 1);\n} .telemetry-modal_button-row_kldVn button {\n    border: 1px solid #003366;\n    border-radius: 0.25rem;\n    padding: 0.5rem 1.5rem;\n    color: white;\n    background: #003366;\n    font-weight: bold;\n    font-size: .875rem;\n    cursor: pointer;\n} .telemetry-modal_button-row_kldVn button:hover {\n    background: hsla(163, 85%, 40%, 1);\n    box-shadow: 0 0 0 6px rgba(0, 51, 102, 0.35);\n} .telemetry-modal_button-row_kldVn button:disabled {\n    background: hsla(225, 15%, 40%, 1);\n    border-color: hsla(0, 0%, 0%, 0.15);\n    box-shadow: none;\n    opacity: 0.25;\n} @media screen and (max-height: 660px) {\n    .telemetry-modal_modal-content_S2Es0 {\n        margin: 5vh auto;\n        width: 90%;\n    }\n} @media screen and (max-height: 540px) {\n    .telemetry-modal_illustration_S-J7q {\n        display: none;\n    }\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/css/typography.css","webpack://./src/css/z-index.css","webpack://./src/components/telemetry-modal/telemetry-modal.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,ECrB/C;IACI,sEAAsE;AAC1E,EAEA;IACI,iBAAiB;IACjB,iBAAiB;AACrB,EAEA;IACI,eAAe;IACf,kBAAkB;AACtB,ECZA;;;;CAIC,EAED,+CAA+C,EAIzB,wDAAwD,EACxD,iCAAiC,EAC1B,+CAA+C,EAIpD,2DAA2D,EAKnF,oEAAoE,EAEpC,wCAAwC,EAOxE,0DAA0D,ECzB1D,qBAAqB,EAMrB;IACI,eAAe;IACf,MAAM;IACN,OAAO;IACP,QAAQ;IACR,SAAS;IACT,YAAuB;IACvB,2CAAmC;AACvC,EAEA;IACI,kBAAkB;IAClB,aAAa;IACb,8CAA0C;IAC1C,UAAU;IACV,qBAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,YAAY;;IAEZ,6BAAoB;IACpB,gBAAgB;AACpB,EAEA;IACI,WAAW;IACX,aAAa;IACb,yBAAkC;IAClC,yDAAqD;IACrD,sBAAsB;AAC1B,EAEA;IACI,kCAAqB;IACrB,uBAAuB;AAC3B,EAEA;IACI,cAAuB;IACvB,qBAAqB;AACzB,EAEA,yDAAyD,EACzD;IACI,cAAc;IACd,cAAc;IACd,0BAA0B;IAC1B,qCAA0B;IAC1B,oBAAoB;IACpB,uBAAuB;IACvB,mBAAmB;IACnB,eAAe;IACf,sBAAsB;AAC1B,EAEA;IACI,0CAAoC;AACxC,EAEA;;IAEI,2CAAoC;AACxC,EAEA;IACI,wBAAwB;IACxB,qCAA8B;IAC9B,kBAAkB;IAClB,WAAW;IACX,YAAY;IACZ,wBAAgB;OAAhB,qBAAgB;YAAhB,gBAAgB;IAChB,wCAA2B;IAC3B,sBAAsB;AAC1B,EAEA;;IAEI,+CAAwC;IACxC,aAAa;AACjB,EAEA;IACI,yBAAyB;IACzB,wCAA2B;IAC3B,yBAAkC;AACtC,EAEA;IACI,cAAc;IACd,gBAAgB;IAChB,kBAAkB;IAClB,yBAAkC;IAClC,cAAc;IACd,eAAe;IACf,WAAW;AACf,EAEA,oDAAoD,EACpD;IACI,aAAa;IACb,qBAAqB;IACrB,8BAA8B;IAC9B,qBAAqB;;IAErB,gBAAgB;IAChB,mBAAmB;AACvB,EAEA;IACI,IAAI,UAAU;IACd,MAAM,UAAU;AACpB,EAEA;IACI,qDAA+B;IAC/B,6BAA0B;AAC9B,EAEA;IACI,yBAAkC;IAClC,sBAAsB;IACtB,sBAAsB;IACtB,YAAY;IACZ,mBAA4B;IAC5B,iBAAiB;IACjB,kBAAkB;IAClB,eAAe;AACnB,EAEA;IACI,kCAA+B;IAC/B,4CAAwC;AAC5C,EAEA;IACI,kCAAyB;IACzB,mCAAmC;IACnC,gBAAgB;IAChB,aAAa;AACjB,EAEA;IACI;QACI,gBAAgB;QAChB,UAAU;IACd;AACJ,EAEA;IACI;QACI,aAAa;IACjB;AACJ","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","body {\n    font-family: var(--sardu-block-font-ui, \"Liberation Sans\", sans-serif);\n}\n\nh2 {\n    font-size: 1.5rem;\n    font-weight: bold;\n}\n\np {\n    font-size: 1rem;\n    line-height: 1.5em;\n}\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n@import \"../../css/typography.css\";\n@import \"../../css/z-index.css\";\n\n/* from scratch-www */\n$active-gray: hsla(0, 0%, 0%, .1);\n$ui-blue-10percent: hsla(215, 100%, 65%, .1);\n$ui-blue-25percent:  hsla(215, 100%, 65%, .25);\n$ui-gray: hsla(0, 0%, 95%, 1);\n\n.modal-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    z-index: $z-index-modal;\n    background-color: $ui-modal-overlay;\n}\n\n.modal-content {\n    margin: 100px auto;\n    outline: none;\n    border: .25rem solid $ui-white-transparent;\n    padding: 0;\n    border-radius: $space;\n    user-select: none;\n    width: 640px;\n\n    color: $text-primary;\n    overflow: hidden;\n}\n\n.illustration {\n    width: 100%;\n    height: 123px;\n    background-color: $looks-secondary;\n    background-image: url('./telemetry-modal-header.png');\n    background-size: cover;\n}\n\n.body {\n    background: $ui-white;\n    padding: 1.5rem 2.25rem;\n}\n\n.privacy-policy-link {\n    color: $looks-secondary;\n    text-decoration: none;\n}\n\n/* stack the radio buttons vertically, not horizontally */\n.radio-buttons label {\n    display: block;\n    margin: 0.5rem;\n    transition: all .125s ease;\n    background-color: $ui-gray;\n    border-radius: .5rem;\n    margin: 0 auto 0.375rem;\n    align-items: center;\n    padding: 1rem 0;\n    vertical-align: middle;\n}\n\n.radio-buttons label:hover {\n    background-color: $ui-blue-10percent;\n}\n\n.radio-buttons label.label-selected,\n.radio-buttons label.label-selected:hover {\n    background-color: $ui-blue-25percent;\n}\n\n.radio-buttons input[type=\"radio\"] {\n    margin: -1px 0.75rem 1px;\n    border: 1px solid $active-gray;\n    border-radius: 50%;\n    width: 1rem;\n    height: 1rem;\n    appearance: none;\n    background-color: $ui-white;\n    vertical-align: middle;\n}\n\n.radio-buttons input[type=\"radio\"]:checked,\n.radio-buttons input[type=\"radio\"]:focus {\n    box-shadow: 0 0 0 2px $ui-blue-25percent;\n    outline: none;\n}\n\n.radio-buttons input[type=\"radio\"]:checked {\n    transition: all .25s ease;\n    background-color: $ui-white;\n    border: 1px solid $looks-secondary;\n}\n\n.radio-buttons input[type=\"radio\"]:checked::after {\n    display: block;\n    margin: 0.125rem;\n    border-radius: 50%;\n    background-color: $looks-secondary;\n    width: .625rem;\n    height: .625rem;\n    content: \"\";\n}\n\n/* Confirmation buttons at the bottom of the modal */\n.button-row {\n    display: flex;\n    flex-flow: row nowrap;\n    justify-content: space-between;\n    align-items: baseline;\n\n    margin: 1.5rem 0;\n    font-weight: bolder;\n}\n\n@keyframes fade-out {\n    0% {opacity: 1}\n    100% {opacity: 0}\n}\n\n.setting-was-updated {\n    animation: fade-out 3s ease-out;\n    color: $extensions-primary;\n}\n\n.button-row button {\n    border: 1px solid $looks-secondary;\n    border-radius: 0.25rem;\n    padding: 0.5rem 1.5rem;\n    color: white;\n    background: $looks-secondary;\n    font-weight: bold;\n    font-size: .875rem;\n    cursor: pointer;\n}\n\n.button-row button:hover {\n    background: $extensions-primary;\n    box-shadow: 0 0 0 6px $looks-transparent;\n}\n\n.button-row button:disabled {\n    background: $text-primary;\n    border-color: $ui-black-transparent;\n    box-shadow: none;\n    opacity: 0.25;\n}\n\n@media screen and (max-height: 660px) {\n    .modal-content {\n        margin: 5vh auto;\n        width: 90%;\n    }\n}\n\n@media screen and (max-height: 540px) {\n    .illustration {\n        display: none;\n    }\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-overlay": "telemetry-modal_modal-overlay_c7i9d",
	"modalOverlay": "telemetry-modal_modal-overlay_c7i9d",
	"modal-content": "telemetry-modal_modal-content_S2Es0",
	"modalContent": "telemetry-modal_modal-content_S2Es0",
	"illustration": "telemetry-modal_illustration_S-J7q",
	"body": "telemetry-modal_body_jyKD7",
	"privacy-policy-link": "telemetry-modal_privacy-policy-link_ifOKf",
	"privacyPolicyLink": "telemetry-modal_privacy-policy-link_ifOKf",
	"radio-buttons": "telemetry-modal_radio-buttons_F0YFi",
	"radioButtons": "telemetry-modal_radio-buttons_F0YFi",
	"label-selected": "telemetry-modal_label-selected_0wvWx",
	"labelSelected": "telemetry-modal_label-selected_0wvWx",
	"button-row": "telemetry-modal_button-row_kldVn",
	"buttonRow": "telemetry-modal_button-row_kldVn",
	"setting-was-updated": "telemetry-modal_setting-was-updated_VQSxV",
	"settingWasUpdated": "telemetry-modal_setting-was-updated_VQSxV",
	"fade-out": "telemetry-modal_fade-out_2jmXw",
	"fadeOut": "telemetry-modal_fade-out_2jmXw"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/telemetry-modal/telemetry-modal.css":
/*!************************************************************!*\
  !*** ./src/components/telemetry-modal/telemetry-modal.css ***!
  \************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./telemetry-modal.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/telemetry-modal/telemetry-modal.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_telemetry_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/telemetry-modal/telemetry-modal-header.png":
/*!*******************************************************************!*\
  !*** ./src/components/telemetry-modal/telemetry-modal-header.png ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/telemetry-modal-header.93babda8f98fc8009c28.png";

/***/ })

}]);
//# sourceMappingURL=telemetry-dialog.7a2336341206fded27f8.js.map
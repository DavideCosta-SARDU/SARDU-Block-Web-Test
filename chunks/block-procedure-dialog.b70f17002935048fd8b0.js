(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["block-procedure-dialog"],{

/***/ "./src/components/custom-procedures/custom-procedures.jsx":
/*!****************************************************************!*\
  !*** ./src/components/custom-procedures/custom-procedures.jsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _modal_confirm_actions_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../modal/confirm-actions.jsx */ "./src/components/modal/confirm-actions.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _icon_boolean_input_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icon--boolean-input.svg */ "./src/components/custom-procedures/icon--boolean-input.svg");
/* harmony import */ var _icon_text_input_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./icon--text-input.svg */ "./src/components/custom-procedures/icon--text-input.svg");
/* harmony import */ var _icon_label_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./icon--label.svg */ "./src/components/custom-procedures/icon--label.svg");
/* harmony import */ var _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./custom-procedures.css */ "./src/components/custom-procedures/custom-procedures.css");










const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  myblockModalTitle: {
    "id": "gui.customProcedures.myblockModalTitle",
    "defaultMessage": "Make a Block"
  }
});
const CustomProcedures = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].modalContent,
  contentLabel: props.intl.formatMessage(messages.myblockModalTitle),
  onRequestClose: props.onCancel
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].workspace,
  componentRef: props.componentRef
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionsRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionCard,
  role: "button",
  tabIndex: "0",
  onClick: props.onAddTextNumber
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionIcon,
  src: _icon_text_input_svg__WEBPACK_IMPORTED_MODULE_6__
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionTitle
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "Add an input",
  id: "gui.customProcedures.addAnInputNumberText"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionDescription
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "number or text",
  id: "gui.customProcedures.numberTextType"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionCard,
  role: "button",
  tabIndex: "0",
  onClick: props.onAddBoolean
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionIcon,
  src: _icon_boolean_input_svg__WEBPACK_IMPORTED_MODULE_5__
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionTitle
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "Add an input",
  id: "gui.customProcedures.addAnInputBoolean"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionDescription
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "boolean",
  id: "gui.customProcedures.booleanType"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionCard,
  role: "button",
  tabIndex: "0",
  onClick: props.onAddLabel
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionIcon,
  src: _icon_label_svg__WEBPACK_IMPORTED_MODULE_7__
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].optionTitle
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "Add a label",
  id: "gui.customProcedures.addALabel"
})))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"].checkboxRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
  checked: props.warp,
  type: "checkbox",
  onChange: props.onToggleWarp
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
  defaultMessage: "Run without screen refresh",
  id: "gui.customProcedures.runWithoutScreenRefresh"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_modal_confirm_actions_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  cancelLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Cancel",
    id: "gui.customProcedures.cancel"
  }),
  confirmLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "OK",
    id: "gui.customProcedures.ok"
  }),
  styles: _custom_procedures_css__WEBPACK_IMPORTED_MODULE_8__["default"],
  onCancel: props.onCancel,
  onOk: props.onOk
})));
CustomProcedures.propTypes = {
  componentRef: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape,
  onAddBoolean: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onAddLabel: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onAddTextNumber: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onOk: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onToggleWarp: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  warp: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)(CustomProcedures));

/***/ }),

/***/ "./src/containers/custom-procedures.jsx":
/*!**********************************************!*\
  !*** ./src/containers/custom-procedures.jsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_defaultsdeep__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.defaultsdeep */ "./node_modules/lodash.defaultsdeep/index.js");
/* harmony import */ var lodash_defaultsdeep__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_defaultsdeep__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _components_custom_procedures_custom_procedures_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/custom-procedures/custom-procedures.jsx */ "./src/components/custom-procedures/custom-procedures.jsx");
/* harmony import */ var _lib_blockly_workspace_options__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/blockly-workspace-options */ "./src/lib/blockly-workspace-options.js");
/* harmony import */ var scratch_blocks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! scratch-blocks */ "./src/lib/sardu-block-scratch-blocks.cjs");
/* harmony import */ var scratch_blocks__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(scratch_blocks__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");








class CustomProcedures extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleAddLabel', 'handleAddBoolean', 'handleAddTextNumber', 'handleToggleWarp', 'handleCancel', 'handleOk', 'setBlocks']);
    this.state = {
      rtlOffset: 0,
      warp: false
    };
  }
  componentWillUnmount() {
    if (this.workspace) {
      this.workspace.dispose();
    }
  }
  setBlocks(blocksRef) {
    if (!blocksRef) return;
    this.blocks = blocksRef;
    const workspaceConfig = lodash_defaultsdeep__WEBPACK_IMPORTED_MODULE_1___default()({}, CustomProcedures.defaultOptions, this.props.options, {
      rtl: this.props.isRtl
    });

    // @todo This is a hack to make there be no toolbox.
    const oldDefaultToolbox = (scratch_blocks__WEBPACK_IMPORTED_MODULE_5___default().Blocks).defaultToolbox;
    (scratch_blocks__WEBPACK_IMPORTED_MODULE_5___default().Blocks).defaultToolbox = null;
    this.workspace = scratch_blocks__WEBPACK_IMPORTED_MODULE_5___default().inject(this.blocks, workspaceConfig);
    (scratch_blocks__WEBPACK_IMPORTED_MODULE_5___default().Blocks).defaultToolbox = oldDefaultToolbox;

    // Create the procedure declaration block for editing the mutation.
    this.mutationRoot = this.workspace.newBlock('procedures_declaration');
    // Make the declaration immovable, undeletable and have no context menu
    this.mutationRoot.setMovable(false);
    this.mutationRoot.setDeletable(false);
    this.mutationRoot.contextMenu = false;
    this.workspace.addChangeListener(() => {
      this.mutationRoot.onChangeFn();
      // Keep the block centered on the workspace
      const metrics = this.workspace.getMetrics();
      const {
        x,
        y
      } = this.mutationRoot.getRelativeToSurfaceXY();
      const dy = metrics.viewHeight / 2 - this.mutationRoot.height / 2 - y;
      let dx;
      if (this.props.isRtl) {
        // // TODO: https://github.com/LLK/scratch-gui/issues/2838
        // This is temporary until we can figure out what's going on width
        // block positioning on the workspace for RTL.
        // Workspace is always origin top-left, with x increasing to the right
        // Calculate initial starting offset and save it, every other move
        // has to take the original offset into account.
        // Calculate a new left postion based on new width
        // Convert current x position into LTR (mirror) x position (uses original offset)
        // Use the difference between ltrX and mirrorX as the amount to move
        const ltrX = metrics.viewWidth / 2 - this.mutationRoot.width / 2 + 25;
        const mirrorX = x - (x - this.state.rtlOffset) * 2;
        if (mirrorX === ltrX) {
          return;
        }
        dx = mirrorX - ltrX;
        const midPoint = metrics.viewWidth / 2;
        if (x === 0) {
          // if it's the first time positioning, it should always move right
          if (this.mutationRoot.width < midPoint) {
            dx = ltrX;
          } else if (this.mutationRoot.width < metrics.viewWidth) {
            dx = midPoint - (metrics.viewWidth - this.mutationRoot.width) / 2;
          } else {
            dx = midPoint + (this.mutationRoot.width - metrics.viewWidth);
          }
          this.mutationRoot.moveBy(dx, dy);
          this.setState({
            rtlOffset: this.mutationRoot.getRelativeToSurfaceXY().x
          });
          return;
        }
        if (this.mutationRoot.width > metrics.viewWidth) {
          dx = dx + this.mutationRoot.width - metrics.viewWidth;
        }
      } else {
        dx = metrics.viewWidth / 2 - this.mutationRoot.width / 2 - x;
        // If the procedure declaration is wider than the view width,
        // keep the right-hand side of the procedure in view.
        if (this.mutationRoot.width > metrics.viewWidth) {
          dx = metrics.viewWidth - this.mutationRoot.width - x;
        }
      }
      this.mutationRoot.moveBy(dx, dy);
    });
    this.mutationRoot.domToMutation(this.props.mutator);
    this.mutationRoot.initSvg();
    this.mutationRoot.render();
    this.setState({
      warp: this.mutationRoot.getWarp()
    });
    // Allow the initial events to run to position this block, then focus.
    setTimeout(() => {
      this.mutationRoot.focusLastEditor_();
    });
  }
  handleCancel() {
    this.props.onRequestClose();
  }
  handleOk() {
    const newMutation = this.mutationRoot ? this.mutationRoot.mutationToDom(true) : null;
    this.props.onRequestClose(newMutation);
  }
  handleAddLabel() {
    if (this.mutationRoot) {
      this.mutationRoot.addLabelExternal();
    }
  }
  handleAddBoolean() {
    if (this.mutationRoot) {
      this.mutationRoot.addBooleanExternal();
    }
  }
  handleAddTextNumber() {
    if (this.mutationRoot) {
      this.mutationRoot.addStringNumberExternal();
    }
  }
  handleToggleWarp() {
    if (this.mutationRoot) {
      const newWarp = !this.mutationRoot.getWarp();
      this.mutationRoot.setWarp(newWarp);
      this.setState({
        warp: newWarp
      });
    }
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_custom_procedures_custom_procedures_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      componentRef: this.setBlocks,
      warp: this.state.warp,
      onAddBoolean: this.handleAddBoolean,
      onAddLabel: this.handleAddLabel,
      onAddTextNumber: this.handleAddTextNumber,
      onCancel: this.handleCancel,
      onOk: this.handleOk,
      onToggleWarp: this.handleToggleWarp
    });
  }
}
CustomProcedures.propTypes = {
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool),
  mutator: prop_types__WEBPACK_IMPORTED_MODULE_7___default().instanceOf(Element),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  options: _lib_blockly_workspace_options__WEBPACK_IMPORTED_MODULE_4__["default"]
};
CustomProcedures.defaultOptions = {
  zoom: {
    controls: false,
    wheel: false,
    startScale: 0.9
  },
  comments: false,
  collapse: false,
  scrollbars: true
};
CustomProcedures.defaultProps = {
  options: CustomProcedures.defaultOptions
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl,
  mutator: state.scratchGui.customProcedures.mutator
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_6__.connect)(mapStateToProps)(CustomProcedures));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/custom-procedures/custom-procedures.css":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/custom-procedures/custom-procedures.css ***!
  \********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../modal/confirm-actions.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/modal/confirm-actions.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .custom-procedures_modal-content_QJoTG {\n    width: 700px;\n    margin: 50px auto; /* This modal is taller than most, reduce top margin */\n} .custom-procedures_body_m4V6b {\n    background: hsla(0, 100%, 100%, 1);\n    padding: 1.5rem 2.25rem;\n} .custom-procedures_body_m4V6b input[type=\"checkbox\"],\n.custom-procedures_body_m4V6b input[type=\"radio\"] {\n    margin: 3px;\n} /* Blocks workspace for custom procedure declaration editor */ .custom-procedures_workspace_etsrY {\n    min-height: 200px;\n    position: relative;\n} .custom-procedures_workspace_etsrY .injectionDiv{\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n} .custom-procedures_workspace_etsrY .blocklySvg {\n    background-color: hsla(215, 100%, 95%, 1);\n} /* Row of \"card\" buttons for modifying custom procedures */ .custom-procedures_options-row_hIzls {\n    display: flex;\n    justify-content: space-between;\n} .custom-procedures_option-card_\\+sdFl {\n    background: white;\n    border: 2px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    padding: calc(0.5rem * 2);\n    text-align: center;\n    flex-grow: 1;\n    cursor: pointer;\n    transition: all 0.2s;\n    flex-basis: 100px;\n} .custom-procedures_option-card_\\+sdFl:hover {\n    border: 2px solid #003366;\n    box-shadow: 0px 0px 0px 4px rgba(0, 51, 102, 0.35);\n} .custom-procedures_option-card_\\+sdFl + .custom-procedures_option-card_\\+sdFl {\n    margin-left: 1rem;\n} .custom-procedures_option-icon_zCRhM {\n    max-height: 48px;\n    margin-bottom: 0.5rem;\n} .custom-procedures_option-title_Dzclc {\n    font-weight: bold;\n} /* \"Run without screen refresh\" row */ .custom-procedures_checkbox-row_eR2d6 {\n    margin-top: 1rem;\n} /* Confirmation buttons at the bottom of the modal */ .custom-procedures_button-row_a31t- {\n    margin-top: 1rem;\n    --sardu-confirm-button-weight: bold;\n} .custom-procedures_ok-button_8IOTO {\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/custom-procedures/custom-procedures.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,YAAY;IACZ,iBAAiB,EAAE,sDAAsD;AAC7E,EAEA;IACI,kCAAqB;IACrB,uBAAuB;AAC3B,EAEA;;IAEI,WAAW;AACf,EAEA,6DAA6D,EAC7D;IACI,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,kBAAkB;IAClB,MAAM;IACN,QAAQ;IACR,SAAS;IACT,OAAO;AACX,EAEA;IACI,yCAA6B;AACjC,EAEA,0DAA0D,EAC1D;IACI,aAAa;IACb,8BAA8B;AAClC,EAEA;IACI,iBAAiB;IACjB,uCAAuC;IACvC,qBAAqB;IACrB,yBAAyB;IACzB,kBAAkB;IAClB,YAAY;IACZ,eAAe;IACf,oBAAoB;IACpB,iBAAiB;AACrB,EAEA;IACI,yBAAkC;IAClC,kDAA8C;AAClD,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,gBAAgB;IAChB,qBAAqB;AACzB,EAEA;IACI,iBAAiB;AACrB,EAEA,qCAAqC,EACrC;IACI,gBAAgB;AACpB,EAEA,oDAAoD,EACpD;IACI,gBAAgB;IAEhB,mCAAmC;AACvC,EAEA;AAEA","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.modal-content {\n    width: 700px;\n    margin: 50px auto; /* This modal is taller than most, reduce top margin */\n}\n\n.body {\n    background: $ui-white;\n    padding: 1.5rem 2.25rem;\n}\n\n.body input[type=\"checkbox\"],\n.body input[type=\"radio\"] {\n    margin: 3px;\n}\n\n/* Blocks workspace for custom procedure declaration editor */\n.workspace {\n    min-height: 200px;\n    position: relative;\n}\n\n.workspace :global(.injectionDiv){\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n}\n\n.workspace :global(.blocklySvg) {\n    background-color: $ui-primary;\n}\n\n/* Row of \"card\" buttons for modifying custom procedures */\n.options-row {\n    display: flex;\n    justify-content: space-between;\n}\n\n.option-card {\n    background: white;\n    border: 2px solid $ui-black-transparent;\n    border-radius: $space;\n    padding: calc($space * 2);\n    text-align: center;\n    flex-grow: 1;\n    cursor: pointer;\n    transition: all 0.2s;\n    flex-basis: 100px;\n}\n\n.option-card:hover {\n    border: 2px solid $looks-secondary;\n    box-shadow: 0px 0px 0px 4px $looks-transparent;\n}\n\n.option-card + .option-card {\n    margin-left: 1rem;\n}\n\n.option-icon {\n    max-height: 48px;\n    margin-bottom: 0.5rem;\n}\n\n.option-title {\n    font-weight: bold;\n}\n\n/* \"Run without screen refresh\" row */\n.checkbox-row {\n    margin-top: 1rem;\n}\n\n/* Confirmation buttons at the bottom of the modal */\n.button-row {\n    margin-top: 1rem;\n    composes: button-row from \"../modal/confirm-actions.css\";\n    --sardu-confirm-button-weight: bold;\n}\n\n.ok-button {\n    composes: ok-button from \"../modal/confirm-actions.css\";\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-content": "custom-procedures_modal-content_QJoTG",
	"modalContent": "custom-procedures_modal-content_QJoTG",
	"body": "custom-procedures_body_m4V6b",
	"workspace": "custom-procedures_workspace_etsrY",
	"options-row": "custom-procedures_options-row_hIzls",
	"optionsRow": "custom-procedures_options-row_hIzls",
	"option-card": "custom-procedures_option-card_+sdFl",
	"optionCard": "custom-procedures_option-card_+sdFl",
	"option-icon": "custom-procedures_option-icon_zCRhM",
	"optionIcon": "custom-procedures_option-icon_zCRhM",
	"option-title": "custom-procedures_option-title_Dzclc",
	"optionTitle": "custom-procedures_option-title_Dzclc",
	"checkbox-row": "custom-procedures_checkbox-row_eR2d6",
	"checkboxRow": "custom-procedures_checkbox-row_eR2d6",
	"button-row": "custom-procedures_button-row_a31t- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"buttonRow": "custom-procedures_button-row_a31t- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["button-row"] + "",
	"ok-button": "custom-procedures_ok-button_8IOTO " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["ok-button"] + "",
	"okButton": "custom-procedures_ok-button_8IOTO " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["ok-button"] + ""
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/custom-procedures/custom-procedures.css":
/*!****************************************************************!*\
  !*** ./src/components/custom-procedures/custom-procedures.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./custom-procedures.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/custom-procedures/custom-procedures.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_custom_procedures_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/custom-procedures/icon--boolean-input.svg":
/*!******************************************************************!*\
  !*** ./src/components/custom-procedures/icon--boolean-input.svg ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NyA0OSI+PGRlZnM+PHN0eWxlPi5jbHMtMXtvcGFjaXR5OjAuMzt9LmNscy0ye29wYWNpdHk6MC4xO30uY2xzLTN7ZmlsbDojZmY2NjgwO3N0cm9rZS1taXRlcmxpbWl0OjEwO30uY2xzLTMsLmNscy00e3N0cm9rZTojZjM1O30uY2xzLTR7ZmlsbDojZmY0ZDZhO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDt9PC9zdHlsZT48L2RlZnM+PHRpdGxlPlIxXyBDLlByb2NlZHVyZSBFZGl0YmxlIElucHV0czwvdGl0bGU+PGcgaWQ9ImJvb2xlYW5fYm9vbGVhbl9pbnB1dHMiIGRhdGEtbmFtZT0iYm9vbGVhbiArIGJvb2xlYW4gaW5wdXRzIj48cmVjdCBjbGFzcz0iY2xzLTMiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNTYiIGhlaWdodD0iNDgiIHJ4PSI0IiByeT0iNCIvPjxwYXRoIGNsYXNzPSJjbHMtNCIgZD0iTTMyLjUsNDAuNWgtOGwtMTYtMTZoMGwxNi0xNmg4bDE2LDE2aDBaIi8+PC9nPjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/custom-procedures/icon--label.svg":
/*!**********************************************************!*\
  !*** ./src/components/custom-procedures/icon--label.svg ***!
  \**********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NyA0OSI+PGRlZnM+PHN0eWxlPi5jbHMtMXtvcGFjaXR5OjAuMzt9LmNscy0ye29wYWNpdHk6MC4xO30uY2xzLTN7ZmlsbDojZmY2NjgwO3N0cm9rZTojZjM1O3N0cm9rZS1taXRlcmxpbWl0OjEwO30uY2xzLTR7Zm9udC1zaXplOjEycHg7ZmlsbDojZmZmO2ZvbnQtZmFtaWx5OkhlbHZldGljYU5ldWUtQm9sZCwgSGVsdmV0aWNhIE5ldWUsIHNhbnMtc2VyaWY7Zm9udC13ZWlnaHQ6NzAwO2xldHRlci1zcGFjaW5nOjBlbTt9PC9zdHlsZT48L2RlZnM+PHRpdGxlPlIxXyBDLlByb2NlZHVyZSBFZGl0YmxlIElucHV0czwvdGl0bGU+PGcgaWQ9ImJvb2xlYW5fYm9vbGVhbl9pbnB1dHMiIGRhdGEtbmFtZT0iYm9vbGVhbiArIGJvb2xlYW4gaW5wdXRzIj48cmVjdCBjbGFzcz0iY2xzLTMiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNTYiIGhlaWdodD0iNDgiIHJ4PSI0IiByeT0iNCIvPjx0ZXh0IGNsYXNzPSJjbHMtNCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTcuNTcgMjcuNSkiPnRleHQ8L3RleHQ+PC9nPjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/custom-procedures/icon--text-input.svg":
/*!***************************************************************!*\
  !*** ./src/components/custom-procedures/icon--text-input.svg ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NyA0OSI+PGRlZnM+PHN0eWxlPi5jbHMtMXtvcGFjaXR5OjAuMzt9LmNscy0ye29wYWNpdHk6MC4xO30uY2xzLTN7ZmlsbDojZmY2NjgwO3N0cm9rZS1taXRlcmxpbWl0OjEwO30uY2xzLTMsLmNscy00e3N0cm9rZTojZjM1O30uY2xzLTR7ZmlsbDojZmY0ZDZhO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDt9PC9zdHlsZT48L2RlZnM+PHRpdGxlPlIxXyBDLlByb2NlZHVyZSBFZGl0YmxlIElucHV0czwvdGl0bGU+PGcgaWQ9ImJvb2xlYW5fYm9vbGVhbl9pbnB1dHMiIGRhdGEtbmFtZT0iYm9vbGVhbiArIGJvb2xlYW4gaW5wdXRzIj48cmVjdCBjbGFzcz0iY2xzLTMiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNTYiIGhlaWdodD0iNDgiIHJ4PSI0IiByeT0iNCIvPjxyZWN0IGNsYXNzPSJjbHMtNCIgeD0iOC41IiB5PSI4LjUiIHdpZHRoPSI0MCIgaGVpZ2h0PSIzMiIgcng9IjE2IiByeT0iMTYiLz48L2c+PC9zdmc+";

/***/ })

}]);
//# sourceMappingURL=block-procedure-dialog.b70f17002935048fd8b0.js.map
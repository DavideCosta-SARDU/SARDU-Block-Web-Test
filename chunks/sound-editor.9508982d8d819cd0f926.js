(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["sound-editor"],{

/***/ "./src/components/asset-panel/asset-panel.jsx":
/*!****************************************************!*\
  !*** ./src/components/asset-panel/asset-panel.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _selector_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./selector.jsx */ "./src/components/asset-panel/selector.jsx");
/* harmony import */ var _asset_panel_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./asset-panel.css */ "./src/components/asset-panel/asset-panel.css");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }




const AssetPanel = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _asset_panel_css__WEBPACK_IMPORTED_MODULE_3__["default"].wrapper
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_selector_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _extends({
  className: _asset_panel_css__WEBPACK_IMPORTED_MODULE_3__["default"].selector
}, props)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _asset_panel_css__WEBPACK_IMPORTED_MODULE_3__["default"].detailArea
}, props.children));
AssetPanel.propTypes = _objectSpread({}, _selector_jsx__WEBPACK_IMPORTED_MODULE_2__["default"].propTypes);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AssetPanel);

/***/ }),

/***/ "./src/components/asset-panel/selector.jsx":
/*!*************************************************!*\
  !*** ./src/components/asset-panel/selector.jsx ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _containers_sprite_selector_item_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../containers/sprite-selector-item.jsx */ "./src/containers/sprite-selector-item.jsx");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _action_menu_action_menu_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../action-menu/action-menu.jsx */ "./src/components/action-menu/action-menu.jsx");
/* harmony import */ var _sortable_asset_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sortable-asset.jsx */ "./src/components/asset-panel/sortable-asset.jsx");
/* harmony import */ var _lib_sortable_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/sortable-hoc.jsx */ "./src/lib/sortable-hoc.jsx");
/* harmony import */ var _lib_drag_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/drag-constants */ "./src/lib/drag-constants.js");
/* harmony import */ var _selector_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./selector.css */ "./src/components/asset-panel/selector.css");










const Selector = props => {
  const {
    buttons,
    containerRef,
    dragType,
    isRtl,
    items,
    selectedItemIndex,
    draggingIndex,
    draggingType,
    ordering,
    onAddSortable,
    onRemoveSortable,
    onDeleteClick,
    onDuplicateClick,
    onExportClick,
    onItemClick
  } = props;
  const isRelevantDrag = draggingType === dragType;
  let newButtonSection = null;
  if (buttons.length > 0) {
    const {
      img,
      title,
      onClick
    } = buttons[0];
    const moreButtons = buttons.slice(1);
    newButtonSection = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: _selector_css__WEBPACK_IMPORTED_MODULE_8__["default"].newButtons
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_action_menu_action_menu_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      img: img,
      moreButtons: moreButtons,
      title: title,
      tooltipPlace: isRtl ? 'left' : 'right',
      onClick: onClick
    }));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: _selector_css__WEBPACK_IMPORTED_MODULE_8__["default"].wrapper,
    componentRef: containerRef
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: _selector_css__WEBPACK_IMPORTED_MODULE_8__["default"].listArea
  }, items.map((item, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_sortable_asset_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    id: item.name,
    index: isRelevantDrag ? ordering.indexOf(index) : index,
    key: item.name,
    onAddSortable: onAddSortable,
    onRemoveSortable: onRemoveSortable
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_sprite_selector_item_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    asset: item.asset,
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_selector_css__WEBPACK_IMPORTED_MODULE_8__["default"].listItem, {
      [_selector_css__WEBPACK_IMPORTED_MODULE_8__["default"].placeholder]: isRelevantDrag && index === draggingIndex
    }),
    costumeURL: item.url,
    details: item.details,
    dragPayload: item.dragPayload,
    dragType: dragType,
    id: index,
    index: index,
    name: item.name,
    number: index + 1 /* 1-indexed */,
    selected: index === selectedItemIndex,
    onClick: onItemClick,
    onDeleteButtonClick: onDeleteClick,
    onDuplicateButtonClick: onDuplicateClick,
    onExportButtonClick: onExportClick
  })))), newButtonSection);
};
Selector.propTypes = {
  buttons: prop_types__WEBPACK_IMPORTED_MODULE_9___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_9___default().shape({
    title: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
    img: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
    onClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func)
  })),
  containerRef: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  dragType: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOf(Object.keys(_lib_drag_constants__WEBPACK_IMPORTED_MODULE_7__["default"])),
  draggingIndex: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().number),
  draggingType: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOf(Object.keys(_lib_drag_constants__WEBPACK_IMPORTED_MODULE_7__["default"])),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  items: prop_types__WEBPACK_IMPORTED_MODULE_9___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_9___default().shape({
    url: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
    name: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired
  })),
  onAddSortable: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  onDeleteClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  onDuplicateClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  onExportClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  onItemClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onRemoveSortable: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func),
  ordering: prop_types__WEBPACK_IMPORTED_MODULE_9___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_9___default().number)),
  selectedItemIndex: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().number).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_lib_sortable_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__["default"])(Selector));

/***/ }),

/***/ "./src/components/audio-trimmer/audio-selector.jsx":
/*!*********************************************************!*\
  !*** ./src/components/audio-trimmer/audio-selector.jsx ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./audio-trimmer.css */ "./src/components/audio-trimmer/audio-trimmer.css");
/* harmony import */ var _selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./selection-handle.jsx */ "./src/components/audio-trimmer/selection-handle.jsx");
/* harmony import */ var _playhead_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./playhead.jsx */ "./src/components/audio-trimmer/playhead.jsx");







const AudioSelector = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].selector),
  ref: props.containerRef,
  onMouseDown: props.onNewSelectionMouseDown,
  onTouchStart: props.onNewSelectionMouseDown
}, props.trimStart === null ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute),
  style: {
    left: "".concat(props.trimStart * 100, "%"),
    width: "".concat(100 * (props.trimEnd - props.trimStart), "%")
  }
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].selectionBackground)
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  handleStyle: _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].leftHandle,
  onMouseDown: props.onTrimStartMouseDown
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  handleStyle: _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].rightHandle,
  onMouseDown: props.onTrimEndMouseDown
})), props.playhead ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_playhead_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  playbackPosition: props.playhead
}) : null);
AudioSelector.propTypes = {
  containerRef: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func),
  onNewSelectionMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onTrimEndMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onTrimStartMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number),
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number),
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioSelector);

/***/ }),

/***/ "./src/components/audio-trimmer/playhead.jsx":
/*!***************************************************!*\
  !*** ./src/components/audio-trimmer/playhead.jsx ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./audio-trimmer.css */ "./src/components/audio-trimmer/audio-trimmer.css");




const Playhead = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_2__["default"].playheadContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_2__["default"].playhead),
  style: {
    transform: "translateX(".concat(100 * props.playbackPosition, "%)")
  }
}));
Playhead.propTypes = {
  playbackPosition: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Playhead);

/***/ }),

/***/ "./src/components/audio-trimmer/selection-handle.jsx":
/*!***********************************************************!*\
  !*** ./src/components/audio-trimmer/selection-handle.jsx ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./audio-trimmer.css */ "./src/components/audio-trimmer/audio-trimmer.css");
/* harmony import */ var _icon_handle_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./icon--handle.svg */ "./src/components/audio-trimmer/icon--handle.svg");






const SelectionHandle = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimLine, props.handleStyle),
  onMouseDown: props.onMouseDown,
  onTouchStart: props.onMouseDown
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimHandle, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].topTrimHandle)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  src: _icon_handle_svg__WEBPACK_IMPORTED_MODULE_4__,
  draggable: false
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimHandle, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].bottomTrimHandle)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  src: _icon_handle_svg__WEBPACK_IMPORTED_MODULE_4__,
  draggable: false
})));
SelectionHandle.propTypes = {
  handleStyle: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  onMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SelectionHandle);

/***/ }),

/***/ "./src/components/icon-button/icon-button.jsx":
/*!****************************************************!*\
  !*** ./src/components/icon-button/icon-button.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _icon_button_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon-button.css */ "./src/components/icon-button/icon-button.css");




const IconButton = _ref => {
  let {
    img,
    disabled,
    className,
    title,
    onClick
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_icon_button_css__WEBPACK_IMPORTED_MODULE_2__["default"].container, className, disabled ? _icon_button_css__WEBPACK_IMPORTED_MODULE_2__["default"].disabled : null),
    role: "button",
    onClick: disabled ? null : onClick
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _icon_button_css__WEBPACK_IMPORTED_MODULE_2__["default"].icon,
    draggable: false,
    src: img
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _icon_button_css__WEBPACK_IMPORTED_MODULE_2__["default"].title
  }, title));
};
IconButton.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool),
  img: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().node).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (IconButton);

/***/ }),

/***/ "./src/components/sound-editor/sound-editor.jsx":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/sound-editor.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../waveform/waveform.jsx */ "./src/components/waveform/waveform.jsx");
/* harmony import */ var _forms_label_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../forms/label.jsx */ "./src/components/forms/label.jsx");
/* harmony import */ var _forms_input_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../forms/input.jsx */ "./src/components/forms/input.jsx");
/* harmony import */ var _forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../forms/buffered-input-hoc.jsx */ "./src/components/forms/buffered-input-hoc.jsx");
/* harmony import */ var _containers_audio_selector_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../containers/audio-selector.jsx */ "./src/containers/audio-selector.jsx");
/* harmony import */ var _icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../icon-button/icon-button.jsx */ "./src/components/icon-button/icon-button.jsx");
/* harmony import */ var _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sound-editor.css */ "./src/components/sound-editor/sound-editor.css");
/* harmony import */ var _icon_play_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./icon--play.svg */ "./src/components/sound-editor/icon--play.svg");
/* harmony import */ var _icon_stop_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./icon--stop.svg */ "./src/components/sound-editor/icon--stop.svg");
/* harmony import */ var _icon_redo_svg__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./icon--redo.svg */ "./src/components/sound-editor/icon--redo.svg");
/* harmony import */ var _icon_undo_svg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./icon--undo.svg */ "./src/components/sound-editor/icon--undo.svg");
/* harmony import */ var _icon_faster_svg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./icon--faster.svg */ "./src/components/sound-editor/icon--faster.svg");
/* harmony import */ var _icon_slower_svg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./icon--slower.svg */ "./src/components/sound-editor/icon--slower.svg");
/* harmony import */ var _icon_louder_svg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./icon--louder.svg */ "./src/components/sound-editor/icon--louder.svg");
/* harmony import */ var _icon_softer_svg__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./icon--softer.svg */ "./src/components/sound-editor/icon--softer.svg");
/* harmony import */ var _icon_robot_svg__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./icon--robot.svg */ "./src/components/sound-editor/icon--robot.svg");
/* harmony import */ var _icon_reverse_svg__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./icon--reverse.svg */ "./src/components/sound-editor/icon--reverse.svg");
/* harmony import */ var _icon_fade_out_svg__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./icon--fade-out.svg */ "./src/components/sound-editor/icon--fade-out.svg");
/* harmony import */ var _icon_fade_in_svg__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./icon--fade-in.svg */ "./src/components/sound-editor/icon--fade-in.svg");
/* harmony import */ var _icon_mute_svg__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icon--mute.svg */ "./src/components/sound-editor/icon--mute.svg");
/* harmony import */ var _icon_delete_svg__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icon--delete.svg */ "./src/components/sound-editor/icon--delete.svg");
/* harmony import */ var _icon_copy_svg__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./icon--copy.svg */ "./src/components/sound-editor/icon--copy.svg");
/* harmony import */ var _icon_paste_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./icon--paste.svg */ "./src/components/sound-editor/icon--paste.svg");
/* harmony import */ var _icon_copy_to_new_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./icon--copy-to-new.svg */ "./src/components/sound-editor/icon--copy-to-new.svg");




























const BufferedInput = (0,_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__["default"])(_forms_input_jsx__WEBPACK_IMPORTED_MODULE_5__["default"]);
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  sound: {
    "id": "gui.soundEditor.sound",
    "defaultMessage": "Sound"
  },
  play: {
    "id": "gui.soundEditor.play",
    "defaultMessage": "Play"
  },
  stop: {
    "id": "gui.soundEditor.stop",
    "defaultMessage": "Stop"
  },
  copy: {
    "id": "gui.soundEditor.copy",
    "defaultMessage": "Copy"
  },
  paste: {
    "id": "gui.soundEditor.paste",
    "defaultMessage": "Paste"
  },
  copyToNew: {
    "id": "gui.soundEditor.copyToNew",
    "defaultMessage": "Copy to New"
  },
  delete: {
    "id": "gui.soundEditor.delete",
    "defaultMessage": "Delete"
  },
  save: {
    "id": "gui.soundEditor.save",
    "defaultMessage": "Save"
  },
  undo: {
    "id": "gui.soundEditor.undo",
    "defaultMessage": "Undo"
  },
  redo: {
    "id": "gui.soundEditor.redo",
    "defaultMessage": "Redo"
  },
  faster: {
    "id": "gui.soundEditor.faster",
    "defaultMessage": "Faster"
  },
  slower: {
    "id": "gui.soundEditor.slower",
    "defaultMessage": "Slower"
  },
  echo: {
    "id": "gui.soundEditor.echo",
    "defaultMessage": "Echo"
  },
  robot: {
    "id": "gui.soundEditor.robot",
    "defaultMessage": "Robot"
  },
  louder: {
    "id": "gui.soundEditor.louder",
    "defaultMessage": "Louder"
  },
  softer: {
    "id": "gui.soundEditor.softer",
    "defaultMessage": "Softer"
  },
  reverse: {
    "id": "gui.soundEditor.reverse",
    "defaultMessage": "Reverse"
  },
  fadeOut: {
    "id": "gui.soundEditor.fadeOut",
    "defaultMessage": "Fade out"
  },
  fadeIn: {
    "id": "gui.soundEditor.fadeIn",
    "defaultMessage": "Fade in"
  },
  mute: {
    "id": "gui.soundEditor.mute",
    "defaultMessage": "Mute"
  }
});
const SoundEditor = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].editorContainer,
  ref: props.setRef,
  onMouseDown: props.onContainerClick
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].row
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].inputGroup
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_forms_label_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  text: props.intl.formatMessage(messages.sound)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(BufferedInput, {
  tabIndex: "1",
  type: "text",
  value: props.name,
  onSubmit: props.onChangeName
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].buttonGroup
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].button,
  disabled: !props.canUndo,
  title: props.intl.formatMessage(messages.undo),
  onClick: props.onUndo
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].undoIcon,
  draggable: false,
  src: _icon_undo_svg__WEBPACK_IMPORTED_MODULE_13__
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].button,
  disabled: !props.canRedo,
  title: props.intl.formatMessage(messages.redo),
  onClick: props.onRedo
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].redoIcon,
  draggable: false,
  src: _icon_redo_svg__WEBPACK_IMPORTED_MODULE_12__
})))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].inputGroup
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].toolButton,
  img: _icon_copy_svg__WEBPACK_IMPORTED_MODULE_24__,
  title: props.intl.formatMessage(messages.copy),
  onClick: props.onCopy
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].toolButton,
  disabled: props.canPaste === false,
  img: _icon_paste_svg__WEBPACK_IMPORTED_MODULE_25__,
  title: props.intl.formatMessage(messages.paste),
  onClick: props.onPaste
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].toolButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].flipInRtl),
  img: _icon_copy_to_new_svg__WEBPACK_IMPORTED_MODULE_26__,
  title: props.intl.formatMessage(messages.copyToNew),
  onClick: props.onCopyToNew
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].toolButton,
  disabled: props.trimStart === null,
  img: _icon_delete_svg__WEBPACK_IMPORTED_MODULE_23__,
  title: props.intl.formatMessage(messages.delete),
  onClick: props.onDelete
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].row
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].waveformContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  data: props.chunkLevels,
  height: 160,
  width: 600
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_audio_selector_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
  playhead: props.playhead,
  trimEnd: props.trimEnd,
  trimStart: props.trimStart,
  onPlay: props.onPlay,
  onSetTrim: props.onSetTrim,
  onStop: props.onStop
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].row, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].rowReverse)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].inputGroup
}, props.playhead ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].roundButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].stopButtonn),
  title: props.intl.formatMessage(messages.stop),
  onClick: props.onStop
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  draggable: false,
  src: _icon_stop_svg__WEBPACK_IMPORTED_MODULE_11__
})) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].roundButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].playButton),
  title: props.intl.formatMessage(messages.play),
  onClick: props.onPlay
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  draggable: false,
  src: _icon_play_svg__WEBPACK_IMPORTED_MODULE_10__
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_faster_svg__WEBPACK_IMPORTED_MODULE_14__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.faster),
  onClick: props.onFaster
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_slower_svg__WEBPACK_IMPORTED_MODULE_15__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.slower),
  onClick: props.onSlower
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  disabled: props.tooLoud,
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].flipInRtl),
  img: _icon_louder_svg__WEBPACK_IMPORTED_MODULE_16__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.louder),
  onClick: props.onLouder
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].flipInRtl),
  img: _icon_softer_svg__WEBPACK_IMPORTED_MODULE_17__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.softer),
  onClick: props.onSofter
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton, _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].flipInRtl),
  img: _icon_mute_svg__WEBPACK_IMPORTED_MODULE_22__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.mute),
  onClick: props.onMute
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_fade_in_svg__WEBPACK_IMPORTED_MODULE_21__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.fadeIn),
  onClick: props.onFadeIn
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_fade_out_svg__WEBPACK_IMPORTED_MODULE_20__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.fadeOut),
  onClick: props.onFadeOut
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_reverse_svg__WEBPACK_IMPORTED_MODULE_19__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.reverse),
  onClick: props.onReverse
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_icon_button_icon_button_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
  className: _sound_editor_css__WEBPACK_IMPORTED_MODULE_9__["default"].effectButton,
  img: _icon_robot_svg__WEBPACK_IMPORTED_MODULE_18__,
  title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, messages.robot),
  onClick: props.onRobot
})));
SoundEditor.propTypes = {
  canPaste: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().bool).isRequired,
  canRedo: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().bool).isRequired,
  canUndo: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().bool).isRequired,
  chunkLevels: prop_types__WEBPACK_IMPORTED_MODULE_27___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_27___default().number)).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape,
  name: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().string).isRequired,
  onChangeName: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onContainerClick: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onCopy: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onCopyToNew: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onDelete: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func),
  onEcho: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onFadeIn: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onFadeOut: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onFaster: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onLouder: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onMute: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onPaste: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onRedo: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onReverse: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onRobot: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onSetTrim: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func),
  onSlower: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onSofter: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onStop: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  onUndo: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func).isRequired,
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().number),
  setRef: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().func),
  tooLoud: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().bool).isRequired,
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().number),
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_27___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(SoundEditor));

/***/ }),

/***/ "./src/components/waveform/waveform.jsx":
/*!**********************************************!*\
  !*** ./src/components/waveform/waveform.jsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _waveform_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./waveform.css */ "./src/components/waveform/waveform.css");




// Waveform is expensive to compute, make sure it only updates when data does
// by using PureComponent. In future can be changed back to function with React.memo
// eslint-disable-next-line react/prefer-stateless-function
class Waveform extends react__WEBPACK_IMPORTED_MODULE_0__.PureComponent {
  render() {
    const {
      width,
      height,
      data
    } = this.props;

    // Never want a density of points higher than the number of pixels
    // This is very conservative, could be far fewer points because of curve smoothing.
    // Drawing too many points seems to cause an explosion in browser
    // composite time when animating the playhead
    const takeEveryN = Math.ceil(data.length / width);
    const filteredData = takeEveryN === 1 ? data.slice(0) : data.filter((_, i) => i % takeEveryN === 0);

    // Need at least two points to render waveform.
    if (filteredData.length === 1) {
      filteredData.push(filteredData[0]);
    }
    const maxIndex = filteredData.length - 1;
    const points = [...filteredData.map((v, i) => [width * (i / maxIndex), height * v / 2]), ...filteredData.reverse().map((v, i) => [width * (1 - i / maxIndex), -height * v / 2])];
    const pathComponents = points.map((_ref, i) => {
      let [x, y] = _ref;
      const [nx, ny] = points[i < points.length - 1 ? i + 1 : 0];
      return "Q".concat(x, " ").concat(y, " ").concat((x + nx) / 2, " ").concat((y + ny) / 2);
    });
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
      className: _waveform_css__WEBPACK_IMPORTED_MODULE_1__["default"].container,
      viewBox: "0 0 ".concat(width, " ").concat(height)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("g", {
      transform: "scale(1, -1) translate(0, -".concat(height / 2, ")")
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
      className: _waveform_css__WEBPACK_IMPORTED_MODULE_1__["default"].waveformPath,
      d: "M0 0".concat(pathComponents.join(' '), "Z"),
      strokeLinejoin: 'round',
      strokeWidth: 1
    })));
  }
}
Waveform.propTypes = {
  data: prop_types__WEBPACK_IMPORTED_MODULE_2___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_2___default().number)),
  height: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().number),
  width: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Waveform);

/***/ }),

/***/ "./src/containers/audio-selector.jsx":
/*!*******************************************!*\
  !*** ./src/containers/audio-selector.jsx ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_audio_trimmer_audio_selector_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/audio-trimmer/audio-selector.jsx */ "./src/components/audio-trimmer/audio-selector.jsx");
/* harmony import */ var _lib_touch_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/touch-utils */ "./src/lib/touch-utils.js");
/* harmony import */ var _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/drag-recognizer */ "./src/lib/drag-recognizer.js");






const MIN_LENGTH = 0.01;
const MIN_DURATION = 500;
class AudioSelector extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleNewSelectionMouseDown', 'handleTrimStartMouseDown', 'handleTrimEndMouseDown', 'handleTrimStartMouseMove', 'handleTrimEndMouseMove', 'handleTrimStartMouseUp', 'handleTrimEndMouseUp', 'storeRef']);
    this.state = {
      trimStart: props.trimStart,
      trimEnd: props.trimEnd
    };
    this.clickStartTime = 0;
    this.trimStartDragRecognizer = new _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_4__["default"]({
      onDrag: this.handleTrimStartMouseMove,
      onDragEnd: this.handleTrimStartMouseUp,
      touchDragAngle: 90,
      distanceThreshold: 0
    });
    this.trimEndDragRecognizer = new _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_4__["default"]({
      onDrag: this.handleTrimEndMouseMove,
      onDragEnd: this.handleTrimEndMouseUp,
      touchDragAngle: 90,
      distanceThreshold: 0
    });
  }
  componentWillReceiveProps(newProps) {
    const {
      trimStart,
      trimEnd
    } = this.props;
    if (newProps.trimStart === trimStart && newProps.trimEnd === trimEnd) return;
    this.setState({
      trimStart: newProps.trimStart,
      trimEnd: newProps.trimEnd
    });
  }
  clearSelection() {
    this.props.onSetTrim(null, null);
  }
  handleNewSelectionMouseDown(e) {
    const {
      width,
      left
    } = this.containerElement.getBoundingClientRect();
    this.initialTrimEnd = ((0,_lib_touch_utils__WEBPACK_IMPORTED_MODULE_3__.getEventXY)(e).x - left) / width;
    this.initialTrimStart = this.initialTrimEnd;
    this.props.onSetTrim(this.initialTrimStart, this.initialTrimEnd);
    this.clickStartTime = Date.now();
    this.containerSize = width;
    this.trimEndDragRecognizer.start(e);
    e.preventDefault();
  }
  handleTrimStartMouseMove(currentOffset, initialOffset) {
    const dx = (currentOffset.x - initialOffset.x) / this.containerSize;
    const newTrim = Math.max(0, Math.min(1, this.initialTrimStart + dx));
    if (newTrim > this.initialTrimEnd) {
      this.setState({
        trimStart: this.initialTrimEnd,
        trimEnd: newTrim
      });
    } else {
      this.setState({
        trimStart: newTrim,
        trimEnd: this.initialTrimEnd
      });
    }
  }
  handleTrimEndMouseMove(currentOffset, initialOffset) {
    const dx = (currentOffset.x - initialOffset.x) / this.containerSize;
    const newTrim = Math.min(1, Math.max(0, this.initialTrimEnd + dx));
    if (newTrim < this.initialTrimStart) {
      this.setState({
        trimStart: newTrim,
        trimEnd: this.initialTrimStart
      });
    } else {
      this.setState({
        trimStart: this.initialTrimStart,
        trimEnd: newTrim
      });
    }
  }
  handleTrimStartMouseUp() {
    this.props.onSetTrim(this.state.trimStart, this.state.trimEnd);
  }
  handleTrimEndMouseUp() {
    // If the selection was made quickly (tooFast) and is small (tooShort),
    // deselect instead. This allows click-to-deselect even if you drag
    // a little bit by accident. It also allows very quickly making a
    // selection, as long as it is above a minimum length.
    const tooFast = Date.now() - this.clickStartTime < MIN_DURATION;
    const tooShort = this.state.trimEnd - this.state.trimStart < MIN_LENGTH;
    if (tooFast && tooShort) {
      this.clearSelection();
    } else {
      this.props.onSetTrim(this.state.trimStart, this.state.trimEnd);
    }
  }
  handleTrimStartMouseDown(e) {
    this.containerSize = this.containerElement.getBoundingClientRect().width;
    this.trimStartDragRecognizer.start(e);
    this.initialTrimStart = this.props.trimStart;
    this.initialTrimEnd = this.props.trimEnd;
    e.stopPropagation();
    e.preventDefault();
  }
  handleTrimEndMouseDown(e) {
    this.containerSize = this.containerElement.getBoundingClientRect().width;
    this.trimEndDragRecognizer.start(e);
    this.initialTrimEnd = this.props.trimEnd;
    this.initialTrimStart = this.props.trimStart;
    e.stopPropagation();
    e.preventDefault();
  }
  storeRef(el) {
    this.containerElement = el;
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_audio_trimmer_audio_selector_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      containerRef: this.storeRef,
      playhead: this.props.playhead,
      trimEnd: this.state.trimEnd,
      trimStart: this.state.trimStart,
      onNewSelectionMouseDown: this.handleNewSelectionMouseDown,
      onTrimEndMouseDown: this.handleTrimEndMouseDown,
      onTrimStartMouseDown: this.handleTrimStartMouseDown
    });
  }
}
AudioSelector.propTypes = {
  onSetTrim: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number),
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number),
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioSelector);

/***/ }),

/***/ "./src/containers/sound-editor.jsx":
/*!*****************************************!*\
  !*** ./src/containers/sound-editor.jsx ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var wav_encoder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! wav-encoder */ "./node_modules/wav-encoder/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../lib/audio/audio-util.js */ "./src/lib/audio/audio-util.js");
/* harmony import */ var _lib_audio_audio_effects_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/audio/audio-effects.js */ "./src/lib/audio/audio-effects.js");
/* harmony import */ var _components_sound_editor_sound_editor_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/sound-editor/sound-editor.jsx */ "./src/components/sound-editor/sound-editor.jsx");
/* harmony import */ var _lib_audio_audio_buffer_player_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/audio/audio-buffer-player.js */ "./src/lib/audio/audio-buffer-player.js");
/* harmony import */ var _lib_log_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/log.js */ "./src/lib/log.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }











const UNDO_STACK_SIZE = 99;
const MAX_RMS = 1.2;
class SoundEditor extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['copy', 'copyCurrentBuffer', 'handleCopyToNew', 'handleStoppedPlaying', 'handleChangeName', 'handlePlay', 'handleStopPlaying', 'handleUpdatePlayhead', 'handleDelete', 'handleUpdateTrim', 'handleEffect', 'handleUndo', 'handleRedo', 'submitNewSamples', 'handleCopy', 'handlePaste', 'paste', 'handleKeyPress', 'handleContainerClick', 'setRef', 'resampleBufferToRate']);
    this.state = {
      copyBuffer: null,
      chunkLevels: (0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__.computeChunkedRMS)(this.props.samples),
      playhead: null,
      // null is not playing, [0 -> 1] is playing percent
      trimStart: null,
      trimEnd: null
    };
    this.redoStack = [];
    this.undoStack = [];
    this.ref = null;
  }
  componentDidMount() {
    this.audioBufferPlayer = new _lib_audio_audio_buffer_player_js__WEBPACK_IMPORTED_MODULE_8__["default"](this.props.samples, this.props.sampleRate);
    document.addEventListener('keydown', this.handleKeyPress);
  }
  componentWillReceiveProps(newProps) {
    if (newProps.soundId !== this.props.soundId) {
      // A different sound has been selected
      this.redoStack = [];
      this.undoStack = [];
      this.resetState(newProps.samples, newProps.sampleRate);
      this.setState({
        trimStart: null,
        trimEnd: null
      });
    }
  }
  componentWillUnmount() {
    this.audioBufferPlayer.stop();
    document.removeEventListener('keydown', this.handleKeyPress);
  }
  handleKeyPress(event) {
    if (event.target instanceof HTMLInputElement) {
      // Ignore keyboard shortcuts if a text input field is focused
      return;
    }
    if (this.props.isFullScreen) {
      // Ignore keyboard shortcuts if the stage is fullscreen mode
      return;
    }
    if (event.key === ' ') {
      event.preventDefault();
      if (this.state.playhead) {
        this.handleStopPlaying();
      } else {
        this.handlePlay();
      }
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      if (event.shiftKey) {
        this.handleDeleteInverse();
      } else {
        this.handleDelete();
      }
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      this.handleUpdateTrim(null, null);
    }
    if (event.metaKey || event.ctrlKey) {
      if (event.shiftKey && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (this.redoStack.length > 0) {
          this.handleRedo();
        }
      } else if (event.key === 'z') {
        if (this.undoStack.length > 0) {
          event.preventDefault();
          this.handleUndo();
        }
      } else if (event.key === 'c') {
        event.preventDefault();
        this.handleCopy();
      } else if (event.key === 'v') {
        event.preventDefault();
        this.handlePaste();
      } else if (event.key === 'a') {
        event.preventDefault();
        this.handleUpdateTrim(0, 1);
      }
    }
  }
  resetState(samples, sampleRate) {
    this.audioBufferPlayer.stop();
    this.audioBufferPlayer = new _lib_audio_audio_buffer_player_js__WEBPACK_IMPORTED_MODULE_8__["default"](samples, sampleRate);
    this.setState({
      chunkLevels: (0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__.computeChunkedRMS)(samples),
      playhead: null
    });
  }
  submitNewSamples(samples, sampleRate, skipUndo) {
    return (0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__.downsampleIfNeeded)({
      samples,
      sampleRate
    }, this.resampleBufferToRate).then(_ref => {
      let {
        samples: newSamples,
        sampleRate: newSampleRate
      } = _ref;
      return wav_encoder__WEBPACK_IMPORTED_MODULE_2__.encode({
        sampleRate: newSampleRate,
        channelData: [newSamples]
      }).then(wavBuffer => {
        if (!skipUndo) {
          this.redoStack = [];
          if (this.undoStack.length >= UNDO_STACK_SIZE) {
            this.undoStack.shift(); // Drop the first element off the array
          }
          this.undoStack.push(this.getUndoItem());
        }
        this.resetState(newSamples, newSampleRate);
        this.props.vm.updateSoundBuffer(this.props.soundIndex, this.audioBufferPlayer.buffer, new Uint8Array(wavBuffer));
        return true; // Edit was successful
      });
    }).catch(e => {
      // Encoding failed, or the sound was too large to save so edit is rejected
      _lib_log_js__WEBPACK_IMPORTED_MODULE_9__["default"].error("Encountered error while trying to encode sound update: ".concat(e.message));
      return false; // Edit was not applied
    });
  }
  handlePlay() {
    this.audioBufferPlayer.stop();
    this.audioBufferPlayer.play(this.state.trimStart || 0, this.state.trimEnd || 1, this.handleUpdatePlayhead, this.handleStoppedPlaying);
  }
  handleStopPlaying() {
    this.audioBufferPlayer.stop();
    this.handleStoppedPlaying();
  }
  handleStoppedPlaying() {
    this.setState({
      playhead: null
    });
  }
  handleUpdatePlayhead(playhead) {
    this.setState({
      playhead
    });
  }
  handleChangeName(name) {
    this.props.vm.renameSound(this.props.soundIndex, name);
  }
  handleDelete() {
    const {
      samples,
      sampleRate
    } = this.copyCurrentBuffer();
    const sampleCount = samples.length;
    const startIndex = Math.floor(this.state.trimStart * sampleCount);
    const endIndex = Math.floor(this.state.trimEnd * sampleCount);
    const firstPart = samples.slice(0, startIndex);
    const secondPart = samples.slice(endIndex, sampleCount);
    const newLength = firstPart.length + secondPart.length;
    let newSamples;
    if (newLength === 0) {
      newSamples = new Float32Array(1);
    } else {
      newSamples = new Float32Array(newLength);
      newSamples.set(firstPart, 0);
      newSamples.set(secondPart, firstPart.length);
    }
    this.submitNewSamples(newSamples, sampleRate).then(() => {
      this.setState({
        trimStart: null,
        trimEnd: null
      });
    });
  }
  handleDeleteInverse() {
    // Delete everything outside of the trimmers
    const {
      samples,
      sampleRate
    } = this.copyCurrentBuffer();
    const sampleCount = samples.length;
    const startIndex = Math.floor(this.state.trimStart * sampleCount);
    const endIndex = Math.floor(this.state.trimEnd * sampleCount);
    let clippedSamples = samples.slice(startIndex, endIndex);
    if (clippedSamples.length === 0) {
      clippedSamples = new Float32Array(1);
    }
    this.submitNewSamples(clippedSamples, sampleRate).then(success => {
      if (success) {
        this.setState({
          trimStart: null,
          trimEnd: null
        });
      }
    });
  }
  handleUpdateTrim(trimStart, trimEnd) {
    this.setState({
      trimStart,
      trimEnd
    });
    this.handleStopPlaying();
  }
  effectFactory(name) {
    return () => this.handleEffect(name);
  }
  copyCurrentBuffer() {
    // Cannot reliably use props.samples because it gets detached by Firefox
    return {
      samples: this.audioBufferPlayer.buffer.getChannelData(0),
      sampleRate: this.audioBufferPlayer.buffer.sampleRate
    };
  }
  handleEffect(name) {
    const trimStart = this.state.trimStart === null ? 0.0 : this.state.trimStart;
    const trimEnd = this.state.trimEnd === null ? 1.0 : this.state.trimEnd;

    // Offline audio context needs at least 2 samples
    if (this.audioBufferPlayer.buffer.length < 2) {
      return;
    }
    const effects = new _lib_audio_audio_effects_js__WEBPACK_IMPORTED_MODULE_6__["default"](this.audioBufferPlayer.buffer, name, trimStart, trimEnd);
    effects.process((renderedBuffer, adjustedTrimStart, adjustedTrimEnd) => {
      const samples = renderedBuffer.getChannelData(0);
      const sampleRate = renderedBuffer.sampleRate;
      this.submitNewSamples(samples, sampleRate).then(success => {
        if (success) {
          if (this.state.trimStart === null) {
            this.handlePlay();
          } else {
            this.setState({
              trimStart: adjustedTrimStart,
              trimEnd: adjustedTrimEnd
            }, this.handlePlay);
          }
        }
      });
    });
  }
  tooLoud() {
    const numChunks = this.state.chunkLevels.length;
    const startIndex = this.state.trimStart === null ? 0 : Math.floor(this.state.trimStart * numChunks);
    const endIndex = this.state.trimEnd === null ? numChunks - 1 : Math.ceil(this.state.trimEnd * numChunks);
    const trimChunks = this.state.chunkLevels.slice(startIndex, endIndex);
    return Math.max(...trimChunks) > MAX_RMS;
  }
  getUndoItem() {
    return _objectSpread(_objectSpread({}, this.copyCurrentBuffer()), {}, {
      trimStart: this.state.trimStart,
      trimEnd: this.state.trimEnd
    });
  }
  handleUndo() {
    this.redoStack.push(this.getUndoItem());
    const {
      samples,
      sampleRate,
      trimStart,
      trimEnd
    } = this.undoStack.pop();
    if (samples) {
      return this.submitNewSamples(samples, sampleRate, true).then(success => {
        if (success) {
          this.setState({
            trimStart: trimStart,
            trimEnd: trimEnd
          }, this.handlePlay);
        }
      });
    }
  }
  handleRedo() {
    const {
      samples,
      sampleRate,
      trimStart,
      trimEnd
    } = this.redoStack.pop();
    if (samples) {
      this.undoStack.push(this.getUndoItem());
      return this.submitNewSamples(samples, sampleRate, true).then(success => {
        if (success) {
          this.setState({
            trimStart: trimStart,
            trimEnd: trimEnd
          }, this.handlePlay);
        }
      });
    }
  }
  handleCopy() {
    this.copy();
  }
  copy(callback) {
    const trimStart = this.state.trimStart === null ? 0.0 : this.state.trimStart;
    const trimEnd = this.state.trimEnd === null ? 1.0 : this.state.trimEnd;
    const newCopyBuffer = this.copyCurrentBuffer();
    const trimStartSamples = trimStart * newCopyBuffer.samples.length;
    const trimEndSamples = trimEnd * newCopyBuffer.samples.length;
    newCopyBuffer.samples = newCopyBuffer.samples.slice(trimStartSamples, trimEndSamples);
    this.setState({
      copyBuffer: newCopyBuffer
    }, callback);
  }
  handleCopyToNew() {
    this.copy(() => {
      (0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__.encodeAndAddSoundToVM)(this.props.vm, this.state.copyBuffer.samples, this.state.copyBuffer.sampleRate, this.props.name);
    });
  }
  resampleBufferToRate(buffer, newRate) {
    return new Promise((resolve, reject) => {
      const sampleRateRatio = newRate / buffer.sampleRate;
      const newLength = sampleRateRatio * buffer.samples.length;
      let offlineContext;
      // Try to use either OfflineAudioContext or webkitOfflineAudioContext to resample
      // The constructors will throw if trying to resample at an unsupported rate
      // (e.g. Safari/webkitOAC does not support lower than 44khz).
      try {
        if (window.OfflineAudioContext) {
          offlineContext = new window.OfflineAudioContext(1, newLength, newRate);
        } else if (window.webkitOfflineAudioContext) {
          offlineContext = new window.webkitOfflineAudioContext(1, newLength, newRate);
        }
      } catch (_unused) {
        // If no OAC available and downsampling by 2, downsample by dropping every other sample.
        if (newRate === buffer.sampleRate / 2) {
          return resolve((0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_5__.dropEveryOtherSample)(buffer));
        }
        return reject(new Error('Could not resample'));
      }
      const source = offlineContext.createBufferSource();
      const audioBuffer = offlineContext.createBuffer(1, buffer.samples.length, buffer.sampleRate);
      audioBuffer.getChannelData(0).set(buffer.samples);
      source.buffer = audioBuffer;
      source.connect(offlineContext.destination);
      source.start();
      offlineContext.startRendering();
      offlineContext.oncomplete = _ref2 => {
        let {
          renderedBuffer
        } = _ref2;
        resolve({
          samples: renderedBuffer.getChannelData(0),
          sampleRate: newRate
        });
      };
    });
  }
  paste() {
    // If there's no selection, paste at the end of the sound
    const {
      samples
    } = this.copyCurrentBuffer();
    if (this.state.trimStart === null) {
      const newLength = samples.length + this.state.copyBuffer.samples.length;
      const newSamples = new Float32Array(newLength);
      newSamples.set(samples, 0);
      newSamples.set(this.state.copyBuffer.samples, samples.length);
      this.submitNewSamples(newSamples, this.props.sampleRate, false).then(success => {
        if (success) {
          this.handlePlay();
        }
      });
    } else {
      // else replace the selection with the pasted sound
      const trimStartSamples = this.state.trimStart * samples.length;
      const trimEndSamples = this.state.trimEnd * samples.length;
      const firstPart = samples.slice(0, trimStartSamples);
      const lastPart = samples.slice(trimEndSamples);
      const newLength = firstPart.length + this.state.copyBuffer.samples.length + lastPart.length;
      const newSamples = new Float32Array(newLength);
      newSamples.set(firstPart, 0);
      newSamples.set(this.state.copyBuffer.samples, firstPart.length);
      newSamples.set(lastPart, firstPart.length + this.state.copyBuffer.samples.length);
      const trimStartSeconds = trimStartSamples / this.props.sampleRate;
      const trimEndSeconds = trimStartSeconds + this.state.copyBuffer.samples.length / this.state.copyBuffer.sampleRate;
      const newDurationSeconds = newSamples.length / this.state.copyBuffer.sampleRate;
      const adjustedTrimStart = trimStartSeconds / newDurationSeconds;
      const adjustedTrimEnd = trimEndSeconds / newDurationSeconds;
      this.submitNewSamples(newSamples, this.props.sampleRate, false).then(success => {
        if (success) {
          this.setState({
            trimStart: adjustedTrimStart,
            trimEnd: adjustedTrimEnd
          }, this.handlePlay);
        }
      });
    }
  }
  handlePaste() {
    if (!this.state.copyBuffer) return;
    if (this.state.copyBuffer.sampleRate === this.props.sampleRate) {
      this.paste();
    } else {
      this.resampleBufferToRate(this.state.copyBuffer, this.props.sampleRate).then(buffer => {
        this.setState({
          copyBuffer: buffer
        }, this.paste);
      });
    }
  }
  setRef(element) {
    this.ref = element;
  }
  handleContainerClick(e) {
    // If the click is on the sound editor's div (and not any other element), delesect
    if (e.target === this.ref && this.state.trimStart !== null) {
      this.handleUpdateTrim(null, null);
    }
  }
  render() {
    const {
      effectTypes
    } = _lib_audio_audio_effects_js__WEBPACK_IMPORTED_MODULE_6__["default"];
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_sound_editor_sound_editor_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      canPaste: this.state.copyBuffer !== null,
      canRedo: this.redoStack.length > 0,
      canUndo: this.undoStack.length > 0,
      chunkLevels: this.state.chunkLevels,
      name: this.props.name,
      playhead: this.state.playhead,
      setRef: this.setRef,
      tooLoud: this.tooLoud(),
      trimEnd: this.state.trimEnd,
      trimStart: this.state.trimStart,
      onChangeName: this.handleChangeName,
      onContainerClick: this.handleContainerClick,
      onCopy: this.handleCopy,
      onCopyToNew: this.handleCopyToNew,
      onDelete: this.handleDelete,
      onEcho: this.effectFactory(effectTypes.ECHO),
      onFadeIn: this.effectFactory(effectTypes.FADEIN),
      onFadeOut: this.effectFactory(effectTypes.FADEOUT),
      onFaster: this.effectFactory(effectTypes.FASTER),
      onLouder: this.effectFactory(effectTypes.LOUDER),
      onMute: this.effectFactory(effectTypes.MUTE),
      onPaste: this.handlePaste,
      onPlay: this.handlePlay,
      onRedo: this.handleRedo,
      onReverse: this.effectFactory(effectTypes.REVERSE),
      onRobot: this.effectFactory(effectTypes.ROBOT),
      onSetTrim: this.handleUpdateTrim,
      onSlower: this.effectFactory(effectTypes.SLOWER),
      onSofter: this.effectFactory(effectTypes.SOFTER),
      onStop: this.handleStopPlaying,
      onUndo: this.handleUndo
    });
  }
}
SoundEditor.propTypes = {
  isFullScreen: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().bool),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().string).isRequired,
  sampleRate: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().number),
  samples: prop_types__WEBPACK_IMPORTED_MODULE_10___default().instanceOf(Float32Array),
  soundId: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().string),
  soundIndex: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().number),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_10___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default())).isRequired
};
const mapStateToProps = (state, _ref3) => {
  let {
    soundIndex
  } = _ref3;
  const sprite = state.scratchGui.vm.editingTarget.sprite;
  // Make sure the sound index doesn't go out of range.
  const index = soundIndex < sprite.sounds.length ? soundIndex : sprite.sounds.length - 1;
  const sound = state.scratchGui.vm.editingTarget.sprite.sounds[index];
  const audioBuffer = state.scratchGui.vm.getSoundBuffer(index);
  return {
    soundId: sound.soundId,
    sampleRate: audioBuffer.sampleRate,
    samples: audioBuffer.getChannelData(0),
    isFullScreen: state.scratchGui.mode.isFullScreen,
    name: sound.name,
    vm: state.scratchGui.vm
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_4__.connect)(mapStateToProps)(SoundEditor));

/***/ }),

/***/ "./src/containers/sound-tab.jsx":
/*!**************************************!*\
  !*** ./src/containers/sound-tab.jsx ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _components_asset_panel_asset_panel_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/asset-panel/asset-panel.jsx */ "./src/components/asset-panel/asset-panel.jsx");
/* harmony import */ var _components_asset_panel_icon_sound_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/asset-panel/icon--sound.svg */ "./src/components/asset-panel/icon--sound.svg");
/* harmony import */ var _components_asset_panel_icon_sound_rtl_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/asset-panel/icon--sound-rtl.svg */ "./src/components/asset-panel/icon--sound-rtl.svg");
/* harmony import */ var _components_asset_panel_icon_add_sound_lib_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/asset-panel/icon--add-sound-lib.svg */ "./src/components/asset-panel/icon--add-sound-lib.svg");
/* harmony import */ var _components_asset_panel_icon_add_sound_record_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../components/asset-panel/icon--add-sound-record.svg */ "./src/components/asset-panel/icon--add-sound-record.svg");
/* harmony import */ var _components_action_menu_icon_file_upload_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../components/action-menu/icon--file-upload.svg */ "./src/components/action-menu/icon--file-upload.svg");
/* harmony import */ var _components_action_menu_icon_surprise_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../components/action-menu/icon--surprise.svg */ "./src/components/action-menu/icon--surprise.svg");
/* harmony import */ var _components_action_menu_icon_search_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../components/action-menu/icon--search.svg */ "./src/components/action-menu/icon--search.svg");
/* harmony import */ var _sound_editor_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./sound-editor.jsx */ "./src/containers/sound-editor.jsx");
/* harmony import */ var _lib_shared_messages__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../lib/shared-messages */ "./src/lib/shared-messages.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _lib_file_uploader_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../lib/file-uploader.js */ "./src/lib/file-uploader.js");
/* harmony import */ var _lib_error_boundary_hoc_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../lib/error-boundary-hoc.jsx */ "./src/lib/error-boundary-hoc.jsx");
/* harmony import */ var _lib_drag_constants__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../lib/drag-constants */ "./src/lib/drag-constants.js");
/* harmony import */ var _lib_download_blob__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../lib/download-blob */ "./src/lib/download-blob.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");
/* harmony import */ var _reducers_editor_tab__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../reducers/editor-tab */ "./src/reducers/editor-tab.js");
/* harmony import */ var _reducers_restore_deletion__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../reducers/restore-deletion */ "./src/reducers/restore-deletion.js");
/* harmony import */ var _reducers_alerts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../reducers/alerts */ "./src/reducers/alerts.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }





















const SoundLibrary = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.lazy(() => __webpack_require__.e(/*! import() | sound-library */ "sound-library").then(__webpack_require__.bind(__webpack_require__, /*! ./sound-library.jsx */ "./src/containers/sound-library.jsx")));
const RecordModal = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.lazy(() => __webpack_require__.e(/*! import() | sound-recorder */ "sound-recorder").then(__webpack_require__.bind(__webpack_require__, /*! ./record-modal.jsx */ "./src/containers/record-modal.jsx")));
const libraryLoading = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  role: "status"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, _lib_shared_messages__WEBPACK_IMPORTED_MODULE_13__["default"].assetLibraryLoading));




class SoundTab extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleSelectSound', 'handleDeleteSound', 'handleDuplicateSound', 'handleExportSound', 'handleNewSound', 'handleSurpriseSound', 'handleFileUploadClick', 'handleSoundUpload', 'handleDrop', 'setFileInput']);
    this.state = {
      selectedSoundIndex: 0
    };
  }
  componentWillReceiveProps(nextProps) {
    const {
      editingTarget,
      sprites,
      stage
    } = nextProps;
    const target = editingTarget && sprites[editingTarget] ? sprites[editingTarget] : stage;
    if (!target || !target.sounds) {
      return;
    }

    // If switching editing targets, reset the sound index
    if (this.props.editingTarget !== editingTarget) {
      this.setState({
        selectedSoundIndex: 0
      });
    } else if (this.state.selectedSoundIndex > target.sounds.length - 1) {
      this.setState({
        selectedSoundIndex: Math.max(target.sounds.length - 1, 0)
      });
    }
  }
  handleSelectSound(soundIndex) {
    this.setState({
      selectedSoundIndex: soundIndex
    });
  }
  handleDeleteSound(soundIndex) {
    const restoreFun = this.props.vm.deleteSound(soundIndex);
    if (soundIndex >= this.state.selectedSoundIndex) {
      this.setState({
        selectedSoundIndex: Math.max(0, soundIndex - 1)
      });
    }
    this.props.dispatchUpdateRestore({
      restoreFun,
      deletedItem: 'Sound'
    });
  }
  handleExportSound(soundIndex) {
    const item = this.props.vm.editingTarget.sprite.sounds[soundIndex];
    const blob = new Blob([item.asset.data], {
      type: item.asset.assetType.contentType
    });
    (0,_lib_download_blob__WEBPACK_IMPORTED_MODULE_18__["default"])("".concat(item.name, ".").concat(item.asset.dataFormat), blob);
  }
  handleDuplicateSound(soundIndex) {
    this.props.vm.duplicateSound(soundIndex).then(() => {
      this.setState({
        selectedSoundIndex: soundIndex + 1
      });
    });
  }
  handleNewSound() {
    if (!this.props.vm.editingTarget) {
      return null;
    }
    const sprite = this.props.vm.editingTarget.sprite;
    const sounds = sprite.sounds ? sprite.sounds : [];
    this.setState({
      selectedSoundIndex: Math.max(sounds.length - 1, 0)
    });
  }
  handleSurpriseSound() {
    var _this = this;
    return _asyncToGenerator(function* () {
      if (_this.loadingSurpriseSound) return;
      const {
        vm
      } = _this.props;
      const target = vm.editingTarget;
      _this.loadingSurpriseSound = true;
      _this.props.onShowImporting();
      try {
        const {
          default: items
        } = yield __webpack_require__.e(/*! import() */ "src_lib_libraries_sounds_json").then(__webpack_require__.t.bind(__webpack_require__, /*! ../lib/libraries/sounds.json */ "./src/lib/libraries/sounds.json", 19));
        if (vm.editingTarget !== target) return;
        const soundItem = items[Math.floor(Math.random() * items.length)];
        yield vm.addSound({
          format: soundItem.dataFormat,
          md5: soundItem.md5ext,
          rate: soundItem.rate,
          sampleCount: soundItem.sampleCount,
          name: soundItem.name
        });
        _this.handleNewSound();
      } catch (error) {
        console.error('SARDU-Block sound library', error);
        (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_14__.showAlert)(_this.props.intl.formatMessage(_lib_shared_messages__WEBPACK_IMPORTED_MODULE_13__["default"].assetLibraryError));
      } finally {
        _this.loadingSurpriseSound = false;
        _this.props.onCloseImporting();
      }
    })();
  }
  handleFileUploadClick() {
    this.fileInput.click();
  }
  handleSoundUpload(e) {
    const storage = this.props.vm.runtime.storage;
    const targetId = this.props.vm.editingTarget.id;
    this.props.onShowImporting();
    (0,_lib_file_uploader_js__WEBPACK_IMPORTED_MODULE_15__.handleFileUpload)(e.target, (buffer, fileType, fileName, fileIndex, fileCount) => {
      (0,_lib_file_uploader_js__WEBPACK_IMPORTED_MODULE_15__.soundUpload)(buffer, fileType, storage, newSound => {
        newSound.name = fileName;
        this.props.vm.addSound(newSound, targetId).then(() => {
          this.handleNewSound();
          if (fileIndex === fileCount - 1) {
            this.props.onCloseImporting();
          }
        });
      }, this.props.onCloseImporting);
    }, this.props.onCloseImporting);
  }
  handleDrop(dropInfo) {
    if (dropInfo.dragType === _lib_drag_constants__WEBPACK_IMPORTED_MODULE_17__["default"].SOUND) {
      const sprite = this.props.vm.editingTarget.sprite;
      const activeSound = sprite.sounds[this.state.selectedSoundIndex];
      this.props.vm.reorderSound(this.props.vm.editingTarget.id, dropInfo.index, dropInfo.newIndex);
      this.setState({
        selectedSoundIndex: sprite.sounds.indexOf(activeSound)
      });
    } else if (dropInfo.dragType === _lib_drag_constants__WEBPACK_IMPORTED_MODULE_17__["default"].BACKPACK_COSTUME) {
      this.props.onActivateCostumesTab();
      this.props.vm.addCostume(dropInfo.payload.body, {
        name: dropInfo.payload.name
      });
    } else if (dropInfo.dragType === _lib_drag_constants__WEBPACK_IMPORTED_MODULE_17__["default"].BACKPACK_SOUND) {
      this.props.vm.addSound({
        md5: dropInfo.payload.body,
        name: dropInfo.payload.name
      }).then(this.handleNewSound);
    }
  }
  setFileInput(input) {
    this.fileInput = input;
  }
  render() {
    const {
      dispatchUpdateRestore,
      // eslint-disable-line no-unused-vars
      intl,
      isRtl,
      vm,
      onNewSoundFromLibraryClick,
      onNewSoundFromRecordingClick
    } = this.props;
    if (!vm.editingTarget) {
      return null;
    }
    const sprite = vm.editingTarget.sprite;
    const sounds = sprite.sounds ? sprite.sounds.map(sound => ({
      url: isRtl ? _components_asset_panel_icon_sound_rtl_svg__WEBPACK_IMPORTED_MODULE_6__ : _components_asset_panel_icon_sound_svg__WEBPACK_IMPORTED_MODULE_5__,
      name: sound.name,
      details: (sound.sampleCount / sound.rate).toFixed(2),
      dragPayload: sound
    })) : [];
    const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
      fileUploadSound: {
        "id": "gui.soundTab.fileUploadSound",
        "defaultMessage": "Upload Sound"
      },
      surpriseSound: {
        "id": "gui.soundTab.surpriseSound",
        "defaultMessage": "Surprise"
      },
      recordSound: {
        "id": "gui.soundTab.recordSound",
        "defaultMessage": "Record"
      },
      addSound: {
        "id": "gui.soundTab.addSoundFromLibrary",
        "defaultMessage": "Choose a Sound"
      }
    });
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_asset_panel_asset_panel_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      buttons: [{
        title: intl.formatMessage(messages.addSound),
        img: _components_asset_panel_icon_add_sound_lib_svg__WEBPACK_IMPORTED_MODULE_7__,
        onClick: onNewSoundFromLibraryClick
      }, {
        title: intl.formatMessage(messages.fileUploadSound),
        img: _components_action_menu_icon_file_upload_svg__WEBPACK_IMPORTED_MODULE_9__,
        onClick: this.handleFileUploadClick,
        fileAccept: '.wav, .mp3',
        fileChange: this.handleSoundUpload,
        fileInput: this.setFileInput,
        fileMultiple: true
      }, {
        title: intl.formatMessage(messages.surpriseSound),
        img: _components_action_menu_icon_surprise_svg__WEBPACK_IMPORTED_MODULE_10__,
        onClick: this.handleSurpriseSound
      }, {
        title: intl.formatMessage(messages.recordSound),
        img: _components_asset_panel_icon_add_sound_record_svg__WEBPACK_IMPORTED_MODULE_8__,
        onClick: onNewSoundFromRecordingClick
      }, {
        title: intl.formatMessage(messages.addSound),
        img: _components_action_menu_icon_search_svg__WEBPACK_IMPORTED_MODULE_11__,
        onClick: onNewSoundFromLibraryClick
      }],
      dragType: _lib_drag_constants__WEBPACK_IMPORTED_MODULE_17__["default"].SOUND,
      isRtl: isRtl,
      items: sounds,
      selectedItemIndex: this.state.selectedSoundIndex,
      onDeleteClick: this.handleDeleteSound,
      onDrop: this.handleDrop,
      onDuplicateClick: this.handleDuplicateSound,
      onExportClick: this.handleExportSound,
      onItemClick: this.handleSelectSound
    }, sprite.sounds && sprite.sounds[this.state.selectedSoundIndex] ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_sound_editor_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
      soundIndex: this.state.selectedSoundIndex
    }) : null, this.props.soundRecorderVisible ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: libraryLoading
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RecordModal, {
      onNewSound: this.handleNewSound
    })) : null, this.props.soundLibraryVisible ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
      fallback: libraryLoading
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(SoundLibrary, {
      vm: this.props.vm,
      onNewSound: this.handleNewSound,
      onRequestClose: this.props.onRequestCloseSoundLibrary
    })) : null);
  }
}
SoundTab.propTypes = {
  dispatchUpdateRestore: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func),
  editingTarget: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().bool),
  onActivateCostumesTab: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  onCloseImporting: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  onNewSoundFromLibraryClick: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  onNewSoundFromRecordingClick: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  onRequestCloseSoundLibrary: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  onShowImporting: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().func).isRequired,
  soundLibraryVisible: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().bool),
  soundRecorderVisible: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().bool),
  sprites: prop_types__WEBPACK_IMPORTED_MODULE_24___default().shape({
    id: prop_types__WEBPACK_IMPORTED_MODULE_24___default().shape({
      sounds: prop_types__WEBPACK_IMPORTED_MODULE_24___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_24___default().shape({
        name: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().string).isRequired
      }))
    })
  }),
  stage: prop_types__WEBPACK_IMPORTED_MODULE_24___default().shape({
    sounds: prop_types__WEBPACK_IMPORTED_MODULE_24___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_24___default().shape({
      name: (prop_types__WEBPACK_IMPORTED_MODULE_24___default().string).isRequired
    }))
  }),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_24___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default())).isRequired
};
const mapStateToProps = state => ({
  editingTarget: state.scratchGui.targets.editingTarget,
  isRtl: state.locales.isRtl,
  sprites: state.scratchGui.targets.sprites,
  stage: state.scratchGui.targets.stage,
  soundLibraryVisible: state.scratchGui.modals.soundLibrary,
  soundRecorderVisible: state.scratchGui.modals.soundRecorder
});
const mapDispatchToProps = dispatch => ({
  onActivateCostumesTab: () => dispatch((0,_reducers_editor_tab__WEBPACK_IMPORTED_MODULE_21__.activateTab)(_reducers_editor_tab__WEBPACK_IMPORTED_MODULE_21__.COSTUMES_TAB_INDEX)),
  onNewSoundFromLibraryClick: e => {
    e.preventDefault();
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_20__.openSoundLibrary)());
  },
  onNewSoundFromRecordingClick: () => {
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_20__.openSoundRecorder)());
  },
  onRequestCloseSoundLibrary: () => {
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_20__.closeSoundLibrary)());
  },
  dispatchUpdateRestore: restoreState => {
    dispatch((0,_reducers_restore_deletion__WEBPACK_IMPORTED_MODULE_22__.setRestore)(restoreState));
  },
  onCloseImporting: () => dispatch((0,_reducers_alerts__WEBPACK_IMPORTED_MODULE_23__.closeAlertWithId)('importingAsset')),
  onShowImporting: () => dispatch((0,_reducers_alerts__WEBPACK_IMPORTED_MODULE_23__.showStandardAlert)('importingAsset'))
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_lib_error_boundary_hoc_jsx__WEBPACK_IMPORTED_MODULE_16__["default"])('Sound Tab')((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_19__.connect)(mapStateToProps, mapDispatchToProps)(SoundTab))));

/***/ }),

/***/ "./src/lib/audio/audio-buffer-player.js":
/*!**********************************************!*\
  !*** ./src/lib/audio/audio-buffer-player.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _shared_audio_context_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./shared-audio-context.js */ "./src/lib/audio/shared-audio-context.js");

class AudioBufferPlayer {
  constructor(samples, sampleRate) {
    this.audioContext = new _shared_audio_context_js__WEBPACK_IMPORTED_MODULE_0__["default"]();
    this.buffer = this.audioContext.createBuffer(1, samples.length, sampleRate);
    this.buffer.getChannelData(0).set(samples);
    this.source = null;
    this.startTime = null;
    this.updateCallback = null;
    this.trimStart = null;
    this.trimEnd = null;
  }
  play(trimStart, trimEnd, onUpdate, onEnded) {
    this.updateCallback = onUpdate;
    this.trimStart = trimStart;
    this.trimEnd = trimEnd;
    this.startTime = Date.now();
    const trimStartTime = this.buffer.duration * trimStart;
    const trimmedDuration = this.buffer.duration * trimEnd - trimStartTime;
    this.source = this.audioContext.createBufferSource();
    this.source.onended = onEnded;
    this.source.buffer = this.buffer;
    this.source.connect(this.audioContext.destination);
    this.source.start(0, trimStartTime, trimmedDuration);
    this.update();
  }
  update() {
    const timeSinceStart = (Date.now() - this.startTime) / 1000;
    const percentage = timeSinceStart / this.buffer.duration;
    if (percentage + this.trimStart < this.trimEnd && this.source.onended) {
      requestAnimationFrame(this.update.bind(this));
      this.updateCallback(percentage + this.trimStart);
    } else {
      this.updateCallback = null;
    }
  }
  stop() {
    if (this.source) {
      this.source.onended = null; // Do not call onEnded callback if manually stopped
      try {
        this.source.stop();
      } catch (e) {
        // This is probably Safari, which dies when you call stop more than once
        // which the spec says is allowed: https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode
        console.log('Caught error while stopping buffer source node.'); // eslint-disable-line no-console
      }
    }
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioBufferPlayer);

/***/ }),

/***/ "./src/lib/audio/audio-effects.js":
/*!****************************************!*\
  !*** ./src/lib/audio/audio-effects.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _effects_echo_effect_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./effects/echo-effect.js */ "./src/lib/audio/effects/echo-effect.js");
/* harmony import */ var _effects_robot_effect_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./effects/robot-effect.js */ "./src/lib/audio/effects/robot-effect.js");
/* harmony import */ var _effects_volume_effect_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./effects/volume-effect.js */ "./src/lib/audio/effects/volume-effect.js");
/* harmony import */ var _effects_fade_effect_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./effects/fade-effect.js */ "./src/lib/audio/effects/fade-effect.js");
/* harmony import */ var _effects_mute_effect_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./effects/mute-effect.js */ "./src/lib/audio/effects/mute-effect.js");





const effectTypes = {
  ROBOT: 'robot',
  REVERSE: 'reverse',
  LOUDER: 'higher',
  SOFTER: 'lower',
  FASTER: 'faster',
  SLOWER: 'slower',
  ECHO: 'echo',
  FADEIN: 'fade in',
  FADEOUT: 'fade out',
  MUTE: 'mute'
};
class AudioEffects {
  static get effectTypes() {
    return effectTypes;
  }
  constructor(buffer, name, trimStart, trimEnd) {
    this.trimStartSeconds = trimStart * buffer.length / buffer.sampleRate;
    this.trimEndSeconds = trimEnd * buffer.length / buffer.sampleRate;
    this.adjustedTrimStartSeconds = this.trimStartSeconds;
    this.adjustedTrimEndSeconds = this.trimEndSeconds;

    // Some effects will modify the playback rate and/or number of samples.
    // Need to precompute those values to create the offline audio context.
    const pitchRatio = Math.pow(2, 4 / 12); // A major third
    let sampleCount = buffer.length;
    const affectedSampleCount = Math.floor((this.trimEndSeconds - this.trimStartSeconds) * buffer.sampleRate);
    let adjustedAffectedSampleCount = affectedSampleCount;
    const unaffectedSampleCount = sampleCount - affectedSampleCount;
    this.playbackRate = 1;
    switch (name) {
      case effectTypes.ECHO:
        sampleCount = Math.max(sampleCount, Math.floor((this.trimEndSeconds + _effects_echo_effect_js__WEBPACK_IMPORTED_MODULE_0__["default"].TAIL_SECONDS) * buffer.sampleRate));
        break;
      case effectTypes.FASTER:
        this.playbackRate = pitchRatio;
        adjustedAffectedSampleCount = Math.floor(affectedSampleCount / this.playbackRate);
        sampleCount = unaffectedSampleCount + adjustedAffectedSampleCount;
        break;
      case effectTypes.SLOWER:
        this.playbackRate = 1 / pitchRatio;
        adjustedAffectedSampleCount = Math.floor(affectedSampleCount / this.playbackRate);
        sampleCount = unaffectedSampleCount + adjustedAffectedSampleCount;
        break;
    }
    const durationSeconds = sampleCount / buffer.sampleRate;
    this.adjustedTrimEndSeconds = this.trimStartSeconds + adjustedAffectedSampleCount / buffer.sampleRate;
    this.adjustedTrimStart = this.adjustedTrimStartSeconds / durationSeconds;
    this.adjustedTrimEnd = this.adjustedTrimEndSeconds / durationSeconds;
    if (window.OfflineAudioContext) {
      this.audioContext = new window.OfflineAudioContext(1, sampleCount, buffer.sampleRate);
    } else {
      // Need to use webkitOfflineAudioContext, which doesn't support all sample rates.
      // Resample by adjusting sample count to make room and set offline context to desired sample rate.
      const sampleScale = 44100 / buffer.sampleRate;
      this.audioContext = new window.webkitOfflineAudioContext(1, sampleScale * sampleCount, 44100);
    }

    // For the reverse effect we need to manually reverse the data into a new audio buffer
    // to prevent overwriting the original, so that the undo stack works correctly.
    // Doing buffer.reverse() would mutate the original data.
    if (name === effectTypes.REVERSE) {
      const originalBufferData = buffer.getChannelData(0);
      const newBuffer = this.audioContext.createBuffer(1, buffer.length, buffer.sampleRate);
      const newBufferData = newBuffer.getChannelData(0);
      const bufferLength = buffer.length;
      const startSamples = Math.floor(this.trimStartSeconds * buffer.sampleRate);
      const endSamples = Math.floor(this.trimEndSeconds * buffer.sampleRate);
      let counter = 0;
      for (let i = 0; i < bufferLength; i++) {
        if (i >= startSamples && i < endSamples) {
          newBufferData[i] = originalBufferData[endSamples - counter - 1];
          counter++;
        } else {
          newBufferData[i] = originalBufferData[i];
        }
      }
      this.buffer = newBuffer;
    } else {
      // All other effects use the original buffer because it is not modified.
      this.buffer = buffer;
    }
    this.source = this.audioContext.createBufferSource();
    this.source.buffer = this.buffer;
    this.name = name;
  }
  process(done) {
    // Some effects need to use more nodes and must expose an input and output
    let input;
    let output;
    switch (this.name) {
      case effectTypes.FASTER:
      case effectTypes.SLOWER:
        this.source.playbackRate.setValueAtTime(this.playbackRate, this.adjustedTrimStartSeconds);
        this.source.playbackRate.setValueAtTime(1.0, this.adjustedTrimEndSeconds);
        break;
      case effectTypes.LOUDER:
        ({
          input,
          output
        } = new _effects_volume_effect_js__WEBPACK_IMPORTED_MODULE_2__["default"](this.audioContext, 1.25, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.SOFTER:
        ({
          input,
          output
        } = new _effects_volume_effect_js__WEBPACK_IMPORTED_MODULE_2__["default"](this.audioContext, 0.75, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.ECHO:
        ({
          input,
          output
        } = new _effects_echo_effect_js__WEBPACK_IMPORTED_MODULE_0__["default"](this.audioContext, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.ROBOT:
        ({
          input,
          output
        } = new _effects_robot_effect_js__WEBPACK_IMPORTED_MODULE_1__["default"](this.audioContext, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.FADEIN:
        ({
          input,
          output
        } = new _effects_fade_effect_js__WEBPACK_IMPORTED_MODULE_3__["default"](this.audioContext, true, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.FADEOUT:
        ({
          input,
          output
        } = new _effects_fade_effect_js__WEBPACK_IMPORTED_MODULE_3__["default"](this.audioContext, false, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
      case effectTypes.MUTE:
        ({
          input,
          output
        } = new _effects_mute_effect_js__WEBPACK_IMPORTED_MODULE_4__["default"](this.audioContext, this.adjustedTrimStartSeconds, this.adjustedTrimEndSeconds));
        break;
    }
    if (input && output) {
      this.source.connect(input);
      output.connect(this.audioContext.destination);
    } else {
      // No effects nodes are needed, wire directly to the output
      this.source.connect(this.audioContext.destination);
    }
    this.source.start();
    this.audioContext.startRendering();
    this.audioContext.oncomplete = _ref => {
      let {
        renderedBuffer
      } = _ref;
      done(renderedBuffer, this.adjustedTrimStart, this.adjustedTrimEnd);
    };
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioEffects);

/***/ }),

/***/ "./src/lib/audio/audio-util.js":
/*!*************************************!*\
  !*** ./src/lib/audio/audio-util.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   computeChunkedRMS: () => (/* binding */ computeChunkedRMS),
/* harmony export */   computeRMS: () => (/* binding */ computeRMS),
/* harmony export */   downsampleIfNeeded: () => (/* binding */ downsampleIfNeeded),
/* harmony export */   dropEveryOtherSample: () => (/* binding */ dropEveryOtherSample),
/* harmony export */   encodeAndAddSoundToVM: () => (/* binding */ encodeAndAddSoundToVM)
/* harmony export */ });
/* harmony import */ var wav_encoder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! wav-encoder */ "./node_modules/wav-encoder/index.js");

const SOUND_BYTE_LIMIT = 10 * 1000 * 1000; // 10mb

const computeRMS = function computeRMS(samples) {
  let scaling = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.55;
  if (samples.length === 0) return 0;
  // Calculate RMS, adapted from https://github.com/Tonejs/Tone.js/blob/master/Tone/component/Meter.js#L88
  let sum = 0;
  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i];
    sum += Math.pow(sample, 2);
  }
  const rms = Math.sqrt(sum / samples.length);
  const val = rms / scaling;
  return Math.sqrt(val);
};
const computeChunkedRMS = function computeChunkedRMS(samples) {
  let chunkSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1024;
  const sampleCount = samples.length;
  const chunkLevels = [];
  for (let i = 0; i < sampleCount; i += chunkSize) {
    const maxIndex = Math.min(sampleCount, i + chunkSize);
    chunkLevels.push(computeRMS(samples.slice(i, maxIndex)));
  }
  return chunkLevels;
};
const encodeAndAddSoundToVM = function encodeAndAddSoundToVM(vm, samples, sampleRate, name, callback) {
  wav_encoder__WEBPACK_IMPORTED_MODULE_0__.encode({
    sampleRate: sampleRate,
    channelData: [samples]
  }).then(wavBuffer => {
    const vmSound = {
      format: '',
      dataFormat: 'wav',
      rate: sampleRate,
      sampleCount: samples.length
    };

    // Create an asset from the encoded .wav and get resulting md5
    const storage = vm.runtime.storage;
    vmSound.asset = storage.createAsset(storage.AssetType.Sound, storage.DataFormat.WAV, new Uint8Array(wavBuffer), null, true // generate md5
    );
    vmSound.assetId = vmSound.asset.assetId;

    // update vmSound object with md5 property
    vmSound.md5 = "".concat(vmSound.assetId, ".").concat(vmSound.dataFormat);
    // The VM will update the sound name to a fresh name
    vmSound.name = name;
    vm.addSound(vmSound).then(() => {
      if (callback) callback();
    });
  });
};

/**
 @typedef SoundBuffer
 @type {Object}
 @property {Float32Array} samples Array of audio samples
 @property {number} sampleRate Audio sample rate
 */

/**
 * Downsample the given buffer to try to reduce file size below SOUND_BYTE_LIMIT
 * @param {SoundBuffer} buffer - Buffer to resample
 * @param {function(SoundBuffer):Promise<SoundBuffer>} resampler - resampler function
 * @returns {SoundBuffer} Downsampled buffer with half the sample rate
 */
const downsampleIfNeeded = (buffer, resampler) => {
  const {
    samples,
    sampleRate
  } = buffer;
  const duration = samples.length / sampleRate;
  const encodedByteLength = samples.length * 2; /* bitDepth 16 bit */
  // Resolve immediately if already within byte limit
  if (encodedByteLength < SOUND_BYTE_LIMIT) {
    return Promise.resolve({
      samples,
      sampleRate
    });
  }
  // If encodeable at 22khz, resample and call submitNewSamples again
  if (duration * 22050 * 2 < SOUND_BYTE_LIMIT) {
    return resampler({
      samples,
      sampleRate
    }, 22050);
  }
  // Cannot save this sound at 22khz, refuse to edit
  // In the future we could introduce further compression here
  return Promise.reject(new Error('Sound too large to save, refusing to edit'));
};

/**
 * Drop every other sample of an audio buffer as a last-resort way of downsampling.
 * @param {SoundBuffer} buffer - Buffer to resample
 * @returns {SoundBuffer} Downsampled buffer with half the sample rate
 */
const dropEveryOtherSample = buffer => {
  const newLength = Math.floor(buffer.samples.length / 2);
  const newSamples = new Float32Array(newLength);
  for (let i = 0; i < newLength; i++) {
    newSamples[i] = buffer.samples[i * 2];
  }
  return {
    samples: newSamples,
    sampleRate: buffer.sampleRate / 2
  };
};


/***/ }),

/***/ "./src/lib/audio/effects/echo-effect.js":
/*!**********************************************!*\
  !*** ./src/lib/audio/effects/echo-effect.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
class EchoEffect {
  static get DELAY_TIME() {
    return 0.25;
  }
  static get TAIL_SECONDS() {
    return 0.75;
  }
  constructor(audioContext, startTime, endTime) {
    this.audioContext = audioContext;
    this.input = this.audioContext.createGain();
    this.output = this.audioContext.createGain();
    this.effectInput = this.audioContext.createGain();
    this.effectInput.gain.value = 0;
    this.effectInput.gain.setValueAtTime(0.75, startTime);
    this.effectInput.gain.setValueAtTime(0, endTime);
    this.delay = this.audioContext.createDelay(1);
    this.delay.delayTime.value = EchoEffect.DELAY_TIME;
    this.decay = this.audioContext.createGain();
    this.decay.gain.value = 0.3;
    this.compressor = this.audioContext.createDynamicsCompressor();
    this.compressor.threshold.value = -5;
    this.compressor.knee.value = 15;
    this.compressor.ratio.value = 12;
    this.compressor.attack.value = 0;
    this.compressor.release.value = 0.25;
    this.input.connect(this.effectInput);
    this.effectInput.connect(this.delay);
    this.delay.connect(this.compressor);
    this.input.connect(this.compressor);
    this.delay.connect(this.decay);
    this.decay.connect(this.delay);
    this.compressor.connect(this.output);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EchoEffect);

/***/ }),

/***/ "./src/lib/audio/effects/fade-effect.js":
/*!**********************************************!*\
  !*** ./src/lib/audio/effects/fade-effect.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
class FadeEffect {
  constructor(audioContext, fadeIn, startSeconds, endSeconds) {
    this.audioContext = audioContext;
    this.input = this.audioContext.createGain();
    this.output = this.audioContext.createGain();
    this.gain = this.audioContext.createGain();
    this.gain.gain.setValueAtTime(1, 0);
    if (fadeIn) {
      this.gain.gain.setValueAtTime(0, startSeconds);
      this.gain.gain.linearRampToValueAtTime(1, endSeconds);
    } else {
      this.gain.gain.setValueAtTime(1, startSeconds);
      this.gain.gain.linearRampToValueAtTime(0, endSeconds);
    }
    this.gain.gain.setValueAtTime(1, endSeconds);
    this.input.connect(this.gain);
    this.gain.connect(this.output);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FadeEffect);

/***/ }),

/***/ "./src/lib/audio/effects/mute-effect.js":
/*!**********************************************!*\
  !*** ./src/lib/audio/effects/mute-effect.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
class MuteEffect {
  constructor(audioContext, startSeconds, endSeconds) {
    this.audioContext = audioContext;
    this.input = this.audioContext.createGain();
    this.output = this.audioContext.createGain();
    this.gain = this.audioContext.createGain();

    // Smoothly ramp the gain down before the start time, and up after the end time.
    this.rampLength = 0.001;
    this.gain.gain.setValueAtTime(1.0, Math.max(0, startSeconds - this.rampLength));
    this.gain.gain.linearRampToValueAtTime(0, startSeconds);
    this.gain.gain.setValueAtTime(0, endSeconds);
    this.gain.gain.linearRampToValueAtTime(1.0, endSeconds + this.rampLength);
    this.input.connect(this.gain);
    this.gain.connect(this.output);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MuteEffect);

/***/ }),

/***/ "./src/lib/audio/effects/robot-effect.js":
/*!***********************************************!*\
  !*** ./src/lib/audio/effects/robot-effect.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
class RobotEffect {
  constructor(audioContext, startTime, endTime) {
    this.audioContext = audioContext;
    this.input = this.audioContext.createGain();
    this.output = this.audioContext.createGain();
    this.passthrough = this.audioContext.createGain();
    this.effectInput = this.audioContext.createGain();
    this.passthrough.gain.value = 1;
    this.effectInput.gain.value = 0;
    this.passthrough.gain.setValueAtTime(0, startTime);
    this.passthrough.gain.setValueAtTime(1, endTime);
    this.effectInput.gain.setValueAtTime(1, startTime);
    this.effectInput.gain.setValueAtTime(0, endTime);

    // Ring modulator inspired by BBC Dalek voice
    // http://recherche.ircam.fr/pub/dafx11/Papers/66_e.pdf
    // https://github.com/bbc/webaudio.prototyping.bbc.co.uk

    // > There are four parallel signal paths, two which process the
    // > combination Vc + Vin / 2 and two which process Vc - Vin/2.
    // > Each branch consists of a non-linearity [diode]...
    const createDiodeNode = () => {
      const node = this.audioContext.createWaveShaper();

      // Piecewise function given by (2) in Parker paper
      const transform = function transform(v) {
        let vb = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.2;
        let vl = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.4;
        let h = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.65;
        if (v <= vb) return 0;
        if (v <= vl) return h * (Math.pow(v - vb, 2) / (2 * vl - 2 * vb));
        return h * v - h * vl + h * (Math.pow(v - vb, 2) / (2 * vl - 2 * vb));
      };

      // Create the waveshaper curve with the voltage transform above
      const bufferLength = 1024;
      const curve = new Float32Array(bufferLength);
      for (let i = 0; i < bufferLength; i++) {
        const voltage = 2 * (i / bufferLength) - 1;
        curve[i] = transform(voltage);
      }
      node.curve = curve;
      return node;
    };
    const oscillator = this.audioContext.createOscillator();
    oscillator.frequency.value = 50;
    oscillator.start(0);
    const vInGain = this.audioContext.createGain();
    vInGain.gain.value = 0.5;
    const vInInverter1 = this.audioContext.createGain();
    vInInverter1.gain.value = -1;
    const vInInverter2 = this.audioContext.createGain();
    vInInverter2.gain.value = -1;
    const vInDiode1 = createDiodeNode(this.audioContext);
    const vInDiode2 = createDiodeNode(this.audioContext);
    const vInInverter3 = this.audioContext.createGain();
    vInInverter3.gain.value = -1;
    const vcInverter1 = this.audioContext.createGain();
    vcInverter1.gain.value = -1;
    const vcDiode3 = createDiodeNode(this.audioContext);
    const vcDiode4 = createDiodeNode(this.audioContext);
    const compressor = this.audioContext.createDynamicsCompressor();
    compressor.threshold.value = -5;
    compressor.knee.value = 15;
    compressor.ratio.value = 12;
    compressor.attack.value = 0;
    compressor.release.value = 0.25;
    const biquadFilter = this.audioContext.createBiquadFilter();
    biquadFilter.type = 'highpass';
    biquadFilter.frequency.value = 1000;
    biquadFilter.gain.value = 1.25;
    this.input.connect(this.effectInput);
    this.input.connect(this.passthrough);
    this.passthrough.connect(this.output);
    this.effectInput.connect(vcInverter1);
    this.effectInput.connect(vcDiode4);
    vcInverter1.connect(vcDiode3);
    oscillator.connect(vInGain);
    vInGain.connect(vInInverter1);
    vInGain.connect(vcInverter1);
    vInGain.connect(vcDiode4);
    vInInverter1.connect(vInInverter2);
    vInInverter1.connect(vInDiode2);
    vInInverter2.connect(vInDiode1);
    vInDiode1.connect(vInInverter3);
    vInDiode2.connect(vInInverter3);
    vInInverter3.connect(compressor);
    vcDiode3.connect(compressor);
    vcDiode4.connect(compressor);
    this.effectInput.connect(biquadFilter);
    biquadFilter.connect(compressor);
    compressor.connect(this.output);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (RobotEffect);

/***/ }),

/***/ "./src/lib/audio/effects/volume-effect.js":
/*!************************************************!*\
  !*** ./src/lib/audio/effects/volume-effect.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
class VolumeEffect {
  constructor(audioContext, volume, startSeconds, endSeconds) {
    this.audioContext = audioContext;
    this.input = this.audioContext.createGain();
    this.output = this.audioContext.createGain();
    this.gain = this.audioContext.createGain();

    // Smoothly ramp the gain up before the start time, and down after the end time.
    this.rampLength = 0.01;
    this.gain.gain.setValueAtTime(1.0, Math.max(0, startSeconds - this.rampLength));
    this.gain.gain.exponentialRampToValueAtTime(volume, startSeconds);
    this.gain.gain.setValueAtTime(volume, endSeconds);
    this.gain.gain.exponentialRampToValueAtTime(1.0, endSeconds + this.rampLength);
    this.input.connect(this.gain);
    this.gain.connect(this.output);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (VolumeEffect);

/***/ }),

/***/ "./src/lib/audio/shared-audio-context.js":
/*!***********************************************!*\
  !*** ./src/lib/audio/shared-audio-context.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var startaudiocontext__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! startaudiocontext */ "./node_modules/startaudiocontext/StartAudioContext.js");
/* harmony import */ var startaudiocontext__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(startaudiocontext__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var bowser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bowser */ "./node_modules/bowser/src/bowser.js");
/* harmony import */ var bowser__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(bowser__WEBPACK_IMPORTED_MODULE_1__);


let AUDIO_CONTEXT;
const event = typeof document.ontouchstart === 'undefined' ? 'mousedown' : 'touchstart';
const initAudioContext = () => {
  if (AUDIO_CONTEXT || (bowser__WEBPACK_IMPORTED_MODULE_1___default().msie)) return;
  document.removeEventListener(event, initAudioContext);
  AUDIO_CONTEXT = new (window.AudioContext || window.webkitAudioContext)();
  startaudiocontext__WEBPACK_IMPORTED_MODULE_0___default()(AUDIO_CONTEXT);
};
if (!(bowser__WEBPACK_IMPORTED_MODULE_1___default().msie)) {
  document.addEventListener(event, initAudioContext);
}

/**
 * Wrap browser AudioContext because we shouldn't create more than one
 * @return {AudioContext} The singleton AudioContext
 */
/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
  // A deferred editor may mount after the gesture that selected its tab.
  initAudioContext();
  return AUDIO_CONTEXT;
}

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/asset-panel.css":
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/asset-panel.css ***!
  \********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n/* layout contants from `layout-constants.js` */\r\n\r\n/* #E5F0FF */\r\n\r\n/* #E9F1FC */\r\n\r\n/* #D9E3F2 */\r\n\r\n/* 90% transparent version of motion-primary */\r\n\r\n/* #FFFFFF */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 15% transparent version of black */\r\n\r\n/* #575E75 */\r\n\r\n/* #4C97FF */\r\n\r\n/* #3373CC */\r\n\r\n/* #FF661A */\r\n\r\n/* #E64D00 */\r\n\r\n/* #CF63CF */\r\n\r\n/* #BD42BD */\r\n\r\n/* #FFAB19 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0B8E69 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #FFB366 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0B8E69 */\r\n\r\n/* 35% transparent version of extensions-primary */\r\n\r\n/* opaque version of extensions-transparent, on white bg */\r\n\r\n/* lighter than motion-primary */\r\n\r\n.asset-panel_wrapper_VrlXe {\n    display: flex;\n    flex-grow: 1;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    background: white;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    font-size: 0.85rem;\n}\r\n\r\n[dir=\"ltr\"] .asset-panel_wrapper_VrlXe {\n    border-top-right-radius: 0.5rem;\n    border-bottom-right-radius: 0.5rem;\n}\r\n\r\n[dir=\"rtl\"] .asset-panel_wrapper_VrlXe {\n    border-top-left-radius: 0.5rem;\n    border-bottom-left-radius: 0.5rem;\n}\r\n\r\n.asset-panel_detail-area_9yzVu {\n    display: flex;\n    flex-grow: 1;\n    flex-shrink: 1;\n    overflow: visible;\n}\r\n\r\n[dir=\"ltr\"] .asset-panel_detail-area_9yzVu {\n    border-left: 1px solid hsla(0, 0%, 0%, 0.15);\n}\r\n\r\n[dir=\"rtl\"] .asset-panel_detail-area_9yzVu {\n    border-right: 1px solid hsla(0, 0%, 0%, 0.15);\n}\n", "",{"version":3,"sources":["webpack://./src/css/units.css","webpack://./src/css/colors.css","webpack://./src/components/asset-panel/asset-panel.css"],"names":[],"mappings":"AAAA;sDACsD;;AAoBtD,+CAA+C;;ACrBT,YAAY;;AACX,YAAY;;AACb,YAAY;;AAEJ,8CAA8C;;AAEzD,YAAY;;AACL,wCAAwC;;AAChC,wCAAwC;;AACjD,wCAAwC;;AAEnC,qCAAqC;;AAE5C,YAAY;;AAGT,YAAY;;AACZ,YAAY;;AAShB,YAAY;;AACX,YAAY;;AAEX,YAAY;;AACX,YAAY;;AAEX,YAAY;;AAEf,YAAY;;AAEb,YAAY;;AACL,YAAY;;AAClB,YAAY;;AAEX,YAAY;;AACd,YAAY;;AACH,YAAY;;AAEd,YAAY;;AACX,YAAY;;AACN,kDAAkD;;AAC3D,0DAA0D;;AAE3D,gCAAgC;;AC9C1E;IACI,aAAa;IACb,YAAY;IACZ,uCAAuC;IACvC,iBAAiB;IACjB,uFAAuF;IACvF,kBAAkB;AACtB;;AAEA;IACI,+BAA+B;IAC/B,kCAAkC;AACtC;;AAEA;IACI,8BAA8B;IAC9B,iCAAiC;AACrC;;AAEA;IACI,aAAa;IACb,YAAY;IACZ,cAAc;IACd,iBAAiB;AACrB;;AAEA;IACI,4CAA4C;AAChD;;AAEA;IACI,6CAA6C;AACjD","sourcesContent":["/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/units.css\";\n@import \"../../css/colors.css\";\n\n.wrapper {\n    display: flex;\n    flex-grow: 1;\n    border: 1px solid $ui-black-transparent;\n    background: white;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    font-size: 0.85rem;\n}\n\n[dir=\"ltr\"] .wrapper {\n    border-top-right-radius: $space;\n    border-bottom-right-radius: $space;\n}\n\n[dir=\"rtl\"] .wrapper {\n    border-top-left-radius: $space;\n    border-bottom-left-radius: $space;\n}\n\n.detail-area {\n    display: flex;\n    flex-grow: 1;\n    flex-shrink: 1;\n    overflow: visible;\n}\n\n[dir=\"ltr\"] .detail-area {\n    border-left: 1px solid $ui-black-transparent;\n}\n\n[dir=\"rtl\"] .detail-area {\n    border-right: 1px solid $ui-black-transparent;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"wrapper": "asset-panel_wrapper_VrlXe",
	"detail-area": "asset-panel_detail-area_9yzVu",
	"detailArea": "asset-panel_detail-area_9yzVu"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/selector.css":
/*!*****************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/selector.css ***!
  \*****************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .selector_wrapper_8d0r2 {\n    width: 150px;\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    background: hsla(215, 50%, 90%, 1);\n} .selector_new-buttons_C6swK {\n    position: absolute;\n    bottom: 0;\n    width: 100%;\n\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: space-around;\n    padding: 0.75rem 0;\n    color: #003366;\n    text-align: center;\n    background: none;\n} .selector_new-buttons_C6swK:before {\n    content: \"\";\n    position: absolute;\n    bottom: 0;\n    left: 0;\n    right:0;\n    background: linear-gradient(rgba(232,237,241, 0),rgba(232,237,241, 1));\n    height: 100px;\n    width: 100%;\n    pointer-events: none;\n} .selector_new-buttons_C6swK > button + button {\n    margin-top: 0.75rem;\n} .selector_list-area_wEiLw {\n    /* Must have some height (recalculated by flex-grow) in order to scroll */\n    height: 0;\n    flex-grow: 1;\n    overflow-y: scroll;\n    display: flex;\n    flex-direction: column;\n} .selector_list-area_wEiLw:after {\n    /* Make sure there is room to scroll beyond the last tile */\n    content: '';\n    display: block;\n    height: 70px;\n    width: 100%;\n    flex-shrink: 0;\n    order: 99999999;\n} .selector_list-item_dOug\\+ {\n    width: 5rem;\n    height: 5rem;\n    margin: 0.5rem auto;\n} @media only screen and (max-width: 78.0625rem) {\n    .selector_wrapper_8d0r2 {\n        width: 80px;\n    }\n\n    .selector_list-item_dOug\\+ {\n        width: 4rem;\n    }\n} .selector_list-item_dOug\\+.selector_placeholder_RPbC- {\n    background: white;\n    filter: opacity(15%) brightness(0%);\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/asset-panel/selector.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,YAAY;IACZ,kBAAkB;IAClB,aAAa;IACb,sBAAsB;IACtB,8BAA8B;IAC9B,kCAAwB;AAC5B,EAEA;IACI,kBAAkB;IAClB,SAAS;IACT,WAAW;;IAEX,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,6BAA6B;IAC7B,kBAAkB;IAClB,cAAuB;IACvB,kBAAkB;IAClB,gBAAgB;AACpB,EAIA;IACI,WAAW;IACX,kBAAkB;IAClB,SAAS;IACT,OAAO;IACP,OAAO;IACP,sEAAsE;IACtE,aAA0B;IAC1B,WAAW;IACX,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,yEAAyE;IACzE,SAAS;IACT,YAAY;IACZ,kBAAkB;IAClB,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,2DAA2D;IAC3D,WAAW;IACX,cAAc;IACd,YAAY;IACZ,WAAW;IACX,cAAc;IACd,eAAe;AACnB,EAEA;IACI,WAAW;IACX,YAAY;IACZ,mBAAmB;AACvB,EAEA;IACI;QACI,WAAW;IACf;;IAEA;QACI,WAAW;IACf;AACJ,EAGA;IACI,iBAAiB;IACjB,mCAAmC;AACvC","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.wrapper {\n    width: 150px;\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    background: $ui-tertiary;\n}\n\n.new-buttons {\n    position: absolute;\n    bottom: 0;\n    width: 100%;\n\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: space-around;\n    padding: 0.75rem 0;\n    color: $looks-secondary;\n    text-align: center;\n    background: none;\n}\n\n$fade-out-distance: 100px;\n\n.new-buttons:before {\n    content: \"\";\n    position: absolute;\n    bottom: 0;\n    left: 0;\n    right:0;\n    background: linear-gradient(rgba(232,237,241, 0),rgba(232,237,241, 1));\n    height: $fade-out-distance;\n    width: 100%;\n    pointer-events: none;\n}\n\n.new-buttons > button + button {\n    margin-top: 0.75rem;\n}\n\n.list-area {\n    /* Must have some height (recalculated by flex-grow) in order to scroll */\n    height: 0;\n    flex-grow: 1;\n    overflow-y: scroll;\n    display: flex;\n    flex-direction: column;\n}\n\n.list-area:after {\n    /* Make sure there is room to scroll beyond the last tile */\n    content: '';\n    display: block;\n    height: 70px;\n    width: 100%;\n    flex-shrink: 0;\n    order: 99999999;\n}\n\n.list-item {\n    width: 5rem;\n    height: 5rem;\n    margin: 0.5rem auto;\n}\n\n@media only screen and (max-width: $full-size-paint) {\n    .wrapper {\n        width: 80px;\n    }\n\n    .list-item {\n        width: 4rem;\n    }\n}\n\n\n.list-item.placeholder {\n    background: white;\n    filter: opacity(15%) brightness(0%);\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"wrapper": "selector_wrapper_8d0r2",
	"new-buttons": "selector_new-buttons_C6swK",
	"newButtons": "selector_new-buttons_C6swK",
	"list-area": "selector_list-area_wEiLw",
	"listArea": "selector_list-area_wEiLw",
	"list-item": "selector_list-item_dOug+",
	"listItem": "selector_list-item_dOug+",
	"placeholder": "selector_placeholder_RPbC-"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/audio-trimmer/audio-trimmer.css":
/*!************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/audio-trimmer/audio-trimmer.css ***!
  \************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .audio-trimmer_absolute_nEfCw {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n\n    /* Force the browser to paint separately to avoid composite cost with waveform */\n    transform: translateZ(0);\n} .audio-trimmer_selector_4HrcM {\n    cursor: pointer;\n} .audio-trimmer_trim-background_1ykEx {\n    cursor: pointer;\n    touch-action: none;\n} .audio-trimmer_trim-background-mask_f-u9b {\n    border: 1px solid hsla(20, 100%, 45%, 1);\n    opacity: 0.5;\n\n    background: repeating-linear-gradient(\n        45deg,\n        hsla(20, 100%, 55%, 1),\n        hsla(20, 100%, 55%, 1) 10px,\n        hsla(20, 100%, 45%, 1) 10px,\n        hsla(20, 100%, 45%, 1) calc(2 * 10px)\n    );\n} .audio-trimmer_selection-background_BM\\+My {\n    background: #003366;\n    opacity: 0.5;\n} .audio-trimmer_start-trim-background_oxe7h .audio-trimmer_trim-background-mask_f-u9b {\n    border-top-left-radius: 4px;\n    border-bottom-left-radius: 4px;\n} .audio-trimmer_end-trim-background_Khv6Z .audio-trimmer_trim-background-mask_f-u9b {\n    border-top-right-radius: 4px;\n    border-bottom-right-radius: 4px;\n} .audio-trimmer_trim-line_E2lLe {\n    position: absolute;\n    top: 0;\n    width: 0px;\n    height: 100%;\n    border: 1px solid hsla(20, 100%, 45%, 1);\n} .audio-trimmer_selector_4HrcM .audio-trimmer_trim-line_E2lLe {\n    border: 1px solid #003366;\n} .audio-trimmer_playhead-container_aM8ZG {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 100%;\n    width: 100%;\n    overflow: hidden;\n} .audio-trimmer_playhead_r3x6I {\n    /*\n        Even though playhead is just a line, it is 100% width (the width of the waveform)\n        so that we can use transform: translateX() using percentages.\n    */\n    width: 100%;\n    height: 100%;\n    border-left: 1px solid #003366;\n    border-top: none;\n    border-bottom: none;\n    border-right: none;\n} .audio-trimmer_right-handle_QVSAx {\n    transform: scaleX(-1);\n} .audio-trimmer_selector_4HrcM .audio-trimmer_left-handle_GNu2c {\n    left: -1px\n} .audio-trimmer_selector_4HrcM .audio-trimmer_right-handle_QVSAx {\n    right: -1px\n} .audio-trimmer_trimmer_YgasY .audio-trimmer_left-handle_GNu2c {\n    right: -1px\n} .audio-trimmer_trimmer_YgasY .audio-trimmer_right-handle_QVSAx {\n    left: -1px\n} .audio-trimmer_trim-handle_yeL11 {\n    position: absolute;\n    width: 30px;\n    height: 30px;\n    right: 0;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n} .audio-trimmer_trimmer_YgasY .audio-trimmer_trim-handle_yeL11 {\n    filter: hue-rotate(-240deg) brightness(1.35);\n} .audio-trimmer_trim-handle_yeL11 img {\n    position: absolute;\n    width: 30px;\n    height: 30px;\n    left: calc(3px * 1.5);\n\n    /* Make sure image dragging isn't triggered */\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    user-drag: none;\n    -webkit-user-drag: none; /* Autoprefixer doesn't seem to work for this */\n\n    transition: 0.2s;\n} .audio-trimmer_top-trim-handle_4qyOA {\n    top: calc(-30px + 3px);\n} .audio-trimmer_bottom-trim-handle_cT7ES {\n    bottom: calc(-30px + 3px);\n} .audio-trimmer_top-trim-handle_4qyOA img {\n    transform: scaleY(-1);\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/audio-trimmer/audio-trimmer.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECxC1E;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,WAAW;IACX,YAAY;;IAEZ,gFAAgF;IAChF,wBAAwB;AAC5B,EAEA;IACI,eAAe;AACnB,EAEA;IACI,eAAe;IACf,kBAAkB;AACtB,EAEA;IACI,wCAA+B;IAC/B,YAAY;;IAEZ;;;;;;KAMC;AACL,EAEA;IACI,mBAA4B;IAC5B,YAAY;AAChB,EAEA;IACI,2BAAsC;IACtC,8BAAyC;AAC7C,EAEA;IACI,4BAAuC;IACvC,+BAA0C;AAC9C,EAEA;IACI,kBAAkB;IAClB,MAAM;IACN,UAAU;IACV,YAAY;IACZ,wCAA+B;AACnC,EAEA;IACI,yBAAkC;AACtC,EAEA;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,YAAY;IACZ,WAAW;IACX,gBAAgB;AACpB,EAEA;IACI;;;KAGC;IACD,WAAW;IACX,YAAY;IACZ,8BAAuC;IACvC,gBAAgB;IAChB,mBAAmB;IACnB,kBAAkB;AACtB,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI;AACJ,EAEA;IACI;AACJ,EAEA;IACI;AACJ,EAEA;IACI;AACJ,EAEA;IACI,kBAAkB;IAClB,WAAyB;IACzB,YAA2B;IAC3B,QAAQ;IACR,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,4CAA4C;AAChD,EAEA;IACI,kBAAkB;IAClB,WAAyB;IACzB,YAA2B;IAC3B,qBAAqC;;IAErC,6CAA6C;IAC7C,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,eAAe;IACf,uBAAuB,EAAE,+CAA+C;;IAExE,gBAAgB;AACpB,EAEA;IACI,sBAAqD;AACzD,EAEA;IACI,yBAAwD;AAC5D,EAEA;IACI,qBAAqB;AACzB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n$border-radius: 4px;\n$trim-handle-width: 30px;\n$trim-handle-height: 30px;\n$trim-handle-border: 3px;\n$stripe-size: 10px;\n$hover-scale: 1.25;\n\n.absolute {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n\n    /* Force the browser to paint separately to avoid composite cost with waveform */\n    transform: translateZ(0);\n}\n\n.selector {\n    cursor: pointer;\n}\n\n.trim-background {\n    cursor: pointer;\n    touch-action: none;\n}\n\n.trim-background-mask {\n    border: 1px solid $red-tertiary;\n    opacity: 0.5;\n\n    background: repeating-linear-gradient(\n        45deg,\n        $red-primary,\n        $red-primary $stripe-size,\n        $red-tertiary $stripe-size,\n        $red-tertiary calc(2 * $stripe-size)\n    );\n}\n\n.selection-background {\n    background: $looks-secondary;\n    opacity: 0.5;\n}\n\n.start-trim-background .trim-background-mask {\n    border-top-left-radius: $border-radius;\n    border-bottom-left-radius: $border-radius;\n}\n\n.end-trim-background .trim-background-mask {\n    border-top-right-radius: $border-radius;\n    border-bottom-right-radius: $border-radius;\n}\n\n.trim-line {\n    position: absolute;\n    top: 0;\n    width: 0px;\n    height: 100%;\n    border: 1px solid $red-tertiary;\n}\n\n.selector .trim-line {\n    border: 1px solid $looks-secondary;\n}\n\n.playhead-container {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 100%;\n    width: 100%;\n    overflow: hidden;\n}\n\n.playhead {\n    /*\n        Even though playhead is just a line, it is 100% width (the width of the waveform)\n        so that we can use transform: translateX() using percentages.\n    */\n    width: 100%;\n    height: 100%;\n    border-left: 1px solid $looks-secondary;\n    border-top: none;\n    border-bottom: none;\n    border-right: none;\n}\n\n.right-handle {\n    transform: scaleX(-1);\n}\n\n.selector .left-handle {\n    left: -1px\n}\n\n.selector .right-handle {\n    right: -1px\n}\n\n.trimmer .left-handle {\n    right: -1px\n}\n\n.trimmer .right-handle {\n    left: -1px\n}\n\n.trim-handle {\n    position: absolute;\n    width: $trim-handle-width;\n    height: $trim-handle-height;\n    right: 0;\n    user-select: none;\n}\n\n.trimmer .trim-handle {\n    filter: hue-rotate(-240deg) brightness(1.35);\n}\n\n.trim-handle img {\n    position: absolute;\n    width: $trim-handle-width;\n    height: $trim-handle-height;\n    left: calc($trim-handle-border * 1.5);\n\n    /* Make sure image dragging isn't triggered */\n    user-select: none;\n    user-drag: none;\n    -webkit-user-drag: none; /* Autoprefixer doesn't seem to work for this */\n\n    transition: 0.2s;\n}\n\n.top-trim-handle {\n    top: calc(-$trim-handle-height + $trim-handle-border);\n}\n\n.bottom-trim-handle {\n    bottom: calc(-$trim-handle-height + $trim-handle-border);\n}\n\n.top-trim-handle img {\n    transform: scaleY(-1);\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"absolute": "audio-trimmer_absolute_nEfCw",
	"selector": "audio-trimmer_selector_4HrcM",
	"trim-background": "audio-trimmer_trim-background_1ykEx",
	"trimBackground": "audio-trimmer_trim-background_1ykEx",
	"trim-background-mask": "audio-trimmer_trim-background-mask_f-u9b",
	"trimBackgroundMask": "audio-trimmer_trim-background-mask_f-u9b",
	"selection-background": "audio-trimmer_selection-background_BM+My",
	"selectionBackground": "audio-trimmer_selection-background_BM+My",
	"start-trim-background": "audio-trimmer_start-trim-background_oxe7h",
	"startTrimBackground": "audio-trimmer_start-trim-background_oxe7h",
	"end-trim-background": "audio-trimmer_end-trim-background_Khv6Z",
	"endTrimBackground": "audio-trimmer_end-trim-background_Khv6Z",
	"trim-line": "audio-trimmer_trim-line_E2lLe",
	"trimLine": "audio-trimmer_trim-line_E2lLe",
	"playhead-container": "audio-trimmer_playhead-container_aM8ZG",
	"playheadContainer": "audio-trimmer_playhead-container_aM8ZG",
	"playhead": "audio-trimmer_playhead_r3x6I",
	"right-handle": "audio-trimmer_right-handle_QVSAx",
	"rightHandle": "audio-trimmer_right-handle_QVSAx",
	"left-handle": "audio-trimmer_left-handle_GNu2c",
	"leftHandle": "audio-trimmer_left-handle_GNu2c",
	"trimmer": "audio-trimmer_trimmer_YgasY",
	"trim-handle": "audio-trimmer_trim-handle_yeL11",
	"trimHandle": "audio-trimmer_trim-handle_yeL11",
	"top-trim-handle": "audio-trimmer_top-trim-handle_4qyOA",
	"topTrimHandle": "audio-trimmer_top-trim-handle_4qyOA",
	"bottom-trim-handle": "audio-trimmer_bottom-trim-handle_cT7ES",
	"bottomTrimHandle": "audio-trimmer_bottom-trim-handle_cT7ES"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/icon-button/icon-button.css":
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/icon-button/icon-button.css ***!
  \********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .icon-button_container_IaD6\\+ {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    cursor: pointer;\n    font-size: 0.75rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: #003366;\n    border-radius: 0.5rem;\n} .icon-button_container_IaD6\\+ + .icon-button_container_IaD6\\+ {\n    margin-top: 1.25rem;\n} .icon-button_title_0bu3c {\n    margin-top: 0.5rem;\n    text-align: center;\n} .icon-button_disabled_ZVocK {\n    opacity: 0.5;\n    pointer-events: none;\n} .icon-button_container_IaD6\\+:active {\n    background-color: rgba(0, 51, 102, 0.15);\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/icon-button/icon-button.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,eAAe;IACf,kBAAkB;IAClB,uFAAuF;IACvF,cAAuB;IACvB,qBAAqB;AACzB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,kBAAkB;IAClB,kBAAkB;AACtB,EAEA;IACI,YAAY;IACZ,oBAAoB;AACxB,EAEA;IACI,wCAA0C;AAC9C","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.container {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    cursor: pointer;\n    font-size: 0.75rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: $looks-secondary;\n    border-radius: 0.5rem;\n}\n\n.container + .container {\n    margin-top: 1.25rem;\n}\n\n.title {\n    margin-top: 0.5rem;\n    text-align: center;\n}\n\n.disabled {\n    opacity: 0.5;\n    pointer-events: none;\n}\n\n.container:active {\n    background-color: $looks-light-transparent;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"container": "icon-button_container_IaD6+",
	"title": "icon-button_title_0bu3c",
	"disabled": "icon-button_disabled_ZVocK"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/sound-editor/sound-editor.css":
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/sound-editor/sound-editor.css ***!
  \**********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .sound-editor_editor-container_bd-4K {\n    display: flex;\n    flex-direction: column;\n    flex-grow: 1;\n    padding: calc(2 * 0.5rem);\n} .sound-editor_row_MD46J {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n} [dir=\"rtl\"] .sound-editor_row-reverse_D-X\\+L {\n    flex-direction: row-reverse;\n} .sound-editor_row_MD46J + .sound-editor_row_MD46J {\n    margin-top: calc(2 * 0.5rem);\n} .sound-editor_input-group_8Kk\\+l {\n    display: flex;\n    flex-direction: row;\n} [dir=\"ltr\"] .sound-editor_input-group_8Kk\\+l + .sound-editor_input-group_8Kk\\+l {\n    margin-left: calc(2 * 0.5rem);\n} [dir=\"rtl\"] .sound-editor_input-group_8Kk\\+l + .sound-editor_input-group_8Kk\\+l {\n    margin-right: calc(2 * 0.5rem);\n} [dir=\"ltr\"] .sound-editor_input-group_8Kk\\+l {\n    padding-right: calc(2 * 0.5rem);\n    border-right: 1px dashed hsla(0, 0%, 0%, 0.15);\n} [dir=\"rtl\"] .sound-editor_input-group_8Kk\\+l {\n    padding-left: calc(2 * 0.5rem);\n    border-left: 1px dashed hsla(0, 0%, 0%, 0.15);\n} [dir=\"rtl\"] .sound-editor_row-reverse_D-X\\+L > .sound-editor_input-group_8Kk\\+l {\n    padding-left: 0;\n    padding-right: calc(2 * 0.5rem);\n    border-left: none;\n    border-right: 1px dashed hsla(0, 0%, 0%, 0.15);\n} .sound-editor_waveform-container_IpuTy {\n    display: flex;\n    justify-content: space-around;\n    align-items: center;\n    width: 100%;\n\n    position: relative;\n\n    background: hsla(300, 53%, 60%, 0.15);\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 5px;\n\n    margin-top: 20px;\n    margin-bottom: 20px;\n} .sound-editor_button_9prcT {\n    height: 2rem;\n    padding: 0.35rem;\n    outline: none;\n    background: white;\n    border-radius: 0.25rem;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    cursor: pointer;\n    font-size: 0.85rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    margin: 0px;\n    position: relative;\n} .sound-editor_button_9prcT:active {\n    background: rgba(0, 51, 102, 0.35);\n} .sound-editor_button_9prcT:focus::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    right: -1px;\n    bottom: -1px;\n    left: -1px;\n    border: 1px solid #003366;\n    z-index: 1;\n} .sound-editor_button_9prcT > img {\n    flex-grow: 1;\n    max-width: 100%;\n    max-height: 100%;\n    min-width: 1.25rem;\n} .sound-editor_round-button_G5K\\+F {\n    height: 3rem;\n    width: 3rem;\n    outline: none;\n    background: #003366;\n    border-radius: 100%;\n    border: 4px solid hsla(0, 100%, 100%, 0.75);\n    cursor: pointer;\n    padding: 0.75rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n} .sound-editor_round-button_G5K\\+F > img {\n    flex-grow: 1;\n    max-width: 100%;\n    max-height: 100%;\n    /*min-width: 1.5rem;*/\n} [dir=\"rtl\"] .sound-editor_undo-icon_jYWpi, [dir=\"rtl\"] .sound-editor_redo-icon_04vZ1 {\n    transform: scaleX(-1);\n} .sound-editor_trim-button_55lLD {\n    display: flex;\n    align-items: center;\n    color: hsla(225, 15%, 40%, 1);\n    font-size: 0.625rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n\n} [dir=\"ltr\"] .sound-editor_trim-button_55lLD {\n    margin-left: 1rem;\n} [dir=\"rtl\"] .sound-editor_trim-button_55lLD {\n    margin-right: 1rem;\n} .sound-editor_trim-button_55lLD > img {\n    width: 1.25rem;\n} .sound-editor_effect-button_UayWP {\n    flex-basis: 60px;\n    color: hsla(225, 15%, 40%, 1);\n    font-size: 0.625rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    padding: 0.25rem 0;\n} .sound-editor_effect-button_UayWP + .sound-editor_effect-button_UayWP {\n    margin: 0;\n} .sound-editor_effect-button_UayWP img {\n    width: 1.25rem;\n    height: 1.25rem;\n    margin-bottom: -0.375rem;\n} .sound-editor_tool-button_lKRu1 {\n    flex-basis: 60px;\n    color: hsla(225, 15%, 40%, 1);\n    font-size: 0.625rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    padding: 0.25rem 0;\n} .sound-editor_tool-button_lKRu1 + .sound-editor_tool-button_lKRu1 {\n    margin: 0;\n} .sound-editor_tool-button_lKRu1 img {\n    width: 4rem;\n    height: 1.5rem;\n    margin-bottom: -0.375rem;\n} [dir=\"rtl\"] .sound-editor_flip-in-rtl_29GNe img {\n    transform: scaleX(-1);\n} [dir=\"ltr\"] .sound-editor_button-group_yDB\\+e {\n    margin-left: 1rem;\n} [dir=\"rtl\"] .sound-editor_button-group_yDB\\+e {\n    margin-right: 1rem;\n} .sound-editor_button-group_yDB\\+e {\n    display: flex;\n} .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT {\n    border-radius: 0;\n} .sound-editor_button_9prcT:not(:last-child) {\n    border-right: none;\n} [dir=\"rtl\"] .sound-editor_button_9prcT:not(:last-child) {\n    border-left: none;\n    border-right: 1px solid hsla(0, 0%, 0%, 0.15);\n} .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:first-child,\n[dir=\"rtl\"] .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:last-child,\n.sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:first-child:focus::before,\n[dir=\"rtl\"] .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:last-child:focus::before {\n    border-radius: calc(0.5rem / 2) 0 0 calc(0.5rem / 2);\n} .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:last-child,\n[dir=\"rtl\"] .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:first-child,\n.sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:last-child:focus::before,\n[dir=\"rtl\"] .sound-editor_button-group_yDB\\+e .sound-editor_button_9prcT:first-child:focus::before {\n    border-radius: 0 calc(0.5rem / 2) calc(0.5rem / 2) 0;\n} .sound-editor_button_9prcT:disabled > img {\n    opacity: 0.25;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/sound-editor/sound-editor.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,yBAAyB;AAC7B,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,mBAAmB;AACvB,EAEA;IACI,2BAA2B;AAC/B,EAEA;IACI,4BAA4B;AAChC,EAEA;IACI,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,6BAA6B;AACjC,EAEA;IACI,8BAA8B;AAClC,EAEA;IACI,+BAA+B;IAC/B,8CAA8C;AAClD,EAEA;IACI,8BAA8B;IAC9B,6CAA6C;AACjD,EAEA;IACI,eAAe;IACf,+BAA+B;IAC/B,iBAAiB;IACjB,8CAA8C;AAClD,EAEA;IACI,aAAa;IACb,6BAA6B;IAC7B,mBAAmB;IACnB,WAAW;;IAEX,kBAAkB;;IAElB,qCAAqC;IACrC,uCAAuC;IACvC,kBAAkB;;IAElB,gBAAgB;IAChB,mBAAmB;AACvB,EAIA;IACI,YAAY;IACZ,gBAAgB;IAChB,aAAa;IACb,iBAAiB;IACjB,sBAA6B;IAC7B,uCAAuC;IACvC,eAAe;IACf,kBAAkB;IAClB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,WAAW;IACX,kBAAkB;AACtB,EAEA;IACI,kCAA8B;AAClC,EAEA;IACI,WAAW;IACX,kBAAkB;IAClB,SAAS;IACT,WAAW;IACX,YAAY;IACZ,UAAU;IACV,yBAAkC;IAClC,UAAU;AACd,EAEA;IACI,YAAY;IACZ,eAAe;IACf,gBAAgB;IAChB,kBAAkB;AACtB,EAEA;IACI,YAAY;IACZ,WAAW;IACX,aAAa;IACb,mBAA4B;IAC5B,mBAAmB;IACnB,2CAA+B;IAC/B,eAAe;IACf,gBAAgB;IAChB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,YAAY;IACZ,eAAe;IACf,gBAAgB;IAChB,qBAAqB;AACzB,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,6BAAoB;IACpB,mBAAmB;IACnB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;;AAErB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,gBAAgB;IAChB,6BAAoB;IACpB,mBAAmB;IACnB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,SAAS;AACb,EAEA;IACI,cAAc;IACd,eAAe;IACf,wBAAwB;AAC5B,EAEA;IACI,gBAAgB;IAChB,6BAAoB;IACpB,mBAAmB;IACnB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,SAAS;AACb,EAEA;IACI,WAAW;IACX,cAAc;IACd,wBAAwB;AAC5B,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,iBAAiB;IACjB,6CAA6C;AACjD,EAEA;;;;IAII,oDAA4C;AAChD,EAEA;;;;IAII,oDAA4C;AAChD,EAEA;IACI,aAAa;AACjB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.editor-container {\n    display: flex;\n    flex-direction: column;\n    flex-grow: 1;\n    padding: calc(2 * $space);\n}\n\n.row {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n}\n\n[dir=\"rtl\"] .row-reverse {\n    flex-direction: row-reverse;\n}\n\n.row + .row {\n    margin-top: calc(2 * $space);\n}\n\n.input-group {\n    display: flex;\n    flex-direction: row;\n}\n\n[dir=\"ltr\"] .input-group + .input-group {\n    margin-left: calc(2 * $space);\n}\n\n[dir=\"rtl\"] .input-group + .input-group {\n    margin-right: calc(2 * $space);\n}\n\n[dir=\"ltr\"] .input-group {\n    padding-right: calc(2 * $space);\n    border-right: 1px dashed $ui-black-transparent;\n}\n\n[dir=\"rtl\"] .input-group {\n    padding-left: calc(2 * $space);\n    border-left: 1px dashed $ui-black-transparent;\n}\n\n[dir=\"rtl\"] .row-reverse > .input-group {\n    padding-left: 0;\n    padding-right: calc(2 * $space);\n    border-left: none;\n    border-right: 1px dashed $ui-black-transparent;\n}\n\n.waveform-container {\n    display: flex;\n    justify-content: space-around;\n    align-items: center;\n    width: 100%;\n\n    position: relative;\n\n    background: hsla(300, 53%, 60%, 0.15);\n    border: 1px solid $ui-black-transparent;\n    border-radius: 5px;\n\n    margin-top: 20px;\n    margin-bottom: 20px;\n}\n\n$border-radius: 0.25rem;\n\n.button {\n    height: 2rem;\n    padding: 0.35rem;\n    outline: none;\n    background: white;\n    border-radius: $border-radius;\n    border: 1px solid $ui-black-transparent;\n    cursor: pointer;\n    font-size: 0.85rem;\n    user-select: none;\n    margin: 0px;\n    position: relative;\n}\n\n.button:active {\n    background: $looks-transparent;\n}\n\n.button:focus::before {\n    content: \"\";\n    position: absolute;\n    top: -1px;\n    right: -1px;\n    bottom: -1px;\n    left: -1px;\n    border: 1px solid $looks-secondary;\n    z-index: 1;\n}\n\n.button > img {\n    flex-grow: 1;\n    max-width: 100%;\n    max-height: 100%;\n    min-width: 1.25rem;\n}\n\n.round-button {\n    height: 3rem;\n    width: 3rem;\n    outline: none;\n    background: $looks-secondary;\n    border-radius: 100%;\n    border: 4px solid $ui-white-dim;\n    cursor: pointer;\n    padding: 0.75rem;\n    user-select: none;\n}\n\n.round-button > img {\n    flex-grow: 1;\n    max-width: 100%;\n    max-height: 100%;\n    /*min-width: 1.5rem;*/\n}\n\n[dir=\"rtl\"] .undo-icon, [dir=\"rtl\"] .redo-icon {\n    transform: scaleX(-1);\n}\n\n.trim-button {\n    display: flex;\n    align-items: center;\n    color: $text-primary;\n    font-size: 0.625rem;\n    user-select: none;\n\n}\n\n[dir=\"ltr\"] .trim-button {\n    margin-left: 1rem;\n}\n\n[dir=\"rtl\"] .trim-button {\n    margin-right: 1rem;\n}\n\n.trim-button > img {\n    width: 1.25rem;\n}\n\n.effect-button {\n    flex-basis: 60px;\n    color: $text-primary;\n    font-size: 0.625rem;\n    user-select: none;\n    padding: 0.25rem 0;\n}\n\n.effect-button + .effect-button {\n    margin: 0;\n}\n\n.effect-button img {\n    width: 1.25rem;\n    height: 1.25rem;\n    margin-bottom: -0.375rem;\n}\n\n.tool-button {\n    flex-basis: 60px;\n    color: $text-primary;\n    font-size: 0.625rem;\n    user-select: none;\n    padding: 0.25rem 0;\n}\n\n.tool-button + .tool-button {\n    margin: 0;\n}\n\n.tool-button img {\n    width: 4rem;\n    height: 1.5rem;\n    margin-bottom: -0.375rem;\n}\n\n[dir=\"rtl\"] .flip-in-rtl img {\n    transform: scaleX(-1);\n}\n\n[dir=\"ltr\"] .button-group {\n    margin-left: 1rem;\n}\n\n[dir=\"rtl\"] .button-group {\n    margin-right: 1rem;\n}\n\n.button-group {\n    display: flex;\n}\n\n.button-group .button {\n    border-radius: 0;\n}\n\n.button:not(:last-child) {\n    border-right: none;\n}\n\n[dir=\"rtl\"] .button:not(:last-child) {\n    border-left: none;\n    border-right: 1px solid $ui-black-transparent;\n}\n\n.button-group .button:first-child,\n[dir=\"rtl\"] .button-group .button:last-child,\n.button-group .button:first-child:focus::before,\n[dir=\"rtl\"] .button-group .button:last-child:focus::before {\n    border-radius: $form-radius 0 0 $form-radius;\n}\n\n.button-group .button:last-child,\n[dir=\"rtl\"] .button-group .button:first-child,\n.button-group .button:last-child:focus::before,\n[dir=\"rtl\"] .button-group .button:first-child:focus::before {\n    border-radius: 0 $form-radius $form-radius 0;\n}\n\n.button:disabled > img {\n    opacity: 0.25;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"editor-container": "sound-editor_editor-container_bd-4K",
	"editorContainer": "sound-editor_editor-container_bd-4K",
	"row": "sound-editor_row_MD46J",
	"row-reverse": "sound-editor_row-reverse_D-X+L",
	"rowReverse": "sound-editor_row-reverse_D-X+L",
	"input-group": "sound-editor_input-group_8Kk+l",
	"inputGroup": "sound-editor_input-group_8Kk+l",
	"waveform-container": "sound-editor_waveform-container_IpuTy",
	"waveformContainer": "sound-editor_waveform-container_IpuTy",
	"button": "sound-editor_button_9prcT",
	"round-button": "sound-editor_round-button_G5K+F",
	"roundButton": "sound-editor_round-button_G5K+F",
	"undo-icon": "sound-editor_undo-icon_jYWpi",
	"undoIcon": "sound-editor_undo-icon_jYWpi",
	"redo-icon": "sound-editor_redo-icon_04vZ1",
	"redoIcon": "sound-editor_redo-icon_04vZ1",
	"trim-button": "sound-editor_trim-button_55lLD",
	"trimButton": "sound-editor_trim-button_55lLD",
	"effect-button": "sound-editor_effect-button_UayWP",
	"effectButton": "sound-editor_effect-button_UayWP",
	"tool-button": "sound-editor_tool-button_lKRu1",
	"toolButton": "sound-editor_tool-button_lKRu1",
	"flip-in-rtl": "sound-editor_flip-in-rtl_29GNe",
	"flipInRtl": "sound-editor_flip-in-rtl_29GNe",
	"button-group": "sound-editor_button-group_yDB+e",
	"buttonGroup": "sound-editor_button-group_yDB+e"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/waveform/waveform.css":
/*!**************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/waveform/waveform.css ***!
  \**************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .waveform_container_SQhvL {\n    width: 100%;\n} .waveform_waveform-path_1iYNa {\n    /*\n        This color is lighter than sound-primary, but\n        cannot use alpha because of overlapping elements.\n    */\n    fill: hsl(300, 54%, 72%);\n    stroke: hsla(300, 48%, 50%, 1);\n} .waveform_baseline_nxy4G {\n    stroke: hsla(300, 48%, 50%, 1);\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/waveform/waveform.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,WAAW;AACf,EACA;IACI;;;KAGC;IACD,wBAAwB;IACxB,8BAAuB;AAC3B,EACA;IACI,8BAAuB;AAC3B","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.container {\n    width: 100%;\n}\n.waveform-path {\n    /*\n        This color is lighter than sound-primary, but\n        cannot use alpha because of overlapping elements.\n    */\n    fill: hsl(300, 54%, 72%);\n    stroke: $sound-tertiary;\n}\n.baseline {\n    stroke: $sound-tertiary;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"container": "waveform_container_SQhvL",
	"waveform-path": "waveform_waveform-path_1iYNa",
	"waveformPath": "waveform_waveform-path_1iYNa",
	"baseline": "waveform_baseline_nxy4G"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/asset-panel/asset-panel.css":
/*!****************************************************!*\
  !*** ./src/components/asset-panel/asset-panel.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./asset-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/asset-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_asset_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/asset-panel/selector.css":
/*!*************************************************!*\
  !*** ./src/components/asset-panel/selector.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./selector.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/asset-panel/selector.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_selector_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/audio-trimmer/audio-trimmer.css":
/*!********************************************************!*\
  !*** ./src/components/audio-trimmer/audio-trimmer.css ***!
  \********************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./audio-trimmer.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/audio-trimmer/audio-trimmer.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/icon-button/icon-button.css":
/*!****************************************************!*\
  !*** ./src/components/icon-button/icon-button.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./icon-button.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/icon-button/icon-button.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_icon_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/sound-editor/sound-editor.css":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/sound-editor.css ***!
  \******************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./sound-editor.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/sound-editor/sound-editor.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_sound_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/waveform/waveform.css":
/*!**********************************************!*\
  !*** ./src/components/waveform/waveform.css ***!
  \**********************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./waveform.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/waveform/waveform.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_waveform_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./node_modules/wav-encoder/index.js":
/*!*******************************************!*\
  !*** ./node_modules/wav-encoder/index.js ***!
  \*******************************************/
/***/ ((module) => {

"use strict";


function encodeSync(audioData, opts) {
  opts = opts || {};

  audioData = toAudioData(audioData);

  if (audioData === null) {
    throw new TypeError("Invalid AudioData");
  }

  var floatingPoint = !!(opts.floatingPoint || opts.float);
  var bitDepth = floatingPoint ? 32 : ((opts.bitDepth|0) || 16);
  var bytes = bitDepth >> 3;
  var length = audioData.length * audioData.numberOfChannels * bytes;
  var dataView = new DataView(new Uint8Array(44 + length).buffer);
  var writer = createWriter(dataView);

  var format = {
    formatId: floatingPoint ? 0x0003 : 0x0001,
    floatingPoint: floatingPoint,
    numberOfChannels: audioData.numberOfChannels,
    sampleRate: audioData.sampleRate,
    bitDepth: bitDepth
  };

  writeHeader(writer, format, dataView.buffer.byteLength - 8);

  var err = writeData(writer, format, length, audioData, opts);

  if (err instanceof Error) {
    throw err;
  }

  return dataView.buffer;
}

function encode(audioData, opts) {
  return new Promise(function(resolve) {
    resolve(encodeSync(audioData, opts));
  });
}

function toAudioData(data) {
  var audioData = {};

  if (typeof data.sampleRate !== "number") {
    return null;
  }
  if (!Array.isArray(data.channelData)) {
    return null;
  }
  if (!(data.channelData[0] instanceof Float32Array)) {
    return null;
  }

  audioData.numberOfChannels = data.channelData.length;
  audioData.length = data.channelData[0].length|0;
  audioData.sampleRate = data.sampleRate|0;
  audioData.channelData = data.channelData;

  return audioData;
}

function writeHeader(writer, format, length) {
  var bytes = format.bitDepth >> 3;

  writer.string("RIFF");
  writer.uint32(length);
  writer.string("WAVE");

  writer.string("fmt ");
  writer.uint32(16);
  writer.uint16(format.floatingPoint ? 0x0003 : 0x0001);
  writer.uint16(format.numberOfChannels);
  writer.uint32(format.sampleRate);
  writer.uint32(format.sampleRate * format.numberOfChannels * bytes);
  writer.uint16(format.numberOfChannels * bytes);
  writer.uint16(format.bitDepth);
}

function writeData(writer, format, length, audioData, opts) {
  var bitDepth = format.bitDepth;
  var encoderOption = format.floatingPoint ? "f" : opts.symmetric ? "s" : "";
  var methodName = "pcm" + bitDepth + encoderOption;

  if (!writer[methodName]) {
    return new TypeError("Not supported bit depth: " + bitDepth);
  }

  var write = writer[methodName].bind(writer);
  var numberOfChannels = format.numberOfChannels;
  var channelData = audioData.channelData;

  writer.string("data");
  writer.uint32(length);

  for (var i = 0, imax = audioData.length; i < imax; i++) {
    for (var ch = 0; ch < numberOfChannels; ch++) {
      write(channelData[ch][i]);
    }
  }
}

function createWriter(dataView) {
  var pos = 0;

  return {
    int16: function(value) {
      dataView.setInt16(pos, value, true);
      pos += 2;
    },
    uint16: function(value) {
      dataView.setUint16(pos, value, true);
      pos += 2;
    },
    uint32: function(value) {
      dataView.setUint32(pos, value, true);
      pos += 4;
    },
    string: function(value) {
      for (var i = 0, imax = value.length; i < imax; i++) {
        dataView.setUint8(pos++, value.charCodeAt(i));
      }
    },
    pcm8: function(value) {
      value = Math.max(-1, Math.min(value, +1));
      value = (value * 0.5 + 0.5) * 255;
      value = Math.round(value)|0;
      dataView.setUint8(pos, value, true);
      pos += 1;
    },
    pcm8s: function(value) {
      value = Math.round(value * 128) + 128;
      value = Math.max(0, Math.min(value, 255));
      dataView.setUint8(pos, value, true);
      pos += 1;
    },
    pcm16: function(value) {
      value = Math.max(-1, Math.min(value, +1));
      value = value < 0 ? value * 32768 : value * 32767;
      value = Math.round(value)|0;
      dataView.setInt16(pos, value, true);
      pos += 2;
    },
    pcm16s: function(value) {
      value = Math.round(value * 32768);
      value = Math.max(-32768, Math.min(value, 32767));
      dataView.setInt16(pos, value, true);
      pos += 2;
    },
    pcm24: function(value) {
      value = Math.max(-1, Math.min(value, +1));
      value = value < 0 ? 0x1000000 + value * 8388608 : value * 8388607;
      value = Math.round(value)|0;

      var x0 = (value >>  0) & 0xFF;
      var x1 = (value >>  8) & 0xFF;
      var x2 = (value >> 16) & 0xFF;

      dataView.setUint8(pos + 0, x0);
      dataView.setUint8(pos + 1, x1);
      dataView.setUint8(pos + 2, x2);
      pos += 3;
    },
    pcm24s: function(value) {
      value = Math.round(value * 8388608);
      value = Math.max(-8388608, Math.min(value, 8388607));

      var x0 = (value >>  0) & 0xFF;
      var x1 = (value >>  8) & 0xFF;
      var x2 = (value >> 16) & 0xFF;

      dataView.setUint8(pos + 0, x0);
      dataView.setUint8(pos + 1, x1);
      dataView.setUint8(pos + 2, x2);
      pos += 3;
    },
    pcm32: function(value) {
      value = Math.max(-1, Math.min(value, +1));
      value = value < 0 ? value * 2147483648 : value * 2147483647;
      value = Math.round(value)|0;
      dataView.setInt32(pos, value, true);
      pos += 4;
    },
    pcm32s: function(value) {
      value = Math.round(value * 2147483648);
      value = Math.max(-2147483648, Math.min(value, +2147483647));
      dataView.setInt32(pos, value, true);
      pos += 4;
    },
    pcm32f: function(value) {
      dataView.setFloat32(pos, value, true);
      pos += 4;
    }
  };
}

module.exports.encode = encode;
module.exports.encode.sync = encodeSync;


/***/ }),

/***/ "./src/components/asset-panel/icon--add-sound-lib.svg":
/*!************************************************************!*\
  !*** ./src/components/asset-panel/icon--add-sound-lib.svg ***!
  \************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDQ4LjIgKDQ3MzI3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5zb3VuZC1saWJyYXJ5PC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9InNvdW5kLWxpYnJhcnkiIGZpbGw9IiNGRkZGRkYiPgogICAgICAgICAgICA8cGF0aCBkPSJNMTcuNzUsMy4yNSBMMTguNSwzLjI1IEMxOC45MTQyMTM2LDMuMjUgMTkuMjUsMy41ODU3ODY0NCAxOS4yNSw0IEMxOS4yNSw0LjQxNDIxMzU2IDE4LjkxNDIxMzYsNC43NSAxOC41LDQuNzUgTDE3Ljc1LDQuNzUgTDE3Ljc1LDUuNSBDMTcuNzUsNS45MTQyMTM1NiAxNy40MTQyMTM2LDYuMjUgMTcsNi4yNSBDMTYuNTg1Nzg2NCw2LjI1IDE2LjI1LDUuOTE0MjEzNTYgMTYuMjUsNS41IEwxNi4yNSw0Ljc1IEwxNS41LDQuNzUgQzE1LjA4NTc4NjQsNC43NSAxNC43NSw0LjQxNDIxMzU2IDE0Ljc1LDQgQzE0Ljc1LDMuNTg1Nzg2NDQgMTUuMDg1Nzg2NCwzLjI1IDE1LjUsMy4yNSBMMTYuMjUsMy4yNSBMMTYuMjUsMi41IEMxNi4yNSwyLjA4NTc4NjQ0IDE2LjU4NTc4NjQsMS43NSAxNywxLjc1IEMxNy40MTQyMTM2LDEuNzUgMTcuNzUsMi4wODU3ODY0NCAxNy43NSwyLjUgTDE3Ljc1LDMuMjUgWiBNMTIuNjMwNzgwMSwxMy42MzcxNDIgQzEyLjQ4MDI4NCwxMy42MzcxNDIgMTIuMzI1NTY4NCwxMy41OTc1NDc3IDEyLjE4NDkxNzgsMTMuNTE0MTE2OSBDMTEuNzY3MTg1NiwxMy4yNjUyMzg1IDExLjYyNzk0MTYsMTIuNzIzNjQ1MiAxMS44NzU0ODY2LDEyLjMwMzY2MyBDMTIuMzQ2NjY2LDExLjUwMDQ2NDYgMTIuMzQ2NjY2LDEwLjUwNDk1MTIgMTEuODc1NDg2Niw5LjcwMzE2NjkxIEMxMS42Mjc5NDE2LDkuMjgxNzcwNTkgMTEuNzY3MTg1Niw4Ljc0MDE3NzMzIDEyLjE4NDkxNzgsOC40OTEyOTg5NiBDMTIuNjA2ODY5NSw4LjI0NTI0ODc2IDEzLjE0NDE1NDcsOC4zODM4Mjg3NiAxMy4zODg4ODY3LDguODAyMzk2OTIgQzE0LjE4NjM3NTQsMTAuMTU5OTE1MyAxNC4xODYzNzU0LDExLjg0NTUwMDYgMTMuMzg4ODg2NywxMy4yMDMwMTg5IEMxMy4yMjU3MzIsMTMuNDgzMDA3MSAxMi45MzE3NzIzLDEzLjYzNzE0MiAxMi42MzA3ODAxLDEzLjYzNzE0MiBaIE0xNS4yNTY2MzYzLDE1LjA1NTMyNDQgQzE1LjEwNjE0MDIsMTUuMDU1MzI0NCAxNC45NTAwMTgsMTUuMDE1NzMwMSAxNC44MTA3NzQsMTQuOTMyMjk5MyBDMTQuMzkzMDQxOCwxNC42ODM0MjEgMTQuMjUzNzk3NywxNC4xNDE4Mjc3IDE0LjUwMTM0MjcsMTMuNzIxODQ1NSBDMTUuNDg3MzAzMiwxMi4wNDQ3NDQ3IDE1LjQ4NzMwMzIsOS45NjAzODgzNiAxNC41MDEzNDI3LDguMjg0NzAxNjQgQzE0LjI1Mzc5NzcsNy44NjQ3MTk0IDE0LjM5MzA0MTgsNy4zMjE3MTIwNiAxNC44MTA3NzQsNy4wNzI4MzM2OSBDMTUuMjI5OTEyNiw2LjgyODE5NzU3IDE1Ljc2NzE5NzgsNi45NjUzNjM0OSAxNi4wMTQ3NDI4LDcuMzgzOTMxNjUgQzE3LjMyODQxOTEsOS42MTUzNTI0NCAxNy4zMjg0MTkxLDEyLjM4OTc4MDYgMTYuMDE0NzQyOCwxNC42MjEyMDE0IEMxNS44NTAxODE2LDE0LjkwMTE4OTUgMTUuNTU3NjI4NSwxNS4wNTUzMjQ0IDE1LjI1NjYzNjMsMTUuMDU1MzI0NCBaIE0xMC4zNzg1Mjg2LDYuNjc4NTg3NzQgTDEwLjM3ODUyODYsMTUuMzIwMDQwNSBDMTAuMzc4NTI4NiwxNi4zNDM4MzU2IDkuMTcxNzQ2NzYsMTYuODc5NzcyNSA4LjQxOTI2NjI0LDE2LjE4OTcwMDcgTDYuNzk0NzUyMjMsMTQuNjk3ODQ0NiBDNi4yMTk0OTE0MiwxNC4xNzAzOTIxIDUuNDY5ODIzOTEsMTMuODc3Njc3MyA0LjY5MDYxOTc4LDEzLjg3NzY3NzMgTDQuNDA2NTA1NjQsMTMuODc3Njc3MyBDMy42MzAxMTQ1MywxMy44Nzc2NzczIDMsMTMuMjQ1NTgyOCAzLDEyLjQ2MzU5NTYgTDMsOS41NTA1ODc1IEMzLDguNzcwMDE0NDUgMy42MzAxMTQ1Myw4LjEzNjUwNTg5IDQuNDA2NTA1NjQsOC4xMzY1MDU4OSBMNC42NzUxNDgyMiw4LjEzNjUwNTg5IEM1LjQ1NDM1MjM1LDguMTM2NTA1ODkgNi4yMDQwMTk4Niw3Ljg0Mzc5MDk5IDYuNzc5MjgwNjYsNy4zMTYzMzg1NSBMOC40MTkyNjYyNCw1LjgxMDM0MTYzIEM5LjE3MTc0Njc2LDUuMTIwMjY5OCAxMC4zNzg1Mjg2LDUuNjU2MjA2NzMgMTAuMzc4NTI4Niw2LjY3ODU4Nzc0IFoiIGlkPSJDb21iaW5lZC1TaGFwZSI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/asset-panel/icon--sound-rtl.svg":
/*!********************************************************!*\
  !*** ./src/components/asset-panel/icon--sound-rtl.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwcHgiIGhlaWdodD0iMTAwcHgiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA1MS4yICg1NzUxOSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+QXJ0Ym9hcmQ8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNNjMuMTUzOTAwNiw2NS42ODU3MDk4IEM2Mi40MDE0Miw2NS42ODU3MDk4IDYxLjYyNzg0MTksNjUuNDg3NzM4NCA2MC45MjQ1ODkxLDY1LjA3MDU4NDMgQzU4LjgzNTkyODIsNjMuODI2MTkyNSA1OC4xMzk3MDc5LDYxLjExODIyNjIgNTkuMzc3NDMyOSw1OS4wMTgzMTUgQzYxLjczMzMyOTksNTUuMDAyMzIzMiA2MS43MzMzMjk5LDUwLjAyNDc1NTkgNTkuMzc3NDMyOSw0Ni4wMTU4MzQ2IEM1OC4xMzk3MDc5LDQzLjkwODg1MjkgNTguODM1OTI4Miw0MS4yMDA4ODY2IDYwLjkyNDU4OTEsMzkuOTU2NDk0OCBDNjMuMDM0MzQ3NiwzOC43MjYyNDM4IDY1LjcyMDc3MzQsMzkuNDE5MTQzOCA2Ni45NDQ0MzMzLDQxLjUxMTk4NDYgQzcwLjkzMTg3NjgsNDguMjk5NTc2NCA3MC45MzE4NzY4LDU2LjcyNzUwMjggNjYuOTQ0NDMzMyw2My41MTUwOTQ2IEM2Ni4xMjg2Niw2NC45MTUwMzU0IDY0LjY1ODg2MTYsNjUuNjg1NzA5OCA2My4xNTM5MDA2LDY1LjY4NTcwOTggWiBNNzYuMjgzMTgxMyw3Mi43NzY2MjIxIEM3NS41MzA3MDA4LDcyLjc3NjYyMjEgNzQuNzUwMDkwMSw3Mi41Nzg2NTA3IDc0LjA1Mzg2OTgsNzIuMTYxNDk2NiBDNzEuOTY1MjA5LDcwLjkxNzEwNDggNzEuMjY4OTg4Nyw2OC4yMDkxMzg1IDcyLjUwNjcxMzYsNjYuMTA5MjI3MyBDNzcuNDM2NTE1OSw1Ny43MjM3MjMzIDc3LjQzNjUxNTksNDcuMzAxOTQxOCA3Mi41MDY3MTM2LDM4LjkyMzUwODIgQzcxLjI2ODk4ODcsMzYuODIzNTk3IDcxLjk2NTIwOSwzNC4xMDg1NjAzIDc0LjA1Mzg2OTgsMzIuODY0MTY4NSBDNzYuMTQ5NTYzMiwzMS42NDA5ODc5IDc4LjgzNTk4OSwzMi4zMjY4MTc1IDgwLjA3MzcxNCwzNC40MTk2NTgzIEM4Ni42NDIwOTUzLDQ1LjU3Njc2MjIgODYuNjQyMDk1Myw1OS40NDg5MDI5IDgwLjA3MzcxNCw3MC42MDYwMDY4IEM3OS4yNTA5MDgyLDcyLjAwNTk0NzYgNzcuNzg4MTQyMyw3Mi43NzY2MjIxIDc2LjI4MzE4MTMsNzIuNzc2NjIyMSBaIE01MS44OTI2NDMsMzAuODkyOTM4NyBMNTEuODkyNjQzLDc0LjEwMDIwMjUgQzUxLjg5MjY0Myw3OS4yMTkxNzggNDUuODU4NzMzOCw4MS44OTg4NjI2IDQyLjA5NjMzMTIsNzguNDQ4NTAzNSBMMzMuOTczNzYxMSw3MC45ODkyMjI5IEMzMS4wOTc0NTcxLDY4LjM1MTk2MDcgMjcuMzQ5MTE5NSw2Ni44ODgzODYzIDIzLjQ1MzA5ODksNjYuODg4Mzg2MyBMMjIuMDMyNTI4Miw2Ni44ODgzODYzIEMxOC4xNTA1NzI2LDY2Ljg4ODM4NjMgMTUsNjMuNzI3OTEzOCAxNSw1OS44MTc5NzgyIEwxNSw0NS4yNTI5Mzc1IEMxNSw0MS4zNTAwNzIzIDE4LjE1MDU3MjYsMzguMTgyNTI5NCAyMi4wMzI1MjgyLDM4LjE4MjUyOTQgTDIzLjM3NTc0MTEsMzguMTgyNTI5NCBDMjcuMjcxNzYxNywzOC4xODI1Mjk0IDMxLjAyMDA5OTMsMzYuNzE4OTU1IDMzLjg5NjQwMzMsMzQuMDgxNjkyNyBMNDIuMDk2MzMxMiwyNi41NTE3MDgxIEM0NS44NTg3MzM4LDIzLjEwMTM0OSA1MS44OTI2NDMsMjUuNzgxMDMzNyA1MS44OTI2NDMsMzAuODkyOTM4NyBaIiBpZD0icGF0aC0xIj48L3BhdGg+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0iQXJ0Ym9hcmQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJFZGl0b3ItVGFicy9Tb3VuZHMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwLjAwMDAwMCwgNTAuMDAwMDAwKSBzY2FsZSgtMSwgMSkgdHJhbnNsYXRlKC01MC4wMDAwMDAsIC01MC4wMDAwMDApICI+CiAgICAgICAgICAgIDxtYXNrIGlkPSJtYXNrLTIiIGZpbGw9IndoaXRlIj4KICAgICAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgIDwvbWFzaz4KICAgICAgICAgICAgPHVzZSBpZD0ic291bmQiIGZpbGw9IiM0Qzk3RkYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgIDxnIGlkPSJDb2xvci9HcmF5IiBtYXNrPSJ1cmwoI21hc2stMikiIGZpbGw9IiM1NzVFNzUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgICAgICAgICA8cmVjdCBpZD0iQ29sb3IiIHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48L3JlY3Q+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/asset-panel/icon--sound.svg":
/*!****************************************************!*\
  !*** ./src/components/asset-panel/icon--sound.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwcHgiIGhlaWdodD0iMTAwcHgiIHZpZXdCb3g9IjAgMCAyMCAyMCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDkuMyAoNTExNjcpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPlNvdW5kPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlNvdW5kIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8cGF0aCBkPSJNMTIuNDc4NTA1OCwxMi42NjY2NjY3IEMxMi4zMTQ0OTQ3LDEyLjY2NjY2NjcgMTIuMTQ1ODg1MiwxMi42MjcyMDQ0IDExLjk5MjYwMzgsMTIuNTQ0MDUxNyBDMTEuNTM3MzU4LDEyLjI5NjAwMzEgMTEuMzg1NjA5NCwxMS43NTYyMTU2IDExLjY1NTM4NDcsMTEuMzM3NjMzNSBDMTIuMTY4ODc3NCwxMC41MzcxMTMxIDEyLjE2ODg3NzQsOS41NDQ5MTg2NyAxMS42NTUzODQ3LDguNzQ1ODA3NTYgQzExLjM4NTYwOTQsOC4zMjU4MTYxOCAxMS41MzczNTgsNy43ODYwMjg2MSAxMS45OTI2MDM4LDcuNTM3OTgwMDEgQzEyLjQ1MjQ0OCw3LjI5Mjc1MDE0IDEzLjAzNzk4MjksNy40MzA4NjgxMSAxMy4zMDQ2OTI2LDcuODQ4MDQwNzYgQzE0LjE3Mzc5ODEsOS4yMDEwMzMxMSAxNC4xNzM3OTgxLDEwLjg4MDk5ODYgMTMuMzA0NjkyNiwxMi4yMzM5OTEgQzEzLjEyNjg4NjIsMTIuNTEzMDQ1NyAxMi44MDY1MjgsMTIuNjY2NjY2NyAxMi40Nzg1MDU4LDEyLjY2NjY2NjcgWiBNMTUuMzgwNjc4NCwxMy44MzMzMzMzIEMxNS4yNDA4OTAyLDEzLjgzMzMzMzMgMTUuMDk1ODc2MywxMy43OTYyODEgMTQuOTY2NTM5NiwxMy43MTgyMDY0IEMxNC41Nzg1Mjk1LDEzLjQ4NTMwNiAxNC40NDkxOTI4LDEyLjk3ODQ4MjkgMTQuNjc5MTI0NywxMi41ODU0NjM0IEMxNS41OTQ5MzMxLDExLjAxNjAzMjEgMTUuNTk0OTMzMSw5LjA2NTQ5MSAxNC42NzkxMjQ3LDcuNDk3MzgyOTkgQzE0LjQ0OTE5MjgsNy4xMDQzNjM1MiAxNC41Nzg1Mjk1LDYuNTk2MjE3MTIgMTQuOTY2NTM5Niw2LjM2MzMxNjY5IEMxNS4zNTU4NTYyLDYuMTM0Mzg2MTYgMTUuODU0OTEyOSw2LjI2Mjc0NjA1IDE2LjA4NDg0NDgsNi42NTQ0NDIyMyBDMTcuMzA1MDUxNyw4Ljc0MjYwNjMyIDE3LjMwNTA1MTcsMTEuMzM4OTE2OCAxNi4wODQ4NDQ4LDEzLjQyNzA4MDkgQzE1LjkzMTk5MjQsMTMuNjg5MDkzOSAxNS42NjAyNTQ3LDEzLjgzMzMzMzMgMTUuMzgwNjc4NCwxMy44MzMzMzMzIFogTTEwLjMwNDM0NzgsNS42MjUwMTU1NyBMMTAuMzA0MzQ3OCwxMy44NzM2NzUgQzEwLjMwNDM0NzgsMTQuODUwOTM0IDkuMTA5Njk4NDksMTUuMzYyNTEwMSA4LjM2NDc4MzExLDE0LjcwMzgwNTIgTDYuNzU2NjAxMywxMy4yNzk3NjA3IEM2LjE4NzEyMzk0LDEyLjc3NjI4MzQgNS40NDQ5OTMyOSwxMi40OTY4NzM3IDQuNjczNjIyOTcsMTIuNDk2ODczNyBMNC4zOTIzNjUyLDEyLjQ5Njg3MzcgQzMuNjIzNzc5NjEsMTIuNDk2ODczNyAzLDExLjg5MzUxMDggMywxMS4xNDcwNjg2IEwzLDguMzY2NDY5ODkgQzMsNy42MjEzNzc0MyAzLjYyMzc3OTYxLDcuMDE2NjY0NzEgNC4zOTIzNjUyLDcuMDE2NjY0NzEgTDQuNjU4MzA2OTUsNy4wMTY2NjQ3MSBDNS40Mjk2NzcyNyw3LjAxNjY2NDcxIDYuMTcxODA3OTIsNi43MzcyNTUwNCA2Ljc0MTI4NTI5LDYuMjMzNzc3NzEgTDguMzY0NzgzMTEsNC43OTYyMzUxOSBDOS4xMDk2OTg0OSw0LjEzNzUzMDI2IDEwLjMwNDM0NzgsNC42NDkxMDY0MyAxMC4zMDQzNDc4LDUuNjI1MDE1NTcgWiIgaWQ9IkNvbWJpbmVkLVNoYXBlIiBmaWxsPSIjNTc1RTc1Ij48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/audio-trimmer/icon--handle.svg":
/*!*******************************************************!*\
  !*** ./src/components/audio-trimmer/icon--handle.svg ***!
  \*******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMzRweCIgaGVpZ2h0PSIzNHB4IiB2aWV3Qm94PSIxIDEgMzMgMzMiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU1LjIgKDc4MTgxKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5Cb3R0b20gTGVmdCBIYW5kbGU8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTcsNSBDMjMuNjI3NDE3LDUgMjksMTAuMzcyNTgzIDI5LDE3IEwyOSwyOSBMMTcsMjkgQzEwLjM3MjU4MywyOSA1LDIzLjYyNzQxNyA1LDE3IEM1LDEwLjM3MjU4MyAxMC4zNzI1ODMsNSAxNyw1IFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJCb3R0b20tTGVmdC1IYW5kbGUiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJCb3R0b20tTGVmdCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTcuMDAwMDAwLCAxNy4wMDAwMDApIHNjYWxlKDEsIC0xKSB0cmFuc2xhdGUoLTE3LjAwMDAwMCwgLTE3LjAwMDAwMCkgIj4KICAgICAgICAgICAgPHVzZSBzdHJva2U9IiMwMDMzNjYzMyIgc3Ryb2tlLXdpZHRoPSI4IiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgPHVzZSBmaWxsPSJibGFjayIgZmlsbC1vcGFjaXR5PSIxIiBmaWx0ZXI9InVybCgjZmlsdGVyLTIpIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgPHVzZSBzdHJva2U9IiM2MDM1YjQiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0iIzAwMzM2NiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/sound-editor/icon--copy-to-new.svg":
/*!***********************************************************!*\
  !*** ./src/components/sound-editor/icon--copy-to-new.svg ***!
  \***********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU2LjEgKDgxNjY5KSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9HZW5lcmFsL0NvcHkgdG8gTmV3PC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGcgaWQ9IlNvdW5kL0dlbmVyYWwvQ29weS10by1OZXciIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik0xNSwxMS4wOTY3MDI2IEwxNSw0IEMxNSwzLjQ0NzcxNTI1IDE0LjU1MjI4NDcsMyAxNCwzIEw0LDMgQzMuNDQ3NzE1MjUsMyAzLDMuNDQ3NzE1MjUgMyw0IEwzLDEyIEwxMi42NjE2MDM3LDEyIEwxMS41MjM2MzQ3LDEzLjA0MzAzMzEgQzExLjE4ODIwODQsMTMuMzU4MDAxNyAxMSwxMy43ODI3MTMyIDExLDE0LjIzMDIyOTIgQzExLDE0LjY3Njc0NzIgMTEuMTg3ODAxLDE1LjEwMDUzOTQgMTEuNTEyODYwNiwxNS40MDc0MDMyIEwxMi4xNTk1Nzc3LDE2IEw0LDE2IEMyLjg5NTQzMDUsMTYgMiwxNS4xMDQ1Njk1IDIsMTQgTDIsNCBDMiwyLjg5NTQzMDUgMi44OTU0MzA1LDIgNCwyIEwxNCwyIEMxNS4xMDQ1Njk1LDIgMTYsMi44OTU0MzA1IDE2LDQgTDE2LDEyLjAzMzM0OTMgQzE1LjgzMDczNTcsMTEuNjE3ODgyIDE1LjQ4OTUwMzYsMTEuMjgzNTQyIDE1LjA1MDU3MzgsMTEuMTE1MjAzIEMxNS4wMzM3ODA5LDExLjEwODc2MjUgMTUuMDE2OTIwOSwxMS4xMDI1OTYxIDE1LDExLjA5NjcwMjYgWiBNMTAuMzE1MzkwMSw5LjQzODQ0MTA3IEMxMC4yNDAxNDIsOS40Mzg0NDEwNyAxMC4xNjI3ODQyLDkuNDE2ODQ0MTkgMTAuMDkyNDU4OSw5LjM3MTMzNjQ3IEM5Ljg4MzU5MjgyLDkuMjM1NTg0NjQgOS44MTM5NzA3OSw4Ljk0MDE3MDEzIDkuOTM3NzQzMjksOC43MTEwODg5MSBDMTAuMTczMzMzLDguMjcyOTgwNzIgMTAuMTczMzMzLDcuNzI5OTczMzcgOS45Mzc3NDMyOSw3LjI5MjYzNjUgQzkuODEzOTcwNzksNy4wNjI3ODM5NiA5Ljg4MzU5MjgyLDYuNzY3MzY5NDUgMTAuMDkyNDU4OSw2LjYzMTYxNzYyIEMxMC4zMDM0MzQ4LDYuNDk3NDA4NDIgMTAuNTcyMDc3Myw2LjU3Mjk5NzUxIDEwLjY5NDQ0MzMsNi44MDEzMDc0MSBDMTEuMDkzMTg3Nyw3LjU0MTc3MTk3IDExLjA5MzE4NzcsOC40NjExODIxMiAxMC42OTQ0NDMzLDkuMjAxNjQ2NjggQzEwLjYxMjg2Niw5LjM1NDM2NzQ5IDEwLjQ2NTg4NjIsOS40Mzg0NDEwNyAxMC4zMTUzOTAxLDkuNDM4NDQxMDcgWiBNMTEuNjI4MzE4MSwxMC4yMTE5OTUxIEMxMS41NTMwNzAxLDEwLjIxMTk5NTEgMTEuNDc1MDA5LDEwLjE5MDM5ODMgMTEuNDA1Mzg3LDEwLjE0NDg5MDUgQzExLjE5NjUyMDksMTAuMDA5MTM4NyAxMS4xMjY4OTg5LDkuNzEzNzI0MiAxMS4yNTA2NzE0LDkuNDg0NjQyOTggQzExLjc0MzY1MTYsOC41Njk4NjA3MiAxMS43NDM2NTE2LDcuNDMyOTM5MSAxMS4yNTA2NzE0LDYuNTE4OTI4MTcgQzExLjEyNjg5ODksNi4yODk4NDY5NSAxMS4xOTY1MjA5LDUuOTkzNjYxMTIgMTEuNDA1Mzg3LDUuODU3OTA5MjkgQzExLjYxNDk1NjMsNS43MjQ0NzE0IDExLjg4MzU5ODksNS43OTkyODkxOCAxMi4wMDczNzE0LDYuMDI3NTk5MDggQzEyLjY2NDIwOTUsNy4yNDQ3Mzc3IDEyLjY2NDIwOTUsOC43NTgwNjIxMyAxMi4wMDczNzE0LDkuOTc1MjAwNzQgQzExLjkyNTA5MDgsMTAuMTI3OTIxNiAxMS43Nzg4MTQyLDEwLjIxMTk5NTEgMTEuNjI4MzE4MSwxMC4yMTE5OTUxIFogTTkuMTg5MjY0Myw1LjY0Mjg2NjA0IEw5LjE4OTI2NDMsMTAuMzU2Mzg1NyBDOS4xODkyNjQzLDEwLjkxNDgxOTQgOC41ODU4NzMzOCwxMS4yMDcxNDg2IDguMjA5NjMzMTIsMTAuODMwNzQ1OCBMNy4zOTczNzYxMSwxMC4wMTcwMDYxIEM3LjEwOTc0NTcxLDkuNzI5MzA0ODEgNi43MzQ5MTE5NSw5LjU2OTY0MjE0IDYuMzQ1MzA5ODksOS41Njk2NDIxNCBMNi4yMDMyNTI4Miw5LjU2OTY0MjE0IEM1LjgxNTA1NzI2LDkuNTY5NjQyMTQgNS41LDkuMjI0ODYzMzMgNS41LDguNzk4MzI0ODkgTDUuNSw3LjIwOTQxMTM3IEM1LjUsNi43ODM2NDQyNSA1LjgxNTA1NzI2LDYuNDM4MDk0MTIgNi4yMDMyNTI4Miw2LjQzODA5NDEyIEw2LjMzNzU3NDExLDYuNDM4MDk0MTIgQzYuNzI3MTc2MTcsNi40MzgwOTQxMiA3LjEwMjAwOTkzLDYuMjc4NDMxNDUgNy4zODk2NDAzMyw1Ljk5MDczMDEyIEw4LjIwOTYzMzEyLDUuMTY5Mjc3MjUgQzguNTg1ODczMzgsNC43OTI4NzQ0NCA5LjE4OTI2NDMsNS4wODUyMDM2NyA5LjE4OTI2NDMsNS42NDI4NjYwNCBaIE0xMy45Mzc2NzQsMTIuMTg2ODkyOCBDMTQuMTM2OTk2MiwxMi4wMDM4ODk1IDE0LjQzNDM0NTksMTEuOTQ5ODg4NiAxNC42OTI0ODQ2LDEyLjA0ODg5MDMgQzE0Ljk1MDYyMzMsMTIuMTQ3ODkyMSAxNS4xMTcyNjk4LDEyLjM3NTg5NjIgMTUuMTE3MjY5OCwxMi42MzM5MDA4IEwxNS4xMTcyNjk4LDEzLjI3NTkxMjIgQzE1LjI2NzU3ODQsMTMuMzExOTEyOSAxNS40NDA3NiwxMy4zNTk5MTM3IDE1LjYyMzc0NDQsMTMuNDI4OTE1IEMxNS45NDM5NjcxLDEzLjU0NTkxNyAxNi4yOTY4NjU1LDEzLjcyNTkyMDMgMTYuNjIzNjIzNCwxMy45Njg2MjQ2IEMxNi43MDUzMTI4LDE0LjAzMTkyNTcgMTYuNzgzNzM0NywxNC4wOTQ5MjY4IDE2Ljg2MjE1NjYsMTQuMTYzOTI4MSBDMTYuOTMwNzc1NywxNC4yMjM5MjkxIDE3LjA0MTg3MzQsMTQuMzI1OTMxIDE3LjA5MDg4NzEsMTQuMzg1OTMyIEMxNy4yMjE1OTAyLDE0LjUyMDkzNDQgMTcuMzU1NTYwOSwxNC42OTQ5Mzc1IDE3LjQ2OTkyNjIsMTQuODU2OTQwNCBDMTcuNjkyMTIxNSwxNS4xOTg5NDY1IDE3Ljg0NTY5NzcsMTUuNTY3OTUzMSAxNy45MjczODcxLDE1LjkxODY1OTQgQzE4LjAwNTgwOSwxNi4yNjk5NjU2IDE4LjAxMjM0NDIsMTYuNjAyOTcxNiAxNy45ODYyMDM2LDE2Ljg3ODk3NjUgQzE3Ljk1Njc5NTQsMTcuMTU3OTgxNSAxNy44OTc5Nzg5LDE3LjM3MDk4NTMgMTcuODQyNDMwMSwxNy41Mzg5ODgzIEMxNy44MTYyODk1LDE3LjYyMjk4OTggMTcuNzkzNDE2NCwxNy42NTg5OTA0IDE3Ljc4MDM0NjEsMTcuNjk3OTkxMSBMMTcuNzU3NDczMSwxNy43NTE5OTIxIEMxNy42OTIxMjE1LDE3LjkxMDk5NDkgMTcuNTE1NjcyMywxOC4wMTU5OTY4IDE3LjMxOTYxNzYsMTcuOTk3OTk2NSBDMTcuMDg3NjE5NSwxNy45NzY5OTYxIDE2LjkxNzcwNTQsMTcuNzg0OTkyNyAxNi45NDA1Nzg1LDE3LjU3MTk4ODkgTDE2Ljk0NzExMzYsMTcuNTE0OTg3OCBDMTYuOTUwMzgxMiwxNy40ODE5ODczIDE2Ljk2MzQ1MTUsMTcuNDE1OTg2MSAxNi45NjAxODQsMTcuMzY0OTg1MiBDMTYuOTYwMTg0LDE3LjI2Mjk4MzMgMTYuOTU2OTE2NCwxNy4wODg5ODAyIDE2LjkyMDk3MywxNi44OTk5NzY5IEMxNi44ODE3NjIxLDE2LjcwNzk3MzQgMTYuODA5ODc1MywxNi40OTE5Njk2IDE2LjY5MjI0MjUsMTYuMjg0OTY1OSBDMTYuNTc0NjA5NywxNi4wODA5NjIzIDE2LjQxNDQ5ODQsMTUuODg4OTU4OCAxNi4yMjgyNDY0LDE1LjczMDI1NiBDMTYuMTI2OTUxNSwxNS42NTE5NTQ2IDE2LjAzODcyNjksMTUuNTg1OTUzNCAxNS45MjEwOTQsMTUuNTEzOTUyMSBDMTUuODQ5MjA3MywxNS40Njg2NTEzIDE1LjgzMjg2OTQsMTUuNDcxOTUxNCAxNS43NzQwNTMsMTUuNDM4OTUwOCBDMTUuNzIxNzcxOCwxNS40MTQ5NTA0IDE1LjY2OTQ5MDUsMTUuMzkzNjUgMTUuNjE3MjA5MiwxNS4zNzI5NDk2IEMxNS40Mzc0OTI0LDE1LjMwNjk0ODUgMTUuMjY3NTc4NCwxNS4yNjc5NDc4IDE1LjExNzI2OTgsMTUuMjUyOTQ3NSBMMTUuMTE3MjY5OCwxNS44MjU5NTc3IEMxNS4xMTcyNjk4LDE2LjA4Mzk2MjMgMTQuOTUwNjIzMywxNi4zMTE5NjY0IDE0LjY5MjQ4NDYsMTYuNDEwOTY4MSBDMTQuNDM0MzQ1OSwxNi41MDk5Njk5IDE0LjEzNjk5NjIsMTYuNDU1OTY4OSAxMy45Mzc2NzQsMTYuMjcyOTY1NyBMMTIuMTk5MzIyMywxNC42ODAyMzczIEMxMi4wNzE4ODY3LDE0LjU1OTkzNTEgMTIsMTQuMzk3OTMyMiAxMiwxNC4yMzAyMjkyIEMxMiwxNC4wNjE5MjYyIDEyLjA3MTg4NjcsMTMuODk5OTIzNCAxMi4xOTkzMjIzLDEzLjc4MDIyMTIgTDEzLjkzNzY3NCwxMi4xODY4OTI4IFoiIGlkPSJDb3B5LXRvLU5ldyIgZmlsbD0iIzAwMzM2NiIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/sound-editor/icon--copy.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--copy.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU2LjEgKDgxNjY5KSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9HZW5lcmFsL0NvcHk8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iU291bmQvR2VuZXJhbC9Db3B5IiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0iU2Vjb25kYXJ5LUNvbG9yIiBvcGFjaXR5PSIwLjI1IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyLjAwMDAwMCwgNC4wMDAwMDApIiBmaWxsPSIjMDAzMzY2Ij4KICAgICAgICAgICAgPHJlY3QgaWQ9InNlbGVjdGlvbiIgeD0iMCIgeT0iMCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIj48L3JlY3Q+CiAgICAgICAgPC9nPgogICAgICAgIDxnIGlkPSJQcmltYXJ5LUNvbG9yIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgMi4wMDAwMDApIiBmaWxsPSIjMDAzMzY2IiBmaWxsLXJ1bGU9Im5vbnplcm8iPgogICAgICAgICAgICA8cGF0aCBkPSJNMS41LDMuOTM2OTkxMjYgQzAuNjM3Mzg2Mzk0LDMuNzE0OTY5ODYgMCwyLjkzMTkxOTcxIDAsMiBDMCwwLjg5NTQzMDUgMC44OTU0MzA1LDAgMiwwIEMzLjEwNDU2OTUsMCA0LDAuODk1NDMwNSA0LDIgQzQsMi45MzE5MTk3MSAzLjM2MjYxMzYxLDMuNzE0OTY5ODYgMi41LDMuOTM2OTkxMjYgTDIuNSwxMi4wNjMwMDg3IEMzLjM2MjYxMzYxLDEyLjI4NTAzMDEgNCwxMy4wNjgwODAzIDQsMTQgQzQsMTUuMTA0NTY5NSAzLjEwNDU2OTUsMTYgMiwxNiBDMC44OTU0MzA1LDE2IDAsMTUuMTA0NTY5NSAwLDE0IEMwLDEzLjA2ODA4MDMgMC42MzczODYzOTQsMTIuMjg1MDMwMSAxLjUsMTIuMDYzMDA4NyBMMS41LDMuOTM2OTkxMjYgWiBNMTcuNSwxMi4wNjMwMDg3IEwxNy41LDMuOTM2OTkxMjYgQzE2LjYzNzM4NjQsMy43MTQ5Njk4NiAxNiwyLjkzMTkxOTcxIDE2LDIgQzE2LDAuODk1NDMwNSAxNi44OTU0MzA1LDAgMTgsMCBDMTkuMTA0NTY5NSwwIDIwLDAuODk1NDMwNSAyMCwyIEMyMCwyLjkzMTkxOTcxIDE5LjM2MjYxMzYsMy43MTQ5Njk4NiAxOC41LDMuOTM2OTkxMjYgTDE4LjUsMTIuMDYzMDA4NyBDMTkuMzYyNjEzNiwxMi4yODUwMzAxIDIwLDEzLjA2ODA4MDMgMjAsMTQgQzIwLDE1LjEwNDU2OTUgMTkuMTA0NTY5NSwxNiAxOCwxNiBDMTYuODk1NDMwNSwxNiAxNiwxNS4xMDQ1Njk1IDE2LDE0IEMxNiwxMy4wNjgwODAzIDE2LjYzNzM4NjQsMTIuMjg1MDMwMSAxNy41LDEyLjA2MzAwODcgWiBNMTEsNyBMMTIsNyBDMTIuNTUyMjg0Nyw3IDEzLDcuNDQ3NzE1MjUgMTMsOCBDMTMsOC41NTIyODQ3NSAxMi41NTIyODQ3LDkgMTIsOSBMMTEsOSBMMTEsMTAgQzExLDEwLjU1MjI4NDcgMTAuNTUyMjg0NywxMSAxMCwxMSBDOS40NDc3MTUyNSwxMSA5LDEwLjU1MjI4NDcgOSwxMCBMOSw5IEw4LDkgQzcuNDQ3NzE1MjUsOSA3LDguNTUyMjg0NzUgNyw4IEM3LDcuNDQ3NzE1MjUgNy40NDc3MTUyNSw3IDgsNyBMOSw3IEw5LDYgQzksNS40NDc3MTUyNSA5LjQ0NzcxNTI1LDUgMTAsNSBDMTAuNTUyMjg0Nyw1IDExLDUuNDQ3NzE1MjUgMTEsNiBMMTEsNyBaIiBpZD0iaGFuZGxlcy1hbmQtcGx1cyI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/sound-editor/icon--delete.svg":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/icon--delete.svg ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU1LjIgKDc4MTgxKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9HZW5lcmFsL1RyaW08L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNNi41NDIxMDY3MSwxNC44NzczNTkxIEM2LjU0MjEwNjcxLDE1LjY3NTY4MTMgNS44OTY2ODU0OCwxNi4zMjMwODc4IDUuMTExOTQ5MDUsMTYuMzIzMDg3OCBDNC4zMTYzMjg2MiwxNi4zMjMwODc4IDMuNjcwOTA3NCwxNS42NzU2ODEzIDMuNjcwOTA3NCwxNC44NzczNTkxIEMzLjY3MDkwNzQsMTQuMDg2NjkyIDQuMzE2MzI4NjIsMTMuNDQwMzc5IDUuMTExOTQ5MDUsMTMuNDQwMzc5IEM1Ljg5NjY4NTQ4LDEzLjQ0MDM3OSA2LjU0MjEwNjcxLDE0LjA4NjY5MiA2LjU0MjEwNjcxLDE0Ljg3NzM1OTEgTDYuNTQyMTA2NzEsMTQuODc3MzU5MSBaIE04LjYzNDAxMTU5LDEzLjU4MzYzOTYgQzguODI5OTIzNTksMTMuMzg3ODg2NiA4LjgyOTkyMzU5LDEzLjA2ODU1NzcgOC42MzQwMTE1OSwxMi44NzA2MTc1IEw3LjEwOTE2MzEzLDExLjMzODQ5NSBDNi45MTIxNjI3MiwxMS4xNDA1NTQ4IDYuNTk0MzQ5OTEsMTEuMTQwNTU0OCA2LjM5ODQzNzksMTEuMzM4NDk1IEw1Ljg3NzA5NDI4LDExLjg2MTIzMiBDNS42MzU0Njk0NywxMS43OTEyNDIxIDUuMzc0MjUzNDYsMTEuNzU5NTI3OSA1LjExMTk0OTA1LDExLjc1OTUyNzkgQzMuMzkwMTAwMTksMTEuNzU5NTI3OSAyLjAwMDIxMzMzLDEzLjE1NzEzODcgMi4wMDAyMTMzMywxNC44ODcyMDE0IEMyLjAwMDIxMzMzLDE2Ljg0MTQ1MDUgMy43OTQ5ODUsMTguMzc3OTQ3NCA1LjgzMjQ2OTg4LDE3LjkyMzAxMzEgQzcuMzY5MjkwNzQsMTcuNTc5NjI1MiA4LjM0Nzc2MjM4LDE2LjE1Njg2MTggOC4xOTk3Mzk5NywxNC41ODIwODkyIEM4LjE4NDUwMjM3LDE0LjQyMTMzMTEgOC4xNTYyMDM5NywxNC4yNjM4NTM5IDguMTEyNjY3OTcsMTQuMTA3NDcwMiBMOC42MzQwMTE1OSwxMy41ODM2Mzk2IFogTTYuNTQyMTA2NzEsNS4xMTYxNzQ1MyBDNi41NDIxMDY3MSw1LjkxNTU5MDM3IDUuODk2Njg1NDgsNi41NjI5OTY5IDUuMTExOTQ5MDUsNi41NjI5OTY5IEM0LjMxNjMyODYyLDYuNTYyOTk2OSAzLjY3MDkwNzQsNS45MTU1OTAzNyAzLjY3MDkwNzQsNS4xMTYxNzQ1MyBDMy42NzA5MDc0LDQuMzI2NjAxMDIgNC4zMTYzMjg2MiwzLjY4MDI4ODA4IDUuMTExOTQ5MDUsMy42ODAyODgwOCBDNS44OTY2ODU0OCwzLjY4MDI4ODA4IDYuNTQyMTA2NzEsNC4zMjY2MDEwMiA2LjU0MjEwNjcxLDUuMTE2MTc0NTMgTTE4LjAwMjE5NzMsMTYuMTcwNjQxMSBMMTcuOTM2ODkzMywxNi4yMzUxNjMgQzE2LjkyNjg1OCwxNy4yNTAwMTY1IDE1LjI4NzcyNzYsMTcuMjUwMDE2NSAxNC4yNzY2MDM5LDE2LjIzNTE2MyBMNy44Nzg5ODg0OCw5LjgwNzAyODU2IEM3LjcwOTE5ODA3LDkuNjM1MzM0NiA3LjcwOTE5ODA3LDkuMzU4NjU1OCA3Ljg3ODk4ODQ4LDkuMTg4MDU1NDMgTDkuMTU3ODU4NTMsNy45MDE5OTEwOSBDOS4zMjc2NDg5Myw3LjczMTM5MDcyIDkuNjAzMDE0MTQsNy43MzEzOTA3MiA5Ljc3MjgwNDU1LDcuOTAxOTkxMDkgTDE4LjAwMjE5NzMsMTYuMTcwNjQxMSBaIE0xOC4wMDIxOTczLDMuODI5MzQ0NjkgTDEyLjQwNDU1NTksOS40NTM2ODg5NSBMMTAuNTEwNzM5OCw3LjU0ODY1MTQ4IEwxNC4yNzY2MDM5LDMuNzY0ODIyNzUgQzE1LjI4NzcyNzYsMi43NDk5NjkyNyAxNi45MjY4NTgsMi43NDk5NjkyNyAxNy45MzY4OTMzLDMuNzY0ODIyNzUgTDE4LjAwMjE5NzMsMy44MjkzNDQ2OSBaIE04LjYzNDAxMTU5LDYuNDE4NjQyNzQgQzguODI5OTIzNTksNi42MTU0ODkzMyA4LjgyOTkyMzU5LDYuOTM1OTExODIgOC42MzQwMTE1OSw3LjEzMjc1ODQgTDcuMTA5MTYzMTMsOC42NjQ4ODA5NiBDNi45MTIxNjI3Miw4Ljg2MjgyMTEzIDYuNTk0MzQ5OTEsOC44NjI4MjExMyA2LjM5ODQzNzksOC42NjQ4ODA5NiBMNS44NzcwOTQyOCw4LjE0MjE0MzkyIEM1LjYzNTQ2OTQ3LDguMjEyMTMzODIgNS4zNzQyNTM0Niw4LjI0Mjc1NDQgNS4xMTE5NDkwNSw4LjI0Mjc1NDQgQzMuMzkwMTAwMTksOC4yNDI3NTQ0IDIuMDAwMjEzMzMsNi44NDYyMzcyNiAyLjAwMDIxMzMzLDUuMTE2MTc0NTMgQzIuMDAwMjEzMzMsMy4xNjE5MjU0MiAzLjc5NDk4NSwxLjYyNTQyODQ5IDUuODMyNDY5ODgsMi4wODE0NTY0IEM3LjM2OTI5MDc0LDIuNDIzNzUwNzQgOC4zNDc3NjIzOCwzLjg0NjUxNDA4IDguMTk5NzM5OTcsNS40MjEyODY3MyBDOC4xODQ1MDIzNyw1LjU4MzEzODM3IDguMTU2MjAzOTcsNS43Mzg0Mjg0NSA4LjExMjY2Nzk3LDUuODk1OTA1NzEgTDguNjM0MDExNTksNi40MTg2NDI3NCBaIE0xMC4zOTI5NzQ5LDEwLjA0NDc3NTUgQzEwLjM5Mjk3NDksMTAuMjc0NDI5OCAxMC4yMDc5NDY5LDEwLjQ2MTQzNDEgOS45NzgyOTQ0OCwxMC40NjE0MzQxIEM5Ljc0OTczMDQ3LDEwLjQ2MTQzNDEgOS41NjM2MTQwNiwxMC4yNzQ0Mjk4IDkuNTYzNjE0MDYsMTAuMDQ0Nzc1NSBDOS41NjM2MTQwNiw5LjgxNDAyNzU1IDkuNzQ5NzMwNDcsOS42MjgxMTY4OSA5Ljk3ODI5NDQ4LDkuNjI4MTE2ODkgQzEwLjIwNzk0NjksOS42MjgxMTY4OSAxMC4zOTI5NzQ5LDkuODE0MDI3NTUgMTAuMzkyOTc0OSwxMC4wNDQ3NzU1IFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJTb3VuZC9HZW5lcmFsL1RyaW0iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxtYXNrIGlkPSJtYXNrLTIiIGZpbGw9IndoaXRlIj4KICAgICAgICAgICAgPHVzZSB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICA8L21hc2s+CiAgICAgICAgPHVzZSBpZD0iTWFzayIgZmlsbD0iIzU3NUU3NSIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPGcgaWQ9IkJsdWUvMV9CbHVlIiBtYXNrPSJ1cmwoI21hc2stMikiIGZpbGw9IiMwMDMzNjYiPgogICAgICAgICAgICA8cmVjdCBpZD0iUHJpbWFyeS1CbHVlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiPjwvcmVjdD4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/sound-editor/icon--fade-in.svg":
/*!*******************************************************!*\
  !*** ./src/components/sound-editor/icon--fade-in.svg ***!
  \*******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU2LjIgKDgxNjcyKSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9FZmZlY3RzL0ZhZGUtaW48L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iU291bmQvRWZmZWN0cy9GYWRlLWluIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8cGF0aCBkPSJNMiwxMC4yNSBDMS44NjE5Mjg4MSwxMC4yNSAxLjc1LDEwLjEzODA3MTIgMS43NSwxMCBDMS43NSw5Ljg2MTkyODgxIDEuODYxOTI4ODEsOS43NSAyLDkuNzUgTDcsOS43NSBDNy4zNTMyNDg1MSw5Ljc1IDcuNTgyNzAwNzcsOS41MDg3NjQyOCA3LjkwNDM3OTgxLDguODg1MzYxMDcgTDguMDQ2MTIwMjEsOC42MDgyMjkyIEM4LjM1NTgyMjM1LDguMDEwNzEyNzMgOC41ODcxODExMiw3Ljc1IDksNy43NSBDOS4zODc5NDI3LDcuNzUgOS42NDc4MzYxOCw3Ljg5NTIxNzY0IDEwLjA1Njc1NjgsOC4yNDc2MjA2MSBMMTAuMTI5OTU0Myw4LjMxMDkzMTk5IEMxMC41MTA1MjI4LDguNjQwMTY0OTcgMTAuNzA1ODUyNiw4Ljc1IDExLDguNzUgQzExLjE5OTk2NDQsOC43NSAxMS40MDI1ODUsOC4zOTMyMTE2MiAxMS43NjU1NjI4LDcuNDEzMTcxNDEgQzEyLjIzNTkxODMsNi4xNDMyMTE2MiAxMi40NTkyMjM3LDUuNzUgMTMsNS43NSBDMTMuNDAyMDYxNiw1Ljc1IDEzLjYzMTQ3MTcsNS44ODk3MDQ5IDEzLjkxMzM0MTgsNi4yMTE0MDQ1MSBDMTMuOTY3OTA2Nyw2LjI3NDI2MzQyIDEzLjk5NzM3NTgsNi4zMDgyNDc5OSAxNC4wMjAxODU3LDYuMzMzOTA5MDQgQzE0LjI4NTIwNDYsNi42MzIwNTUzNyAxNC41MTIzNTcyLDYuNzUgMTUsNi43NSBDMTUuMzc2NTQzNiw2Ljc1IDE1LjY5MjYwMTgsNi4xMzE2MjUyOSAxNi4yNjI4MjkyLDQuNDIwOTQzMDYgQzE2Ljk0MjYwMTgsMi4zODE2MjUyOSAxNy4yNjU0MzI1LDEuNzUgMTgsMS43NSBDMTguMTM4MDcxMiwxLjc1IDE4LjI1LDEuODYxOTI4ODEgMTguMjUsMiBMMTguMjUsMTggQzE4LjI1LDE4LjEzODA3MTIgMTguMTM4MDcxMiwxOC4yNSAxOCwxOC4yNSBDMTcuMjY1NDMyNSwxOC4yNSAxNi45NDI2MDE4LDE3LjYxODM3NDcgMTYuMjYyODI5MiwxNS41NzkwNTY5IEMxNS42OTI2MDE4LDEzLjg2ODM3NDcgMTUuMzc2NTQzNiwxMy4yNSAxNSwxMy4yNSBDMTQuNTEyMzU3MiwxMy4yNSAxNC4yODUyMDQ2LDEzLjM2Nzk0NDYgMTQuMDIwMTg1NywxMy42NjYwOTEgQzEzLjk5NzM3NTgsMTMuNjkxNzUyIDEzLjk2NzkwNjcsMTMuNzI1NzM2NiAxMy45MTMzNDE4LDEzLjc4ODU5NTUgQzEzLjYzMTQ3MTcsMTQuMTEwMjk1MSAxMy40MDIwNjE2LDE0LjI1IDEzLDE0LjI1IEMxMi40NTkyMjM3LDE0LjI1IDEyLjIzNTkxODMsMTMuODU2Nzg4NCAxMS43NjU1NjI4LDEyLjU4NjgyODYgQzExLjQwMjU4NSwxMS42MDY3ODg0IDExLjE5OTk2NDQsMTEuMjUgMTEsMTEuMjUgQzEwLjcwNTg1MjYsMTEuMjUgMTAuNTEwNTIyOCwxMS4zNTk4MzUgMTAuMTI5OTU0MywxMS42ODkwNjggTDEwLjA1Njc1NjgsMTEuNzUyMzc5NCBDOS42NDc4MzYxOCwxMi4xMDQ3ODI0IDkuMzg3OTQyNywxMi4yNSA5LDEyLjI1IEM4LjU4NzE4MTEyLDEyLjI1IDguMzU1ODIyMzUsMTEuOTg5Mjg3MyA4LjA0NjEyMDIxLDExLjM5MTc3MDggTDcuOTA0Mzc5ODEsMTEuMTE0NjM4OSBDNy41ODI3MDA3OCwxMC40OTEyMzU3IDcuMzUzMjQ4NTEsMTAuMjUgNy4wMDAwMDAwMSwxMC4yNSBMMiwxMC4yNSBaIiBpZD0iUGF0aCIgZmlsbD0iI0NGNjNDRiIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/sound-editor/icon--fade-out.svg":
/*!********************************************************!*\
  !*** ./src/components/sound-editor/icon--fade-out.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU2LjIgKDgxNjcyKSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9FZmZlY3RzL0ZhZGUtb3V0PC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGcgaWQ9IlNvdW5kL0VmZmVjdHMvRmFkZS1vdXQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik0xMywxMC4yNSBDMTIuNjQ2NzUxNSwxMC4yNSAxMi40MTcyOTkyLDEwLjQ5MTIzNTcgMTIuMDk1NjIwMiwxMS4xMTQ2Mzg5IEwxMS45NTM4Nzk4LDExLjM5MTc3MDggQzExLjY0NDE3NzYsMTEuOTg5Mjg3MyAxMS40MTI4MTg5LDEyLjI1IDExLDEyLjI1IEMxMC42MTIwNTczLDEyLjI1IDEwLjM1MjE2MzgsMTIuMTA0NzgyNCA5Ljk0MzI0MzIyLDExLjc1MjM3OTQgTDkuODcwMDQ1NywxMS42ODkwNjggQzkuNDg5NDc3MjQsMTEuMzU5ODM1IDkuMjk0MTQ3NDMsMTEuMjUgOSwxMS4yNSBDOC44MDAwMzU2MSwxMS4yNSA4LjU5NzQxNTA1LDExLjYwNjc4ODQgOC4yMzQ0MzcxOSwxMi41ODY4Mjg2IEM3Ljc2NDA4MTcxLDEzLjg1Njc4ODQgNy41NDA3NzYzNSwxNC4yNSA3LDE0LjI1IEM2LjU5NzkzODQ1LDE0LjI1IDYuMzY4NTI4MywxNC4xMTAyOTUxIDYuMDg2NjU4MTYsMTMuNzg4NTk1NSBDNi4wMzIwOTMyOSwxMy43MjU3MzY2IDYuMDAyNjI0MTYsMTMuNjkxNzUyIDUuOTc5ODE0MzQsMTMuNjY2MDkxIEM1LjcxNDc5NTM4LDEzLjM2Nzk0NDYgNS40ODc2NDI3NSwxMy4yNSA1LDEzLjI1IEM0LjYyMzQ1NjQyLDEzLjI1IDQuMzA3Mzk4MjQsMTMuODY4Mzc0NyAzLjczNzE3MDgyLDE1LjU3OTA1NjkgQzMuMDU3Mzk4MjQsMTcuNjE4Mzc0NyAyLjczNDU2NzUzLDE4LjI1IDIsMTguMjUgQzEuODYxOTI4ODEsMTguMjUgMS43NSwxOC4xMzgwNzEyIDEuNzUsMTggTDEuNzUsMiBDMS43NSwxLjg2MTkyODgxIDEuODYxOTI4ODEsMS43NSAyLDEuNzUgQzIuNzM0NTY3NTMsMS43NSAzLjA1NzM5ODI0LDIuMzgxNjI1MjkgMy43MzcxNzA4Miw0LjQyMDk0MzA2IEM0LjMwNzM5ODI0LDYuMTMxNjI1MjkgNC42MjM0NTY0Miw2Ljc1IDUsNi43NSBDNS40ODc2NDI3NSw2Ljc1IDUuNzE0Nzk1MzgsNi42MzIwNTUzNyA1Ljk3OTgxNDM0LDYuMzMzOTA5MDQgQzYuMDAyNjI0MTYsNi4zMDgyNDc5OSA2LjAzMjA5MzI5LDYuMjc0MjYzNDIgNi4wODY2NTgxNiw2LjIxMTQwNDUxIEM2LjM2ODUyODMsNS44ODk3MDQ5IDYuNTk3OTM4NDUsNS43NSA3LDUuNzUgQzcuNTQwNzc2MzUsNS43NSA3Ljc2NDA4MTcxLDYuMTQzMjExNjIgOC4yMzQ0MzcxOSw3LjQxMzE3MTQxIEM4LjU5NzQxNTA1LDguMzkzMjExNjIgOC44MDAwMzU2MSw4Ljc1IDksOC43NSBDOS4yOTQxNDc0Myw4Ljc1IDkuNDg5NDc3MjQsOC42NDAxNjQ5NyA5Ljg3MDA0NTcsOC4zMTA5MzE5OSBMOS45NDMyNDMyMiw4LjI0NzYyMDYxIEMxMC4zNTIxNjM4LDcuODk1MjE3NjQgMTAuNjEyMDU3Myw3Ljc1IDExLDcuNzUgQzExLjQxMjgxODksNy43NSAxMS42NDQxNzc2LDguMDEwNzEyNzMgMTEuOTUzODc5OCw4LjYwODIyOTIgTDEyLjA5NTYyMDIsOC44ODUzNjEwNyBDMTIuNDE3Mjk5Miw5LjUwODc2NDI4IDEyLjY0Njc1MTUsOS43NSAxMyw5Ljc1IEwxOCw5Ljc1IEMxOC4xMzgwNzEyLDkuNzUgMTguMjUsOS44NjE5Mjg4MSAxOC4yNSwxMCBDMTguMjUsMTAuMTM4MDcxMiAxOC4xMzgwNzEyLDEwLjI1IDE4LDEwLjI1IEwxMi45OTk5OTk4LDEwLjI1IEwxMywxMC4yNSBaIiBpZD0iUGF0aCIgZmlsbD0iI0NGNjNDRiIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/sound-editor/icon--faster.svg":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/icon--faster.svg ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+aWNvbi0tZmFzdGVyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9ImZhc3RlciIgZmlsbD0iI0NGNjNDRiI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMC40MDMwMTY4LDE1LjMzMDUyMDUgQzkuNjM2MzE4MTgsMTUuODA5MDQzIDguNjc4OTQ0OTYsMTUuMjE1MDE1IDguNjc4OTQ0OTYsMTQuMjg5NTk2NSBMOC42Nzg5NDQ5NiwxMi4zMDUzNzggTDMuNzI0MDcxODQsMTUuMzMwNTIwNSBDMi45NTczNzMyMiwxNS44MDkwNDMgMiwxNS4yMTUwMTUgMiwxNC4yODk1OTY1IEwyLDUuNzE4ODE3OTcgQzIsNC43Nzk2NDg3NSAyLjk1NzM3MzIyLDQuMTk5MzcxNDQgMy43MjQwNzE4NCw0LjY2Mjc2ODI1IEw4LjY3ODk0NDk2LDcuNjg3OTEwNjcgTDguNjc4OTQ0OTYsNS43MTg4MTc5NyBDOC42Nzg5NDQ5Niw0Ljc3OTY0ODc1IDkuNjM2MzE4MTgsNC4xOTkzNzE0NCAxMC40MDMwMTY4LDQuNjYyNzY4MjUgTDE3LjQyNTk3NjEsOC45NDc0Njk5NiBDMTguMTkxMzQxMyw5LjQxMDg2Njc4IDE4LjE5MTM0MTMsMTAuNTgyNDIxOSAxNy40MjU5NzYxLDExLjA2MDk0NDUgTDEwLjQwMzAxNjgsMTUuMzMwNTIwNSBaIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/sound-editor/icon--louder.svg":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/icon--louder.svg ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+bG91bmRlcjwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJsb3VuZGVyIj4KICAgICAgICAgICAgPGcgaWQ9ImxvdWRlciIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMi4wMDAwMDAsIDQuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNi43MDQxLDIuMTIyMSBMNi43MDQxLDEwLjUzNjEgQzYuNzA0MSwxMC44ODUxIDYuNDIyMSwxMS4xNjcxIDYuMDc0MSwxMS4xNjcxIEw0Ljg5NzEsMTEuMTY3MSBDNC42MjUxLDExLjE2NzEgNC4zODMxLDEwLjk5MjEgNC4yOTgxLDEwLjczMjEgQzMuODE4MSw5LjI2ODEgMi40NTIxLDguMjc4MSAwLjkxMTEsOC4yNzgxIEwwLjYzMTEsOC4yNzgxIEMwLjI4NDEsOC4yNzgxIDAuMDAwMSw3Ljk5NDEgMC4wMDAxLDcuNjQ3MSBMMC4wMDAxLDUuMDExMSBDMC4wMDAxLDQuNjY0MSAwLjI4NDEsNC4zODAxIDAuNjMxMSw0LjM4MDEgTDAuOTExMSw0LjM4MDEgQzIuNDUyMSw0LjM4MDEgMy44MTgxLDMuMzkwMSA0LjI5ODEsMS45MjYxIEM0LjM4MzEsMS42NjYxIDQuNjI1MSwxLjQ5MTEgNC44OTcxLDEuNDkxMSBMNi4wNzQxLDEuNDkxMSBDNi40MjIxLDEuNDkxMSA2LjcwNDEsMS43NzMxIDYuNzA0MSwyLjEyMjEiIGlkPSJGaWxsLTEiIGZpbGw9IiNDRjYzQ0YiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik05LjExNzIsNS4yMTI5IEM5LjcyOTIsNS44MjU5IDkuNzI5Miw2LjgzMTkgOS4xMTcyLDcuNDQ0OSIgaWQ9IlN0cm9rZS0zIiBzdHJva2U9IiNDRjYzQ0YiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMS4zNDg2LDIuOTgxNSBDMTMuMTk2Niw0LjgyOTUgMTMuMTk2Niw3LjgyOTUgMTEuMzQ4Niw5LjY3NjUiIGlkPSJTdHJva2UtNSIgc3Ryb2tlPSIjQ0Y2M0NGIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTMuNTgsMC43NTAxIEMxNi42NjMsMy44MzIxIDE2LjY2Myw4LjgyNjEgMTMuNTgsMTEuOTA4MSIgaWQ9IlN0cm9rZS03IiBzdHJva2U9IiNDRjYzQ0YiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjwvcGF0aD4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/sound-editor/icon--mute.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--mute.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU1LjIgKDc4MTgxKSAtIGh0dHBzOi8vc2tldGNoYXBwLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9FZmZlY3RzL011dGU8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iU291bmQvRWZmZWN0cy9NdXRlIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8cGF0aCBmaWxsPSIjQ0Y2M0NGIiBkPSJNMTMuNDU0MTc0OSw1LjA0ODE1MjQzIEwxNS42MjgxMTY4LDIuODc0MjEwNTQgQzE1LjkyMTAxLDIuNTgxMzE3MzIgMTYuMzk1ODgzNywyLjU4MTMxNzMyIDE2LjY4ODc3NywyLjg3NDIxMDU0IEMxNi45ODE2NzAyLDMuMTY3MTAzNzYgMTYuOTgxNjcwMiwzLjY0MTk3NzQ5IDE2LjY4ODc3NywzLjkzNDg3MDcxIEw0LjUzMDMzMDA5LDE2LjA5MzMxNzYgQzQuMjM3NDM2ODcsMTYuMzg2MjEwOCAzLjc2MjU2MzEzLDE2LjM4NjIxMDggMy40Njk2Njk5MSwxNi4wOTMzMTc2IEMzLjE3Njc3NjcsMTUuODAwNDI0NCAzLjE3Njc3NjcsMTUuMzI1NTUwNiAzLjQ2OTY2OTkxLDE1LjAzMjY1NzQgTDYuMzEyMTQ5MzIsMTIuMTkwMTc4IEM2LjEyNDExOTEsMTIuMDYyMTM3OSA2LDExLjg0NjMzMzEgNiwxMS42MDI5ODc1IEw2LDguNjM3NDg3NSBDNiw4LjI0NzExMjUgNi4zMTk0MTUyNyw3LjkyNzYxMjUgNi43MDk2ODY3NSw3LjkyNzYxMjUgTDcuMDI0NjAzMjIsNy45Mjc2MTI1IEM4Ljc1Nzc2ODQ4LDcuOTI3NjEyNSAxMC4yOTQxMTEsNi44MTM4NjI1IDEwLjgzMzk2NzgsNS4xNjY4NjI1IEMxMC45Mjk1Njc0LDQuODc0MzYyNSAxMS4yMDE3NDUyLDQuNjc3NDg3NSAxMS41MDc2NjQxLDQuNjc3NDg3NSBMMTIuODMxNDM3OSw0LjY3NzQ4NzUgQzEzLjEwMDI4NDQsNC42Nzc0ODc1IDEzLjMzNDEwNzUsNC44MjcxNzIwOCAxMy40NTQxNzQ5LDUuMDQ4MTUyNDMgWiBNMTMuNTQsOS4wODM2NDc3MSBMMTMuNTQsMTQuODUzMTEyNSBDMTMuNTQsMTUuMjQ1NzM3NSAxMy4yMjI4MzQxLDE1LjU2Mjk4NzUgMTIuODMxNDM3OSwxNS41NjI5ODc1IEwxMS41MDc2NjQxLDE1LjU2Mjk4NzUgQzExLjIwMTc0NTIsMTUuNTYyOTg3NSAxMC45Mjk1Njc0LDE1LjM2NjExMjUgMTAuODMzOTY3OCwxNS4wNzM2MTI1IEMxMC41NzczNzg1LDE0LjI5MDgwNzcgMTAuMDk1NjgxMywxMy42Mjg0NjUgOS40NzQ3MzUzMSwxMy4xNDg5MTI0IEwxMy41NCw5LjA4MzY0NzcxIFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/sound-editor/icon--paste.svg":
/*!*****************************************************!*\
  !*** ./src/components/sound-editor/icon--paste.svg ***!
  \*****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDU2LjEgKDgxNjY5KSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5Tb3VuZC9HZW5lcmFsL1Bhc3RlPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGcgaWQ9IlNvdW5kL0dlbmVyYWwvUGFzdGUiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik0yLjM5Nzc2MTg0LDguNjk2OTk1MDggQzIuODIwMzcyNzIsOC41NzM0ODkwNyAzLjEyNjk3MDQ3LDguMjMwNjgwMzYgMy40NDYwNzg0Myw3LjYzMjM1Mjk0IEMzLjUwMjgzNTg4LDcuNTI1OTMyNzMgMy43MDY1Mzk1OCw3LjEyMDg0MDE0IDMuNzU0NzIwNDEsNy4wMzA1MDEwOSBDNC4wMzY2NTQ4Nyw2LjUwMTg3Mzk3IDQuMjc4NDUzODgsNi4yNSA0LjY2NjY2NjY3LDYuMjUgQzUuMDg3MTk3NzYsNi4yNSA1LjMxMDcwMDU2LDYuMzI1NDMyMiA1LjY3ODEyMDg3LDYuNTMyMTA2MTIgQzUuOTc3MzY3MjMsNi43MDA0MzIyIDYuMTI0MjM0OCw2Ljc1IDYuNDQ0NDQ0NDQsNi43NSBDNi42MTE4OTgsNi43NSA2LjcwNDU1MzE3LDYuNjE0NDQwNDcgNi44NTk2ODI1MSw2LjEzNTc1NTY3IEM2Ljg5MzQ5NDc2LDYuMDMwNjg3NTcgNi45MTE3NzgwMiw1Ljk3NDA5NjUzIDYuOTI5NDk1ODQsNS45MjA5NDMwNiBDNy4xOTE5Mjg5Myw1LjEzMzY0MzggNy41MTg3MzY2MSw0Ljc1IDguMjIyMjIyMjIsNC43NSBDOC44OTE2MzY3NSw0Ljc1IDkuMjE5MjU2OTUsNS4wNDQ4NTgxOCA5Ljc2MzU2ODEzLDUuODYxMzI0OTUgQzEwLjIxOTI1NjksNi41NDQ4NTgxOCAxMC40NDcxOTIzLDYuNzUgMTAuODg4ODg4OSw2Ljc1IEMxMS4zNjYxNjI0LDYuNzUgMTEuNTQ4NzcwNSw2LjY0MjgxNjk3IDExLjczNjQzMTksNi4zNjEzMjQ5NSBDMTEuNzY5MjUzMSw2LjMxMTI5ODI2IDExLjc2OTI1MzEsNi4zMTEyOTgyNiAxMS44MDM4MTcyLDYuMjU3NjEyMTQgQzEyLjAzMzIwOTksNS45MDM2OTE4OSAxMi4yNDMzMDczLDUuNzUgMTIuNjY2NjY2Nyw1Ljc1IEMxMy4xODUxOTkyLDUuNzUgMTMuNDA2MTQ5Nyw2LjA0ODI4MzEyIDEzLjc4NDAwODQsNi44OTg0NjUzOCBDMTQuMDcyODE2Myw3LjU0ODI4MzEyIDE0LjIyMjIzNjIsNy43NSAxNC40NDQ0NDQ0LDcuNzUgQzE0Ljc2ODc1NjksNy43NSAxNC45NDAyODQ4LDcuNjk0ODg3ODMgMTUuMjQ4OTI0Myw3LjUyOTYxMDU5IEwxNS4yOTA1MDMxLDcuNTA3MzI4ODcgQzE1LjYzNjEwNTcsNy4zMjIzODM0OCAxNS44NTcwMzYsNy4yNSAxNi4yMjIyMjIyLDcuMjUgQzE2LjYzNjU5MTIsNy4yNSAxNi44NDg5Nzc3LDcuNDY1ODY5NzQgMTcuMTE1ODk5OSw3Ljk2NDc3NjE0IEMxNy4xNjA2Mzg2LDguMDQ5MDMyNTcgMTcuMTYwNjM4Niw4LjA0OTAzMjU3IDE3LjIwNDU1NDMsOC4xMzEyMzY5MiBDMTcuMzUxMTYyMSw4LjQwMjgwNDE5IDE3LjQ3NjIxMzksOC41NzA5Mzg4OCAxNy42MzEzODEsOC42NjIxNzkxIEMxNy43MjI3ODQ5LDguNTYyNDk1OSAxNy44NTQwOTQxLDguNSAxOCw4LjUgQzE4LjI3NjE0MjQsOC41IDE4LjUsOC43MjM4NTc2MyAxOC41LDkgQzE4LjUsOS4yNzYxNDIzNyAxOC4yNzYxNDI0LDkuNSAxOCw5LjUgQzE3Ljg1NDA5NDEsOS41IDE3LjcyMjc4NDksOS40Mzc1MDQxIDE3LjYzMTM4MSw5LjMzNzgyMDkgQzE3LjQ3NjIxMzksOS40MjkwNjExMiAxNy4zNTExNjIxLDkuNTk3MTk1ODEgMTcuMjA0NTU0Myw5Ljg2ODc2MzA4IEMxNy4xNjA2Mzg2LDkuOTUwOTY3NDMgMTcuMTYwNjM4Niw5Ljk1MDk2NzQzIDE3LjExNTg5OTksMTAuMDM1MjIzOSBDMTYuODQ4OTc3NywxMC41MzQxMzAzIDE2LjYzNjU5MTIsMTAuNzUgMTYuMjIyMjIyMiwxMC43NSBDMTUuODU3MDM2LDEwLjc1IDE1LjYzNjEwNTcsMTAuNjc3NjE2NSAxNS4yOTA1MDMxLDEwLjQ5MjY3MTEgTDE1LjI0ODkyNDMsMTAuNDcwMzg5NCBDMTQuOTQwMjg0OCwxMC4zMDUxMTIyIDE0Ljc2ODc1NjksMTAuMjUgMTQuNDQ0NDQ0NCwxMC4yNSBDMTQuMjIyMjM2MiwxMC4yNSAxNC4wNzI4MTYzLDEwLjQ1MTcxNjkgMTMuNzg0MDA4NCwxMS4xMDE1MzQ2IEMxMy40MDYxNDk3LDExLjk1MTcxNjkgMTMuMTg1MTk5MiwxMi4yNSAxMi42NjY2NjY3LDEyLjI1IEMxMi4yNDMzMDczLDEyLjI1IDEyLjAzMzIwOTksMTIuMDk2MzA4MSAxMS44MDM4MTcyLDExLjc0MjM4NzkgQzExLjc2OTI1MzEsMTEuNjg4NzAxNyAxMS43NjkyNTMxLDExLjY4ODcwMTcgMTEuNzM2NDMxOSwxMS42Mzg2NzUgQzExLjU0ODc3MDUsMTEuMzU3MTgzIDExLjM2NjE2MjQsMTEuMjUgMTAuODg4ODg4OSwxMS4yNSBDMTAuNDQ3MTkyMywxMS4yNSAxMC4yMTkyNTY5LDExLjQ1NTE0MTggOS43NjM1NjgxMywxMi4xMzg2NzUgQzkuMjE5MjU2OTUsMTIuOTU1MTQxOCA4Ljg5MTYzNjc1LDEzLjI1IDguMjIyMjIyMjIsMTMuMjUgQzcuNTE4NzM2NjEsMTMuMjUgNy4xOTE5Mjg5MywxMi44NjYzNTYyIDYuOTI5NDk1ODQsMTIuMDc5MDU2OSBDNi45MTE3NzgwMiwxMi4wMjU5MDM1IDYuODkzNDk0NzYsMTEuOTY5MzEyNCA2Ljg1OTY4MjUxLDExLjg2NDI0NDMgQzYuNzA0NTUzMTcsMTEuMzg1NTU5NSA2LjYxMTg5OCwxMS4yNSA2LjQ0NDQ0NDQ0LDExLjI1IEM2LjEyNDIzNDgsMTEuMjUgNS45NzczNjcyMywxMS4yOTk1Njc4IDUuNjc4MTIwODcsMTEuNDY3ODkzOSBDNS4zMTA3MDA1NiwxMS42NzQ1Njc4IDUuMDg3MTk3NzYsMTEuNzUgNC42NjY2NjY2NywxMS43NSBDNC4yNTc2NzE2LDExLjc1IDQuMDc0MTQyOTgsMTEuNDk3NjE5MiAzLjg4MjI3NzEsMTAuOTMyMTg0MSBMMy43ODUxNTYwOCwxMC42MzkzNTIgQzMuNzQ2MzA3ODMsMTAuNTIzOTI1OCAzLjcxMjkwNjYzLDEwLjQzMTU4NTQgMy42NzczNzkzMywxMC4zNDM2NDUyIEMzLjQyNzk1NDk2LDkuNzI2MjQ5MDIgMy4wNzI2NTIzOCw5LjM3NTQ2NjQ0IDIuNDE1NTY2Niw5LjI3ODEzMDM2IEMyLjMyNTgzOTA4LDkuNDExOTMwOTMgMi4xNzMyMDQzNiw5LjUgMiw5LjUgQzEuNzIzODU3NjMsOS41IDEuNSw5LjI3NjE0MjM3IDEuNSw5IEMxLjUsOC43MjM4NTc2MyAxLjcyMzg1NzYzLDguNSAyLDguNSBDMi4xNjIyMjg2NSw4LjUgMi4zMDY0MTIsOC41NzcyNjExIDIuMzk3NzYxODQsOC42OTY5OTUwOCBaIE05LDE1IEw5Ljc3NjM5MzIsMTMuNDQ3MjEzNiBDOS44MDA1ODQxMywxMy4zOTg4MzE3IDkuODM5ODE0NzUsMTMuMzU5NjAxMSA5Ljg4ODE5NjYsMTMuMzM1NDEwMiBDMTAuMDExNjkxMiwxMy4yNzM2NjI5IDEwLjE2MTg1OTUsMTMuMzIzNzE5IDEwLjIyMzYwNjgsMTMuNDQ3MjEzNiBMMTEsMTUgTDEyLDE1IEMxMi4yNzYxNDI0LDE1IDEyLjUsMTUuMjIzODU3NiAxMi41LDE1LjUgQzEyLjUsMTUuNjA4MTg1MSAxMi40NjQ5MTExLDE1LjcxMzQ1MTkgMTIuNCwxNS44IEwxMC40LDE4LjQ2NjY2NjcgQzEwLjIzNDMxNDYsMTguNjg3NTgwNiA5LjkyMDkxMzksMTguNzMyMzUyMSA5LjcsMTguNTY2NjY2NyBDOS42NjIwOTcxNywxOC41MzgyMzk1IDkuNjI4NDI3MTIsMTguNTA0NTY5NSA5LjYsMTguNDY2NjY2NyBMNy42LDE1LjggQzcuNDM0MzE0NTgsMTUuNTc5MDg2MSA3LjQ3OTA4NjEsMTUuMjY1Njg1NCA3LjcsMTUuMSBDNy43ODY1NDgwOSwxNS4wMzUwODg5IDcuODkxODE0ODksMTUgOCwxNSBMOSwxNSBMOSwxNSBaIE0yLDMuNSBDMS43MjM4NTc2MywzLjUgMS41LDMuMjc2MTQyMzcgMS41LDMgQzEuNSwyLjcyMzg1NzYzIDEuNzIzODU3NjMsMi41IDIsMi41IEMyLjI3NjE0MjM3LDIuNSAyLjUsMi43MjM4NTc2MyAyLjUsMyBDMi41LDMuMjc2MTQyMzcgMi4yNzYxNDIzNywzLjUgMiwzLjUgWiBNNCwzLjUgQzMuNzIzODU3NjMsMy41IDMuNSwzLjI3NjE0MjM3IDMuNSwzIEMzLjUsMi43MjM4NTc2MyAzLjcyMzg1NzYzLDIuNSA0LDIuNSBDNC4yNzYxNDIzNywyLjUgNC41LDIuNzIzODU3NjMgNC41LDMgQzQuNSwzLjI3NjE0MjM3IDQuMjc2MTQyMzcsMy41IDQsMy41IFogTTYsMy41IEM1LjcyMzg1NzYzLDMuNSA1LjUsMy4yNzYxNDIzNyA1LjUsMyBDNS41LDIuNzIzODU3NjMgNS43MjM4NTc2MywyLjUgNiwyLjUgQzYuMjc2MTQyMzcsMi41IDYuNSwyLjcyMzg1NzYzIDYuNSwzIEM2LjUsMy4yNzYxNDIzNyA2LjI3NjE0MjM3LDMuNSA2LDMuNSBaIE04LDMuNSBDNy43MjM4NTc2MywzLjUgNy41LDMuMjc2MTQyMzcgNy41LDMgQzcuNSwyLjcyMzg1NzYzIDcuNzIzODU3NjMsMi41IDgsMi41IEM4LjI3NjE0MjM3LDIuNSA4LjUsMi43MjM4NTc2MyA4LjUsMyBDOC41LDMuMjc2MTQyMzcgOC4yNzYxNDIzNywzLjUgOCwzLjUgWiBNMTAsMy41IEM5LjcyMzg1NzYzLDMuNSA5LjUsMy4yNzYxNDIzNyA5LjUsMyBDOS41LDIuNzIzODU3NjMgOS43MjM4NTc2MywyLjUgMTAsMi41IEMxMC4yNzYxNDI0LDIuNSAxMC41LDIuNzIzODU3NjMgMTAuNSwzIEMxMC41LDMuMjc2MTQyMzcgMTAuMjc2MTQyNCwzLjUgMTAsMy41IFogTTEyLDMuNSBDMTEuNzIzODU3NiwzLjUgMTEuNSwzLjI3NjE0MjM3IDExLjUsMyBDMTEuNSwyLjcyMzg1NzYzIDExLjcyMzg1NzYsMi41IDEyLDIuNSBDMTIuMjc2MTQyNCwyLjUgMTIuNSwyLjcyMzg1NzYzIDEyLjUsMyBDMTIuNSwzLjI3NjE0MjM3IDEyLjI3NjE0MjQsMy41IDEyLDMuNSBaIE0xNCwzLjUgQzEzLjcyMzg1NzYsMy41IDEzLjUsMy4yNzYxNDIzNyAxMy41LDMgQzEzLjUsMi43MjM4NTc2MyAxMy43MjM4NTc2LDIuNSAxNCwyLjUgQzE0LjI3NjE0MjQsMi41IDE0LjUsMi43MjM4NTc2MyAxNC41LDMgQzE0LjUsMy4yNzYxNDIzNyAxNC4yNzYxNDI0LDMuNSAxNCwzLjUgWiBNMTYsMy41IEMxNS43MjM4NTc2LDMuNSAxNS41LDMuMjc2MTQyMzcgMTUuNSwzIEMxNS41LDIuNzIzODU3NjMgMTUuNzIzODU3NiwyLjUgMTYsMi41IEMxNi4yNzYxNDI0LDIuNSAxNi41LDIuNzIzODU3NjMgMTYuNSwzIEMxNi41LDMuMjc2MTQyMzcgMTYuMjc2MTQyNCwzLjUgMTYsMy41IFogTTE4LDMuNSBDMTcuNzIzODU3NiwzLjUgMTcuNSwzLjI3NjE0MjM3IDE3LjUsMyBDMTcuNSwyLjcyMzg1NzYzIDE3LjcyMzg1NzYsMi41IDE4LDIuNSBDMTguMjc2MTQyNCwyLjUgMTguNSwyLjcyMzg1NzYzIDE4LjUsMyBDMTguNSwzLjI3NjE0MjM3IDE4LjI3NjE0MjQsMy41IDE4LDMuNSBaIE0xOCw1LjUgQzE3LjcyMzg1NzYsNS41IDE3LjUsNS4yNzYxNDIzNyAxNy41LDUgQzE3LjUsNC43MjM4NTc2MyAxNy43MjM4NTc2LDQuNSAxOCw0LjUgQzE4LjI3NjE0MjQsNC41IDE4LjUsNC43MjM4NTc2MyAxOC41LDUgQzE4LjUsNS4yNzYxNDIzNyAxOC4yNzYxNDI0LDUuNSAxOCw1LjUgWiBNMTgsNy41IEMxNy43MjM4NTc2LDcuNSAxNy41LDcuMjc2MTQyMzcgMTcuNSw3IEMxNy41LDYuNzIzODU3NjMgMTcuNzIzODU3Niw2LjUgMTgsNi41IEMxOC4yNzYxNDI0LDYuNSAxOC41LDYuNzIzODU3NjMgMTguNSw3IEMxOC41LDcuMjc2MTQyMzcgMTguMjc2MTQyNCw3LjUgMTgsNy41IFogTTE4LDExLjUgQzE3LjcyMzg1NzYsMTEuNSAxNy41LDExLjI3NjE0MjQgMTcuNSwxMSBDMTcuNSwxMC43MjM4NTc2IDE3LjcyMzg1NzYsMTAuNSAxOCwxMC41IEMxOC4yNzYxNDI0LDEwLjUgMTguNSwxMC43MjM4NTc2IDE4LjUsMTEgQzE4LjUsMTEuMjc2MTQyNCAxOC4yNzYxNDI0LDExLjUgMTgsMTEuNSBaIE0xOCwxMy41IEMxNy43MjM4NTc2LDEzLjUgMTcuNSwxMy4yNzYxNDI0IDE3LjUsMTMgQzE3LjUsMTIuNzIzODU3NiAxNy43MjM4NTc2LDEyLjUgMTgsMTIuNSBDMTguMjc2MTQyNCwxMi41IDE4LjUsMTIuNzIzODU3NiAxOC41LDEzIEMxOC41LDEzLjI3NjE0MjQgMTguMjc2MTQyNCwxMy41IDE4LDEzLjUgWiBNMTgsMTUuNSBDMTcuNzIzODU3NiwxNS41IDE3LjUsMTUuMjc2MTQyNCAxNy41LDE1IEMxNy41LDE0LjcyMzg1NzYgMTcuNzIzODU3NiwxNC41IDE4LDE0LjUgQzE4LjI3NjE0MjQsMTQuNSAxOC41LDE0LjcyMzg1NzYgMTguNSwxNSBDMTguNSwxNS4yNzYxNDI0IDE4LjI3NjE0MjQsMTUuNSAxOCwxNS41IFogTTE2LDE1LjUgQzE1LjcyMzg1NzYsMTUuNSAxNS41LDE1LjI3NjE0MjQgMTUuNSwxNSBDMTUuNSwxNC43MjM4NTc2IDE1LjcyMzg1NzYsMTQuNSAxNiwxNC41IEMxNi4yNzYxNDI0LDE0LjUgMTYuNSwxNC43MjM4NTc2IDE2LjUsMTUgQzE2LjUsMTUuMjc2MTQyNCAxNi4yNzYxNDI0LDE1LjUgMTYsMTUuNSBaIE0xNCwxNS41IEMxMy43MjM4NTc2LDE1LjUgMTMuNSwxNS4yNzYxNDI0IDEzLjUsMTUgQzEzLjUsMTQuNzIzODU3NiAxMy43MjM4NTc2LDE0LjUgMTQsMTQuNSBDMTQuMjc2MTQyNCwxNC41IDE0LjUsMTQuNzIzODU3NiAxNC41LDE1IEMxNC41LDE1LjI3NjE0MjQgMTQuMjc2MTQyNCwxNS41IDE0LDE1LjUgWiBNNCwxNS41IEMzLjcyMzg1NzYzLDE1LjUgMy41LDE1LjI3NjE0MjQgMy41LDE1IEMzLjUsMTQuNzIzODU3NiAzLjcyMzg1NzYzLDE0LjUgNCwxNC41IEM0LjI3NjE0MjM3LDE0LjUgNC41LDE0LjcyMzg1NzYgNC41LDE1IEM0LjUsMTUuMjc2MTQyNCA0LjI3NjE0MjM3LDE1LjUgNCwxNS41IFogTTYsMTUuNSBDNS43MjM4NTc2MywxNS41IDUuNSwxNS4yNzYxNDI0IDUuNSwxNSBDNS41LDE0LjcyMzg1NzYgNS43MjM4NTc2MywxNC41IDYsMTQuNSBDNi4yNzYxNDIzNywxNC41IDYuNSwxNC43MjM4NTc2IDYuNSwxNSBDNi41LDE1LjI3NjE0MjQgNi4yNzYxNDIzNywxNS41IDYsMTUuNSBaIE0yLDE1LjUgQzEuNzIzODU3NjMsMTUuNSAxLjUsMTUuMjc2MTQyNCAxLjUsMTUgQzEuNSwxNC43MjM4NTc2IDEuNzIzODU3NjMsMTQuNSAyLDE0LjUgQzIuMjc2MTQyMzcsMTQuNSAyLjUsMTQuNzIzODU3NiAyLjUsMTUgQzIuNSwxNS4yNzYxNDI0IDIuMjc2MTQyMzcsMTUuNSAyLDE1LjUgWiBNMiwxMy41IEMxLjcyMzg1NzYzLDEzLjUgMS41LDEzLjI3NjE0MjQgMS41LDEzIEMxLjUsMTIuNzIzODU3NiAxLjcyMzg1NzYzLDEyLjUgMiwxMi41IEMyLjI3NjE0MjM3LDEyLjUgMi41LDEyLjcyMzg1NzYgMi41LDEzIEMyLjUsMTMuMjc2MTQyNCAyLjI3NjE0MjM3LDEzLjUgMiwxMy41IFogTTIsMTEuNSBDMS43MjM4NTc2MywxMS41IDEuNSwxMS4yNzYxNDI0IDEuNSwxMSBDMS41LDEwLjcyMzg1NzYgMS43MjM4NTc2MywxMC41IDIsMTAuNSBDMi4yNzYxNDIzNywxMC41IDIuNSwxMC43MjM4NTc2IDIuNSwxMSBDMi41LDExLjI3NjE0MjQgMi4yNzYxNDIzNywxMS41IDIsMTEuNSBaIE0yLDcuNSBDMS43MjM4NTc2Myw3LjUgMS41LDcuMjc2MTQyMzcgMS41LDcgQzEuNSw2LjcyMzg1NzYzIDEuNzIzODU3NjMsNi41IDIsNi41IEMyLjI3NjE0MjM3LDYuNSAyLjUsNi43MjM4NTc2MyAyLjUsNyBDMi41LDcuMjc2MTQyMzcgMi4yNzYxNDIzNyw3LjUgMiw3LjUgWiBNMiw1LjUgQzEuNzIzODU3NjMsNS41IDEuNSw1LjI3NjE0MjM3IDEuNSw1IEMxLjUsNC43MjM4NTc2MyAxLjcyMzg1NzYzLDQuNSAyLDQuNSBDMi4yNzYxNDIzNyw0LjUgMi41LDQuNzIzODU3NjMgMi41LDUgQzIuNSw1LjI3NjE0MjM3IDIuMjc2MTQyMzcsNS41IDIsNS41IFoiIGlkPSJTaGFwZSIgZmlsbD0iIzAwMzM2NiIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/sound-editor/icon--play.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--play.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjQ5cHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iLTUgMCA0OSA0OCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDMuMiAoMzkwNjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPnBsYXk8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTcuMjIxNDY1MSw4LjM0NDk5NDQzIEMxOS43NzY2NDE5LDQuMDg2MzY2NTMgMjMuOTIzNDA1Nyw0LjA5MzAzOTQ2IDI2LjQ3NDU3ODcsOC4zNDQ5OTQ0MyBMNDAuMTUyMDk3NCwzMS4xNDA4NTkgQzQyLjcwNzI3NDEsMzUuMzk5NDg2OSA0MC43NDg5NjcyLDM4Ljg1MTc4NjkgMzUuNzcyNjYzNywzOC44NTE3ODY5IEw3LjkyMzM4MDA2LDM4Ljg1MTc4NjkgQzIuOTQ5NTA4OSwzOC44NTE3ODY5IDAuOTkyNzczNDI5LDM1LjM5MjgxNCAzLjU0Mzk0NjQxLDMxLjE0MDg1OSBMMTcuMjIxNDY1MSw4LjM0NDk5NDQzIFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MjMuMDAwMDAwLCAtMzQ3LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC0zLS0tQWx0ZXJpbmctU3VnZ2VzdGVkLVRyaW0iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMDAwMDAwLCA0Mi4wMDAwMDApIj4KICAgICAgICAgICAgICAgIDxnIGlkPSJQbGF5LS8tUmVjb3JkLS8tU3RvcCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjIzLjAwMDAwMCwgMzA3LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgICAgIDxnIGlkPSJwbGF5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMS44NDkxMzEsIDIyLjAwMjY1Nikgcm90YXRlKDkwLjAwMDAwMCkgdHJhbnNsYXRlKC0yMS44NDkxMzEsIC0yMi4wMDI2NTYpICI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2Ugc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9IiNGRkZGRkYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/sound-editor/icon--redo.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--redo.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+cmVkbzwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJyZWRvIiBmaWxsPSIjMDAzMzY2Ij4KICAgICAgICAgICAgPHBhdGggZD0iTTE3LjU1ODE2MzUsMTIuNzcwMDY1MSBMMTMuODQwMzk3MiwxNi40OTQxMzE1IEMxMy41NjEwOTIyLDE2Ljc2NzEzNjQgMTMuMTgzMDg1NCwxNi45MjExMzkxIDEyLjc5MDM3ODQsMTYuOTIxMTM5MSBDMTIuMzk5MDcxNSwxNi45MjExMzkxIDEyLjAyMTA2NDcsMTYuNzY3MTM2NCAxMS43NDAzNTk3LDE2LjQ5NDEzMTUgTDguMDIzOTkzNDIsMTIuNzcwMDY1MSBDNy41OTY5ODU4LDEyLjM0MzA1NzQgNy40NzA5ODM1NSwxMS43MDYwNDYxIDcuNzAxOTg3NjcsMTEuMTUzMDM2MiBDNy45MzI5OTE3OSwxMC42MDAwMjYzIDguNDY1MDAxMjgsMTAuMjQzMDIgOS4wNjcwMTIwMiwxMC4yNDMwMiBMMTAuNDA0MDM1OSwxMC4yNDMwMiBDMTAuMzY5MDM1Miw5LjkyMTAxNDIzIDEwLjI3ODAzMzYsOS41NTcwMDc3NCAxMC4xMjQwMzA5LDkuMTcyMDAwODcgQzEwLjA3NTczLDkuMDU5OTk4ODcgMTAuMDI2MDI5MSw4Ljk0Nzk5Njg4IDkuOTcwMDI4MTMsOC44MzU5OTQ4OCBDOS44OTMwMjY3Niw4LjcwOTk5MjYzIDkuOTAwNzI2ODksOC42NzQ5OTIwMSA5Ljc5NTAyNTAxLDguNTIwOTg5MjYgQzkuNjI3MDIyMDEsOC4yNjg5ODQ3NiA5LjQ3MzAxOTI2LDguMDc5OTgxMzkgOS4yOTAzMTYwMSw3Ljg2Mjk3NzUyIEM4LjkyMDAwOTQsNy40NjM5NzA0IDguNDcyMDAxNDEsNy4xMjA5NjQyOSA3Ljk5NTk5MjkyLDYuODY4OTU5NzkgQzcuNTEyOTg0Myw2LjYxNjk1NTMgNy4wMDg5NzUzMSw2LjQ2Mjk1MjU1IDYuNTYwOTY3MzIsNi4zNzg5NTEwNSBDNi4xMTk5NTk0NSw2LjMwMTk0OTY4IDUuNzEzOTUyMjEsNi4yOTQ5NDk1NSA1LjQ3NTk0Nzk2LDYuMjk0OTQ5NTUgQzUuMzU2OTQ1ODQsNi4yODc5NDk0MyA1LjIwMjk0MzEsNi4zMTU5NDk5MyA1LjEyNTk0MTcyLDYuMzIyOTUwMDUgQzUuMDQxOTQwMjIsNi4zMjk5NTAxOCA0Ljk5MjkzOTM1LDYuMzM2OTUwMyA0Ljk5MjkzOTM1LDYuMzM2OTUwMyBDNC40OTU5MzA0OCw2LjM4NTk1MTE3IDQuMDQ3OTIyNDksNi4wMjE5NDQ2OCAzLjk5ODkyMTYyLDUuNTI0OTM1ODIgQzMuOTU2OTIwODcsNS4xMDQ5MjgzMiA0LjIwMTkyNTI0LDQuNzI2OTIxNTggNC41NzI5MzE4Niw0LjU4NjkxOTA4IEM0LjU3MjkzMTg2LDQuNTg2OTE5MDggNC42MjE5MzI3Myw0LjU2NTkxODcxIDQuNjk4OTM0MSw0LjUzNzkxODIxIEM0Ljc4OTkzNTczLDQuNTA5OTE3NzEgNC44NzM5MzcyMyw0LjQ2MDkxNjg0IDUuMDY5OTQwNzIsNC40MDQ5MTU4NCBDNS40NjE5NDc3Miw0LjI4NTkxMzcxIDUuOTU4OTU2NTgsNC4xNTk5MTE0NyA2LjYwOTk2ODE5LDQuMDk2OTEwMzQgQzcuMjUzOTc5NjgsNC4wNDA5MDkzNCA4LjAzMDk5MzU0LDQuMDU0OTA5NTkgOC44NTA3MDgxNiw0LjIyMjkxMjU5IEM5LjY2OTAyMjc2LDQuMzk3OTE1NzEgMTAuNTMwMDM4MSw0LjcyNjkyMTU4IDExLjMyODA1MjQsNS4yMDI5MzAwNyBDMTEuNzA2MDU5MSw1LjQ0NzkzNDQ0IDEyLjExMjA2NjMsNS43MzQ5Mzk1NiAxMi40MjcwNzIsNi4wMTQ5NDQ1NiBDMTIuNTY3MDc0NSw2LjExOTk0NjQzIDEyLjgwNTA3ODcsNi4zNTc5NTA2OCAxMi45NDUwODEyLDYuNTA0OTUzMyBDMTMuMTA2MDg0MSw2LjY3Mjk1NjI5IDEzLjI1MzA4NjcsNi44NDA5NTkyOSAxMy40MDA3ODkzLDcuMDE1OTYyNDEgQzEzLjk2NzA5OTQsNy43MTU5NzQ5IDE0LjM4NzEwNjksOC40NzE5ODgzOSAxNC42NjAxMTE4LDkuMTU4MDAwNjIgQzE0LjgyMTExNDcsOS41NTAwMDc2MiAxNC45MzMxMTY3LDkuOTIxMDE0MjMgMTUuMDE3MTE4MiwxMC4yNDMwMiBMMTYuNTE1MTQ0OSwxMC4yNDMwMiBDMTcuMTE3MTU1NiwxMC4yNDMwMiAxNy42NDkxNjUxLDEwLjYwMDAyNjMgMTcuODgwMTY5MiwxMS4xNTMwMzYyIEMxOC4xMTExNzM0LDExLjcwNjA0NjEgMTcuOTg1MTcxMSwxMi4zNDMwNTc0IDE3LjU1ODE2MzUsMTIuNzcwMDY1MSIgaWQ9IkZpbGwtMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAuOTk0MjQ3LCAxMC40OTQyNDcpIHJvdGF0ZSgtNDUuMDAwMDAwKSB0cmFuc2xhdGUoLTEwLjk5NDI0NywgLTEwLjQ5NDI0NykgIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/sound-editor/icon--reverse.svg":
/*!*******************************************************!*\
  !*** ./src/components/sound-editor/icon--reverse.svg ***!
  \*******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+cmV2ZXJzZTwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJyZXZlcnNlIiBmaWxsPSIjQ0Y2M0NGIj4KICAgICAgICAgICAgPHBhdGggZD0iTTYuNzQ4Mzg2MTcsMTQuNjI5MjM3MiBDNi43NDgzODYxNywxNC45OTMzMTkgNi40NTE3MTE0NSwxNS4yODg1MjA1IDYuMDg1ODEyNjQsMTUuMjg4NTIwNSBDNS43MTk5MTM4MiwxNS4yODg1MjA1IDUuNDEzMzQ5OTQsMTQuOTkzMzE5IDUuNDEzMzQ5OTQsMTQuNjI5MjM3MiBDNS40MTMzNDk5NCwxNC4yNTUzMTU0IDUuNzE5OTEzODIsMTMuOTU5MTMgNi4wODU4MTI2NCwxMy45NTkxMyBDNi40NTE3MTE0NSwxMy45NTkxMyA2Ljc0ODM4NjE3LDE0LjI1NTMxNTQgNi43NDgzODYxNywxNC42MjkyMzcyIFogTTExLjM3NzEwNTEsNi4xMzczNzQyNSBDMTAuMDQxMDgsNS45MTEwNTMxNSA4LjcwNzAzMjY2LDYuMzQ0MDE1MjYgNy43OTcyMzAxOSw3LjE4MDQxOTM0IEw4Ljk1NDI2MTU5LDguMzMwNzIwOTUgQzkuMzk5MjczNjcsOC43ODMzNjMxNSA5LjA4MjgyMDY0LDkuNTUxODcwOSA4LjQzOTAzNjUsOS41NTE4NzA5IEwzLjcyMjg5NzQsOS41NTE4NzA5IEMzLjMyNjM0MjE5LDkuNTUxODcwOSAzLDkuMjI3MTQ5MzEgMyw4LjgzMjU2MzM5IEwzLDQuMTM5ODQ0NTIgQzMsMy40OTkyNTc0IDMuNzcyMzQzMTgsMy4xODUzNTk4NyA0LjIyNzI0NDQyLDMuNjI3MTc4MDIgTDUuMjE2MTYwMTQsNC42MTExODI4MiBDNi4xMTYwNzM0NiwzLjkxMjUzOTQxIDcuMTYzMzM1MjEsMy40MTA2OTY5NyA4LjI2MjAyMDU4LDMuMTc0NTM1ODEgQzkuNTM3NzIxODcsMi44OTk5OTg0OCAxMC44NjE4OCwyLjk0OTE5ODcyIDEyLjA3OTIzNTMsMy4zMjMxMjA1NCBDMTQuNTMwNzU3NCw0LjA2MTEyNDE0IDE2LjQyOTQ3NTYsNi4xMDc4NTQxMSAxNi45NzMzNzkyLDguNDQ5Nzg1NTMgQzE3LjEwMjkyNzIsOS4wMTA2NjgyNiAxNi43NDY5MTc1LDkuNTgxMzkxMDQgMTYuMTgyMjQ2Niw5LjcwOTMxMTY2IEMxNS42NTgxMjEzLDkuODM3MjMyMjkgMTUuMTQ0ODc0LDkuNTQyMDMwODUgMTQuOTU2OTgwMSw5LjA1OTg2ODUgTDE0Ljk1Njk4MDEsOS4wNTAwMjg0NSBDMTQuMzUzNzQxNSw3LjQ4NDQ3NjgyIDEyLjkwMDAzNTMsNi4zNjI3MTEzNSAxMS4zNzcxMDUxLDYuMTM3Mzc0MjUgWiBNOS40NTgyMTMwNSwxNi4xNDQ2MDQ2IEM5LjQ1ODIxMzA1LDE2LjU1Nzg4NjYgOS4xMjE5ODE3LDE2Ljg5MjQ0ODMgOC43MDY2MzcxLDE2Ljg5MjQ0ODMgQzguMjkxMjkyNDksMTYuODkyNDQ4MyA3Ljk2NDk1MDMsMTYuNTU3ODg2NiA3Ljk2NDk1MDMsMTYuMTQ0NjA0NiBDNy45NjQ5NTAzLDE1LjczMTMyMjYgOC4yOTEyOTI0OSwxNS40MDY2MDEgOC43MDY2MzcxLDE1LjQwNjYwMSBDOS4xMjE5ODE3LDE1LjQwNjYwMSA5LjQ1ODIxMzA1LDE1LjczMTMyMjYgOS40NTgyMTMwNSwxNi4xNDQ2MDQ2IFogTTE1LjI5MzIxMTQsMTQuNzE3NjAwOSBDMTUuMjkzMjExNCwxNS4yMDk2MDMzIDE0Ljg4Nzc1NiwxNS42MTMwNDUyIDE0LjM4MzQwODksMTUuNjEzMDQ1MiBDMTMuODc4MDczLDE1LjYxMzA0NTIgMTMuNDczNjA2NSwxNS4yMDk2MDMzIDEzLjQ3MzYwNjUsMTQuNzE3NjAwOSBDMTMuNDczNjA2NSwxNC4yMTU3NTg0IDEzLjg3ODA3MywxMy44MTIzMTY1IDE0LjM4MzQwODksMTMuODEyMzE2NSBDMTQuODg3NzU2LDEzLjgxMjMxNjUgMTUuMjkzMjExNCwxNC4yMTU3NTg0IDE1LjI5MzIxMTQsMTQuNzE3NjAwOSBaIE0xNi45NTQyOTMyLDEyLjEzOTQwOTkgQzE2Ljk1NDI5MzIsMTIuNjkwNDUyNiAxNi41MDkyODExLDEzLjEyMzQxNDcgMTUuOTY1Mzc3NCwxMy4xMjM0MTQ3IEMxNS40MjE0NzM4LDEzLjEyMzQxNDcgMTQuOTc2NDYxNywxMi42OTA0NTI2IDE0Ljk3NjQ2MTcsMTIuMTM5NDA5OSBDMTQuOTc2NDYxNywxMS41OTgyMDczIDE1LjQyMTQ3MzgsMTEuMTU1NDA1MSAxNS45NjUzNzc0LDExLjE1NTQwNTEgQzE2LjUwOTI4MTEsMTEuMTU1NDA1MSAxNi45NTQyOTMyLDExLjU5ODIwNzMgMTYuOTU0MjkzMiwxMi4xMzk0MDk5IFogTTEyLjU2NDAwMTgsMTYuMTczNDM2IEMxMi41NjQwMDE4LDE2LjYyNjA3ODIgMTIuMTg3MjI0OSwxNyAxMS43MzIzMjM3LDE3IEMxMS4yNzc0MjI0LDE3IDEwLjkxMTUyMzYsMTYuNjI2MDc4MiAxMC45MTE1MjM2LDE2LjE3MzQzNiBDMTAuOTExNTIzNiwxNS43MjA3OTM4IDExLjI3NzQyMjQsMTUuMzQ2ODcxOSAxMS43MzIzMjM3LDE1LjM0Njg3MTkgQzEyLjE4NzIyNDksMTUuMzQ2ODcxOSAxMi41NjQwMDE4LDE1LjcyMDc5MzggMTIuNTY0MDAxOCwxNi4xNzM0MzYgWiIgaWQ9IkNvbWJpbmVkLVNoYXBlIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/sound-editor/icon--robot.svg":
/*!*****************************************************!*\
  !*** ./src/components/sound-editor/icon--robot.svg ***!
  \*****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+cm9ib3Q8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz48L2RlZnM+CiAgICA8ZyBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0icm9ib3QiPgogICAgICAgICAgICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzLjI1MDAwMCwgMS41MDAwMDApIj4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik05LjYwNTI3MjczLDguMDM1ODcyNzMgTDMuOTA2LDguMDM1ODcyNzMgQzMuMjAzNDU0NTUsOC4wMzU4NzI3MyAyLjYzMzI3MjczLDcuNDY2OTYzNjQgMi42MzMyNzI3Myw2Ljc2MzE0NTQ1IEwyLjYzMzI3MjczLDQuNjM2NDE4MTggQzIuNjMzMjcyNzMsMy45MzM4NzI3MyAzLjIwMzQ1NDU1LDMuMzYzNjkwOTEgMy45MDYsMy4zNjM2OTA5MSBMOS42MDUyNzI3MywzLjM2MzY5MDkxIEMxMC4zMDkwOTA5LDMuMzYzNjkwOTEgMTAuODc4LDMuOTMzODcyNzMgMTAuODc4LDQuNjM2NDE4MTggTDEwLjg3OCw2Ljc2MzE0NTQ1IEMxMC44NzgsNy40NjY5NjM2NCAxMC4zMDkwOTA5LDguMDM1ODcyNzMgOS42MDUyNzI3Myw4LjAzNTg3MjczIiBpZD0iRmlsbC0xIiBmaWxsPSIjQ0Y2M0NGIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNOS4xMTMxMDkwOSwxMy4wNzgyOTA5IEw0LjM5ODkyNzI3LDEzLjA3ODI5MDkgQzMuNzcxNDcyNzMsMTMuMDc4MjkwOSAzLjI2MjM4MTgyLDEyLjU2OTIgMy4yNjIzODE4MiwxMS45NDA0NzI3IEwzLjI2MjM4MTgyLDExLjAxMjY1NDUgQzMuMjYyMzgxODIsOS4wODMyIDQuODI2NTYzNjQsNy41MTkwMTgxOCA2Ljc1NjAxODE4LDcuNTE5MDE4MTggQzguNjg1NDcyNzMsNy41MTkwMTgxOCAxMC4yNDk2NTQ1LDkuMDgzMiAxMC4yNDk2NTQ1LDExLjAxMjY1NDUgTDEwLjI0OTY1NDUsMTEuOTQwNDcyNyBDMTAuMjQ5NjU0NSwxMi41NjkyIDkuNzQwNTYzNjQsMTMuMDc4MjkwOSA5LjExMzEwOTA5LDEzLjA3ODI5MDkiIGlkPSJGaWxsLTMiIGZpbGw9IiNDRjYzQ0YiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03Ljc3NywxNS41MjE4IEM3Ljc3NywxNi4wODQzNDU1IDcuMzIwMDkwOTEsMTYuNTQyNTI3MyA2Ljc1NjI3MjczLDE2LjU0MjUyNzMgQzYuMTkyNDU0NTUsMTYuNTQyNTI3MyA1LjczNTU0NTQ1LDE2LjA4NDM0NTUgNS43MzU1NDU0NSwxNS41MjE4IEM1LjczNTU0NTQ1LDE0Ljk1Nzk4MTggNi4xOTI0NTQ1NSwxNC40OTk4IDYuNzU2MjcyNzMsMTQuNDk5OCBDNy4zMjAwOTA5MSwxNC40OTk4IDcuNzc3LDE0Ljk1Nzk4MTggNy43NzcsMTUuNTIxOCIgaWQ9IkZpbGwtNSIgZmlsbD0iI0NGNjNDRiI+PC9wYXRoPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTguMDMwNTI3MjcsMS4yNzQ1MDkwOSBDOC4wMzA1MjcyNywxLjk3OTYgNy40NjAzNDU0NSwyLjU0OTc4MTgyIDYuNzU2NTI3MjcsMi41NDk3ODE4MiBDNi4wNTE0MzYzNiwyLjU0OTc4MTgyIDUuNDgxMjU0NTUsMS45Nzk2IDUuNDgxMjU0NTUsMS4yNzQ1MDkwOSBDNS40ODEyNTQ1NSwwLjU3MDY5MDkwOSA2LjA1MTQzNjM2LDAuMDAwNTA5MDkwOTA5IDYuNzU2NTI3MjcsMC4wMDA1MDkwOTA5MDkgQzcuNDYwMzQ1NDUsMC4wMDA1MDkwOTA5MDkgOC4wMzA1MjcyNywwLjU3MDY5MDkwOSA4LjAzMDUyNzI3LDEuMjc0NTA5MDkiIGlkPSJGaWxsLTgiIGZpbGw9IiNDRjYzQ0YiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik02Ljc1NjUyNzI3LDE1LjUyMTggTDYuNzU2NTI3MjcsMS4yNjk4IiBpZD0iU3Ryb2tlLTExIiBzdHJva2U9IiNDRjYzQ0YiIHN0cm9rZS13aWR0aD0iMC43NSI+PC9wYXRoPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTEuNTExNjE4MTgsMTMuMjgwOTA5MSBDMS41MTE2MTgxOCwxMC4zODQxODE4IDMuODU5OCw4LjAzNiA2Ljc1NjUyNzI3LDguMDM2IEM5LjY1MTk4MTgyLDguMDM2IDEyLjAwMDE2MzYsMTAuMzg0MTgxOCAxMi4wMDAxNjM2LDEzLjI4MDkwOTEiIGlkPSJTdHJva2UtMTMiIHN0cm9rZT0iI0NGNjNDRiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTAuOTY2MzI3MywxNC4zMTUgQzEwLjk2NjMyNzMsMTMuNzQzNTQ1NSAxMS40Mjk2LDEzLjI4MTU0NTUgMTEuOTk5NzgxOCwxMy4yODE1NDU1IEMxMi41NzI1MDkxLDEzLjI4MTU0NTUgMTMuMDM0NTA5MSwxMy43NDM1NDU1IDEzLjAzNDUwOTEsMTQuMzE1IiBpZD0iU3Ryb2tlLTE1IiBzdHJva2U9IiNDRjYzQ0YiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PC9wYXRoPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTAuNDc3NTI3MjczLDE0LjMxNSBDMC40Nzc1MjcyNzMsMTMuNzQzNTQ1NSAwLjkzOTUyNzI3MywxMy4yODE1NDU1IDEuNTEwOTgxODIsMTMuMjgxNTQ1NSBDMi4wODI0MzYzNiwxMy4yODE1NDU1IDIuNTQ1NzA5MDksMTMuNzQzNTQ1NSAyLjU0NTcwOTA5LDE0LjMxNSIgaWQ9IlN0cm9rZS0xNyIgc3Ryb2tlPSIjQ0Y2M0NGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik04Ljc1NjM2MzY0LDYuNDAzOTgxODIgTDQuNzU0OTA5MDksNi40MDM5ODE4MiBDNC4zNjY3MjcyNyw2LjQwMzk4MTgyIDQuMDUyMzYzNjQsNi4wODk2MTgxOCA0LjA1MjM2MzY0LDUuNzAwMTYzNjQgQzQuMDUyMzYzNjQsNS4zMTE5ODE4MiA0LjM2NjcyNzI3LDQuOTk2MzQ1NDUgNC43NTQ5MDkwOSw0Ljk5NjM0NTQ1IEw4Ljc1NjM2MzY0LDQuOTk2MzQ1NDUgQzkuMTQ1ODE4MTgsNC45OTYzNDU0NSA5LjQ2MTQ1NDU1LDUuMzExOTgxODIgOS40NjE0NTQ1NSw1LjcwMDE2MzY0IEM5LjQ2MTQ1NDU1LDYuMDg5NjE4MTggOS4xNDU4MTgxOCw2LjQwMzk4MTgyIDguNzU2MzYzNjQsNi40MDM5ODE4MiIgaWQ9IkZpbGwtMTkiIGZpbGw9IiNGRkZGRkYiPjwvcGF0aD4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/sound-editor/icon--slower.svg":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/icon--slower.svg ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+aWNvbi0tc2xvd2VyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9InNsb3dlciIgZmlsbD0iI0NGNjNDRiI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0yLjU3NCw4LjkzOTM2NDQxIEw5LjU5NjY2NjY3LDQuNjY5OTg5NDEgQzEwLjM2MzMzMzMsNC4xOTE0ODk0MSAxMS4zMjA2NjY3LDQuNzg1NDg5NDEgMTEuMzIwNjY2Nyw1LjcxMDg2NDQxIEwxMS4zMjA2NjY3LDcuNjk0OTg5NDEgTDE2LjI3NTMzMzMsNC42Njk5ODk0MSBDMTcuMDQyLDQuMTkxNDg5NDEgMTcuOTk5MzMzMyw0Ljc4NTQ4OTQxIDE3Ljk5OTMzMzMsNS43MTA4NjQ0MSBMMTcuOTk5MzMzMywxNC4yODEyMzk0IEMxNy45OTkzMzMzLDE1LjIyMDM2NDQgMTcuMDQyLDE1LjgwMDYxNDQgMTYuMjc1MzMzMywxNS4zMzcyMzk0IEwxMS4zMjA2NjY3LDEyLjMxMjIzOTQgTDExLjMyMDY2NjcsMTQuMjgxMjM5NCBDMTEuMzIwNjY2NywxNS4yMjAzNjQ0IDEwLjM2MzMzMzMsMTUuODAwNjE0NCA5LjU5NjY2NjY3LDE1LjMzNzIzOTQgTDIuNTc0LDExLjA1MjczOTQgQzEuODA4NjY2NjcsMTAuNTg5MzY0NCAxLjgwODY2NjY3LDkuNDE3ODY0NDEgMi41NzQsOC45MzkzNjQ0MSI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/sound-editor/icon--softer.svg":
/*!******************************************************!*\
  !*** ./src/components/sound-editor/icon--softer.svg ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0OC4yICg0NzMyNykgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+aWNvbi0tc29mdGVyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9InNvZnRlciI+CiAgICAgICAgICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUuMDAwMDAwLCA0LjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPHBhdGggZD0iTTcuNTQwMTEyNDYsMS4zODczNjI1IEw3LjU0MDExMjQ2LDEwLjg1MzExMjUgQzcuNTQwMTEyNDYsMTEuMjQ1NzM3NSA3LjIyMjk0NjU5LDExLjU2Mjk4NzUgNi44MzE1NTA0MSwxMS41NjI5ODc1IEw1LjUwNzc3NjU1LDExLjU2Mjk4NzUgQzUuMjAxODU3NywxMS41NjI5ODc1IDQuOTI5Njc5OSwxMS4zNjYxMTI1IDQuODM0MDgwMjYsMTEuMDczNjEyNSBDNC4yOTQyMjM0Niw5LjQyNjYxMjUgMi43NTc4ODA5OCw4LjMxMjg2MjUgMS4wMjQ3MTU3Miw4LjMxMjg2MjUgTDAuNzA5Nzk5MjUxLDguMzEyODYyNSBDMC4zMTk1Mjc3NzMsOC4zMTI4NjI1IDAuMDAwMTEyNSw3Ljk5MzM2MjUgMC4wMDAxMTI1LDcuNjAyOTg3NSBMMC4wMDAxMTI1LDQuNjM3NDg3NSBDMC4wMDAxMTI1LDQuMjQ3MTEyNSAwLjMxOTUyNzc3MywzLjkyNzYxMjUgMC43MDk3OTkyNTEsMy45Mjc2MTI1IEwxLjAyNDcxNTcyLDMuOTI3NjEyNSBDMi43NTc4ODA5OCwzLjkyNzYxMjUgNC4yOTQyMjM0NiwyLjgxMzg2MjUgNC44MzQwODAyNiwxLjE2Njg2MjUgQzQuOTI5Njc5OSwwLjg3NDM2MjUgNS4yMDE4NTc3LDAuNjc3NDg3NSA1LjUwNzc3NjU1LDAuNjc3NDg3NSBMNi44MzE1NTA0MSwwLjY3NzQ4NzUgQzcuMjIyOTQ2NTksMC42Nzc0ODc1IDcuNTQwMTEyNDYsMC45OTQ3Mzc1IDcuNTQwMTEyNDYsMS4zODczNjI1IiBpZD0iRmlsbC0xIiBmaWxsPSIjQ0Y2M0NGIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNOS4yNSw0Ljg2NDUxMjUgQzkuOTM4NSw1LjU1NDEzNzUgOS45Mzg1LDYuNjg1ODg3NSA5LjI1LDcuMzc1NTEyNSIgaWQ9IlN0cm9rZS0zIiBzdHJva2U9IiNDRjYzQ0YiIHN0cm9rZS13aWR0aD0iMS43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48L3BhdGg+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/sound-editor/icon--stop.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--stop.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjUycHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iMCAwIDUyIDUyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+c3RvcC1wbGF5YmFjazwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxyZWN0IGlkPSJwYXRoLTEiIHg9IjAiIHk9IjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSI0NCIgcng9IjQiPjwvcmVjdD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MTkuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC00LS0tUGxheWluZy1UcmltIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUGxheS0vLVJlY29yZC0vLVN0b3AiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYyMy4wMDAwMDAsIDMwNy4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8ZyBpZD0ic3RvcC1wbGF5YmFjayI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHJlY3Qgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjEiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNDMiIGhlaWdodD0iNDMiIHJ4PSI0Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/sound-editor/icon--undo.svg":
/*!****************************************************!*\
  !*** ./src/components/sound-editor/icon--undo.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+dW5kbzwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJ1bmRvIiBmaWxsPSIjMDAzMzY2Ij4KICAgICAgICAgICAgPHBhdGggZD0iTTE1LjU1ODE2MzUsMTIuNzcwMDY1MSBMMTEuODQwMzk3MiwxNi40OTQxMzE1IEMxMS41NjEwOTIyLDE2Ljc2NzEzNjQgMTEuMTgzMDg1NCwxNi45MjExMzkxIDEwLjc5MDM3ODQsMTYuOTIxMTM5MSBDMTAuMzk5MDcxNSwxNi45MjExMzkxIDEwLjAyMTA2NDcsMTYuNzY3MTM2NCA5Ljc0MDM1OTcxLDE2LjQ5NDEzMTUgTDYuMDIzOTkzNDIsMTIuNzcwMDY1MSBDNS41OTY5ODU4LDEyLjM0MzA1NzQgNS40NzA5ODM1NSwxMS43MDYwNDYxIDUuNzAxOTg3NjcsMTEuMTUzMDM2MiBDNS45MzI5OTE3OSwxMC42MDAwMjYzIDYuNDY1MDAxMjgsMTAuMjQzMDIgNy4wNjcwMTIwMiwxMC4yNDMwMiBMOC40MDQwMzU4NywxMC4yNDMwMiBDOC4zNjkwMzUyNSw5LjkyMTAxNDIzIDguMjc4MDMzNjIsOS41NTcwMDc3NCA4LjEyNDAzMDg4LDkuMTcyMDAwODcgQzguMDc1NzMwMDIsOS4wNTk5OTg4NyA4LjAyNjAyOTEzLDguOTQ3OTk2ODggNy45NzAwMjgxMyw4LjgzNTk5NDg4IEM3Ljg5MzAyNjc2LDguNzA5OTkyNjMgNy45MDA3MjY4OSw4LjY3NDk5MjAxIDcuNzk1MDI1MDEsOC41MjA5ODkyNiBDNy42MjcwMjIwMSw4LjI2ODk4NDc2IDcuNDczMDE5MjYsOC4wNzk5ODEzOSA3LjI5MDMxNjAxLDcuODYyOTc3NTIgQzYuOTIwMDA5NCw3LjQ2Mzk3MDQgNi40NzIwMDE0MSw3LjEyMDk2NDI5IDUuOTk1OTkyOTIsNi44Njg5NTk3OSBDNS41MTI5ODQzLDYuNjE2OTU1MyA1LjAwODk3NTMxLDYuNDYyOTUyNTUgNC41NjA5NjczMiw2LjM3ODk1MTA1IEM0LjExOTk1OTQ1LDYuMzAxOTQ5NjggMy43MTM5NTIyMSw2LjI5NDk0OTU1IDMuNDc1OTQ3OTYsNi4yOTQ5NDk1NSBDMy4zNTY5NDU4NCw2LjI4Nzk0OTQzIDMuMjAyOTQzMSw2LjMxNTk0OTkzIDMuMTI1OTQxNzIsNi4zMjI5NTAwNSBDMy4wNDE5NDAyMiw2LjMyOTk1MDE4IDIuOTkyOTM5MzUsNi4zMzY5NTAzIDIuOTkyOTM5MzUsNi4zMzY5NTAzIEMyLjQ5NTkzMDQ4LDYuMzg1OTUxMTcgMi4wNDc5MjI0OSw2LjAyMTk0NDY4IDEuOTk4OTIxNjIsNS41MjQ5MzU4MiBDMS45NTY5MjA4Nyw1LjEwNDkyODMyIDIuMjAxOTI1MjQsNC43MjY5MjE1OCAyLjU3MjkzMTg2LDQuNTg2OTE5MDggQzIuNTcyOTMxODYsNC41ODY5MTkwOCAyLjYyMTkzMjczLDQuNTY1OTE4NzEgMi42OTg5MzQxLDQuNTM3OTE4MjEgQzIuNzg5OTM1NzMsNC41MDk5MTc3MSAyLjg3MzkzNzIzLDQuNDYwOTE2ODQgMy4wNjk5NDA3Miw0LjQwNDkxNTg0IEMzLjQ2MTk0NzcyLDQuMjg1OTEzNzEgMy45NTg5NTY1OCw0LjE1OTkxMTQ3IDQuNjA5OTY4MTksNC4wOTY5MTAzNCBDNS4yNTM5Nzk2OCw0LjA0MDkwOTM0IDYuMDMwOTkzNTQsNC4wNTQ5MDk1OSA2Ljg1MDcwODE2LDQuMjIyOTEyNTkgQzcuNjY5MDIyNzYsNC4zOTc5MTU3MSA4LjUzMDAzODEyLDQuNzI2OTIxNTggOS4zMjgwNTIzNSw1LjIwMjkzMDA3IEM5LjcwNjA1OTEsNS40NDc5MzQ0NCAxMC4xMTIwNjYzLDUuNzM0OTM5NTYgMTAuNDI3MDcyLDYuMDE0OTQ0NTYgQzEwLjU2NzA3NDUsNi4xMTk5NDY0MyAxMC44MDUwNzg3LDYuMzU3OTUwNjggMTAuOTQ1MDgxMiw2LjUwNDk1MzMgQzExLjEwNjA4NDEsNi42NzI5NTYyOSAxMS4yNTMwODY3LDYuODQwOTU5MjkgMTEuNDAwNzg5Myw3LjAxNTk2MjQxIEMxMS45NjcwOTk0LDcuNzE1OTc0OSAxMi4zODcxMDY5LDguNDcxOTg4MzkgMTIuNjYwMTExOCw5LjE1ODAwMDYyIEMxMi44MjExMTQ3LDkuNTUwMDA3NjIgMTIuOTMzMTE2Nyw5LjkyMTAxNDIzIDEzLjAxNzExODIsMTAuMjQzMDIgTDE0LjUxNTE0NDksMTAuMjQzMDIgQzE1LjExNzE1NTYsMTAuMjQzMDIgMTUuNjQ5MTY1MSwxMC42MDAwMjYzIDE1Ljg4MDE2OTIsMTEuMTUzMDM2MiBDMTYuMTExMTczNCwxMS43MDYwNDYxIDE1Ljk4NTE3MTEsMTIuMzQzMDU3NCAxNS41NTgxNjM1LDEyLjc3MDA2NTEiIGlkPSJGaWxsLTEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDguOTk0MjQ3LCAxMC40OTQyNDcpIHNjYWxlKC0xLCAxKSByb3RhdGUoLTQ1LjAwMDAwMCkgdHJhbnNsYXRlKC04Ljk5NDI0NywgLTEwLjQ5NDI0NykgIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ })

}]);
//# sourceMappingURL=sound-editor.9508982d8d819cd0f926.js.map
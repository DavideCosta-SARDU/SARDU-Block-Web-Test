(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["sound-library"],{

/***/ "./src/components/filter/filter.jsx":
/*!******************************************!*\
  !*** ./src/components/filter/filter.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _icon_filter_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon--filter.svg */ "./src/components/filter/icon--filter.svg");
/* harmony import */ var _icon_x_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./icon--x.svg */ "./src/components/filter/icon--x.svg");
/* harmony import */ var _filter_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./filter.css */ "./src/components/filter/filter.css");






const FilterComponent = props => {
  const {
    className,
    onChange,
    onClear,
    placeholderText,
    filterQuery,
    inputClassName
  } = props;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(className, _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filter, {
      [_filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].isActive]: filterQuery.length > 0
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filterIcon,
    src: _icon_filter_svg__WEBPACK_IMPORTED_MODULE_2__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].filterInput, inputClassName),
    placeholder: placeholderText,
    type: "text",
    value: filterQuery,
    onChange: onChange
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].xIconWrapper,
    onClick: onClear
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _filter_css__WEBPACK_IMPORTED_MODULE_4__["default"].xIcon,
    src: _icon_x_svg__WEBPACK_IMPORTED_MODULE_3__
  })));
};
FilterComponent.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  filterQuery: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  inputClassName: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
  onChange: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
  onClear: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().func),
  placeholderText: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)
};
FilterComponent.defaultProps = {
  placeholderText: 'Search'
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FilterComponent);

/***/ }),

/***/ "./src/components/library-item/library-item.jsx":
/*!******************************************************!*\
  !*** ./src/components/library-item/library-item.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   libraryItemPresentationPropTypes: () => (/* binding */ libraryItemPresentationPropTypes)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _containers_play_button_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/play-button.jsx */ "./src/containers/play-button.jsx");
/* harmony import */ var _library_item_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./library-item.css */ "./src/components/library-item/library-item.css");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _bluetooth_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./bluetooth.svg */ "./src/components/library-item/bluetooth.svg");
/* harmony import */ var _internet_connection_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./internet-connection.svg */ "./src/components/library-item/internet-connection.svg");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }











/* eslint-disable react/prefer-stateless-function */
class LibraryItemComponent extends react__WEBPACK_IMPORTED_MODULE_1__.PureComponent {
  render() {
    const crop = this.props.thumbnailCrop;
    const thumbnailStyle = this.props.hardwareThumbnails && crop ? {
      '--sardu-block-thumbnail-crop': crop.inset,
      '--sardu-block-thumbnail-ratio': crop.ratio
    } : undefined;
    return this.props.featured ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItem, _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredItem, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareCard]: this.props.hardwareThumbnails
      }, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].disabled]: this.props.disabled
      }, this.props.hidden ? _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hidden : null),
      role: this.props.hardwareThumbnails || this.props.tooltip ? 'button' : undefined,
      "data-extension-id": this.props.extensionId,
      "data-sardu-block-preserve-artwork": "true",
      "data-tip": this.props.tooltip,
      "data-for": this.props.tooltipId,
      "aria-describedby": this.props.tooltip ? this.props.tooltipId : undefined,
      tabIndex: this.props.hardwareThumbnails || this.props.tooltip ? 0 : undefined,
      "aria-disabled": this.props.hardwareThumbnails || this.props.tooltip ? this.props.disabled : undefined,
      onKeyPress: this.props.hardwareThumbnails || this.props.tooltip ? this.props.onKeyPress : undefined,
      onFocus: event => {
        this.props.onFocus(event);
        if (this.props.tooltip) react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].show(event.currentTarget);
      },
      onBlur: event => {
        this.props.onBlur(event);
        if (this.props.tooltip) react_tooltip__WEBPACK_IMPORTED_MODULE_2__["default"].hide();
      },
      onClick: this.props.onClick
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredImageContainer
    }, this.props.disabled && this.props.showDisabledLabel !== false ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].comingSoonText
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Coming Soon",
      id: "gui.extensionLibrary.comingSoon"
    })) : null, this.props.hardwareThumbnails && !this.props.iconURL ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      id: "gui.sardu.hardwareImagePending",
      defaultMessage: "Image to be added"
    })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredImage, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareFeaturedImage]: this.props.hardwareThumbnails
      }),
      src: this.props.iconURL,
      style: thumbnailStyle
    })), this.props.insetIconURL ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemInsetImageContainer
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemInsetImage,
      src: this.props.insetIconURL
    })) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: this.props.extensionId ? classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionText, _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredText) : _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredText
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemName
    }, this.props.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("br", null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredDescription
    }, this.props.description)), this.props.bluetoothRequired || this.props.internetConnectionRequired || this.props.collaborator || this.props.manufacturer ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadata
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionRequirement
    }, this.props.bluetoothRequired || this.props.internetConnectionRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Requires",
      id: "gui.extensionLibrary.requires"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadataDetail
    }, this.props.bluetoothRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      src: _bluetooth_svg__WEBPACK_IMPORTED_MODULE_7__
    }) : null, this.props.internetConnectionRequired ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      src: _internet_connection_svg__WEBPACK_IMPORTED_MODULE_8__
    }) : null)) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionCollaboration
    }, this.props.collaborator || this.props.manufacturer ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, this.props.collaborator ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Collaboration with",
      id: "gui.extensionLibrary.collaboration"
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      id: "gui.sardu.externalExtension.developedBy",
      defaultMessage: "Developed by"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].featuredExtensionMetadataDetail
    }, this.props.collaborator || this.props.manufacturer)) : null)) : null) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItem, {
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hardwareCard]: this.props.hardwareThumbnails,
        [_library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].hidden]: this.props.hidden
      }),
      role: "button",
      "data-sardu-block-preserve-artwork": "true",
      "data-tip": this.props.tooltip,
      "data-for": this.props.tooltipId,
      "aria-describedby": this.props.tooltip ? this.props.tooltipId : undefined,
      tabIndex: "0",
      onBlur: this.props.onBlur,
      onClick: this.props.onClick,
      onFocus: this.props.onFocus,
      onKeyPress: this.props.onKeyPress,
      onMouseEnter: this.props.showPlayButton ? null : this.props.onMouseEnter,
      onMouseLeave: this.props.showPlayButton ? null : this.props.onMouseLeave
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImageContainerWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImageContainer,
      onMouseEnter: this.props.showPlayButton ? this.props.onMouseEnter : null,
      onMouseLeave: this.props.showPlayButton ? this.props.onMouseLeave : null
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemImage,
      src: this.props.iconURL,
      style: thumbnailStyle
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
      className: _library_item_css__WEBPACK_IMPORTED_MODULE_5__["default"].libraryItemName
    }, this.props.name), this.props.showPlayButton ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_containers_play_button_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      isPlaying: this.props.isPlaying,
      onPlay: this.props.onPlay,
      onStop: this.props.onStop
    }) : null);
  }
}
/* eslint-enable react/prefer-stateless-function */

const libraryItemPresentationPropTypes = {
  tooltip: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  tooltipId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  thumbnailCrop: prop_types__WEBPACK_IMPORTED_MODULE_9___default().shape({
    inset: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
    ratio: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired
  }),
  bluetoothRequired: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  collaborator: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  manufacturer: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node),
  description: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_9___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node)]),
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  featured: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  hardwareThumbnails: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  showDisabledLabel: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  hidden: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  insetIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  internetConnectionRequired: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool),
  name: prop_types__WEBPACK_IMPORTED_MODULE_9___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_9___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_9___default().node)]),
  showPlayButton: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().bool)
};
LibraryItemComponent.propTypes = _objectSpread(_objectSpread({}, libraryItemPresentationPropTypes), {}, {
  iconURL: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string),
  onBlur: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onFocus: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onKeyPress: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired,
  onStop: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired
});
LibraryItemComponent.defaultProps = {
  disabled: false,
  showPlayButton: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LibraryItemComponent);

/***/ }),

/***/ "./src/components/library/library.jsx":
/*!********************************************!*\
  !*** ./src/components/library/library.jsx ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LibraryComponent: () => (/* binding */ LibraryComponent),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _catalog_bar_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./catalog-bar.jsx */ "./src/components/library/catalog-bar.jsx");
/* harmony import */ var _containers_library_item_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../containers/library-item.jsx */ "./src/containers/library-item.jsx");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _divider_divider_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _filter_filter_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../filter/filter.jsx */ "./src/components/filter/filter.jsx");
/* harmony import */ var _containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../containers/tag-button.jsx */ "./src/containers/tag-button.jsx");
/* harmony import */ var _spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _resource_trash_icon_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./resource-trash-icon.jsx */ "./src/components/library/resource-trash-icon.jsx");
/* harmony import */ var _resource_download_icon_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./resource-download-icon.jsx */ "./src/components/library/resource-download-icon.jsx");
/* harmony import */ var _lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/sardu-block-download-window */ "./src/lib/sardu-block-download-window.js");
/* harmony import */ var _lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/libraries/decks/metadata */ "./src/lib/libraries/decks/metadata.js");
/* harmony import */ var _library_css__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./library.css */ "./src/components/library/library.css");
/* harmony import */ var _menu_bar_icon_edit_svg__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../menu-bar/icon--edit.svg */ "./src/components/menu-bar/icon--edit.svg");
/* harmony import */ var _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-tooltips */ "./src/lib/sardu-block-hardware-tooltips.js");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }





















const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  filterPlaceholder: {
    "id": "gui.library.filterPlaceholder",
    "defaultMessage": "Search"
  },
  allTag: {
    "id": "gui.library.allTag",
    "defaultMessage": "All"
  },
  // Strings here need to be defined statically
  // https://formatjs.io/docs/getting-started/message-declaration/#pre-declaring-using-definemessage-for-later-consumption-less-recommended
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.gettingStarted]: {
    "id": "gui.library.gettingStarted",
    "defaultMessage": "Getting Started"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.basics]: {
    "id": "gui.library.basics",
    "defaultMessage": "Basics"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.intermediate]: {
    "id": "gui.library.intermediate",
    "defaultMessage": "Intermediate"
  },
  [_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES.prompts]: {
    "id": "gui.library.prompts",
    "defaultMessage": "Prompts"
  }
});
const ALL_TAG = {
  tag: 'all',
  intlLabel: messages.allTag
};
const tagListPrefix = [ALL_TAG];
class LibraryComponent extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleClose', 'handleTooltipKeyDown', 'handleFilterChange', 'handleFilterClear', 'handleMouseEnter', 'handleMouseLeave', 'handlePlayingEnd', 'handleSelect', 'handleTagClick', 'setFilteredDataRef']);
    this.state = {
      playingItem: null,
      filterQuery: '',
      selectedCategoryTag: '',
      selectedTag: ALL_TAG.tag,
      loaded: Boolean(props.hardwareThumbnails)
    };
  }
  componentDidMount() {
    if (this.state.loaded) {
      (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.focusDownloadCard)(this.filteredDataRef);
    } else {
      // Allow large media libraries to show the spinner before rendering their contents.
      this.loadTimer = setTimeout(() => this.setState({
        loaded: true
      }));
    }
    if (this.props.setStopHandler) this.props.setStopHandler(this.handlePlayingEnd);
    if (this.props.hardwareThumbnails || this.props.briefTooltips) window.addEventListener('keydown', this.handleTooltipKeyDown);
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.filterQuery !== this.state.filterQuery || prevState.selectedCategoryTag !== this.state.selectedCategoryTag || prevState.selectedTag !== this.state.selectedTag) {
      this.scrollToTop();
    }
    if (this.props.hardwareThumbnails || this.props.briefTooltips) {
      react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
      react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].rebuild();
    }
    if (this.state.loaded) (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.focusDownloadCard)(this.filteredDataRef);
  }
  componentWillUnmount() {
    clearTimeout(this.loadTimer);
    if (this.props.hardwareThumbnails || this.props.briefTooltips) react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
    window.removeEventListener('keydown', this.handleTooltipKeyDown);
  }
  handleTooltipKeyDown(event) {
    if (event.key === 'Escape') react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide();
  }
  handleSelect(id) {
    const item = this.getFilteredData().find(entry => this.constructKey(entry) === id);
    if (item.disabled) return;
    if (!this.props.onItemRemove) this.handleClose();
    return this.props.onItemSelected(item);
  }
  handleClose() {
    this.props.onRequestClose();
  }
  handleTagClick(tag) {
    if (this.state.playingItem === null) {
      this.setState({
        filterQuery: '',
        selectedTag: tag.toLowerCase()
      });
    } else {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === this.state.playingItem));
      this.setState({
        filterQuery: '',
        playingItem: null,
        selectedTag: tag.toLowerCase()
      });
    }
  }
  handleMouseEnter(id) {
    // don't restart if mouse over already playing item
    if (this.props.onItemMouseEnter && this.state.playingItem !== id) {
      this.props.onItemMouseEnter(this.getFilteredData().find(item => this.constructKey(item) === id));
      this.setState({
        playingItem: id
      });
    }
  }
  handleMouseLeave(id) {
    if (this.props.onItemMouseLeave) {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === id));
      this.setState({
        playingItem: null
      });
    }
  }
  handlePlayingEnd() {
    if (this.state.playingItem !== null) {
      this.setState({
        playingItem: null
      });
    }
  }
  handleFilterChange(event) {
    if (this.state.playingItem === null) {
      this.setState({
        filterQuery: event.target.value,
        selectedTag: ALL_TAG.tag
      });
    } else {
      this.props.onItemMouseLeave(this.getFilteredData().find(item => this.constructKey(item) === this.state.playingItem));
      this.setState({
        filterQuery: event.target.value,
        playingItem: null,
        selectedTag: ALL_TAG.tag
      });
    }
  }
  handleFilterClear() {
    this.setState({
      filterQuery: ''
    });
  }
  getFilteredData() {
    const {
      selectedCategoryTag
    } = this.state;
    const data = selectedCategoryTag ? this.props.data.filter(item => {
      var _item$categoryTags;
      return (_item$categoryTags = item.categoryTags) === null || _item$categoryTags === void 0 ? void 0 : _item$categoryTags.includes(selectedCategoryTag);
    }) : this.props.data;
    if (this.state.selectedTag === ALL_TAG.tag) {
      if (!this.state.filterQuery) return data;
      return data.filter(dataItem => (dataItem.tags || []
      // Second argument to map sets `this`
      ).map(String.prototype.toLowerCase.call, String.prototype.toLowerCase).concat(dataItem.name ? (typeof dataItem.name === 'string' ?
      // Use the name if it is a string, else use formatMessage to get the translated name
      dataItem.name : this.props.intl.formatMessage(dataItem.name.props)).toLowerCase() : null).join('\n') // unlikely to partially match newlines
      .indexOf(this.state.filterQuery.toLowerCase()) !== -1);
    }
    return data.filter(dataItem => dataItem.tags && dataItem.tags.map(String.prototype.toLowerCase.call, String.prototype.toLowerCase).indexOf(this.state.selectedTag) !== -1);
  }
  constructKey(data) {
    if (data.catalogId) return "sarduBlockProduct-".concat(data.catalogId);
    if (this.props.id === 'extensionLibrary' && data.extensionId) return data.extensionId;
    return typeof data.name === 'string' ? data.name : data.rawURL;
  }
  scrollToTop() {
    this.filteredDataRef.scrollTop = 0;
  }
  setFilteredDataRef(ref) {
    this.filteredDataRef = ref;
  }
  renderElement(data) {
    const key = this.constructKey(data);
    const onContextMenu = this.props.onItemContextAction && !data.disabled ? event => {
      if (this.props.onItemContextAction(data) === false) return;
      event.preventDefault();
      event.stopPropagation();
    } : undefined;
    const item = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_library_item_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      bluetoothRequired: data.bluetoothRequired,
      collaborator: data.collaborator,
      manufacturer: this.props.id === 'extensionLibrary' || data.extensionId === 'microbitMore' ? data.manufacturer : undefined,
      description: data.resourceVersion ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, data.description, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].resourceVersion
      }, data.resourceVersion.text, data.resourceVersion.open ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
        type: "button",
        onKeyPress: event => event.stopPropagation(),
        onClick: event => {
          event.stopPropagation();
          data.resourceVersion.open();
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
        id: "gui.sardu.inventory.details",
        defaultMessage: "Resource details"
      })) : null)) : data.description,
      disabled: data.disabled,
      extensionId: data.extensionId,
      featured: data.featured,
      hardwareThumbnails: this.props.hardwareThumbnails,
      thumbnailCrop: data.thumbnailCrop,
      tooltip: this.props.briefTooltips ? (0,_lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.briefLibraryTooltip)(data, this.props.intl) : this.props.hardwareThumbnails ? (0,_lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.hardwareLibraryTooltip)(data, this.props.intl, this.props.hardwareProducts) : undefined,
      tooltipId: this.props.hardwareThumbnails || this.props.briefTooltips ? "sardu-block-library-".concat(this.props.id) : undefined,
      showDisabledLabel: data.showDisabledLabel,
      hidden: data.hidden,
      iconMd5: data.costumes ? data.costumes[0].md5ext : data.md5ext,
      iconRawURL: data.rawURL,
      icons: data.costumes,
      id: key,
      insetIconURL: data.insetIconURL,
      internetConnectionRequired: data.internetConnectionRequired,
      isPlaying: this.state.playingItem === key,
      key: key,
      name: data.name,
      showPlayButton: this.props.showPlayButton,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onSelect: this.handleSelect
    });
    const isOriginalProduct = data.isBuiltinOriginal || data.originalCardKey && !data.copyOf;
    const canView = this.props.onProductView && (data.familyId || data.catalogId || data.presetId || data.robotId);
    const removal = data.resourceDownload ? null : data.resourceRemoval;
    const resourceAction = data.resourceDownload || removal;
    const resources = data.resourceStatus ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceFooter
    }, data.resourceStatus, resourceAction ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      type: "button",
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceDownload,
      "aria-label": resourceAction.tooltip,
      "aria-disabled": resourceAction.busy,
      onClick: event => {
        event.stopPropagation();
        if (resourceAction.busy) return;
        const card = event.currentTarget.closest(".".concat(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem));
        const clearOrigin = data.resourceDownload && card ? (0,_lib_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_15__.rememberDownloadOrigin)(card) : null;
        const operation = resourceAction.onClick();
        if (clearOrigin && operation !== null && operation !== void 0 && operation.then) void operation.then(clearOrigin, clearOrigin);
      }
    }, removal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_resource_trash_icon_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_resource_download_icon_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResourceDownloadTooltip,
      role: "tooltip"
    }, resourceAction.tooltip)) : null) : null;
    const resourceClasses = {
      [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareResources]: Boolean(resources)
    };
    if ((data.familyId || data.catalogId) && this.props.onProductDelete || canView) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: key,
      "data-sardu-download-card": key,
      onContextMenu: onContextMenu,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productItem, resourceClasses, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareSelected]: Boolean(data.familyId)
      })
    }, item, resources, data.familyId && this.props.onItemRemove ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareRemove,
      type: "button",
      title: this.props.removeItemLabel,
      "aria-label": this.props.removeItemLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onItemRemove(data);
      }
    }, "\xD7") : null, data.customized ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productCustomized
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      id: "gui.sardu.products.customized",
      defaultMessage: "Customized"
    })) : null, this.props.onProductEdit && (data.familyId || data.catalogId && !isOriginalProduct) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productEdit,
      type: "button",
      title: this.props.productEditLabel(data),
      "aria-label": this.props.productEditLabel(data),
      onClick: event => {
        event.stopPropagation();
        this.props.onProductEdit(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      alt: "",
      src: _menu_bar_icon_edit_svg__WEBPACK_IMPORTED_MODULE_18__
    })) : null, data.catalogId && !isOriginalProduct ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productDelete,
      type: "button",
      title: this.props.deleteProductLabel,
      "aria-label": this.props.deleteProductLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onProductDelete(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"
    }))) : null, canView ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].productView,
      type: "button",
      title: this.props.viewProductLabel,
      "aria-label": this.props.viewProductLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onProductView(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      width: "18",
      height: "18",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "2.5"
    }))) : null);
    if (!this.props.onItemRemove && !onContextMenu && !resources) return item;
    const selected = this.props.selectedItemId === key || (this.props.selectedItemIds || []).includes(key);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: key,
      "data-sardu-download-card": key,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareItem, resourceClasses, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareSelected]: selected
      }),
      onContextMenu: onContextMenu
    }, item, resources, data.favoriteLabel && this.props.onItemFavorite ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      type: "button",
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].extensionFavorite, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].extensionFavoriteSelected]: data.favorite
      }),
      "aria-pressed": Boolean(data.favorite),
      "aria-label": data.favoriteLabel,
      title: data.favoriteLabel,
      onClick: event => {
        event.stopPropagation();
        this.props.onItemFavorite(data);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("svg", {
      viewBox: "0 0 24 24",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("path", {
      d: "M12 2.5 15 8.6 21.7 9.6 16.9 14.3 18 21 12 17.8 6 21 7.1 14.3 2.3 9.6 9 8.6Z"
    }))) : null, selected && this.props.onItemRemove ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareRemove,
      "aria-label": data.removeItemLabel || this.props.removeItemLabel,
      title: data.removeItemLabel || this.props.removeItemLabel,
      type: "button",
      onClick: event => {
        event.stopPropagation();
        this.props.onItemRemove(data);
      }
    }, "\xD7") : null);
  }
  renderData(data) {
    if (this.state.selectedTag !== ALL_TAG.tag || !this.props.withCategories) {
      return data.map(item => this.renderElement(item));
    }
    const dataByCategory = Object.groupBy(data, el => el.category);
    const categoriesOrder = this.props.categoryOrder || Object.values(_lib_libraries_decks_metadata__WEBPACK_IMPORTED_MODULE_16__.CATEGORIES);
    return Object.entries(dataByCategory).sort((_ref, _ref2) => {
      let [key1] = _ref;
      let [key2] = _ref2;
      return categoriesOrder.indexOf(key1) - categoriesOrder.indexOf(key2);
    }).map(_ref3 => {
      var _this$props$categoryL;
      let [key, values] = _ref3;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
        key: key,
        className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategory, this.props.categoryClassName),
        style: this.props.id === 'sarduBlockAIOLibrary' ? {
          '--aio-group-size': values.length
        } : undefined
      }, key === 'undefined' ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategoryTitle
      }, ((_this$props$categoryL = this.props.categoryLabels) === null || _this$props$categoryL === void 0 ? void 0 : _this$props$categoryL[key]) || this.props.intl.formatMessage((this.props.categoryMessages || messages)[key])), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
        className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryCategoryItems
      }, values.map(item => this.renderElement(item))));
    });
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
      fullScreen: true,
      contentLabel: this.props.title,
      id: this.props.id,
      onRequestClose: this.handleClose
    }, (this.props.filterable || this.props.tags || this.props.headerAction) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBar
    }, this.props.filterable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_filter_filter_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filter),
      filterQuery: this.state.filterQuery,
      inputClassName: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterInput,
      placeholderText: this.props.intl.formatMessage(messages.filterPlaceholder),
      onChange: this.handleFilterChange,
      onClear: this.handleFilterClear
    }), this.props.categoryFilter ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("select", {
      "aria-label": this.props.categoryFilter.label,
      title: this.props.categoryFilter.label,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].categoryFilter),
      value: this.state.selectedCategoryTag,
      onChange: event => this.setState({
        selectedCategoryTag: event.target.value
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("option", {
      value: ""
    }, this.props.categoryFilter.all), this.props.categoryFilter.options.map(_ref4 => {
      let {
        value,
        label
      } = _ref4;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("option", {
        key: value,
        value: value
      }, label);
    })) : null, this.props.filterable && this.props.tags && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].divider)
    }), this.props.tags && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].tagWrapper
    }, tagListPrefix.concat(this.props.tags).map((tagProps, id) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], _extends({
      active: this.state.selectedTag === tagProps.tag.toLowerCase(),
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].filterBarItem, _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].tagButton, tagProps.className),
      key: "tag-button-".concat(id),
      onClick: this.handleTagClick
    }, tagProps)))), this.props.headerAction, this.props.statusMessage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      role: "status",
      "aria-live": "polite"
    }, this.props.statusMessage) : null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].libraryScrollGrid, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].withFilterBar]: this.props.filterable || this.props.tags || this.props.headerAction
      }),
      ref: this.setFilteredDataRef,
      "data-sardu-block-library": this.props.id,
      "data-sardu-hardware-catalog": this.props.hardwareThumbnails ? '' : undefined,
      onScroll: this.props.hardwareThumbnails || this.props.briefTooltips ? () => react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"].hide() : undefined
    }, this.state.loaded ? this.getFilteredData().length ? this.renderData(this.getFilteredData()) : this.props.emptyMessage : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _library_css__WEBPACK_IMPORTED_MODULE_17__["default"].spinnerWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
      large: true,
      level: "primary"
    }))), this.props.hardwareThumbnails || this.props.briefTooltips ? /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_3__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tooltip__WEBPACK_IMPORTED_MODULE_4__["default"], {
      id: "sardu-block-library-".concat(this.props.id),
      effect: "solid",
      place: "bottom",
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].hardwareTooltip, {
        [_library_css__WEBPACK_IMPORTED_MODULE_17__["default"].catalogTooltip]: this.props.briefTooltips
      }),
      clickable: this.props.briefTooltips,
      overridePosition: this.props.briefTooltips ? _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_19__.catalogTooltipPosition : undefined,
      getContent: text => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", null, text)
    }), document.body) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_catalog_bar_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      id: this.props.id,
      onClose: this.handleClose
    }));
  }
}
LibraryComponent.propTypes = {
  hardwareProducts: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().array),
  onItemContextAction: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductDelete: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductEdit: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductView: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  viewProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  productEditLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onProductDisconnect: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  productConnected: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  deleteProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  disconnectProductLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  headerAction: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node),
  emptyMessage: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node),
  categoryOrder: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  categoryMessages: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().object),
  categoryLabels: prop_types__WEBPACK_IMPORTED_MODULE_20___default().objectOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  categoryClassName: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  categoryFilter: prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
    label: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
    all: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
    options: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
      value: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
      label: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired
    })).isRequired
  }),
  selectedItemId: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  selectedItemIds: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)),
  removeItemLabel: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  onItemRemove: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemFavorite: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  hardwareThumbnails: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  briefTooltips: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  statusMessage: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
  data: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(/* eslint-disable react/no-unused-prop-types, lines-around-comment */
  // An item in the library
  prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape({
    // @todo remove md5/rawURL prop from library, refactor to use storage
    md5: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string),
    name: prop_types__WEBPACK_IMPORTED_MODULE_20___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_20___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_20___default().node)]),
    rawURL: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string)
  })
  /* eslint-enable react/no-unused-prop-types, lines-around-comment */),
  filterable: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  withCategories: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape.isRequired,
  onItemMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onItemSelected: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  setStopHandler: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().func),
  showPlayButton: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().bool),
  tags: prop_types__WEBPACK_IMPORTED_MODULE_20___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_20___default().shape(_containers_tag_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"].propTypes)),
  title: (prop_types__WEBPACK_IMPORTED_MODULE_20___default().string).isRequired
};
LibraryComponent.defaultProps = {
  filterable: true,
  showPlayButton: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)(LibraryComponent));


/***/ }),

/***/ "./src/components/library/resource-trash-icon.jsx":
/*!********************************************************!*\
  !*** ./src/components/library/resource-trash-icon.jsx ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const ResourceTrashIcon = () => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
  d: "M4 7h16M9 7V4h6v3m2 0-1 13H8L7 7m3 4v5m4-5v5"
}));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ResourceTrashIcon);

/***/ }),

/***/ "./src/components/play-button/play-button.jsx":
/*!****************************************************!*\
  !*** ./src/components/play-button/play-button.jsx ***!
  \****************************************************/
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
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _play_button_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./play-button.css */ "./src/components/play-button/play-button.css");
/* harmony import */ var _icon_play_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./icon--play.svg */ "./src/components/play-button/icon--play.svg");
/* harmony import */ var _icon_stop_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icon--stop.svg */ "./src/components/play-button/icon--stop.svg");
const _excluded = ["className", "intl", "isPlaying", "onClick", "onMouseDown", "onMouseEnter", "onMouseLeave", "setButtonRef"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }







const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  play: {
    "id": "gui.playButton.play",
    "defaultMessage": "Play"
  },
  stop: {
    "id": "gui.playButton.stop",
    "defaultMessage": "Stop"
  }
});
const PlayButtonComponent = _ref => {
  let {
      className,
      intl,
      isPlaying,
      onClick,
      onMouseDown,
      onMouseEnter,
      onMouseLeave,
      setButtonRef
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  const label = isPlaying ? intl.formatMessage(messages.stop) : intl.formatMessage(messages.play);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", _extends({
    "aria-label": label,
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playButton, className, {
      [_play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playing]: isPlaying
    }),
    onClick: onClick,
    onMouseDown: onMouseDown,
    onMouseEnter: onMouseEnter,
    onMouseLeave: onMouseLeave,
    ref: setButtonRef
  }, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _play_button_css__WEBPACK_IMPORTED_MODULE_3__["default"].playIcon,
    draggable: false,
    src: isPlaying ? _icon_stop_svg__WEBPACK_IMPORTED_MODULE_5__ : _icon_play_svg__WEBPACK_IMPORTED_MODULE_4__
  }));
};
PlayButtonComponent.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape,
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool).isRequired,
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  setButtonRef: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(PlayButtonComponent));

/***/ }),

/***/ "./src/components/tag-button/tag-button.jsx":
/*!**************************************************!*\
  !*** ./src/components/tag-button/tag-button.jsx ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _tag_button_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./tag-button.css */ "./src/components/tag-button/tag-button.css");
const _excluded = ["active", "iconClassName", "className", "tag", "intlLabel"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }






const TagButtonComponent = _ref => {
  let {
      active,
      iconClassName,
      className,
      tag,
      // eslint-disable-line no-unused-vars
      intlLabel
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_button_button_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], _extends({
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagButton, className, {
      [_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].active]: active
    }),
    iconClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagButtonIcon, iconClassName)
  }, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _tag_button_css__WEBPACK_IMPORTED_MODULE_4__["default"].tagLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, intlLabel)));
};
TagButtonComponent.propTypes = _objectSpread(_objectSpread({}, _button_button_jsx__WEBPACK_IMPORTED_MODULE_3__["default"].propTypes), {}, {
  active: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().bool),
  intlLabel: prop_types__WEBPACK_IMPORTED_MODULE_5___default().shape({
    defaultMessage: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
    description: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string),
    id: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string)
  }).isRequired,
  tag: (prop_types__WEBPACK_IMPORTED_MODULE_5___default().string).isRequired
});
TagButtonComponent.defaultProps = {
  active: false
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TagButtonComponent);

/***/ }),

/***/ "./src/containers/library-item.jsx":
/*!*****************************************!*\
  !*** ./src/containers/library-item.jsx ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _lib_default_project_mangone_costumes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../lib/default-project/mangone-costumes */ "./src/lib/default-project/mangone-costumes.js");
/* harmony import */ var _lib_libraries_sardegna_backdrops__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../lib/libraries/sardegna-backdrops */ "./src/lib/libraries/sardegna-backdrops.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/library-item/library-item.jsx */ "./src/components/library-item/library-item.jsx");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }







class LibraryItem extends react__WEBPACK_IMPORTED_MODULE_3__.PureComponent {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleBlur', 'handleClick', 'handleFocus', 'handleKeyPress', 'handleMouseEnter', 'handleMouseLeave', 'handlePlay', 'handleStop', 'rotateIcon', 'startRotatingIcons', 'stopRotatingIcons']);
    this.state = {
      iconIndex: 0,
      isRotatingIcon: false
    };
  }
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }
  handleBlur(id) {
    this.handleMouseLeave(id);
  }
  handleClick(e) {
    if (!this.props.disabled) {
      this.props.onSelect(this.props.id);
    }
    e.preventDefault();
  }
  handleFocus(id) {
    if (!this.props.showPlayButton) {
      this.handleMouseEnter(id);
    }
  }
  handleKeyPress(e) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.props.onSelect(this.props.id);
    }
  }
  handleMouseEnter() {
    // only show hover effects on the item if not showing a play button
    if (!this.props.showPlayButton) {
      this.props.onMouseEnter(this.props.id);
      if (this.props.icons && this.props.icons.length) {
        this.stopRotatingIcons();
        this.setState({
          isRotatingIcon: true
        }, this.startRotatingIcons);
      }
    }
  }
  handleMouseLeave() {
    // only show hover effects on the item if not showing a play button
    if (!this.props.showPlayButton) {
      this.props.onMouseLeave(this.props.id);
      if (this.props.icons && this.props.icons.length) {
        this.setState({
          isRotatingIcon: false
        }, this.stopRotatingIcons);
      }
    }
  }
  handlePlay() {
    this.props.onMouseEnter(this.props.id);
  }
  handleStop() {
    this.props.onMouseLeave(this.props.id);
  }
  startRotatingIcons() {
    this.rotateIcon();
    this.intervalId = setInterval(this.rotateIcon, 300);
  }
  stopRotatingIcons() {
    if (this.intervalId) {
      this.intervalId = clearInterval(this.intervalId);
    }
  }
  rotateIcon() {
    const nextIconIndex = (this.state.iconIndex + 1) % this.props.icons.length;
    this.setState({
      iconIndex: nextIconIndex
    });
  }
  curIconMd5() {
    const iconMd5Prop = this.props.iconMd5;
    if (this.props.icons && this.state.isRotatingIcon && this.state.iconIndex < this.props.icons.length) {
      const icon = this.props.icons[this.state.iconIndex] || {};
      return icon.md5ext ||
      // 3.0 library format
      icon.baseLayerMD5 ||
      // 2.0 library format, TODO GH-5084
      iconMd5Prop;
    }
    return iconMd5Prop;
  }
  render() {
    const iconMd5 = this.curIconMd5();
    const iconURL = iconMd5 ? (0,_lib_libraries_sardegna_backdrops__WEBPACK_IMPORTED_MODULE_2__.sardegnaPreview)(iconMd5) || (0,_lib_default_project_mangone_costumes__WEBPACK_IMPORTED_MODULE_1__.mangonePreview)(iconMd5) || "https://cdn.assets.scratch.mit.edu/internalapi/asset/".concat(iconMd5, "/get/") : this.props.iconRawURL;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      bluetoothRequired: this.props.bluetoothRequired,
      collaborator: this.props.collaborator,
      description: this.props.description,
      disabled: this.props.disabled,
      extensionId: this.props.extensionId,
      featured: this.props.featured,
      hardwareThumbnails: this.props.hardwareThumbnails,
      thumbnailCrop: this.props.thumbnailCrop,
      tooltip: this.props.tooltip,
      tooltipId: this.props.tooltipId,
      showDisabledLabel: this.props.showDisabledLabel,
      hidden: this.props.hidden,
      iconURL: iconURL,
      icons: this.props.icons,
      id: this.props.id,
      insetIconURL: this.props.insetIconURL,
      internetConnectionRequired: this.props.internetConnectionRequired,
      isPlaying: this.props.isPlaying,
      manufacturer: this.props.manufacturer,
      name: this.props.name,
      showPlayButton: this.props.showPlayButton,
      onBlur: this.handleBlur,
      onClick: this.handleClick,
      onFocus: this.handleFocus,
      onKeyPress: this.handleKeyPress,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onPlay: this.handlePlay,
      onStop: this.handleStop
    });
  }
}
LibraryItem.propTypes = _objectSpread(_objectSpread({}, _components_library_item_library_item_jsx__WEBPACK_IMPORTED_MODULE_5__.libraryItemPresentationPropTypes), {}, {
  iconMd5: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  iconRawURL: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  icons: prop_types__WEBPACK_IMPORTED_MODULE_6___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_6___default().shape({
    baseLayerMD5: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
    // 2.0 library format, TODO GH-5084
    md5ext: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string) // 3.0 library format
  })),
  id: prop_types__WEBPACK_IMPORTED_MODULE_6___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_6___default().number), (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string)]).isRequired,
  onMouseEnter: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onMouseLeave: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onSelect: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)(LibraryItem));

/***/ }),

/***/ "./src/containers/play-button.jsx":
/*!****************************************!*\
  !*** ./src/containers/play-button.jsx ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_play_button_play_button_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/play-button/play-button.jsx */ "./src/components/play-button/play-button.jsx");




class PlayButton extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleClick', 'handleMouseDown', 'handleMouseEnter', 'handleMouseLeave', 'handleTouchStart', 'setButtonRef']);
    this.state = {
      touchStarted: false
    };
  }
  getDerivedStateFromProps(props, state) {
    // if touchStarted is true and it's not playing, the sound must have ended.
    // reset the touchStarted state to allow the sound to be replayed
    if (state.touchStarted && !props.isPlaying) {
      return {
        touchStarted: false
      };
    }
    return null; // nothing changed
  }
  componentDidMount() {
    // Touch start
    this.buttonRef.addEventListener('touchstart', this.handleTouchStart);
  }
  componentWillUnmount() {
    this.buttonRef.removeEventListener('touchstart', this.handleTouchStart);
  }
  handleClick(e) {
    //  stop the click from propagating out of the button
    e.stopPropagation();
  }
  handleMouseDown(e) {
    // prevent default (focus) on mouseDown
    e.preventDefault();
    if (this.props.isPlaying) {
      // stop sound and reset touch state
      this.props.onStop();
      if (this.state.touchstarted) this.setState({
        touchStarted: false
      });
    } else {
      this.props.onPlay();
      if (this.state.touchstarted) {
        // started on touch, but now clicked mouse
        this.setState({
          touchStarted: false
        });
      }
    }
  }
  handleTouchStart(e) {
    if (this.props.isPlaying) {
      // If playing, stop sound, and reset touch state
      e.preventDefault();
      this.setState({
        touchStarted: false
      });
      this.props.onStop();
    } else {
      // otherwise start playing, and set touch state
      e.preventDefault();
      this.setState({
        touchStarted: true
      });
      this.props.onPlay();
    }
  }
  handleMouseEnter(e) {
    // start the sound if it's not already playing
    e.preventDefault();
    if (!this.props.isPlaying) {
      this.props.onPlay();
    }
  }
  handleMouseLeave() {
    // stop the sound unless it was started by touch
    if (this.props.isPlaying && !this.state.touchstarted) {
      this.props.onStop();
    }
  }
  setButtonRef(ref) {
    this.buttonRef = ref;
  }
  render() {
    const {
      className,
      isPlaying,
      onPlay,
      // eslint-disable-line no-unused-vars
      onStop // eslint-disable-line no-unused-vars
    } = this.props;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_play_button_play_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      className: className,
      isPlaying: isPlaying,
      onClick: this.handleClick,
      onMouseDown: this.handleMouseDown,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      setButtonRef: this.setButtonRef
    });
  }
}
PlayButton.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  isPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired,
  onStop: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PlayButton);

/***/ }),

/***/ "./src/containers/sound-library.jsx":
/*!******************************************!*\
  !*** ./src/containers/sound-library.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var scratch_audio__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! scratch-audio */ "./node_modules/scratch-audio/src/index.js");
/* harmony import */ var scratch_audio__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(scratch_audio__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_library_library_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/library/library.jsx */ "./src/components/library/library.jsx");
/* harmony import */ var _components_library_item_lib_icon_sound_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/library-item/lib-icon--sound.svg */ "./src/components/library-item/lib-icon--sound.svg");
/* harmony import */ var _components_library_item_lib_icon_sound_rtl_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/library-item/lib-icon--sound-rtl.svg */ "./src/components/library-item/lib-icon--sound-rtl.svg");
/* harmony import */ var _lib_libraries_sounds_json__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/libraries/sounds.json */ "./src/lib/libraries/sounds.json");
/* harmony import */ var _lib_libraries_sound_tags__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/libraries/sound-tags */ "./src/lib/libraries/sound-tags.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
const _excluded = ["md5ext"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }












const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  libraryTitle: {
    "id": "gui.soundLibrary.chooseASound",
    "defaultMessage": "Choose a Sound"
  }
});
class SoundLibrary extends react__WEBPACK_IMPORTED_MODULE_1__.PureComponent {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleItemSelected', 'handleItemMouseEnter', 'handleItemMouseLeave', 'onStop', 'setStopHandler']);

    /**
     * AudioEngine that will decode and play sounds for us.
     * @type {AudioEngine}
     */
    this.audioEngine = null;
    /**
     * A promise for the sound queued to play as soon as it loads and
     * decodes.
     * @type {Promise<SoundPlayer>}
     */
    this.playingSoundPromise = null;

    /**
     * function to call when the sound ends
     */
    this.handleStop = null;
  }
  componentDidMount() {
    this.audioEngine = new (scratch_audio__WEBPACK_IMPORTED_MODULE_4___default())();
    this.playingSoundPromise = null;
  }
  componentWillUnmount() {
    this.stopPlayingSound();
  }
  onStop() {
    if (this.playingSoundPromise !== null) {
      this.playingSoundPromise.then(soundPlayer => soundPlayer && soundPlayer.removeListener('stop', this.onStop));
      if (this.handleStop) this.handleStop();
    }
  }
  setStopHandler(func) {
    this.handleStop = func;
  }
  stopPlayingSound() {
    // Playback is queued, playing, or has played recently and finished
    // normally.
    if (this.playingSoundPromise !== null) {
      // Forcing sound to stop, so stop listening for sound ending:
      this.playingSoundPromise.then(soundPlayer => soundPlayer && soundPlayer.removeListener('stop', this.onStop));
      // Queued playback began playing before this method.
      if (this.playingSoundPromise.isPlaying) {
        // Fetch the player from the promise and stop playback soon.
        this.playingSoundPromise.then(soundPlayer => {
          soundPlayer.stop();
        });
      } else {
        // Fetch the player from the promise and stop immediately. Since
        // the sound is not playing yet, this callback will be called
        // immediately after the sound starts playback. Stopping it
        // immediately will have the effect of no sound being played.
        this.playingSoundPromise.then(soundPlayer => {
          if (soundPlayer) soundPlayer.stopImmediately();
        });
      }
      // No further work should be performed on this promise and its
      // soundPlayer.
      this.playingSoundPromise = null;
    }
  }
  handleItemMouseEnter(soundItem) {
    const md5ext = soundItem._md5;
    const idParts = md5ext.split('.');
    const md5 = idParts[0];
    const vm = this.props.vm;

    // In case enter is called twice without a corresponding leave
    // inbetween, stop the last playback before queueing a new sound.
    this.stopPlayingSound();

    // Save the promise so code to stop the sound may queue the stop
    // instruction after the play instruction.
    this.playingSoundPromise = vm.runtime.storage.load(vm.runtime.storage.AssetType.Sound, md5).then(soundAsset => {
      if (soundAsset) {
        const sound = {
          md5: md5ext,
          name: soundItem.name,
          format: soundItem.format,
          data: soundAsset.data
        };
        return this.audioEngine.decodeSoundPlayer(sound).then(soundPlayer => {
          soundPlayer.connect(this.audioEngine);
          // Play the sound. Playing the sound will always come before a
          // paired stop if the sound must stop early.
          soundPlayer.play();
          soundPlayer.addListener('stop', this.onStop);
          // Set that the sound is playing. This affects the type of stop
          // instruction given if the sound must stop early.
          if (this.playingSoundPromise !== null) {
            this.playingSoundPromise.isPlaying = true;
          }
          return soundPlayer;
        });
      }
    });
  }
  handleItemMouseLeave() {
    this.stopPlayingSound();
  }
  handleItemSelected(soundItem) {
    const vmSound = {
      format: soundItem.format,
      md5: soundItem._md5,
      rate: soundItem.rate,
      sampleCount: soundItem.sampleCount,
      name: soundItem.name
    };
    this.props.vm.addSound(vmSound).then(() => {
      this.props.onNewSound();
    });
  }
  render() {
    // @todo need to use this hack to avoid library using md5 for image
    const soundLibraryThumbnailData = _lib_libraries_sounds_json__WEBPACK_IMPORTED_MODULE_8__.map(sound => {
      const {
          md5ext
        } = sound,
        otherData = _objectWithoutProperties(sound, _excluded);
      return _objectSpread({
        _md5: md5ext,
        rawURL: this.props.isRtl ? _components_library_item_lib_icon_sound_rtl_svg__WEBPACK_IMPORTED_MODULE_7__ : _components_library_item_lib_icon_sound_svg__WEBPACK_IMPORTED_MODULE_6__
      }, otherData);
    });
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_library_library_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      showPlayButton: true,
      data: soundLibraryThumbnailData,
      id: "soundLibrary",
      setStopHandler: this.setStopHandler,
      tags: _lib_libraries_sound_tags__WEBPACK_IMPORTED_MODULE_9__["default"],
      title: this.props.intl.formatMessage(messages.libraryTitle),
      onItemMouseEnter: this.handleItemMouseEnter,
      onItemMouseLeave: this.handleItemMouseLeave,
      onItemSelected: this.handleItemSelected,
      onRequestClose: this.props.onRequestClose
    });
  }
}
SoundLibrary.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().bool),
  onNewSound: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().func).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().func),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_11___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default())).isRequired
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = () => ({});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_10__.connect)(mapStateToProps, mapDispatchToProps)(SoundLibrary)));

/***/ }),

/***/ "./src/containers/tag-button.jsx":
/*!***************************************!*\
  !*** ./src/containers/tag-button.jsx ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/tag-button/tag-button.jsx */ "./src/components/tag-button/tag-button.jsx");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }




class TagButton extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleClick']);
  }
  handleClick(event) {
    const selection = event.detail > 0 && window.getSelection();
    if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
    this.props.onClick(this.props.tag);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _extends({}, this.props, {
      onClick: this.handleClick
    }));
  }
}
TagButton.propTypes = _objectSpread(_objectSpread({}, _components_tag_button_tag_button_jsx__WEBPACK_IMPORTED_MODULE_2__["default"].propTypes), {}, {
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func)
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TagButton);

/***/ }),

/***/ "./src/lib/libraries/sound-tags.js":
/*!*****************************************!*\
  !*** ./src/lib/libraries/sound-tags.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tag-messages.js */ "./src/lib/libraries/tag-messages.js");

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  tag: 'animals',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].animals
}, {
  tag: 'effects',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].effects
}, {
  tag: 'loops',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].loops
}, {
  tag: 'notes',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].notes
}, {
  tag: 'percussion',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].percussion
}, {
  tag: 'space',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].space
}, {
  tag: 'sports',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].sports
}, {
  tag: 'voice',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].voice
}, {
  tag: 'wacky',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].wacky
}]);

/***/ }),

/***/ "./src/lib/libraries/tag-messages.js":
/*!*******************************************!*\
  !*** ./src/lib/libraries/tag-messages.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_0__.defineMessages)({
  mangone: {
    "id": "gui.libraryTags.mangone",
    "defaultMessage": "Mangone"
  },
  sardegna: {
    "id": "gui.libraryTags.sardegna",
    "defaultMessage": "Sardegna"
  },
  all: {
    "id": "gui.libraryTags.all",
    "defaultMessage": "All"
  },
  animals: {
    "id": "gui.libraryTags.animals",
    "defaultMessage": "Animals"
  },
  dance: {
    "id": "gui.libraryTags.dance",
    "defaultMessage": "Dance"
  },
  effects: {
    "id": "gui.libraryTags.effects",
    "defaultMessage": "Effects"
  },
  fantasy: {
    "id": "gui.libraryTags.fantasy",
    "defaultMessage": "Fantasy"
  },
  fashion: {
    "id": "gui.libraryTags.fashion",
    "defaultMessage": "Fashion"
  },
  food: {
    "id": "gui.libraryTags.food",
    "defaultMessage": "Food"
  },
  indoors: {
    "id": "gui.libraryTags.indoors",
    "defaultMessage": "Indoors"
  },
  loops: {
    "id": "gui.libraryTags.loops",
    "defaultMessage": "Loops"
  },
  music: {
    "id": "gui.libraryTags.music",
    "defaultMessage": "Music"
  },
  notes: {
    "id": "gui.libraryTags.notes",
    "defaultMessage": "Notes"
  },
  outdoors: {
    "id": "gui.libraryTags.outdoors",
    "defaultMessage": "Outdoors"
  },
  patterns: {
    "id": "gui.libraryTags.patterns",
    "defaultMessage": "Patterns"
  },
  people: {
    "id": "gui.libraryTags.people",
    "defaultMessage": "People"
  },
  percussion: {
    "id": "gui.libraryTags.percussion",
    "defaultMessage": "Percussion"
  },
  space: {
    "id": "gui.libraryTags.space",
    "defaultMessage": "Space"
  },
  sports: {
    "id": "gui.libraryTags.sports",
    "defaultMessage": "Sports"
  },
  underwater: {
    "id": "gui.libraryTags.underwater",
    "defaultMessage": "Underwater"
  },
  voice: {
    "id": "gui.libraryTags.voice",
    "defaultMessage": "Voice"
  },
  wacky: {
    "id": "gui.libraryTags.wacky",
    "defaultMessage": "Wacky"
  },
  animation: {
    "id": "gui.libraryTags.animation",
    "defaultMessage": "Animation"
  },
  art: {
    "id": "gui.libraryTags.art",
    "defaultMessage": "Art"
  },
  games: {
    "id": "gui.libraryTags.games",
    "defaultMessage": "Games"
  },
  stories: {
    "id": "gui.libraryTags.stories",
    "defaultMessage": "Stories"
  },
  letters: {
    "id": "gui.libraryTags.letters",
    "defaultMessage": "Letters"
  }
}));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css":
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css ***!
  \**********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .library-item_library-item_ZWtjO {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    flex-basis: 160px;\n    position: relative;\n    height: 160px;\n    max-width: 160px;\n    margin: 0.5rem;\n    padding: 1rem 1rem 0 1rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: hsla(225, 15%, 40%, 1);\n    background: white;\n    border-width: 2px;\n    border-style: solid;\n    border-color: hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    text-align: center;\n    cursor: pointer;\n} .library-item_library-item_ZWtjO:hover {\n    border-width: 2px;\n    border-color: #003366;\n} @media (hover: hover) {\n    .library-item_library-item_ZWtjO:hover:not(.library-item_disabled_0zaue) {\n        background-color: #CCCC66;\n    }\n} .library-item_hidden_iq4Cl {\n    display: none;\n} .library-item_disabled_0zaue {\n    opacity: .5;\n    cursor: auto;\n} .library-item_disabled_0zaue:hover {\n    border-color: hsla(0, 0%, 0%, 0.15);\n} .library-item_library-item-image-container-wrapper_OalOy {\n    height: 100px;\n    width: 100%;\n    position: relative;\n} .library-item_library-item-image-container_fpl0l {\n    position: absolute;\n    height: 100px;\n    width: 100%;\n} .library-item_library-item-inset-image-container_UOrAk {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-top: -2.5rem;\n    align-self: flex-start;\n    background-color: hsla(163, 85%, 40%, 1);\n    width: 3.5rem;\n    height: 3.5rem;\n    border-radius: 0.5rem;\n    border: 0.25rem solid hsla(0, 100%, 100%, 1);\n} [dir=\"ltr\"] .library-item_library-item-inset-image-container_UOrAk {\n    margin-left: 1rem;\n} [dir=\"rtl\"] .library-item_library-item-inset-image-container_UOrAk {\n    margin-right: 1rem;\n} .library-item_library-item-image_tIZIX {\n    max-width: 100%;\n    max-height: 100%;\n} .library-item_library-item-inset-image_w31jP {\n    width: 2.5rem;\n} .library-item_library-item-name_vl1hx {\n    width: 80%;\n    margin: 0.25rem 0;\n    text-align: center;\n\n    /*\n        For truncating overflowing text gracefully\n        Min-width is for a bug: https://css-tricks.com/flexbox-truncated-text\n    */\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n} .library-item_featured-item_fGM2V {\n    align-self: stretch;\n    flex-basis: 300px;\n    max-width: 300px;\n    height: auto;\n    overflow: hidden;\n    padding: 0;\n} .library-item_featured-image-container_fats8 {\n    position: relative;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-item_fGM2V {\n    box-sizing: border-box;\n    width: 100%;\n    min-width: 0;\n    max-width: none;\n    margin: 0;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-text_w6k94 {\n    box-sizing: border-box;\n    width: auto;\n    min-width: 0;\n    align-self: stretch;\n    overflow-wrap: anywhere;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_library-item-name_vl1hx {\n    display: inline-block;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n    max-width: 100%;\n    white-space: normal;\n    overflow: visible;\n    overflow-wrap: anywhere;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-text_w6k94 > br {\n    display: none;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-image-container_fats8 {\n    width: 100%;\n} [data-sardu-block-library=\"extensionLibrary\"] .library-item_featured-image_y-Akr {\n    display: block;\n    height: auto;\n    max-height: 11rem;\n    object-fit: contain;\n    object-position: center top;\n} [data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"faceSensing\"] .library-item_featured-image_y-Akr {\n    aspect-ratio: 600 / 372;\n    background-color: #003366;\n    object-position: center;\n} [data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"sarduBlockCaesar\"] .library-item_featured-image_y-Akr {\n    background-color: #0b2444;\n} .library-item_featured-image_y-Akr {\n    width: 100%;\n} .library-item_hardware-featured-image_dBQDg {\n    box-sizing: border-box;\n    width: 220px;\n    height: 140px;\n    object-fit: contain;\n} .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    box-sizing: border-box;\n    flex: 0 0 304px;\n    width: 304px;\n    max-width: 304px;\n    min-height: 0;\n    height: auto;\n    padding: 0;\n    overflow: hidden;\n} .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container-wrapper_OalOy,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container_fpl0l {\n    box-sizing: border-box;\n    flex: 0 0 210px;\n    height: 210px;\n    min-height: 210px;\n    width: 300px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n} .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container-wrapper_OalOy { margin-top: 12px; } .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg,\n.library-item_hardware-card_Srj3E .library-item_library-item-image-container_fpl0l > img {\n    width: 220px;\n    height: 140px;\n    max-width: 220px;\n    max-height: 140px;\n    object-fit: contain;\n    flex: none;\n} :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    width: var(--catalog-card-width);\n    max-width: var(--catalog-card-width);\n    flex-basis: var(--catalog-card-width);\n} :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"boardLibrary\"]) .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n    max-width: 100%;\n} :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    flex-basis: auto;\n    align-items: flex-start;\n} [data-sardu-block-library=\"componentLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    --catalog-image-frame-height: 8.75rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n} :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 { margin-top: 0; } :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8,\n[data-sardu-block-library=\"robotLibrary\"]\n.library-item_hardware-card_Srj3E:not([data-extension-id=\"boost\"], [data-extension-id=\"ev3\"], [data-extension-id=\"wedo2\"])\n.library-item_featured-image-container_fats8 { margin-top: 0.335rem; } :is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n    display: block;\n    width: 100%;\n    height: auto;\n    max-width: 100%;\n    margin-inline: auto;\n    object-position: center top;\n} [data-sardu-block-library=\"componentLibrary\"] .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg { max-height: 8.75rem; } :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg { max-height: 11rem; } [data-sardu-block-library=\"boardLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n    width: min(100%, 18.75rem);\n    --catalog-image-frame-height: 13.125rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n    margin-inline: auto;\n} [data-sardu-block-library=\"boardLibrary\"] .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n    width: 100%;\n    height: 8.75rem;\n    max-width: 13.75rem;\n    max-height: 8.75rem;\n    object-position: center;\n} @supports (object-view-box: inset(0)) {\n    :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"componentLibrary\"])\n    .library-item_hardware-card_Srj3E .library-item_hardware-featured-image_dBQDg {\n        object-view-box: var(--sardu-block-thumbnail-crop, none);\n        aspect-ratio: var(--sardu-block-thumbnail-ratio, auto);\n    }\n} .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 {\n    box-sizing: border-box;\n    width: 100%;\n    min-height: 0;\n    flex: 0 0 auto;\n    overflow: visible;\n    font-size: 14px;\n    line-height: 20px;\n    overflow-wrap: anywhere;\n} .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 > br { display: none; } .library-item_hardware-card_Srj3E .library-item_library-item-name_vl1hx {\n    color: #003366;\n    display: block;\n    width: 100%;\n    white-space: normal;\n    overflow-wrap: anywhere;\n    font-size: 14px;\n    line-height: 20px;\n} .library-item_hardware-card_Srj3E .library-item_featured-description_8IPAP { font-size: 13px; line-height: 18px; } @supports (grid-template-rows: subgrid) {\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_library-item_ZWtjO.library-item_hardware-card_Srj3E {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 3;\n        max-width: 100%;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-image-container_fats8 {\n        align-items: center;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item_hardware-card_Srj3E .library-item_featured-text_w6k94 {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 2;\n    }\n} .library-item_hardware-card_Srj3E .library-item_featured-extension-metadata_Lz7ET {\n    box-sizing: border-box;\n    flex: 0 0 auto;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 6px;\n    font-size: 12px;\n    line-height: 16px;\n} .library-item_hardware-card_Srj3E .library-item_featured-extension-requirement_2i8ay:empty,\n.library-item_hardware-card_Srj3E .library-item_featured-extension-collaboration_m0bjq:empty { display: none; } .library-item_hardware-card_Srj3E .library-item_featured-extension-requirement_2i8ay > div > div:first-child,\n.library-item_hardware-card_Srj3E .library-item_featured-extension-collaboration_m0bjq > div > div:first-child { white-space: nowrap; } .library-item_featured-text_w6k94 {\n    font-weight: bold;\n    padding: 10px;\n    /* height: 140px; */\n    width: 300px;\n} [dir=\"ltr\"] .library-item_featured-extension-text_8ZWmf {\n    text-align: left;\n    padding-left: 1.25rem;\n} [dir=\"rtl\"] .library-item_featured-extension-text_8ZWmf {\n    text-align: right;\n    padding-right: 1.25rem;\n} .library-item_featured-description_8IPAP {\n    display: block;\n    font-weight: normal;\n    line-height: 1.375rem;\n    padding-top: .3125rem;\n    padding-bottom: .25rem;\n} .library-item_featured-extension-metadata_Lz7ET {\n    width: 100%;\n    padding: 0 1.25rem 1rem 1.25rem;\n    display: flex;\n    flex-direction: row;\n    align-items: flex-start;\n    font-size: 12px;\n    color: hsla(225, 15%, 40%, 1);\n    opacity: 0.75;\n} [dir=\"ltr\"] .library-item_featured-extension-metadata_Lz7ET {\n    text-align: left;\n} [dir=\"rtl\"] .library-item_featured-extension-metadata_Lz7ET {\n    text-align: right;\n} .library-item_featured-extension-requirement_2i8ay {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n} .library-item_featured-extension-collaboration_m0bjq {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n} .library-item_featured-extension-metadata-detail_U-OT3 {\n    height: 100%;\n    padding-top: 0.4rem;\n    font-weight: bold;\n} .library-item_featured-extension-metadata-detail_U-OT3 img{\n    margin-right: 0.25rem;\n} .library-item_coming-soon-text_NzbhQ {\n    position: absolute;\n    background-color: #CCCC66;\n    border-radius: 1rem;\n    box-shadow: 0 0 .5rem hsla(0, 0%, 0%, .25);\n    padding: .5rem 1rem;\n    font-size: .875rem;\n    font-weight: bold;\n    color: #003366;\n} [dir=\"ltr\"] .library-item_coming-soon-text_NzbhQ {\n    transform: translate(calc(2 * 0.5rem), calc(2 * 0.5rem));\n} [dir=\"rtl\"] .library-item_coming-soon-text_NzbhQ {\n    transform: translate(calc(-2 * 0.5rem), calc(2 * 0.5rem));\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/library-item/library-item.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,2BAA2B;IAC3B,iBAAiB;IACjB,kBAAkB;IAClB,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,yBAAyB;IACzB,uFAAuF;IACvF,6BAAoB;IACpB,iBAAiB;IACjB,iBAAiB;IACjB,mBAAmB;IACnB,mCAAmC;IACnC,qBAAqB;IACrB,kBAAkB;IAClB,eAAe;AACnB,EAEA;IACI,iBAAiB;IACjB,qBAA8B;AAClC,EAEA;IACI;QACI,yBAAkC;IACtC;AACJ,EAEA;IACI,aAAa;AACjB,EAEA;IACI,WAAW;IACX,YAAY;AAChB,EAEA;IACI,mCAAmC;AACvC,EAEA;IACI,aAAa;IACb,WAAW;IACX,kBAAkB;AACtB,EAEA;IACI,kBAAkB;IAClB,aAAa;IACb,WAAW;AACf,EAEA;IACI,kBAAkB;IAClB,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;IACnB,sBAAsB;IACtB,wCAA8B;IAC9B,aAAa;IACb,cAAc;IACd,qBAAqB;IACrB,4CAA+B;AACnC,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,UAAU;IACV,iBAAiB;IACjB,kBAAkB;;IAElB;;;KAGC;IACD,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB,EAEA;IACI,mBAAmB;IACnB,iBAAiB;IACjB,gBAAgB;IAChB,YAAY;IACZ,gBAAgB;IAChB,UAAU;AACd,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,YAAY;IACZ,eAAe;IACf,SAAS;AACb,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,YAAY;IACZ,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,qBAAqB;IACrB,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,eAAe;IACf,mBAAmB;IACnB,iBAAiB;IACjB,uBAAuB;AAC3B,EAEA;IACI,aAAa;AACjB,EAEA;IACI,WAAW;AACf,EAEA;IACI,cAAc;IACd,YAAY;IACZ,iBAAiB;IACjB,mBAAmB;IACnB,2BAA2B;AAC/B,EAEA;IACI,uBAAuB;IACvB,yBAAgC;IAChC,uBAAuB;AAC3B,EAEA;IACI,yBAAyB;AAC7B,EAEA;IACI,WAAW;AACf,EAEA;IACI,sBAAsB;IACtB,YAAY;IACZ,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,sBAAsB;IACtB,eAAe;IACf,YAAY;IACZ,gBAAgB;IAChB,aAAa;IACb,YAAY;IACZ,UAAU;IACV,gBAAgB;AACpB,EACA;;;IAGI,sBAAsB;IACtB,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,YAAY;IACZ,aAAa;IACb,mBAAmB;IACnB,uBAAuB;AAC3B,EACA;6FACuD,gBAAgB,EAAE,EACzE;;IAEI,YAAY;IACZ,aAAa;IACb,gBAAgB;IAChB,iBAAiB;IACjB,mBAAmB;IACnB,UAAU;AACd,EAEA;;;IAGI,gCAAgC;IAChC,oCAAoC;IACpC,qCAAqC;AACzC,EAEA;IACI,eAAe;AACnB,EAEA;;;IAGI,WAAW;IACX,YAAY;IACZ,aAAa;IACb,gBAAgB;IAChB,uBAAuB;AAC3B,EAEA;IACI,qCAAqC;IACrC,yCAAyC;IACzC,2CAA2C;IAC3C,mBAAmB;AACvB,EACA;;iFAE2C,aAAa,EAAE,EAE1D;;;;+CAI4B,oBAAoB,EAAE,EAElD;;;IAGI,cAAc;IACd,WAAW;IACX,YAAY;IACZ,eAAe;IACf,mBAAmB;IACnB,2BAA2B;AAC/B,EAEA,8HAAwF,mBAAmB,EAAE,EAC7G;;gFAE0C,iBAAiB,EAAE,EAE7D;IACI,0BAA0B;IAC1B,uCAAuC;IACvC,yCAAyC;IACzC,2CAA2C;IAC3C,mBAAmB;IACnB,mBAAmB;AACvB,EAEA;IACI,WAAW;IACX,eAAe;IACf,mBAAmB;IACnB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI;;QAEI,wDAAwD;QACxD,sDAAsD;IAC1D;AACJ,EAEA;IACI,sBAAsB;IACtB,WAAW;IACX,aAAa;IACb,cAAc;IACd,iBAAiB;IACjB,eAAe;IACf,iBAAiB;IACjB,uBAAuB;AAC3B,EACA,2EAAqC,aAAa,EAAE,EACpD;IACI,cAAqB;IACrB,cAAc;IACd,WAAW;IACX,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,iBAAiB;AACrB,EACA,6EAAuC,eAAe,EAAE,iBAAiB,EAAE,EAE3E;IACI;QACI,aAAa;QACb,2BAA2B;QAC3B,gBAAgB;QAChB,eAAe;IACnB;;IAEA;QACI,mBAAmB;IACvB;;IAEA;QACI,aAAa;QACb,2BAA2B;QAC3B,gBAAgB;IACpB;AACJ,EACA;IACI,sBAAsB;IACtB,cAAc;IACd,aAAa;IACb,qCAAqC;IACrC,QAAQ;IACR,eAAe;IACf,iBAAiB;AACrB,EACA;+FACyD,aAAa,EAAE,EACxE;iHAC2E,mBAAmB,EAAE,EAEhG;IACI,iBAAiB;IACjB,aAAa;IACb,mBAAmB;IACnB,YAAY;AAChB,EAEA;IACI,gBAAgB;IAChB,qBAAqB;AACzB,EAEA;IACI,iBAAiB;IACjB,sBAAsB;AAC1B,EAEA;IACI,cAAc;IACd,mBAAmB;IACnB,qBAAqB;IACrB,qBAAqB;IACrB,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,+BAA+B;IAC/B,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,6BAAoB;IACpB,aAAa;AACjB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,YAAY;IACZ,mBAAmB;IACnB,iBAAiB;AACrB,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI,kBAAkB;IAClB,yBAAkC;IAClC,mBAAmB;IACnB,0CAA0C;IAC1C,mBAAmB;IACnB,kBAAkB;IAClB,iBAAiB;IACjB,cAAqB;AACzB,EAEA;IACI,wDAAwD;AAC5D,EAEA;IACI,yDAAyD;AAC7D","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.library-item {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    flex-basis: 160px;\n    position: relative;\n    height: 160px;\n    max-width: 160px;\n    margin: $space;\n    padding: 1rem 1rem 0 1rem;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: $text-primary;\n    background: white;\n    border-width: 2px;\n    border-style: solid;\n    border-color: $ui-black-transparent;\n    border-radius: $space;\n    text-align: center;\n    cursor: pointer;\n}\n\n.library-item:hover {\n    border-width: 2px;\n    border-color: $looks-secondary;\n}\n\n@media (hover: hover) {\n    .library-item:hover:not(.disabled) {\n        background-color: $sardu-secondary;\n    }\n}\n\n.hidden {\n    display: none;\n}\n\n.disabled {\n    opacity: .5;\n    cursor: auto;\n}\n\n.disabled:hover {\n    border-color: $ui-black-transparent;\n}\n\n.library-item-image-container-wrapper {\n    height: 100px;\n    width: 100%;\n    position: relative;\n}\n\n.library-item-image-container {\n    position: absolute;\n    height: 100px;\n    width: 100%;\n}\n\n.library-item-inset-image-container {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-top: -2.5rem;\n    align-self: flex-start;\n    background-color: $pen-primary;\n    width: 3.5rem;\n    height: 3.5rem;\n    border-radius: 0.5rem;\n    border: 0.25rem solid $ui-white;\n}\n\n[dir=\"ltr\"] .library-item-inset-image-container {\n    margin-left: 1rem;\n}\n\n[dir=\"rtl\"] .library-item-inset-image-container {\n    margin-right: 1rem;\n}\n\n.library-item-image {\n    max-width: 100%;\n    max-height: 100%;\n}\n\n.library-item-inset-image {\n    width: 2.5rem;\n}\n\n.library-item-name {\n    width: 80%;\n    margin: 0.25rem 0;\n    text-align: center;\n\n    /*\n        For truncating overflowing text gracefully\n        Min-width is for a bug: https://css-tricks.com/flexbox-truncated-text\n    */\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    min-width: 0;\n}\n\n.featured-item {\n    align-self: stretch;\n    flex-basis: 300px;\n    max-width: 300px;\n    height: auto;\n    overflow: hidden;\n    padding: 0;\n}\n\n.featured-image-container {\n    position: relative;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-item {\n    box-sizing: border-box;\n    width: 100%;\n    min-width: 0;\n    max-width: none;\n    margin: 0;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-text {\n    box-sizing: border-box;\n    width: auto;\n    min-width: 0;\n    align-self: stretch;\n    overflow-wrap: anywhere;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .library-item-name {\n    display: inline-block;\n    width: max-content;\n    max-width: 100%;\n    white-space: normal;\n    overflow: visible;\n    overflow-wrap: anywhere;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-text > br {\n    display: none;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-image-container {\n    width: 100%;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] .featured-image {\n    display: block;\n    height: auto;\n    max-height: 11rem;\n    object-fit: contain;\n    object-position: center top;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"faceSensing\"] .featured-image {\n    aspect-ratio: 600 / 372;\n    background-color: $sardu-primary;\n    object-position: center;\n}\n\n[data-sardu-block-library=\"extensionLibrary\"] [data-extension-id=\"sarduBlockCaesar\"] .featured-image {\n    background-color: #0b2444;\n}\n\n.featured-image {\n    width: 100%;\n}\n\n.hardware-featured-image {\n    box-sizing: border-box;\n    width: 220px;\n    height: 140px;\n    object-fit: contain;\n}\n\n.library-item.hardware-card {\n    box-sizing: border-box;\n    flex: 0 0 304px;\n    width: 304px;\n    max-width: 304px;\n    min-height: 0;\n    height: auto;\n    padding: 0;\n    overflow: hidden;\n}\n.hardware-card .featured-image-container,\n.hardware-card .library-item-image-container-wrapper,\n.hardware-card .library-item-image-container {\n    box-sizing: border-box;\n    flex: 0 0 210px;\n    height: 210px;\n    min-height: 210px;\n    width: 300px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n.hardware-card .featured-image-container,\n.hardware-card .library-item-image-container-wrapper { margin-top: 12px; }\n.hardware-card .hardware-featured-image,\n.hardware-card .library-item-image-container > img {\n    width: 220px;\n    height: 140px;\n    max-width: 220px;\n    max-height: 140px;\n    object-fit: contain;\n    flex: none;\n}\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.library-item.hardware-card {\n    width: var(--catalog-card-width);\n    max-width: var(--catalog-card-width);\n    flex-basis: var(--catalog-card-width);\n}\n\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"boardLibrary\"]) .library-item.hardware-card {\n    max-width: 100%;\n}\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .featured-image-container {\n    width: 100%;\n    height: auto;\n    min-height: 0;\n    flex-basis: auto;\n    align-items: flex-start;\n}\n\n[data-sardu-block-library=\"componentLibrary\"] .hardware-card .featured-image-container {\n    --catalog-image-frame-height: 8.75rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n}\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .featured-image-container { margin-top: 0; }\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"])\n.hardware-card .featured-image-container,\n[data-sardu-block-library=\"robotLibrary\"]\n.hardware-card:not([data-extension-id=\"boost\"], [data-extension-id=\"ev3\"], [data-extension-id=\"wedo2\"])\n.featured-image-container { margin-top: 0.335rem; }\n\n:is([data-sardu-block-library=\"componentLibrary\"], [data-sardu-block-library=\"robotLibrary\"],\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"], [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .hardware-featured-image {\n    display: block;\n    width: 100%;\n    height: auto;\n    max-width: 100%;\n    margin-inline: auto;\n    object-position: center top;\n}\n\n[data-sardu-block-library=\"componentLibrary\"] .hardware-card .hardware-featured-image { max-height: 8.75rem; }\n:is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"sarduBlockAIOLibrary\"],\n    [data-sardu-block-library=\"boardLibrary\"])\n.hardware-card .hardware-featured-image { max-height: 11rem; }\n\n[data-sardu-block-library=\"boardLibrary\"] .hardware-card .featured-image-container {\n    width: min(100%, 18.75rem);\n    --catalog-image-frame-height: 13.125rem;\n    height: var(--catalog-image-frame-height);\n    flex: 0 0 var(--catalog-image-frame-height);\n    align-items: center;\n    margin-inline: auto;\n}\n\n[data-sardu-block-library=\"boardLibrary\"] .hardware-card .hardware-featured-image {\n    width: 100%;\n    height: 8.75rem;\n    max-width: 13.75rem;\n    max-height: 8.75rem;\n    object-position: center;\n}\n\n@supports (object-view-box: inset(0)) {\n    :is([data-sardu-block-library=\"robotLibrary\"], [data-sardu-block-library=\"componentLibrary\"])\n    .hardware-card .hardware-featured-image {\n        object-view-box: var(--sardu-block-thumbnail-crop, none);\n        aspect-ratio: var(--sardu-block-thumbnail-ratio, auto);\n    }\n}\n\n.hardware-card .featured-text {\n    box-sizing: border-box;\n    width: 100%;\n    min-height: 0;\n    flex: 0 0 auto;\n    overflow: visible;\n    font-size: 14px;\n    line-height: 20px;\n    overflow-wrap: anywhere;\n}\n.hardware-card .featured-text > br { display: none; }\n.hardware-card .library-item-name {\n    color: $sardu-primary;\n    display: block;\n    width: 100%;\n    white-space: normal;\n    overflow-wrap: anywhere;\n    font-size: 14px;\n    line-height: 20px;\n}\n.hardware-card .featured-description { font-size: 13px; line-height: 18px; }\n\n@supports (grid-template-rows: subgrid) {\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .library-item.hardware-card {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 3;\n        max-width: 100%;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .hardware-card .featured-image-container {\n        align-items: center;\n    }\n\n    [data-sardu-block-library=\"sarduBlockAIOLibrary\"] .hardware-card .featured-text {\n        display: grid;\n        grid-template-rows: subgrid;\n        grid-row: span 2;\n    }\n}\n.hardware-card .featured-extension-metadata {\n    box-sizing: border-box;\n    flex: 0 0 auto;\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    gap: 6px;\n    font-size: 12px;\n    line-height: 16px;\n}\n.hardware-card .featured-extension-requirement:empty,\n.hardware-card .featured-extension-collaboration:empty { display: none; }\n.hardware-card .featured-extension-requirement > div > div:first-child,\n.hardware-card .featured-extension-collaboration > div > div:first-child { white-space: nowrap; }\n\n.featured-text {\n    font-weight: bold;\n    padding: 10px;\n    /* height: 140px; */\n    width: 300px;\n}\n\n[dir=\"ltr\"] .featured-extension-text {\n    text-align: left;\n    padding-left: 1.25rem;\n}\n\n[dir=\"rtl\"] .featured-extension-text {\n    text-align: right;\n    padding-right: 1.25rem;\n}\n\n.featured-description {\n    display: block;\n    font-weight: normal;\n    line-height: 1.375rem;\n    padding-top: .3125rem;\n    padding-bottom: .25rem;\n}\n\n.featured-extension-metadata {\n    width: 100%;\n    padding: 0 1.25rem 1rem 1.25rem;\n    display: flex;\n    flex-direction: row;\n    align-items: flex-start;\n    font-size: 12px;\n    color: $text-primary;\n    opacity: 0.75;\n}\n\n[dir=\"ltr\"] .featured-extension-metadata {\n    text-align: left;\n}\n\n[dir=\"rtl\"] .featured-extension-metadata {\n    text-align: right;\n}\n\n.featured-extension-requirement {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n}\n\n.featured-extension-collaboration {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n}\n\n.featured-extension-metadata-detail {\n    height: 100%;\n    padding-top: 0.4rem;\n    font-weight: bold;\n}\n\n.featured-extension-metadata-detail img{\n    margin-right: 0.25rem;\n}\n\n.coming-soon-text {\n    position: absolute;\n    background-color: $sardu-secondary;\n    border-radius: 1rem;\n    box-shadow: 0 0 .5rem hsla(0, 0%, 0%, .25);\n    padding: .5rem 1rem;\n    font-size: .875rem;\n    font-weight: bold;\n    color: $sardu-primary;\n}\n\n[dir=\"ltr\"] .coming-soon-text {\n    transform: translate(calc(2 * $space), calc(2 * $space));\n}\n\n[dir=\"rtl\"] .coming-soon-text {\n    transform: translate(calc(-2 * $space), calc(2 * $space));\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"library-item": "library-item_library-item_ZWtjO",
	"libraryItem": "library-item_library-item_ZWtjO",
	"disabled": "library-item_disabled_0zaue",
	"hidden": "library-item_hidden_iq4Cl",
	"library-item-image-container-wrapper": "library-item_library-item-image-container-wrapper_OalOy",
	"libraryItemImageContainerWrapper": "library-item_library-item-image-container-wrapper_OalOy",
	"library-item-image-container": "library-item_library-item-image-container_fpl0l",
	"libraryItemImageContainer": "library-item_library-item-image-container_fpl0l",
	"library-item-inset-image-container": "library-item_library-item-inset-image-container_UOrAk",
	"libraryItemInsetImageContainer": "library-item_library-item-inset-image-container_UOrAk",
	"library-item-image": "library-item_library-item-image_tIZIX",
	"libraryItemImage": "library-item_library-item-image_tIZIX",
	"library-item-inset-image": "library-item_library-item-inset-image_w31jP",
	"libraryItemInsetImage": "library-item_library-item-inset-image_w31jP",
	"library-item-name": "library-item_library-item-name_vl1hx",
	"libraryItemName": "library-item_library-item-name_vl1hx",
	"featured-item": "library-item_featured-item_fGM2V",
	"featuredItem": "library-item_featured-item_fGM2V",
	"featured-image-container": "library-item_featured-image-container_fats8",
	"featuredImageContainer": "library-item_featured-image-container_fats8",
	"featured-text": "library-item_featured-text_w6k94",
	"featuredText": "library-item_featured-text_w6k94",
	"featured-image": "library-item_featured-image_y-Akr",
	"featuredImage": "library-item_featured-image_y-Akr",
	"hardware-featured-image": "library-item_hardware-featured-image_dBQDg",
	"hardwareFeaturedImage": "library-item_hardware-featured-image_dBQDg",
	"hardware-card": "library-item_hardware-card_Srj3E",
	"hardwareCard": "library-item_hardware-card_Srj3E",
	"featured-description": "library-item_featured-description_8IPAP",
	"featuredDescription": "library-item_featured-description_8IPAP",
	"featured-extension-metadata": "library-item_featured-extension-metadata_Lz7ET",
	"featuredExtensionMetadata": "library-item_featured-extension-metadata_Lz7ET",
	"featured-extension-requirement": "library-item_featured-extension-requirement_2i8ay",
	"featuredExtensionRequirement": "library-item_featured-extension-requirement_2i8ay",
	"featured-extension-collaboration": "library-item_featured-extension-collaboration_m0bjq",
	"featuredExtensionCollaboration": "library-item_featured-extension-collaboration_m0bjq",
	"featured-extension-text": "library-item_featured-extension-text_8ZWmf",
	"featuredExtensionText": "library-item_featured-extension-text_8ZWmf",
	"featured-extension-metadata-detail": "library-item_featured-extension-metadata-detail_U-OT3",
	"featuredExtensionMetadataDetail": "library-item_featured-extension-metadata-detail_U-OT3",
	"coming-soon-text": "library-item_coming-soon-text_NzbhQ",
	"comingSoonText": "library-item_coming-soon-text_NzbhQ"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css":
/*!********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css ***!
  \********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .play-button_play-button_\\+\\+Odj {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n    overflow: hidden;  /* Mask the icon animation */\n    width: 2.5rem;\n    height: 2.5rem;\n    background-color: hsla(300, 53%, 60%, 1);\n    color: hsla(0, 100%, 100%, 1);\n    border-radius: 50%;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    cursor: pointer;\n    transition: all 0.15s ease-out;\n} .play-button_play-button_\\+\\+Odj {\n    position: absolute;\n    top: .5rem;\n    z-index: auto;\n} .play-button_play-button_\\+\\+Odj:focus {\n    outline: none;\n} .play-button_play-icon_Q3cJz {\n  width: 50%;\n} [dir=\"ltr\"] .play-button_play-button_\\+\\+Odj {\n    right: .5rem;\n} [dir=\"rtl\"] .play-button_play-button_\\+\\+Odj {\n    left: .5rem;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/play-button/play-button.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,ECjB/C;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;;IAEvB,gBAAgB,GAAG,4BAA4B;IAC/C,aAAa;IACb,cAAc;IACd,wCAAgC;IAChC,6BAAgB;IAChB,kBAAkB;IAClB,uFAAuF;IACvF,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,eAAe;IACf,8BAA8B;AAClC,EAEA;IACI,kBAAkB;IAClB,UAAU;IACV,aAAa;AACjB,EAEA;IACI,aAAa;AACjB,EAEA;EACE,UAAU;AACZ,EAEA;IACI,YAAY;AAChB,EAEA;IACI,WAAW;AACf","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","\n@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.play-button {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n    overflow: hidden;  /* Mask the icon animation */\n    width: 2.5rem;\n    height: 2.5rem;\n    background-color: $sound-primary;\n    color: $ui-white;\n    border-radius: 50%;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    user-select: none;\n    cursor: pointer;\n    transition: all 0.15s ease-out;\n}\n\n.play-button {\n    position: absolute;\n    top: .5rem;\n    z-index: auto;\n}\n\n.play-button:focus {\n    outline: none;\n}\n\n.play-icon {\n  width: 50%;\n}\n\n[dir=\"ltr\"] .play-button {\n    right: .5rem;\n}\n\n[dir=\"rtl\"] .play-button {\n    left: .5rem;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"play-button": "play-button_play-button_++Odj",
	"playButton": "play-button_play-button_++Odj",
	"play-icon": "play-button_play-icon_Q3cJz",
	"playIcon": "play-button_play-icon_Q3cJz"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css":
/*!******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css ***!
  \******************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .tag-button_tag-button_PwnYC {\n    padding: .625rem 1rem;\n    background: #003366;\n    border-radius: 1.375rem;\n    color: hsla(0, 100%, 100%, 1);\n    height: 2.5rem;\n} .tag-button_tag-button-icon_tRWjt {\n    max-width: 1rem;\n    max-height: 1rem;\n} .tag-button_tag-label_mg\\+j8 {\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n} .tag-button_active_seO6K {\n    background: #CCCC66;\n    color: #003366;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/tag-button/tag-button.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,qBAAqB;IACrB,mBAA4B;IAC5B,uBAAuB;IACvB,6BAAgB;IAChB,cAAkC;AACtC,EAEA;IACI,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,mBAA4B;IAC5B,cAAqB;AACzB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.tag-button {\n    padding: .625rem 1rem;\n    background: $looks-secondary;\n    border-radius: 1.375rem;\n    color: $ui-white;\n    height: $library-filter-bar-height;\n}\n\n.tag-button-icon {\n    max-width: 1rem;\n    max-height: 1rem;\n}\n\n.tag-label {\n    user-select: text;\n}\n\n.active {\n    background: $sardu-secondary;\n    color: $sardu-primary;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"tag-button": "tag-button_tag-button_PwnYC",
	"tagButton": "tag-button_tag-button_PwnYC",
	"tag-button-icon": "tag-button_tag-button-icon_tRWjt",
	"tagButtonIcon": "tag-button_tag-button-icon_tRWjt",
	"tag-label": "tag-button_tag-label_mg+j8",
	"tagLabel": "tag-button_tag-label_mg+j8",
	"active": "tag-button_active_seO6K"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./src/components/library-item/library-item.css":
/*!******************************************************!*\
  !*** ./src/components/library-item/library-item.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./library-item.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/library-item/library-item.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_library_item_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/play-button/play-button.css":
/*!****************************************************!*\
  !*** ./src/components/play-button/play-button.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./play-button.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/play-button/play-button.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_play_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/tag-button/tag-button.css":
/*!**************************************************!*\
  !*** ./src/components/tag-button/tag-button.css ***!
  \**************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./tag-button.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/tag-button/tag-button.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_tag_button_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/filter/icon--filter.svg":
/*!************************************************!*\
  !*** ./src/components/filter/icon--filter.svg ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNC41IiBoZWlnaHQ9IjE0LjYiIHZpZXdCb3g9IjAgMCAxNC41IDE0LjYiPgogIDxwYXRoIGZpbGw9IiMwMDMzNjYiIGQ9Ik0xMC40IDkuMmwtLjgtLjEtLjItLjJjLjUtLjUuOC0xIDEtMS42LjItLjYuMy0xLjIuMy0xLjkgMC0xLS4yLTEuOS0uNy0yLjctLjQtLjktMS4xLTEuNS0xLjktMkM3LjMuMiA2LjMgMCA1LjQgMGMtLjkgMC0xLjkuMi0yLjcuNy0uOS41LTEuNSAxLjItMiAyUzAgNC40IDAgNS40cy4yIDEuOS43IDIuOGMuNS44IDEuMiAxLjQgMiAxLjlzMS43LjcgMi43LjdjLjcgMCAxLjMtLjEgMS45LS4zLjYtLjMgMS4xLS42IDEuNi0xbC4yLjN2LjZsNC4xIDQuMiAxLjMtMS4zLTQuMS00LjF6TTguNyA3LjNjLS40LjYtLjggMS4xLTEuNCAxLjQtLjYuMy0xLjIuNS0xLjkuNS0uNiAwLTEuMy0uMi0xLjgtLjUtLjYtLjQtMS4xLS44LTEuNC0xLjQtLjMtLjYtLjUtMS4yLS41LTEuOXMuMi0xLjQuNS0xLjkuOC0xIDEuNC0xLjNjLjUtLjQgMS4xLS41IDEuOC0uNXMxLjMuMSAxLjkuNWMuNi4zIDEgLjggMS40IDEuMy4zLjYuNSAxLjIuNSAxLjlTOSA2LjcgOC43IDcuM3oiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/filter/icon--x.svg":
/*!*******************************************!*\
  !*** ./src/components/filter/icon--x.svg ***!
  \*******************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5IiBoZWlnaHQ9IjgiIHZpZXdCb3g9IjAgMCA5IDgiPgogIDxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRDOTdGRiIgc3Ryb2tlLXdpZHRoPSIyIiBkPSJNMSA3LjMzM0w3LjMzMyAxTTEgMUw3LjMzMyA3LjMzMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/library-item/bluetooth.svg":
/*!***************************************************!*\
  !*** ./src/components/library-item/bluetooth.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL0Nvbm5lY3Rpb24vQmx1ZXRvb3RoPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPHBhdGggZD0iTTEwLjAwNjc5MjksMTIuMTA2NzUwNSBMMTIuMzk1NzM4NywxNC4wMDE2NjA4IEwxMC4wMDY3OTI5LDE1LjkxNzg5NTkgTDEwLjAwNjc5MjksMTIuMTA2NzUwNSBaIE0xMC4wMDY3OTI5LDQuMDg5Mjg0MTMgTDEyLjM4NTQzNDQsNS45OTQ1MjM2MiBMMTAuMDA2NzkyOSw3Ljg3OTEwNDY5IEwxMC4wMDY3OTI5LDQuMDg5Mjg0MTMgWiBNOC44ODQ5NDg5NiwxLjAwNjg0Nzg3IEM4LjM4MzM2MDA4LDEuMDcwMTU1OTMgOC4wMDg0MTQ5MiwxLjQ5OTk4NDM2IDguMDEyNDAzNjksMi4wMDY3ODIwNiBMOC4wMTI0MDM2OSw3Ljk2MjQwNDc3IEw2LjY0MTI2MTEzLDYuODc5NTAzNyBDNi40MzE4NTAyNiw2LjcwNzkwNTUzIDYuMTYxOTQyOTIsNi42MjkyNzAyNSA1Ljg5MzM2NTE4LDYuNjYwOTI0MjggQzUuMzQ1NTcyOTUsNi43MTg1Njc5NCA0Ljk0ODAyNDcsNy4yMTAwMzg0MyA1LjAwNTUyOTU5LDcuNzU5MTUyNTcgQzUuMDM0MTE1ODQsOC4wMzQwNDI4NCA1LjE3NTA1MjY3LDguMjg0OTQyNjkgNS4zOTQ3Njc4OCw4LjQ1MTg3NjA2IEw3LjM0NzYwNzMsOS45OTI5Mjc1OSBMNS4zOTQ3Njc4OCwxMS41NDQzMDgzIEM0Ljk2MTY1MzAzLDExLjg4OTUwMzkgNC44ODk1MjI2MiwxMi41MjEyNTE3IDUuMjMzODg3MTUsMTIuOTU1MDc4NSBDNS41Nzc5MTkyOSwxMy4zODk1NzE4IDYuMjA4MTQ2MjcsMTMuNDYxNTQzIDYuNjQxMjYxMTMsMTMuMTE2NjgwNyBMOC4wMTI0MDM2OSwxMi4wMjM0NTA0IEw4LjAxMjQwMzY5LDE4LjAwMDA2NDcgQzguMDEyNDAzNjksMTguNTUyMTc3NyA4LjQ1ODQ4MjA4LDE4Ljk5OTk5ODkgOS4wMDkyNjU4OSwxOC45OTk5OTg5IEM5LjIzNTk2MTQ2LDE5LjAwMDMzMjEgOS40NTYwMDkwNywxOC45MjMwMjk3IDkuNjMyODQ0OTEsMTguNzgxMDg2MyBMMTQuNjE4ODE3OSwxNC43ODI2ODIzIEMxNS4wNTE5MzI3LDE0LjQ0MTgxODQgMTUuMTI3MDU0NywxMy44MTMwNjk0IDE0Ljc4NzAxMTQsMTMuMzc4OTA5MyBDMTQuNzM3ODE2NCwxMy4zMTYyNjc3IDE0LjY4MTMwODcsMTMuMjU5NjIzNiAxNC42MTg4MTc5LDEzLjIxMDMxIEwxMC41Njc1NDg2LDEwLjAwMzI1NjggTDE0LjYxODgxNzksNi43ODU4NzQ0MSBDMTUuMDQ4OTQxMiw2LjQ0MTM0NTI2IDE1LjExOTA3NzIsNS44MTE5Mjk4NCAxNC43NzUzNzc0LDUuMzgwNzY4NjEgQzE0LjcyOTE3NDEsNS4zMjI3OTE3NSAxNC42NzY2NTUyLDUuMjcwMTQ2MSAxNC42MTg4MTc5LDUuMjIzODMxMjYgTDkuNjMyODQ0OTEsMS4yMjU0MjcyOSBDOS40MjM0MzQwNSwxLjA1NDE2MjMyIDkuMTUzNTI2NzEsMC45NzUxOTM4MzggOC44ODQ5NDg5NiwxLjAwNjg0Nzg3IFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJFeHRlbnNpb25zL0Nvbm5lY3Rpb24vQmx1ZXRvb3RoIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8bWFzayBpZD0ibWFzay0yIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPC9tYXNrPgogICAgICAgIDx1c2UgaWQ9ImJsdWV0b290aCIgZmlsbD0iIzREOTdGRiIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPGcgaWQ9IkNvbG9yLzFfQmx1ZSIgbWFzaz0idXJsKCNtYXNrLTIpIiBmaWxsPSIjNTc1RTc1Ij4KICAgICAgICAgICAgPGcgaWQ9IkNvbG9yL0dyYXkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IkNvbG9yIj4KICAgICAgICAgICAgICAgICAgICA8cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiPjwvcmVjdD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/library-item/internet-connection.svg":
/*!*************************************************************!*\
  !*** ./src/components/library-item/internet-connection.svg ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL0Nvbm5lY3Rpb24vV2lmaTwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxwYXRoIGQ9Ik0xNC4yNTg4NzQ5LDkuODIzMjE0MzMgQzE0LjcyOTA5NjQsMTAuMjYyNDIxMiAxNC43NDkxMDU5LDEwLjk4Mzc2MTEgMTQuMzE4OTAzMiwxMS40NTM5ODI2IEMxNC4wOTk4LDExLjY5NDA5NTcgMTMuNzg4NjUzNCwxMS44MjQxNTcgMTMuNDc4NTA3MywxMS44MjQxNTcgQzEzLjE5ODM3NTMsMTEuODI0MTU3IDEyLjkxODI0MzQsMTEuNzE0MTA1MSAxMi42OTgxMzk3LDExLjUxMzAxMDQgQzExLjIyNzQ0NjksMTAuMTQzMzY1MiA4Ljc3NzI5MjYyLDEwLjEyMzM1NTcgNy4yODU1ODk5LDExLjQ1Mzk4MjYgQzYuODA1MzYzNjcsMTEuODc0MTgwNSA2LjA4NTAyNDMzLDExLjgzNDE2MTcgNS42NTQ4MjE2NiwxMS4zNTM5MzU0IEM1LjIzNDYyMzcxLDEwLjg4MzcxMzkgNS4yNzU2NDMwNCwxMC4xNTMzNjk5IDUuNzU0ODY4OCw5LjczMzE3MTkyIEM2LjkxNTQxNTUxLDguNzAyNjg2NDcgOC40MDYxMTc3Nyw4LjEzMjQxNzgyIDkuOTU2ODQ4Myw4LjEzMjQxNzgyIEMxMS41NTc2MDI0LDguMTMyNDE3ODIgMTMuMDg4MzIzNSw4LjczMjcwMDYxIDE0LjI1ODg3NDksOS44MjMyMTQzMyBaIE0xMi4wMzgwMjg3LDE0LjQxNTE3NzYgQzEyLjAzODAyODcsMTUuNDc2Njc3NiAxMS4xNjc2MTg3LDE2LjM0NjA4NzIgMTAuMTA3MTE5MSwxNi4zNDYwODcyIEM5LjAzNjYxNDc5LDE2LjM0NjA4NzIgOC4xNjYyMDQ3NSwxNS40NzY2Nzc2IDguMTY2MjA0NzUsMTQuNDE1MTc3NiBDOC4xNjYyMDQ3NSwxMy4zNDQ2NzMzIDkuMDM2NjE0NzksMTIuNDc1MjYzNyAxMC4xMDcxMTkxLDEyLjQ3NTI2MzcgQzExLjE2NzYxODcsMTIuNDc1MjYzNyAxMi4wMzgwMjg3LDEzLjM0NDY3MzMgMTIuMDM4MDI4NywxNC40MTUxNzc2IFogTTE3LjY1MDA3MjUsNi4xMTE0NjU3NyBDMTguMTAxMjg1LDYuNTUwNjcyNjggMTguMTIxMjk0NSw3LjI3MjAxMjQ5IDE3LjY4MDA4NjYsNy43MzIyMjkzIEMxNy40NTA5Nzg3LDcuOTcyMzQyNDEgMTcuMTQ5ODM2OCw4LjA4MjM5NDI2IDE2Ljg1MDY5NTksOC4wODIzOTQyNiBDMTYuNTU5NTU4OCw4LjA4MjM5NDI2IDE2LjI3MDQyMjUsNy45ODIzNDcxMiAxNi4wNDkzMTg0LDcuNzYxMjQyOTYgQzE0LjQwOTU0NTksNi4xODE0OTg3NyAxMi4yMzg1MjMyLDUuMzAwMDgzNTQgOS45NTc0NDg1OCw1LjMwMDA4MzU0IEM3LjcwNjM4ODEzLDUuMzAwMDgzNTQgNS41NzUzODQyNCw2LjE1MTQ4NDYzIDMuOTM0NjExMjksNy42OTIyMTA0NCBDMy40NzMzOTQwMiw4LjEyMjQxMzExIDIuNzQ0MDUwNDMsOC4xMDI0MDM2OCAyLjMxMjg0NzMsNy42NDIxODY4OCBDMS44NzI2Mzk5Miw3LjE4MTk3MDA4IDEuOTAzNjU0NTMsNi40NTE2MjYwMiAyLjM2Mzg3MTM0LDYuMDEwNDE4MTcgQzQuNDIzODQxNzYsNC4wNzA1MDQzIDcuMTI1MTE0MywzIDkuOTU3NDQ4NTgsMyBDMTIuODM3ODA1NSwzIDE1LjU2OTA5MjIsNC4xMTA1MjMxNSAxNy42NTAwNzI1LDYuMTExNDY1NzcgWiIgaWQ9InBhdGgtMSI+PC9wYXRoPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IkV4dGVuc2lvbnMvQ29ubmVjdGlvbi9XaWZpIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8bWFzayBpZD0ibWFzay0yIiBmaWxsPSJ3aGl0ZSI+CiAgICAgICAgICAgIDx1c2UgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgPC9tYXNrPgogICAgICAgIDx1c2UgaWQ9IndpZmkiIGZpbGw9IiM0Qzk3RkYiIHhsaW5rOmhyZWY9IiNwYXRoLTEiPjwvdXNlPgogICAgICAgIDxnIGlkPSJDb2xvci8xX0JsdWUiIG1hc2s9InVybCgjbWFzay0yKSIgZmlsbD0iIzU3NUU3NSI+CiAgICAgICAgICAgIDxnIGlkPSJDb2xvci9HcmF5Ij4KICAgICAgICAgICAgICAgIDxnIGlkPSJDb2xvciI+CiAgICAgICAgICAgICAgICAgICAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48L3JlY3Q+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/library-item/lib-icon--sound-rtl.svg":
/*!*************************************************************!*\
  !*** ./src/components/library-item/lib-icon--sound-rtl.svg ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwcHgiIGhlaWdodD0iMTAwcHgiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA1Ni4yICg4MTY3MikgLSBodHRwczovL3NrZXRjaC5jb20gLS0+CiAgICA8dGl0bGU+U291bmQvR2VuZXJhbC9MaWJyYXJ5IFRpbGUgSWNvbi9SVEw8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iU291bmQvR2VuZXJhbC9MaWJyYXJ5LVRpbGUtSWNvbi9SVEwiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik00MC43OTQxMjEzLDYwLjMzMzMzMzQgQzM5LjU3NTc1MzEsNjAuMzMzMzMzNCAzOC4zODU4NTEyLDU5Ljc2Mjc0MTIgMzcuNzI1NDI3NCw1OC43MjYyNTIzIEMzNC40OTczMjEzLDUzLjcwMDg1MiAzNC40OTczMjEzLDQ3LjQ2MDk4MDIgMzcuNzI1NDI3NCw0Mi40MzU1OCBDMzguNzE2MDYzNCw0MC44ODYwODE2IDQwLjg5MDkwNzQsNDAuMzczMDcyIDQyLjU5ODkwMDEsNDEuMjgzOTI1OCBDNDQuMjg5ODEzMSw0Mi4yMDUyNDkxIDQ0Ljg1MzQ1MDcsNDQuMjEwMTc0NCA0My44NTE0MjgyLDQ1Ljc3MDE0MjQgQzQxLjk0NDE2OTYsNDguNzM4MjY5NCA0MS45NDQxNjk2LDUyLjQyMzU2MyA0My44NTE0MjgyLDU1LjM5NjkyNDUgQzQ0Ljg1MzQ1MDcsNTYuOTUxNjU4IDQ0LjI4OTgxMzEsNTguOTU2NTgzIDQyLjU5ODkwMDEsNTkuODc3OTA2NCBDNDIuMDI5NTY5Miw2MC4xODY3NTkzIDQxLjQwMzMwNTMsNjAuMzMzMzMzNCA0MC43OTQxMjEzLDYwLjMzMzMzMzQgWiBNMzAuMDE0NjIzLDY0LjY2NjY2NjYgQzI4Ljk3NjE5NjcsNjQuNjY2NjY2NiAyNy45NjY4ODUzLDY0LjEzMDkyMDMgMjcuMzk5MTQ3OCw2My4xNTc3MjkxIEMyMi44NjY5NTA3LDU1LjQwMTY5MSAyMi44NjY5NTA3LDQ1Ljc1ODI1MjEgMjcuMzk5MTQ3OCwzOC4wMDIyMTQgQzI4LjI1MzE4MDYsMzYuNTQ3MzQyNSAzMC4xMDY4MTk3LDM2LjA3MDU3NzIgMzEuNTUyODUyOCwzNi45MjA4OTA2IEMzMi45OTQwMzMyLDM3Ljc4NTk0OTMgMzMuNDc0NDI2NywzOS42NzMzNTAyIDMyLjYyMDM5MzksNDEuMTMzMTM2OCBDMjkuMjE4ODE5OCw0Ni45NTc1MzggMjkuMjE4ODE5OCw1NC4yMDI0MDUgMzIuNjIwMzkzOSw2MC4wMzE3MjEzIEMzMy40NzQ0MjY3LDYxLjQ5MTUwOCAzMi45OTQwMzMyLDYzLjM3Mzk5MzggMzEuNTUyODUyOCw2NC4yMzkwNTI0IEMzMS4wNzI0NTk0LDY0LjUyOTA0MzggMzAuNTMzODM2Myw2NC42NjY2NjY2IDMwLjAxNDYyMyw2NC42NjY2NjY2IFogTTQ4Ljg2OTU2NTMsMzQuMTc4NjI5MyBDNDguODY5NTY1MywzMC41NTM4MjM5IDUzLjMwNjgzNDEsMjguNjUzNjgzOCA1Ni4wNzM2NjI3LDMxLjEwMDMwMjEgTDYyLjEwMzc5NzUsMzYuNDM5NzQ1OCBDNjQuMjE4OTk5MSwzOC4zMDk4MDQ0IDY2Ljk3NTQ4NDQsMzkuMzQ3NjExOCA2OS44NDA1NzQyLDM5LjM0NzYxMTggTDcwLjgyODM1NzgsMzkuMzQ3NjExOCBDNzMuNjgzMTA0MywzOS4zNDc2MTE4IDc2LDQxLjU5MzY4NzYgNzYsNDQuMzYxMTczOSBMNzYsNTQuNjg5MTEyIEM3Niw1Ny40NjE2MTE2IDczLjY4MzEwNDMsNTkuNzAyNjczOCA3MC44MjgzNTc4LDU5LjcwMjY3MzggTDY5Ljc4MzY4NjEsNTkuNzAyNjczOCBDNjYuOTE4NTk2Myw1OS43MDI2NzM4IDY0LjE2MjExMTEsNjAuNzQwNDgxMyA2Mi4wNDY5MDk0LDYyLjYxMDUzOTggTDU2LjA3MzY2MjcsNjcuODk5ODQ4IEM1My4zMDY4MzQxLDcwLjM0NjQ2NjIgNDguODY5NTY1Myw2OC40NDYzMjY0IDQ4Ljg2OTU2NTMsNjQuODE2NTA3MiBMNDguODY5NTY1MywzNC4xNzg2MjkzIFoiIGlkPSJTaGFwZSIgZmlsbD0iIzU3NUU3NSIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/library-item/lib-icon--sound.svg":
/*!*********************************************************!*\
  !*** ./src/components/library-item/lib-icon--sound.svg ***!
  \*********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwcHgiIGhlaWdodD0iMTAwcHgiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA1Ni4yICg4MTY3MikgLSBodHRwczovL3NrZXRjaC5jb20gLS0+CiAgICA8dGl0bGU+U291bmQvR2VuZXJhbC9MaWJyYXJ5IFRpbGUgSWNvbi9MVFI8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iU291bmQvR2VuZXJhbC9MaWJyYXJ5LVRpbGUtSWNvbi9MVFIiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik01OS4yMDU4Nzg3LDYwLjMzMzMzMzQgQzU4LjU5NjY5NDcsNjAuMzMzMzMzNCA1Ny45NzA0MzA4LDYwLjE4Njc1OTMgNTcuNDAxMDk5OSw1OS44Nzc5MDY0IEM1NS43MTAxODY5LDU4Ljk1NjU4MyA1NS4xNDY1NDkzLDU2Ljk1MTY1OCA1Ni4xNDg1NzE4LDU1LjM5NjkyNDUgQzU4LjA1NTgzMDQsNTIuNDIzNTYzIDU4LjA1NTgzMDQsNDguNzM4MjY5NCA1Ni4xNDg1NzE4LDQ1Ljc3MDE0MjQgQzU1LjE0NjU0OTMsNDQuMjEwMTc0NCA1NS43MTAxODY5LDQyLjIwNTI0OTEgNTcuNDAxMDk5OSw0MS4yODM5MjU4IEM1OS4xMDkwOTI2LDQwLjM3MzA3MiA2MS4yODM5MzY2LDQwLjg4NjA4MTYgNjIuMjc0NTcyNiw0Mi40MzU1OCBDNjUuNTAyNjc4Nyw0Ny40NjA5ODAyIDY1LjUwMjY3ODcsNTMuNzAwODUyIDYyLjI3NDU3MjYsNTguNzI2MjUyMyBDNjEuNjE0MTQ4OCw1OS43NjI3NDEyIDYwLjQyNDI0NjksNjAuMzMzMzMzNCA1OS4yMDU4Nzg3LDYwLjMzMzMzMzQgWiBNNjkuOTg1Mzc3LDY0LjY2NjY2NjYgQzY5LjQ2NjE2MzcsNjQuNjY2NjY2NiA2OC45Mjc1NDA2LDY0LjUyOTA0MzggNjguNDQ3MTQ3Miw2NC4yMzkwNTI0IEM2Ny4wMDU5NjY4LDYzLjM3Mzk5MzggNjYuNTI1NTczMyw2MS40OTE1MDggNjcuMzc5NjA2MSw2MC4wMzE3MjEzIEM3MC43ODExODAyLDU0LjIwMjQwNSA3MC43ODExODAyLDQ2Ljk1NzUzOCA2Ny4zNzk2MDYxLDQxLjEzMzEzNjggQzY2LjUyNTU3MzMsMzkuNjczMzUwMiA2Ny4wMDU5NjY4LDM3Ljc4NTk0OTMgNjguNDQ3MTQ3MiwzNi45MjA4OTA2IEM2OS44OTMxODAzLDM2LjA3MDU3NzIgNzEuNzQ2ODE5NCwzNi41NDczNDI1IDcyLjYwMDg1MjIsMzguMDAyMjE0IEM3Ny4xMzMwNDkzLDQ1Ljc1ODI1MjEgNzcuMTMzMDQ5Myw1NS40MDE2OTEgNzIuNjAwODUyMiw2My4xNTc3MjkxIEM3Mi4wMzMxMTQ3LDY0LjEzMDkyMDMgNzEuMDIzODAzMyw2NC42NjY2NjY2IDY5Ljk4NTM3Nyw2NC42NjY2NjY2IFogTTUxLjEzMDQzNDcsMzQuMTc4NjI5MyBMNTEuMTMwNDM0Nyw2NC44MTY1MDcyIEM1MS4xMzA0MzQ3LDY4LjQ0NjMyNjQgNDYuNjkzMTY1OSw3MC4zNDY0NjYyIDQzLjkyNjMzNzMsNjcuODk5ODQ4IEwzNy45NTMwOTA2LDYyLjYxMDUzOTggQzM1LjgzNzg4ODksNjAuNzQwNDgxMyAzMy4wODE0MDM3LDU5LjcwMjY3MzggMzAuMjE2MzEzOSw1OS43MDI2NzM4IEwyOS4xNzE2NDIyLDU5LjcwMjY3MzggQzI2LjMxNjg5NTcsNTkuNzAyNjczOCAyNCw1Ny40NjE2MTE2IDI0LDU0LjY4OTExMiBMMjQsNDQuMzYxMTczOSBDMjQsNDEuNTkzNjg3NiAyNi4zMTY4OTU3LDM5LjM0NzYxMTggMjkuMTcxNjQyMiwzOS4zNDc2MTE4IEwzMC4xNTk0MjU4LDM5LjM0NzYxMTggQzMzLjAyNDUxNTYsMzkuMzQ3NjExOCAzNS43ODEwMDA5LDM4LjMwOTgwNDQgMzcuODk2MjAyNSwzNi40Mzk3NDU4IEw0My45MjYzMzczLDMxLjEwMDMwMjEgQzQ2LjY5MzE2NTksMjguNjUzNjgzOCA1MS4xMzA0MzQ3LDMwLjU1MzgyMzkgNTEuMTMwNDM0NywzNC4xNzg2MjkzIFoiIGlkPSJDb21iaW5lZC1TaGFwZSIgZmlsbD0iIzU3NUU3NSIgZmlsbC1ydWxlPSJub256ZXJvIj48L3BhdGg+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/play-button/icon--play.svg":
/*!***************************************************!*\
  !*** ./src/components/play-button/icon--play.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjQ5cHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iLTUgMCA0OSA0OCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDMuMiAoMzkwNjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPnBsYXk8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTcuMjIxNDY1MSw4LjM0NDk5NDQzIEMxOS43NzY2NDE5LDQuMDg2MzY2NTMgMjMuOTIzNDA1Nyw0LjA5MzAzOTQ2IDI2LjQ3NDU3ODcsOC4zNDQ5OTQ0MyBMNDAuMTUyMDk3NCwzMS4xNDA4NTkgQzQyLjcwNzI3NDEsMzUuMzk5NDg2OSA0MC43NDg5NjcyLDM4Ljg1MTc4NjkgMzUuNzcyNjYzNywzOC44NTE3ODY5IEw3LjkyMzM4MDA2LDM4Ljg1MTc4NjkgQzIuOTQ5NTA4OSwzOC44NTE3ODY5IDAuOTkyNzczNDI5LDM1LjM5MjgxNCAzLjU0Mzk0NjQxLDMxLjE0MDg1OSBMMTcuMjIxNDY1MSw4LjM0NDk5NDQzIFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xNi43JSIgeT0iLTE5LjMlIiB3aWR0aD0iMTMzLjUlIiBoZWlnaHQ9IjEzOC42JSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMi41IiBvcGVyYXRvcj0iZGlsYXRlIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93U3ByZWFkT3V0ZXIxIj48L2ZlTW9ycGhvbG9neT4KICAgICAgICAgICAgPGZlT2Zmc2V0IGR4PSIwIiBkeT0iMCIgaW49InNoYWRvd1NwcmVhZE91dGVyMSIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVPZmZzZXQ+CiAgICAgICAgICAgIDxmZUNvbXBvc2l0ZSBpbj0ic2hhZG93T2Zmc2V0T3V0ZXIxIiBpbjI9IlNvdXJjZUFscGhhIiBvcGVyYXRvcj0ib3V0IiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbXBvc2l0ZT4KICAgICAgICAgICAgPGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAuMjk4MDM5MjE2ICAgMCAwIDAgMCAwLjU5MjE1Njg2MyAgIDAgMCAwIDAgMSAgMCAwIDAgMC4xIDAiIHR5cGU9Im1hdHJpeCIgaW49InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbG9yTWF0cml4PgogICAgICAgIDwvZmlsdGVyPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IkRlc2t0b3AtLS0xMjgweDcyMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTYyMy4wMDAwMDAsIC0zNDcuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSJTdGVwLTMtLS1BbHRlcmluZy1TdWdnZXN0ZWQtVHJpbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDQyLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IlBsYXktLy1SZWNvcmQtLy1TdG9wIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MjMuMDAwMDAwLCAzMDcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPGcgaWQ9InBsYXkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIxLjg0OTEzMSwgMjIuMDAyNjU2KSByb3RhdGUoOTAuMDAwMDAwKSB0cmFuc2xhdGUoLTIxLjg0OTEzMSwgLTIyLjAwMjY1NikgIj4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBmaWxsPSJibGFjayIgZmlsbC1vcGFjaXR5PSIxIiBmaWx0ZXI9InVybCgjZmlsdGVyLTIpIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/play-button/icon--stop.svg":
/*!***************************************************!*\
  !*** ./src/components/play-button/icon--stop.svg ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjUycHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iMCAwIDUyIDUyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+c3RvcC1wbGF5YmFjazwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxyZWN0IGlkPSJwYXRoLTEiIHg9IjAiIHk9IjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSI0NCIgcng9IjQiPjwvcmVjdD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xMy42JSIgeT0iLTEzLjYlIiB3aWR0aD0iMTI3LjMlIiBoZWlnaHQ9IjEyNy4zJSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMiIgb3BlcmF0b3I9ImRpbGF0ZSIgaW49IlNvdXJjZUFscGhhIiByZXN1bHQ9InNoYWRvd1NwcmVhZE91dGVyMSI+PC9mZU1vcnBob2xvZ3k+CiAgICAgICAgICAgIDxmZU9mZnNldCBkeD0iMCIgZHk9IjAiIGluPSJzaGFkb3dTcHJlYWRPdXRlcjEiIHJlc3VsdD0ic2hhZG93T2Zmc2V0T3V0ZXIxIj48L2ZlT2Zmc2V0PgogICAgICAgICAgICA8ZmVDb21wb3NpdGUgaW49InNoYWRvd09mZnNldE91dGVyMSIgaW4yPSJTb3VyY2VBbHBoYSIgb3BlcmF0b3I9Im91dCIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb21wb3NpdGU+CiAgICAgICAgICAgIDxmZUNvbG9yTWF0cml4IHZhbHVlcz0iMCAwIDAgMCAwLjI5ODAzOTIxNiAgIDAgMCAwIDAgMC41OTIxNTY4NjMgICAwIDAgMCAwIDEgIDAgMCAwIDAuMSAwIiB0eXBlPSJtYXRyaXgiIGluPSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICA8L2ZpbHRlcj4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MTkuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC00LS0tUGxheWluZy1UcmltIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUGxheS0vLVJlY29yZC0vLVN0b3AiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYyMy4wMDAwMDAsIDMwNy4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8ZyBpZD0ic3RvcC1wbGF5YmFjayI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMSIgZmlsdGVyPSJ1cmwoI2ZpbHRlci0yKSIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iI0ZGRkZGRiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHJlY3Qgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjEiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNDMiIGhlaWdodD0iNDMiIHJ4PSI0Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/lib/libraries/sounds.json":
/*!***************************************!*\
  !*** ./src/lib/libraries/sounds.json ***!
  \***************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('[{"name":"A Bass","tags":["music","instruments","notes"],"assetId":"c04ebf21e5e19342fa1535e4efcdb43b","dataFormat":"","md5ext":"c04ebf21e5e19342fa1535e4efcdb43b.wav","sampleCount":56320,"rate":44100},{"name":"A Elec Bass","tags":["music","instruments","notes"],"assetId":"5cb46ddd903fc2c9976ff881df9273c9","dataFormat":"","md5ext":"5cb46ddd903fc2c9976ff881df9273c9.wav","sampleCount":11840,"rate":44100},{"name":"A Elec Guitar","tags":["music","instruments","notes"],"assetId":"fa5f7fea601e9368dd68449d9a54c995","dataFormat":"","md5ext":"fa5f7fea601e9368dd68449d9a54c995.wav","sampleCount":88200,"rate":44100},{"name":"A Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"0cfa8e84d6a5cd63afa31d541625a9ef","dataFormat":"","md5ext":"0cfa8e84d6a5cd63afa31d541625a9ef.wav","sampleCount":88200,"rate":44100},{"name":"A Guitar","tags":["music","instruments","notes"],"assetId":"ee753e87d212d4b2fb650ca660f1e839","dataFormat":"","md5ext":"ee753e87d212d4b2fb650ca660f1e839.wav","sampleCount":63744,"rate":44100},{"name":"A Minor Ukulele","tags":["music","instruments","notes","chords"],"assetId":"69d25af0fd065da39c71439174efc589","dataFormat":"","md5ext":"69d25af0fd065da39c71439174efc589.wav","sampleCount":36534,"rate":44100},{"name":"A Piano","tags":["music","instruments","notes"],"assetId":"0727959edb2ea0525feed9b0c816991c","dataFormat":"","md5ext":"0727959edb2ea0525feed9b0c816991c.wav","sampleCount":88200,"rate":44100},{"name":"A Sax","tags":["music","instruments","notes"],"assetId":"420991e0d6d99292c6d736963842536a","dataFormat":"","md5ext":"420991e0d6d99292c6d736963842536a.wav","sampleCount":12944,"rate":44100},{"name":"A Trombone","tags":["music","instruments","notes"],"assetId":"863ccc8ba66e6dabbce2a1261c22be0f","dataFormat":"adpcm","md5ext":"863ccc8ba66e6dabbce2a1261c22be0f.wav","sampleCount":17273,"rate":22050},{"name":"A Trumpet","tags":["music","instruments","notes"],"assetId":"d2dd6b4372ca17411965dc92d52b2172","dataFormat":"","md5ext":"d2dd6b4372ca17411965dc92d52b2172.wav","sampleCount":27822,"rate":44100},{"name":"Afro String","tags":[],"assetId":"3477ccfde26047eeb93ff43a21ac7d3d","dataFormat":"","md5ext":"3477ccfde26047eeb93ff43a21ac7d3d.wav","sampleCount":39228,"rate":44100},{"name":"Alert","tags":["effects","electronic","games","space"],"assetId":"f62e3bfccab9c23eee781473c94a009c","dataFormat":"adpcm","md5ext":"f62e3bfccab9c23eee781473c94a009c.wav","sampleCount":22353,"rate":22050},{"name":"Alien Creak1","tags":["effects","space"],"assetId":"0377a7476136e5e8c780c64a4828922d","dataFormat":"","md5ext":"0377a7476136e5e8c780c64a4828922d.wav","sampleCount":32180,"rate":44100},{"name":"Alien Creak2","tags":["effects","space"],"assetId":"21f82b7f1a83c501539c5031aea4fa8c","dataFormat":"","md5ext":"21f82b7f1a83c501539c5031aea4fa8c.wav","sampleCount":33200,"rate":44100},{"name":"B Bass","tags":["music","instruments","notes"],"assetId":"e31dcaf7bcdf58ac2a26533c48936c45","dataFormat":"","md5ext":"e31dcaf7bcdf58ac2a26533c48936c45.wav","sampleCount":51584,"rate":44100},{"name":"B Elec Bass","tags":["music","instruments","notes"],"assetId":"5a0701d0a914223b5288300ac94e90e4","dataFormat":"","md5ext":"5a0701d0a914223b5288300ac94e90e4.wav","sampleCount":12416,"rate":44100},{"name":"B Elec Guitar","tags":["music","instruments","notes"],"assetId":"81f142d0b00189703d7fe9b1f13f6f87","dataFormat":"","md5ext":"81f142d0b00189703d7fe9b1f13f6f87.wav","sampleCount":88200,"rate":44100},{"name":"B Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"9cc77167419f228503dd57fddaa5b2a6","dataFormat":"","md5ext":"9cc77167419f228503dd57fddaa5b2a6.wav","sampleCount":88200,"rate":44100},{"name":"B Guitar","tags":["music","instruments","notes"],"assetId":"2ae2d67de62df8ca54d638b4ad2466c3","dataFormat":"","md5ext":"2ae2d67de62df8ca54d638b4ad2466c3.wav","sampleCount":59008,"rate":44100},{"name":"B Piano","tags":["music","instruments","notes"],"assetId":"86826c6022a46370ed1afae69f1ab1b9","dataFormat":"","md5ext":"86826c6022a46370ed1afae69f1ab1b9.wav","sampleCount":88200,"rate":44100},{"name":"B Sax","tags":["music","instruments","notes"],"assetId":"653ebe92d491b49ad5d8101d629f567b","dataFormat":"","md5ext":"653ebe92d491b49ad5d8101d629f567b.wav","sampleCount":19110,"rate":44100},{"name":"B Trombone","tags":["music","instruments","notes"],"assetId":"85b663229525b73d9f6647f78eb23e0a","dataFormat":"","md5ext":"85b663229525b73d9f6647f78eb23e0a.wav","sampleCount":31044,"rate":44100},{"name":"B Trumpet","tags":["music","instruments","notes"],"assetId":"cad2bc57729942ed9b605145fc9ea65d","dataFormat":"","md5ext":"cad2bc57729942ed9b605145fc9ea65d.wav","sampleCount":29408,"rate":44100},{"name":"Baa","tags":["animals","sheep"],"assetId":"ca694053020e42704bcf1fc01a70f1c3","dataFormat":"adpcm","md5ext":"ca694053020e42704bcf1fc01a70f1c3.wav","sampleCount":42673,"rate":22050},{"name":"Bark","tags":[],"assetId":"cd8fa8390b0efdd281882533fbfcfcfb","dataFormat":"","md5ext":"cd8fa8390b0efdd281882533fbfcfcfb.wav","sampleCount":6336,"rate":44100},{"name":"Basketball Bounce","tags":["sports","effects"],"assetId":"1727f65b5f22d151685b8e5917456a60","dataFormat":"adpcm","md5ext":"1727f65b5f22d151685b8e5917456a60.wav","sampleCount":8129,"rate":22050},{"name":"Bass Beatbox","tags":[],"assetId":"28153621d293c86da0b246d314458faf","dataFormat":"","md5ext":"28153621d293c86da0b246d314458faf.wav","sampleCount":13440,"rate":44100},{"name":"Beat Box1","tags":["music","human","voice","hiphop"],"assetId":"663270af0235bf14c890ba184631675f","dataFormat":"","md5ext":"663270af0235bf14c890ba184631675f.wav","sampleCount":22916,"rate":44100},{"name":"Beat Box2","tags":["music","human","voice","hiphop"],"assetId":"b9b8073f6aa9a60085ad11b0341a4af2","dataFormat":"","md5ext":"b9b8073f6aa9a60085ad11b0341a4af2.wav","sampleCount":22916,"rate":44100},{"name":"Bell Cymbal","tags":[],"assetId":"efddec047de95492f775a1b5b2e8d19e","dataFormat":"","md5ext":"efddec047de95492f775a1b5b2e8d19e.wav","sampleCount":38656,"rate":44100},{"name":"Bell Toll","tags":["effects","dramatic"],"assetId":"25d61e79cbeba4041eebeaebd7bf9598","dataFormat":"","md5ext":"25d61e79cbeba4041eebeaebd7bf9598.wav","sampleCount":180672,"rate":44100},{"name":"Big Boing","tags":["wacky","effects","cartoon"],"assetId":"00d6e72ef8bf7088233e98fbcee0ec6d","dataFormat":"adpcm","md5ext":"00d6e72ef8bf7088233e98fbcee0ec6d.wav","sampleCount":18289,"rate":22050},{"name":"Bird","tags":[],"assetId":"18bd4b634a3f992a16b30344c7d810e0","dataFormat":"","md5ext":"18bd4b634a3f992a16b30344c7d810e0.wav","sampleCount":15360,"rate":44100},{"name":"Birthday","tags":[],"assetId":"89691587a169d935a58c48c3d4e78534","dataFormat":"","md5ext":"89691587a169d935a58c48c3d4e78534.wav","sampleCount":322816,"rate":44100},{"name":"Bite","tags":["wacky","effects","human"],"assetId":"0039635b1d6853face36581784558454","dataFormat":"adpcm","md5ext":"0039635b1d6853face36581784558454.wav","sampleCount":8129,"rate":22050},{"name":"Boing","tags":["effects"],"assetId":"53a3c2e27d1fb5fdb14aaf0cb41e7889","dataFormat":"adpcm","md5ext":"53a3c2e27d1fb5fdb14aaf0cb41e7889.wav","sampleCount":7113,"rate":22050},{"name":"Bonk","tags":["wacky","effects","cartoon"],"assetId":"dd93f7835a407d4de5b2512ec4a6a806","dataFormat":"adpcm","md5ext":"dd93f7835a407d4de5b2512ec4a6a806.wav","sampleCount":14225,"rate":22050},{"name":"Boom Cloud","tags":["effects","games","space","dramatic"],"assetId":"62d87dfb0f873735e59669d965bdbd7d","dataFormat":"adpcm","md5ext":"62d87dfb0f873735e59669d965bdbd7d.wav","sampleCount":88393,"rate":22050},{"name":"Boop Bing Bop","tags":["wacky","effects","cartoon"],"assetId":"66968153be7dce9e5abf62d627ffe40f","dataFormat":"adpcm","md5ext":"66968153be7dce9e5abf62d627ffe40f.wav","sampleCount":55881,"rate":22050},{"name":"Bossa Nova","tags":["loops","music","latin"],"assetId":"04ccc72f32e909292adcaf40348be5f3","dataFormat":"adpcm","md5ext":"04ccc72f32e909292adcaf40348be5f3.wav","sampleCount":137161,"rate":22050},{"name":"Bowling Strike","tags":["sports","effects"],"assetId":"32f3af03ddfbd9cc89c8565678a26813","dataFormat":"adpcm","md5ext":"32f3af03ddfbd9cc89c8565678a26813.wav","sampleCount":27433,"rate":22050},{"name":"Bubbles","tags":[],"assetId":"78b0be9c9c2f664158b886bc7e794095","dataFormat":"","md5ext":"78b0be9c9c2f664158b886bc7e794095.wav","sampleCount":180224,"rate":44100},{"name":"Buzz Whir","tags":[],"assetId":"d4f76ded6bccd765958d15b63804de55","dataFormat":"","md5ext":"d4f76ded6bccd765958d15b63804de55.wav","sampleCount":36148,"rate":44100},{"name":"C Bass","tags":["music","instruments","notes"],"assetId":"c3566ec797b483acde28f790994cc409","dataFormat":"","md5ext":"c3566ec797b483acde28f790994cc409.wav","sampleCount":89216,"rate":44100},{"name":"C Elec Bass","tags":["music","instruments","notes"],"assetId":"69eee3d038ea0f1c34ec9156a789236d","dataFormat":"","md5ext":"69eee3d038ea0f1c34ec9156a789236d.wav","sampleCount":10432,"rate":44100},{"name":"C Elec Guitar","tags":["music","instruments","notes"],"assetId":"0d340de02e14bebaf8dfa0e43eb3f1f9","dataFormat":"","md5ext":"0d340de02e14bebaf8dfa0e43eb3f1f9.wav","sampleCount":88200,"rate":44100},{"name":"C Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"8366ee963cc57ad24a8a35a26f722c2b","dataFormat":"","md5ext":"8366ee963cc57ad24a8a35a26f722c2b.wav","sampleCount":88200,"rate":44100},{"name":"C Guitar","tags":["music","instruments","notes"],"assetId":"22baa07795a9a524614075cdea543793","dataFormat":"","md5ext":"22baa07795a9a524614075cdea543793.wav","sampleCount":89728,"rate":44100},{"name":"C Major Ukulele","tags":["music","instruments","notes","chords"],"assetId":"aa2ca112507b59b5337f341aaa75fb08","dataFormat":"","md5ext":"aa2ca112507b59b5337f341aaa75fb08.wav","sampleCount":36406,"rate":44100},{"name":"C Piano","tags":["music","instruments","notes"],"assetId":"d27ed8d953fe8f03c00f4d733d31d2cc","dataFormat":"","md5ext":"d27ed8d953fe8f03c00f4d733d31d2cc.wav","sampleCount":88200,"rate":44100},{"name":"C Sax","tags":["music","instruments","notes"],"assetId":"4d2c939d6953b5f241a27a62cf72de64","dataFormat":"","md5ext":"4d2c939d6953b5f241a27a62cf72de64.wav","sampleCount":18982,"rate":44100},{"name":"C Trombone","tags":["music","instruments","notes"],"assetId":"821b23a489201a0f21f47ba8528ba47f","dataFormat":"","md5ext":"821b23a489201a0f21f47ba8528ba47f.wav","sampleCount":38106,"rate":44100},{"name":"C Trumpet","tags":["music","instruments","notes"],"assetId":"8970afcdc4e47bb54959a81fe27522bd","dataFormat":"","md5ext":"8970afcdc4e47bb54959a81fe27522bd.wav","sampleCount":26236,"rate":44100},{"name":"C2 Bass","tags":["music","instruments","notes"],"assetId":"667d6c527b79321d398e85b526f15b99","dataFormat":"","md5ext":"667d6c527b79321d398e85b526f15b99.wav","sampleCount":48256,"rate":44100},{"name":"C2 Elec Bass","tags":["music","instruments","notes"],"assetId":"56fc995b8860e713c5948ecd1c2ae572","dataFormat":"","md5ext":"56fc995b8860e713c5948ecd1c2ae572.wav","sampleCount":11584,"rate":44100},{"name":"C2 Elec Guitar","tags":["music","instruments","notes"],"assetId":"3a8ed3129f22cba5b0810bc030d16b5f","dataFormat":"","md5ext":"3a8ed3129f22cba5b0810bc030d16b5f.wav","sampleCount":88200,"rate":44100},{"name":"C2 Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"366c7edbd4dd5cca68bf62902999bd66","dataFormat":"","md5ext":"366c7edbd4dd5cca68bf62902999bd66.wav","sampleCount":88200,"rate":44100},{"name":"C2 Guitar","tags":[],"assetId":"c8d2851bd99d8e0ce6c1f05e4acc7f34","dataFormat":"","md5ext":"c8d2851bd99d8e0ce6c1f05e4acc7f34.wav","sampleCount":55424,"rate":44100},{"name":"C2 Piano","tags":["music","instruments","notes"],"assetId":"75d7d2c9b5d40dd4e1cb268111abf1a2","dataFormat":"","md5ext":"75d7d2c9b5d40dd4e1cb268111abf1a2.wav","sampleCount":88200,"rate":44100},{"name":"C2 Sax","tags":["music","instruments","notes"],"assetId":"ea8d34b18c3d8fe328cea201666458bf","dataFormat":"adpcm","md5ext":"ea8d34b18c3d8fe328cea201666458bf.wav","sampleCount":8129,"rate":22050},{"name":"C2 Trombone","tags":["music","instruments","notes"],"assetId":"68aec107bd3633b2ee40c532eedc3897","dataFormat":"","md5ext":"68aec107bd3633b2ee40c532eedc3897.wav","sampleCount":27808,"rate":44100},{"name":"C2 Trumpet","tags":["music","instruments","notes"],"assetId":"df08249ed5446cc5e10b7ac62faac89b","dataFormat":"","md5ext":"df08249ed5446cc5e10b7ac62faac89b.wav","sampleCount":31698,"rate":44100},{"name":"Car Horn","tags":["effects","transportation"],"assetId":"7c887f6a2ecd1cdb85d5527898d7f7a0","dataFormat":"adpcm","md5ext":"7c887f6a2ecd1cdb85d5527898d7f7a0.wav","sampleCount":42673,"rate":22050},{"name":"Car Passing","tags":["transportation","ambience","background"],"assetId":"c21a5ad00b40b5ce923e56c905c94a9f","dataFormat":"","md5ext":"c21a5ad00b40b5ce923e56c905c94a9f.wav","sampleCount":339968,"rate":44100},{"name":"Car Vroom","tags":["sports","transportation"],"assetId":"ead1da4a87ff6cb53441142f7ac37b8f","dataFormat":"adpcm","md5ext":"ead1da4a87ff6cb53441142f7ac37b8f.wav","sampleCount":43689,"rate":22050},{"name":"Cave","tags":["music","loops"],"assetId":"881f1bf5f301a36efcce4204a44af9ab","dataFormat":"adpcm","md5ext":"881f1bf5f301a36efcce4204a44af9ab.wav","sampleCount":163577,"rate":22050},{"name":"Chatter","tags":["animals","squirrel","chipmunk"],"assetId":"fd8543abeeba255072da239223d2d342","dataFormat":"adpcm","md5ext":"fd8543abeeba255072da239223d2d342.wav","sampleCount":26417,"rate":22050},{"name":"Chee Chee","tags":["animals","monkey"],"assetId":"25f4826cdd61e0a1c623ec2324c16ca0","dataFormat":"","md5ext":"25f4826cdd61e0a1c623ec2324c16ca0.wav","sampleCount":69120,"rate":44100},{"name":"Cheer","tags":["sports","human","voice"],"assetId":"170e05c29d50918ae0b482c2955768c0","dataFormat":"adpcm","md5ext":"170e05c29d50918ae0b482c2955768c0.wav","sampleCount":109729,"rate":22050},{"name":"Chill","tags":["loops","music","electronic","chill"],"assetId":"c4e9e84fd9244ca43986c2bdb6669ae8","dataFormat":"","md5ext":"c4e9e84fd9244ca43986c2bdb6669ae8.wav","sampleCount":352800,"rate":44100},{"name":"Chirp","tags":["animals","bird"],"assetId":"3b8236bbb288019d93ae38362e865972","dataFormat":"adpcm","md5ext":"3b8236bbb288019d93ae38362e865972.wav","sampleCount":6097,"rate":22050},{"name":"Chomp","tags":["effects","human"],"assetId":"0b1e3033140d094563248e61de4039e5","dataFormat":"","md5ext":"0b1e3033140d094563248e61de4039e5.wav","sampleCount":11648,"rate":44100},{"name":"Chord","tags":["music","electronic"],"assetId":"7ffe91cce06c5415df53610d173336e7","dataFormat":"","md5ext":"7ffe91cce06c5415df53610d173336e7.wav","sampleCount":82432,"rate":44100},{"name":"Clang","tags":["effects","games"],"assetId":"4102d78dc98ae81448b140f35fd73e80","dataFormat":"adpcm","md5ext":"4102d78dc98ae81448b140f35fd73e80.wav","sampleCount":27433,"rate":22050},{"name":"Clap Beatbox","tags":[],"assetId":"abc70bb390f8e55f22f32265500d814a","dataFormat":"","md5ext":"abc70bb390f8e55f22f32265500d814a.wav","sampleCount":8448,"rate":44100},{"name":"Clapping","tags":["human"],"assetId":"684ffae7bc3a65e35e9f0aaf7a579dd5","dataFormat":"","md5ext":"684ffae7bc3a65e35e9f0aaf7a579dd5.wav","sampleCount":168320,"rate":44100},{"name":"Classical Piano","tags":["loops","music","classical","bach"],"assetId":"646ea2f42ab04b54f1359ccfac958561","dataFormat":"","md5ext":"646ea2f42ab04b54f1359ccfac958561.wav","sampleCount":305748,"rate":44100},{"name":"Clock Ticking","tags":["effects","home"],"assetId":"a634fcb87894520edbd7a534d1479ec4","dataFormat":"adpcm","md5ext":"a634fcb87894520edbd7a534d1479ec4.wav","sampleCount":109729,"rate":22050},{"name":"Clown Honk","tags":["wacky","horn"],"assetId":"ec66961f188e9b8a9c75771db744d096","dataFormat":"adpcm","md5ext":"ec66961f188e9b8a9c75771db744d096.wav","sampleCount":9145,"rate":22050},{"name":"Coin","tags":["effects","electronic","games"],"assetId":"1f81d88fb419084f4d82ffb859b94ed6","dataFormat":"adpcm","md5ext":"1f81d88fb419084f4d82ffb859b94ed6.wav","sampleCount":4065,"rate":22050},{"name":"Collect","tags":["effects","electronic","games"],"assetId":"32514c51e03db680e9c63857b840ae78","dataFormat":"adpcm","md5ext":"32514c51e03db680e9c63857b840ae78.wav","sampleCount":14225,"rate":22050},{"name":"Computer Beep","tags":[],"assetId":"28c76b6bebd04be1383fe9ba4933d263","dataFormat":"","md5ext":"28c76b6bebd04be1383fe9ba4933d263.wav","sampleCount":38144,"rate":44100},{"name":"Computer Beep2","tags":["effects","electronic"],"assetId":"1da43f6d52d0615da8a250e28100a80d","dataFormat":"","md5ext":"1da43f6d52d0615da8a250e28100a80d.wav","sampleCount":76800,"rate":44100},{"name":"Connect","tags":["effects","electronic","games"],"assetId":"9aad12085708ccd279297d4bea9c5ae0","dataFormat":"adpcm","md5ext":"9aad12085708ccd279297d4bea9c5ae0.wav","sampleCount":23369,"rate":22050},{"name":"Cough1","tags":["human"],"assetId":"98ec3e1eeb7893fca519aa52cc1ef3c1","dataFormat":"","md5ext":"98ec3e1eeb7893fca519aa52cc1ef3c1.wav","sampleCount":30064,"rate":44100},{"name":"Cough2","tags":["human"],"assetId":"467fe8ef3cab475af4b3088fd1261510","dataFormat":"","md5ext":"467fe8ef3cab475af4b3088fd1261510.wav","sampleCount":33224,"rate":44100},{"name":"Crank","tags":["effects"],"assetId":"a54f8ce520a0b9fff3cd53817e280ede","dataFormat":"adpcm","md5ext":"a54f8ce520a0b9fff3cd53817e280ede.wav","sampleCount":100585,"rate":22050},{"name":"Crash Beatbox","tags":[],"assetId":"725e29369e9138a43f11e0e5eb3eb562","dataFormat":"","md5ext":"725e29369e9138a43f11e0e5eb3eb562.wav","sampleCount":53766,"rate":44100},{"name":"Crash Cymbal","tags":[],"assetId":"f2c47a46f614f467a7ac802ed9ec3d8e","dataFormat":"","md5ext":"f2c47a46f614f467a7ac802ed9ec3d8e.wav","sampleCount":50440,"rate":44100},{"name":"Crazy Laugh","tags":["human","cartoon","voice"],"assetId":"2293a751b71a2df8cdce1bec5558cc1e","dataFormat":"adpcm","md5ext":"2293a751b71a2df8cdce1bec5558cc1e.wav","sampleCount":37593,"rate":22050},{"name":"Cricket","tags":["animals","insects","bugs"],"assetId":"a2b3cac37065c109aac17ed46005445e","dataFormat":"","md5ext":"a2b3cac37065c109aac17ed46005445e.wav","sampleCount":7346,"rate":44100},{"name":"Crickets","tags":["animals","insects","bugs","ambience","background"],"assetId":"cae6206eb3c57bb8c4b3e2ca362dfa6d","dataFormat":"","md5ext":"cae6206eb3c57bb8c4b3e2ca362dfa6d.wav","sampleCount":184320,"rate":44100},{"name":"Croak","tags":["animals","frog","toad"],"assetId":"c6ce0aadb89903a43f76fc20ea57633e","dataFormat":"adpcm","md5ext":"c6ce0aadb89903a43f76fc20ea57633e.wav","sampleCount":7113,"rate":22050},{"name":"Crowd Gasp","tags":["voice","human"],"assetId":"0eaf773c9d1b06e801e7b5fd56298801","dataFormat":"adpcm","md5ext":"0eaf773c9d1b06e801e7b5fd56298801.wav","sampleCount":27433,"rate":22050},{"name":"Crowd Laugh","tags":["voice","human"],"assetId":"f4942ab2532087118e11b0c4d4e0e342","dataFormat":"adpcm","md5ext":"f4942ab2532087118e11b0c4d4e0e342.wav","sampleCount":92457,"rate":22050},{"name":"Crunch","tags":["effects","electronic","games"],"assetId":"cac3341417949acc66781308a254529c","dataFormat":"adpcm","md5ext":"cac3341417949acc66781308a254529c.wav","sampleCount":5081,"rate":22050},{"name":"Cymbal","tags":["music","percussion","electronic"],"assetId":"7c5405a9cf561f65a941aff10e661593","dataFormat":"adpcm","md5ext":"7c5405a9cf561f65a941aff10e661593.wav","sampleCount":24385,"rate":22050},{"name":"Cymbal Crash","tags":["music","percussion"],"assetId":"fa2c9da1d4fd70207ab749851853cb50","dataFormat":"","md5ext":"fa2c9da1d4fd70207ab749851853cb50.wav","sampleCount":50438,"rate":44100},{"name":"Cymbal Echo","tags":["music","loops","hiphop"],"assetId":"bb243badd1201b2607bf2513df10cd97","dataFormat":"","md5ext":"bb243badd1201b2607bf2513df10cd97.wav","sampleCount":88652,"rate":44100},{"name":"D Bass","tags":["music","instruments","notes"],"assetId":"5a3ae8a2665f50fdc38cc301fbac79ba","dataFormat":"","md5ext":"5a3ae8a2665f50fdc38cc301fbac79ba.wav","sampleCount":80384,"rate":44100},{"name":"D Elec Bass","tags":["music","instruments","notes"],"assetId":"67a6d1aa68233a2fa641aee88c7f051f","dataFormat":"","md5ext":"67a6d1aa68233a2fa641aee88c7f051f.wav","sampleCount":11136,"rate":44100},{"name":"D Elec Guitar","tags":["music","instruments","notes"],"assetId":"1b5de9866801eb2f9d4f57c7c3b473f5","dataFormat":"","md5ext":"1b5de9866801eb2f9d4f57c7c3b473f5.wav","sampleCount":88200,"rate":44100},{"name":"D Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"835f136ca8d346a17b4d4baf8405be37","dataFormat":"","md5ext":"835f136ca8d346a17b4d4baf8405be37.wav","sampleCount":88200,"rate":44100},{"name":"D Guitar","tags":["music","instruments","notes"],"assetId":"2dbcfae6a55738f94bbb40aa5fcbf7ce","dataFormat":"","md5ext":"2dbcfae6a55738f94bbb40aa5fcbf7ce.wav","sampleCount":82240,"rate":44100},{"name":"D Piano","tags":["music","instruments","notes"],"assetId":"51381ac422605ee8c7d64cfcbfd75efc","dataFormat":"","md5ext":"51381ac422605ee8c7d64cfcbfd75efc.wav","sampleCount":88200,"rate":44100},{"name":"D Sax","tags":["music","instruments","notes"],"assetId":"39f41954a73c0e15d842061e1a4c5e1d","dataFormat":"","md5ext":"39f41954a73c0e15d842061e1a4c5e1d.wav","sampleCount":19110,"rate":44100},{"name":"D Trombone","tags":["music","instruments","notes"],"assetId":"f3afca380ba74372d611d3f518c2f35b","dataFormat":"","md5ext":"f3afca380ba74372d611d3f518c2f35b.wav","sampleCount":34678,"rate":44100},{"name":"D Trumpet","tags":["music","instruments","notes"],"assetId":"0b1345b8fe2ba3076fedb4f3ae48748a","dataFormat":"","md5ext":"0b1345b8fe2ba3076fedb4f3ae48748a.wav","sampleCount":25404,"rate":44100},{"name":"Dance Around","tags":["music","electronic","loops"],"assetId":"8bcea76415eaf98ec1cbc3825845b934","dataFormat":"adpcm","md5ext":"8bcea76415eaf98ec1cbc3825845b934.wav","sampleCount":343409,"rate":22050},{"name":"Dance Celebrate","tags":["music","loops","electronic"],"assetId":"0edb8fb88af19e6e17d0f8cf64c1d136","dataFormat":"adpcm","md5ext":"0edb8fb88af19e6e17d0f8cf64c1d136.wav","sampleCount":176785,"rate":22050},{"name":"Dance Chill Out","tags":["music","electronic","loops"],"assetId":"b235da45581b1f212c9e9cce70d2a2dc","dataFormat":"adpcm","md5ext":"b235da45581b1f212c9e9cce70d2a2dc.wav","sampleCount":223521,"rate":22050},{"name":"Dance Energetic","tags":["loops","music","electronic","EDM"],"assetId":"e213e09ed852c621ba87cde7f95eec79","dataFormat":"","md5ext":"e213e09ed852c621ba87cde7f95eec79.wav","sampleCount":352800,"rate":44100},{"name":"Dance Funky","tags":["music","electronic","loops"],"assetId":"a8383eaddc02d33714dc5832c02ccf13","dataFormat":"adpcm","md5ext":"a8383eaddc02d33714dc5832c02ccf13.wav","sampleCount":111761,"rate":22050},{"name":"Dance Head Nod","tags":["music","electronic","loops"],"assetId":"65e8a47d55df3f4cb17722959f6220db","dataFormat":"adpcm","md5ext":"65e8a47d55df3f4cb17722959f6220db.wav","sampleCount":124969,"rate":22050},{"name":"Dance Magic","tags":["music","electronic","loops"],"assetId":"042309f190183383c0b1c1fc3edc2e84","dataFormat":"adpcm","md5ext":"042309f190183383c0b1c1fc3edc2e84.wav","sampleCount":187961,"rate":22050},{"name":"Dance Sitar","tags":["loops","music","india","tabla"],"assetId":"c4e893b927524ffd669898f69d096fd8","dataFormat":"adpcm","md5ext":"c4e893b927524ffd669898f69d096fd8.wav","sampleCount":110745,"rate":22050},{"name":"Dance Slow Mo","tags":["music","electronic","loops"],"assetId":"329ee6f3418c0a569418e102e620edf0","dataFormat":"adpcm","md5ext":"329ee6f3418c0a569418e102e620edf0.wav","sampleCount":446025,"rate":22050},{"name":"Dance Snare Beat","tags":["music","electronic","loops"],"assetId":"562587bdb75e3a8124cdaa46ba0f648b","dataFormat":"adpcm","md5ext":"562587bdb75e3a8124cdaa46ba0f648b.wav","sampleCount":176785,"rate":22050},{"name":"Dance Space","tags":["music","electronic","loops"],"assetId":"e15333f5ffaf08e145ace1610fccd67d","dataFormat":"adpcm","md5ext":"e15333f5ffaf08e145ace1610fccd67d.wav","sampleCount":88393,"rate":22050},{"name":"Disconnect","tags":["effects","electronic","games"],"assetId":"56df0714ed1ed455a2befd787a077214","dataFormat":"adpcm","md5ext":"56df0714ed1ed455a2befd787a077214.wav","sampleCount":28449,"rate":22050},{"name":"Dog1","tags":["animals"],"assetId":"b15adefc3c12f758b6dc6a045362532f","dataFormat":"","md5ext":"b15adefc3c12f758b6dc6a045362532f.wav","sampleCount":7344,"rate":44100},{"name":"Dog2","tags":["animals"],"assetId":"cd8fa8390b0efdd281882533fbfcfcfb","dataFormat":"","md5ext":"cd8fa8390b0efdd281882533fbfcfcfb.wav","sampleCount":6336,"rate":44100},{"name":"Door Closing","tags":["effects","home"],"assetId":"d8c78c6c272cca91342435ff543c1274","dataFormat":"adpcm","md5ext":"d8c78c6c272cca91342435ff543c1274.wav","sampleCount":8129,"rate":22050},{"name":"Door Creak","tags":["effects","home"],"assetId":"56985da9c052a5e26007c99aa5a958f7","dataFormat":"","md5ext":"56985da9c052a5e26007c99aa5a958f7.wav","sampleCount":217088,"rate":44100},{"name":"Doorbell","tags":["effects","home"],"assetId":"b67db6ed07f882e52a9ef4dbb76f5f64","dataFormat":"adpcm","md5ext":"b67db6ed07f882e52a9ef4dbb76f5f64.wav","sampleCount":109729,"rate":22050},{"name":"Drip Drop","tags":["music","electronic","loops"],"assetId":"3249e61fa135d0a1d68ff515ba3bd92f","dataFormat":"adpcm","md5ext":"3249e61fa135d0a1d68ff515ba3bd92f.wav","sampleCount":62993,"rate":22050},{"name":"Drive Around","tags":["music","loops","electronic"],"assetId":"a3a85fb8564b0266f50a9c091087b7aa","dataFormat":"","md5ext":"a3a85fb8564b0266f50a9c091087b7aa.wav","sampleCount":88192,"rate":44100},{"name":"Drum","tags":["music","percussion","loops","hiphop","jazz"],"assetId":"f730246174873cd4ae4127c83e475b50","dataFormat":"adpcm","md5ext":"f730246174873cd4ae4127c83e475b50.wav","sampleCount":107697,"rate":22050},{"name":"Drum Bass1","tags":[],"assetId":"48328c874353617451e4c7902cc82817","dataFormat":"","md5ext":"48328c874353617451e4c7902cc82817.wav","sampleCount":13056,"rate":44100},{"name":"Drum Bass2","tags":[],"assetId":"711a1270d1cf2e5de9b145ee539213e4","dataFormat":"adpcm","md5ext":"711a1270d1cf2e5de9b145ee539213e4.wav","sampleCount":4065,"rate":22050},{"name":"Drum Bass3","tags":[],"assetId":"c21704337b16359ea631b5f8eb48f765","dataFormat":"","md5ext":"c21704337b16359ea631b5f8eb48f765.wav","sampleCount":17152,"rate":44100},{"name":"Drum Boing","tags":["effects","wacky","cartoon","percussion"],"assetId":"5f4216970527d5a2e259758ba12e6a1b","dataFormat":"adpcm","md5ext":"5f4216970527d5a2e259758ba12e6a1b.wav","sampleCount":19305,"rate":22050},{"name":"Drum Buzz","tags":["music","electronic","percussion"],"assetId":"3650dc4262bcc5010c0d8fa8d7c670cf","dataFormat":"","md5ext":"3650dc4262bcc5010c0d8fa8d7c670cf.wav","sampleCount":22968,"rate":44100},{"name":"Drum Funky","tags":["music","loops","hiphop"],"assetId":"fb56022366d21b299cbc3fd5e16000c2","dataFormat":"adpcm","md5ext":"fb56022366d21b299cbc3fd5e16000c2.wav","sampleCount":44705,"rate":22050},{"name":"Drum Jam","tags":["music","loops","percussion"],"assetId":"8b5486ccc806e97e83049d25b071f7e4","dataFormat":"","md5ext":"8b5486ccc806e97e83049d25b071f7e4.wav","sampleCount":88576,"rate":44100},{"name":"Drum Machine","tags":["music","electronic","loops"],"assetId":"f9d53d773b42e16df3dfca6174015592","dataFormat":"adpcm","md5ext":"f9d53d773b42e16df3dfca6174015592.wav","sampleCount":106681,"rate":22050},{"name":"Drum Roll","tags":["wacky","percussion"],"assetId":"fb12e119d7a88a7f75ab980243f75073","dataFormat":"adpcm","md5ext":"fb12e119d7a88a7f75ab980243f75073.wav","sampleCount":38609,"rate":22050},{"name":"Drum Satellite","tags":["music","loops","percussion"],"assetId":"079067d7909f791b29f8be1c00fc2131","dataFormat":"","md5ext":"079067d7909f791b29f8be1c00fc2131.wav","sampleCount":88192,"rate":44100},{"name":"Drum Set1","tags":["music","percussion","jazz","loops"],"assetId":"38a2bb8129bddb4e8eaa06781cfa3040","dataFormat":"adpcm","md5ext":"38a2bb8129bddb4e8eaa06781cfa3040.wav","sampleCount":46737,"rate":22050},{"name":"Drum Set2","tags":["music","percussion","jazz","loops"],"assetId":"738e871fda577295e8beb9021f670e28","dataFormat":"adpcm","md5ext":"738e871fda577295e8beb9021f670e28.wav","sampleCount":37593,"rate":22050},{"name":"Dubstep","tags":["loops","music","electronic","EDM"],"assetId":"906af1e30f19a919d203b2eb307e04ac","dataFormat":"adpcm","md5ext":"906af1e30f19a919d203b2eb307e04ac.wav","sampleCount":151385,"rate":22050},{"name":"Duck","tags":["animals"],"assetId":"af5b039e1b05e0ccb12944f648a8884e","dataFormat":"","md5ext":"af5b039e1b05e0ccb12944f648a8884e.wav","sampleCount":11584,"rate":44100},{"name":"Dun Dun Dunnn","tags":["effects","surprise","wacky","dramatic"],"assetId":"e956a99ab9ac64cfb5c6b2d8b1e949eb","dataFormat":"adpcm","md5ext":"e956a99ab9ac64cfb5c6b2d8b1e949eb.wav","sampleCount":64009,"rate":22050},{"name":"E Bass","tags":["music","instruments","notes"],"assetId":"0657e39bae81a232b01a18f727d3b891","dataFormat":"","md5ext":"0657e39bae81a232b01a18f727d3b891.wav","sampleCount":72320,"rate":44100},{"name":"E Elec Bass","tags":["music","instruments","notes"],"assetId":"0704b8ceabe54f1dcedda8c98f1119fd","dataFormat":"","md5ext":"0704b8ceabe54f1dcedda8c98f1119fd.wav","sampleCount":11382,"rate":44100},{"name":"E Elec Guitar","tags":["music","instruments","notes"],"assetId":"2e6a6ae3e0f72bf78c74def8130f459a","dataFormat":"","md5ext":"2e6a6ae3e0f72bf78c74def8130f459a.wav","sampleCount":88200,"rate":44100},{"name":"E Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"ab3c198f8e36efff14f0a5bad35fa3cd","dataFormat":"","md5ext":"ab3c198f8e36efff14f0a5bad35fa3cd.wav","sampleCount":88200,"rate":44100},{"name":"E Guitar","tags":["music","instruments","notes"],"assetId":"4b5d1da83e59bf35578324573c991666","dataFormat":"","md5ext":"4b5d1da83e59bf35578324573c991666.wav","sampleCount":76800,"rate":44100},{"name":"E Piano","tags":["music","instruments","notes"],"assetId":"c818fdfaf8a0efcb562e24e794700a57","dataFormat":"","md5ext":"c818fdfaf8a0efcb562e24e794700a57.wav","sampleCount":88200,"rate":44100},{"name":"E Sax","tags":["music","instruments","notes"],"assetId":"3568b7dfe173fab6877a9ff1dcbcf1aa","dataFormat":"","md5ext":"3568b7dfe173fab6877a9ff1dcbcf1aa.wav","sampleCount":14978,"rate":44100},{"name":"E Trombone","tags":["music","instruments","notes"],"assetId":"c859fb0954acaa25c4b329df5fb76434","dataFormat":"","md5ext":"c859fb0954acaa25c4b329df5fb76434.wav","sampleCount":33398,"rate":44100},{"name":"E Trumpet","tags":["music","instruments","notes"],"assetId":"494295a92314cadb220945a6711c568c","dataFormat":"adpcm","md5ext":"494295a92314cadb220945a6711c568c.wav","sampleCount":9145,"rate":22050},{"name":"Eggs","tags":["music","loops"],"assetId":"659de1f3826ece8dbeca948884835f14","dataFormat":"adpcm","md5ext":"659de1f3826ece8dbeca948884835f14.wav","sampleCount":336297,"rate":22050},{"name":"Elec Piano A Minor","tags":["music","notes","instruments"],"assetId":"8fe470b5f2fb58364b153fe647adcbbf","dataFormat":"","md5ext":"8fe470b5f2fb58364b153fe647adcbbf.wav","sampleCount":88200,"rate":44100},{"name":"Elec Piano C Major","tags":["music","notes","instruments"],"assetId":"228429930dfc60f48d75ce8e14291416","dataFormat":"","md5ext":"228429930dfc60f48d75ce8e14291416.wav","sampleCount":88200,"rate":44100},{"name":"Elec Piano F Major","tags":["music","notes","instruments"],"assetId":"740098316ed06d9a64c14b93f65c5da5","dataFormat":"","md5ext":"740098316ed06d9a64c14b93f65c5da5.wav","sampleCount":88200,"rate":44100},{"name":"Elec Piano G Major","tags":["music","notes","instruments"],"assetId":"5a5f5de80bcdf782250e889747b374bd","dataFormat":"","md5ext":"5a5f5de80bcdf782250e889747b374bd.wav","sampleCount":87816,"rate":44100},{"name":"Elec Piano Loop","tags":["music","notes","instruments","loops"],"assetId":"7b4822ccca655db47de0880bab0e7bd9","dataFormat":"","md5ext":"7b4822ccca655db47de0880bab0e7bd9.wav","sampleCount":87688,"rate":44100},{"name":"Emotional Piano","tags":["loops","music","chill","calm"],"assetId":"c587075453ace1584cf155d6a8de604d","dataFormat":"","md5ext":"c587075453ace1584cf155d6a8de604d.wav","sampleCount":330180,"rate":44100},{"name":"Engine","tags":["effects","transportation"],"assetId":"f5c4e2311024f18c989e53f9b3448db8","dataFormat":"adpcm","md5ext":"f5c4e2311024f18c989e53f9b3448db8.wav","sampleCount":172721,"rate":22050},{"name":"F Bass","tags":["music","instruments","notes"],"assetId":"ea21bdae86f70d60b28f1dddcf50d104","dataFormat":"","md5ext":"ea21bdae86f70d60b28f1dddcf50d104.wav","sampleCount":68736,"rate":44100},{"name":"F Elec Bass","tags":["music","instruments","notes"],"assetId":"45eedb4ce62a9cbbd2207824b94a4641","dataFormat":"","md5ext":"45eedb4ce62a9cbbd2207824b94a4641.wav","sampleCount":10624,"rate":44100},{"name":"F Elec Guitar","tags":["music","instruments","notes"],"assetId":"5eb00f15f21f734986aa45156d44478d","dataFormat":"","md5ext":"5eb00f15f21f734986aa45156d44478d.wav","sampleCount":88200,"rate":44100},{"name":"F Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"dc5e368fc0d0dad1da609bfc3e29aa15","dataFormat":"","md5ext":"dc5e368fc0d0dad1da609bfc3e29aa15.wav","sampleCount":88200,"rate":44100},{"name":"F Guitar","tags":["music","instruments","notes"],"assetId":"b51d086aeb1921ec405561df52ecbc50","dataFormat":"","md5ext":"b51d086aeb1921ec405561df52ecbc50.wav","sampleCount":72832,"rate":44100},{"name":"F Major Ukulele","tags":["music","instruments","notes","chords"],"assetId":"cd0ab5d1b0120c6ed92a1654ccf81376","dataFormat":"","md5ext":"cd0ab5d1b0120c6ed92a1654ccf81376.wav","sampleCount":36470,"rate":44100},{"name":"F Piano","tags":["music","instruments","notes"],"assetId":"cdab3cce84f74ecf53e3941c6a003b5e","dataFormat":"","md5ext":"cdab3cce84f74ecf53e3941c6a003b5e.wav","sampleCount":88200,"rate":44100},{"name":"F Sax","tags":["music","instruments","notes"],"assetId":"2ae3083817bcd595e26ea2884b6684d5","dataFormat":"adpcm","md5ext":"2ae3083817bcd595e26ea2884b6684d5.wav","sampleCount":8129,"rate":22050},{"name":"F Trombone","tags":["music","instruments","notes"],"assetId":"d6758470457aac2aa712717a676a5163","dataFormat":"","md5ext":"d6758470457aac2aa712717a676a5163.wav","sampleCount":38746,"rate":44100},{"name":"F Trumpet","tags":["music","instruments","notes"],"assetId":"5fa3108b119ca266029b4caa340a7cd0","dataFormat":"","md5ext":"5fa3108b119ca266029b4caa340a7cd0.wav","sampleCount":25532,"rate":44100},{"name":"Fairydust","tags":[],"assetId":"b92de59d992a655c1b542223a784cda6","dataFormat":"","md5ext":"b92de59d992a655c1b542223a784cda6.wav","sampleCount":22494,"rate":44100},{"name":"Finger Snap","tags":["effects","percussion","human"],"assetId":"99d02ffb3212d86b3e5b173b6f33f835","dataFormat":"","md5ext":"99d02ffb3212d86b3e5b173b6f33f835.wav","sampleCount":7940,"rate":44100},{"name":"Flam Snare","tags":[],"assetId":"3b6cce9f8c56c0537ca61eee3945cd1d","dataFormat":"","md5ext":"3b6cce9f8c56c0537ca61eee3945cd1d.wav","sampleCount":8832,"rate":44100},{"name":"Footsteps","tags":["effects","human"],"assetId":"c893b0a9b3e2e0594f1f921a12aa66be","dataFormat":"","md5ext":"c893b0a9b3e2e0594f1f921a12aa66be.wav","sampleCount":235520,"rate":44100},{"name":"G Bass","tags":["music","instruments","notes"],"assetId":"05c192194e8f1944514dce3833e33439","dataFormat":"","md5ext":"05c192194e8f1944514dce3833e33439.wav","sampleCount":61952,"rate":44100},{"name":"G Elec Bass","tags":["music","instruments","notes"],"assetId":"97b187d72219b994a6ef6a5a6b09605c","dataFormat":"","md5ext":"97b187d72219b994a6ef6a5a6b09605c.wav","sampleCount":11136,"rate":44100},{"name":"G Elec Guitar","tags":["music","instruments","notes"],"assetId":"cd0d0e7dad415b2ffa2ba7a61860eaf8","dataFormat":"","md5ext":"cd0d0e7dad415b2ffa2ba7a61860eaf8.wav","sampleCount":88200,"rate":44100},{"name":"G Elec Piano","tags":["music","note","piano","keyboard"],"assetId":"39525f6545d62a95d05153f92d63301a","dataFormat":"","md5ext":"39525f6545d62a95d05153f92d63301a.wav","sampleCount":88200,"rate":44100},{"name":"G Guitar","tags":["music","instruments","notes"],"assetId":"98a835713ecea2f3ef9f4f442d52ad20","dataFormat":"","md5ext":"98a835713ecea2f3ef9f4f442d52ad20.wav","sampleCount":67200,"rate":44100},{"name":"G Piano","tags":["music","instruments","notes"],"assetId":"42bb2ed28e7023e111b33220e1594a6f","dataFormat":"","md5ext":"42bb2ed28e7023e111b33220e1594a6f.wav","sampleCount":88200,"rate":44100},{"name":"G Sax","tags":["music","instruments","notes"],"assetId":"cefba5de46adfe5702485e0934bb1e13","dataFormat":"adpcm","md5ext":"cefba5de46adfe5702485e0934bb1e13.wav","sampleCount":8129,"rate":22050},{"name":"G Trombone","tags":["music","instruments","notes"],"assetId":"9436fd7a0eacb4a6067e7db14236dde1","dataFormat":"","md5ext":"9436fd7a0eacb4a6067e7db14236dde1.wav","sampleCount":34358,"rate":44100},{"name":"G Trumpet","tags":["music","instruments","notes"],"assetId":"e84afda25975f14b364118591538ccf4","dataFormat":"","md5ext":"e84afda25975f14b364118591538ccf4.wav","sampleCount":29280,"rate":44100},{"name":"G Ukulele","tags":["music","instruments","notes","chords"],"assetId":"d20218f92ee606277658959005538e2d","dataFormat":"","md5ext":"d20218f92ee606277658959005538e2d.wav","sampleCount":36470,"rate":44100},{"name":"Gallop","tags":["animals","horse"],"assetId":"8388c266cd774a8e8c8796155b18ef47","dataFormat":"adpcm","md5ext":"8388c266cd774a8e8c8796155b18ef47.wav","sampleCount":36577,"rate":22050},{"name":"Garden","tags":["music","loops"],"assetId":"7c25f6d39011cd2ee5ffb1af539d9d0c","dataFormat":"adpcm","md5ext":"7c25f6d39011cd2ee5ffb1af539d9d0c.wav","sampleCount":371857,"rate":22050},{"name":"Glass Breaking","tags":["effects"],"assetId":"4b33c58ba14e4555373fa2478b3f891f","dataFormat":"adpcm","md5ext":"4b33c58ba14e4555373fa2478b3f891f.wav","sampleCount":52833,"rate":22050},{"name":"Glug","tags":["effects","potion","drink","water"],"assetId":"5606722c6105f3c58f9689a958f5c45f","dataFormat":"adpcm","md5ext":"5606722c6105f3c58f9689a958f5c45f.wav","sampleCount":12193,"rate":22050},{"name":"Goal Cheer","tags":["sports","human","voice"],"assetId":"a434069c58e79d42f5d21abb1c318919","dataFormat":"adpcm","md5ext":"a434069c58e79d42f5d21abb1c318919.wav","sampleCount":84329,"rate":22050},{"name":"Gong","tags":["music","percussion"],"assetId":"9d30c38443691e9626d510546d98327c","dataFormat":"","md5ext":"9d30c38443691e9626d510546d98327c.wav","sampleCount":457728,"rate":44100},{"name":"Goose","tags":["animals","birds"],"assetId":"16a3b9d516e125cdb2ad74cd8d205d71","dataFormat":"","md5ext":"16a3b9d516e125cdb2ad74cd8d205d71.wav","sampleCount":16416,"rate":44100},{"name":"Growl","tags":["animals","dog"],"assetId":"79d052b0921d2078d42389328b1be168","dataFormat":"adpcm","md5ext":"79d052b0921d2078d42389328b1be168.wav","sampleCount":19305,"rate":22050},{"name":"Grunt","tags":["animals","buffalo"],"assetId":"caa0a1685ef7a5334413834c6c818c5a","dataFormat":"adpcm","md5ext":"caa0a1685ef7a5334413834c6c818c5a.wav","sampleCount":21337,"rate":22050},{"name":"Guitar Chords1","tags":["music","instruments","loops"],"assetId":"2b1a5bc63580d8625cf24ff3d7622c0b","dataFormat":"adpcm","md5ext":"2b1a5bc63580d8625cf24ff3d7622c0b.wav","sampleCount":123953,"rate":22050},{"name":"Guitar Chords2","tags":["music","instruments","loops"],"assetId":"e956f15da397a13fae0c90d9fe4571fb","dataFormat":"adpcm","md5ext":"e956f15da397a13fae0c90d9fe4571fb.wav","sampleCount":159513,"rate":22050},{"name":"Guitar Strum","tags":["music","instruments","chords"],"assetId":"29000fa713f70765147ee0551fa42d9e","dataFormat":"","md5ext":"29000fa713f70765147ee0551fa42d9e.wav","sampleCount":100864,"rate":44100},{"name":"Hand Clap","tags":["human","percussion"],"assetId":"9502142875e67f7b0292a117a27e9563","dataFormat":"","md5ext":"9502142875e67f7b0292a117a27e9563.wav","sampleCount":4928,"rate":44100},{"name":"Head Shake","tags":["effects","wacky","cartoon"],"assetId":"e56fdc9f76d035ff01f4e7b39e9e9989","dataFormat":"adpcm","md5ext":"e56fdc9f76d035ff01f4e7b39e9e9989.wav","sampleCount":20321,"rate":22050},{"name":"Hey","tags":["human","voice"],"assetId":"ec7c272faa862c9f8f731792e686e3c9","dataFormat":"adpcm","md5ext":"ec7c272faa862c9f8f731792e686e3c9.wav","sampleCount":6097,"rate":22050},{"name":"Hi Beatbox","tags":[],"assetId":"5a07847bf246c227204728b05a3fc8f3","dataFormat":"","md5ext":"5a07847bf246c227204728b05a3fc8f3.wav","sampleCount":11712,"rate":44100},{"name":"Hi Na Tabla","tags":["drums","instrument","percussion"],"assetId":"35b42d98c43404a5b1b52fb232a62bd7","dataFormat":"","md5ext":"35b42d98c43404a5b1b52fb232a62bd7.wav","sampleCount":8192,"rate":44100},{"name":"Hi Tun Tabla","tags":["drums","instrument","percussion"],"assetId":"da734693dfa6a9a7eccdc7f9a0ca9840","dataFormat":"","md5ext":"da734693dfa6a9a7eccdc7f9a0ca9840.wav","sampleCount":37312,"rate":44100},{"name":"High Conga","tags":["drums","instrument","percussion"],"assetId":"16144544de90e98a92a265d4fc3241ea","dataFormat":"","md5ext":"16144544de90e98a92a265d4fc3241ea.wav","sampleCount":16384,"rate":44100},{"name":"High Hat","tags":["music","percussion","drums"],"assetId":"0d91b2759ac861d156235f5ecf8d3218","dataFormat":"adpcm","md5ext":"0d91b2759ac861d156235f5ecf8d3218.wav","sampleCount":3049,"rate":22050},{"name":"High Tom","tags":[],"assetId":"d623f99b3c8d33932eb2c6c9cfd817c5","dataFormat":"","md5ext":"d623f99b3c8d33932eb2c6c9cfd817c5.wav","sampleCount":24640,"rate":44100},{"name":"High Whoosh","tags":["effects","games"],"assetId":"6a10c380af8c400f8f6eea84eb28bd12","dataFormat":"adpcm","md5ext":"6a10c380af8c400f8f6eea84eb28bd12.wav","sampleCount":7113,"rate":22050},{"name":"Hihat Beatbox","tags":["human","percussion","music","hiphop"],"assetId":"5a07847bf246c227204728b05a3fc8f3","dataFormat":"","md5ext":"5a07847bf246c227204728b05a3fc8f3.wav","sampleCount":11712,"rate":44100},{"name":"Hihat Cymbal","tags":[],"assetId":"2d01f60d0f20ab39facbf707899c6b2a","dataFormat":"","md5ext":"2d01f60d0f20ab39facbf707899c6b2a.wav","sampleCount":5504,"rate":44100},{"name":"Hip Hop","tags":["music","loops","hiphop"],"assetId":"7ed8ce1853bde6dcbc6f7f5a1c65ae47","dataFormat":"adpcm","md5ext":"7ed8ce1853bde6dcbc6f7f5a1c65ae47.wav","sampleCount":109729,"rate":22050},{"name":"Horse","tags":["animals","effects"],"assetId":"45ffcf97ee2edca0199ff5aa71a5b72e","dataFormat":"","md5ext":"45ffcf97ee2edca0199ff5aa71a5b72e.wav","sampleCount":57856,"rate":44100},{"name":"Horse Gallop","tags":[],"assetId":"058a34b5fb8b57178b5322d994b6b8c8","dataFormat":"","md5ext":"058a34b5fb8b57178b5322d994b6b8c8.wav","sampleCount":153344,"rate":44100},{"name":"Human Beatbox1","tags":["human","percussion","music","hiphop","loops"],"assetId":"37f37455c35fea71449926eb0bff05dd","dataFormat":"adpcm","md5ext":"37f37455c35fea71449926eb0bff05dd.wav","sampleCount":103633,"rate":22050},{"name":"Human Beatbox2","tags":["human","percussion","music","hiphop","loops"],"assetId":"f62e9f7deeb0e06268df6edffa14f5de","dataFormat":"adpcm","md5ext":"f62e9f7deeb0e06268df6edffa14f5de.wav","sampleCount":62993,"rate":22050},{"name":"Jump","tags":["effects","electronic","games"],"assetId":"6fcd64d6357e4ea03704e5f96bfd35ba","dataFormat":"adpcm","md5ext":"6fcd64d6357e4ea03704e5f96bfd35ba.wav","sampleCount":7113,"rate":22050},{"name":"Jungle","tags":["music","electronic","loops"],"assetId":"b234a04cc3958437c43ed3d93f34a345","dataFormat":"adpcm","md5ext":"b234a04cc3958437c43ed3d93f34a345.wav","sampleCount":76201,"rate":22050},{"name":"Jungle Frogs","tags":["animals","background","crickets","ambience"],"assetId":"2ca5fbda5288b79a6e12f5ca3c20b0fa","dataFormat":"adpcm","md5ext":"2ca5fbda5288b79a6e12f5ca3c20b0fa.wav","sampleCount":291593,"rate":22050},{"name":"Kick Back","tags":["music","loops","hiphop"],"assetId":"9cd340d9d568b1479f731e69e103b3ce","dataFormat":"adpcm","md5ext":"9cd340d9d568b1479f731e69e103b3ce.wav","sampleCount":44705,"rate":22050},{"name":"Kick Drum","tags":["music","percussion","hiphop"],"assetId":"711a1270d1cf2e5de9b145ee539213e4","dataFormat":"adpcm","md5ext":"711a1270d1cf2e5de9b145ee539213e4.wav","sampleCount":4065,"rate":22050},{"name":"Large Cowbell","tags":["music","percussion","drums"],"assetId":"006316650ffc673dc02d36aa55881327","dataFormat":"adpcm","md5ext":"006316650ffc673dc02d36aa55881327.wav","sampleCount":21337,"rate":22050},{"name":"Laser1","tags":[],"assetId":"46571f8ec0f2cc91666c80e312579082","dataFormat":"","md5ext":"46571f8ec0f2cc91666c80e312579082.wav","sampleCount":2064,"rate":44100},{"name":"Laser2","tags":[],"assetId":"27654ed2e3224f0a3f77c244e4fae9aa","dataFormat":"","md5ext":"27654ed2e3224f0a3f77c244e4fae9aa.wav","sampleCount":3020,"rate":44100},{"name":"Laugh1","tags":["human","voice"],"assetId":"1e8e7fb94103282d02a4bb597248c788","dataFormat":"","md5ext":"1e8e7fb94103282d02a4bb597248c788.wav","sampleCount":54188,"rate":44100},{"name":"Laugh2","tags":["human","voice"],"assetId":"8b1e025f38b0635f7e34e9afcace1b5e","dataFormat":"","md5ext":"8b1e025f38b0635f7e34e9afcace1b5e.wav","sampleCount":58648,"rate":44100},{"name":"Laugh3","tags":["human","voice"],"assetId":"86dee6fa7cd73095ba17e4d666a27804","dataFormat":"","md5ext":"86dee6fa7cd73095ba17e4d666a27804.wav","sampleCount":128260,"rate":44100},{"name":"Lo Geh Tabla","tags":["drums","instrument","percussion"],"assetId":"9205359ab69d042ed3da8a160a651690","dataFormat":"","md5ext":"9205359ab69d042ed3da8a160a651690.wav","sampleCount":61568,"rate":44100},{"name":"Lo Gliss Tabla","tags":["drums","instrument","percussion"],"assetId":"d7cd24689737569c93e7ea7344ba6b0e","dataFormat":"","md5ext":"d7cd24689737569c93e7ea7344ba6b0e.wav","sampleCount":14016,"rate":44100},{"name":"Lose","tags":["effects","electronic","games"],"assetId":"d73eacaf5a905bf864041c7a70937ac4","dataFormat":"adpcm","md5ext":"d73eacaf5a905bf864041c7a70937ac4.wav","sampleCount":82297,"rate":22050},{"name":"Low Boing","tags":["effects"],"assetId":"33e9314fd25ef8e800a749c86487f7a9","dataFormat":"adpcm","md5ext":"33e9314fd25ef8e800a749c86487f7a9.wav","sampleCount":17273,"rate":22050},{"name":"Low Conga","tags":["drums","instrument","percussion"],"assetId":"0b6f94487cd8a1cf0bb77e15966656c3","dataFormat":"","md5ext":"0b6f94487cd8a1cf0bb77e15966656c3.wav","sampleCount":16768,"rate":44100},{"name":"Low Squeak","tags":["effects"],"assetId":"0aae06b65c875a6ba1fd51f4251b16b3","dataFormat":"adpcm","md5ext":"0aae06b65c875a6ba1fd51f4251b16b3.wav","sampleCount":17273,"rate":22050},{"name":"Low Tom","tags":[],"assetId":"1569bbbd8952b0575e5a5cb5aefb50ba","dataFormat":"","md5ext":"1569bbbd8952b0575e5a5cb5aefb50ba.wav","sampleCount":40000,"rate":44100},{"name":"Low Whoosh","tags":["effects","games"],"assetId":"d42f096c89764484a442046f4342c9ad","dataFormat":"adpcm","md5ext":"d42f096c89764484a442046f4342c9ad.wav","sampleCount":12193,"rate":22050},{"name":"Machine","tags":["effects"],"assetId":"e7dfb630116153533989ff839c1973a5","dataFormat":"adpcm","md5ext":"e7dfb630116153533989ff839c1973a5.wav","sampleCount":11177,"rate":22050},{"name":"Magic Spell","tags":["effects","fantasy"],"assetId":"1cb60ecdb1075c8769cb346d5c2a22c7","dataFormat":"adpcm","md5ext":"1cb60ecdb1075c8769cb346d5c2a22c7.wav","sampleCount":43689,"rate":22050},{"name":"Medieval1","tags":["music","loops","fantasy"],"assetId":"9329fef6a59c5406d70cbe5837976d6b","dataFormat":"adpcm","md5ext":"9329fef6a59c5406d70cbe5837976d6b.wav","sampleCount":213361,"rate":22050},{"name":"Medieval2","tags":["music","loops","fantasy"],"assetId":"7bc8c4a9d0525f04451356c6cc483dd7","dataFormat":"adpcm","md5ext":"7bc8c4a9d0525f04451356c6cc483dd7.wav","sampleCount":324105,"rate":22050},{"name":"Meow","tags":["animals","cat"],"assetId":"83c36d806dc92327b9e7049a565c6bff","dataFormat":"","md5ext":"83c36d806dc92327b9e7049a565c6bff.wav","sampleCount":37376,"rate":44100},{"name":"Meow2","tags":["animals","cat"],"assetId":"cf51a0c4088942d95bcc20af13202710","dataFormat":"","md5ext":"cf51a0c4088942d95bcc20af13202710.wav","sampleCount":26048,"rate":44100},{"name":"Moo","tags":["animals","cow"],"assetId":"7206280bd4444a06d25f19a84dcb56b1","dataFormat":"adpcm","md5ext":"7206280bd4444a06d25f19a84dcb56b1.wav","sampleCount":27433,"rate":22050},{"name":"Motorcycle Passing","tags":["transportation","ambience","background"],"assetId":"b49ab3a926da46578396d1faffd24d3b","dataFormat":"","md5ext":"b49ab3a926da46578396d1faffd24d3b.wav","sampleCount":344064,"rate":44100},{"name":"Movie 1","tags":["loops","music","cinematic"],"assetId":"84f7b490f0f536cc1337ab7948aa3aa7","dataFormat":"","md5ext":"84f7b490f0f536cc1337ab7948aa3aa7.wav","sampleCount":441000,"rate":44100},{"name":"Movie 2","tags":["loops","music","cinematic"],"assetId":"77ea2403120936066eb6280a47b063fd","dataFormat":"adpcm","md5ext":"77ea2403120936066eb6280a47b063fd.wav","sampleCount":151385,"rate":22050},{"name":"Muted Conga","tags":["drums","instrument","percussion"],"assetId":"1d4abbe3c9bfe198a88badb10762de75","dataFormat":"","md5ext":"1d4abbe3c9bfe198a88badb10762de75.wav","sampleCount":9088,"rate":44100},{"name":"Mystery","tags":["loops","music","cinematic"],"assetId":"a822b56063729f4f42f9a62e6010768b","dataFormat":"adpcm","md5ext":"a822b56063729f4f42f9a62e6010768b.wav","sampleCount":94489,"rate":22050},{"name":"Ocean Wave","tags":["effects","water","underwater"],"assetId":"c904610d770398b98872a708a2f75611","dataFormat":"adpcm","md5ext":"c904610d770398b98872a708a2f75611.wav","sampleCount":99569,"rate":22050},{"name":"Odesong","tags":["music","loops","electronic"],"assetId":"2c41921491b1da2bfa1ebcaba34265ca","dataFormat":"adpcm","md5ext":"2c41921491b1da2bfa1ebcaba34265ca.wav","sampleCount":212345,"rate":22050},{"name":"Oops","tags":["effects","electronic","games"],"assetId":"1139072c3d2d31fa5903c46632789d08","dataFormat":"adpcm","md5ext":"1139072c3d2d31fa5903c46632789d08.wav","sampleCount":31497,"rate":22050},{"name":"Orchestra Tuning","tags":["effects","ambience","background","music"],"assetId":"9fdef8a1f57a24b99add29d4f1925c76","dataFormat":"adpcm","md5ext":"9fdef8a1f57a24b99add29d4f1925c76.wav","sampleCount":222505,"rate":22050},{"name":"Owl","tags":[],"assetId":"e8b6d605f5a1bb36c29e4e21ef754209","dataFormat":"","md5ext":"e8b6d605f5a1bb36c29e4e21ef754209.wav","sampleCount":32444,"rate":44100},{"name":"Party Noise","tags":["human","voice","ambience","background"],"assetId":"8f5a994abfa814da72272e766772dbac","dataFormat":"","md5ext":"8f5a994abfa814da72272e766772dbac.wav","sampleCount":178688,"rate":44100},{"name":"Pew","tags":["effects","electronic","games"],"assetId":"21a2cc083ef51767fb13791151194348","dataFormat":"adpcm","md5ext":"21a2cc083ef51767fb13791151194348.wav","sampleCount":6097,"rate":22050},{"name":"Ping Pong Hit","tags":["sports"],"assetId":"8357b4bdf6fbe10b972be3b78167b3c8","dataFormat":"adpcm","md5ext":"8357b4bdf6fbe10b972be3b78167b3c8.wav","sampleCount":11177,"rate":22050},{"name":"Pluck","tags":["effects","wacky","cartoon"],"assetId":"0f2aa4c395cb932512defb2d14dc1691","dataFormat":"adpcm","md5ext":"0f2aa4c395cb932512defb2d14dc1691.wav","sampleCount":7113,"rate":22050},{"name":"Plunge","tags":["effects","water","splash"],"assetId":"c09455ee9da0e7eeead42d4e73c2555d","dataFormat":"","md5ext":"c09455ee9da0e7eeead42d4e73c2555d.wav","sampleCount":89600,"rate":44100},{"name":"Police Siren","tags":["effects"],"assetId":"b10dcd209865fbd392534633307dafad","dataFormat":"adpcm","md5ext":"b10dcd209865fbd392534633307dafad.wav","sampleCount":9145,"rate":22050},{"name":"Pop","tags":[],"assetId":"83a9787d4cb6f3b7632b4ddfebf74367","dataFormat":"","md5ext":"83a9787d4cb6f3b7632b4ddfebf74367.wav","sampleCount":1032,"rate":44100},{"name":"Rain","tags":["ambience","background","weather","water"],"assetId":"b5db20c28ef4946137129b47772dcf69","dataFormat":"adpcm","md5ext":"b5db20c28ef4946137129b47772dcf69.wav","sampleCount":220473,"rate":22050},{"name":"Rattle","tags":[],"assetId":"74f1c07e0bcd7811fd9d456a5f8667f8","dataFormat":"","md5ext":"74f1c07e0bcd7811fd9d456a5f8667f8.wav","sampleCount":26368,"rate":44100},{"name":"Referee Whistle","tags":["sports"],"assetId":"8468b9b3f11a665ee4d215afd8463b97","dataFormat":"adpcm","md5ext":"8468b9b3f11a665ee4d215afd8463b97.wav","sampleCount":14225,"rate":22050},{"name":"Reggae","tags":["loops","music"],"assetId":"19211d5ecd34214b6aba947790e63bb0","dataFormat":"","md5ext":"19211d5ecd34214b6aba947790e63bb0.wav","sampleCount":346046,"rate":44100},{"name":"Ricochet","tags":["effects","wacky"],"assetId":"49407acfc004ec6960e8b84d363bd98d","dataFormat":"adpcm","md5ext":"49407acfc004ec6960e8b84d363bd98d.wav","sampleCount":24385,"rate":22050},{"name":"Ride Cymbal","tags":["music","percussion","drums"],"assetId":"53badb02228d10494e0efdd1e839548d","dataFormat":"","md5ext":"53badb02228d10494e0efdd1e839548d.wav","sampleCount":32576,"rate":44100},{"name":"Ring Tone","tags":["effects","home"],"assetId":"895c0887b4de4e0051e3adbceaf96061","dataFormat":"adpcm","md5ext":"895c0887b4de4e0051e3adbceaf96061.wav","sampleCount":71121,"rate":22050},{"name":"Rip","tags":["effects","games"],"assetId":"4081f8fac2ca83bd34329400eb95bbde","dataFormat":"adpcm","md5ext":"4081f8fac2ca83bd34329400eb95bbde.wav","sampleCount":12193,"rate":22050},{"name":"Ripples","tags":["effects","water"],"assetId":"d3c95a4ba37dcf90c8a57e8b2fd1632d","dataFormat":"","md5ext":"d3c95a4ba37dcf90c8a57e8b2fd1632d.wav","sampleCount":86016,"rate":44100},{"name":"Roll Cymbal","tags":[],"assetId":"da8355d753cd2a5ddd19cb2bb41c1547","dataFormat":"","md5ext":"da8355d753cd2a5ddd19cb2bb41c1547.wav","sampleCount":52864,"rate":44100},{"name":"Rooster","tags":[],"assetId":"2e375acae2c7c0d655935a9de14b12f6","dataFormat":"","md5ext":"2e375acae2c7c0d655935a9de14b12f6.wav","sampleCount":68440,"rate":44100},{"name":"Scrambling Feet","tags":["wacky","effects","cartoon"],"assetId":"0fbca8db08d46419416c0f104345bc53","dataFormat":"adpcm","md5ext":"0fbca8db08d46419416c0f104345bc53.wav","sampleCount":36577,"rate":22050},{"name":"Scratch Beatbox","tags":[],"assetId":"859249563a7b1fc0f6e92e36d1db81c7","dataFormat":"","md5ext":"859249563a7b1fc0f6e92e36d1db81c7.wav","sampleCount":23104,"rate":44100},{"name":"Scratchy Beat","tags":["music","loops","hiphop"],"assetId":"289dc558e076971e74dd1a0bd55719b1","dataFormat":"","md5ext":"289dc558e076971e74dd1a0bd55719b1.wav","sampleCount":88192,"rate":44100},{"name":"Scream1","tags":["human","voice"],"assetId":"10420bb2f5a3ab440f3b10fc8ea2b08b","dataFormat":"","md5ext":"10420bb2f5a3ab440f3b10fc8ea2b08b.wav","sampleCount":26512,"rate":44100},{"name":"Scream2","tags":["human","voice"],"assetId":"e06e29398d770dae3cd57447439752ef","dataFormat":"","md5ext":"e06e29398d770dae3cd57447439752ef.wav","sampleCount":34020,"rate":44100},{"name":"Screech","tags":["animals","monkey"],"assetId":"10644c5cc83a9a2dd3ab466deb0eb03d","dataFormat":"adpcm","md5ext":"10644c5cc83a9a2dd3ab466deb0eb03d.wav","sampleCount":13209,"rate":22050},{"name":"Seagulls","tags":["animals","bird"],"assetId":"42bbbb6c37439abc82057ec2e67b78dc","dataFormat":"adpcm","md5ext":"42bbbb6c37439abc82057ec2e67b78dc.wav","sampleCount":65025,"rate":22050},{"name":"Sewing Machine","tags":["effects","home"],"assetId":"7bd800cb66d6fb18886a4c5cea1b76a6","dataFormat":"adpcm","md5ext":"7bd800cb66d6fb18886a4c5cea1b76a6.wav","sampleCount":108713,"rate":22050},{"name":"Shaker","tags":["music","percussion"],"assetId":"714e598d28e493cc50babc17f2c4895d","dataFormat":"","md5ext":"714e598d28e493cc50babc17f2c4895d.wav","sampleCount":74240,"rate":44100},{"name":"Ship Bell","tags":["effects","transportation"],"assetId":"4cbd4dc0c55656e7edc4b0f00a3f9738","dataFormat":"adpcm","md5ext":"4cbd4dc0c55656e7edc4b0f00a3f9738.wav","sampleCount":79249,"rate":22050},{"name":"Sidestick Snare","tags":[],"assetId":"f6868ee5cf626fc4ef3ca1119dc95592","dataFormat":"","md5ext":"f6868ee5cf626fc4ef3ca1119dc95592.wav","sampleCount":4672,"rate":44100},{"name":"Singer1","tags":["human","voice","vocals","music"],"assetId":"92ee32e9be5ed7b69370fc38bb550597","dataFormat":"","md5ext":"92ee32e9be5ed7b69370fc38bb550597.wav","sampleCount":94612,"rate":44100},{"name":"Singer2","tags":["human","voice","vocals","music"],"assetId":"5d3d2865906889e866b3edf154e6cf5d","dataFormat":"","md5ext":"5d3d2865906889e866b3edf154e6cf5d.wav","sampleCount":114544,"rate":44100},{"name":"Siren Whistle","tags":["wacky","effects"],"assetId":"ea0d6aced66db4b8cafaeb6418ef9cf6","dataFormat":"adpcm","md5ext":"ea0d6aced66db4b8cafaeb6418ef9cf6.wav","sampleCount":21337,"rate":22050},{"name":"Skid","tags":["wacky","cartoon","effects","transportation"],"assetId":"2c22bb6e3c65d9430185fd83ec3db64a","dataFormat":"adpcm","md5ext":"2c22bb6e3c65d9430185fd83ec3db64a.wav","sampleCount":24385,"rate":22050},{"name":"Slide Whistle","tags":["wacky","effects","cartoon"],"assetId":"3858bab5ea1211ff3c5902a4b680f7d8","dataFormat":"adpcm","md5ext":"3858bab5ea1211ff3c5902a4b680f7d8.wav","sampleCount":13209,"rate":22050},{"name":"Small Cowbell","tags":["music","percussion","drums"],"assetId":"e29154f53f56f96f8a3292bdcddcec54","dataFormat":"adpcm","md5ext":"e29154f53f56f96f8a3292bdcddcec54.wav","sampleCount":10161,"rate":22050},{"name":"Snap","tags":["music","percussion","drums"],"assetId":"c2ff5da4d9d85dee866615f672b749ce","dataFormat":"","md5ext":"c2ff5da4d9d85dee866615f672b749ce.wav","sampleCount":30720,"rate":44100},{"name":"Snare Beatbox","tags":[],"assetId":"c642c4c00135d890998f351faec55498","dataFormat":"adpcm","md5ext":"c642c4c00135d890998f351faec55498.wav","sampleCount":6097,"rate":22050},{"name":"Snare Beatbox2","tags":[],"assetId":"7ede1382b578d8fc32850b48d082d914","dataFormat":"","md5ext":"7ede1382b578d8fc32850b48d082d914.wav","sampleCount":9920,"rate":44100},{"name":"Snare Drum","tags":["music","percussion","drums"],"assetId":"c27fb569aba99c7203e954aecb1ed8e4","dataFormat":"adpcm","md5ext":"c27fb569aba99c7203e954aecb1ed8e4.wav","sampleCount":3049,"rate":22050},{"name":"Sneaker Squeak","tags":["sports","effects"],"assetId":"03f61f7d2c32da8a1493a380414710a2","dataFormat":"adpcm","md5ext":"03f61f7d2c32da8a1493a380414710a2.wav","sampleCount":9145,"rate":22050},{"name":"Sneeze1","tags":["human","voice"],"assetId":"31600c613823710b66a74f4dd54c4cdd","dataFormat":"","md5ext":"31600c613823710b66a74f4dd54c4cdd.wav","sampleCount":47272,"rate":44100},{"name":"Sneeze2","tags":["voice","human"],"assetId":"42b5a31628083f3089f494f2ba644660","dataFormat":"","md5ext":"42b5a31628083f3089f494f2ba644660.wav","sampleCount":30436,"rate":44100},{"name":"Snoring","tags":["human","wacky","voice","cartoon"],"assetId":"5b1a88cd6db7e239642d7ca8a0d74a1a","dataFormat":"adpcm","md5ext":"5b1a88cd6db7e239642d7ca8a0d74a1a.wav","sampleCount":104649,"rate":22050},{"name":"Snort","tags":["animals","horse"],"assetId":"362d7440a57cab29914fecea621e50d4","dataFormat":"adpcm","md5ext":"362d7440a57cab29914fecea621e50d4.wav","sampleCount":17273,"rate":22050},{"name":"Space Ambience","tags":["effects","games","background","space"],"assetId":"f8903e89c1082987f18fc30b3de6d61a","dataFormat":"adpcm","md5ext":"f8903e89c1082987f18fc30b3de6d61a.wav","sampleCount":220473,"rate":22050},{"name":"Space Flyby","tags":["effects","games","space","transportation"],"assetId":"49c2e36b7258338fb3a8576e646c6738","dataFormat":"adpcm","md5ext":"49c2e36b7258338fb3a8576e646c6738.wav","sampleCount":52833,"rate":22050},{"name":"Space Noise","tags":["effects","electronic","games","space"],"assetId":"a5cd5e83841aaaf34583d6ad53d551f5","dataFormat":"adpcm","md5ext":"a5cd5e83841aaaf34583d6ad53d551f5.wav","sampleCount":58929,"rate":22050},{"name":"Space Ripple","tags":[],"assetId":"ff8b8c3bf841a11fd5fe3afaa92be1b5","dataFormat":"","md5ext":"ff8b8c3bf841a11fd5fe3afaa92be1b5.wav","sampleCount":164596,"rate":44100},{"name":"Spiral","tags":["space","effects","electronic"],"assetId":"c987c4e2c85d1a034ef047c2611aff25","dataFormat":"","md5ext":"c987c4e2c85d1a034ef047c2611aff25.wav","sampleCount":114688,"rate":44100},{"name":"Splash","tags":["sports","water"],"assetId":"6aed5e38d40b87a21d893d26fa2858c0","dataFormat":"adpcm","md5ext":"6aed5e38d40b87a21d893d26fa2858c0.wav","sampleCount":46737,"rate":22050},{"name":"Splash Cymbal","tags":[],"assetId":"9d63ed5be96c43b06492e8b4a9cea8d8","dataFormat":"","md5ext":"9d63ed5be96c43b06492e8b4a9cea8d8.wav","sampleCount":19200,"rate":44100},{"name":"Spooky String","tags":["effects","dramatic"],"assetId":"6648b690e6e22c7504db7746879d51b4","dataFormat":"","md5ext":"6648b690e6e22c7504db7746879d51b4.wav","sampleCount":205504,"rate":44100},{"name":"Squawk","tags":["animals","birds"],"assetId":"e140d7ff07de8fa35c3d1595bba835ac","dataFormat":"","md5ext":"e140d7ff07de8fa35c3d1595bba835ac.wav","sampleCount":16416,"rate":44100},{"name":"Squeaks","tags":["animals","guinea pig"],"assetId":"62244fb9600ee90c780875deba2ba24f","dataFormat":"adpcm","md5ext":"62244fb9600ee90c780875deba2ba24f.wav","sampleCount":53849,"rate":22050},{"name":"Squeaky Toy","tags":["wacky","effects","cartoon","horn"],"assetId":"09d36c3c7531a0a1224437f3994bad40","dataFormat":"adpcm","md5ext":"09d36c3c7531a0a1224437f3994bad40.wav","sampleCount":10161,"rate":22050},{"name":"Squish Pop","tags":["wacky","effects","cartoon"],"assetId":"853cc25eb47a35c88e3a1fe88b171ed4","dataFormat":"adpcm","md5ext":"853cc25eb47a35c88e3a1fe88b171ed4.wav","sampleCount":10161,"rate":22050},{"name":"String Accent","tags":["effects","music"],"assetId":"c1b5c86a10f43f87746b1c305d4fd8df","dataFormat":"","md5ext":"c1b5c86a10f43f87746b1c305d4fd8df.wav","sampleCount":67584,"rate":44100},{"name":"String Pluck","tags":["effects","music","instruments"],"assetId":"d658129427a96764819cb9bd52076860","dataFormat":"","md5ext":"d658129427a96764819cb9bd52076860.wav","sampleCount":19904,"rate":44100},{"name":"Suction Cup","tags":["effects"],"assetId":"76b9d125d013562dc4f423525b028a19","dataFormat":"adpcm","md5ext":"76b9d125d013562dc4f423525b028a19.wav","sampleCount":5081,"rate":22050},{"name":"Suspense","tags":["effects","music","dramatic"],"assetId":"12f86e0188510860970e04df45370c1d","dataFormat":"","md5ext":"12f86e0188510860970e04df45370c1d.wav","sampleCount":66636,"rate":44100},{"name":"Tada","tags":["effects","surprise","wacky","dramatic"],"assetId":"10eed5b6b49ec7baf1d4b3b3fad0ac99","dataFormat":"adpcm","md5ext":"10eed5b6b49ec7baf1d4b3b3fad0ac99.wav","sampleCount":55881,"rate":22050},{"name":"Tambura","tags":["effects","music","instruments"],"assetId":"c2109f07f83086ec863e70887ef55fb6","dataFormat":"","md5ext":"c2109f07f83086ec863e70887ef55fb6.wav","sampleCount":89044,"rate":44100},{"name":"Tap Conga","tags":["drums","instrument","percussion"],"assetId":"fd9a67157f57f9cc6fe3cdce38a6d4a8","dataFormat":"","md5ext":"fd9a67157f57f9cc6fe3cdce38a6d4a8.wav","sampleCount":13760,"rate":44100},{"name":"Tap Snare","tags":[],"assetId":"d55b3954d72c6275917f375e49b502f3","dataFormat":"","md5ext":"d55b3954d72c6275917f375e49b502f3.wav","sampleCount":6592,"rate":44100},{"name":"Techno","tags":["loops","music","electronic"],"assetId":"8700dac70c8e08f4a5d21411980304bb","dataFormat":"adpcm","md5ext":"8700dac70c8e08f4a5d21411980304bb.wav","sampleCount":175769,"rate":22050},{"name":"Techno2","tags":["loops","music","electronic"],"assetId":"693b428f3797561a11ad0ddbd897b5df","dataFormat":"adpcm","md5ext":"693b428f3797561a11ad0ddbd897b5df.wav","sampleCount":327153,"rate":22050},{"name":"Telephone Ring","tags":["effects","home"],"assetId":"276f97d3a9d0f9938b37db8225af97f5","dataFormat":"adpcm","md5ext":"276f97d3a9d0f9938b37db8225af97f5.wav","sampleCount":75185,"rate":22050},{"name":"Telephone Ring2","tags":["effects","home"],"assetId":"d0096aa9ecc28c0729a99b0349399371","dataFormat":"adpcm","md5ext":"d0096aa9ecc28c0729a99b0349399371.wav","sampleCount":25401,"rate":22050},{"name":"Teleport","tags":["effects","electronic","games","space"],"assetId":"2d625187556c4323169fc1a8f29a7a7d","dataFormat":"adpcm","md5ext":"2d625187556c4323169fc1a8f29a7a7d.wav","sampleCount":110745,"rate":22050},{"name":"Teleport2","tags":["effects","electronic","games","space"],"assetId":"7e5019890a930f3535604cf9cad63ba4","dataFormat":"adpcm","md5ext":"7e5019890a930f3535604cf9cad63ba4.wav","sampleCount":16257,"rate":22050},{"name":"Teleport3","tags":["effects","electronic","games","space"],"assetId":"58f76f299a1df2373d4fca3614221186","dataFormat":"adpcm","md5ext":"58f76f299a1df2373d4fca3614221186.wav","sampleCount":95505,"rate":22050},{"name":"Tennis Hit","tags":["sports","effects"],"assetId":"01bd4d670cd586613705ee8273f22568","dataFormat":"adpcm","md5ext":"01bd4d670cd586613705ee8273f22568.wav","sampleCount":18289,"rate":22050},{"name":"Thunder Storm","tags":["weather","rain","ambience","background","dramatic"],"assetId":"11f13be7e53b2e9116d59344c5efc66a","dataFormat":"adpcm","md5ext":"11f13be7e53b2e9116d59344c5efc66a.wav","sampleCount":307849,"rate":22050},{"name":"Tom Drum","tags":["percussion","drums","music"],"assetId":"5a8b8678d37a860dd6c08082d5cda3c2","dataFormat":"adpcm","md5ext":"5a8b8678d37a860dd6c08082d5cda3c2.wav","sampleCount":36577,"rate":22050},{"name":"Toy Honk","tags":["wacky","effects","transportation"],"assetId":"67aadcd28620ecdcdee2ad8eeebefa20","dataFormat":"adpcm","md5ext":"67aadcd28620ecdcdee2ad8eeebefa20.wav","sampleCount":11177,"rate":22050},{"name":"Toy Zing","tags":["effects"],"assetId":"52cf0926d9bab8774194a37eba636c0e","dataFormat":"adpcm","md5ext":"52cf0926d9bab8774194a37eba636c0e.wav","sampleCount":14225,"rate":22050},{"name":"Traffic","tags":["effects","transportation","ambience","background"],"assetId":"c983b482802b15a80983786019276c28","dataFormat":"adpcm","md5ext":"c983b482802b15a80983786019276c28.wav","sampleCount":142241,"rate":22050},{"name":"Train Whistle","tags":["effects","transportation"],"assetId":"50f29d0e028ec5c11210d0e2f91f83dd","dataFormat":"adpcm","md5ext":"50f29d0e028ec5c11210d0e2f91f83dd.wav","sampleCount":47753,"rate":22050},{"name":"Trap Beat","tags":["loops","music","electronic","EDM"],"assetId":"8c2ae70ee6a15c8d58004df7c4718de1","dataFormat":"","md5ext":"8c2ae70ee6a15c8d58004df7c4718de1.wav","sampleCount":294652,"rate":44100},{"name":"Triumph","tags":["loops","music","dramatic","win"],"assetId":"072f4d9a3dfd2a082d50ff90ac7dc8f2","dataFormat":"adpcm","md5ext":"072f4d9a3dfd2a082d50ff90ac7dc8f2.wav","sampleCount":89409,"rate":22050},{"name":"Tropical Birds","tags":["animals","background","ambience"],"assetId":"18e5a88512296cd96417449496bd8711","dataFormat":"adpcm","md5ext":"18e5a88512296cd96417449496bd8711.wav","sampleCount":546609,"rate":22050},{"name":"Trumpet1","tags":["notes","music","instruments"],"assetId":"851c9e2c38e5e71922231a8f64c37e70","dataFormat":"","md5ext":"851c9e2c38e5e71922231a8f64c37e70.wav","sampleCount":103200,"rate":44100},{"name":"Trumpet2","tags":["notes","music","instruments"],"assetId":"dd73f891deca0241b800ed203408b6f3","dataFormat":"","md5ext":"dd73f891deca0241b800ed203408b6f3.wav","sampleCount":93696,"rate":44100},{"name":"Video Game 1","tags":["loops","music","8bit","8-bit","electronic"],"assetId":"fc6e9cc9ba13c7e4ebb1af6cd7c90c49","dataFormat":"adpcm","md5ext":"fc6e9cc9ba13c7e4ebb1af6cd7c90c49.wav","sampleCount":171705,"rate":22050},{"name":"Video Game 2","tags":["loops","music","games","electronic"],"assetId":"287c477da485506c5b4ce37c57a64b5f","dataFormat":"adpcm","md5ext":"287c477da485506c5b4ce37c57a64b5f.wav","sampleCount":150369,"rate":22050},{"name":"Wah Beatbox","tags":[],"assetId":"9021b7bb06f2399f18e2db4fb87095dc","dataFormat":"","md5ext":"9021b7bb06f2399f18e2db4fb87095dc.wav","sampleCount":13248,"rate":44100},{"name":"Wand","tags":["effects","fantasy"],"assetId":"d182adef7a68a5f38f1c78ab7d5afd6a","dataFormat":"adpcm","md5ext":"d182adef7a68a5f38f1c78ab7d5afd6a.wav","sampleCount":47753,"rate":22050},{"name":"Water Drop","tags":["effects"],"assetId":"e133e625fd367d269e76964d4b722fc2","dataFormat":"adpcm","md5ext":"e133e625fd367d269e76964d4b722fc2.wav","sampleCount":15241,"rate":22050},{"name":"Whinny","tags":["animals","horse"],"assetId":"f9513bacf2fc665de05a8dd9bcb88117","dataFormat":"adpcm","md5ext":"f9513bacf2fc665de05a8dd9bcb88117.wav","sampleCount":46737,"rate":22050},{"name":"Whistle Thump","tags":["wacky","effects","cartoon"],"assetId":"a3fab5681aedaa678982173ed9ca3d36","dataFormat":"adpcm","md5ext":"a3fab5681aedaa678982173ed9ca3d36.wav","sampleCount":15241,"rate":22050},{"name":"Whiz","tags":["wacky","effects","cartoon"],"assetId":"d790e1887515deb4097f0946fbf597ad","dataFormat":"adpcm","md5ext":"d790e1887515deb4097f0946fbf597ad.wav","sampleCount":19305,"rate":22050},{"name":"Whoop","tags":["effects","electronic","space"],"assetId":"fbbbb76a2f53dae6ff1cf61b41f66038","dataFormat":"","md5ext":"fbbbb76a2f53dae6ff1cf61b41f66038.wav","sampleCount":217600,"rate":44100},{"name":"Win","tags":["effects","electronic","games"],"assetId":"db480f6d5ae6d494dbb76ffb9bd995d5","dataFormat":"adpcm","md5ext":"db480f6d5ae6d494dbb76ffb9bd995d5.wav","sampleCount":45721,"rate":22050},{"name":"Wobble","tags":["wacky","effects","cartoon"],"assetId":"9913a64bfb5cfa6bb30ec24002cce56b","dataFormat":"adpcm","md5ext":"9913a64bfb5cfa6bb30ec24002cce56b.wav","sampleCount":40641,"rate":22050},{"name":"Wolf Howl","tags":[],"assetId":"5e36d74bb16aa5085b901362788b0fbf","dataFormat":"","md5ext":"5e36d74bb16aa5085b901362788b0fbf.wav","sampleCount":172032,"rate":44100},{"name":"Wood Tap","tags":["effects"],"assetId":"de5b41c7080396986873d97e9e47acf6","dataFormat":"adpcm","md5ext":"de5b41c7080396986873d97e9e47acf6.wav","sampleCount":3049,"rate":22050},{"name":"Wub Beatbox","tags":[],"assetId":"e1f32c057411da4237181ce72ae15d23","dataFormat":"","md5ext":"e1f32c057411da4237181ce72ae15d23.wav","sampleCount":14784,"rate":44100},{"name":"Xylo1","tags":["music","loops"],"assetId":"6ac484e97c1c1fe1384642e26a125e70","dataFormat":"adpcm","md5ext":"6ac484e97c1c1fe1384642e26a125e70.wav","sampleCount":238761,"rate":22050},{"name":"Xylo2","tags":["music","loops"],"assetId":"d38fc904a0acfc27854baf7335ed46f9","dataFormat":"adpcm","md5ext":"d38fc904a0acfc27854baf7335ed46f9.wav","sampleCount":246889,"rate":22050},{"name":"Xylo3","tags":["music","loops"],"assetId":"786a7a66e96c801ca2efed59b20bf025","dataFormat":"adpcm","md5ext":"786a7a66e96c801ca2efed59b20bf025.wav","sampleCount":209297,"rate":22050},{"name":"Xylo4","tags":["music","loops"],"assetId":"b3ee7b6515eaf85aebab3c624c1423e9","dataFormat":"adpcm","md5ext":"b3ee7b6515eaf85aebab3c624c1423e9.wav","sampleCount":77217,"rate":22050},{"name":"Ya","tags":["voice","hiphop"],"assetId":"30987bbe464eb8db1e4c781dc238f81c","dataFormat":"","md5ext":"30987bbe464eb8db1e4c781dc238f81c.wav","sampleCount":22764,"rate":44100},{"name":"Zip","tags":["wacky","human"],"assetId":"c5f35ef67ab1baccdd3b7df87b329d99","dataFormat":"adpcm","md5ext":"c5f35ef67ab1baccdd3b7df87b329d99.wav","sampleCount":11177,"rate":22050},{"name":"Zoop","tags":["effects","electronic","space"],"assetId":"01f5372ddac43001a2db4c82d71f37bb","dataFormat":"","md5ext":"01f5372ddac43001a2db4c82d71f37bb.wav","sampleCount":11056,"rate":44100}]');

/***/ })

}]);
//# sourceMappingURL=sound-library.27be308159f088f406da.js.map
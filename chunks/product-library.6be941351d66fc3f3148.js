(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["product-library"],{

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

/***/ "./src/components/product-editor/product-contents.jsx":
/*!************************************************************!*\
  !*** ./src/components/product-editor/product-contents.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductContents),
/* harmony export */   groupProductComponents: () => (/* binding */ groupProductComponents)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const groupProductComponents = components => {
  const counts = new Map();
  for (const component of components) counts.set(component.componentId, (counts.get(component.componentId) || 0) + 1);
  return [...counts].map(_ref => {
    let [componentId, count] = _ref;
    return {
      componentId,
      count
    };
  });
};
class ProductContents extends react__WEBPACK_IMPORTED_MODULE_0__.PureComponent {
  render() {
    const {
      components,
      intl,
      heading,
      equipment = [],
      showPins = false
    } = this.props;
    const componentLabels = groupProductComponents(components).map(_ref2 => {
      let {
        componentId,
        count
      } = _ref2;
      const label = (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_2__.getComponentQuantityLabel)(componentId, count, intl);
      const pins = showPins ? components.filter(component => component.componentId === componentId).map(component => {
        const values = Object.entries(component.pins || {}).filter(_ref3 => {
          let [, value] = _ref3;
          return value !== '' && value != null;
        }).map(_ref4 => {
          let [name, value] = _ref4;
          return "".concat((0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_2__.getComponentPinLabel)(name), " ").concat(value);
        }).join(', ');
        return values && (component.name ? "".concat(component.name, ": ").concat(values) : values);
      }).filter(Boolean).join(' · ') : '';
      return {
        id: componentId,
        label: pins ? "".concat(label, " \u2014 ").concat(pins) : label
      };
    });
    const labels = [...equipment, ...componentLabels];
    if (!labels.length) return null;
    const text = id => intl.formatMessage({
      id: "gui.sardu.products.".concat(id)
    });
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].contents
    }, heading ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareHeading
    }, heading) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("ul", {
      "aria-label": heading || text('components')
    }, labels.map(_ref5 => {
      let {
        id,
        label
      } = _ref5;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("li", {
        key: id,
        title: label
      }, label);
    })));
  }
}
ProductContents.propTypes = {
  components: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().array).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  equipment: prop_types__WEBPACK_IMPORTED_MODULE_4___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_4___default().shape({
    id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
    label: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired
  })),
  heading: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  showPins: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool)
};

/***/ }),

/***/ "./src/components/product-editor/product-hardware-summary.jsx":
/*!********************************************************************!*\
  !*** ./src/components/product-editor/product-hardware-summary.jsx ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductHardwareSummary: () => (/* binding */ ProductHardwareSummary),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _product_contents_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./product-contents.jsx */ "./src/components/product-editor/product-contents.jsx");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
/* harmony import */ var _lib_sardu_block_robot_composition__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-robot-composition */ "./src/lib/sardu-block-robot-composition.js");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.







const alvikEquipment = [{
  id: 'gui.sardu.alvikEquipment.motors',
  defaultMessage: '2 motors with encoders'
}, {
  id: 'gui.sardu.alvikEquipment.distance',
  defaultMessage: 'VL53L7CX ToF distance sensor'
}, {
  id: 'gui.sardu.alvikEquipment.line',
  defaultMessage: '3 line-following sensors'
}, {
  id: 'gui.sardu.alvikEquipment.color',
  defaultMessage: 'APDS-9960 colour, light and proximity sensor'
}, {
  id: 'gui.sardu.alvikEquipment.imu',
  defaultMessage: 'Accelerometer and gyroscope'
}, {
  id: 'gui.sardu.alvikEquipment.touch',
  defaultMessage: '7 touch buttons'
}, {
  id: 'gui.sardu.alvikEquipment.lights',
  defaultMessage: '2 RGB LEDs'
}, {
  id: 'gui.sardu.alvikEquipment.servo',
  defaultMessage: '2 servo ports'
}, {
  id: 'gui.sardu.alvikEquipment.i2c',
  defaultMessage: '2 Grove and 2 Qwiic I²C ports'
}];
const ProductHardwareSummary = _ref => {
  var _uhandbitPixels$defau;
  let {
    boardName,
    components,
    robotId,
    introduction,
    intl,
    showPins
  } = _ref;
  const {
    original,
    added
  } = robotId ? (0,_lib_sardu_block_robot_composition__WEBPACK_IMPORTED_MODULE_4__.splitRobotComponents)(robotId, components) : {
    original: components,
    added: []
  };
  const alvik = robotId === 'alvik';
  const equipment = alvik ? alvikEquipment.map(message => ({
    id: message.id,
    label: intl.formatMessage(message)
  })) : [];
  if (robotId === 'uhandbit') equipment.push({
    id: 'uhandbit-expansion-board',
    label: 'micro:bit Expansion Board for Robot DIY'
  }, {
    id: 'uhandbit-servos',
    label: intl.formatMessage({
      id: 'gui.sardu.uhandbitEquipment.servos',
      defaultMessage: '6 servomotors'
    })
  }, {
    id: 'uhandbit-color-sensor',
    label: intl.formatMessage({
      id: 'gui.sardu.uhandbitEquipment.colorSensor',
      defaultMessage: 'APDS-9960 colour sensor'
    })
  }, {
    id: 'uhandbit-buzzer',
    label: intl.formatMessage({
      id: 'gui.sardu.uhandbitEquipment.buzzer',
      defaultMessage: 'Buzzer'
    })
  });
  const uhandbitPixels = robotId === 'uhandbit' && original.find(component => component.componentId === 'neopixel');
  if (uhandbitPixels && !showPins) equipment.push({
    id: 'uhandbit-neopixels',
    label: (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_5__.getComponentQuantityLabel)('neopixel', Number(((_uhandbitPixels$defau = uhandbitPixels.defaults) === null || _uhandbitPixels$defau === void 0 ? void 0 : _uhandbitPixels$defau.COUNT) || 2), intl)
  });
  const listedComponents = uhandbitPixels && !showPins ? original.filter(component => component !== uhandbitPixels) : original;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareSummary
  }, introduction ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareIntroduction
  }, introduction) : null, alvik ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareIntroduction
  }, intl.formatMessage({
    id: 'gui.sardu.alvikEquipment.blocks',
    defaultMessage: 'Blocks for motors, sensors, RGB LEDs and servos.'
  })) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareBoard
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].hardwareHeading
  }, intl.formatMessage({
    id: 'gui.sardu.products.summaryBoard'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, alvik ? 'Arduino Nano ESP32' : boardName)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_contents_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    components: listedComponents,
    equipment: equipment,
    intl: intl,
    showPins: showPins,
    heading: intl.formatMessage({
      id: 'gui.sardu.products.summaryComponents'
    })
  }), added.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_3__["default"].addedComponents
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_contents_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    components: added,
    intl: intl,
    showPins: showPins,
    heading: intl.formatMessage({
      id: 'gui.sardu.products.addedComponents'
    })
  })) : null);
};
ProductHardwareSummary.propTypes = {
  boardName: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string).isRequired,
  components: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().array).isRequired,
  robotId: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  introduction: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().node),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  showPins: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(ProductHardwareSummary));

/***/ }),

/***/ "./src/components/product-editor/product-library-actions.jsx":
/*!*******************************************************************!*\
  !*** ./src/components/product-editor/product-library-actions.jsx ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductLibraryActions: () => (/* binding */ ProductLibraryActions),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-products */ "./src/lib/sardu-block-products.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-availability */ "./src/lib/sardu-block-hardware-availability.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.









const ProductLibraryActions = _ref => {
  let {
    vm,
    intl,
    kind,
    onCreate,
    onLoad
  } = _ref;
  const input = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const load = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (event) {
      const file = event.target.files[0];
      event.target.value = '';
      if (!file) return;
      setBusy(true);
      setError('');
      try {
        const product = yield vm.sarduBlockProducts.import(yield (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_3__.readProductFile)(file, kind, vm), name => (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_5__.confirmAction)(intl.formatMessage({
          id: 'gui.sardu.products.replaceXML'
        }, {
          name
        })));
        setBusy(false);
        if (product) onLoad(product);
      } catch (reason) {
        console.error('ProductLibraryActions XML load failed', {
          kind,
          error: reason
        });
        setError(intl.formatMessage({
          id: reason.message === 'gui.sardu.families.nameDistinct' ? reason.message : reason.message === 'gui.sardu.products.invalid' ? reason.message : 'gui.sardu.products.failed'
        }));
        setBusy(false);
      }
    });
    return function load(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_4__["default"].libraryActions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_4__["default"].libraryAction,
    disabled: busy || !_lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_6__.PRODUCT_BOARDS.some(board => (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_7__.hardwareItemAvailable)(vm, board.id)),
    onClick: onCreate
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_4__["default"].addSymbol,
    "aria-hidden": "true"
  }, "+"), intl.formatMessage({
    id: 'gui.sardu.products.add'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _product_editor_css__WEBPACK_IMPORTED_MODULE_4__["default"].libraryAction,
    disabled: busy,
    onClick: () => input.current.click()
  }, intl.formatMessage({
    id: 'gui.sardu.products.loadProduct'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", {
    ref: input,
    type: "file",
    accept: ".xml",
    hidden: true,
    onChange: load
  }), error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    role: "alert"
  }, error) : null);
};
ProductLibraryActions.propTypes = {
  vm: prop_types__WEBPACK_IMPORTED_MODULE_8___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_2___default())).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  kind: prop_types__WEBPACK_IMPORTED_MODULE_8___default().oneOf(['robot', 'aio']).isRequired,
  onCreate: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().func).isRequired,
  onLoad: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(ProductLibraryActions));

/***/ }),

/***/ "./src/components/product-editor/product-library-items.jsx":
/*!*****************************************************************!*\
  !*** ./src/components/product-editor/product-library-items.jsx ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   deselectProduct: () => (/* binding */ deselectProduct),
/* harmony export */   productCardActions: () => (/* binding */ productCardActions),
/* harmony export */   productLibraryItems: () => (/* binding */ productLibraryItems)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-availability */ "./src/lib/sardu-block-hardware-availability.js");
/* harmony import */ var _robot_thumbnail_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./robot-thumbnail.svg */ "./src/components/product-editor/robot-thumbnail.svg");
/* harmony import */ var _lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-family-selection */ "./src/lib/sardu-block-family-selection.js");
/* harmony import */ var _lib_sardu_block_family_connection__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-family-connection */ "./src/lib/sardu-block-family-connection.js");
/* harmony import */ var _product_hardware_summary_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./product-hardware-summary.jsx */ "./src/components/product-editor/product-hardware-summary.jsx");
/* harmony import */ var _lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/sardu-block-product-groups */ "./src/lib/sardu-block-product-groups.js");
/* harmony import */ var _lib_sardu_block_product_group_icons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/sardu-block-product-group-icons */ "./src/lib/sardu-block-product-group-icons.js");
/* harmony import */ var _lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/sardu-block-robot-products */ "./src/lib/sardu-block-robot-products.js");
/* harmony import */ var _lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/sardu-block-aio-products */ "./src/lib/sardu-block-aio-products.js");
/* harmony import */ var _lib_sardu_block_library_families__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/sardu-block-library-families */ "./src/lib/sardu-block-library-families.js");
/* harmony import */ var _lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/sardu-block-products */ "./src/lib/sardu-block-products.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.













const productLibraryItems = (vm, kind, intl) => {
  var _vm$getSarduBlockProj, _vm$sarduBlockProduct;
  const families = ((_vm$getSarduBlockProj = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj === void 0 ? void 0 : _vm$getSarduBlockProj.families) || [];
  const saved = ((_vm$sarduBlockProduct = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct === void 0 ? void 0 : _vm$sarduBlockProduct.entries().filter(product => product.kind === kind && (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_2__.hardwareProductAvailable)(vm, product))) || [];
  const presets = kind === 'aio' ? _lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__.BUILTIN_AIO_PRODUCTS.filter(product => (0,_lib_sardu_block_hardware_availability__WEBPACK_IMPORTED_MODULE_2__.hardwareProductAvailable)(vm, product) && !saved.some(item => item.name === product.name) && !families.some(item => item.productKind === 'aio' && (item.productCatalogId === product.presetId || item.name === product.name))).map(product => ({
    name: product.name,
    presetId: product.presetId,
    boardId: product.boardId,
    featured: true,
    rawURL: (0,_lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__.aioProductImage)(product),
    category: (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__.productGroupKey)(product.group),
    components: product.components,
    description: intl ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_hardware_summary_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      boardName: (0,_lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__.getBoard)(product.boardId).name,
      components: product.components,
      intl: intl
    }) : (0,_lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__.getBoard)(product.boardId).name
  })) : [];
  const items = [...[...saved.map(product => {
    var _getBoard;
    return {
      id: product.catalogId,
      name: product.name,
      productKind: product.kind,
      catalogId: product.catalogId,
      copyOf: product.copyOf,
      moduleId: product.moduleId,
      manualConnect: product.manualConnect,
      isBuiltinOriginal: kind === 'aio' && !product.copyOf && _lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__.BUILTIN_AIO_PRODUCTS.some(preset => preset.name === product.name && preset.boardId === product.boardId && preset.boardProfile === product.boardProfile),
      image: product.image,
      components: product.components,
      robotId: product.robotId,
      boardId: product.boardId,
      productGroup: product.group,
      selection: {
        boardName: (_getBoard = (0,_lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_1__.getBoard)(product.boardId)) === null || _getBoard === void 0 ? void 0 : _getBoard.name
      }
    };
  }), ...families.filter(family => (family.productKind === kind || kind === 'robot' && !family.productKind && family.selection.robotId) && !saved.some(product => product.catalogId === family.productCatalogId))].map(family => {
    const group = kind === 'aio' ? (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__.canonicalProductGroup)(family.productGroup) : null;
    const activeFamily = family.catalogId ? families.find(item => item.productCatalogId === family.catalogId) : family;
    const robotId = kind === 'robot' ? family.robotId || family.selection.robotId : undefined;
    const boardId = family.boardId || family.selection.boardId;
    const originalPreset = kind === 'aio' && _lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__.BUILTIN_AIO_PRODUCTS.find(preset => preset.name === family.name && preset.boardId === boardId);
    return _objectSpread(_objectSpread(_objectSpread({
      name: (activeFamily === null || activeFamily === void 0 ? void 0 : activeFamily.name) || family.name,
      familyId: activeFamily === null || activeFamily === void 0 ? void 0 : activeFamily.id,
      productKind: kind,
      catalogId: family.catalogId,
      productCatalogId: family.productCatalogId,
      copyOf: family.copyOf,
      originalCardKey: originalPreset === null || originalPreset === void 0 ? void 0 : originalPreset.presetId,
      boardId,
      robotId,
      components: family.components,
      featured: true,
      customized: kind === 'robot' && Boolean(family.catalogId || family.productCatalogId)
    }, group ? {
      category: (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__.productGroupKey)(group)
    } : {}), robotId === 'alvik' ? {
      tags: _lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_9__.ALVIK_SEARCH_TAGS
    } : {}), {}, {
      rawURL: family.image || (kind === 'robot' ? (0,_lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_9__.robotProductImage)(robotId) || _robot_thumbnail_svg__WEBPACK_IMPORTED_MODULE_3__ : (0,_lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_10__.aioProductImage)(family) || (0,_lib_sardu_block_product_group_icons__WEBPACK_IMPORTED_MODULE_8__["default"])(group)),
      description: intl ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_hardware_summary_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
        boardName: family.selection.boardName,
        robotId: robotId,
        components: family.components,
        intl: intl
      }) : family.selection.boardName
    });
  }), ...presets];
  return kind === 'aio' ? (0,_lib_sardu_block_library_families__WEBPACK_IMPORTED_MODULE_11__.orderLibraryProductCopies)((0,_lib_sardu_block_library_families__WEBPACK_IMPORTED_MODULE_11__.consecutiveLibraryFamilies)(items)) : items;
};
const deselectProduct = (vm, intl, item) => (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_4__.removeProduct)(vm, intl, item);
const productCardActions = (vm, intl, onViewProduct, template) => ({
  onProductDelete: item => (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_4__.removeProduct)(vm, intl, item),
  onProductDisconnect: item => (0,_lib_sardu_block_family_connection__WEBPACK_IMPORTED_MODULE_5__.requestFamilyDisconnect)(vm, item.familyId),
  productConnected: item => (0,_lib_sardu_block_family_connection__WEBPACK_IMPORTED_MODULE_5__.connectedFamilies)(vm).some(family => family.id === item.familyId),
  deleteProductLabel: intl.formatMessage({
    id: 'gui.sardu.products.deleteProduct'
  }),
  viewProductLabel: intl.formatMessage({
    id: 'gui.sardu.products.viewConfiguration'
  }),
  onProductView: onViewProduct ? item => {
    var _vm$getSarduBlockProj2, _vm$sarduBlockProduct2;
    const family = (_vm$getSarduBlockProj2 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj2 === void 0 ? void 0 : _vm$getSarduBlockProj2.families.find(entry => entry.id === item.familyId);
    const product = family ? (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_12__.productFromFamily)(family) : ((_vm$sarduBlockProduct2 = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct2 === void 0 ? void 0 : _vm$sarduBlockProduct2.entries().find(entry => entry.catalogId === item.catalogId)) || template(item);
    if (product) onViewProduct(product);
  } : undefined,
  disconnectProductLabel: intl.formatMessage({
    id: 'gui.sardu.disconnect',
    defaultMessage: 'Disconnect'
  })
});

/***/ }),

/***/ "./src/components/product-editor/product-library.jsx":
/*!***********************************************************!*\
  !*** ./src/components/product-editor/product-library.jsx ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductLibrary: () => (/* binding */ ProductLibrary),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   deselectProduct: () => (/* reexport safe */ _product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.deselectProduct),
/* harmony export */   productCardActions: () => (/* reexport safe */ _product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.productCardActions),
/* harmony export */   productLibraryItems: () => (/* reexport safe */ _product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.productLibraryItems)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _library_library_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../library/library.jsx */ "./src/components/library/library.jsx");
/* harmony import */ var _library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../library/hardware-resource-status.jsx */ "./src/components/library/hardware-resource-status.jsx");
/* harmony import */ var _lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/sardu-block-family-selection */ "./src/lib/sardu-block-family-selection.js");
/* harmony import */ var _product_library_actions_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./product-library-actions.jsx */ "./src/components/product-editor/product-library-actions.jsx");
/* harmony import */ var _lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/sardu-block-product-groups */ "./src/lib/sardu-block-product-groups.js");
/* harmony import */ var _product_editor_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./product-editor.css */ "./src/components/product-editor/product-editor.css");
/* harmony import */ var _lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/sardu-block-aio-products */ "./src/lib/sardu-block-aio-products.js");
/* harmony import */ var _lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/sardu-block-products */ "./src/lib/sardu-block-products.js");
/* harmony import */ var _product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./product-library-items.jsx */ "./src/components/product-editor/product-library-items.jsx");
const _excluded = ["catalogId"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.














const ProductLibrary = _ref => {
  var _vm$getSarduBlockProj, _vm$sarduBlockProduct;
  let {
    vm,
    intl,
    onCreateProduct,
    onLoadProduct,
    onOpenProduct,
    onViewProduct,
    onRequestClose
  } = _ref;
  const resources = (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_4__.useHardwareResourceStatus)();
  const resourceDownload = (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_4__.useProductResourceDownload)(resources, intl);
  const project = vm.getSarduBlockProjectData();
  const items = (0,_product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.productLibraryItems)(vm, 'aio', intl).map(item => {
    var _project$families;
    const selection = project === null || project === void 0 || (_project$families = project.families) === null || _project$families === void 0 || (_project$families = _project$families.find(family => family.id === item.familyId)) === null || _project$families === void 0 ? void 0 : _project$families.selection;
    return _objectSpread(_objectSpread({}, item), (0,_library_hardware_resource_status_jsx__WEBPACK_IMPORTED_MODULE_4__.productResourceFields)(item, selection, resources, intl, vm, resourceDownload));
  });
  const groups = (0,_lib_sardu_block_product_groups__WEBPACK_IMPORTED_MODULE_7__.productGroupOptions)([...(((_vm$getSarduBlockProj = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj === void 0 ? void 0 : _vm$getSarduBlockProj.families) || []), ...(((_vm$sarduBlockProduct = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct === void 0 ? void 0 : _vm$sarduBlockProduct.entries()) || []).filter(product => product.kind === 'aio').map(product => ({
    productKind: 'aio',
    productGroup: product.group
  }))], intl);
  const labels = Object.fromEntries(groups.map(group => [group.value, group.label]));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_library_library_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], _extends({
    id: "sarduBlockAIOLibrary",
    data: items,
    filterable: true,
    hardwareThumbnails: true,
    briefTooltips: true,
    withCategories: true,
    categoryOrder: groups.map(group => group.value),
    categoryLabels: labels,
    categoryClassName: _product_editor_css__WEBPACK_IMPORTED_MODULE_8__["default"].groupSection,
    title: intl.formatMessage({
      id: 'gui.sardu.products.aio'
    }),
    headerAction: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_library_actions_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      vm: vm,
      kind: "aio",
      onCreate: onCreateProduct,
      onLoad: onLoadProduct
    })
  }, (0,_product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.productCardActions)(vm, intl, onViewProduct, item => (0,_lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_9__.aioProductPreset)(item.presetId)), {
    emptyMessage: intl.formatMessage({
      id: 'gui.sardu.products.empty'
    }),
    onItemContextAction: item => (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_5__.manageLibraryProduct)(vm, intl, item, () => (0,_lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_9__.aioProductPreset)(item.presetId)),
    onItemSelected: item => {
      var _vm$getSarduBlockProj2;
      const families = ((_vm$getSarduBlockProj2 = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj2 === void 0 ? void 0 : _vm$getSarduBlockProj2.families) || [];
      const instance = families.find(family => family.id === item.familyId || item.catalogId && family.productCatalogId === item.catalogId);
      const savedSelection = (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_5__.addSavedLibraryProduct)(vm, intl, item, onRequestClose, instance ? [instance] : []);
      if (savedSelection) return savedSelection;
      if (instance) {
        const _productFromFamily = (0,_lib_sardu_block_products__WEBPACK_IMPORTED_MODULE_10__.productFromFamily)(instance),
          {
            catalogId
          } = _productFromFamily,
          product = _objectWithoutProperties(_productFromFamily, _excluded);
        return (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_5__.addLibraryProduct)(vm, intl, product, onRequestClose, [instance]);
      }
      if (item.presetId) {
        const product = (0,_lib_sardu_block_aio_products__WEBPACK_IMPORTED_MODULE_9__.aioProductPreset)(item.presetId);
        return (0,_lib_sardu_block_family_selection__WEBPACK_IMPORTED_MODULE_5__.addLibraryProduct)(vm, intl, _objectSpread(_objectSpread({}, product), {}, {
          catalogId: item.presetId
        }), onRequestClose, families.filter(family => family.productKind === 'aio' && (family.productCatalogId === item.presetId || family.name === product.name)));
      }
      return onOpenProduct(item.catalogId || item.familyId);
    },
    onProductEdit: item => onOpenProduct(item.familyId || item.catalogId),
    productEditLabel: item => intl.formatMessage({
      id: 'gui.sardu.families.editProduct',
      defaultMessage: 'Edit {name}'
    }, {
      name: item.name
    }),
    onItemRemove: item => (0,_product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.deselectProduct)(vm, intl, item),
    selectedItemIds: (0,_product_library_items_jsx__WEBPACK_IMPORTED_MODULE_11__.productLibraryItems)(vm, 'aio').filter(item => !item.presetId).map(item => item.name),
    removeItemLabel: intl.formatMessage({
      id: 'gui.sardu.removeBoard'
    }),
    onRequestClose: onRequestClose
  }));
};
ProductLibrary.propTypes = {
  vm: prop_types__WEBPACK_IMPORTED_MODULE_12___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_2___default())).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  onOpenProduct: (prop_types__WEBPACK_IMPORTED_MODULE_12___default().func).isRequired,
  onViewProduct: (prop_types__WEBPACK_IMPORTED_MODULE_12___default().func),
  onLoadProduct: (prop_types__WEBPACK_IMPORTED_MODULE_12___default().func).isRequired,
  onCreateProduct: (prop_types__WEBPACK_IMPORTED_MODULE_12___default().func).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_12___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(ProductLibrary));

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

/***/ "./src/lib/sardu-block-product-group-icons.js":
/*!****************************************************!*\
  !*** ./src/lib/sardu-block-product-group-icons.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PRODUCT_GROUP_ICONS: () => (/* binding */ PRODUCT_GROUP_ICONS),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _components_product_editor_group_icons_aio_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/product-editor/group-icons/aio.svg */ "./src/components/product-editor/group-icons/aio.svg");
/* harmony import */ var _components_product_editor_group_icons_home_automation_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/product-editor/group-icons/home-automation.svg */ "./src/components/product-editor/group-icons/home-automation.svg");
/* harmony import */ var _components_product_editor_group_icons_robot_arm_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/product-editor/group-icons/robot-arm.svg */ "./src/components/product-editor/group-icons/robot-arm.svg");
/* harmony import */ var _components_product_editor_group_icons_weather_station_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/product-editor/group-icons/weather-station.svg */ "./src/components/product-editor/group-icons/weather-station.svg");
/* harmony import */ var _components_product_editor_group_icons_other_kit_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/product-editor/group-icons/other-kit.svg */ "./src/components/product-editor/group-icons/other-kit.svg");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const PRODUCT_GROUP_ICONS = {
  aio: _components_product_editor_group_icons_aio_svg__WEBPACK_IMPORTED_MODULE_0__,
  'home-automation': _components_product_editor_group_icons_home_automation_svg__WEBPACK_IMPORTED_MODULE_1__,
  'robot-arms': _components_product_editor_group_icons_robot_arm_svg__WEBPACK_IMPORTED_MODULE_2__,
  'weather-stations': _components_product_editor_group_icons_weather_station_svg__WEBPACK_IMPORTED_MODULE_3__,
  'other-kits': _components_product_editor_group_icons_other_kit_svg__WEBPACK_IMPORTED_MODULE_4__
};

/** Custom groups share the generic kit image until a product supplies its own artwork. */
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (function () {
  let group = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
    id: 'aio'
  };
  return group.id ? PRODUCT_GROUP_ICONS[group.id] : _components_product_editor_group_icons_other_kit_svg__WEBPACK_IMPORTED_MODULE_4__;
});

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

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css":
/*!**************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css ***!
  \**************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".product-editor_editor_teP7a { width: 700px; max-width: calc(100% - 2rem); background: white; color: #003366; }\n.product-editor_picker-editor_qHTyU { width: 960px; }\n.product-editor_body_uj1bV { display: flex; flex-direction: column; padding: 20px; max-height: calc(100vh - 12rem); overflow: hidden; }\n.product-editor_body_uj1bV > * { flex-shrink: 0; }\n.product-editor_image-row_skWL4 { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }\n.product-editor_image-row_skWL4 img { width: 64px; height: 64px; object-fit: contain; }\n.product-editor_identity_fG0WX { display: flex; gap: 16px; }\n.product-editor_identity_fG0WX label { flex: 1; min-width: 0; }\n.product-editor_identity_fG0WX input, .product-editor_identity_fG0WX select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.product-editor_group_yXqcS { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }\n.product-editor_group_yXqcS select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.product-editor_new-group_33VyN { display: flex; gap: 10px; }\n.product-editor_new-group_33VyN input { flex: 1; }\n.product-editor_group-suggestions_cAbFH { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.product-editor_group-section_29fq\\+ {\n    --aio-group-padding: 12px;\n    --aio-group-border: 1px;\n    flex: 0 1 auto;\n    width: -webkit-max-content;\n    width: -moz-max-content;\n    width: max-content;\n    max-width: calc(100% - 1rem);\n    min-width: 0;\n    align-self: stretch;\n    margin: 8px;\n    padding: var(--aio-group-padding);\n    box-sizing: border-box;\n    border: var(--aio-group-border) solid #ccd5df;\n    border-radius: 8px;\n    background: white;\n}\n@supports (grid-template-rows: subgrid) {\n    .product-editor_group-section_29fq\\+ {\n        width: calc(var(--aio-group-size) * var(--aio-card-track) + 2 * (var(--aio-group-padding) + var(--aio-group-border)));\n    }\n}\n.product-editor_group-section_29fq\\+ > span {\n    padding: 0 10px 8px;\n    font-size: 20px;\n    color: #003366;\n    text-align: center;\n}\n.product-editor_group-section_29fq\\+ > div { padding-bottom: 0; }\n.product-editor_body_uj1bV input, .product-editor_body_uj1bV select, .product-editor_body_uj1bV button { padding: 8px; font: inherit; color: #003366;\n    background: white; border: 1px solid #a7b7c8; border-radius: 4px; min-width: 0; }\n.product-editor_body_uj1bV button { cursor: pointer; }\n.product-editor_body_uj1bV button:disabled { opacity: 0.6; cursor: default; }\n.product-editor_body_uj1bV h3 { margin: 20px 0 12px; }\n.product-editor_add-row_nlqRg { display: flex; gap: 10px; margin-bottom: 12px; }\n.product-editor_body_uj1bV .product-editor_choose-components_JEyz0 { height: 40px; padding: 0 22px; border-radius: 20px; background: #003366; color: white; font-weight: 600; }\n.product-editor_picker-body_v4tRF { box-sizing: border-box; gap: 12px; }\n.product-editor_body_uj1bV .product-editor_picker-search_NJsCP { padding: 10px; border-radius: 20px; }\n.product-editor_picker-columns_NzvYv { display: flex; flex-wrap: wrap; gap: 16px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }\n.product-editor_picker-section_nJ-Fq { flex: 1 1 340px; min-width: 0; padding: 12px; box-sizing: border-box; border: 1px solid #ccd5df; border-radius: 8px; }\n.product-editor_picker-section_nJ-Fq h3 { margin: 0 0 12px; text-align: center; font-size: 20px; }\n.product-editor_picker-section_nJ-Fq h4 { margin: 12px 0 6px; font-size: 14px; }\n.product-editor_picker-row_PVFQj { display: flex; align-items: center; gap: 8px; min-height: 38px; }\n.product-editor_picker-row_PVFQj label { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }\n.product-editor_picker-row_PVFQj input[type=\"number\"] { width: 60px; box-sizing: border-box; padding: 6px; }\n.product-editor_picker-actions_LpEhZ { display: flex; justify-content: space-between; gap: 12px; }\n.product-editor_picker-actions_LpEhZ button { padding: 10px 20px; border-radius: 20px; border-color: #003366; }\n.product-editor_picker-actions_LpEhZ button:last-child { background: #003366; color: white; }\n.product-editor_components_syNNw { flex: 0 1 auto; min-height: 0; overflow-y: auto; border: 1px solid #ccd5df; border-radius: 6px; }\n.product-editor_component_XebJC { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px; }\n.product-editor_component_XebJC + .product-editor_component_XebJC { border-top: 1px solid #ccd5df; }\n.product-editor_component_XebJC strong { flex-basis: 100%; }\n.product-editor_component_XebJC input { flex: 1; }\n.product-editor_component_XebJC label { display: flex; align-items: center; gap: 4px; }\n.product-editor_component-defaults_tUdUS { display: flex; flex-wrap: wrap; gap: 8px; flex-basis: 100%; }\n.product-editor_component-defaults_tUdUS input { flex: 0 1 90px; width: 90px; }\n.product-editor_actions_IvEKH { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 22px; }\n.product-editor_actions_IvEKH > div { display: flex; flex-wrap: wrap; min-width: 0; max-width: 100%; gap: 8px; }\n.product-editor_actions_IvEKH > div > button { max-width: 100%; overflow-wrap: anywhere; }\n.product-editor_actions_IvEKH > div:last-child > button:last-child { background: #003366; color: white; }\n.product-editor_body_uj1bV [role=\"alert\"] { color: #b91c1c; }\n.product-editor_body_uj1bV :focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.product-editor_library-actions_dugqB { display: flex; align-items: center; gap: 12px; margin-left: 12px; }\n.product-editor_library-action_26dDg {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    height: 40px;\n    box-sizing: border-box;\n    padding: 0 22px;\n    background: #003366;\n    color: white;\n    border: 1px solid #003366;\n    border-radius: 20px;\n    font: 600 14px var(--sardu-block-font-ui, \"Helvetica Neue\", Arial, sans-serif);\n    white-space: nowrap;\n    cursor: pointer;\n    flex-shrink: 0;\n}\n.product-editor_library-action_26dDg:hover { background: #004580; }\n.product-editor_library-action_26dDg:focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.product-editor_library-action_26dDg:disabled { opacity: 0.6; cursor: default; }\n.product-editor_add-symbol_xnmKz { font-size: 22px; line-height: 1; font-weight: 400; }\n.product-editor_contents_nBHve { margin-top: 12px; padding-top: 10px; border-top: 1px solid #d5dce4;\n    font-size: 13px; font-weight: normal; line-height: 22px; color: #003366; }\n.product-editor_contents_nBHve ul { list-style: none; padding: 0; margin: 0; text-align: left;\n    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));\n    column-gap: .75rem; row-gap: .3rem; }\n.product-editor_contents_nBHve li { white-space: normal; overflow-wrap: break-word; }\n.product-editor_hardware-summary_zJcEU { color: #3f4650; text-align: left; }\n.product-editor_hardware-introduction_dQsgY { font-size: 13px; line-height: 18px; text-align: center; }\n.product-editor_hardware-board_LUI0R { margin-top: 10px; font-size: 14px; line-height: 20px; }\n.product-editor_hardware-heading_OFiMj { color: #003366; font-size: 12px; font-weight: 600; line-height: 18px; }\n.product-editor_hardware-summary_zJcEU .product-editor_contents_nBHve { margin-top: 10px; padding-top: 8px; color: #3f4650; line-height: 20px; }\n.product-editor_hardware-summary_zJcEU .product-editor_contents_nBHve ul { margin-top: 4px; }\n.product-editor_added-components_oP0aD {\n    margin-top: 0.75rem;\n    padding: 0.625rem;\n    border: 1px solid #a7b7c8;\n    border-radius: 0.375rem;\n    background: rgba(255, 255, 255, 0.65);\n}\n.product-editor_hardware-summary_zJcEU .product-editor_added-components_oP0aD .product-editor_contents_nBHve { margin: 0; padding: 0; border: 0; color: #003366; }\n.product-editor_added-components_oP0aD .product-editor_contents_nBHve ul { grid-template-columns: minmax(0, 1fr); }\n", "",{"version":3,"sources":["webpack://./src/components/product-editor/product-editor.css"],"names":[],"mappings":"AAAA,+BAAU,YAAY,EAAE,4BAA4B,EAAE,iBAAiB,EAAE,cAAc,EAAE;AACzF,sCAAiB,YAAY,EAAE;AAC/B,6BAAQ,aAAa,EAAE,sBAAsB,EAAE,aAAa,EAAE,+BAA+B,EAAE,gBAAgB,EAAE;AACjH,iCAAY,cAAc,EAAE;AAC5B,kCAAa,aAAa,EAAE,mBAAmB,EAAE,SAAS,EAAE,mBAAmB,EAAE;AACjF,sCAAiB,WAAW,EAAE,YAAY,EAAE,mBAAmB,EAAE;AACjE,iCAAY,aAAa,EAAE,SAAS,EAAE;AACtC,uCAAkB,OAAO,EAAE,YAAY,EAAE;AACzC,8EAAoC,cAAc,EAAE,WAAW,EAAE,eAAe,EAAE,sBAAsB,EAAE;AAC1G,8BAAS,aAAa,EAAE,sBAAsB,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAC5E,qCAAgB,cAAc,EAAE,WAAW,EAAE,eAAe,EAAE,sBAAsB,EAAE;AACtF,kCAAa,aAAa,EAAE,SAAS,EAAE;AACvC,wCAAmB,OAAO,EAAE;AAC5B,0CAAqB,aAAa,EAAE,eAAe,EAAE,mBAAmB,EAAE,QAAQ,EAAE;AACpF;IACI,yBAAyB;IACzB,uBAAuB;IACvB,cAAc;IACd,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,4BAA4B;IAC5B,YAAY;IACZ,mBAAmB;IACnB,WAAW;IACX,iCAAiC;IACjC,sBAAsB;IACtB,6CAA6C;IAC7C,kBAAkB;IAClB,iBAAiB;AACrB;AACA;IACI;QACI,qHAAqH;IACzH;AACJ;AACA;IACI,mBAAmB;IACnB,eAAe;IACf,cAAc;IACd,kBAAkB;AACtB;AACA,6CAAuB,iBAAiB,EAAE;AAC1C,yGAA0C,YAAY,EAAE,aAAa,EAAE,cAAc;IACjF,iBAAiB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE,YAAY,EAAE;AACpF,oCAAe,eAAe,EAAE;AAChC,6CAAwB,YAAY,EAAE,eAAe,EAAE;AACvD,gCAAW,mBAAmB,EAAE;AAChC,gCAAW,aAAa,EAAE,SAAS,EAAE,mBAAmB,EAAE;AAC1D,qEAA2B,YAAY,EAAE,eAAe,EAAE,mBAAmB,EAAE,mBAAmB,EAAE,YAAY,EAAE,gBAAgB,EAAE;AACpI,oCAAe,sBAAsB,EAAE,SAAS,EAAE;AAClD,iEAAuB,aAAa,EAAE,mBAAmB,EAAE;AAC3D,uCAAkB,aAAa,EAAE,eAAe,EAAE,SAAS,EAAE,cAAc,EAAE,aAAa,EAAE,gBAAgB,EAAE;AAC9G,uCAAkB,eAAe,EAAE,YAAY,EAAE,aAAa,EAAE,sBAAsB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE;AACvI,0CAAqB,gBAAgB,EAAE,kBAAkB,EAAE,eAAe,EAAE;AAC5E,0CAAqB,kBAAkB,EAAE,eAAe,EAAE;AAC1D,mCAAc,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAC9E,yCAAoB,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE,OAAO,EAAE,YAAY,EAAE;AACzF,wDAAmC,WAAW,EAAE,sBAAsB,EAAE,YAAY,EAAE;AACtF,uCAAkB,aAAa,EAAE,8BAA8B,EAAE,SAAS,EAAE;AAC5E,8CAAyB,kBAAkB,EAAE,mBAAmB,EAAE,qBAAqB,EAAE;AACzF,yDAAoC,mBAAmB,EAAE,YAAY,EAAE;AACvE,mCAAc,cAAc,EAAE,aAAa,EAAE,gBAAgB,EAAE,yBAAyB,EAAE,kBAAkB,EAAE;AAC9G,kCAAa,aAAa,EAAE,eAAe,EAAE,mBAAmB,EAAE,QAAQ,EAAE,aAAa,EAAE;AAC3F,oEAA0B,6BAA6B,EAAE;AACzD,yCAAoB,gBAAgB,EAAE;AACtC,wCAAmB,OAAO,EAAE;AAC5B,wCAAmB,aAAa,EAAE,mBAAmB,EAAE,QAAQ,EAAE;AACjE,2CAAsB,aAAa,EAAE,eAAe,EAAE,QAAQ,EAAE,gBAAgB,EAAE;AAClF,iDAA4B,cAAc,EAAE,WAAW,EAAE;AACzD,gCAAW,aAAa,EAAE,eAAe,EAAE,8BAA8B,EAAE,SAAS,EAAE,gBAAgB,EAAE;AACxG,sCAAiB,aAAa,EAAE,eAAe,EAAE,YAAY,EAAE,eAAe,EAAE,QAAQ,EAAE;AAC1F,+CAA0B,eAAe,EAAE,uBAAuB,EAAE;AACpE,qEAAgD,mBAAmB,EAAE,YAAY,EAAE;AACnF,4CAAuB,cAAc,EAAE;AACvC,4CAAuB,0BAA0B,EAAE,mBAAmB,EAAE;AAExE,wCAAmB,aAAa,EAAE,mBAAmB,EAAE,SAAS,EAAE,iBAAiB,EAAE;AACrF;IACI,oBAAoB;IACpB,mBAAmB;IACnB,uBAAuB;IACvB,QAAQ;IACR,YAAY;IACZ,sBAAsB;IACtB,eAAe;IACf,mBAAmB;IACnB,YAAY;IACZ,yBAAyB;IACzB,mBAAmB;IACnB,8EAA8E;IAC9E,mBAAmB;IACnB,eAAe;IACf,cAAc;AAClB;AACA,6CAAwB,mBAAmB,EAAE;AAC7C,qDAAgC,0BAA0B,EAAE,mBAAmB,EAAE;AACjF,gDAA2B,YAAY,EAAE,eAAe,EAAE;AAC1D,mCAAc,eAAe,EAAE,cAAc,EAAE,gBAAgB,EAAE;AAEjE,iCAAY,gBAAgB,EAAE,iBAAiB,EAAE,6BAA6B;IAC1E,eAAe,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,cAAc,EAAE;AAC7E,oCAAe,gBAAgB,EAAE,UAAU,EAAE,SAAS,EAAE,gBAAgB;IACpE,aAAa,EAAE,gDAAgD;IAC/D,kBAAkB,EAAE,cAAc,EAAE;AACxC,oCAAe,mBAAmB,EAAE,yBAAyB,EAAE;AAE/D,yCAAoB,cAAc,EAAE,gBAAgB,EAAE;AACtD,8CAAyB,eAAe,EAAE,iBAAiB,EAAE,kBAAkB,EAAE;AACjF,uCAAkB,gBAAgB,EAAE,eAAe,EAAE,iBAAiB,EAAE;AACxE,yCAAoB,cAAc,EAAE,eAAe,EAAE,gBAAgB,EAAE,iBAAiB,EAAE;AAC1F,wEAA8B,gBAAgB,EAAE,gBAAgB,EAAE,cAAc,EAAE,iBAAiB,EAAE;AACrG,2EAAiC,eAAe,EAAE;AAClD;IACI,mBAAmB;IACnB,iBAAiB;IACjB,yBAAyB;IACzB,uBAAuB;IACvB,qCAAqC;AACzC;AACA,+GAAgD,SAAS,EAAE,UAAU,EAAE,SAAS,EAAE,cAAc,EAAE;AAClG,2EAAiC,qCAAqC,EAAE","sourcesContent":[".editor { width: 700px; max-width: calc(100% - 2rem); background: white; color: #003366; }\n.picker-editor { width: 960px; }\n.body { display: flex; flex-direction: column; padding: 20px; max-height: calc(100vh - 12rem); overflow: hidden; }\n.body > * { flex-shrink: 0; }\n.image-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }\n.image-row img { width: 64px; height: 64px; object-fit: contain; }\n.identity { display: flex; gap: 16px; }\n.identity label { flex: 1; min-width: 0; }\n.identity input, .identity select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.group { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }\n.group select { display: block; width: 100%; margin-top: 6px; box-sizing: border-box; }\n.new-group { display: flex; gap: 10px; }\n.new-group input { flex: 1; }\n.group-suggestions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.group-section {\n    --aio-group-padding: 12px;\n    --aio-group-border: 1px;\n    flex: 0 1 auto;\n    width: max-content;\n    max-width: calc(100% - 1rem);\n    min-width: 0;\n    align-self: stretch;\n    margin: 8px;\n    padding: var(--aio-group-padding);\n    box-sizing: border-box;\n    border: var(--aio-group-border) solid #ccd5df;\n    border-radius: 8px;\n    background: white;\n}\n@supports (grid-template-rows: subgrid) {\n    .group-section {\n        width: calc(var(--aio-group-size) * var(--aio-card-track) + 2 * (var(--aio-group-padding) + var(--aio-group-border)));\n    }\n}\n.group-section > span {\n    padding: 0 10px 8px;\n    font-size: 20px;\n    color: #003366;\n    text-align: center;\n}\n.group-section > div { padding-bottom: 0; }\n.body input, .body select, .body button { padding: 8px; font: inherit; color: #003366;\n    background: white; border: 1px solid #a7b7c8; border-radius: 4px; min-width: 0; }\n.body button { cursor: pointer; }\n.body button:disabled { opacity: 0.6; cursor: default; }\n.body h3 { margin: 20px 0 12px; }\n.add-row { display: flex; gap: 10px; margin-bottom: 12px; }\n.body .choose-components { height: 40px; padding: 0 22px; border-radius: 20px; background: #003366; color: white; font-weight: 600; }\n.picker-body { box-sizing: border-box; gap: 12px; }\n.body .picker-search { padding: 10px; border-radius: 20px; }\n.picker-columns { display: flex; flex-wrap: wrap; gap: 16px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }\n.picker-section { flex: 1 1 340px; min-width: 0; padding: 12px; box-sizing: border-box; border: 1px solid #ccd5df; border-radius: 8px; }\n.picker-section h3 { margin: 0 0 12px; text-align: center; font-size: 20px; }\n.picker-section h4 { margin: 12px 0 6px; font-size: 14px; }\n.picker-row { display: flex; align-items: center; gap: 8px; min-height: 38px; }\n.picker-row label { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }\n.picker-row input[type=\"number\"] { width: 60px; box-sizing: border-box; padding: 6px; }\n.picker-actions { display: flex; justify-content: space-between; gap: 12px; }\n.picker-actions button { padding: 10px 20px; border-radius: 20px; border-color: #003366; }\n.picker-actions button:last-child { background: #003366; color: white; }\n.components { flex: 0 1 auto; min-height: 0; overflow-y: auto; border: 1px solid #ccd5df; border-radius: 6px; }\n.component { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px; }\n.component + .component { border-top: 1px solid #ccd5df; }\n.component strong { flex-basis: 100%; }\n.component input { flex: 1; }\n.component label { display: flex; align-items: center; gap: 4px; }\n.component-defaults { display: flex; flex-wrap: wrap; gap: 8px; flex-basis: 100%; }\n.component-defaults input { flex: 0 1 90px; width: 90px; }\n.actions { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 22px; }\n.actions > div { display: flex; flex-wrap: wrap; min-width: 0; max-width: 100%; gap: 8px; }\n.actions > div > button { max-width: 100%; overflow-wrap: anywhere; }\n.actions > div:last-child > button:last-child { background: #003366; color: white; }\n.body [role=\"alert\"] { color: #b91c1c; }\n.body :focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n\n.library-actions { display: flex; align-items: center; gap: 12px; margin-left: 12px; }\n.library-action {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    height: 40px;\n    box-sizing: border-box;\n    padding: 0 22px;\n    background: #003366;\n    color: white;\n    border: 1px solid #003366;\n    border-radius: 20px;\n    font: 600 14px var(--sardu-block-font-ui, \"Helvetica Neue\", Arial, sans-serif);\n    white-space: nowrap;\n    cursor: pointer;\n    flex-shrink: 0;\n}\n.library-action:hover { background: #004580; }\n.library-action:focus-visible { outline: 2px solid #CCCC66; outline-offset: 2px; }\n.library-action:disabled { opacity: 0.6; cursor: default; }\n.add-symbol { font-size: 22px; line-height: 1; font-weight: 400; }\n\n.contents { margin-top: 12px; padding-top: 10px; border-top: 1px solid #d5dce4;\n    font-size: 13px; font-weight: normal; line-height: 22px; color: #003366; }\n.contents ul { list-style: none; padding: 0; margin: 0; text-align: left;\n    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));\n    column-gap: .75rem; row-gap: .3rem; }\n.contents li { white-space: normal; overflow-wrap: break-word; }\n\n.hardware-summary { color: #3f4650; text-align: left; }\n.hardware-introduction { font-size: 13px; line-height: 18px; text-align: center; }\n.hardware-board { margin-top: 10px; font-size: 14px; line-height: 20px; }\n.hardware-heading { color: #003366; font-size: 12px; font-weight: 600; line-height: 18px; }\n.hardware-summary .contents { margin-top: 10px; padding-top: 8px; color: #3f4650; line-height: 20px; }\n.hardware-summary .contents ul { margin-top: 4px; }\n.added-components {\n    margin-top: 0.75rem;\n    padding: 0.625rem;\n    border: 1px solid #a7b7c8;\n    border-radius: 0.375rem;\n    background: rgba(255, 255, 255, 0.65);\n}\n.hardware-summary .added-components .contents { margin: 0; padding: 0; border: 0; color: #003366; }\n.added-components .contents ul { grid-template-columns: minmax(0, 1fr); }\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"editor": "product-editor_editor_teP7a",
	"picker-editor": "product-editor_picker-editor_qHTyU",
	"pickerEditor": "product-editor_picker-editor_qHTyU",
	"body": "product-editor_body_uj1bV",
	"image-row": "product-editor_image-row_skWL4",
	"imageRow": "product-editor_image-row_skWL4",
	"identity": "product-editor_identity_fG0WX",
	"group": "product-editor_group_yXqcS",
	"new-group": "product-editor_new-group_33VyN",
	"newGroup": "product-editor_new-group_33VyN",
	"group-suggestions": "product-editor_group-suggestions_cAbFH",
	"groupSuggestions": "product-editor_group-suggestions_cAbFH",
	"group-section": "product-editor_group-section_29fq+",
	"groupSection": "product-editor_group-section_29fq+",
	"add-row": "product-editor_add-row_nlqRg",
	"addRow": "product-editor_add-row_nlqRg",
	"choose-components": "product-editor_choose-components_JEyz0",
	"chooseComponents": "product-editor_choose-components_JEyz0",
	"picker-body": "product-editor_picker-body_v4tRF",
	"pickerBody": "product-editor_picker-body_v4tRF",
	"picker-search": "product-editor_picker-search_NJsCP",
	"pickerSearch": "product-editor_picker-search_NJsCP",
	"picker-columns": "product-editor_picker-columns_NzvYv",
	"pickerColumns": "product-editor_picker-columns_NzvYv",
	"picker-section": "product-editor_picker-section_nJ-Fq",
	"pickerSection": "product-editor_picker-section_nJ-Fq",
	"picker-row": "product-editor_picker-row_PVFQj",
	"pickerRow": "product-editor_picker-row_PVFQj",
	"picker-actions": "product-editor_picker-actions_LpEhZ",
	"pickerActions": "product-editor_picker-actions_LpEhZ",
	"components": "product-editor_components_syNNw",
	"component": "product-editor_component_XebJC",
	"component-defaults": "product-editor_component-defaults_tUdUS",
	"componentDefaults": "product-editor_component-defaults_tUdUS",
	"actions": "product-editor_actions_IvEKH",
	"library-actions": "product-editor_library-actions_dugqB",
	"libraryActions": "product-editor_library-actions_dugqB",
	"library-action": "product-editor_library-action_26dDg",
	"libraryAction": "product-editor_library-action_26dDg",
	"add-symbol": "product-editor_add-symbol_xnmKz",
	"addSymbol": "product-editor_add-symbol_xnmKz",
	"contents": "product-editor_contents_nBHve",
	"hardware-summary": "product-editor_hardware-summary_zJcEU",
	"hardwareSummary": "product-editor_hardware-summary_zJcEU",
	"hardware-introduction": "product-editor_hardware-introduction_dQsgY",
	"hardwareIntroduction": "product-editor_hardware-introduction_dQsgY",
	"hardware-board": "product-editor_hardware-board_LUI0R",
	"hardwareBoard": "product-editor_hardware-board_LUI0R",
	"hardware-heading": "product-editor_hardware-heading_OFiMj",
	"hardwareHeading": "product-editor_hardware-heading_OFiMj",
	"added-components": "product-editor_added-components_oP0aD",
	"addedComponents": "product-editor_added-components_oP0aD"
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

/***/ "./src/components/product-editor/product-editor.css":
/*!**********************************************************!*\
  !*** ./src/components/product-editor/product-editor.css ***!
  \**********************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./product-editor.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/product-editor/product-editor.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_product_editor_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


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

/***/ "./src/components/product-editor/group-icons/aio.svg":
/*!***********************************************************!*\
  !*** ./src/components/product-editor/group-icons/aio.svg ***!
  \***********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAzMzY2IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjEyIiB5PSIxNiIgd2lkdGg9IjEwNCIgaGVpZ2h0PSI5NiIgcng9IjkiIGZpbGw9IiNmMmY1ZjgiLz4KPHJlY3QgeD0iMjQiIHk9IjI4IiB3aWR0aD0iODAiIGhlaWdodD0iMjUiIHJ4PSIzIiBmaWxsPSIjQ0NDQzY2Ii8+PHBhdGggZD0iTTM0IDQwaDM3Ii8+CjxyZWN0IHg9IjI0IiB5PSI2NSIgd2lkdGg9IjI4IiBoZWlnaHQ9IjIwIiByeD0iMyIgZmlsbD0iI0NDQ0M2NiIvPjxwYXRoIGQ9Ik0zMSA2NXYtNW0xNCA1di01bS0xNCAyNXY1bTE0LTV2NSIgc3Ryb2tlLXdpZHRoPSIzIi8+CjxjaXJjbGUgY3g9Ijc3IiBjeT0iNzUiIHI9IjgiIGZpbGw9IndoaXRlIi8+PGNpcmNsZSBjeD0iOTgiIGN5PSI3NSIgcj0iOCIgZmlsbD0id2hpdGUiLz4KPGcgZmlsbD0iI0NDQ0M2NiIgc3Ryb2tlLXdpZHRoPSIzIj48Y2lyY2xlIGN4PSIzOCIgY3k9IjEwMSIgcj0iNSIvPjxjaXJjbGUgY3g9IjY0IiBjeT0iMTAxIiByPSI1Ii8+PGNpcmNsZSBjeD0iOTAiIGN5PSIxMDEiIHI9IjUiLz48L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/product-editor/group-icons/home-automation.svg":
/*!***********************************************************************!*\
  !*** ./src/components/product-editor/group-icons/home-automation.svg ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAzMzY2IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0xMiA1NyA2NCAxNWw1MiA0Mk0yNCA0OXY2MWg4MFY0OSIvPjxwYXRoIGQ9Ik01MSAxMTBWNzloMjZ2MzEiIGZpbGw9IiNDQ0NDNjYiLz4KPHJlY3QgeD0iMzQiIHk9IjYwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTMiIHJ4PSIyIiBmaWxsPSIjQ0NDQzY2Ii8+PHJlY3QgeD0iODMiIHk9IjYwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTMiIHJ4PSIyIiBmaWxsPSIjQ0NDQzY2Ii8+CjxwYXRoIGQ9Ik00NiA0NWEyNyAyNyAwIDAgMSAzNiAwbS0yOCA5YTE1IDE1IDAgMCAxIDIwIDAiLz48Y2lyY2xlIGN4PSI2NCIgY3k9IjYzIiByPSIzIiBmaWxsPSIjMDAzMzY2IiBzdHJva2U9Im5vbmUiLz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/product-editor/group-icons/other-kit.svg":
/*!*****************************************************************!*\
  !*** ./src/components/product-editor/group-icons/other-kit.svg ***!
  \*****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAzMzY2IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik00NiAzOVYyNWE2IDYgMCAwIDEgNi02aDI0YTYgNiAwIDAgMSA2IDZ2MTQiLz4KPHJlY3QgeD0iMTQiIHk9IjM5IiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjcwIiByeD0iOSIgZmlsbD0iI2YyZjVmOCIvPjxwYXRoIGQ9Ik0xNCA2MWExNSAxNSAwIDAgMCAxNSAxNWg3MGExNSAxNSAwIDAgMCAxNS0xNVY0OGE5IDkgMCAwIDAtOS05SDIzYTkgOSAwIDAgMC05IDlaIiBmaWxsPSIjQ0NDQzY2Ii8+CjxyZWN0IHg9IjU1IiB5PSI2NCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjIzIiByeD0iMyIgZmlsbD0iIzAwMzM2NiIvPjxwYXRoIGQ9Ik0zMSA5M2gxMm00MiAwaDEyIi8+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/product-editor/group-icons/robot-arm.svg":
/*!*****************************************************************!*\
  !*** ./src/components/product-editor/group-icons/robot-arm.svg ***!
  \*****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAzMzY2IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE0IiB5PSIxMDYiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAiIHJ4PSI1IiBmaWxsPSIjMDAzMzY2Ii8+PHBhdGggZD0iTTMwIDEwNlY5MmgyOHYxNCIgZmlsbD0iI0NDQ0M2NiIvPgo8cGF0aCBkPSJtNDggNzkgMTgtMjhtMTMtNiAxNiAxMSIgc3Ryb2tlLXdpZHRoPSIxNSIvPjxwYXRoIGQ9Im00OCA3OSAxOC0yOG0xMy02IDE2IDExIiBzdHJva2U9IiNDQ0NDNjYiIHN0cm9rZS13aWR0aD0iNyIvPgo8Y2lyY2xlIGN4PSI0NCIgY3k9Ijg2IiByPSIxMSIgZmlsbD0iI0NDQ0M2NiIvPjxjaXJjbGUgY3g9IjcxIiBjeT0iNDIiIHI9IjExIiBmaWxsPSIjQ0NDQzY2Ii8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iNjAiIHI9IjgiIGZpbGw9IiNDQ0NDNjYiLz4KPGNpcmNsZSBjeD0iNDQiIGN5PSI4NiIgcj0iMyIgZmlsbD0iIzAwMzM2NiIgc3Ryb2tlPSJub25lIi8+PGNpcmNsZSBjeD0iNzEiIGN5PSI0MiIgcj0iMyIgZmlsbD0iIzAwMzM2NiIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Im05OCA2OC03IDExIDcgN20xMC0yMCA5IDExLTcgOCIvPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/product-editor/group-icons/weather-station.svg":
/*!***********************************************************************!*\
  !*** ./src/components/product-editor/group-icons/weather-station.svg ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gLS0+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAzMzY2IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxjaXJjbGUgY3g9Ijg2IiBjeT0iMzUiIHI9IjE1IiBmaWxsPSIjQ0NDQzY2Ii8+PHBhdGggZD0iTTg2IDEwVjVtMCA2MHYtNW0yNS0yNWg2TTYxIDM1aC02bTQ5LTE4IDQtNE02OCA1M2wtNCA0bTQwLTQgNCA0TTY4IDE3bC00LTQiLz4KPHBhdGggZD0iTTMxIDc5aDU5YTE3IDE3IDAgMCAwIDAtMzRoLTNhMjUgMjUgMCAwIDAtNDctMiAxOCAxOCAwIDAgMC05IDM2WiIgZmlsbD0iI2YyZjVmOCIvPgo8cGF0aCBkPSJtNDMgOTEtNSAxMG0yNS0xMC01IDEwbTI1LTEwLTUgMTAiLz48cGF0aCBkPSJNNjQgMTA3djlNNDQgMTE2aDQwIi8+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/product-editor/robot-thumbnail.svg":
/*!***********************************************************!*\
  !*** ./src/components/product-editor/robot-thumbnail.svg ***!
  \***********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iNiIgZmlsbD0iIzAwMzM2NiIvPjxnIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNMjQgNXY2TTIwIDVoOCIvPjxyZWN0IHg9IjgiIHk9IjEyIiB3aWR0aD0iMzIiIGhlaWdodD0iMjciIHJ4PSI3IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTE3IDMyaDE0Ii8+PC9nPjxjaXJjbGUgY3g9IjE4IiBjeT0iMjQiIHI9IjMiIGZpbGw9IndoaXRlIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIyNCIgcj0iMyIgZmlsbD0id2hpdGUiLz48L3N2Zz4K";

/***/ })

}]);
//# sourceMappingURL=product-library.6be941351d66fc3f3148.js.map
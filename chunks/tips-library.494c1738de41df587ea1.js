(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["tips-library"],{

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

/***/ "./src/containers/tips-library.jsx":
/*!*****************************************!*\
  !*** ./src/containers/tips-library.jsx ***!
  \*****************************************/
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
/* harmony import */ var _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/libraries/decks/index.jsx */ "./src/lib/libraries/decks/index.jsx");
/* harmony import */ var _lib_libraries_tutorial_tags__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/libraries/tutorial-tags */ "./src/lib/libraries/tutorial-tags.js");
/* harmony import */ var _lib_analytics__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../lib/analytics */ "./src/lib/analytics.js");
/* harmony import */ var _lib_isScratchDesktop__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/isScratchDesktop */ "./src/lib/isScratchDesktop.js");
/* harmony import */ var _components_library_library_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/library/library.jsx */ "./src/components/library/library.jsx");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");
/* harmony import */ var _reducers_cards__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../reducers/cards */ "./src/reducers/cards.js");












const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  tipsLibraryTitle: {
    "id": "gui.tipsLibrary.tutorials",
    "defaultMessage": "Choose a Tutorial"
  }
});
class TipsLibrary extends react__WEBPACK_IMPORTED_MODULE_1__.PureComponent {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleItemSelect']);
  }
  handleItemSelect(item) {
    _lib_analytics__WEBPACK_IMPORTED_MODULE_5__["default"].event({
      category: 'library',
      action: 'Select How-to',
      label: item.id
    });

    /*
        Support tutorials that require specific starter projects.
        If a tutorial declares "requiredProjectId", check that the URL contains
        it. If it is not, open a new page with this tutorial and project id.
         TODO remove this at first opportunity. If this is still here after HOC2018,
             blame Eric R. Andrew is also on record saying "this is temporary".
        UPDATE well now Paul is wrapped into this as well. Sigh...
            eventually we will find a solution that doesn't involve loading a whole project
    */
    if (item.requiredProjectId && item.requiredProjectId !== this.props.projectId) {
      const urlParams = "/projects/".concat(item.requiredProjectId, "/editor?tutorial=").concat(item.urlId);
      return window.open(window.location.origin + urlParams, '_blank');
    }
    this.props.onActivateDeck(item.id);
  }
  render() {
    const decksLibraryThumbnailData = Object.keys(_lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"]).filter(id => {
      if ((0,_lib_isScratchDesktop__WEBPACK_IMPORTED_MODULE_6__.notScratchDesktop)()) return true; // Do not filter anything in online editor
      const deck = _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id];
      // Scratch Desktop doesn't want tutorials with `requiredProjectId`
      if (Object.prototype.hasOwnProperty.call(deck, 'requiredProjectId')) return false;
      // Scratch Desktop should not load tutorials that are _only_ videos
      if (deck.steps.filter(s => s.title).length === 0) return false;
      // Allow any other tutorials
      return true;
    }).map(id => ({
      rawURL: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].img,
      id: id,
      name: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].name,
      featured: true,
      tags: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].tags,
      category: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].category,
      urlId: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].urlId,
      requiredProjectId: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].requiredProjectId,
      hidden: _lib_libraries_decks_index_jsx__WEBPACK_IMPORTED_MODULE_3__["default"][id].hidden || false
    }));
    if (!this.props.visible) return null;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_library_library_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      filterable: true,
      data: decksLibraryThumbnailData,
      id: "tipsLibrary",
      tags: _lib_libraries_tutorial_tags__WEBPACK_IMPORTED_MODULE_4__["default"],
      title: this.props.intl.formatMessage(messages.tipsLibraryTitle),
      visible: this.props.visible,
      onItemSelected: this.handleItemSelect,
      onRequestClose: this.props.onRequestClose,
      withCategories: true
    });
  }
}
TipsLibrary.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  onActivateDeck: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().func).isRequired,
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().func),
  projectId: prop_types__WEBPACK_IMPORTED_MODULE_11___default().oneOfType([(prop_types__WEBPACK_IMPORTED_MODULE_11___default().string), (prop_types__WEBPACK_IMPORTED_MODULE_11___default().number)]),
  visible: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().bool)
};
const mapStateToProps = state => ({
  visible: state.scratchGui.modals.tipsLibrary,
  projectId: state.scratchGui.projectState.projectId
});
const mapDispatchToProps = dispatch => ({
  onActivateDeck: id => dispatch((0,_reducers_cards__WEBPACK_IMPORTED_MODULE_10__.activateDeck)(id)),
  onRequestClose: () => dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_9__.closeTipsLibrary)())
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_8__.connect)(mapStateToProps, mapDispatchToProps)(TipsLibrary)));

/***/ }),

/***/ "./src/lib/libraries/decks/index.jsx":
/*!*******************************************!*\
  !*** ./src/lib/libraries/decks/index.jsx ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CATEGORIES: () => (/* reexport safe */ _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _thumbnails_getting_started_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./thumbnails/getting-started.jpg */ "./src/lib/libraries/decks/thumbnails/getting-started.jpg");
/* harmony import */ var _thumbnails_getting_started_asl_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./thumbnails/getting-started-asl.png */ "./src/lib/libraries/decks/thumbnails/getting-started-asl.png");
/* harmony import */ var _thumbnails_text_to_speech_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./thumbnails/text-to-speech.jpg */ "./src/lib/libraries/decks/thumbnails/text-to-speech.jpg");
/* harmony import */ var _thumbnails_cartoon_network_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./thumbnails/cartoon-network.jpg */ "./src/lib/libraries/decks/thumbnails/cartoon-network.jpg");
/* harmony import */ var _thumbnails_add_sprite_jpg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./thumbnails/add-sprite.jpg */ "./src/lib/libraries/decks/thumbnails/add-sprite.jpg");
/* harmony import */ var _thumbnails_animate_a_name_jpg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./thumbnails/animate-a-name.jpg */ "./src/lib/libraries/decks/thumbnails/animate-a-name.jpg");
/* harmony import */ var _thumbnails_make_music_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./thumbnails/make-music.jpg */ "./src/lib/libraries/decks/thumbnails/make-music.jpg");
/* harmony import */ var _thumbnails_chase_game_jpg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./thumbnails/chase-game.jpg */ "./src/lib/libraries/decks/thumbnails/chase-game.jpg");
/* harmony import */ var _thumbnails_pop_game_jpg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./thumbnails/pop-game.jpg */ "./src/lib/libraries/decks/thumbnails/pop-game.jpg");
/* harmony import */ var _thumbnails_animate_a_character_jpg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./thumbnails/animate-a-character.jpg */ "./src/lib/libraries/decks/thumbnails/animate-a-character.jpg");
/* harmony import */ var _thumbnails_tell_a_story_jpg__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./thumbnails/tell-a-story.jpg */ "./src/lib/libraries/decks/thumbnails/tell-a-story.jpg");
/* harmony import */ var _thumbnails_video_sensing_jpg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./thumbnails/video-sensing.jpg */ "./src/lib/libraries/decks/thumbnails/video-sensing.jpg");
/* harmony import */ var _thumbnails_make_it_fly_jpg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./thumbnails/make-it-fly.jpg */ "./src/lib/libraries/decks/thumbnails/make-it-fly.jpg");
/* harmony import */ var _thumbnails_pong_jpg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./thumbnails/pong.jpg */ "./src/lib/libraries/decks/thumbnails/pong.jpg");
/* harmony import */ var _thumbnails_imagine_jpg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./thumbnails/imagine.jpg */ "./src/lib/libraries/decks/thumbnails/imagine.jpg");
/* harmony import */ var _thumbnails_code_a_cartoon_jpg__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./thumbnails/code-a-cartoon.jpg */ "./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg");
/* harmony import */ var _thumbnails_talking_png__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./thumbnails/talking.png */ "./src/lib/libraries/decks/thumbnails/talking.png");
/* harmony import */ var _thumbnails_record_a_sound_jpg__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./thumbnails/record-a-sound.jpg */ "./src/lib/libraries/decks/thumbnails/record-a-sound.jpg");
/* harmony import */ var _thumbnails_glide_around_jpg__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./thumbnails/glide-around.jpg */ "./src/lib/libraries/decks/thumbnails/glide-around.jpg");
/* harmony import */ var _thumbnails_change_size_jpg__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./thumbnails/change-size.jpg */ "./src/lib/libraries/decks/thumbnails/change-size.jpg");
/* harmony import */ var _thumbnails_animate_sprite_jpg__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./thumbnails/animate-sprite.jpg */ "./src/lib/libraries/decks/thumbnails/animate-sprite.jpg");
/* harmony import */ var _thumbnails_hide_and_show_jpg__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./thumbnails/hide-and-show.jpg */ "./src/lib/libraries/decks/thumbnails/hide-and-show.jpg");
/* harmony import */ var _thumbnails_add_backdrop_jpg__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./thumbnails/add-backdrop.jpg */ "./src/lib/libraries/decks/thumbnails/add-backdrop.jpg");
/* harmony import */ var _thumbnails_add_effects_jpg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./thumbnails/add-effects.jpg */ "./src/lib/libraries/decks/thumbnails/add-effects.jpg");
/* harmony import */ var _thumbnails_move_arrow_keys_jpg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./thumbnails/move-arrow-keys.jpg */ "./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg");
/* harmony import */ var _thumbnails_spin_jpg__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./thumbnails/spin.jpg */ "./src/lib/libraries/decks/thumbnails/spin.jpg");
/* harmony import */ var _metadata__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./metadata */ "./src/lib/libraries/decks/metadata.js");



// Tutorial thumbnails: Avoid using any text that would need to be
// translated in thumbnails.
// Intro


// Getting Started ASL


// Text to Speech


// Cartoon Network


// Add sprite


// Animate a name


// Make-Music


// Chase-Game


// Make-A-Game


// Animate A Character


// Tell A Story


// Video Sensing


// Make-it-Fly


// Pong


// Imagine a World


// Code a Cartoon


// Talking Tales


// Videos











/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  'intro-move-sayhello': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Getting Started",
      id: "gui.howtos.intro-move-sayhello-hat.name"
    }),
    tags: ['help', 'stuck', 'how', 'can', 'say'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    img: _thumbnails_getting_started_jpg__WEBPACK_IMPORTED_MODULE_2__,
    steps: [{
      video: 'intro-move-sayhello'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a move block",
        id: "gui.howtos.intro-move.step_stepMove"
      }),
      image: 'introMove'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a say block",
        id: "gui.howtos.add-a-move-block.step_stepSay"
      }),
      image: 'introSay'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click the green flag to start",
        id: "gui.howtos.add-a-move-block.step_stepGreenFlag"
      }),
      image: 'introGreenFlag'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['intro-move-sayhello']
  },
  'intro-getting-started-ASL': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Getting Started - ASL",
      id: "gui.howtos.intro-getting-started-ASL.name"
    }),
    tags: ['help', 'stuck', 'how', 'can', 'say', 'asl', 'deaf', 'accessibile', 'hear'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    img: _thumbnails_getting_started_asl_png__WEBPACK_IMPORTED_MODULE_3__,
    steps: [{
      video: 'intro-getting-started-ASL'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['intro-getting-started-ASL']
  },
  'animate-a-name': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate a Name",
      id: "gui.howtos.animate-a-name.name"
    }),
    img: _thumbnails_animate_a_name_jpg__WEBPACK_IMPORTED_MODULE_7__,
    tags: ['animation', 'art', 'spin', 'grow'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'animate-a-name'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick a Letter Sprite",
        id: "gui.howtos.animate-a-name.step_AnimatePickLetter"
      }),
      image: 'namePickLetter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play a Sound When Clicked",
        id: "gui.howtos.animate-a-name.step_AnimatePlaySound"
      }),
      image: 'namePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite",
        id: "gui.howtos.animate-a-name.step_AnimatePickLetter2"
      }),
      image: 'namePickLetter2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change color",
        id: "gui.howtos.animate-a-name.step_AnimateChangeColor"
      }),
      image: 'nameChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite & Make It Spin",
        id: "gui.howtos.animate-a-name.step_AnimateSpin"
      }),
      image: 'nameSpin'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick Another Letter Sprite & Make It Grow",
        id: "gui.howtos.animate-a-name.step_AnimateGrow"
      }),
      image: 'nameGrow'
    }, {
      deckIds: ['add-a-backdrop', 'glide-around']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['animate-a-name']
  },
  'Animate-A-Character': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate A Character",
      id: "gui.howtos.animate-char.name"
    }),
    img: _thumbnails_animate_a_character_jpg__WEBPACK_IMPORTED_MODULE_11__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 's228u3g5u9'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.animate-char.step_addbg"
      }),
      image: 'animateCharPickBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.animate-char.step_addsprite"
      }),
      image: 'animateCharPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.animate-char.step_saysomething"
      }),
      image: 'animateCharSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Sound",
        id: "gui.howtos.animate-char.step_addsound"
      }),
      image: 'animateCharAddSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate Talking",
        id: "gui.howtos.animate-char.step_animatetalking"
      }),
      image: 'animateCharTalk'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Using Arrow Keys",
        id: "gui.howtos.animate-char.step_arrowkeys"
      }),
      image: 'animateCharMove'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Jump",
        id: "gui.howtos.animate-char.step_jump"
      }),
      image: 'animateCharJump'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.animate-char.step_changecolor"
      }),
      image: 'animateCharChangeColor'
    }, {
      deckIds: ['code-cartoon', 'Tell-A-Story']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Animate-A-Character']
  },
  'Tell-A-Story': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Create A Story",
      id: "gui.howtos.story.name"
    }),
    img: _thumbnails_tell_a_story_jpg__WEBPACK_IMPORTED_MODULE_12__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'stah7jjorp'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.story.step_addbg"
      }),
      image: 'storyPickBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Character",
        id: "gui.howtos.story.step_addsprite"
      }),
      image: 'storyPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.story.step_saysomething"
      }),
      image: 'storySaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Character",
        id: "gui.howtos.story.step_addanothersprite"
      }),
      image: 'storyPickSprite2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Flip Direction",
        id: "gui.howtos.story.step_flip"
      }),
      image: 'storyFlip'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Have A Conversation",
        id: "gui.howtos.story.step_conversation"
      }),
      image: 'storyConversation'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Backdrop",
        id: "gui.howtos.story.addanotherbg"
      }),
      image: 'storyPickBackdrop2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Switch Backdrops",
        id: "gui.howtos.story.step_swithbg"
      }),
      image: 'storySwitchBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Hide a Character",
        id: "gui.howtos.story.step_hidewizard"
      }),
      image: 'storyHideCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Show a Character",
        id: "gui.howtos.story.step_showwizard"
      }),
      image: 'storyShowCharacter'
    }, {
      deckIds: ['say-it-out-loud', 'record-a-sound']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Tell-A-Story']
  },
  'say-it-out-loud': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Create Animations That Talk",
      id: "gui.howtos.say-it-out-loud"
    }),
    img: _thumbnails_text_to_speech_jpg__WEBPACK_IMPORTED_MODULE_4__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'k54n8uwcty',
      trackingPixel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
        src: "https://code.org/api/hour/begin_scratch_talk.png"
      })
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add the Text to Speech blocks",
        id: "gui.howtos.say-it-out-loud.step_AddTXTextension"
      }),
      image: 'speechAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.say-it-out-loud.step_TXTSpeech"
      }),
      image: 'speechSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Set a Voice",
        id: "gui.howtos.say-it-out-loud_TXTSetVoice"
      }),
      image: 'speechSetVoice'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Around",
        id: "gui.howtos.say-it-out-loud.step_TXTMove"
      }),
      image: 'speechMoveAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.say-it-out-loud.step_TXTBackdrop"
      }),
      image: 'speechAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Character",
        id: "gui.howtos.say-it-out-loud.step_TXTAddSprite"
      }),
      image: 'speechAddSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Perform a Song",
        id: "gui.howtos.say-it-out-loud.step_TXTSong"
      }),
      image: 'speechSong'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.say-it-out-loud.step_TXTColor"
      }),
      image: 'speechChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Spin Around",
        id: "gui.howtos.say-it-out-loud.step_TXTSpin"
      }),
      image: 'speechSpin'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Grow and Shrink",
        id: "gui.howtos.say-it-out-loud.step_TXTGrow"
      }),
      image: 'speechGrowShrink'
    }, {
      deckIds: ['animate-a-name', 'talking']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['say-it-out-loud']
  },
  'imagine': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Imagine a World",
      id: "gui.howtos.imagine"
    }),
    tags: ['imagine'],
    img: _thumbnails_imagine_jpg__WEBPACK_IMPORTED_MODULE_16__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'imagine'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Type What You Want to Say",
        id: "gui.howtos.imagine.step_imagineTypeWhatYouWant"
      }),
      image: 'imagineTypeWhatYouWant'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click the Green Flag to Start",
        id: "gui.howtos.imagine.step_imagineClickGreenFlag"
      }),
      image: 'imagineClickGreenFlag'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Any Backdrop",
        id: "gui.howtos.imagine.step_imagineChooseBackdrop"
      }),
      image: 'imagineChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Any Sprite",
        id: "gui.howtos.imagine.step_imagineChooseSprite"
      }),
      image: 'imagineChooseSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Press the Space Key to Glide",
        id: "gui.howtos.imagine.step_imagineFlyAround"
      }),
      image: 'imagineFlyAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Sprite",
        id: "gui.howtos.imagine.step_imagineChooseAnotherSprite"
      }),
      image: 'imagineChooseAnotherSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Left-Right",
        id: "gui.howtos.imagine.step_imagineLeftRight"
      }),
      image: 'imagineLeftRight'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up-Down",
        id: "gui.howtos.imagine.step_imagineUpDown"
      }),
      image: 'imagineUpDown'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Costumes",
        id: "gui.howtos.imagine.step_imagineChangeCostumes"
      }),
      image: 'imagineChangeCostumes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide to a Point",
        id: "gui.howtos.imagine.step_imagineGlideToPoint"
      }),
      image: 'imagineGlideToPoint'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Grow and Shrink",
        id: "gui.howtos.imagine.step_imagineGrowShrink"
      }),
      image: 'imagineGrowShrink'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.imagine.step_imagineChooseAnotherBackdrop"
      }),
      image: 'imagineChooseAnotherBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Switch Backdrops",
        id: "gui.howtos.imagine.step_imagineSwitchBackdrops"
      }),
      image: 'imagineSwitchBackdrops'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sound",
        id: "gui.howtos.imagine.step_imagineRecordASound"
      }),
      image: 'imagineRecordASound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Your Sound",
        id: "gui.howtos.imagine.step_imagineChooseSound"
      }),
      image: 'imagineChooseSound'
    }, {
      deckIds: ['hide-and-show', 'Chase-Game']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['imagine']
  },
  'add-effects': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add Effects",
      id: "gui.howtos.add-effects.name"
    }),
    tags: ['animation', 'art', 'games', 'stories', '8-bit', 'brightness', 'ghost', 'transparency', 'opacity', 'fx', 'color', 'fisheye', 'whirl', 'twist', 'pixelate', 'mosaic', '8bit'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_add_effects_jpg__WEBPACK_IMPORTED_MODULE_25__,
    steps: [{
      video: 'add-effects'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Effects",
        id: "gui.howtos.videosens.step_addEffects"
      }),
      image: 'addEffects'
    }, {
      deckIds: ['add-a-backdrop', 'code-cartoon']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-effects']
  },
  'make-it-fly': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make it Fly",
      id: "gui.howtos.make-it-fly.name"
    }),
    tags: ['game', 'fly', 'how', 'can', 'animation'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_make_it_fly_jpg__WEBPACK_IMPORTED_MODULE_14__,
    steps: [{
      video: 'zbtdx2dem9'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Sky Background",
        id: "gui.howtos.fly.step_stepflyChooseBackdrop"
      }),
      image: 'flyChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Character",
        id: "gui.howtos.add-a-move-block.step_stepflyChooseCharacter"
      }),
      image: 'flyChooseCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.fly.step_stepflySaySomething"
      }),
      image: 'flySaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move With Arrow Keys",
        id: "gui.howtos.add-a-move-block.step_stepflyMoveArrows"
      }),
      image: 'flyMoveArrows'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose an Object to Collect",
        id: "gui.howtos.fly.step_stepflyChooseObject"
      }),
      image: 'flyChooseObject'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make the Object Move",
        id: "gui.howtos.add-a-move-block.step_stepflyFlyingObject"
      }),
      image: 'flyFlyingObject'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select Your Character",
        id: "gui.howtos.add-a-move-block.step_stepflySelectFlyingSprite"
      }),
      image: 'flySelectFlyingSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Score",
        id: "gui.howtos.add-a-move-block.step_stepflyAddScore"
      }),
      image: 'flyAddScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Keep Score",
        id: "gui.howtos.add-a-move-block.step_stepflyKeepScore"
      }),
      image: 'flyKeepScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Scenery",
        id: "gui.howtos.add-a-move-block.step_stepflyAddScenery"
      }),
      image: 'flyAddScenery'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move the Scenery",
        id: "gui.howtos.add-a-move-block.step_stepflyMoveScenery"
      }),
      image: 'flyMoveScenery'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Next Costume",
        id: "gui.howtos.add-a-move-block.step_stepflySwitchLooks"
      }),
      image: 'flySwitchLooks'
    }, {
      deckIds: ['change-size', 'spin-video']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['make-it-fly']
  },
  'Make-Music': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make Music",
      id: "gui.howtos.make-music.name"
    }),
    img: _thumbnails_make_music_jpg__WEBPACK_IMPORTED_MODULE_8__,
    tags: ['music', 'sound', 'instrument', 'play', 'song', 'band'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    steps: [{
      video: 'Make-Music'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick an Instrument Sprite ",
        id: "gui.howtos.Make-Music.step_PickInstrument"
      }),
      image: 'musicPickInstrument'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Sound When Clicked",
        id: "gui.howtos.Make-Music.step_PlaySoundClick"
      }),
      image: 'musicPlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create a Song",
        id: "gui.howtos.Make-Music.step_MakeSong"
      }),
      image: 'musicMakeSong'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Drum & Make a Beat",
        id: "gui.howtos.make-music.step_MakeBeat"
      }),
      image: 'musicMakeBeat'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose the Microphone Sprite & Surprise Beatbox",
        id: "gui.howtos.make-music.step_MakeBeatBox"
      }),
      image: 'musicMakeBeatbox'
    }, {
      deckIds: ['add-a-backdrop', 'add-sprite']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Make-Music']
  },
  'pong': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Pong Game",
      id: "gui.howtos.pong"
    }),
    tags: ['pong', 'game'],
    img: _thumbnails_pong_jpg__WEBPACK_IMPORTED_MODULE_15__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'pong-game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.pong.step_pongAddBackdrop"
      }),
      image: 'pongAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Ball Sprite",
        id: "gui.howtos.pong.step_pongAddBallSprite"
      }),
      image: 'pongAddBallSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Bounce Around",
        id: "gui.howtos.pong.step_pongBounceAround"
      }),
      image: 'pongBounceAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Paddle",
        id: "gui.howtos.pong.step_pongAddPaddle"
      }),
      image: 'pongAddPaddle'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move the Paddle",
        id: "gui.howtos.pong.step_pongMoveThePaddle"
      }),
      image: 'pongMoveThePaddle'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select the Ball Sprite",
        id: "gui.howtos.pong.step_pongSelectBallSprite"
      }),
      image: 'pongSelectBallSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Code to Bounce the Ball Off the Paddle",
        id: "gui.howtos.pong.step_pongAddMoreCodeToBall"
      }),
      image: 'pongAddMoreCodeToBall'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Score",
        id: "gui.howtos.pong.step_pongAddAScore"
      }),
      image: 'pongAddAScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose 'Score' from the Menu",
        id: "gui.howtos.pong.step_pongChooseScoreFromMenu"
      }),
      image: 'pongChooseScoreFromMenu'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Insert the 'Change Score' Block",
        id: "gui.howtos.pong.step_pongInsertChangeScoreBlock"
      }),
      image: 'pongInsertChangeScoreBlock'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Reset Score",
        id: "gui.howtos.pong.step_pongResetScore"
      }),
      image: 'pongResetScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add the Line Sprite",
        id: "gui.howtos.pong.step_pongAddLineSprite"
      }),
      image: 'pongAddLineSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Game Over",
        id: "gui.howtos.pong.step_pongGameOver"
      }),
      image: 'pongGameOver'
    }, {
      deckIds: ['add-effects', 'Video-Sensing']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['pong']
  },
  'Make-A-Game': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make a Clicker Game",
      id: "gui.howtos.make-a-game.name"
    }),
    img: _thumbnails_pop_game_jpg__WEBPACK_IMPORTED_MODULE_10__,
    tags: ['games', 'click', 'clicked', 'score'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'Make-A-Game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pick A Sprite",
        id: "gui.howtos.Make-A-Game.step_GamePickSprite"
      }),
      image: 'popGamePickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Sound When Clicked",
        id: "gui.howtos.make-a-game.step_GamePlaySound"
      }),
      image: 'popGamePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create Score Variable",
        id: "gui.howtos.make-a-game.step_GameAddScore"
      }),
      image: 'popGameAddScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "When Clicked Increase Score",
        id: "gui.howtos.make-a-game.step_GameChangeScore"
      }),
      image: 'popGameChangeScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Go to a random position",
        id: "gui.howtos.make-a-game.step_Random"
      }),
      image: 'popGameRandomPosition'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Color",
        id: "gui.howtos.make-music.step_GameChangeColor"
      }),
      image: 'popGameChangeColor'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Reset Score",
        id: "gui.howtos.make-music.step_ResetScore"
      }),
      image: 'popGameResetScore'
    }, {
      deckIds: ['add-a-backdrop', 'move-around-with-arrow-keys']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Make-A-Game']
  },
  'Chase-Game': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make a Chase Game",
      id: "gui.howtos.make-a-chase-game.name"
    }),
    img: _thumbnails_chase_game_jpg__WEBPACK_IMPORTED_MODULE_9__,
    tags: ['games', 'arrow', 'keyboard', 'score'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'Chase-Game'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.Chase-Game.step_BG"
      }),
      image: 'chaseGameAddBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.chase-game.step_AddOcto"
      }),
      image: 'chaseGameAddSprite1'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Right & Left With Arrow Keys",
        id: "gui.howtos.make-music.step_LeftRight"
      }),
      image: 'chaseGameRightLeft'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up & Down With Arrow Keys",
        id: "gui.howtos.Chase-Game.step_UpDown"
      }),
      image: 'chaseGameUpDown'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Another Sprite",
        id: "gui.howtos.Chase-Game.step_AddStar"
      }),
      image: 'chaseGameAddSprite2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Randomly",
        id: "gui.howtos.Chase-Game.step_MoveRandom"
      }),
      image: 'chaseGameMoveRandomly'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "In Octopus Sprite, When Touching Play Sound",
        id: "gui.howtos.Chase-Game.step_WhenTouch"
      }),
      image: 'chaseGamePlaySound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Create Score Variable",
        id: "gui.howtos.Chase-Game.step_ScoreVariable"
      }),
      image: 'chaseGameAddVariable'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "In Octopus Sprite, When Touching Add Score",
        id: "gui.howtos.Chase-Game.ScoreWhenTouch"
      }),
      image: 'chaseGameChangeScore'
    }, {
      deckIds: ['add-effects', 'move-around-with-arrow-keys']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Chase-Game']
  },
  'code-cartoon': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Code a Cartoon",
      id: "gui.howtos.code-cartoon"
    }),
    tags: ['code-cartoon'],
    requiredProjectId: '331474033',
    img: _thumbnails_code_a_cartoon_jpg__WEBPACK_IMPORTED_MODULE_17__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'code-cartoon'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something When You Click the Green Flag",
        id: "gui.howtos.code-cartoon.step_codeCartoonSaySomething"
      }),
      image: 'codeCartoonSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate a Character When You Click It",
        id: "gui.howtos.code-cartoon.step_codeCartoonAnimate"
      }),
      image: 'codeCartoonAnimate'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select a Different Character",
        id: "gui.howtos.code-cartoon.step_codeCartoonSelectDifferentCharacter"
      }),
      image: 'codeCartoonSelectDifferentCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Use a Minus Sign to Get Smaller",
        id: "gui.howtos.code-cartoon.step_codeCartoonUseMinusSign"
      }),
      image: 'codeCartoonUseMinusSign'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Character Grow and Shrink",
        id: "gui.howtos.code-cartoon.step_codeCartoonGrowShrink"
      }),
      image: 'codeCartoonGrowShrink'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Select a Different Character",
        id: "gui.howtos.code-cartoon.step_codeCartoonSelectDifferentCharacter2"
      }),
      image: 'codeCartoonSelectDifferentCharacter2'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Jump Up and Down",
        id: "gui.howtos.code-cartoon.step_codeCartoonJump"
      }),
      image: 'codeCartoonJump'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click a Character to Change Scenes",
        id: "gui.howtos.code-cartoon.step_codeCartoonChangeScenes"
      }),
      image: 'codeCartoonChangeScenes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.code-cartoon.step_codeCartoonGlideAround"
      }),
      image: 'codeCartoonGlideAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Costumes",
        id: "gui.howtos.code-cartoon.step_codeCartoonChangeCostumes"
      }),
      image: 'codeCartoonChangeCostumes'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose More Characters to Add to Your Cartoon",
        id: "gui.howtos.code-cartoon.step_codeCartoonChooseMoreCharacters"
      }),
      image: 'codeCartoonChooseMoreCharacters'
    }, {
      deckIds: ['Chase-Game', 'Tell-A-Story']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['code-cartoon']
  },
  'cartoon-network': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate an Adventure Game",
      id: "gui.howtos.cartoon-network"
    }),
    requiredProjectId: '249143200',
    img: _thumbnails_cartoon_network_jpg__WEBPACK_IMPORTED_MODULE_5__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.prompts,
    steps: [{
      video: 'uz5oz5h9yg',
      trackingPixel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
        src: "https://code.org/api/hour/begin_scratch_adventure.png"
      })
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Character to Show",
        id: "gui.howtos.cartoon-network.step_CNcharacter"
      }),
      image: 'cnShowCharacter'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Say Something",
        id: "gui.howtos.cartoon-network.step_CNsay"
      }),
      image: 'cnSay'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.cartoon-network.step_CNglide"
      }),
      image: 'cnGlide'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: " Choose an Object to Chase ",
        id: "gui.howtos.cartoon-network.step_CNpicksprite"
      }),
      image: 'cnPickSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Collect Objects",
        id: "gui.howtos.cartoon-network.step_CNcollect"
      }),
      image: 'cnCollect'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Score Variable",
        id: "gui.howtos.cartoon-network.step_CNvariable"
      }),
      image: 'cnVariable'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Keep Score",
        id: "gui.howtos.cartoon-network.step_CNscore"
      }),
      image: 'cnScore'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Level Up: Change Backdrop",
        id: "gui.howtos.cartoon-network.step_CNbackdrop"
      }),
      image: 'cnBackdrop'
    }, {
      video: '6o76f5ivo1'
    }, {
      deckIds: ['switch-costume', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['cartoon-network']
  },
  'Video-Sensing': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Video Sensing",
      id: "gui.howtos.videosens.name"
    }),
    img: _thumbnails_video_sensing_jpg__WEBPACK_IMPORTED_MODULE_13__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    steps: [{
      video: '3pd1z110d6'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add Extension",
        id: "gui.howtos.videosens.step_addextension"
      }),
      image: 'videoAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pet the Cat",
        id: "gui.howtos.videosens.step_pet"
      }),
      image: 'videoPet'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate",
        id: "gui.howtos.videosens.step_animate"
      }),
      image: 'videoAnimate'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Pop a Balloon",
        id: "gui.howtos.videosens.step_pop"
      }),
      image: 'videoPop'
    }, {
      deckIds: ['Make-Music', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['Video-Sensing']
  },
  'talking': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Talking Tales",
      id: "gui.howtos.talking"
    }),
    tags: ['talking'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.intermediate,
    img: _thumbnails_talking_png__WEBPACK_IMPORTED_MODULE_18__,
    steps: [{
      video: 'talking'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click to Add the Text-to-Speech Blocks",
        id: "gui.howtos.talking.step_talesAddExtension"
      }),
      image: 'talesAddExtension'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Sprite",
        id: "gui.howtos.talking.step_talesChooseSprite"
      }),
      image: 'talesChooseSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Make a Character Speak",
        id: "gui.howtos.talking.step_talesSaySomething"
      }),
      image: 'talesSaySomething'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Backdrop",
        id: "gui.howtos.talking.step_talesChooseBackdrop"
      }),
      image: 'talesChooseBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click a Character to Go to the Next Backdrop",
        id: "gui.howtos.talking.step_talesSwitchBackdrop"
      }),
      image: 'talesSwitchBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Sprite",
        id: "gui.howtos.talking.step_talesChooseAnotherSprite"
      }),
      image: 'talesChooseAnotherSprite'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Around",
        id: "gui.howtos.talking.step_talesMoveAround"
      }),
      image: 'talesMoveAround'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.talking.step_talesChooseAnotherBackdrop"
      }),
      image: 'talesChooseAnotherBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate Talking",
        id: "gui.howtos.talking.step_talesAnimateTalking"
      }),
      image: 'talesAnimateTalking'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Another Backdrop",
        id: "gui.howtos.talking.step_talesChooseThirdBackdrop"
      }),
      image: 'talesChooseThirdBackdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose a Song to Dance To",
        id: "gui.howtos.talking.step_talesChooseSound"
      }),
      image: 'talesChooseSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Dance Moves",
        id: "gui.howtos.talking.step_talesDanceMoves"
      }),
      image: 'talesDanceMoves'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Get the Ask and Answer Blocks from the Sensing Category",
        id: "gui.howtos.talking.step_talesAskAnswer"
      }),
      image: 'talesAskAnswer'
    }, {
      deckIds: ['Tell-A-Story', 'Animate-A-Character']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['talking']
  },
  'add-sprite': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add a Sprite",
      id: "gui.howtos.add-sprite.name"
    }),
    img: _thumbnails_add_sprite_jpg__WEBPACK_IMPORTED_MODULE_6__,
    tags: ['art', 'games', 'stories', 'character'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Sprite",
        id: "gui.howtos.add-sprite.step_addSprite"
      }),
      image: 'addSprite'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-sprite']
  },
  'add-a-backdrop': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Add a Backdrop",
      id: "gui.howtos.add-a-backdrop.name"
    }),
    img: _thumbnails_add_backdrop_jpg__WEBPACK_IMPORTED_MODULE_24__,
    tags: ['art', 'games', 'stories', 'background'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      video: 'add-a-backdrop'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Add a Backdrop",
        id: "gui.howtos.add-a-backdrop.step_addBackdrop"
      }),
      image: 'addBackdrop'
    }, {
      deckIds: ['change-size', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['add-a-backdrop']
  },
  'move-around-with-arrow-keys': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Use Arrow Keys",
      id: "gui.howtos.move-around-with-arrow-keys.name"
    }),
    img: _thumbnails_move_arrow_keys_jpg__WEBPACK_IMPORTED_MODULE_26__,
    tags: ['games', 'keyboard'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'move-around-with-arrow-keys'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Left and Right",
        id: "gui.howtos.add-a-backdrop.step_moveArrowKeysLeftRight"
      }),
      image: 'moveArrowKeysLeftRight'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Move Up and Down",
        id: "gui.howtos.add-a-backdrop.step_moveArrowKeysUpDown"
      }),
      image: 'moveArrowKeysUpDown'
    }, {
      deckIds: ['make-it-fly', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['move-around-with-arrow-keys']
  },
  'change-size': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Change Size",
      id: "gui.howtos.change-size.name"
    }),
    img: _thumbnails_change_size_jpg__WEBPACK_IMPORTED_MODULE_21__,
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    scale: ['art', 'animation', 'scale'],
    steps: [{
      video: 'change-size'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Change Size",
        id: "gui.howtos.change-size.step_changeSize"
      }),
      image: 'changeSize'
    }, {
      deckIds: ['glide-around', 'spin-video']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['change-size']
  },
  'glide-around': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Glide Around",
      id: "gui.howtos.glide-around.name"
    }),
    img: _thumbnails_glide_around_jpg__WEBPACK_IMPORTED_MODULE_20__,
    tags: ['animation', 'stories', 'music', 'instrument', 'play', 'song', 'band'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'glide-around'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide Around",
        id: "gui.howtos.change-size.step_glideAroundBackAndForth"
      }),
      image: 'glideAroundBackAndForth'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Glide to a Point",
        id: "gui.howtos.change-size.step_glideAroundPoint"
      }),
      image: 'glideAroundPoint'
    }, {
      deckIds: ['Tell-A-Story', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['glide-around']
  },
  'spin-video': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Make It Spin",
      id: "gui.howtos.spin-video.name"
    }),
    img: _thumbnails_spin_jpg__WEBPACK_IMPORTED_MODULE_27__,
    tags: ['animation', 'rotate', 'rotation'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'spin-video'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Turn",
        id: "gui.howtos.change-size.step_spinTurn"
      }),
      image: 'spinTurn'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Set Direction",
        id: "gui.howtos.change-size.step_spinPointInDirection"
      }),
      image: 'spinPointInDirection'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['spin-video']
  },
  'record-a-sound': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Record a Sound",
      id: "gui.howtos.record-a-sound.name"
    }),
    tags: ['music', 'games', 'stories'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    img: _thumbnails_record_a_sound_jpg__WEBPACK_IMPORTED_MODULE_19__,
    steps: [{
      video: 'record-a-sound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click on the 'Sounds' Tab",
        id: "gui.howtos.change-size.step_recordASoundSoundsTab"
      }),
      image: 'recordASoundSoundsTab'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Click 'Record'",
        id: "gui.howtos.change-size.step_recordASoundClickRecord"
      }),
      image: 'recordASoundClickRecord'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Press the Record Button",
        id: "gui.howtos.change-size.step_recordASoundPressRecordButton"
      }),
      image: 'recordASoundPressRecordButton'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Choose Your Sound",
        id: "gui.howtos.change-size.step_recordASoundChooseSound"
      }),
      image: 'recordASoundChooseSound'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Play Your Sound",
        id: "gui.howtos.change-size.step_recordASoundPlayYourSound"
      }),
      image: 'recordASoundPlayYourSound'
    }, {
      deckIds: ['Make-Music', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['record-a-sound']
  },
  'hide-and-show': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Hide and Show",
      id: "gui.howtos.hide-and-show.name"
    }),
    img: _thumbnails_hide_and_show_jpg__WEBPACK_IMPORTED_MODULE_23__,
    tags: ['stories', 'appear', 'disappear'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.basics,
    steps: [{
      video: 'hide-and-show'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Hide and Show",
        id: "gui.howtos.change-size.step_hideAndShow"
      }),
      image: 'hideAndShow'
    }, {
      deckIds: ['add-a-backdrop', 'switch-costume']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['hide-and-show']
  },
  'switch-costume': {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Animate a Sprite",
      id: "gui.howtos.switch-costume.name"
    }),
    img: _thumbnails_animate_sprite_jpg__WEBPACK_IMPORTED_MODULE_22__,
    tags: ['animation', 'art', 'games', 'stories', 'paint', 'edit', 'change', 'character', 'sprite'],
    category: _metadata__WEBPACK_IMPORTED_MODULE_28__.CATEGORIES.gettingStarted,
    steps: [{
      video: 'switch-costume'
    }, {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Animate a Sprite",
        id: "gui.howtos.change-size.step_switchCostumes"
      }),
      image: 'switchCostumes'
    }, {
      deckIds: ['imagine', 'add-effects']
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['switch-costume']
  },
  'wedo2-getting-started': {
    steps: [{
      video: '4im7iizv47'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['wedo2-getting-started'],
    hidden: true
  },
  'ev3-getting-started': {
    steps: [{
      video: 'qgu78c5y7d'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['ev3-getting-started'],
    hidden: true
  },
  'whats-new': {
    steps: [{
      video: 'mtqymxg0qq'
    }],
    urlId: _metadata__WEBPACK_IMPORTED_MODULE_28__.TUTORIAL_URL_IDS['whats-new'],
    hidden: true
  }
});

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

/***/ "./src/lib/libraries/tutorial-tags.js":
/*!********************************************!*\
  !*** ./src/lib/libraries/tutorial-tags.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tag-messages.js */ "./src/lib/libraries/tag-messages.js");

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  tag: 'animation',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].animation
}, {
  tag: 'art',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].art
}, {
  tag: 'music',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].music
}, {
  tag: 'games',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].games
}, {
  tag: 'stories',
  intlLabel: _tag_messages_js__WEBPACK_IMPORTED_MODULE_0__["default"].stories
}]);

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

/***/ "./src/lib/libraries/decks/thumbnails/add-backdrop.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-backdrop.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/add-backdrop.3d71dd48613895c4ed9d.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/add-effects.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-effects.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/add-effects.316864c7b28097124b92.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/add-sprite.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/add-sprite.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/add-sprite.602d48da2d064c459699.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-a-character.jpg":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-a-character.jpg ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/animate-a-character.9d72f82fa6dbcfca230a.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-a-name.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-a-name.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/animate-a-name.d17af710c766436e3cce.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/animate-sprite.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/animate-sprite.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/animate-sprite.ae69452028161eddf7a6.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/cartoon-network.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/cartoon-network.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/cartoon-network.963ae0ec26486c12da2f.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/change-size.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/change-size.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/change-size.25db5e5bcc09e8b973e5.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/chase-game.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/chase-game.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/chase-game.968d91edff114957b894.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/code-a-cartoon.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/code-a-cartoon.a6592ba549a17e9afeaa.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/getting-started-asl.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/getting-started-asl.png ***!
  \********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/getting-started-asl.76911fb8f3dea25e9ed9.png";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/getting-started.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/getting-started.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/getting-started.2d87300fabb15fd7c2ef.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/glide-around.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/glide-around.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/glide-around.a3e2db68a0243f03e751.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/hide-and-show.jpg":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/hide-and-show.jpg ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/hide-and-show.ecd34a51965de9cc31cf.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/imagine.jpg":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/imagine.jpg ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/imagine.c50860fc8c66731a66ce.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/make-it-fly.jpg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/make-it-fly.jpg ***!
  \************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/make-it-fly.964ebf18d6afc9069f92.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/make-music.jpg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/make-music.jpg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/make-music.133c58ac17103d7221de.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/move-arrow-keys.jpg ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/move-arrow-keys.d2d2931bdedce06edff2.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/pong.jpg":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/pong.jpg ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/pong.48845e5afc905e2ebbd0.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/pop-game.jpg":
/*!*********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/pop-game.jpg ***!
  \*********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/pop-game.6a559591c59185e10a44.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/record-a-sound.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/record-a-sound.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/record-a-sound.723302d314c4ed6c4459.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/spin.jpg":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/spin.jpg ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/spin.b2e37e698b1672b97067.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/talking.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/talking.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/talking.93629e2fcf65ceb36972.png";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/tell-a-story.jpg":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/tell-a-story.jpg ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/tell-a-story.6d971205e4e09bbc704e.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/text-to-speech.jpg":
/*!***************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/text-to-speech.jpg ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/text-to-speech.6c1e56fd6b1c5ba7fb7d.jpg";

/***/ }),

/***/ "./src/lib/libraries/decks/thumbnails/video-sensing.jpg":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/decks/thumbnails/video-sensing.jpg ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/video-sensing.47a31ffe10589efbb521.jpg";

/***/ })

}]);
//# sourceMappingURL=tips-library.494c1738de41df587ea1.js.map
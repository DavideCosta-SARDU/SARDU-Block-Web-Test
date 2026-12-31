(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-information"],{

/***/ "./src/components/arduino-code-panel/hardware-information.jsx":
/*!********************************************************************!*\
  !*** ./src/components/arduino-code-panel/hardware-information.jsx ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HardwareInformation: () => (/* binding */ HardwareInformation),
/* harmony export */   OfflineHardwareInformation: () => (/* binding */ OfflineHardwareInformation),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   hardwareInformationTooltipPosition: () => (/* binding */ hardwareInformationTooltipPosition)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var _lib_sardu_block_coding_box_dashboard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-coding-box-dashboard */ "./src/lib/sardu-block-coding-box-dashboard.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _product_editor_product_hardware_summary_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../product-editor/product-hardware-summary.jsx */ "./src/components/product-editor/product-hardware-summary.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.es.js");
/* harmony import */ var _modal_modal_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../modal/modal.jsx */ "./src/components/modal/modal.jsx");
/* harmony import */ var _otto_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./otto-calibration-dialog.jsx */ "./src/components/arduino-code-panel/otto-calibration-dialog.jsx");
/* harmony import */ var _uhandbit_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./uhandbit-calibration-dialog.jsx */ "./src/components/arduino-code-panel/uhandbit-calibration-dialog.jsx");
/* harmony import */ var _uhandbit_color_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./uhandbit-color-calibration-dialog.jsx */ "./src/components/arduino-code-panel/uhandbit-color-calibration-dialog.jsx");
/* harmony import */ var _lib_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../lib/sardu-block-board-info */ "./src/lib/sardu-block-board-info.js");
/* harmony import */ var _lib_sardu_block_hardware_information_document__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-information-document */ "./src/lib/sardu-block-hardware-information-document.js");
/* harmony import */ var _bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./bluetooth-runtime-dialog.css */ "./src/components/arduino-code-panel/bluetooth-runtime-dialog.css");
/* harmony import */ var _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./hardware-information.css */ "./src/components/arduino-code-panel/hardware-information.css");
/* harmony import */ var _lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/sardu-block-flash-partitions */ "./src/lib/sardu-block-flash-partitions.js");
/* harmony import */ var _lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/sardu-block-firmata-contract */ "./src/lib/sardu-block-firmata-contract.js");
/* harmony import */ var _lib_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../lib/sardu-block-firmata-profile */ "./src/lib/sardu-block-firmata-profile.js");
/* harmony import */ var _lib_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../lib/sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
/* harmony import */ var _lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/sardu-block-component-labels */ "./src/lib/sardu-block-component-labels.js");
/* harmony import */ var _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-tooltips */ "./src/lib/sardu-block-hardware-tooltips.js");
/* harmony import */ var _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../lib/sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _lib_sardu_block_bluetooth_runtime__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../lib/sardu-block-bluetooth-runtime */ "./src/lib/sardu-block-bluetooth-runtime.js");
/* harmony import */ var _lib_sardu_block_firmata_module_memory__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../lib/sardu-block-firmata-module-memory */ "./src/lib/sardu-block-firmata-module-memory.js");
/* harmony import */ var _open_modules_firmware_firmata_module_releases_json__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../open-modules/firmware/firmata-module-releases.json */ "./open-modules/firmware/firmata-module-releases.json");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.


























const FlashPartitionEditor = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.lazy(() => __webpack_require__.e(/*! import() | flash-partition-editor */ "flash-partition-editor").then(__webpack_require__.bind(__webpack_require__, /*! ./flash-partition-editor.jsx */ "./src/components/arduino-code-panel/flash-partition-editor.jsx")));
const FirmataReleaseTable = _ref => {
  var _report$pc, _report$board, _report$pc2, _report$board2;
  let {
    boardId,
    transport,
    intl
  } = _ref;
  const [report, setReport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const text = key => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _window$sarduBlockDes;
    let active = true;
    const hardware = (_window$sarduBlockDes = window.sarduBlockDesktop) === null || _window$sarduBlockDes === void 0 ? void 0 : _window$sarduBlockDes.hardware;
    const resources = hardware !== null && hardware !== void 0 && hardware.getBoardResourceStatus ? hardware.getBoardResourceStatus() : Promise.resolve([]);
    const installed = transport !== null && transport !== void 0 && transport.connected && transport.readFirmwareReleases ? transport.readFirmwareReleases() : Promise.resolve(null);
    Promise.allSettled([resources, installed]).then(_ref2 => {
      let [pc, board] = _ref2;
      if (active) setReport({
        pc: pc.status === 'fulfilled' ? pc.value.find(item => item.boardId === boardId) : null,
        board: board.status === 'fulfilled' ? board.value : null
      });
    });
    return () => {
      active = false;
    };
  }, [boardId, transport]);
  const unknown = text('firmataReleaseUnknown');
  const corePc = report !== null && report !== void 0 && (_report$pc = report.pc) !== null && _report$pc !== void 0 && _report$pc.coreVersion ? "".concat(report.pc.coreId, " ").concat(report.pc.coreVersion) : unknown;
  const coreBoard = (report === null || report === void 0 || (_report$board = report.board) === null || _report$board === void 0 || (_report$board = _report$board.core) === null || _report$board === void 0 ? void 0 : _report$board.replace('@', ' ')) || unknown;
  const moduleName = name => {
    if (name === 'base') return intl.formatMessage({
      id: 'gui.sardu.firmata.baseModules'
    });
    if (name === 'internalRtc') return text('firmataModulesInternalRtc');
    if (name === 'internalMatrix') return text('firmataModulesInternalMatrix');
    if (name === 'nativeBleBatch') return text('firmataReleaseBleBatch');
    if (name === 'iort') return _lib_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_18__.IORT_DISPLAY_NAME;
    return (0,_lib_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_17__.formatFirmataModuleNames)([name], intl);
  };
  const rows = Object.entries(_open_modules_firmware_firmata_module_releases_json__WEBPACK_IMPORTED_MODULE_24__.releaseRecords);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].partitions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].releaseTable)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("table", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseModule')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleasePc')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseBoard')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tbody", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "row"
  }, text('firmataReleaseCore')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, corePc), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, coreBoard)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "row"
  }, "ConfigurableFirmata"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, (report === null || report === void 0 || (_report$pc2 = report.pc) === null || _report$pc2 === void 0 ? void 0 : _report$pc2.firmataLibraryVersion) || unknown), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, (report === null || report === void 0 || (_report$board2 = report.board) === null || _report$board2 === void 0 ? void 0 : _report$board2.configurableFirmata) || unknown))))), !report ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('firmataReleaseReading')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].partitions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].releaseTable)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("table", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col",
    rowSpan: 2
  }, text('firmataReleaseModule')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "colgroup",
    colSpan: 2
  }, text('firmataReleasePc')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "colgroup",
    colSpan: 2
  }, text('firmataReleaseBoard'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseVersion')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseDate')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseVersion')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    scope: "col"
  }, text('firmataReleaseDate')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tbody", null, rows.map(_ref3 => {
    var _report$board3;
    let [name, release] = _ref3;
    const installedRelease = report === null || report === void 0 || (_report$board3 = report.board) === null || _report$board3 === void 0 ? void 0 : _report$board3.modules[release.id];
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", {
      key: name
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
      scope: "row"
    }, moduleName(name)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, release.version), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, release.date), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, (installedRelease === null || installedRelease === void 0 ? void 0 : installedRelease.version) || (report !== null && report !== void 0 && report.board ? '—' : unknown)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", null, (installedRelease === null || installedRelease === void 0 ? void 0 : installedRelease.date) || '—'));
  })))));
};
FirmataReleaseTable.propTypes = {
  boardId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  transport: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired
};
const HardwareInformationDialog = _ref4 => {
  let {
    title,
    familyId,
    onClose,
    onContextMenu,
    children,
    modules
  } = _ref4;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_modal_modal_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: modules ? "".concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].modal, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].moduleModal) : _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].modal,
    headerClassName: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].header, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].header),
    contentLabel: title,
    onRequestClose: onClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("section", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].content, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].content),
    onContextMenu: onContextMenu,
    "data-sardu-block-hardware-information": familyId
  }, children));
};
HardwareInformationDialog.propTypes = {
  title: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired,
  onContextMenu: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func),
  children: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().node).isRequired,
  modules: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().bool)
};
const hasHardwareComponents = family => {
  var _family$components, _family$selection;
  return Boolean((family === null || family === void 0 || (_family$components = family.components) === null || _family$components === void 0 ? void 0 : _family$components.length) || (family === null || family === void 0 || (_family$selection = family.selection) === null || _family$selection === void 0 ? void 0 : _family$selection.robotId) === 'alvik');
};
const HardwareComponentsDialog = _ref5 => {
  var _vm$runtime, _vm$sarduBlockProduct;
  let {
    family,
    vm,
    intl,
    onClose,
    onOpenSensors
  } = _ref5;
  const [calibration, setCalibration] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const text = key => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  });
  const canCalibrate = vm && family.selection.robotId === 'otto-diy' && family.selection.mode === 'realtime';
  const canOpenSensors = onOpenSensors && (vm === null || vm === void 0 || (_vm$runtime = vm.runtime) === null || _vm$runtime === void 0 ? void 0 : _vm$runtime.sarduBlockCodingBoxDashboard) && (0,_lib_sardu_block_coding_box_dashboard__WEBPACK_IMPORTED_MODULE_2__.codingBoxDashboardAvailable)(family, (_vm$sarduBlockProduct = vm.sarduBlockProducts) === null || _vm$sarduBlockProduct === void 0 ? void 0 : _vm$sarduBlockProduct.entries());
  if (calibration && canCalibrate) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_otto_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
    vm: vm,
    familyId: family.id,
    dialog: HardwareInformationDialog,
    onClose: () => setCalibration(false)
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    title: "".concat(text('hardwareComponents'), " \xB7 ").concat(family.name),
    familyId: family.id,
    onClose: onClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('hardwareComponentsHelp')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_product_editor_product_hardware_summary_jsx__WEBPACK_IMPORTED_MODULE_3__.ProductHardwareSummary, {
    boardName: family.selection.boardName,
    robotId: family.selection.robotId,
    components: family.components || [],
    intl: intl,
    showPins: true
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions)
  }, canOpenSensors ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].sensorDataButton),
    title: text('sensorDataHelp'),
    onClick: onOpenSensors
  }, text('sensorData')) : null, canCalibrate ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    title: intl.formatMessage({
      id: 'sarduOtto.calibration.tooltip',
      defaultMessage: 'Align the legs and feet in the initial position - Home and save the servo adjustments on Otto.'
    }),
    onClick: () => setCalibration(true)
  }, intl.formatMessage({
    id: 'sarduOtto.calibration.open',
    defaultMessage: 'Servo calibration'
  })) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].closeButton),
    onClick: onClose
  }, text('close'))));
};
HardwareComponentsDialog.propTypes = {
  family: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired,
  onOpenSensors: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func)
};
const FirmataModuleMemory = _ref6 => {
  var _window$sarduBlockDes2;
  let {
    familyId,
    selection,
    layout,
    modules,
    excluded,
    transport,
    text,
    children
  } = _ref6;
  const hardware = (_window$sarduBlockDes2 = window.sarduBlockDesktop) === null || _window$sarduBlockDes2 === void 0 ? void 0 : _window$sarduBlockDes2.hardware;
  const draft = JSON.stringify([selection, layout, modules, excluded]);
  const [measurement, setMeasurement] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const active = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const measure = /*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator(function* (controller) {
      var _transport$readFirmwa;
      const [profile, flashLayout, ids, disabled] = JSON.parse(draft);
      const installed = (transport === null || transport === void 0 ? void 0 : transport.connected) && (yield (_transport$readFirmwa = transport.readFirmwareProduct) === null || _transport$readFirmwa === void 0 ? void 0 : _transport$readFirmwa.call(transport).catch(() => null));
      const measuredProfile = installed !== null && installed !== void 0 && installed.unitId && installed.boardId === profile.boardId ? _objectSpread(_objectSpread({}, profile), {}, {
        firmwareProduct: {
          kind: installed.kind,
          catalogId: installed.catalogId,
          name: installed.name,
          unitId: installed.unitId,
          generatedAt: installed.generatedAt
        }
      }) : null;
      const variants = new Map([['[]', []], ...ids.map(id => [JSON.stringify([id]), [id]]), [JSON.stringify(disabled), disabled]]);
      const results = {};
      const productResults = {};
      for (const [key, variant] of variants) {
        if (active.current !== controller) return;
        const read = candidate => (0,_lib_sardu_block_firmata_module_memory__WEBPACK_IMPORTED_MODULE_23__.readFirmataModuleMemory)(hardware, candidate, variant, {
          familyId,
          flashLayout: flashLayout !== null && flashLayout !== void 0 ? flashLayout : undefined
        }).catch(() => null);
        if (measuredProfile && transport.connected) productResults[key] = yield read(measuredProfile);
        if (active.current !== controller) return;
        results[key] = yield read(profile);
      }
      if (active.current === controller) setMeasurement({
        draft,
        results,
        productResults,
        transport
      });
    });
    return function measure(_x) {
      return _ref7.apply(this, arguments);
    };
  }();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const controller = {};
    active.current = controller;
    if (hardware !== null && hardware !== void 0 && hardware.readFirmwareCompilation && modules.length) measure(controller);
    return () => {
      active.current = null;
    };
  }, [draft, hardware, transport]);
  const result = (measurement === null || measurement === void 0 ? void 0 : measurement.draft) === draft && measurement.transport === transport ? measurement : null;
  const savings = variant => {
    const key = JSON.stringify(variant);
    const delta = (transport === null || transport === void 0 ? void 0 : transport.connected) && (0,_lib_sardu_block_firmata_module_memory__WEBPACK_IMPORTED_MODULE_23__.firmataMemorySavings)(result === null || result === void 0 ? void 0 : result.productResults['[]'], result === null || result === void 0 ? void 0 : result.productResults[key]) || (0,_lib_sardu_block_firmata_module_memory__WEBPACK_IMPORTED_MODULE_23__.firmataMemorySavings)(result === null || result === void 0 ? void 0 : result.results['[]'], result === null || result === void 0 ? void 0 : result.results[key]);
    return delta ? text('firmataModuleSavings', delta) : '';
  };
  const total = excluded.length ? savings(excluded) : '';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, children(savings), total ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('firmataModuleTotalSavings'), " \xB7 ", total) : null);
};
FirmataModuleMemory.propTypes = {
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  selection: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  layout: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  modules: prop_types__WEBPACK_IMPORTED_MODULE_25___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_25___default().string)).isRequired,
  excluded: prop_types__WEBPACK_IMPORTED_MODULE_25___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_25___default().string)).isRequired,
  transport: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  text: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired,
  children: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired
};
const hasRobotModuleLabel = id => id.startsWith('alvik-') || id.startsWith('car-');
const firmataModuleComponentIds = {
  tone: 'buzzer',
  ultrasonic: 'hc-sr04'
};
const firmataModuleDescription = (id, name, text, intl) => {
  const help = {
    internalRtc: 'firmataRtcHelp',
    internalMatrix: 'firmataMatrixHelp',
    liveRadio: 'firmataLiveRadioHelp',
    wifi: 'firmataWifiHelp',
    nativeBle: 'firmataBleHelp',
    camera: 'firmataCameraRadio',
    productIdentity: 'firmataProductIdentityHelp',
    bluetooth: 'firmataBluetoothUartHelp',
    otto: 'firmataOttoHelp',
    quadruped: 'firmataQuadrupedHelp',
    xrp: 'firmataXrpHelp',
    'mkr-iot-carrier-rev1': 'firmataCarrierHelp',
    'mkr-iot-carrier-rev2': 'firmataCarrierHelp'
  };
  if (help[id]) return text(help[id]);
  if (hasRobotModuleLabel(id)) return text("".concat(id, "-help"));
  const message = "gui.sardu.hardwareHelp.".concat(firmataModuleComponentIds[id] || id);
  return _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_20__.hardwareTooltipMessages.en[message] ? intl.formatMessage({
    id: message,
    defaultMessage: _lib_sardu_block_hardware_tooltips__WEBPACK_IMPORTED_MODULE_20__.hardwareTooltipMessages.en[message]
  }) : text('firmataModuleToggleHelp', {
    name
  });
};
const FirmataModuleDialog = _ref8 => {
  var _familyVM$runtime, _familyVM$runtime2;
  let {
    familyId,
    familyVM,
    selection,
    layout,
    nanoProcessor,
    transport,
    intl,
    onClose,
    onOpenPartitions
  } = _ref8;
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => selection.firmataExcludedComponents || []);
  const [showReleases, setShowReleases] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const liveSelection = (_familyVM$runtime = familyVM.runtime) !== null && _familyVM$runtime !== void 0 && _familyVM$runtime.targets ? (0,_lib_sardu_block_bluetooth_runtime__WEBPACK_IMPORTED_MODULE_22__.getSarduBlockLiveSelection)(familyVM) : selection;
  const baseProfile = (_familyVM$runtime2 = familyVM.runtime) !== null && _familyVM$runtime2 !== void 0 && _familyVM$runtime2.targets && (0,_lib_sardu_block_bluetooth_runtime__WEBPACK_IMPORTED_MODULE_22__.usesSarduBlockBluetooth)(familyVM, true) ? _objectSpread(_objectSpread({}, liveSelection), {}, {
    bluetoothFirmware: (0,_lib_sardu_block_bluetooth_runtime__WEBPACK_IMPORTED_MODULE_22__.getSarduBlockBluetoothProject)(familyVM).firmware
  }) : liveSelection;
  const c3 = selection.boardId === 'esp32-c3-dev-module';
  const profile = c3 && layout ? _objectSpread(_objectSpread({}, baseProfile), {}, {
    firmataAppPartitionBytes: (0,_lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_15__.firmwarePartitionCapacity)(layout)
  }) : baseProfile;
  const c3BleUnavailable = c3 && !(0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.c3BleFits)(profile);
  const components = (0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.configurableFirmataComponents)(profile);
  const excluded = (0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.excludedFirmataOptions)(profile, draft);
  const text = (key, values) => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  }, values);
  const tooltip = message => ({
    'data-tip': message,
    'data-for': 'sarduBlock-firmata-module-help',
    onFocus: event => react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].show(event.currentTarget),
    onBlur: () => react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].hide()
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].rebuild();
    return () => react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].hide();
  }, []);
  const save = () => {
    var _hardwareSelection$fi;
    const {
      hardwareSelection
    } = familyVM.getSarduBlockProjectData();
    const signature = ids => JSON.stringify([...ids].sort());
    const previous = signature(hardwareSelection.firmataExcludedComponents || []);
    const baseline = (_hardwareSelection$fi = hardwareSelection.firmataPendingModules) !== null && _hardwareSelection$fi !== void 0 ? _hardwareSelection$fi : previous;
    const next = [...draft].sort();
    const nextSignature = JSON.stringify(next);
    familyVM.setSarduBlockHardwareSelection(_objectSpread(_objectSpread({}, hardwareSelection), {}, {
      firmataExcludedComponents: next
    }, nextSignature !== previous || hardwareSelection.firmataPendingModules ? {
      firmataPendingModules: nextSignature === baseline ? null : baseline
    } : {}));
    onClose();
  };
  const toggle = (id, checked) => setDraft(current => (0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.changeFirmataOption)(profile, current, id, checked));
  const reset = () => {
    const compatible = new Set((0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.expandFirmataExclusions)(profile, components));
    setDraft(current => (0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.normalizeFirmataExclusions)(profile, current).filter(id => !compatible.has(id)));
  };
  if (showReleases) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    title: text('firmataReleases'),
    familyId: familyId,
    onClose: () => setShowReleases(false)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(FirmataReleaseTable, {
    boardId: selection.boardId,
    transport: transport,
    intl: intl
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    modules: true,
    title: text('firmataModules'),
    familyId: familyId,
    onClose: onClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('firmataModulesHelp')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    onClick: () => {
      react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].hide();
      setShowReleases(true);
    }
  }, text('firmataReleases'))), c3BleUnavailable ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text(profile.firmataAppPartitionBytes ? 'firmataC3BlePartitionTooSmall' : 'firmataC3BlePartitionUnknown')) : null, c3BleUnavailable && onOpenPartitions ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", _extends({
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton
  }, tooltip(text('partitionEditorHelp')), {
    onClick: onOpenPartitions
  }), text('partitionEditor')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(FirmataModuleMemory, {
    familyId: familyId,
    selection: _objectSpread(_objectSpread({}, profile), {}, {
      nanoProcessor
    }),
    layout: layout,
    transport: transport,
    modules: components,
    excluded: excluded,
    text: text
  }, savings => components.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].moduleList
  }, components.map(id => {
    var _ARDUINO_COMPONENTS$f;
    const memory = savings([id]);
    const componentId = firmataModuleComponentIds[id] || id;
    const missingDependency = id === 'camera' && excluded.includes('liveRadio') || id.startsWith('car-') && excluded.includes('esp32visioncar') || id === 'nativeBle' && c3BleUnavailable;
    const name = hasRobotModuleLabel(id) ? text(id) : id === 'internalRtc' ? text('firmataModulesInternalRtc') : id === 'internalMatrix' ? text('firmataModulesInternalMatrix') : (0,_lib_sardu_block_component_labels__WEBPACK_IMPORTED_MODULE_19__.getComponentName)(componentId, ((_ARDUINO_COMPONENTS$f = _lib_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_21__.ARDUINO_COMPONENTS.find(item => item.id === componentId)) === null || _ARDUINO_COMPONENTS$f === void 0 ? void 0 : _ARDUINO_COMPONENTS$f.name) || (0,_lib_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_17__.formatFirmataModuleNames)([id === 'liveRadio' && (0,_lib_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_16__.isFirmataWifiOnly)(selection.boardId) ? 'wifiLive' : id], intl), intl);
    const inputId = "sardu-firmata-module-".concat(familyId, "-").concat(id);
    const description = firmataModuleDescription(id, name, text, intl);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
      key: id
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", _extends({
      htmlFor: inputId
    }, tooltip(description)), name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("input", _extends({
      type: "checkbox",
      value: id,
      checked: !missingDependency && !excluded.includes(id),
      id: inputId,
      disabled: missingDependency
    }, tooltip(description), {
      onChange: event => toggle(id, event.target.checked)
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", null, memory));
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('firmataModulesEmpty'))), excluded.length ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('firmataModulesWarning')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].moduleActions)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", _extends({
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !excluded.length
  }, tooltip(text('firmataModulesDefaultHelp')), {
    onClick: reset
  }), text('firmataModulesDefault')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", _extends({
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton
  }, tooltip(text('firmataModulesCancelHelp')), {
    onClick: onClose
  }), text('firmataModulesCancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", _extends({
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].closeButton)
  }, tooltip(text('firmataModulesSaveHelp')), {
    onClick: save
  }), text('firmataModulesSave'))), /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"], {
    id: "sarduBlock-firmata-module-help",
    effect: "solid",
    place: "bottom",
    className: "".concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].tooltip, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].moduleTooltip),
    overridePosition: hardwareInformationTooltipPosition
  }), window.document.body));
};
FirmataModuleDialog.propTypes = {
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  familyVM: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  selection: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  layout: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  nanoProcessor: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  transport: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired,
  onOpenPartitions: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func)
};
const OfflineHardwareInformation = _ref9 => {
  let {
    familyId,
    family,
    name,
    model,
    port,
    connected,
    busy,
    error,
    canReadPartitions,
    onReadPartitions,
    firmataVM,
    nanoProcessor,
    intl,
    onClose
  } = _ref9;
  const [firmataModules, setFirmataModules] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [hardwareComponents, setHardwareComponents] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const text = (key, values) => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  }, values);
  if (hardwareComponents && family) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareComponentsDialog, {
    family: family,
    intl: intl,
    onClose: () => setHardwareComponents(false)
  });
  if (firmataModules && firmataVM) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(FirmataModuleDialog, {
    familyId: familyId,
    familyVM: firmataVM,
    selection: firmataVM.getSarduBlockProjectData().hardwareSelection,
    nanoProcessor: nanoProcessor,
    onOpenPartitions: canReadPartitions && !busy && onReadPartitions ? () => {
      setFirmataModules(false);
      onReadPartitions();
    } : undefined,
    intl: intl,
    onClose: () => setFirmataModules(false)
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    title: "".concat(text('title'), " \xB7 ").concat(name),
    familyId: familyId,
    onClose: onClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].columns
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, text('offlineProject')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dl", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].values
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dt", null, text('offlineModel'), ": "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dd", null, model)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, text('offlineDevice')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dl", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].values
  }, port ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dt", null, text('offlinePort'), ": "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dd", null, port)) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dd", null, text(connected ? 'offlineUsbConfirmed' : 'offlineUsbNotConfirmed')))))), busy ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('partitionChecking')) : null, error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert",
    title: error
  }, text('partitionFailed')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions)
  }, hasHardwareComponents(family) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: text('hardwareComponentsHelp'),
    onClick: () => setHardwareComponents(true)
  }, text('hardwareComponents')) : null, firmataVM ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: text('firmataModulesHelp'),
    onClick: () => setFirmataModules(true)
  }, text('firmataModules')) : null, onReadPartitions ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !canReadPartitions || busy,
    onClick: onReadPartitions,
    title: text(connected ? 'partitionEditorHelp' : 'partitionUsb')
  }, text('partitionEditor')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].closeButton),
    onClick: onClose
  }, text('close'))));
};
OfflineHardwareInformation.propTypes = {
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  family: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  model: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired,
  port: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  connected: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().bool).isRequired,
  busy: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().bool).isRequired,
  error: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  canReadPartitions: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().bool).isRequired,
  onReadPartitions: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func),
  firmataVM: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object),
  nanoProcessor: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string),
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().func).isRequired
};
const hardwareInformationTooltipPosition = (_ref10, event, target, node) => {
  let {
    left,
    top
  } = _ref10;
  const bounds = node.getBoundingClientRect(),
    style = getComputedStyle(node);
  const fit = (position, size, margin, available) => Math.max(0, Math.min(position + margin, Math.max(0, available - size))) - margin;
  return {
    left: fit(left, bounds.width, parseFloat(style.marginLeft) || 0, window.innerWidth),
    top: fit(top, bounds.height, parseFloat(style.marginTop) || 0, window.innerHeight)
  };
};
const HardwareInformation = _ref11 => {
  var _vm$getSarduBlockProj, _window$sarduBlockDes3, _window$sarduBlockDes4;
  let {
    vm,
    intl,
    request,
    reportService
  } = _ref11;
  const useLocalService = request === undefined;
  const [familyId, setFamilyId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),
    [, update] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [copyFailed, setCopyFailed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    activeFamily = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [clock, setClock] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(Date.now),
    [operation, setOperation] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [partitionInformation, setPartitionInformation] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [firmataModules, setFirmataModules] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [hardwareComponents, setHardwareComponents] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [handCalibration, setHandCalibration] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [colorCalibration, setColorCalibration] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [saveFormats, setSaveFormats] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const focusFrame = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const hideHelp = () => {
    if (focusFrame.current !== null) cancelAnimationFrame(focusFrame.current);
    focusFrame.current = null;
    react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].hide();
  };
  const handledRequest = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const openInformation = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(id => {
    var _vm$runtime$sarduBloc;
    if (!(0,_lib_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_10__.hardwareInformationAvailable)(vm, id)) return;
    activeFamily.current = id;
    setCopyFailed(false);
    setOperation(null);
    setBusy(false);
    setClock(Date.now());
    setFamilyId(id);
    (_vm$runtime$sarduBloc = vm.runtime.sarduBlockHardwareInformation) === null || _vm$runtime$sarduBloc === void 0 || _vm$runtime$sarduBloc.sync();
    setFirmataModules(false);
    setHardwareComponents(false);
    setHandCalibration(false);
    setSaveFormats(false);
  }, [vm]);
  const closePartitionEditor = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(completed => {
    setPartitionInformation(null);
    if (completed) {
      activeFamily.current = null;
      setFamilyId(null);
    }
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!useLocalService) return undefined;
    const unbind = (0,_lib_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_10__.bindHardwareInformationService)(vm, () => update(value => value + 1));
    return () => {
      activeFamily.current = null;
      unbind();
    };
  }, [vm, useLocalService]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (request === undefined) {
      const open = event => {
        var _event$detail;
        return openInformation((_event$detail = event.detail) === null || _event$detail === void 0 ? void 0 : _event$detail.familyId);
      };
      window.addEventListener(_lib_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_10__.HARDWARE_INFO_REQUESTED, open);
      return () => window.removeEventListener(_lib_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_10__.HARDWARE_INFO_REQUESTED, open);
    }
    if ((request === null || request === void 0 ? void 0 : request.vm) === vm && handledRequest.current !== request) {
      handledRequest.current = request;
      openInformation(request.familyId);
    }
    return undefined;
  }, [vm, request, openInformation]);
  const family = (_vm$getSarduBlockProj = vm.getSarduBlockProjectData()) === null || _vm$getSarduBlockProj === void 0 ? void 0 : _vm$getSarduBlockProj.families.find(item => item.id === familyId);
  const service = reportService || vm.runtime.sarduBlockHardwareInformation;
  const report = service === null || service === void 0 ? void 0 : service.get(familyId);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!familyId || (report === null || report === void 0 ? void 0 : report.state) !== 'ready' || report.values.uptimeMillis === undefined) return undefined;
    setClock(Date.now());
    const timer = setInterval(() => setClock(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [familyId, report, report === null || report === void 0 ? void 0 : report.state, report === null || report === void 0 ? void 0 : report.readAt]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].rebuild();
    return hideHelp;
  }, [familyId, report, report === null || report === void 0 ? void 0 : report.state]);
  if (!family) return null;
  const text = (key, data) => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  }, data);
  const ready = (report === null || report === void 0 ? void 0 : report.state) === 'ready';
  let canEditPartitions = false;
  if (ready) {
    try {
      (0,_lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_15__.flashLayoutFromReport)(report);
      canEditPartitions = true;
    } catch (_unused) {/* Unsupported or incomplete report. */}
  }
  const document = ready ? (0,_lib_sardu_block_hardware_information_document__WEBPACK_IMPORTED_MODULE_11__.hardwareInformationDocument)(family.name, report, intl, Math.max(0, clock - report.readAt)) : null;
  const native = (_window$sarduBlockDes3 = window.sarduBlockDesktop) === null || _window$sarduBlockDes3 === void 0 ? void 0 : _window$sarduBlockDes3.boardInformation;
  const help = message => message ? {
    'data-tip': message,
    'data-for': 'sarduBlock-board-info-help',
    tabIndex: 0,
    onFocus: event => {
      const element = event.currentTarget;
      hideHelp();
      // Focus can scroll the containing pane. Show help after that layout update.
      focusFrame.current = requestAnimationFrame(() => {
        focusFrame.current = null;
        if (window.document.activeElement === element) react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"].show(element);
      });
    },
    onBlur: hideHelp
  } : {};
  const perform = /*#__PURE__*/function () {
    var _ref12 = _asyncToGenerator(function* (format) {
      const id = familyId;
      setBusy(true);
      setCopyFailed(false);
      setOperation(null);
      try {
        if (format === 'copy') {
          const rendered = yield native.render(document, 'txt');
          yield native.copyText(new TextDecoder().decode(Uint8Array.from(atob(rendered.base64), char => char.charCodeAt(0))));
          if (activeFamily.current === id) setOperation({
            key: 'copied'
          });
        } else {
          const result = yield native.save(document, format, intl.locale);
          if (activeFamily.current === id && result.status === 'saved') setOperation({
            key: 'saved',
            data: {
              path: result.path
            }
          });
        }
      } catch (error) {
        if (activeFamily.current === id) setOperation({
          key: 'exportFailed',
          error: true
        });
      } finally {
        if (activeFamily.current === id) setBusy(false);
      }
    });
    return function perform(_x2) {
      return _ref12.apply(this, arguments);
    };
  }();
  const close = () => {
    hideHelp();
    activeFamily.current = null;
    setFamilyId(null);
  };
  const canManageFirmata = Boolean((_window$sarduBlockDes4 = window.sarduBlockDesktop) === null || _window$sarduBlockDes4 === void 0 || (_window$sarduBlockDes4 = _window$sarduBlockDes4.hardware) === null || _window$sarduBlockDes4 === void 0 ? void 0 : _window$sarduBlockDes4.generateFirmware) && family.selection.mode === 'realtime' && _lib_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_17__.SARDU_BLOCK_FIRMATA_BOARDS.includes(family.selection.boardId);
  const canCalibrateHand = family.selection.robotId === 'uhandbit' && family.selection.mode === 'realtime';
  if (handCalibration && canCalibrateHand) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_uhandbit_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
    vm: vm,
    familyId: family.id,
    dialog: HardwareInformationDialog,
    onClose: () => setHandCalibration(false)
  });
  if (colorCalibration && canCalibrateHand) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_uhandbit_color_calibration_dialog_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    vm: vm,
    familyId: family.id,
    dialog: HardwareInformationDialog,
    onClose: () => setColorCalibration(false)
  });
  if (hardwareComponents) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareComponentsDialog, {
    family: family,
    vm: vm,
    intl: intl,
    onClose: () => setHardwareComponents(false),
    onOpenSensors: () => {
      close();
      vm.runtime.sarduBlockCodingBoxDashboard.open(family.id);
    }
  });
  if (saveFormats) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    familyId: familyId,
    title: text('saveReportFormat'),
    onClose: () => setSaveFormats(false)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions)
  }, ['txt', 'pdf', 'html'].map(format => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    key: format,
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !ready || !native || busy,
    title: text('saveHelp', {
      format: format.toUpperCase()
    }),
    onClick: () => {
      setSaveFormats(false);
      return perform(format);
    }
  }, format.toUpperCase())), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].closeButton),
    title: text('closeHelp'),
    onClick: () => setSaveFormats(false)
  }, text('close'))));
  if (firmataModules) {
    var _familyVm$runtime, _vm$runtime$sarduBloc2;
    const familyVm = vm.getSarduBlockFamilyVM(familyId);
    const layout = canEditPartitions ? (0,_lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_15__.flashLayoutFromReport)(report) : undefined;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(FirmataModuleDialog, {
      familyId: familyId,
      familyVM: familyVm,
      selection: family.selection,
      layout: layout,
      nanoProcessor: (_familyVm$runtime = familyVm.runtime) === null || _familyVm$runtime === void 0 || (_familyVm$runtime = _familyVm$runtime.sarduBlockPartitionController) === null || _familyVm$runtime === void 0 ? void 0 : _familyVm$runtime.nanoProcessor,
      transport: (_vm$runtime$sarduBloc2 = vm.runtime.sarduBlockFamilies) === null || _vm$runtime$sarduBloc2 === void 0 ? void 0 : _vm$runtime$sarduBloc2.session(familyId).transport,
      onOpenPartitions: canEditPartitions ? () => {
        setFirmataModules(false);
        setPartitionInformation({
          name: family.name,
          values: report.values,
          readAt: report.readAt,
          restoreKind: 'firmata'
        });
      } : undefined,
      intl: intl,
      onClose: () => setFirmataModules(false)
    });
  }
  if (partitionInformation) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
    fallback: null
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(FlashPartitionEditor, {
    vm: vm,
    family: family,
    information: partitionInformation,
    intl: intl,
    onClose: closePartitionEditor
  }));
  const copySelection = event => {
    var _window$sarduBlockDes5;
    const native = (_window$sarduBlockDes5 = window.sarduBlockDesktop) === null || _window$sarduBlockDes5 === void 0 ? void 0 : _window$sarduBlockDes5.boardInformation,
      selection = window.getSelection();
    if (!(native !== null && native !== void 0 && native.copyMenu) || !(selection !== null && selection !== void 0 && selection.rangeCount) || !event.currentTarget.contains(selection.anchorNode) || !event.currentTarget.contains(selection.focusNode)) return;
    const selected = selection.toString();
    if (!selected) return;
    event.preventDefault();
    setCopyFailed(false);
    native.copyMenu(selected, intl.locale).catch(() => {
      if (activeFamily.current === familyId) setCopyFailed(true);
    });
  };
  const tableView = table => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].partitions,
    key: table.key
  }, table.key !== 'resetLegend' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", help(table.help), table.title) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("table", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", null, table.headings.map((heading, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("th", {
    key: index
  }, heading)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tbody", null, table.rows.map((row, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("tr", {
    key: index
  }, row.map((value, column) => {
    var _table$rowHelp;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("td", _extends({
      key: column
    }, column === 0 ? help((_table$rowHelp = table.rowHelp) === null || _table$rowHelp === void 0 ? void 0 : _table$rowHelp[index]) : {}), value);
  }))))));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(HardwareInformationDialog, {
    title: "".concat(text('title'), " \xB7 ").concat(family.name),
    familyId: family.id,
    onClose: close,
    onContextMenu: copySelection
  }, !report ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('offline')) : report.state === 'reading' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('reading')) : report.state === 'error' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert",
    title: report.error.message
  }, text('failed')) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, report.incomplete ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('incomplete')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].columns
  }, document.sections.map(group => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    key: group.title
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", null, group.title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dl", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].values
  }, group.rows.map(row => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    key: row.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dt", _extends({
    "data-field": row.key
  }, help(row.help)), row.label, ": "), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("dd", null, row.value))))))), document.notes.map(note => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    key: note
  }, note)), document.tables.filter(table => table.key !== 'resetLegend').map(tableView), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].columns
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, document.tables.filter(table => table.key === 'resetLegend').map(table => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("details", {
    key: table.key
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("summary", help(table.help), table.title), tableView(table)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, document.readAt)))), copyFailed ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert"
  }, text('copyFailed')) : null, operation ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: operation.error ? 'alert' : 'status'
  }, text(operation.key, operation.data)) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].actions)
  }, canCalibrateHand ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: intl.formatMessage({
      id: 'gui.sardu.handCalibration.tooltip',
      defaultMessage: 'Adjust and save the finger and wrist angles on uHandbit.'
    }),
    onClick: () => {
      hideHelp();
      setHandCalibration(true);
    }
  }, intl.formatMessage({
    id: 'sarduOtto.calibration.open',
    defaultMessage: 'Servo calibration'
  })) : null, canCalibrateHand ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: intl.formatMessage({
      id: 'gui.sardu.handCalibration.colorHelp',
      defaultMessage: 'Capture and save the color sensor references.'
    }),
    onClick: () => {
      hideHelp();
      setColorCalibration(true);
    }
  }, intl.formatMessage({
    id: 'gui.sardu.handCalibration.color',
    defaultMessage: 'Color calibration'
  })) : null, hasHardwareComponents(family) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: text('hardwareComponentsHelp'),
    onClick: () => {
      hideHelp();
      setHardwareComponents(true);
    }
  }, text('hardwareComponents')) : null, canManageFirmata ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: text('firmataModulesHelp'),
    onClick: () => {
      hideHelp();
      setFirmataModules(true);
    }
  }, text('firmataModules')) : null, canEditPartitions ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: busy,
    title: text('partitionEditorHelp'),
    onClick: () => {
      hideHelp();
      setPartitionInformation({
        name: family.name,
        values: report.values,
        readAt: report.readAt,
        restoreKind: 'firmata'
      });
    }
  }, text('partitionEditor')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !report || report.state === 'reading' || busy,
    title: text('refreshHelp'),
    onClick: () => service === null || service === void 0 ? void 0 : service.load(familyId)
  }, text('refresh')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !ready || !native || busy,
    title: text('copyHelp'),
    onClick: () => perform('copy')
  }, text('copy')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton,
    disabled: !ready || !native || busy,
    title: text('saveReportHelp'),
    onClick: () => {
      hideHelp();
      setSaveFormats(true);
    }
  }, text('saveReport')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: "".concat(_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].controlButton, " ").concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_12__["default"].closeButton),
    title: text('closeHelp'),
    onClick: close
  }, text('close'))), /*#__PURE__*/(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_tooltip__WEBPACK_IMPORTED_MODULE_5__["default"], {
    id: "sarduBlock-board-info-help",
    effect: "solid",
    place: "bottom",
    className: _hardware_information_css__WEBPACK_IMPORTED_MODULE_14__["default"].tooltip,
    overridePosition: hardwareInformationTooltipPosition
  }), window.document.body));
};
HardwareInformation.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
  request: prop_types__WEBPACK_IMPORTED_MODULE_25___default().shape({
    vm: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object).isRequired,
    familyId: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().string).isRequired
  }),
  reportService: (prop_types__WEBPACK_IMPORTED_MODULE_25___default().object)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)(HardwareInformation));

/***/ }),

/***/ "./src/components/arduino-code-panel/otto-calibration-dialog.jsx":
/*!***********************************************************************!*\
  !*** ./src/components/arduino-code-panel/otto-calibration-dialog.jsx ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _lib_sardu_block_radio_robot_messages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/sardu-block-radio-robot-messages */ "./src/lib/sardu-block-radio-robot-messages.js");
/* harmony import */ var _lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-robot-products */ "./src/lib/sardu-block-robot-products.js");
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hardware/artwork.cjs */ "./src/hardware/artwork.cjs");
/* harmony import */ var _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./bluetooth-runtime-dialog.css */ "./src/components/arduino-code-panel/bluetooth-runtime-dialog.css");
/* harmony import */ var _hardware_information_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./hardware-information.css */ "./src/components/arduino-code-panel/hardware-information.css");
/* harmony import */ var _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./otto-calibration-dialog.css */ "./src/components/arduino-code-panel/otto-calibration-dialog.css");
/* harmony import */ var _servo_calibration_row_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./servo-calibration-row.jsx */ "./src/components/arduino-code-panel/servo-calibration-row.jsx");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.










const parts = ['leftLeg', 'rightLeg', 'leftFoot', 'rightFoot'];
const OttoJoints = _ref => {
  let {
    activePart
  } = _ref;
  const {
    leg,
    foot
  } = _hardware_artwork_cjs__WEBPACK_IMPORTED_MODULE_3__.artworkVariants['otto-diy'];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].jointDiagram,
    viewBox: "0 0 440 299",
    "aria-hidden": "true"
  }, [1, 0].map(side => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("g", {
    key: side,
    transform: side === 0 ? 'translate(440 0) scale(-1 1)' : undefined
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("image", {
    xlinkHref: leg,
    x: "110.94",
    y: "0",
    width: "98.76",
    height: "182",
    opacity: activePart === side ? 1 : 0.45
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("image", {
    xlinkHref: foot,
    x: "0",
    y: "160",
    width: "220",
    height: "139",
    opacity: activePart === side + 2 ? 1 : 0.45
  }))));
};
OttoJoints.propTypes = {
  activePart: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().number).isRequired
};
const OttoCalibrationDialog = _ref2 => {
  let {
    vm,
    familyId,
    dialog: Dialog,
    onClose
  } = _ref2;
  const registry = vm.runtime.sarduBlockFamilies;
  const family = vm.getSarduBlockProjectData().families.find(item => item.id === familyId);
  const [transport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => registry.session(familyId).transport);
  const [trims, setTrims] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [activePart, setActivePart] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const saved = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const busyRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const mounted = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const intl = vm.sarduBlockProof.intl;
  const text = (key, values) => {
    const id = "sarduOtto.calibration.".concat(key);
    return intl.formatMessage({
      id,
      defaultMessage: _lib_sardu_block_radio_robot_messages__WEBPACK_IMPORTED_MODULE_1__.blockMessages.en[id]
    }, values);
  };
  const currentTransport = () => registry.session(familyId).transport === transport && (transport === null || transport === void 0 ? void 0 : transport.connected);
  const configured = () => {
    var _transport$ottoPins;
    return currentTransport() && ((_transport$ottoPins = transport.ottoPins) === null || _transport$ottoPins === void 0 ? void 0 : _transport$ottoPins.size) === 5;
  };
  const running = () => vm.runtime.threads.some(thread => !thread.isKilled && vm.runtime.isActiveThread(thread));
  const finish = () => {
    busyRef.current = false;
    if (mounted.current) setBusy(false);
  };
  const fail = failure => {
    if (mounted.current) setError((failure === null || failure === void 0 ? void 0 : failure.message) || String(failure));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    mounted.current = true;
    const disconnected = () => {
      if (!currentTransport()) setError(text('configure'));
    };
    vm.on('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    const initialize = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(function* () {
        try {
          if (!configured()) throw new Error(text('configure'));
          if (running()) throw new Error(text('stop'));
          const initial = yield transport.runOtto('C').catch(failure => {
            if (['invalidData', 'unsupported'].includes(failure.code)) throw new Error(text('updateFirmware'));
            throw failure;
          });
          if (!mounted.current || !currentTransport()) return;
          saved.current = initial;
          yield transport.runOtto('T', ...initial, true);
          if (mounted.current && currentTransport()) setTrims(initial);
        } catch (failure) {
          fail(failure);
        } finally {
          finish();
        }
      });
      return function initialize() {
        return _ref3.apply(this, arguments);
      };
    }();
    void initialize();
    return () => {
      mounted.current = false;
      vm.removeListener('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    };
  }, [transport, vm, familyId]);
  const operate = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(function* (operation) {
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      setError(null);
      try {
        yield operation();
      } catch (failure) {
        fail(failure);
      } finally {
        finish();
      }
    });
    return function operate(_x) {
      return _ref4.apply(this, arguments);
    };
  }();
  const adjust = (index, direction) => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    if (!configured()) throw new Error(text('configure'));
    if (running()) throw new Error(text('stop'));
    const next = trims.map((value, part) => part === index ? value + direction : value);
    setActivePart(index);
    yield transport.runOtto('T', ...next, true);
    if (mounted.current) setTrims(next);
  }));
  const home = () => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    if (!configured()) throw new Error(text('configure'));
    if (running()) throw new Error(text('stop'));
    yield transport.runOtto('T', ...trims, true);
  }));
  const close = () => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    if (saved.current && configured()) yield transport.runOtto('T', ...saved.current, false);
    onClose();
  }));
  const save = () => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    if (!configured()) throw new Error(text('configure'));
    if (running()) throw new Error(text('stop'));
    yield transport.runOtto('W', ...trims);
    onClose();
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Dialog, {
    title: text('title'),
    familyId: familyId,
    onClose: close
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('instructions')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
    title: text('homeTooltip'),
    disabled: busy || !trims || !configured(),
    onClick: home
  }, text('home')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].layout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("figure", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].robotFigure
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: (family === null || family === void 0 ? void 0 : family.image) || (0,_lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_2__.robotProductImage)('otto-diy'),
    alt: (family === null || family === void 0 ? void 0 : family.name) || 'Otto DIY'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(OttoJoints, {
    activePart: activePart
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("figcaption", null, text(parts[activePart]))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].joints
  }, parts.map((part, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_servo_calibration_row_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
    key: part,
    label: text(part),
    value: trims === null || trims === void 0 ? void 0 : trims[index],
    minimum: -90,
    maximum: 90,
    disabled: busy || !trims || !configured(),
    decreaseLabel: text('minus', {
      part: text(part)
    }),
    increaseLabel: text('plus', {
      part: text(part)
    }),
    onAdjust: direction => adjust(index, direction)
  })))), busy ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text(trims ? 'updating' : 'loading')) : null, error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].error
  }, error) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__["default"].actions)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
    disabled: busy,
    onClick: close
  }, text('cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
    disabled: busy || !trims || !configured(),
    onClick: save
  }, text('save'))));
};
OttoCalibrationDialog.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().object).isRequired,
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().string).isRequired,
  dialog: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().elementType).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_9___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OttoCalibrationDialog);

/***/ }),

/***/ "./src/components/arduino-code-panel/servo-calibration-row.jsx":
/*!*********************************************************************!*\
  !*** ./src/components/arduino-code-panel/servo-calibration-row.jsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./otto-calibration-dialog.css */ "./src/components/arduino-code-panel/otto-calibration-dialog.css");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




const ServoCalibrationRow = _ref => {
  let {
    label,
    value,
    minimum,
    maximum,
    disabled,
    decreaseLabel,
    increaseLabel,
    onAdjust
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_2__["default"].joint
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_2__["default"].jointLabel
  }, label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_1__["default"].controlButton,
    type: "button",
    disabled: disabled || value == null || value <= minimum,
    title: decreaseLabel,
    "aria-label": decreaseLabel,
    onClick: () => onAdjust(-1)
  }, '−'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("output", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_2__["default"].angle,
    "aria-live": "polite"
  }, value == null ? '—' : "".concat(value, "\xB0")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_1__["default"].controlButton,
    type: "button",
    disabled: disabled || value == null || value >= maximum,
    title: increaseLabel,
    "aria-label": increaseLabel,
    onClick: () => onAdjust(1)
  }, '+'));
};
ServoCalibrationRow.propTypes = {
  label: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string).isRequired,
  value: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number),
  minimum: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number).isRequired,
  maximum: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number).isRequired,
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool),
  decreaseLabel: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string).isRequired,
  increaseLabel: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string).isRequired,
  onAdjust: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ServoCalibrationRow);

/***/ }),

/***/ "./src/components/arduino-code-panel/uhandbit-calibration-dialog.jsx":
/*!***************************************************************************!*\
  !*** ./src/components/arduino-code-panel/uhandbit-calibration-dialog.jsx ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-uhandbit-motion */ "./src/lib/sardu-block-uhandbit-motion.js");
/* harmony import */ var _lib_media_pipe_catalog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/media-pipe-catalog */ "./src/lib/media-pipe-catalog.js");
/* harmony import */ var _lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/sardu-block-robot-products */ "./src/lib/sardu-block-robot-products.js");
/* harmony import */ var _servo_calibration_row_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./servo-calibration-row.jsx */ "./src/components/arduino-code-panel/servo-calibration-row.jsx");
/* harmony import */ var _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./bluetooth-runtime-dialog.css */ "./src/components/arduino-code-panel/bluetooth-runtime-dialog.css");
/* harmony import */ var _hardware_information_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./hardware-information.css */ "./src/components/arduino-code-panel/hardware-information.css");
/* harmony import */ var _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./otto-calibration-dialog.css */ "./src/components/arduino-code-panel/otto-calibration-dialog.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.











const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_1__.defineMessages)({
  title: {
    "id": "gui.sardu.handCalibration.title",
    "defaultMessage": "uHandbit servo calibration"
  },
  open: {
    "id": "gui.sardu.handCalibration.open",
    "defaultMessage": "Open"
  },
  closed: {
    "id": "gui.sardu.handCalibration.closed",
    "defaultMessage": "Closed"
  },
  left: {
    "id": "gui.sardu.handCalibration.left",
    "defaultMessage": "Wrist \u2014 left"
  },
  center: {
    "id": "gui.sardu.handCalibration.center",
    "defaultMessage": "Wrist \u2014 center"
  },
  right: {
    "id": "gui.sardu.handCalibration.right",
    "defaultMessage": "Wrist \u2014 right"
  },
  instructions: {
    "id": "gui.sardu.handCalibration.instructions",
    "defaultMessage": "Adjust each angle with the \u2212 and + buttons. The selected servo moves immediately. Save stores the calibration on the micro:bit."
  },
  connect: {
    "id": "gui.sardu.handCalibration.connect",
    "defaultMessage": "Connect uHandbit in Live mode."
  },
  stop: {
    "id": "gui.sardu.handCalibration.stop",
    "defaultMessage": "Stop the project and hand tracking before calibrating."
  },
  update: {
    "id": "gui.sardu.handCalibration.update",
    "defaultMessage": "Install the updated uHandbit Live firmware to calibrate the servos."
  },
  loading: {
    "id": "gui.sardu.handCalibration.loading",
    "defaultMessage": "Reading calibration\u2026"
  },
  updating: {
    "id": "gui.sardu.handCalibration.updating",
    "defaultMessage": "Adjusting calibration\u2026"
  },
  minus: {
    "id": "gui.sardu.handCalibration.minus",
    "defaultMessage": "Decrease {part} by 1 degree and move the servo."
  },
  plus: {
    "id": "gui.sardu.handCalibration.plus",
    "defaultMessage": "Increase {part} by 1 degree and move the servo."
  },
  cancel: {
    "id": "gui.sardu.handCalibration.cancel",
    "defaultMessage": "Cancel"
  },
  cancelHelp: {
    "id": "gui.sardu.handCalibration.cancelHelp",
    "defaultMessage": "Close without saving the changed angles."
  },
  save: {
    "id": "gui.sardu.handCalibration.save",
    "defaultMessage": "Save"
  },
  saveHelp: {
    "id": "gui.sardu.handCalibration.saveHelp",
    "defaultMessage": "Save the angles permanently on the micro:bit."
  }
});
const UHandbitCalibrationDialog = _ref => {
  let {
    vm,
    familyId,
    dialog: Dialog,
    onClose
  } = _ref;
  const registry = vm.runtime.sarduBlockFamilies;
  const family = vm.getSarduBlockProjectData().families.find(item => item.id === familyId);
  const [transport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => registry.session(familyId).transport);
  const [values, setValues] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const busyRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const mounted = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const intl = vm.sarduBlockProof.intl;
  const text = (key, args) => intl.formatMessage(messages[key], args);
  const parts = _lib_sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__.UHANDBIT_FINGERS.flatMap(finger => {
    const label = intl.formatMessage({
      id: "sarduBoard.microbit.menu.FINGER.".concat(finger.name),
      defaultMessage: finger.en
    });
    return ['open', 'closed'].map(position => ({
      label: "".concat(label, " \xB7 ").concat(text(position)),
      finger: finger.name
    }));
  }).concat(['left', 'center', 'right'].map(key => ({
    label: text(key)
  })));
  const currentTransport = () => registry.session(familyId).transport === transport && (transport === null || transport === void 0 ? void 0 : transport.connected);
  const ensureReady = () => {
    if (!currentTransport()) throw new Error(text('connect'));
    if (vm.runtime.threads.some(thread => !thread.isKilled && vm.runtime.isActiveThread(thread)) || vm.runtime.listenerCount(_lib_media_pipe_catalog__WEBPACK_IMPORTED_MODULE_3__.handPoseEvent)) throw new Error(text('stop'));
    if (!transport.readUHandbitCalibration || !transport.saveUHandbitCalibration) throw new Error(text('update'));
  };
  const finish = () => {
    busyRef.current = false;
    if (mounted.current) setBusy(false);
  };
  const fail = failure => {
    if (!mounted.current) return;
    setError(failure.message === 'SARDUBLOCK_MICROBIT_ADVANCED_FIRMWARE_REQUIRED' ? text('update') : failure.message);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    mounted.current = true;
    const disconnected = () => {
      if (!currentTransport()) setError(text('connect'));
    };
    vm.on('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    const initialize = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(function* () {
        try {
          ensureReady();
          const initial = yield transport.readUHandbitCalibration();
          if (mounted.current && currentTransport()) setValues(initial);
        } catch (failure) {
          fail(failure);
        } finally {
          finish();
        }
      });
      return function initialize() {
        return _ref2.apply(this, arguments);
      };
    }();
    void initialize();
    return () => {
      mounted.current = false;
      vm.removeListener('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    };
  }, [transport, vm, familyId]);
  const operate = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(function* (operation) {
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      setError(null);
      try {
        ensureReady();
        yield operation();
      } catch (failure) {
        fail(failure);
      } finally {
        finish();
      }
    });
    return function operate(_x) {
      return _ref3.apply(this, arguments);
    };
  }();
  const adjust = (index, direction) => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    const angle = values[index] + direction;
    const finger = parts[index].finger;
    yield transport.executeMicrobit(finger ? 'HandMoveFinger' : 'HandRotateWrist', {
      FINGER: finger,
      ANGLE: angle,
      DURATION: 700
    });
    if (mounted.current && currentTransport()) setValues(previous => previous.map((value, part) => part === index ? angle : value));
  }));
  const close = () => {
    if (!busyRef.current) onClose();
  };
  const save = () => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    yield transport.saveUHandbitCalibration(values);
    if (mounted.current && currentTransport()) onClose();
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Dialog, {
    title: text('title'),
    familyId: familyId,
    onClose: close
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('instructions')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_9__["default"].layout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("figure", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_9__["default"].robotFigure
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: (family === null || family === void 0 ? void 0 : family.image) || (0,_lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_4__.robotProductImage)('uhandbit'),
    alt: (family === null || family === void 0 ? void 0 : family.name) || 'uHandbit'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_9__["default"].joints
  }, parts.map((_ref6, index) => {
    let {
      label
    } = _ref6;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_servo_calibration_row_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      key: label,
      label: label,
      value: values === null || values === void 0 ? void 0 : values[index],
      minimum: 0,
      maximum: 180,
      disabled: busy || !values || !currentTransport(),
      decreaseLabel: text('minus', {
        part: label
      }),
      increaseLabel: text('plus', {
        part: label
      }),
      onAdjust: direction => adjust(index, direction)
    });
  }))), busy ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text(values ? 'updating' : 'loading')) : null, error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__["default"].error
  }, error) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_8__["default"].actions)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__["default"].controlButton,
    disabled: busy,
    title: text('cancelHelp'),
    onClick: close
  }, text('cancel')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__["default"].controlButton,
    disabled: busy || !values || !currentTransport(),
    title: text('saveHelp'),
    onClick: save
  }, text('save'))));
};
UHandbitCalibrationDialog.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().object).isRequired,
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().string).isRequired,
  dialog: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().elementType).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (UHandbitCalibrationDialog);

/***/ }),

/***/ "./src/components/arduino-code-panel/uhandbit-color-calibration-dialog.jsx":
/*!*********************************************************************************!*\
  !*** ./src/components/arduino-code-panel/uhandbit-color-calibration-dialog.jsx ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _lib_media_pipe_catalog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/media-pipe-catalog */ "./src/lib/media-pipe-catalog.js");
/* harmony import */ var _lib_sardu_block_apds9960__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-apds9960 */ "./src/lib/sardu-block-apds9960.js");
/* harmony import */ var _lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-robot-products */ "./src/lib/sardu-block-robot-products.js");
/* harmony import */ var _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./bluetooth-runtime-dialog.css */ "./src/components/arduino-code-panel/bluetooth-runtime-dialog.css");
/* harmony import */ var _hardware_information_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./hardware-information.css */ "./src/components/arduino-code-panel/hardware-information.css");
/* harmony import */ var _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./otto-calibration-dialog.css */ "./src/components/arduino-code-panel/otto-calibration-dialog.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.









const colors = [{
  en: 'Red',
  it: 'Rosso'
}, {
  en: 'Green',
  it: 'Verde'
}, {
  en: 'Blue',
  it: 'Blu'
}];
const rgb = value => '#' + value.map(channel => channel.toString(16).padStart(2, '0')).join('').toUpperCase();
const UHandbitColorCalibrationDialog = _ref => {
  let {
    vm,
    familyId,
    dialog: Dialog,
    onClose
  } = _ref;
  const italian = /^it(?:-|$)/i.test(vm.getLocale());
  const text = (en, it) => italian ? it : en;
  const session = () => vm.runtime.sarduBlockFamilies.session(familyId);
  const family = vm.getSarduBlockProjectData().families.find(item => item.id === familyId);
  const [transport] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => session().transport);
  const [samples, setSamples] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([null, null, null]);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [ready, setReady] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const locked = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const mounted = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const current = () => (transport === null || transport === void 0 ? void 0 : transport.connected) && session().transport === transport;
  const updateMessage = text('Install the updated uHandbit Live firmware.', 'Installa il firmware Live uHandbit aggiornato.');
  const check = () => {
    if (!current()) throw new Error(text('Connect uHandbit in Live mode.', 'Connetti uHandbit in modalità Live.'));
    if (vm.runtime.threads.some(thread => !thread.isKilled && vm.runtime.isActiveThread(thread)) || vm.runtime.listenerCount(_lib_media_pipe_catalog__WEBPACK_IMPORTED_MODULE_1__.handPoseEvent)) {
      throw new Error(text('Stop the project and hand tracking before calibrating.', 'Ferma il progetto e il tracciamento della mano prima di tarare.'));
    }
    if (!transport.readUHandbitColorCalibration || !transport.saveUHandbitColorCalibration) {
      throw new Error(updateMessage);
    }
  };
  const perform = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (operation) {
      try {
        check();
        yield operation();
      } catch (failure) {
        if (mounted.current) setError(failure.message === 'SARDUBLOCK_MICROBIT_ADVANCED_FIRMWARE_REQUIRED' ? updateMessage : failure.message);
      } finally {
        locked.current = false;
        if (mounted.current) setBusy(false);
      }
    });
    return function perform(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    mounted.current = true;
    const disconnected = () => {
      if (!current()) {
        setReady(false);
        setError(text('uHandbit disconnected.', 'uHandbit disconnesso.'));
      }
    };
    vm.on('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    void perform(/*#__PURE__*/_asyncToGenerator(function* () {
      const values = yield transport.readUHandbitColorCalibration();
      if (!mounted.current || !current()) return;
      if (values) setSamples([0, 3, 6].map(index => values.slice(index, index + 3)));
      setReady(true);
    }));
    return () => {
      mounted.current = false;
      vm.removeListener('SARDU_BLOCK_LIVE_CONNECTION_CHANGED', disconnected);
    };
  }, [transport, vm, familyId]);
  const operate = operation => {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError('');
    void perform(operation);
  };
  const capture = index => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    const sample = yield transport.executeMicrobit('HandColorRgb', {
      freshColorSample: true
    });
    if (!/^#[0-9A-F]{6}$/i.test(sample) || sample === '#000000') {
      throw new Error(text('No usable color. Move the sample closer to the sensor.', 'Nessun colore utile. Avvicina il campione al sensore.'));
    }
    const channels = [1, 3, 5].map(offset => parseInt(sample.slice(offset, offset + 2), 16));
    if (mounted.current && current()) setSamples(previous => previous.map((value, row) => row === index ? channels : value));
  }));
  const valid = (0,_lib_sardu_block_apds9960__WEBPACK_IMPORTED_MODULE_2__.colorCalibrationValid)(samples.flat());
  const close = () => {
    if (!locked.current) onClose();
  };
  const save = () => operate(/*#__PURE__*/_asyncToGenerator(function* () {
    yield transport.saveUHandbitColorCalibration(samples.flat());
    if (mounted.current && current()) onClose();
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Dialog, {
    title: text('Color calibration', 'Taratura colori'),
    familyId: familyId,
    onClose: close
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, text('Place each color in front of the sensor and capture it. Save stores the references on the micro:bit.', 'Mostra ogni colore al sensore e acquisiscilo. Salva registra i riferimenti sulla micro:bit.')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].layout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("figure", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].robotFigure
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    src: (family === null || family === void 0 ? void 0 : family.image) || (0,_lib_sardu_block_robot_products__WEBPACK_IMPORTED_MODULE_3__.robotProductImage)('uhandbit'),
    alt: (family === null || family === void 0 ? void 0 : family.name) || 'uHandbit'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].joints
  }, colors.map((_ref6, index) => {
    let {
      en,
      it
    } = _ref6;
    const label = text(en, it);
    const sample = samples[index];
    const value = sample ? rgb(sample) : null;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      key: en,
      className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].colorSampleRow
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].jointLabel
    }, label), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("output", {
      className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].colorSampleValue,
      "aria-live": "polite"
    }, value ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      className: _otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_7__["default"].colorSwatch,
      style: {
        backgroundColor: value
      },
      "aria-hidden": "true"
    }) : null, value || '—'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      type: "button",
      className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
      disabled: busy || !ready || !current(),
      title: text("Capture the reference for ".concat(label, "."), "Acquisisci il riferimento per ".concat(label, ".")),
      onClick: () => capture(index)
    }, text('Capture', 'Acquisisci')));
  }))), busy ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('Reading…', 'Lettura in corso…')) : null, error ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "alert",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].error
  }, error) : null, !error && samples.every(Boolean) && !valid ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
    role: "status"
  }, text('Capture three distinct colors.', 'Acquisisci tre colori distinti.')) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: "".concat(_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_5__["default"].actions, " ").concat(_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__["default"].actions)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
    disabled: busy,
    title: text('Close without saving.', 'Chiudi senza salvare.'),
    onClick: close
  }, text('Cancel', 'Annulla')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    type: "button",
    className: _arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__["default"].controlButton,
    disabled: busy || !ready || !valid || !current(),
    title: text('Save the three references on the micro:bit.', 'Salva i tre riferimenti sulla micro:bit.'),
    onClick: save
  }, text('Save', 'Salva'))));
};
UHandbitColorCalibrationDialog.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().object).isRequired,
  familyId: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().string).isRequired,
  dialog: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().elementType).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (UHandbitColorCalibrationDialog);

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

/***/ "./src/lib/sardu-block-firmata-module-memory.js":
/*!******************************************************!*\
  !*** ./src/lib/sardu-block-firmata-module-memory.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   firmataMemorySavings: () => (/* binding */ firmataMemorySavings),
/* harmony export */   readFirmataModuleMemory: () => (/* binding */ readFirmataModuleMemory)
/* harmony export */ });
/* harmony import */ var _sardu_block_firmware_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-firmware-request */ "./src/lib/sardu-block-firmware-request.js");
/* harmony import */ var _sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-firmata-contract */ "./src/lib/sardu-block-firmata-contract.js");
/* harmony import */ var _sardu_block_firmware_build__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-firmware-build */ "./src/lib/sardu-block-firmware-build.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




// Arduino CLI reference measurements on the default board configurations.
const referenceMemory = {
  'arduino-uno-r4-wifi': {
    toolchain: 'arduino:renesas_uno:unor4wifi · 1.6.0',
    flash: 262144,
    ram: 32768,
    builds: {
      '20261117-a6b719208ba7': [127228, 14460],
      '20261117-db7a6e72f5be': [126412, 14460],
      '20261117-f911d7f359af': [108992, 13048],
      '20261117-dae6b4ce4312': [97252, 12360]
    }
  },
  'esp32-cam-ai-thinker': {
    toolchain: 'esp32:esp32:esp32cam · 3.3.11',
    flash: 3145728,
    ram: 327680,
    builds: {
      '20261124-06ed20686467': [1913888, 83808],
      '20261124-557a233e3c7f': [1804114, 69444]
    }
  },
  'arduino-mkr-wifi-1010': {
    toolchain: 'arduino:samd:mkrwifi1010 · 1.8.14',
    flash: 262144,
    ram: 32768,
    builds: {
      '20261117-4423ef798714': [180272, 11384],
      '20261117-88293c79be6d': [100608, 8028],
      '20261117-ee5b1699989e': [173876, 11232],
      '20261117-c6fb7371e606': [169504, 10480],
      '20261117-737efe493c07': [179616, 11384],
      '20261117-37ef99b589d9': [149092, 9568]
    }
  }
};
function readFirmataModuleMemory(_x, _x2, _x3, _x4) {
  return _readFirmataModuleMemory.apply(this, arguments);
}
function _readFirmataModuleMemory() {
  _readFirmataModuleMemory = _asyncToGenerator(function (hardware, selection, excluded, _ref) {
    let {
      familyId,
      flashLayout
    } = _ref;
    return function* (_firmwareBuildFromSou) {
      const {
        boardId,
        nanoProcessor
      } = selection;
      const source = yield (0,_sardu_block_firmware_request__WEBPACK_IMPORTED_MODULE_0__.requestFirmwareSource)(hardware, boardId, _objectSpread(_objectSpread({}, selection), {}, {
        firmataExcludedComponents: (0,_sardu_block_firmata_contract__WEBPACK_IMPORTED_MODULE_1__.expandFirmataExclusions)(selection, excluded)
      }));
      const boardReference = referenceMemory[boardId];
      const reference = !flashLayout && (boardReference === null || boardReference === void 0 ? void 0 : boardReference.builds[(_firmwareBuildFromSou = (0,_sardu_block_firmware_build__WEBPACK_IMPORTED_MODULE_2__.firmwareBuildFromSource)(source)) === null || _firmwareBuildFromSou === void 0 ? void 0 : _firmwareBuildFromSou.id]);
      if (reference) return {
        flash: {
          used: reference[0],
          total: boardReference.flash
        },
        ram: {
          used: reference[1],
          total: boardReference.ram
        },
        measurementContext: boardReference.toolchain
      };
      const request = {
        boardId,
        nanoProcessor,
        source,
        headers: {},
        familyId,
        flashLayout
      };
      return hardware.readFirmwareCompilation(request);
    }();
  });
  return _readFirmataModuleMemory.apply(this, arguments);
}
function firmataMemorySavings(baseline, variant) {
  var _baseline$flash, _variant$flash, _baseline$ram, _variant$ram;
  const sizes = [baseline === null || baseline === void 0 || (_baseline$flash = baseline.flash) === null || _baseline$flash === void 0 ? void 0 : _baseline$flash.used, variant === null || variant === void 0 || (_variant$flash = variant.flash) === null || _variant$flash === void 0 ? void 0 : _variant$flash.used, baseline === null || baseline === void 0 || (_baseline$ram = baseline.ram) === null || _baseline$ram === void 0 ? void 0 : _baseline$ram.used, variant === null || variant === void 0 || (_variant$ram = variant.ram) === null || _variant$ram === void 0 ? void 0 : _variant$ram.used];
  if (!sizes.every(Number.isSafeInteger) || baseline.measurementContext !== variant.measurementContext || baseline.flash.total !== variant.flash.total || baseline.ram.total !== variant.ram.total) return null;
  return {
    flash: sizes[0] - sizes[1],
    ram: sizes[2] - sizes[3]
  };
}

/***/ }),

/***/ "./src/lib/sardu-block-firmware-build.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-firmware-build.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   firmwareBuildFromSource: () => (/* binding */ firmwareBuildFromSource),
/* harmony export */   parseFirmwareBuild: () => (/* binding */ parseFirmwareBuild)
/* harmony export */ });
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// The date labels a source revision; the digest distinguishes changes on the same day.
const parseFirmwareBuild = value => {
  const match = typeof value === 'string' && /^(\d{4})(\d{2})(\d{2})-([0-9a-f]{12})$/.exec(value);
  if (!match) return null;
  const date = "".concat(match[1], "-").concat(match[2], "-").concat(match[3]);
  const parsed = new Date("".concat(date, "T00:00:00Z"));
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return null;
  return {
    id: value,
    date,
    revision: match[4]
  };
};
const firmwareBuildFromSource = source => {
  const match = /const char sarduBlockFirmwareBuild\[\] = "([^"]+)";/.exec(source);
  return match ? parseFirmwareBuild(match[1]) : null;
};

/***/ }),

/***/ "./src/lib/sardu-block-firmware-request.js":
/*!*************************************************!*\
  !*** ./src/lib/sardu-block-firmware-request.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   prepareBoardIdentityExport: () => (/* binding */ prepareBoardIdentityExport),
/* harmony export */   prepareDistanceExport: () => (/* binding */ prepareDistanceExport),
/* harmony export */   prepareRtcExport: () => (/* binding */ prepareRtcExport),
/* harmony export */   prepareSketchExport: () => (/* binding */ prepareSketchExport),
/* harmony export */   requestFirmwareSource: () => (/* binding */ requestFirmwareSource),
/* harmony export */   usesSketchExportSupport: () => (/* binding */ usesSketchExportSupport)
/* harmony export */ });
/* harmony import */ var _sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-firmata-profile */ "./src/lib/sardu-block-firmata-profile.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const usesSketchExportSupport = source => /^[ \t]*#[ \t]*include[ \t]*<(?:SarduBlock(?:AlvikHardware|DcMotor|Distance|Environment|Esp32Servo|Identity|KitPeripherals|Lsm6dso|Rtc|Xrp)|AK8975|Arduino_Alvik|Quad)\.h>/m.test(source);
const prepareSketchExport = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(function* (hardware, boardId, source) {
    if (!usesSketchExportSupport(source)) return {
      sketch: source,
      files: {}
    };
    if (!(hardware !== null && hardware !== void 0 && hardware.generateFirmware)) throw new Error('SARDUBLOCK_FIRMWARE_GENERATOR_UNAVAILABLE');
    const result = yield hardware.generateFirmware({
      protocol: 1,
      operation: 'sketch-export',
      boardId,
      selection: {
        source
      }
    });
    if ((result === null || result === void 0 ? void 0 : result.product) !== 'SARDU-Block-Firmware' || result.protocol !== 1 || typeof result.source !== 'string') {
      throw new Error('SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    }
    const exported = JSON.parse(result.source);
    if (typeof (exported === null || exported === void 0 ? void 0 : exported.sketch) !== 'string' || !exported.files || typeof exported.files !== 'object' || Array.isArray(exported.files) || Object.entries(exported.files).some(_ref2 => {
      let [name, text] = _ref2;
      return !name.startsWith('src/') || name.split('/').some(part => !part || part === '.' || part === '..') || name.includes('\\') || typeof text !== 'string';
    })) {
      throw new Error('SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    }
    return exported;
  });
  return function prepareSketchExport(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();

/** Firmware templates are generated by the separate desktop module, outside the editor bundle. */
const requestFirmwareSource = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(function* (hardware, boardId, selection, program, operation) {
    if (operation !== 'nano-esp32-ble-endpoint' && !_sardu_block_firmata_profile__WEBPACK_IMPORTED_MODULE_0__.SARDU_BLOCK_FIRMATA_BOARDS.includes(boardId)) {
      throw new Error('SARDUBLOCK_RUNTIME_UNSUPPORTED_BOARD');
    }
    if (!hardware || typeof hardware.generateFirmware !== 'function') {
      throw new Error('SARDUBLOCK_FIRMWARE_GENERATOR_UNAVAILABLE');
    }
    const request = {
      protocol: 1,
      boardId,
      selection
    };
    if (operation) request.operation = operation;
    // Keep traditional Live requests unchanged; autonomous sections use the same generator process.
    if (typeof program !== 'undefined') request.program = program;
    const result = yield hardware.generateFirmware(request);
    if (!result || result.product !== 'SARDU-Block-Firmware' || result.protocol !== 1 || typeof result.source !== 'string' || !result.source.length || result.error) {
      throw new Error((result === null || result === void 0 ? void 0 : result.error) || 'SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    }
    return result.source;
  });
  return function requestFirmwareSource(_x4, _x5, _x6, _x7, _x8) {
    return _ref3.apply(this, arguments);
  };
}();

/** Export the original MIT helper inline so Arduino IDE needs no private library. */
const prepareBoardIdentityExport = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(function* (hardware, boardId, source) {
    if (!source.includes('#include <SarduBlockIdentity.h>')) return source;
    if (!(hardware !== null && hardware !== void 0 && hardware.generateFirmware)) throw new Error('SARDUBLOCK_FIRMWARE_GENERATOR_UNAVAILABLE');
    const result = yield hardware.generateFirmware({
      protocol: 1,
      operation: 'identity-header',
      boardId,
      selection: {}
    });
    if ((result === null || result === void 0 ? void 0 : result.product) !== 'SARDU-Block-Firmware' || result.protocol !== 1 || typeof result.source !== 'string' || !result.source.includes('#ifndef SARDUBLOCK_IDENTITY_H')) throw new Error('SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    return source.replace('#include <SarduBlockIdentity.h>', result.source);
  });
  return function prepareBoardIdentityExport(_x9, _x10, _x11) {
    return _ref4.apply(this, arguments);
  };
}();

/** Obtain the separately licensed driver at export time, outside the editor bundle. */
const prepareDistanceExport = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(function* (hardware, boardId, source) {
    if (!source.includes('#include <SarduBlockDistance.h>')) return source;
    if (!(hardware !== null && hardware !== void 0 && hardware.generateFirmware)) throw new Error('SARDUBLOCK_FIRMWARE_GENERATOR_UNAVAILABLE');
    const result = yield hardware.generateFirmware({
      protocol: 1,
      operation: 'distance-header',
      boardId,
      selection: {}
    });
    if ((result === null || result === void 0 ? void 0 : result.product) !== 'SARDU-Block-Firmware' || result.protocol !== 1 || typeof result.source !== 'string' || !result.source.includes('class SarduBlockLaserBus')) {
      throw new Error('SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    }
    return source.replace('#include <SarduBlockDistance.h>', result.source);
  });
  return function prepareDistanceExport(_x12, _x13, _x14) {
    return _ref5.apply(this, arguments);
  };
}();

/** Export RTC glue through the existing external module; keep the RTClib driver separate. */
const prepareRtcExport = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(function* (hardware, boardId, source) {
    if (!source.includes('#include <SarduBlockRtc.h>')) return source;
    if (!(hardware !== null && hardware !== void 0 && hardware.generateFirmware)) throw new Error('SARDUBLOCK_FIRMWARE_GENERATOR_UNAVAILABLE');
    const result = yield hardware.generateFirmware({
      protocol: 1,
      operation: 'rtc-header',
      boardId,
      selection: {}
    });
    if ((result === null || result === void 0 ? void 0 : result.product) !== 'SARDU-Block-Firmware' || result.protocol !== 1 || typeof result.source !== 'string' || !result.source.includes('RTC_DS3231 sarduBlockRtc;') || !result.source.includes('SPDX-License-Identifier: MIT')) throw new Error('SARDUBLOCK_FIRMWARE_INVALID_RESPONSE');
    return source.replace('#include <SarduBlockRtc.h>', result.source);
  });
  return function prepareRtcExport(_x15, _x16, _x17) {
    return _ref6.apply(this, arguments);
  };
}();

/***/ }),

/***/ "./src/lib/sardu-block-flash-partitions.js":
/*!*************************************************!*\
  !*** ./src/lib/sardu-block-flash-partitions.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   firmwareNeedsLargerPartition: () => (/* binding */ firmwareNeedsLargerPartition),
/* harmony export */   firmwarePartitionCapacity: () => (/* binding */ firmwarePartitionCapacity),
/* harmony export */   flashLayoutFromReport: () => (/* binding */ flashLayoutFromReport),
/* harmony export */   flashPartitionCsv: () => (/* binding */ flashPartitionCsv),
/* harmony export */   flashPartitionFileName: () => (/* binding */ flashPartitionFileName),
/* harmony export */   flashPartitionGrowth: () => (/* binding */ flashPartitionGrowth),
/* harmony export */   proposeFlashPartitions: () => (/* binding */ proposeFlashPartitions),
/* harmony export */   validateFlashPartitions: () => (/* binding */ validateFlashPartitions)
/* harmony export */ });
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// ESP32 layout rules follow the Espressif partition-table and Arduino upload contracts.
const SECTOR = 4096;
const APP_ALIGNMENT = 65536;
const integer = value => Number.isSafeInteger(value) && value >= 0;
const validateFlashPartitions = layout => {
  if ((layout === null || layout === void 0 ? void 0 : layout.target) !== 'esp32' || !integer(layout.flashBytes) || !layout.flashBytes || !Array.isArray(layout.partitions) || !layout.partitions.length || layout.partitions.length > 95) {
    throw new Error('SARDUBLOCK_PARTITIONS_INVALID');
  }
  const labels = new Set(),
    slots = new Set();
  const partitions = layout.partitions.map(part => {
    if (!part || typeof part.label !== 'string' || !/^[A-Za-z0-9_-]{1,15}$/.test(part.label) || labels.has(part.label) || !integer(part.type) || part.type > 254 || part.flags !== undefined && (!integer(part.flags) || part.flags > 3) || !integer(part.subtype) || part.subtype > 254 || !integer(part.address) || part.address < 0x9000 || !integer(part.bytes) || !part.bytes || part.address % SECTOR || part.bytes % SECTOR || part.address + part.bytes > layout.flashBytes || !integer(part.address + part.bytes) || part.type === 0 && part.address % APP_ALIGNMENT || part.type === 1 && part.subtype === 0 && part.bytes !== 2 * SECTOR) {
      throw new Error('SARDUBLOCK_PARTITIONS_INVALID');
    }
    labels.add(part.label);
    if (part.type === 0 && part.subtype >= 16 && part.subtype <= 31) {
      if (slots.has(part.subtype)) throw new Error('SARDUBLOCK_PARTITIONS_DUPLICATE_SLOT');
      slots.add(part.subtype);
    }
    return _objectSpread(_objectSpread({
      label: part.label,
      type: part.type,
      subtype: part.subtype,
      address: part.address,
      bytes: part.bytes
    }, part.flags === undefined ? {} : {
      flags: part.flags
    }), part.active === true ? {
      active: true
    } : {});
  }).sort((a, b) => a.address - b.address);
  if (!partitions.some(part => part.type === 0) || partitions.some((part, index) => index && partitions[index - 1].address + partitions[index - 1].bytes > part.address)) {
    throw new Error('SARDUBLOCK_PARTITIONS_OVERLAP');
  }
  if (slots.size && !Array.from({
    length: slots.size
  }, (_, index) => index + 16).every(slot => slots.has(slot))) {
    throw new Error('SARDUBLOCK_PARTITIONS_SLOT_SEQUENCE');
  }
  if (slots.size >= 2 && !partitions.some(part => part.type === 1 && part.subtype === 0)) {
    throw new Error('SARDUBLOCK_PARTITIONS_OTA_DATA_REQUIRED');
  }
  return {
    target: 'esp32',
    flashBytes: layout.flashBytes,
    partitions
  };
};
const flashLayoutFromReport = report => {
  var _report$values;
  if ((report === null || report === void 0 ? void 0 : report.incomplete) !== false || !/^ESP32/.test((_report$values = report.values) === null || _report$values === void 0 ? void 0 : _report$values.chipModel)) {
    throw new Error('SARDUBLOCK_PARTITIONS_REPORT_REQUIRED');
  }
  return validateFlashPartitions({
    target: 'esp32',
    flashBytes: report.values.flashBytes,
    partitions: report.values.partitions
  });
};
const firmwarePartitionCapacity = layout => {
  const {
    partitions
  } = validateFlashPartitions(layout);
  const applications = partitions.filter(part => part.type === 0);
  const slots = applications.filter(part => part.subtype >= 16 && part.subtype <= 31);
  // Two or more OTA slots alternate; a separate factory image is retained.
  const first = applications[0];
  return slots.length >= 2 ? Math.min(...slots.map(part => part.bytes)) : first.bytes;
};
const firmwareNeedsLargerPartition = (layout, compiledBytes) => {
  if (!integer(compiledBytes)) return null;
  return compiledBytes > firmwarePartitionCapacity(layout);
};

// This is an invitation to inspect the editor, never a repartitioning plan.
// Filesystem space is resizable storage, not a claim that its contents are free.
const flashPartitionGrowth = (layout, requiredBytes) => {
  const current = validateFlashPartitions(layout);
  if (!integer(requiredBytes) || !requiredBytes) return null;
  const capacity = firmwarePartitionCapacity(current),
    missingBytes = requiredBytes - capacity;
  if (missingBytes <= 0) return null;
  let cursor = APP_ALIGNMENT,
    unallocatedBytes = 0;
  for (const part of current.partitions) {
    if (part.address > cursor) unallocatedBytes += part.address - cursor;
    cursor = Math.max(cursor, part.address + part.bytes);
  }
  unallocatedBytes += current.flashBytes - cursor;
  const resizableBytes = current.partitions.filter(part => part.type === 1 && [129, 130, 131].includes(part.subtype) && !(part.flags & 3)).reduce((total, part) => total + Math.max(0, part.bytes - SECTOR), 0);
  const slots = current.partitions.filter(part => part.type === 0 && part.subtype >= 16 && part.subtype <= 31);
  if (missingBytes * Math.max(1, slots.length) > unallocatedBytes + resizableBytes) return null;
  return {
    requiredBytes,
    capacity,
    missingBytes,
    unallocatedBytes,
    resizableBytes
  };
};
const flashPartitionCsv = layout => {
  const {
    partitions
  } = validateFlashPartitions(layout);
  const hex = value => '0x' + value.toString(16);
  return '# Name, Type, SubType, Offset, Size, Flags\n' + partitions.map(part => [part.label, part.type === 0 ? 'app' : part.type === 1 ? 'data' : hex(part.type), hex(part.subtype), hex(part.address), hex(part.bytes), [part.flags & 1 ? 'encrypted' : '', part.flags & 2 ? 'readonly' : ''].filter(Boolean).join(':')].join(',')).join('\n') + '\n';
};
const flashPartitionFileName = deviceName => {
  const name = String(deviceName || '').trim().normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-').replace(/[. ]+$/g, '').slice(0, 100);
  if (!name) throw new Error('SARDUBLOCK_PARTITIONS_DEVICE_NAME_REQUIRED');
  return 'SARDU-Block-partizioni-' + name + '.csv';
};
const proposeFlashPartitions = function proposeFlashPartitions(installed) {
  let {
    ota = true,
    firmwareBytes
  } = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const current = validateFlashPartitions(installed);
  if (!integer(firmwareBytes) || !firmwareBytes) throw new Error('SARDUBLOCK_PARTITIONS_FIRMWARE_SIZE_REQUIRED');
  // Keep settings and unknown regions in place. Repacking these needs a separate data migration.
  const retained = current.partitions.filter(part => part.type !== 0 && !(part.type === 1 && [129, 130, 131].includes(part.subtype)));
  if (ota && !retained.some(part => part.type === 1 && part.subtype === 0)) {
    throw new Error('SARDUBLOCK_PARTITIONS_OTA_DATA_REQUIRED');
  }
  const start = Math.ceil(Math.max(APP_ALIGNMENT, ...retained.map(part => part.address + part.bytes)) / APP_ALIGNMENT) * APP_ALIGNMENT;
  const slots = ota ? 2 : 1;
  const size = Math.max(Math.floor((current.flashBytes - start) / (slots + 1) / APP_ALIGNMENT), Math.ceil(firmwareBytes / APP_ALIGNMENT)) * APP_ALIGNMENT;
  const address = start + slots * size,
    dataBytes = current.flashBytes - address;
  if (dataBytes < SECTOR) throw new Error('SARDUBLOCK_PARTITIONS_FIRMWARE_TOO_LARGE');
  const data = current.partitions.find(part => part.type === 1 && [129, 130, 131].includes(part.subtype));
  // Do not invent filesystem support that was not present in the measured layout.
  if (!data) throw new Error('SARDUBLOCK_PARTITIONS_FILESYSTEM_REQUIRED');
  return validateFlashPartitions({
    target: current.target,
    flashBytes: current.flashBytes,
    partitions: [...retained, ...Array.from({
      length: slots
    }, (_, index) => ({
      label: 'app' + index,
      type: 0,
      subtype: 16 + index,
      address: start + index * size,
      bytes: size
    })), {
      label: data.label,
      type: data.type,
      subtype: data.subtype,
      address,
      bytes: dataBytes
    }]
  });
};

/***/ }),

/***/ "./src/lib/sardu-block-hardware-information-document.js":
/*!**************************************************************!*\
  !*** ./src/lib/sardu-block-hardware-information-document.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   hardwareInformationDocument: () => (/* binding */ hardwareInformationDocument)
/* harmony export */ });
/* harmony import */ var _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-board-info */ "./src/lib/sardu-block-board-info.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const hardwareInformationDocument = function hardwareInformationDocument(familyName, report, intl) {
  var _values$filesystems, _values$partitions;
  let elapsed = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  const text = (key, data) => intl.formatMessage({
    id: 'gui.sardu.boardInfo.' + key
  }, data);
  const values = report.values,
    esp = /^ESP32/.test(values.chipModel),
    nordic = values.chipModel === 'nRF52833';
  const resetEntries = esp ? _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__.espResetNames.map((_, code) => [code, text('resetEsp' + code)]) : nordic ? _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__.nordicResetNames.map(_ref => {
    let [code] = _ref;
    return [code, text('resetNordic' + code)];
  }) : [];
  const describeReset = code => {
    var _resetEntries$code;
    if (esp) return ((_resetEntries$code = resetEntries[code]) === null || _resetEntries$code === void 0 ? void 0 : _resetEntries$code[1]) || text('resetUnknown');
    if (!nordic) return intl.formatNumber(code);
    if (!code) return resetEntries[0][1];
    const parts = resetEntries.filter(_ref2 => {
      let [bit] = _ref2;
      return bit && code & bit;
    }).map(_ref3 => {
      let [, label] = _ref3;
      return label;
    });
    const unknown = (code & ~resetEntries.reduce((bits, _ref4) => {
      let [bit] = _ref4;
      return bits | bit;
    }, 0)) >>> 0;
    if (unknown) parts.push(text('resetOther', {
      code: '0x' + unknown.toString(16)
    }));
    return parts.join(', ');
  };
  const operation = ['chipModel', 'chipSignature', 'chipId', 'chipRevision', 'cpuBits', 'chipCores', 'cpuMHz', 'temperatureMilliCelsius', 'uptimeMillis', 'resetReason', 'digitalPins', 'analogPins', 'pwmPins', 'sdkVersion', 'firmwareVersion', 'firmwareProtocol'];
  const memory = ['flashBytes', 'appPartitionBytes', 'sketchBytes', 'flashHz', 'sramBytes', 'internalHeapTotal', 'internalHeapFree', 'heapTotal', 'heapFree', 'heapMinimum', 'heapLargest', 'psramHardwareBytes', 'psramCapacitySource', 'psramProbeState', 'psramBytes', 'psramFree', 'eepromBytes'];
  const zeroPsram = values.psramBytes === 0 && values.psramHardwareBytes === undefined;
  const fields = _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__.HARDWARE_INFO_FIELDS.filter(field => ['text', 'number'].includes(field.type) && values[field.key] !== undefined && !(zeroPsram && field.key === 'psramProbeState') && !(field.key === 'pwmPins' && values.digitalPins !== undefined));
  const value = field => {
    if (field.key === 'psramProbeState') return text({
      initialized: 'psramInitialized',
      'not-detected': 'psramNotDetected',
      'not-checked': 'psramUnknown'
    }[values.psramProbeState] || 'psramUnknown');
    if (field.key === 'psramCapacitySource') return text(values.psramCapacitySource === 'efuse' ? 'psramEfuse' : 'psramDriver');
    if (field.key === 'digitalPins' && values.pwmPins !== undefined) return text('digitalWithPwm', {
      total: intl.formatNumber(values.digitalPins),
      pwm: intl.formatNumber(values.pwmPins)
    });
    if (field.key === 'analogPins' && values.analogDigitalPins !== undefined) return text('analogWithDigital', {
      total: intl.formatNumber(values.analogPins),
      digital: intl.formatNumber(values.analogDigitalPins)
    });
    if (field.key === 'resetReason' && resetEntries.length) return text('resetCode', {
      reason: describeReset(values.resetReason),
      code: values.resetReason
    });
    if (field.key === 'uptimeMillis') {
      const seconds = Math.floor((values.uptimeMillis + elapsed) / 1000);
      return text('uptime', {
        hours: Math.floor(seconds / 3600),
        minutes: Math.floor(seconds / 60) % 60,
        seconds: seconds % 60
      });
    }
    if (field.type === 'text') return values[field.key];
    if (field.key === 'flashHz') return intl.formatNumber(values.flashHz / 1000000, {
      maximumFractionDigits: 6
    }) + ' MHz';
    return intl.formatNumber(values[field.key] / (field.divisor || 1), field.maximumFractionDigits === undefined ? undefined : {
      maximumFractionDigits: field.maximumFractionDigits
    }) + (field.unit ? ' ' + (field.unit === 'bytes' ? text('bytes') : field.unit) : '');
  };
  const sections = [['operation', operation], ['memory', memory]].map(_ref5 => {
    let [group, order] = _ref5;
    return {
      title: text(group),
      rows: fields.filter(field => memory.includes(field.key) === (group === 'memory')).sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)).map(field => ({
        key: field.key,
        label: zeroPsram && field.key === 'psramBytes' ? text('psramDetected') : field.key === 'resetReason' && resetEntries.length ? text(nordic ? 'resetFlags' : 'lastReset') : text(field.key),
        value: value(field),
        help: _sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__.fieldHelp[field.key] ? text('help.' + field.key) : undefined
      }))
    };
  }).filter(group => group.rows.length);
  if (report.deviceMode === 'runtime') {
    let operationSection = sections.find(section => section.title === text('operation'));
    if (!operationSection) {
      operationSection = {
        title: text('operation'),
        rows: []
      };
      sections.unshift(operationSection);
    }
    const labels = {
      usb: 'deviceModeUsb',
      bluetooth: 'deviceModeBluetooth',
      wifi: 'deviceModeWifi'
    };
    operationSection.rows.unshift({
      key: 'deviceMode',
      label: text('deviceMode'),
      value: text(labels[report.connectionChannel] || 'deviceModeRuntime')
    });
  }
  if (report.usbProvenance) {
    const usb = report.usbProvenance;
    let operationSection = sections.find(section => section.title === text('operation'));
    if (!operationSection) {
      operationSection = {
        title: text('operation'),
        rows: []
      };
      sections.unshift(operationSection);
    }
    operationSection.rows.unshift({
      key: 'provenance',
      label: text('provenance'),
      value: text(usb.status === 'original' ? 'provenanceOriginal' : 'provenanceUnknown'),
      help: text('provenanceHelp')
    });
    if (usb.name) operationSection.rows.unshift({
      key: 'usbName',
      label: text('usbName'),
      value: usb.name
    });
    for (const [key, value] of [['usbIdentifiers', usb.vid && usb.pid ? usb.vid + '/' + usb.pid : ''], ['usbSerial', usb.serial]]) {
      if (value) operationSection.rows.push({
        key,
        label: text(key),
        value
      });
    }
  }
  if (report.bluetoothAdapter) {
    const adapter = report.bluetoothAdapter;
    let operationSection = sections.find(section => section.title === text('operation'));
    if (!operationSection) {
      operationSection = {
        title: text('operation'),
        rows: []
      };
      sections.unshift(operationSection);
    }
    const models = {
      HC05: 'HC-05',
      HC06: 'HC-06',
      BLE_UART: 'BLE UART'
    };
    const rows = [];
    if (models[adapter.profile]) rows.push({
      key: 'bluetoothExternalAdapter',
      label: text('bluetoothExternalAdapter'),
      value: models[adapter.profile]
    });
    if (adapter.name) rows.push({
      key: 'bluetoothName',
      label: text('bluetoothName'),
      value: adapter.name
    });
    rows.push({
      key: 'bluetoothAddress',
      label: text('bluetoothAddress'),
      value: adapter.address
    });
    const modeIndex = operationSection.rows.findIndex(row => row.key === 'deviceMode');
    operationSection.rows.splice(modeIndex + 1, 0, ...rows);
  }
  let memorySection = sections.find(section => section.title === text('memory'));
  if (esp && !memorySection) {
    memorySection = {
      title: text('memory'),
      rows: []
    };
    sections.push(memorySection);
  }
  if (memorySection) {
    if (esp) {
      if (values.psramHardwareBytes === undefined && !zeroPsram) memorySection.rows.push({
        key: 'psramHardwareBytes',
        label: text('psramHardwareBytes'),
        value: text('psramUnknown'),
        help: text('help.psramHardwareBytes')
      });
      if (values.psramProbeState === undefined && !zeroPsram) memorySection.rows.push({
        key: 'psramProbeState',
        label: text('psramProbeState'),
        value: text(values.psramBytes > 0 ? 'psramInitialized' : 'psramUnknown'),
        help: text('help.psramProbeState')
      });
      memorySection.rows.sort((a, b) => memory.indexOf(a.key) - memory.indexOf(b.key));
    }
    const flashRows = [],
      bytes = amount => intl.formatNumber(amount) + ' ' + text('bytes');
    if (Number.isSafeInteger(values.appPartitionBytes) && Number.isSafeInteger(values.sketchBytes) && values.sketchBytes >= 0 && values.appPartitionBytes >= values.sketchBytes) {
      flashRows.push({
        key: 'applicationRemaining',
        label: text('applicationRemaining'),
        value: bytes(values.appPartitionBytes - values.sketchBytes)
      });
    }
    const partitions = values.partitions || [];
    const validPartitions = partitions.filter(part => Number.isSafeInteger(part.address) && part.address >= 0 && Number.isSafeInteger(part.bytes) && part.bytes > 0 && Number.isSafeInteger(part.address + part.bytes));
    validPartitions.forEach((part, index) => {
      if (part.active && part.type === 0 && values.appPartitionBytes === part.bytes) return;
      const kind = part.type === 0 ? 'otherApplicationPartition' : part.type === 1 ? 'dataPartition' : 'otherPartition';
      flashRows.push({
        key: 'flashPartition' + index,
        label: text(kind, {
          name: part.label
        }),
        value: bytes(part.bytes)
      });
    });
    const ordered = [...validPartitions].sort((a, b) => a.address - b.address);
    if (report.incomplete === false && ordered.length && ordered.length === partitions.length && Number.isSafeInteger(values.flashBytes) && ordered.every((part, index) => part.address + part.bytes <= values.flashBytes && (!index || ordered[index - 1].address + ordered[index - 1].bytes <= part.address))) {
      flashRows.push({
        key: 'flashOutsidePartitions',
        label: text('flashOutsidePartitions'),
        value: bytes(values.flashBytes - ordered.reduce((sum, part) => sum + part.bytes, 0))
      });
    }
    const frequency = memorySection.rows.findIndex(row => row.key === 'flashHz');
    const ram = memorySection.rows.findIndex(row => !['flashBytes', 'appPartitionBytes', 'sketchBytes'].includes(row.key));
    memorySection.rows.splice(frequency >= 0 ? frequency : ram >= 0 ? ram : memorySection.rows.length, 0, ...flashRows);
  }
  const tables = [],
    notes = [];
  const withUsage = (_values$filesystems = values.filesystems) === null || _values$filesystems === void 0 ? void 0 : _values$filesystems.some(item => ['ready', 'blank'].includes(item.status));
  if ((_values$partitions = values.partitions) !== null && _values$partitions !== void 0 && _values$partitions.length) tables.push({
    key: 'partitions',
    title: text('partitions'),
    headings: ['label', 'type', 'address', 'size', ...(withUsage ? ['filesystemUsed', 'filesystemFree'] : [])].map(key => text(key)),
    rowHelp: values.partitions.map(part => text((0,_sardu_block_board_info__WEBPACK_IMPORTED_MODULE_0__.hardwarePartitionPurpose)(part))),
    rows: values.partitions.map(part => [part.label + (part.active ? ' · ' + text('active') : ''), (part.type === 0 ? 'APP' : part.type === 1 ? 'DATA' : part.type) + ' / ' + part.subtype, '0x' + part.address.toString(16), intl.formatNumber(part.bytes), ...(withUsage ? (() => {
      const usage = values.filesystems.find(item => item.address === part.address && item.bytes === part.bytes && item.label === part.label);
      return (usage === null || usage === void 0 ? void 0 : usage.status) === 'ready' ? [intl.formatNumber(usage.usedBytes), intl.formatNumber(usage.totalBytes - usage.usedBytes)] : (usage === null || usage === void 0 ? void 0 : usage.status) === 'blank' ? [intl.formatNumber(0), '—'] : ['—', '—'];
    })() : [])])
  });
  const log = values.resetErrors;
  if (log) {
    if (!log.valid) notes.push(text('resetInvalid'));else if (!log.records.length) notes.push(text('resetNone'));else tables.push({
      key: 'resetErrors',
      title: text('resetErrors'),
      help: text('resetLogHelp'),
      headings: ['resetEvent', 'resetDate', 'resetCause', 'resetNumber'].map(key => text(key)),
      rows: log.records.map(record => {
        var _values$resetDates;
        const date = (_values$resetDates = values.resetDates) === null || _values$resetDates === void 0 || (_values$resetDates = _values$resetDates.find(item => item.sequence === record.sequence)) === null || _values$resetDates === void 0 ? void 0 : _values$resetDates.timestamp;
        return [String(record.sequence), date ? new Date(date * 1000).toLocaleString(intl.locale) : text('resetDateUnknown'), describeReset(record.code), String(record.code)];
      })
    });
    if (!log.persistent) notes.push(text('resetVolatile'));
  }
  if (resetEntries.length && (values.resetReason !== undefined || log !== null && log !== void 0 && log.records.length)) tables.push({
    key: 'resetLegend',
    title: text('resetLegend'),
    help: text('resetLegendHelp'),
    headings: [text('resetNumber'), text('resetCause')],
    rows: resetEntries.map(_ref6 => {
      let [code, label] = _ref6;
      return [String(code), label];
    })
  });
  return {
    title: text('title') + ' · ' + familyName,
    deviceName: familyName,
    readAt: text('readAt', {
      time: new Date(report.readAt).toLocaleString(intl.locale)
    }),
    sections,
    tables,
    notes
  };
};

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \**********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./connection-prompt.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/connection-prompt.css");
var ___CSS_LOADER_ICSS_IMPORT_1___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./hardware-operation-progress.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-operation-progress.css");
var ___CSS_LOADER_ICSS_IMPORT_2___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../controls/output-details.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/controls/output-details.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_1___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_2___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ .arduino-code-panel_live-guide-help_0uJYp {\r\n    -webkit-margin-start: .5em;\r\n            margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-optimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-suboptimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-even-less-good-value { background: #003366; } .arduino-code-panel_firmware-memory_QQNMD meter::-moz-meter-bar { background: #003366; } .arduino-code-panel_memory-meter_s61ho {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter,\r\n.arduino-code-panel_memory-meter_s61ho > svg {\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter { display: block; opacity: 0; } .arduino-code-panel_memory-meter_s61ho > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n} .arduino-code-panel_connection-prompt-backdrop_7f6og { } .arduino-code-panel_connection-prompt_7ftS2 { } .arduino-code-panel_arduino-connection-prompt_Exion { } .arduino-code-panel_arduino-connection-prompt-close_1CRVM { } .arduino-code-panel_connection-prompt-image_LEY\\+Q { } .arduino-code-panel_connection-prompt-content_gKBM4 { } .arduino-code-panel_connection-prompt-port_LVEwT { } .arduino-code-panel_connection-prompt-port-select_AeDr- { } .arduino-code-panel_connection-prompt-detected-version_nv6G0 { } .arduino-code-panel_connection-prompt-revision-warning_XInLA { } .arduino-code-panel_connection-prompt-actions_TrpBp { } .arduino-code-panel_connection-prompt-cancel_MFduj { } .arduino-code-panel_connection-prompt-confirm_CqiDF { } .arduino-code-panel_serial-connection-prompt_cq58D { } .arduino-code-panel_serial-connection-with-devices_swTWu { } .arduino-code-panel_usb-search-dialog_mQ4m9 { } .arduino-code-panel_usb-dialog-product-name_i2S\\+5 { } .arduino-code-panel_detected-usb-devices_IKzog { } .arduino-code-panel_detected-usb-port-choice_MALKE { } .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 42;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    border-radius: 0.5rem;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_output-details_WSQ30 {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-memory_QQNMD,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_live-status_8tquk {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    padding-inline: 0.5rem;\r\n} .arduino-code-panel_code-only_ZBwlh {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n} .arduino-code-panel_code-only_ZBwlh.arduino-code-panel_minimized_0S12P { flex: none; } .arduino-code-panel_full-column_GR7Wp {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: 510;\r\n    border-radius: 0;\r\n    resize: none;\r\n} .arduino-code-panel_minimized_0S12P {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n} .arduino-code-panel_minimized_0S12P > :not(.arduino-code-panel_header_fLHpj) {\r\n    display: none;\r\n} .arduino-code-panel_minimized_0S12P .arduino-code-panel_header_fLHpj {\r\n    cursor: pointer;\r\n} .arduino-code-panel_stage-full-screen_i0R5d:not(.arduino-code-panel_full-column_GR7Wp) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 5000;\r\n} .arduino-code-panel_header_fLHpj {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: #003366;\r\n    cursor: -webkit-grab;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n} .arduino-code-panel_horizontal-resize-handle_vUI3f {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n    touch-action: none;\r\n} .arduino-code-panel_dragging_ExKy2 {\r\n    cursor: -webkit-grabbing;\r\n    cursor: grabbing;\r\n} .arduino-code-panel_title_e9qeo {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"board\"],\r\n.arduino-code-panel_title_e9qeo [data-sardu-block-title-separator] { flex: none; white-space: pre; } .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] ~ .arduino-code-panel_information-button_BUgV2 {\r\n    align-self: flex-start;\r\n    -webkit-margin-before: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n            margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n} .arduino-code-panel_header-actions_MtxLq {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n} .arduino-code-panel_product-select_5iCf8 {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: -webkit-max-content;\r\n    width: -moz-max-content;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_product-select_5iCf8 option {\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n} .arduino-code-panel_header-button_vw1Rd {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n} .arduino-code-panel_header-button_vw1Rd:hover,\r\n.arduino-code-panel_header-button_vw1Rd:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n} .arduino-code-panel_header_fLHpj > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n} .arduino-code-panel_information-button_BUgV2 {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    -webkit-margin-start: 0.5em;\r\n            margin-inline-start: 0.5em;\r\n    -webkit-margin-end: auto;\r\n            margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n} .arduino-code-panel_controls_sbbVk {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_mode-select_zXYFp,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_confirmed-port_VMBnY,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_control-button_o0nAy {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n} .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n} @media (hover: hover) {\r\n    .arduino-code-panel_firmware-install-button_xZ\\+dX:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n} .arduino-code-panel_port-controls_yqnP7 {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n} .arduino-code-panel_microbit-offline-explanation_3M1Oe {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_mode-control_\\+3fQE {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 0 0 auto; } .arduino-code-panel_connection-summary_RcIkK {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n} .arduino-code-panel_connection-row_tHvSe {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_control-hint_SG0d7 { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: -webkit-min-content;\r\n    min-width: -moz-min-content;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { min-width: 0; white-space: normal; flex: 1; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; } .arduino-code-panel_connection-label_mD9Dq { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; } .arduino-code-panel_connection-label_mD9Dq.arduino-code-panel_microbit-device-name_eyndl {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_firmware-verification_tt1Ok {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n} .arduino-code-panel_connection-status_-HuwR {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n} .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connected\"] { background: #238636; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"checking\"],\r\n.arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connecting\"] { background: #b77900; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"error\"] { background: #737d88; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"compatible\"] { color: #238636; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"updateRequired\"] { color: #b77900; } .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n} .arduino-code-panel_live-controls_Za19A {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: contents;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK {\r\n    grid-column: 2;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n} .arduino-code-panel_header_fLHpj > .arduino-code-panel_arduino-header-title_DEHm9[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > .arduino-code-panel_information-button_BUgV2 {\r\n    margin-inline: 0;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    -webkit-margin-start: auto;\r\n            margin-inline-start: auto;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button *,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 { align-self: stretch; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n} .arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_control-hint_SG0d7,\r\n.arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { flex: 1; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK { flex-wrap: nowrap; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK {\r\n    display: block;\r\n    align-self: center;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-status_-HuwR {\r\n    -webkit-margin-end: 0.4rem;\r\n            margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq { display: inline; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_firmware-control_fxpgn {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient(hsla(0, 0%, 0%, 0.15), hsla(0, 0%, 0%, 0.15));\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_microbit-usb-explanation_N2W\\+\\+ { grid-column: 1 / -1; margin: 0; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n} .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n} .arduino-code-panel_firmware-control_fxpgn {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n} .arduino-code-panel_firmware-name_T\\+sFI {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n} [data-sardu-block-firmware-heading],\r\n.arduino-code-panel_firmware-control_fxpgn > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_firmware-control_fxpgn > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n} .arduino-code-panel_firmware-status_xDGXL {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n} .arduino-code-panel_firmware-ready_JCEL8 { background: #238636; } .arduino-code-panel_firmware-pending_o64GX { background: #8793a0; } .arduino-code-panel_firmware-unknown_PZXrk { background: #e49a12; } .arduino-code-panel_firmware-incompatible_H23IF { background: #c93838; } .arduino-code-panel_firmware-memory_QQNMD {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_firmware-memory-row_ogqke {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n} .arduino-code-panel_firmware-memory-row_ogqke > .arduino-code-panel_memory-meter_s61ho {\r\n    -webkit-margin-before: auto;\r\n            margin-block-start: auto;\r\n} .arduino-code-panel_firmware-memory_QQNMD > strong,\r\n.arduino-code-panel_firmware-memory_QQNMD > small,\r\n.arduino-code-panel_firmware-memory_QQNMD > span {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_control-hint_SG0d7 {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_standalone-actions_RGROD,\r\n.arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_standalone-actions_RGROD {\r\n    flex-wrap: wrap;\r\n} .arduino-code-panel_upload-options_S5sKz {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz > summary {\r\n    cursor: pointer;\r\n    width: -webkit-fit-content;\r\n    width: -moz-fit-content;\r\n    width: fit-content;\r\n} .arduino-code-panel_upload-options_S5sKz > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n} .arduino-code-panel_offline-controls_0N-4U {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    -webkit-padding-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n            padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_offline-controls_0N-4U button,\r\n.arduino-code-panel_offline-controls_0N-4U select,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; } .arduino-code-panel_offline-controls_0N-4U > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { width: auto; min-width: 0; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { width: 100%; max-width: none; flex: none; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD { display: contents; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { grid-row: 1; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { grid-row: 1; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH { grid-row: 2; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(1) { grid-row: 2; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(2) { grid-row: 3; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(3) { grid-row: 3; grid-column: 2; } .arduino-code-panel_live-connection-button_OkneE {\r\n    min-width: 7rem;\r\n} .arduino-code-panel_control-hint_SG0d7 button:disabled {\r\n    pointer-events: none;\r\n} .arduino-code-panel_firmware-memory-row_ogqke meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n} .arduino-code-panel_confirmed-port_VMBnY {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_port-select_bKbfC {\r\n    max-width: 12rem;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC {\r\n    text-align: center;\r\n    text-align-last: center;\r\n} .arduino-code-panel_control-button_o0nAy {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_control-button_o0nAy:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n} .arduino-code-panel_live-status_8tquk {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_live-guide_OB-rB {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n} .arduino-code-panel_live-guide_OB-rB ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n} .arduino-code-panel_live-guide_OB-rB li + li {\r\n    margin-top: 0.2rem;\r\n} .arduino-code-panel_step-complete_vLdfC {\r\n    font-weight: bold;\r\n} .arduino-code-panel_step-complete_vLdfC::marker {\r\n    color: #003366;\r\n} .arduino-code-panel_source-area_jNSYy {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n} .arduino-code-panel_private-firmware-message_DYvNe {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_code_fBsBk {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n} .arduino-code-panel_serial-monitor_bgeax {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n} .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n} .arduino-code-panel_hardware-details_sB68v {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_live-guide_OB-rB {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk {\r\n    padding-bottom: 0;\r\n} .arduino-code-panel_combined_2TWZD .arduino-code-panel_serial-monitor-open_cWTee {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n} .arduino-code-panel_live-output_WnDc9 {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n} .arduino-code-panel_live-output_WnDc9:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n} .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J > .arduino-code-panel_control-button_o0nAy { width: auto; flex: none; padding-inline: 0.35rem; } .arduino-code-panel_output-clear-button_ohx4O { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n} .arduino-code-panel_hardware-output-header_H9xZp { flex-wrap: wrap; } .arduino-code-panel_output-details_WSQ30 { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_output-toggle_Uy\\+61 {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 .arduino-code-panel_bottom-panel-tab-active_w7C8e {\r\n    border-bottom-color: #003366;\r\n} .arduino-code-panel_serial-monitor-actions_SfMpk {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT,\r\n.arduino-code-panel_serial-monitor-error_d-qKh {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT {\r\n    color: #003366;\r\n} .arduino-code-panel_serial-monitor-error_d-qKh {\r\n    color: #003366;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_serial-output_xqqW3 {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-output_xqqW3 {\r\n    max-height: none;\r\n} .arduino-code-panel_error_5aatN {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_live-status_8tquk {\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_live-status_8tquk,\r\n.arduino-code-panel_serial-monitor-header_hbX1J,\r\n.arduino-code-panel_serial-output_xqqW3,\r\n.arduino-code-panel_code_fBsBk,\r\n.arduino-code-panel_error_5aatN {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/z-index.css","webpack://./src/components/arduino-code-panel/arduino-code-panel.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;;;;CAIC,EAED,+CAA+C,EAIzB,wDAAwD,EACxD,iCAAiC,EAC1B,+CAA+C,EAIpD,2DAA2D,EAKnF,oEAAoE,EAEpC,wCAAwC,EAOxE,0DAA0D,EC3B1D;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,eAAe;IACf,SAAS;IACT,cAAc;IACd,uBAAuB;IACvB,aAAa;IACb,yDAAyD;IACzD,YAAY;AAChB,EAEA;IACI,WAAW;IACX,qBAAqB;AACzB,EAEA;IACI,mBAAmB;IACnB,yBAAyB;AAC7B,EAEA;;sFAE6D,mBAAmB,EAAE,EAClF,kEAAyC,mBAAmB,EAAE,EAE9D;IACI,cAAc;IACd,kBAAkB;IAClB,YAAY;IACZ,WAAW;AACf,EAEA;;IAEI,WAAW;AACf,EAEA,iDAAwB,cAAc,EAAE,UAAU,EAAE,EACpD;IACI,kBAAkB;IAClB,QAAQ;IACR,iBAAiB;IACjB,kBAAkB;IAClB,sBAAsB;IACtB,yBAAyB;IACzB,oBAAoB;IACpB,2BAA2B;AAC/B,EAEA,uDAAmG,EACnG,8CAAiF,EACjF,sDAAiG,EACjG,4DAA6G,EAC7G,qDAA6F,EAC7F,sDAAiG,EACjG,mDAA2F,EAC3F,0DAAyG,EACzG,+DAAmH,EACnH,+DAAmH,EACnH,sDAAiG,EACjG,qDAA+F,EAC/F,sDAAiG,EACjG,qDAA+F,EAC/F,2DAA2G,EAC3G,8CAAiF,EACjF,qDAA6F,EAC7F,iDAAuF,EACvF,qDAA+F,EAE/F;IACI,uCAAuC;IACvC,6CAA6C;IAC7C,8EAA8E;IAC9E,yCAAyC;IACzC,4DAA4D;IAC5D,kBAAkB;IAClB,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,WAAkC;IAClC,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,4BAA4B;IAC5B,iCAAiC;IACjC,iBAAiB;IACjB,gBAAgB;IAChB,YAAY;IACZ,uCAAuC;IACvC,qBAAqB;IACrB,kCAAqB;IACrB,8CAA8C;AAClD,EAEA;IACI,8CAA8C;IAC9C,2EAA2E;IAC3E,yCAAyC;AAC7C,EAEA;IACI,+CAA+C;AACnD,EAEA;;IAEI,+CAA+C;AACnD,EAEA;IACI,sBAAsB;AAC1B,EAEA;IACI,kBAAkB;IAClB,OAAO;IACP,aAAa;IACb,eAAe;IACf,gBAAgB;IAChB,SAAS;IACT,YAAY;IACZ,YAAY;AAChB,EAEA,yEAAuB,UAAU,EAAE,EAEnC;IACI,0BAA0B;IAC1B,0BAA0B;IAC1B,2BAA2B;IAC3B,YAAY;IACZ,aAAa;IACb,SAAS;IACT,eAAe;IACf,YAAuB;IACvB,gBAAgB;IAChB,YAAY;AAChB,EAEA;IACI,SAAS;IACT,SAAS;IACT,YAAY;IACZ,aAAa;IACb,kBAAkB;AACtB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,eAAe;AACnB,EAEA;IACI,eAAe;IACf,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,aAAuC;AAC3C,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,qDAAqD;IACrD,oDAAoD;IACpD,6BAAgB;IAChB,mBAAmB;IACnB,oBAAY;IAAZ,YAAY;IACZ,kBAAkB;IAClB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,kBAAkB;IAClB,QAAQ;IACR,cAAc;IACd,UAAU;IACV,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,aAAa;IACb,cAAc;IACd,WAAW;IACX,mBAAmB;IACnB,sBAAsB;IACtB,sBAAsB;IACtB,iBAAiB;IACjB,iBAAiB;IACjB,2BAA2B;IAC3B,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,wBAAgB;IAAhB,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,iBAAiB;IACjB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EACA;qEAC4C,UAAU,EAAE,gBAAgB,EAAE,EAC1E;IACI,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,cAAc;IACd,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;AACvB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,sBAAsB;IACtB,2FAAwF;YAAxF,wFAAwF;AAC5F,EAEA;IACI,aAAa;AACjB,EAEA;IACI,aAAa;IACb,UAAU;IACV,WAAW;AACf,EAEA;IACI,eAAe;IACf,cAAc;IACd,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,eAAe;IACf,YAAY;IACZ,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,mBAAmB;IACnB,6BAAgB;IAChB,2CAA2C;IAC3C,sBAAsB;AAC1B,EAEA;IACI,mBAAmB;IACnB,6BAAgB;AACpB,EAEA;IACI,aAAa;IACb,cAAc;IACd,UAAU;IACV,6BAAgB;IAChB,uBAAuB;IACvB,2CAA2C;IAC3C,sBAAsB;IACtB,eAAe;IACf,kBAAkB;IAClB,cAAc;AAClB,EAEA;;IAEI,qCAAqC;AACzC,EAEA;IACI,cAAc;AAClB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,uBAAuB;IACvB,UAAU;IACV,2BAA0B;YAA1B,0BAA0B;IAC1B,wBAAuB;YAAvB,uBAAuB;IACvB,kBAAkB;IAClB,oBAAoB;AACxB,EAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;IACX,eAAe;IACf,gDAAgD;IAChD,kCAAqB;IACrB,8CAA8C;IAC9C,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,gBAAgB;IAChB,sBAAsB;AAC1B,EAEA;;;;IAII,mEAAmE;IACnE,cAAc;IACd,kCAAqB;IACrB,yBAAyB;IACzB,sBAAsB;IACtB,iBAAiB;IACjB,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,YAAY;IACZ,eAAe;IACf,sBAAsB;IACtB,gBAAgB;AACpB,EAEA;;;;IAII,gEAAgE;AACpE,EAEA;IACI,iDAAiD;IACjD,yDAAyD;IACzD,qBAAqB;IACrB,cAAc;AAClB,EAEA;IACI;QACI,mBAAmB;IACvB;AACJ,EAEA;IACI,aAAa;IACb,eAAe;IACf,uBAAuB;IACvB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;AACxB,EAEA,iGAA8C,iBAAiB,EAAE,EACjE;;;IAGI,WAAW;IACX,YAAY;IACZ,eAAe;AACnB,EAEA;IACI,SAAS;IACT,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,aAAa;IACb,cAAc;IACd,WAAW;IACX,sBAAsB;IACtB,WAAW;AACf,EAEA,kFAA+B,cAAc,EAAE,EAE/C;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,eAAe;AACnB,EAEA;IACI,aAAa;IACb,oBAAoB;IACpB,WAAW;IACX,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,mBAAmB;IACnB,cAAc;IACd,mBAAmB;AACvB,EAEA,oFAAkC,cAAc,EAAE,WAAW,EAAE,SAAS,EAAE,aAAa,EAAE,oBAAoB,EAAE,EAC/G;IACI,WAAW;IACX,WAAW;IACX,8BAAsB;IAAtB,2BAAsB;IAAtB,sBAAsB;IACtB,0BAA0B;AAC9B,EACA,sIAA2D,YAAY,EAAE,mBAAmB,EAAE,OAAO,EAAE,EACvG,0FAAwC,cAAc,EAAE,WAAW,EAAE,YAAY,EAAE,SAAS,EAAE,2BAA2B,EAAE,EAE3H,6CAAoB,cAAc,EAAE,iBAAiB,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,cAAc,EAAE,mBAAmB,EAAE,EAEpI;IACI,eAAe;IACf,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,iBAAiB;IACjB,cAAc;AAClB,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,eAAe;IACf,iBAAiB;IACjB,yBAAyB;IACzB,kBAAkB;IAClB,mBAAmB;AACvB,EAEA,iFAAwD,mBAAmB,EAAE,EAC7E;kFACyD,mBAAmB,EAAE,EAC9E,6EAAoD,mBAAmB,EAAE,EACzE,oFAA2D,cAAc,EAAE,EAC3E,wFAA+D,cAAc,EAAE,EAE/E;;;IAGI,WAAW;IACX,cAAc;IACd,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,gDAAgD;IAChD,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,gDAAgD;AACpD,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,mBAAmB;AACvB,EAEA;;IAEI,iDAAiD;AACrD,EAEA;IACI,uEAAuE;IACvE,4EAA4E;AAChF,EAEA;;IAEI,mDAAmD;AACvD,EAEA;IACI,OAAO;IACP,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,cAAc;IACd,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,UAAU;IACV,0BAAyB;YAAzB,yBAAyB;AAC7B,EAEA;IACI,gEAAgE;AACpE,EAEA;;;IAGI,+CAA+C;AACnD,EAEA,oFAAkC,iBAAiB,EAAE,EAErD;;;;;IAKI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,WAAW;IACX,YAAY;IACZ,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA,qIAA0D,mBAAmB,EAAE,EAC/E;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,kBAAkB;IAClB,oBAAoB;IACpB,YAAY;AAChB,EACA;;IAEI,aAAa;IACb,YAAY;IACZ,WAAW;IACX,SAAS;AACb,EACA,mIAAwD,OAAO,EAAE,EACjE,uFAAqC,iBAAiB,EAAE,EACxD;IACI,cAAc;IACd,kBAAkB;AACtB,EACA;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,sBAAsB;AAC1B,EACA,qFAAmC,eAAe,EAAE,EACpD;IACI,YAAY;IACZ,eAAe;IACf,yDAAyD;AAC7D,EAEA;IACI,mBAAmB;IACnB,qBAAqB;IACrB,kFAAkF;IAClF,qBAAqB;IACrB;yFACqF;IACrF,QAAQ;AACZ,EAEA;uIAC0D,OAAO,EAAE,EAEnE,uDAA4B,mBAAmB,EAAE,SAAS,EAAE,EAE5D;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,iBAAiB;IACjB,YAAY;IACZ,YAAY;AAChB,EAEA;IACI,WAAW;IACX,cAAc;AAClB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,QAAQ;IACR,cAAc;IACd,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,2CAA2C;IAC3C,aAAa;IACb,oBAAoB;AACxB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;AACf,EAEA;;IAEI,yDAAyD;AAC7D,EAEA;IACI,cAAc;IACd,sBAAsB;AAC1B,EAEA;IACI,qBAAqB;IACrB,gBAAgB;IAChB,aAAa;IACb,cAAc;IACd,kBAAkB;IAClB,yBAAyB;AAC7B,EAEA,2CAAkB,mBAAmB,EAAE,EACvC,6CAAoB,mBAAmB,EAAE,EACzC,6CAAoB,mBAAmB,EAAE,EACzC,kDAAyB,mBAAmB,EAAE,EAE9C;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;IACpB,aAAa;IACb,cAAc;IACd,sBAAsB;IACtB,WAAW;IACX,gBAAgB;IAChB,0BAA0B;IAC1B,gBAAgB;IAChB,cAAc;IACd,8CAA8C;IAC9C,iBAAiB;IACjB,gBAAgB;IAChB,uBAAuB;IACvB,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;AACvB,EAEA;IACI,2BAAwB;YAAxB,wBAAwB;AAC5B,EAEA;;;IAGI,mBAAmB;AACvB,EAEA;IACI,oBAAoB;IACpB,cAAc;AAClB,EAEA;;IAEI,aAAa;IACb,cAAc;IACd,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,eAAe;AACnB,EAEA;IACI,yDAAyD;IACzD,oBAAoB;AACxB,EAEA;IACI,eAAe;IACf,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB,EAEA;IACI,eAAe;IACf,aAAa;AACjB,EAEA;IACI,6CAA6C;IAC7C,2CAA2C;IAC3C,wCAAwC;IACxC,aAAa;IACb,oBAAoB;IACpB,gDAAgD;IAChD,aAAa;IACb,iBAAiB;IACjB,uDAAuD;IACvD,gHAA+G;YAA/G,+GAA+G;IAC/G,gBAAgB;IAChB,iBAAiB;AACrB,EACA;;sFAEoC,yDAAyD,EAAE,gBAAgB,EAAE,EAEjH,uFAAqC,iBAAiB,EAAE,EACxD,qFAAkC,WAAW,EAAE,YAAY,EAAE,EAC7D;;sFAEoC,WAAW,EAAE,eAAe,EAAE,UAAU,EAAE,EAC9E,6HAAiD,OAAO,EAAE,EAC1D;IACI,WAAW;IACX,YAAY;IACZ,yDAAyD;IACzD,mBAAmB;IACnB,qBAAqB;AACzB,EACA;IACI,aAAa;IACb,mBAAmB;IACnB,gDAAgD;IAChD,aAAa;AACjB,EACA;IACI,8CAA8C;IAC9C,WAAW;IACX,mBAAmB;IACnB,0DAA0D;AAC9D,EAEA;IACI,yFAAyF;AAC7F,EACA,6HAA2E,iBAAiB,EAAE,EAC9F,wHAAqE,WAAW,EAAE,cAAc,EAAE,EAClG;yHACuE,WAAW,EAAE,cAAc,EAAE,EACpG,yHAAuE,WAAW,EAAE,cAAc,EAAE,EACpG,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAE9H;IACI,eAAe;AACnB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;AACpB,EAEA;;IAEI,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,eAAe;IACf,UAAU;IACV,cAAc;IACd,qBAAqB;IACrB,kEAAkE;AACtE,EAEA;IACI,sBAAsB;IACtB,cAAc;IACd,mBAAmB;IACnB,8CAA8C;IAC9C,kBAAkB;IAClB,cAAc;IACd,gBAAgB;IAChB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;IAChB,wBAAwB;IACxB,cAAc;IACd,oCAAoC;IACpC,8CAA8C;IAC9C,iBAAiB;IACjB,cAAc;IACd,gBAAgB;AACpB,EAEA;IACI,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,aAAa;IACb,OAAO;IACP,sBAAsB;IACtB,aAAa;AACjB,EAEA;IACI,OAAO;IACP,SAAS;IACT,gBAAgB;AACpB,EAEA;IACI,OAAO;IACP,aAAa;IACb,WAAW;IACX,gBAAgB;IAChB,YAAY;IACZ,cAAc;IACd,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;AACrB,EAEA;IACI,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,sBAAsB;IACtB,6BAA6B;IAC7B,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,kBAAkB;IAClB,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,cAAc;IACd,aAAa;IACb,gBAAgB;AACpB,EAEA;;;IAGI,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,iBAAiB;AACrB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,0BAA0B;IAC1B,eAAe;AACnB,EAEA;IACI,WAAW;IACX,YAAY;IACZ,0BAA0B;IAC1B,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,cAAc;IACd,aAAa;AACjB,EAEA;IACI,WAAW;IACX,aAAa;IACb,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,cAAc;IACd,iBAAiB;AACrB,EAEA,6FAA2C,WAAW,EAAE,UAAU,EAAE,uBAAuB,EAAE,EAC7F,gDAA+F,EAE/F;;IAEI,oBAAoB;IACpB,oBAAoB;IACpB,oBAAoB;AACxB,EAEA,mDAA0B,eAAe,EAAE,EAC3C,2CAAkF,EAClF;;IAEI,yDAAyD;AAC7D,EACA;IACI,aAAa;IACb,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,eAAe;AACnB,EAEA;IACI,aAAa;IACb,UAAU;IACV,YAAY;AAChB,EAEA;IACI,uBAAuB;IACvB,mBAAmB;IACnB,UAAU;IACV,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,oCAAoC;IACpC,eAAe;IACf,iBAAiB;AACrB,EAEA;IACI,4BAA4B;AAChC,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,iBAAiB;IACjB,YAAY;IACZ,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,YAAY;IACZ,kBAAkB;AACtB,EAEA;IACI,eAAe;IACf,cAAc;IACd,gBAAgB;IAChB,yBAAyB;IACzB,sBAAsB;AAC1B,EAEA;;IAEI,yBAAyB;IACzB,kBAAkB;AACtB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,cAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,WAAW;IACX,SAAS;IACT,aAAa;IACb,6BAA6B;IAC7B,eAAe;IACf,YAAY;IACZ,gBAAgB;IAChB,gBAAgB;IAChB,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;IACjB,cAAc;IACd,gBAAgB;IAChB,qBAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,SAAS;IACT,UAAU;IACV,iBAAiB;IACjB,cAAc;IACd,kCAAqB;IACrB,eAAe;IACf,gBAAgB;IAChB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;;;;;;;IAOI,+FAA+F;AACnG","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\r\n@import \"../../css/z-index.css\";\r\n\r\n.live-guide-help {\r\n    margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n}\r\n\r\n.firmware-memory meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-optimum-value,\r\n.firmware-memory meter::-webkit-meter-suboptimum-value,\r\n.firmware-memory meter::-webkit-meter-even-less-good-value { background: #003366; }\r\n.firmware-memory meter::-moz-meter-bar { background: #003366; }\r\n\r\n.memory-meter {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter,\r\n.memory-meter > svg {\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter { display: block; opacity: 0; }\r\n.memory-meter > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n}\r\n\r\n.connection-prompt-backdrop { composes: connection-prompt-backdrop from \"./connection-prompt.css\"; }\r\n.connection-prompt { composes: connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt { composes: arduino-connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt-close { composes: arduino-connection-prompt-close from \"./connection-prompt.css\"; }\r\n.connection-prompt-image { composes: connection-prompt-image from \"./connection-prompt.css\"; }\r\n.connection-prompt-content { composes: connection-prompt-content from \"./connection-prompt.css\"; }\r\n.connection-prompt-port { composes: connection-prompt-port from \"./connection-prompt.css\"; }\r\n.connection-prompt-port-select { composes: connection-prompt-port-select from \"./connection-prompt.css\"; }\r\n.connection-prompt-detected-version { composes: connection-prompt-detected-version from \"./connection-prompt.css\"; }\r\n.connection-prompt-revision-warning { composes: connection-prompt-revision-warning from \"./connection-prompt.css\"; }\r\n.connection-prompt-actions { composes: connection-prompt-actions from \"./connection-prompt.css\"; }\r\n.connection-prompt-cancel { composes: connection-prompt-cancel from \"./connection-prompt.css\"; }\r\n.connection-prompt-confirm { composes: connection-prompt-confirm from \"./connection-prompt.css\"; }\r\n.serial-connection-prompt { composes: serial-connection-prompt from \"./connection-prompt.css\"; }\r\n.serial-connection-with-devices { composes: serial-connection-with-devices from \"./connection-prompt.css\"; }\r\n.usb-search-dialog { composes: usb-search-dialog from \"./connection-prompt.css\"; }\r\n.usb-dialog-product-name { composes: usb-dialog-product-name from \"./connection-prompt.css\"; }\r\n.detected-usb-devices { composes: detected-usb-devices from \"./connection-prompt.css\"; }\r\n.detected-usb-port-choice { composes: detected-usb-port-choice from \"./connection-prompt.css\"; }\r\n\r\n.panel {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-extension-button;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid $ui-black-transparent;\r\n    border-radius: 0.5rem;\r\n    background: $ui-white;\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .output-details {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-memory,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .live-status {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-install-button {\r\n    padding-inline: 0.5rem;\r\n}\r\n\r\n.code-only {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n}\r\n\r\n.code-only.minimized { flex: none; }\r\n\r\n.full-column {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: $z-index-modal;\r\n    border-radius: 0;\r\n    resize: none;\r\n}\r\n\r\n.minimized {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n}\r\n\r\n.minimized > :not(.header) {\r\n    display: none;\r\n}\r\n\r\n.minimized .header {\r\n    cursor: pointer;\r\n}\r\n\r\n.stage-full-screen:not(.full-column) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-stage-wrapper-overlay;\r\n}\r\n\r\n.header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: $ui-white;\r\n    background: #003366;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    user-select: none;\r\n}\r\n\r\n.horizontal-resize-handle {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    user-select: none;\r\n    touch-action: none;\r\n}\r\n\r\n.dragging {\r\n    cursor: grabbing;\r\n}\r\n\r\n.title {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.title[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n.title [data-sardu-block-title-part=\"board\"],\r\n.title [data-sardu-block-title-separator] { flex: none; white-space: pre; }\r\n.title [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] ~ .information-button {\r\n    align-self: flex-start;\r\n    margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n}\r\n\r\n.header-actions {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n}\r\n\r\n.product-select {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: $ui-white;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.product-select option {\r\n    background: #003366;\r\n    color: $ui-white;\r\n}\r\n\r\n.header-button {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: $ui-white;\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n}\r\n\r\n.header-button:hover,\r\n.header-button:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n}\r\n\r\n.header > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n}\r\n\r\n.information-button {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    margin-inline-start: 0.5em;\r\n    margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n}\r\n\r\n.controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: $ui-white;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mode-select,\r\n.port-select,\r\n.confirmed-port,\r\n.control-button {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: $ui-white;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel .mode-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .confirmed-port,\r\n[data-sardu-block-button-rows=\"3\"] .panel .control-button {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n}\r\n\r\n.firmware-install-button {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n}\r\n\r\n@media (hover: hover) {\r\n    .firmware-install-button:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n}\r\n\r\n.port-controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n}\r\n\r\n.microbit-offline-controls {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n}\r\n\r\n.microbit-offline-controls > .port-controls { display: contents; }\r\n.microbit-offline-controls .mode-control,\r\n.microbit-offline-controls .mode-select,\r\n.microbit-offline-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n}\r\n\r\n.microbit-offline-explanation {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.mode-control {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.mode-control > .mode-select { flex: 0 0 auto; }\r\n\r\n.connection-summary {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n}\r\n\r\n.connection-row {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.connection-row > .control-hint { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; }\r\n.connection-row > .live-install-action {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n}\r\n.connection-row > .live-install-action > .control-button { min-width: 0; white-space: normal; flex: 1; }\r\n.connection-row > .connection-summary { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; }\r\n\r\n.connection-label { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; }\r\n\r\n.connection-label.microbit-device-name {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.firmware-verification {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n}\r\n\r\n.connection-status {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n}\r\n\r\n.connection-status[data-connection-state=\"connected\"] { background: #238636; }\r\n.connection-status[data-connection-state=\"checking\"],\r\n.connection-status[data-connection-state=\"connecting\"] { background: #b77900; }\r\n.connection-status[data-connection-state=\"error\"] { background: #737d88; }\r\n.firmware-verification[data-firmware-state=\"compatible\"] { color: #238636; }\r\n.firmware-verification[data-firmware-state=\"updateRequired\"] { color: #b77900; }\r\n\r\n.mode-select,\r\n.port-select,\r\n.control-button {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n}\r\n\r\n.live-controls {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row {\r\n    display: contents;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-summary {\r\n    grid-column: 2;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-actions {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel],\r\n.panel[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n}\r\n\r\n.header > .arduino-header-title[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.arduino-header-title > .information-button {\r\n    margin-inline: 0;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    margin-inline-start: auto;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel[data-sardu-block-arduino-panel] .arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button *,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n.live-controls > .port-controls { display: contents; }\r\n\r\n.live-controls .mode-control,\r\n.live-controls .mode-select,\r\n.live-controls .port-select,\r\n.live-controls .confirmed-port,\r\n.live-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n.live-controls > .connection-row > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row > .live-install-action { align-self: stretch; }\r\n.live-controls > .connection-row > .connection-actions {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n}\r\n.connection-actions > .control-hint,\r\n.connection-actions > .live-install-action {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n}\r\n.live-controls .live-install-action > .control-button { flex: 1; }\r\n.live-controls .connection-summary { flex-wrap: nowrap; }\r\n.live-controls .connection-summary {\r\n    display: block;\r\n    align-self: center;\r\n}\r\n.live-controls .connection-status {\r\n    margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n}\r\n.live-controls .connection-label { display: inline; }\r\n.live-controls .connection-label {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.live-controls > .firmware-control {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient($ui-black-transparent, $ui-black-transparent);\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n}\r\n\r\n.live-controls .mode-control > .mode-select,\r\n.microbit-offline-controls .mode-control > .mode-select { flex: 1; }\r\n\r\n.microbit-usb-explanation { grid-column: 1 / -1; margin: 0; }\r\n\r\n.live-controls > .live-actions {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n}\r\n\r\n.live-install-action {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n}\r\n\r\n.live-install-action > .control-button {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.live-controls > .live-actions > .control-button {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n}\r\n\r\n.firmware-control {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid $ui-black-transparent;\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n}\r\n\r\n.firmware-name {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n}\r\n\r\n[data-sardu-block-firmware-heading],\r\n.firmware-control > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.firmware-control > .control-button {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n}\r\n\r\n.firmware-status {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n}\r\n\r\n.firmware-ready { background: #238636; }\r\n.firmware-pending { background: #8793a0; }\r\n.firmware-unknown { background: #e49a12; }\r\n.firmware-incompatible { background: #c93838; }\r\n\r\n.firmware-memory {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.firmware-memory-row {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n}\r\n\r\n.firmware-memory-row > .memory-meter {\r\n    margin-block-start: auto;\r\n}\r\n\r\n.firmware-memory > strong,\r\n.firmware-memory > small,\r\n.firmware-memory > span {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.control-hint {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.standalone-actions,\r\n.live-actions {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.standalone-actions {\r\n    flex-wrap: wrap;\r\n}\r\n\r\n.upload-options {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n}\r\n\r\n.upload-options > summary {\r\n    cursor: pointer;\r\n    width: fit-content;\r\n}\r\n\r\n.upload-options > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.upload-options select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n}\r\n\r\n.offline-controls {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n.offline-controls button,\r\n.offline-controls select,\r\n.offline-controls .confirmed-port { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; }\r\n\r\n.offline-controls > .port-controls { display: contents; }\r\n.offline-controls .mode-control { width: auto; min-width: 0; }\r\n.offline-controls .mode-select,\r\n.offline-controls .port-select,\r\n.offline-controls .confirmed-port { width: 100%; max-width: none; flex: none; }\r\n.offline-controls .mode-control > .mode-select { flex: 1; }\r\n.offline-controls .refresh-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n.offline-controls .standalone-actions {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n}\r\n.offline-controls .standalone-actions > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n}\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions { display: contents; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .mode-control { grid-row: 1; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .confirmed-port { grid-row: 1; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .refresh-button { grid-row: 2; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(1) { grid-row: 2; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(2) { grid-row: 3; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(3) { grid-row: 3; grid-column: 2; }\r\n\r\n.live-connection-button {\r\n    min-width: 7rem;\r\n}\r\n\r\n.control-hint button:disabled {\r\n    pointer-events: none;\r\n}\r\n\r\n.firmware-memory-row meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n}\r\n\r\n.confirmed-port {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.port-select {\r\n    max-width: 12rem;\r\n}\r\n\r\n.mode-select,\r\n.port-select {\r\n    text-align: center;\r\n    text-align-last: center;\r\n}\r\n\r\n.control-button {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n\r\n.control-button:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n}\r\n\r\n.live-status {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.live-guide {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n}\r\n\r\n.live-guide ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n}\r\n\r\n.live-guide li + li {\r\n    margin-top: 0.2rem;\r\n}\r\n\r\n.step-complete {\r\n    font-weight: bold;\r\n}\r\n\r\n.step-complete::marker {\r\n    color: #003366;\r\n}\r\n\r\n.source-area {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n}\r\n\r\n.private-firmware-message {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .code {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n}\r\n\r\n.serial-monitor {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n}\r\n\r\n.serial-monitor-open {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n}\r\n\r\n.hardware-details {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n}\r\n\r\n.hardware-details > .controls,\r\n.hardware-details > .firmware-memory,\r\n.hardware-details > .live-guide {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n\r\n.hardware-details > .controls {\r\n    padding-bottom: 0;\r\n}\r\n\r\n.combined .serial-monitor-open {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n}\r\n\r\n.live-output {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n}\r\n\r\n.live-output:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n}\r\n\r\n.live-output .serial-monitor-open {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n}\r\n\r\n.serial-monitor-header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n}\r\n\r\n.serial-monitor-header > .control-button { width: auto; flex: none; padding-inline: 0.35rem; }\r\n.output-clear-button { composes: output-clear-button from \"./hardware-operation-progress.css\"; }\r\n\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n}\r\n\r\n.hardware-output-header { flex-wrap: wrap; }\r\n.output-details { composes: output-details from \"../controls/output-details.css\"; }\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n.output-toggle {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.bottom-panel-tabs {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n}\r\n\r\n.bottom-panel-tabs button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n}\r\n\r\n.bottom-panel-tabs .bottom-panel-tab-active {\r\n    border-bottom-color: #003366;\r\n}\r\n\r\n.serial-monitor-actions {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n}\r\n\r\n.serial-monitor-baud {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-baud select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.serial-monitor-hint,\r\n.serial-monitor-error {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-hint {\r\n    color: #003366;\r\n}\r\n\r\n.serial-monitor-error {\r\n    color: $sardu-primary;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .serial-output {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .live-output .serial-output {\r\n    max-height: none;\r\n}\r\n\r\n.error {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: $ui-white;\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    user-select: text;\r\n}\r\n\r\n.live-status {\r\n    user-select: text;\r\n}\r\n\r\n.controls,\r\n.firmware-memory,\r\n.live-status,\r\n.serial-monitor-header,\r\n.serial-output,\r\n.code,\r\n.error {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"live-guide-help": "arduino-code-panel_live-guide-help_0uJYp",
	"liveGuideHelp": "arduino-code-panel_live-guide-help_0uJYp",
	"firmware-memory": "arduino-code-panel_firmware-memory_QQNMD",
	"firmwareMemory": "arduino-code-panel_firmware-memory_QQNMD",
	"memory-meter": "arduino-code-panel_memory-meter_s61ho",
	"memoryMeter": "arduino-code-panel_memory-meter_s61ho",
	"connection-prompt-backdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connectionPromptBackdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connection-prompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"connectionPrompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"arduino-connection-prompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduinoConnectionPrompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduino-connection-prompt-close": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"arduinoConnectionPromptClose": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"connection-prompt-image": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connectionPromptImage": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connection-prompt-content": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connectionPromptContent": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connection-prompt-port": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connectionPromptPort": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connection-prompt-port-select": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connectionPromptPortSelect": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connection-prompt-detected-version": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connectionPromptDetectedVersion": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connection-prompt-revision-warning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connectionPromptRevisionWarning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connection-prompt-actions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connectionPromptActions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connection-prompt-cancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connectionPromptCancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connection-prompt-confirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"connectionPromptConfirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"serial-connection-prompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serialConnectionPrompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serial-connection-with-devices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"serialConnectionWithDevices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"usb-search-dialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usbSearchDialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usb-dialog-product-name": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"usbDialogProductName": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"detected-usb-devices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detectedUsbDevices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detected-usb-port-choice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"detectedUsbPortChoice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"panel": "arduino-code-panel_panel_umDjg",
	"output-details": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"outputDetails": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"live-status": "arduino-code-panel_live-status_8tquk",
	"liveStatus": "arduino-code-panel_live-status_8tquk",
	"firmware-install-button": "arduino-code-panel_firmware-install-button_xZ+dX",
	"firmwareInstallButton": "arduino-code-panel_firmware-install-button_xZ+dX",
	"code-only": "arduino-code-panel_code-only_ZBwlh",
	"codeOnly": "arduino-code-panel_code-only_ZBwlh",
	"minimized": "arduino-code-panel_minimized_0S12P",
	"full-column": "arduino-code-panel_full-column_GR7Wp",
	"fullColumn": "arduino-code-panel_full-column_GR7Wp",
	"header": "arduino-code-panel_header_fLHpj",
	"stage-full-screen": "arduino-code-panel_stage-full-screen_i0R5d",
	"stageFullScreen": "arduino-code-panel_stage-full-screen_i0R5d",
	"horizontal-resize-handle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"horizontalResizeHandle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"dragging": "arduino-code-panel_dragging_ExKy2",
	"title": "arduino-code-panel_title_e9qeo",
	"information-button": "arduino-code-panel_information-button_BUgV2",
	"informationButton": "arduino-code-panel_information-button_BUgV2",
	"header-actions": "arduino-code-panel_header-actions_MtxLq",
	"headerActions": "arduino-code-panel_header-actions_MtxLq",
	"product-select": "arduino-code-panel_product-select_5iCf8",
	"productSelect": "arduino-code-panel_product-select_5iCf8",
	"header-button": "arduino-code-panel_header-button_vw1Rd",
	"headerButton": "arduino-code-panel_header-button_vw1Rd",
	"controls": "arduino-code-panel_controls_sbbVk",
	"mode-select": "arduino-code-panel_mode-select_zXYFp",
	"modeSelect": "arduino-code-panel_mode-select_zXYFp",
	"port-select": "arduino-code-panel_port-select_bKbfC",
	"portSelect": "arduino-code-panel_port-select_bKbfC",
	"confirmed-port": "arduino-code-panel_confirmed-port_VMBnY",
	"confirmedPort": "arduino-code-panel_confirmed-port_VMBnY",
	"control-button": "arduino-code-panel_control-button_o0nAy",
	"controlButton": "arduino-code-panel_control-button_o0nAy",
	"port-controls": "arduino-code-panel_port-controls_yqnP7",
	"portControls": "arduino-code-panel_port-controls_yqnP7",
	"microbit-offline-controls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"microbitOfflineControls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"mode-control": "arduino-code-panel_mode-control_+3fQE",
	"modeControl": "arduino-code-panel_mode-control_+3fQE",
	"microbit-offline-explanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"microbitOfflineExplanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"connection-summary": "arduino-code-panel_connection-summary_RcIkK",
	"connectionSummary": "arduino-code-panel_connection-summary_RcIkK",
	"connection-row": "arduino-code-panel_connection-row_tHvSe",
	"connectionRow": "arduino-code-panel_connection-row_tHvSe",
	"control-hint": "arduino-code-panel_control-hint_SG0d7",
	"controlHint": "arduino-code-panel_control-hint_SG0d7",
	"live-install-action": "arduino-code-panel_live-install-action_ZI153",
	"liveInstallAction": "arduino-code-panel_live-install-action_ZI153",
	"connection-label": "arduino-code-panel_connection-label_mD9Dq",
	"connectionLabel": "arduino-code-panel_connection-label_mD9Dq",
	"microbit-device-name": "arduino-code-panel_microbit-device-name_eyndl",
	"microbitDeviceName": "arduino-code-panel_microbit-device-name_eyndl",
	"firmware-verification": "arduino-code-panel_firmware-verification_tt1Ok",
	"firmwareVerification": "arduino-code-panel_firmware-verification_tt1Ok",
	"connection-status": "arduino-code-panel_connection-status_-HuwR",
	"connectionStatus": "arduino-code-panel_connection-status_-HuwR",
	"live-controls": "arduino-code-panel_live-controls_Za19A",
	"liveControls": "arduino-code-panel_live-controls_Za19A",
	"connection-actions": "arduino-code-panel_connection-actions_IAnse",
	"connectionActions": "arduino-code-panel_connection-actions_IAnse",
	"arduino-header-title": "arduino-code-panel_arduino-header-title_DEHm9",
	"arduinoHeaderTitle": "arduino-code-panel_arduino-header-title_DEHm9",
	"firmware-control": "arduino-code-panel_firmware-control_fxpgn",
	"firmwareControl": "arduino-code-panel_firmware-control_fxpgn",
	"microbit-usb-explanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"microbitUsbExplanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"live-actions": "arduino-code-panel_live-actions_5hvzp",
	"liveActions": "arduino-code-panel_live-actions_5hvzp",
	"firmware-name": "arduino-code-panel_firmware-name_T+sFI",
	"firmwareName": "arduino-code-panel_firmware-name_T+sFI",
	"firmware-status": "arduino-code-panel_firmware-status_xDGXL",
	"firmwareStatus": "arduino-code-panel_firmware-status_xDGXL",
	"firmware-ready": "arduino-code-panel_firmware-ready_JCEL8",
	"firmwareReady": "arduino-code-panel_firmware-ready_JCEL8",
	"firmware-pending": "arduino-code-panel_firmware-pending_o64GX",
	"firmwarePending": "arduino-code-panel_firmware-pending_o64GX",
	"firmware-unknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmwareUnknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmware-incompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmwareIncompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmware-memory-row": "arduino-code-panel_firmware-memory-row_ogqke",
	"firmwareMemoryRow": "arduino-code-panel_firmware-memory-row_ogqke",
	"standalone-actions": "arduino-code-panel_standalone-actions_RGROD",
	"standaloneActions": "arduino-code-panel_standalone-actions_RGROD",
	"upload-options": "arduino-code-panel_upload-options_S5sKz",
	"uploadOptions": "arduino-code-panel_upload-options_S5sKz",
	"offline-controls": "arduino-code-panel_offline-controls_0N-4U",
	"offlineControls": "arduino-code-panel_offline-controls_0N-4U",
	"refresh-button": "arduino-code-panel_refresh-button_FMIHH",
	"refreshButton": "arduino-code-panel_refresh-button_FMIHH",
	"live-connection-button": "arduino-code-panel_live-connection-button_OkneE",
	"liveConnectionButton": "arduino-code-panel_live-connection-button_OkneE",
	"live-guide": "arduino-code-panel_live-guide_OB-rB",
	"liveGuide": "arduino-code-panel_live-guide_OB-rB",
	"step-complete": "arduino-code-panel_step-complete_vLdfC",
	"stepComplete": "arduino-code-panel_step-complete_vLdfC",
	"source-area": "arduino-code-panel_source-area_jNSYy",
	"sourceArea": "arduino-code-panel_source-area_jNSYy",
	"private-firmware-message": "arduino-code-panel_private-firmware-message_DYvNe",
	"privateFirmwareMessage": "arduino-code-panel_private-firmware-message_DYvNe",
	"code": "arduino-code-panel_code_fBsBk",
	"serial-monitor": "arduino-code-panel_serial-monitor_bgeax",
	"serialMonitor": "arduino-code-panel_serial-monitor_bgeax",
	"serial-monitor-open": "arduino-code-panel_serial-monitor-open_cWTee",
	"serialMonitorOpen": "arduino-code-panel_serial-monitor-open_cWTee",
	"hardware-details": "arduino-code-panel_hardware-details_sB68v",
	"hardwareDetails": "arduino-code-panel_hardware-details_sB68v",
	"combined": "arduino-code-panel_combined_2TWZD",
	"live-output": "arduino-code-panel_live-output_WnDc9",
	"liveOutput": "arduino-code-panel_live-output_WnDc9",
	"serial-monitor-header": "arduino-code-panel_serial-monitor-header_hbX1J",
	"serialMonitorHeader": "arduino-code-panel_serial-monitor-header_hbX1J",
	"output-clear-button": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"outputClearButton": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"hardware-output-header": "arduino-code-panel_hardware-output-header_H9xZp",
	"hardwareOutputHeader": "arduino-code-panel_hardware-output-header_H9xZp",
	"output-toggle": "arduino-code-panel_output-toggle_Uy+61",
	"outputToggle": "arduino-code-panel_output-toggle_Uy+61",
	"bottom-panel-tabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottomPanelTabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottom-panel-tab-active": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"bottomPanelTabActive": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"serial-monitor-actions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serialMonitorActions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serial-monitor-baud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serialMonitorBaud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serial-monitor-hint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serialMonitorHint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serial-monitor-error": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serialMonitorError": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serial-output": "arduino-code-panel_serial-output_xqqW3",
	"serialOutput": "arduino-code-panel_serial-output_xqqW3",
	"error": "arduino-code-panel_error_5aatN"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/bluetooth-runtime-dialog.css":
/*!****************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/bluetooth-runtime-dialog.css ***!
  \****************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .bluetooth-runtime-dialog_modal_PZOso {\n    width: min(38rem, calc(100vw - 2rem));\n} .bluetooth-runtime-dialog_header_ivQrg > div:first-child {\n    margin: 0;\n} .bluetooth-runtime-dialog_header_ivQrg > div:last-child {\n    flex-basis: auto;\n} .bluetooth-runtime-dialog_content_gTwrI {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 1.25rem;\n    max-height: calc(100vh - 10rem);\n    overflow-y: auto;\n    background-color: hsla(215, 100%, 95%, 1);\n} .bluetooth-runtime-dialog_content_gTwrI label {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n} .bluetooth-runtime-dialog_content_gTwrI select {\n    width: 100%;\n    min-height: 2rem;\n} .bluetooth-runtime-dialog_content_gTwrI label.bluetooth-runtime-dialog_filter_UQhLt {\n    flex-direction: row;\n    align-items: center;\n    gap: 0.25rem;\n    font-size: 0.9375rem;\n    max-width: 100%;\n} .bluetooth-runtime-dialog_productFilters_ALIQZ {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem 1rem;\n} .bluetooth-runtime-dialog_content_gTwrI label.bluetooth-runtime-dialog_filter_UQhLt input {\n    flex-shrink: 0;\n    margin: 0;\n} .bluetooth-runtime-dialog_devicesRow_b-Ayd {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) 12.5rem;\n    gap: 0.75rem;\n    align-items: start;\n} .bluetooth-runtime-dialog_deviceList_KXEcN {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    min-width: 0;\n} .bluetooth-runtime-dialog_devicesRow_b-Ayd .bluetooth-runtime-dialog_pairButton_oVQZP {\n    width: 100%;\n    min-height: 6rem;\n    padding: 1rem 0.25rem;\n    white-space: normal;\n    overflow-wrap: normal;\n    word-break: normal;\n    font-size: 1rem;\n    font-weight: bold;\n} .bluetooth-runtime-dialog_deviceStatus_Gw9wq {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n    min-height: 7.5rem;\n    line-height: 1.25rem;\n    box-sizing: border-box;\n    padding: 0.75rem;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 0.5rem;\n    background-color: hsla(215, 100%, 95%, 1);\n    color: hsla(225, 15%, 40%, 1);\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n} .bluetooth-runtime-dialog_actions_HE67L {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.5rem;\n} .bluetooth-runtime-dialog_closeButton_ExRZK {\n    margin-left: auto;\n} .bluetooth-runtime-dialog_content_gTwrI .bluetooth-runtime-dialog_recoveryButton_CwHje {\n    width: 100%;\n    flex: 0 0 auto;\n    text-align: center;\n    overflow-wrap: normal;\n    word-break: normal;\n} .bluetooth-runtime-dialog_connectLabel_bEIYw {\n    display: grid;\n    grid-template-columns: 2.5rem minmax(0, 1fr) 2.5rem;\n    align-items: center;\n    gap: 0.5rem;\n} .bluetooth-runtime-dialog_connectLabel_bEIYw::after {\n    content: \"\";\n} .bluetooth-runtime-dialog_connectLabel_bEIYw > span {\n    flex: 1;\n    min-width: 0;\n    text-align: center;\n    align-self: center;\n    overflow-wrap: normal;\n    word-break: normal;\n} .bluetooth-runtime-dialog_connectLogo_fZZx3 {\n    width: 2.5rem;\n    height: 2.5rem;\n    flex-shrink: 0;\n    object-fit: contain;\n} .bluetooth-runtime-dialog_pinRequest_LY1xv {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    margin-top: 0.5rem;\n} .bluetooth-runtime-dialog_helpButton_txQp7 {\n    width: 2rem;\n    height: 2rem;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 50%;\n    background: hsla(215, 100%, 95%, 1);\n    color: hsla(225, 15%, 40%, 1);\n    font-weight: bold;\n    cursor: pointer;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/arduino-code-panel/bluetooth-runtime-dialog.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,qCAAqC;AACzC,EAEA;IACI,SAAS;AACb,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,gBAAgB;IAChB,+BAA+B;IAC/B,gBAAgB;IAChB,yCAA6B;AACjC,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;AACf,EAEA;IACI,WAAW;IACX,gBAAgB;AACpB,EAEA;IACI,mBAAmB;IACnB,mBAAmB;IACnB,YAAY;IACZ,oBAAoB;IACpB,eAAe;AACnB,EAEA;IACI,aAAa;IACb,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,cAAc;IACd,SAAS;AACb,EAEA;IACI,aAAa;IACb,6CAA6C;IAC7C,YAAY;IACZ,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,WAAW;IACX,gBAAgB;IAChB,qBAAqB;IACrB,mBAAmB;IACnB,qBAAqB;IACrB,kBAAkB;IAClB,eAAe;IACf,iBAAiB;AACrB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,kBAAkB;IAClB,oBAAoB;IACpB,sBAAsB;IACtB,gBAAgB;IAChB,uCAAuC;IACvC,qBAAqB;IACrB,yCAA6B;IAC7B,6BAAoB;IACpB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,cAAc;IACd,kBAAkB;IAClB,qBAAqB;IACrB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,mDAAmD;IACnD,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,WAAW;AACf,EAEA;IACI,OAAO;IACP,YAAY;IACZ,kBAAkB;IAClB,kBAAkB;IAClB,qBAAqB;IACrB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,cAAc;IACd,cAAc;IACd,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,kBAAkB;AACtB,EAEA;IACI,WAAW;IACX,YAAY;IACZ,uCAAuC;IACvC,kBAAkB;IAClB,mCAAuB;IACvB,6BAAoB;IACpB,iBAAiB;IACjB,eAAe;AACnB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.modal {\n    width: min(38rem, calc(100vw - 2rem));\n}\n\n.header > div:first-child {\n    margin: 0;\n}\n\n.header > div:last-child {\n    flex-basis: auto;\n}\n\n.content {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    padding: 1.25rem;\n    max-height: calc(100vh - 10rem);\n    overflow-y: auto;\n    background-color: $ui-primary;\n}\n\n.content label {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.content select {\n    width: 100%;\n    min-height: 2rem;\n}\n\n.content label.filter {\n    flex-direction: row;\n    align-items: center;\n    gap: 0.25rem;\n    font-size: 0.9375rem;\n    max-width: 100%;\n}\n\n.productFilters {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem 1rem;\n}\n\n.content label.filter input {\n    flex-shrink: 0;\n    margin: 0;\n}\n\n.devicesRow {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) 12.5rem;\n    gap: 0.75rem;\n    align-items: start;\n}\n\n.deviceList {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    min-width: 0;\n}\n\n.devicesRow .pairButton {\n    width: 100%;\n    min-height: 6rem;\n    padding: 1rem 0.25rem;\n    white-space: normal;\n    overflow-wrap: normal;\n    word-break: normal;\n    font-size: 1rem;\n    font-weight: bold;\n}\n\n.deviceStatus {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n    min-height: 7.5rem;\n    line-height: 1.25rem;\n    box-sizing: border-box;\n    padding: 0.75rem;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 0.5rem;\n    background-color: $ui-primary;\n    color: $text-primary;\n    user-select: text;\n}\n\n.actions {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.closeButton {\n    margin-left: auto;\n}\n\n.content .recoveryButton {\n    width: 100%;\n    flex: 0 0 auto;\n    text-align: center;\n    overflow-wrap: normal;\n    word-break: normal;\n}\n\n.connectLabel {\n    display: grid;\n    grid-template-columns: 2.5rem minmax(0, 1fr) 2.5rem;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.connectLabel::after {\n    content: \"\";\n}\n\n.connectLabel > span {\n    flex: 1;\n    min-width: 0;\n    text-align: center;\n    align-self: center;\n    overflow-wrap: normal;\n    word-break: normal;\n}\n\n.connectLogo {\n    width: 2.5rem;\n    height: 2.5rem;\n    flex-shrink: 0;\n    object-fit: contain;\n}\n\n.pinRequest {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    margin-top: 0.5rem;\n}\n\n.helpButton {\n    width: 2rem;\n    height: 2rem;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 50%;\n    background: $ui-primary;\n    color: $text-primary;\n    font-weight: bold;\n    cursor: pointer;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal": "bluetooth-runtime-dialog_modal_PZOso",
	"header": "bluetooth-runtime-dialog_header_ivQrg",
	"content": "bluetooth-runtime-dialog_content_gTwrI",
	"filter": "bluetooth-runtime-dialog_filter_UQhLt",
	"productFilters": "bluetooth-runtime-dialog_productFilters_ALIQZ",
	"devicesRow": "bluetooth-runtime-dialog_devicesRow_b-Ayd",
	"deviceList": "bluetooth-runtime-dialog_deviceList_KXEcN",
	"pairButton": "bluetooth-runtime-dialog_pairButton_oVQZP",
	"deviceStatus": "bluetooth-runtime-dialog_deviceStatus_Gw9wq",
	"actions": "bluetooth-runtime-dialog_actions_HE67L",
	"closeButton": "bluetooth-runtime-dialog_closeButton_ExRZK",
	"recoveryButton": "bluetooth-runtime-dialog_recoveryButton_CwHje",
	"connectLabel": "bluetooth-runtime-dialog_connectLabel_bEIYw",
	"connectLogo": "bluetooth-runtime-dialog_connectLogo_fZZx3",
	"pinRequest": "bluetooth-runtime-dialog_pinRequest_LY1xv",
	"helpButton": "bluetooth-runtime-dialog_helpButton_txQp7"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-information.css":
/*!************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-information.css ***!
  \************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .hardware-information_modal_8DrST {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    margin: 0;\n    width: min(58rem, calc(100vw - 2rem));\n    max-height: calc(100vh - 2rem);\n    display: flex;\n    flex-direction: column;\n    box-sizing: border-box;\n} .hardware-information_modal_8DrST > div {\n    display: flex;\n    flex-direction: column;\n    overflow: hidden;\n    min-height: 0;\n    max-height: inherit;\n} .hardware-information_moduleModal_JhtIm {\n    width: min(31.6rem, calc(100vw - 2rem));\n} .hardware-information_moduleList_6iqBe {\n    display: grid;\n    grid-template-columns: fit-content(calc(100% - 33px)) auto minmax(0, 1fr);\n    align-items: center;\n    gap: 0.25rem 10px;\n} .hardware-information_moduleList_6iqBe label {\n    display: block;\n    overflow-wrap: anywhere;\n} .hardware-information_moduleList_6iqBe input[type=\"checkbox\"] {\n    margin: 0;\n    justify-self: start;\n} .hardware-information_moduleList_6iqBe span {\n    overflow-wrap: anywhere;\n    font-variant-numeric: tabular-nums;\n} .hardware-information_moduleActions_jT4As button:nth-last-child(2) {\n    -webkit-margin-start: auto;\n            margin-inline-start: auto;\n} .hardware-information_moduleActions_jT4As button:last-child {\n    -webkit-margin-start: 0;\n            margin-inline-start: 0;\n} .hardware-information_moduleTooltip_fQX5p {\n    white-space: pre-line;\n} .hardware-information_header_szwB4 {\n    height: auto;\n    min-height: 3rem;\n    flex: 0 0 auto;\n} .hardware-information_header_szwB4 > div:first-child {\n    flex: 1 1 auto;\n    min-width: 0;\n    overflow-wrap: anywhere;\n} .hardware-information_header_szwB4 > div:last-child {\n    flex: 0 0 auto;\n} .hardware-information_content_LnjRY {\n    min-height: 0;\n    max-height: none;\n    flex: 1 1 auto;\n    gap: 0.5rem;\n    padding: 0.75rem;\n    font-family: inherit;\n} .hardware-information_content_LnjRY, .hardware-information_content_LnjRY * {\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n} .hardware-information_content_LnjRY > * {\n    flex-shrink: 0;\n} .hardware-information_columns_4YXlV {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));\n    gap: 1.5rem;\n} .hardware-information_columns_4YXlV > div {\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n} .hardware-information_content_LnjRY h3 {\n    font-size: 1.05em;\n    margin: 0 0 0.35rem;\n    padding-bottom: 0.25rem;\n    border-bottom: 1px solid currentColor;\n} .hardware-information_content_LnjRY p {\n    margin: 0.2rem 0;\n} .hardware-information_values_lkYk5 {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n    margin: 0;\n} .hardware-information_values_lkYk5 dt, .hardware-information_values_lkYk5 dd {\n    margin: 0;\n    display: inline;\n    overflow-wrap: anywhere;\n} .hardware-information_values_lkYk5 dt {\n    font-weight: normal;\n} .hardware-information_content_LnjRY [data-tip] {\n    cursor: help;\n} .hardware-information_values_lkYk5 dd, .hardware-information_partitions_h1zET table {\n    font-variant-numeric: tabular-nums;\n} .hardware-information_partitions_h1zET {\n    overflow-x: auto;\n} .hardware-information_content_LnjRY > .hardware-information_partitions_h1zET {\n    margin-top: 0.5rem;\n} .hardware-information_partitions_h1zET table {\n    width: 100%;\n    border-collapse: collapse;\n} .hardware-information_partitions_h1zET th, .hardware-information_partitions_h1zET td {\n    padding: 0.2rem 0.45rem;\n    text-align: left;\n    border-bottom: 1px solid currentColor;\n    overflow-wrap: anywhere;\n} .hardware-information_partitions_h1zET th:last-child, .hardware-information_partitions_h1zET td:last-child {\n    width: 1%;\n    white-space: nowrap;\n} .hardware-information_releaseTable_NgPlB thead th, .hardware-information_releaseTable_NgPlB td {\n    white-space: nowrap;\n    overflow-wrap: normal;\n} .hardware-information_actions_tOi8e button {\n    width: auto;\n    flex: 0 0 auto;\n    font-family: inherit;\n} .hardware-information_sensor-data-button_oj4an {\n    -webkit-margin-end: auto;\n            margin-inline-end: auto;\n} .hardware-information_content_LnjRY summary {\n    cursor: pointer;\n} .hardware-information_tooltip_C8RKn {\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    max-width: min(32rem, calc(100vw - 2rem));\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/arduino-code-panel/hardware-information.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,kBAAkB;IAClB,QAAQ;IACR,SAAS;IACT,gCAAgC;IAChC,SAAS;IACT,qCAAqC;IACrC,8BAA8B;IAC9B,aAAa;IACb,sBAAsB;IACtB,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,gBAAgB;IAChB,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,uCAAuC;AAC3C,EAEA;IACI,aAAa;IACb,yEAAyE;IACzE,mBAAmB;IACnB,iBAAiB;AACrB,EAEA;IACI,cAAc;IACd,uBAAuB;AAC3B,EAEA;IACI,SAAS;IACT,mBAAmB;AACvB,EAEA;IACI,uBAAuB;IACvB,kCAAkC;AACtC,EAEA;IACI,0BAAyB;YAAzB,yBAAyB;AAC7B,EAEA;IACI,uBAAsB;YAAtB,sBAAsB;AAC1B,EAEA;IACI,qBAAqB;AACzB,EAEA;IACI,YAAY;IACZ,gBAAgB;IAChB,cAAc;AAClB,EAEA;IACI,cAAc;IACd,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,cAAc;AAClB,EAEA;IACI,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,WAAW;IACX,gBAAgB;IAChB,oBAAoB;AACxB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,aAAa;IACb,sEAAsE;IACtE,WAAW;AACf,EAEA;IACI,YAAY;IACZ,aAAa;IACb,sBAAsB;AAC1B,EAEA;IACI,iBAAiB;IACjB,mBAAmB;IACnB,uBAAuB;IACvB,qCAAqC;AACzC,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,SAAS;AACb,EAEA;IACI,SAAS;IACT,eAAe;IACf,uBAAuB;AAC3B,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,YAAY;AAChB,EAEA;IACI,kCAAkC;AACtC,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,WAAW;IACX,yBAAyB;AAC7B,EAEA;IACI,uBAAuB;IACvB,gBAAgB;IAChB,qCAAqC;IACrC,uBAAuB;AAC3B,EAEA;IACI,SAAS;IACT,mBAAmB;AACvB,EAEA;IACI,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,WAAW;IACX,cAAc;IACd,oBAAoB;AACxB,EAEA;IACI,wBAAuB;YAAvB,uBAAuB;AAC3B,EAEA;IACI,eAAe;AACnB,EAEA;IACI,uFAAuF;IACvF,yCAAyC;AAC7C","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.modal {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    margin: 0;\n    width: min(58rem, calc(100vw - 2rem));\n    max-height: calc(100vh - 2rem);\n    display: flex;\n    flex-direction: column;\n    box-sizing: border-box;\n}\n\n.modal > div {\n    display: flex;\n    flex-direction: column;\n    overflow: hidden;\n    min-height: 0;\n    max-height: inherit;\n}\n\n.moduleModal {\n    width: min(31.6rem, calc(100vw - 2rem));\n}\n\n.moduleList {\n    display: grid;\n    grid-template-columns: fit-content(calc(100% - 33px)) auto minmax(0, 1fr);\n    align-items: center;\n    gap: 0.25rem 10px;\n}\n\n.moduleList label {\n    display: block;\n    overflow-wrap: anywhere;\n}\n\n.moduleList input[type=\"checkbox\"] {\n    margin: 0;\n    justify-self: start;\n}\n\n.moduleList span {\n    overflow-wrap: anywhere;\n    font-variant-numeric: tabular-nums;\n}\n\n.moduleActions button:nth-last-child(2) {\n    margin-inline-start: auto;\n}\n\n.moduleActions button:last-child {\n    margin-inline-start: 0;\n}\n\n.moduleTooltip {\n    white-space: pre-line;\n}\n\n.header {\n    height: auto;\n    min-height: 3rem;\n    flex: 0 0 auto;\n}\n\n.header > div:first-child {\n    flex: 1 1 auto;\n    min-width: 0;\n    overflow-wrap: anywhere;\n}\n\n.header > div:last-child {\n    flex: 0 0 auto;\n}\n\n.content {\n    min-height: 0;\n    max-height: none;\n    flex: 1 1 auto;\n    gap: 0.5rem;\n    padding: 0.75rem;\n    font-family: inherit;\n}\n\n.content, .content * {\n    user-select: text;\n}\n\n.content > * {\n    flex-shrink: 0;\n}\n\n.columns {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));\n    gap: 1.5rem;\n}\n\n.columns > div {\n    min-width: 0;\n    display: flex;\n    flex-direction: column;\n}\n\n.content h3 {\n    font-size: 1.05em;\n    margin: 0 0 0.35rem;\n    padding-bottom: 0.25rem;\n    border-bottom: 1px solid currentColor;\n}\n\n.content p {\n    margin: 0.2rem 0;\n}\n\n.values {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n    margin: 0;\n}\n\n.values dt, .values dd {\n    margin: 0;\n    display: inline;\n    overflow-wrap: anywhere;\n}\n\n.values dt {\n    font-weight: normal;\n}\n\n.content [data-tip] {\n    cursor: help;\n}\n\n.values dd, .partitions table {\n    font-variant-numeric: tabular-nums;\n}\n\n.partitions {\n    overflow-x: auto;\n}\n\n.content > .partitions {\n    margin-top: 0.5rem;\n}\n\n.partitions table {\n    width: 100%;\n    border-collapse: collapse;\n}\n\n.partitions th, .partitions td {\n    padding: 0.2rem 0.45rem;\n    text-align: left;\n    border-bottom: 1px solid currentColor;\n    overflow-wrap: anywhere;\n}\n\n.partitions th:last-child, .partitions td:last-child {\n    width: 1%;\n    white-space: nowrap;\n}\n\n.releaseTable thead th, .releaseTable td {\n    white-space: nowrap;\n    overflow-wrap: normal;\n}\n\n.actions button {\n    width: auto;\n    flex: 0 0 auto;\n    font-family: inherit;\n}\n\n.sensor-data-button {\n    margin-inline-end: auto;\n}\n\n.content summary {\n    cursor: pointer;\n}\n\n.tooltip {\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    max-width: min(32rem, calc(100vw - 2rem));\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal": "hardware-information_modal_8DrST",
	"moduleModal": "hardware-information_moduleModal_JhtIm",
	"moduleList": "hardware-information_moduleList_6iqBe",
	"moduleActions": "hardware-information_moduleActions_jT4As",
	"moduleTooltip": "hardware-information_moduleTooltip_fQX5p",
	"header": "hardware-information_header_szwB4",
	"content": "hardware-information_content_LnjRY",
	"columns": "hardware-information_columns_4YXlV",
	"values": "hardware-information_values_lkYk5",
	"partitions": "hardware-information_partitions_h1zET",
	"releaseTable": "hardware-information_releaseTable_NgPlB",
	"actions": "hardware-information_actions_tOi8e",
	"sensor-data-button": "hardware-information_sensor-data-button_oj4an",
	"sensorDataButton": "hardware-information_sensor-data-button_oj4an",
	"tooltip": "hardware-information_tooltip_C8RKn"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/otto-calibration-dialog.css":
/*!***************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/otto-calibration-dialog.css ***!
  \***************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".otto-calibration-dialog_layout_bKd7X {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n}\n\n.otto-calibration-dialog_robot-figure_9j-Kt {\n    flex: 1 1 7rem;\n    margin: 0;\n    text-align: center;\n}\n\n.otto-calibration-dialog_robot-figure_9j-Kt img {\n    width: 100%;\n    max-width: 9rem;\n    max-height: 12rem;\n    object-fit: contain;\n}\n\n.otto-calibration-dialog_joint-diagram_\\+8qVO {\n    display: block;\n    width: 100%;\n    max-width: 9rem;\n    margin: 0.5rem auto;\n}\n\n.otto-calibration-dialog_joints_kcli3 {\n    flex: 1 1 15rem;\n    display: grid;\n    gap: 0.5rem;\n}\n\n.otto-calibration-dialog_joint_Oz-ng {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) 2rem 3rem 2rem;\n    align-items: center;\n    gap: 0.25rem;\n}\n\n.otto-calibration-dialog_joint-label_FyTvj { overflow-wrap: break-word; }\n\n.otto-calibration-dialog_angle_A-Swl { text-align: center; font-variant-numeric: tabular-nums; }\n\n.otto-calibration-dialog_color-sample-row_pTv47 {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) -webkit-max-content -webkit-max-content;\n    grid-template-columns: minmax(0, 1fr) max-content max-content;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.otto-calibration-dialog_color-sample-value_\\+i9h7 {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.35rem;\n    font-variant-numeric: tabular-nums;\n}\n\n.otto-calibration-dialog_color-swatch_wA4rQ {\n    display: inline-block;\n    width: 1.25rem;\n    height: 0.8rem;\n    border: 1px solid currentColor;\n    border-radius: 50%;\n}\n", "",{"version":3,"sources":["webpack://./src/components/arduino-code-panel/otto-calibration-dialog.css"],"names":[],"mappings":"AAAA;IACI,aAAa;IACb,mBAAmB;IACnB,eAAe;IACf,SAAS;IACT,qBAAqB;AACzB;;AAEA;IACI,cAAc;IACd,SAAS;IACT,kBAAkB;AACtB;;AAEA;IACI,WAAW;IACX,eAAe;IACf,iBAAiB;IACjB,mBAAmB;AACvB;;AAEA;IACI,cAAc;IACd,WAAW;IACX,eAAe;IACf,mBAAmB;AACvB;;AAEA;IACI,eAAe;IACf,aAAa;IACb,WAAW;AACf;;AAEA;IACI,aAAa;IACb,oDAAoD;IACpD,mBAAmB;IACnB,YAAY;AAChB;;AAEA,6CAAe,yBAAyB,EAAE;;AAC1C,uCAAS,kBAAkB,EAAE,kCAAkC,EAAE;;AAEjE;IACI,aAAa;IACb,6EAA6D;IAA7D,6DAA6D;IAC7D,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,YAAY;IACZ,kCAAkC;AACtC;;AAEA;IACI,qBAAqB;IACrB,cAAc;IACd,cAAc;IACd,8BAA8B;IAC9B,kBAAkB;AACtB","sourcesContent":[".layout {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n}\n\n.robot-figure {\n    flex: 1 1 7rem;\n    margin: 0;\n    text-align: center;\n}\n\n.robot-figure img {\n    width: 100%;\n    max-width: 9rem;\n    max-height: 12rem;\n    object-fit: contain;\n}\n\n.joint-diagram {\n    display: block;\n    width: 100%;\n    max-width: 9rem;\n    margin: 0.5rem auto;\n}\n\n.joints {\n    flex: 1 1 15rem;\n    display: grid;\n    gap: 0.5rem;\n}\n\n.joint {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) 2rem 3rem 2rem;\n    align-items: center;\n    gap: 0.25rem;\n}\n\n.joint-label { overflow-wrap: break-word; }\n.angle { text-align: center; font-variant-numeric: tabular-nums; }\n\n.color-sample-row {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) max-content max-content;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.color-sample-value {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.35rem;\n    font-variant-numeric: tabular-nums;\n}\n\n.color-swatch {\n    display: inline-block;\n    width: 1.25rem;\n    height: 0.8rem;\n    border: 1px solid currentColor;\n    border-radius: 50%;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"layout": "otto-calibration-dialog_layout_bKd7X",
	"robot-figure": "otto-calibration-dialog_robot-figure_9j-Kt",
	"robotFigure": "otto-calibration-dialog_robot-figure_9j-Kt",
	"joint-diagram": "otto-calibration-dialog_joint-diagram_+8qVO",
	"jointDiagram": "otto-calibration-dialog_joint-diagram_+8qVO",
	"joints": "otto-calibration-dialog_joints_kcli3",
	"joint": "otto-calibration-dialog_joint_Oz-ng",
	"joint-label": "otto-calibration-dialog_joint-label_FyTvj",
	"jointLabel": "otto-calibration-dialog_joint-label_FyTvj",
	"angle": "otto-calibration-dialog_angle_A-Swl",
	"color-sample-row": "otto-calibration-dialog_color-sample-row_pTv47",
	"colorSampleRow": "otto-calibration-dialog_color-sample-row_pTv47",
	"color-sample-value": "otto-calibration-dialog_color-sample-value_+i9h7",
	"colorSampleValue": "otto-calibration-dialog_color-sample-value_+i9h7",
	"color-swatch": "otto-calibration-dialog_color-swatch_wA4rQ",
	"colorSwatch": "otto-calibration-dialog_color-swatch_wA4rQ"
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

/***/ "./src/components/arduino-code-panel/arduino-code-panel.css":
/*!******************************************************************!*\
  !*** ./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \******************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./arduino-code-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/arduino-code-panel/bluetooth-runtime-dialog.css":
/*!************************************************************************!*\
  !*** ./src/components/arduino-code-panel/bluetooth-runtime-dialog.css ***!
  \************************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./bluetooth-runtime-dialog.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/bluetooth-runtime-dialog.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_bluetooth_runtime_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/arduino-code-panel/hardware-information.css":
/*!********************************************************************!*\
  !*** ./src/components/arduino-code-panel/hardware-information.css ***!
  \********************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./hardware-information.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-information.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_hardware_information_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/arduino-code-panel/otto-calibration-dialog.css":
/*!***********************************************************************!*\
  !*** ./src/components/arduino-code-panel/otto-calibration-dialog.css ***!
  \***********************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./otto-calibration-dialog.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/otto-calibration-dialog.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_otto_calibration_dialog_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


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

/***/ "./open-modules/firmware/firmata-module-releases.json":
/*!************************************************************!*\
  !*** ./open-modules/firmware/firmata-module-releases.json ***!
  \************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"schemaVersion":1,"coreCommand":12,"modulesCommand":13,"releaseRecords":{"dht":{"id":0,"version":"1.0.1","date":"2026-12-28"},"ultrasonic":{"id":1,"version":"1.0.1","date":"2026-12-28"},"tone":{"id":2,"version":"1.1.0","date":"2026-12-22"},"neopixel":{"id":3,"version":"1.0.1","date":"2026-12-28"},"laser":{"id":4,"version":"1.0.1","date":"2026-12-28"},"pn532":{"id":5,"version":"1.0.1","date":"2026-12-28"},"rc522":{"id":6,"version":"1.0.1","date":"2026-12-28"},"otto":{"id":7,"version":"1.2.1","date":"2026-12-22"},"bluetooth":{"id":8,"version":"1.0.3","date":"2026-12-28"},"carrier":{"id":9,"version":"1.0.0","date":"2026-12-20"},"wifi":{"id":10,"version":"1.0.1","date":"2026-12-20"},"nativeBle":{"id":11,"version":"1.0.1","date":"2026-12-28"},"quadruped":{"id":12,"version":"1.1.1","date":"2026-12-21"},"carrierGraphics":{"id":13,"version":"1.0.1","date":"2026-12-28"},"gc9a01":{"id":14,"version":"1.0.1","date":"2026-12-28"},"carrierColor":{"id":15,"version":"1.0.0","date":"2026-12-20"},"esp32visioncar":{"id":16,"version":"1.0.1","date":"2026-12-28"},"xrp":{"id":17,"version":"1.0.1","date":"2026-12-28"},"lsm6dso":{"id":18,"version":"1.0.0","date":"2026-12-20"},"dcMotor":{"id":19,"version":"1.0.1","date":"2026-12-28"},"aht20":{"id":20,"version":"1.0.0","date":"2026-12-20"},"bmp388":{"id":21,"version":"1.0.0","date":"2026-12-20"},"ak8975":{"id":22,"version":"1.0.0","date":"2026-12-20"},"rc522I2c":{"id":23,"version":"1.0.0","date":"2026-12-20"},"liveRadio":{"id":24,"version":"1.0.4","date":"2026-12-28"},"camera":{"id":25,"version":"1.0.0","date":"2026-12-20"},"tm1650":{"id":26,"version":"1.0.1","date":"2026-12-28"},"max7219":{"id":27,"version":"1.0.1","date":"2026-12-28"},"infrared":{"id":28,"version":"1.0.0","date":"2026-12-20"},"st7735":{"id":29,"version":"1.0.1","date":"2026-12-28"},"rtc":{"id":30,"version":"1.0.0","date":"2026-12-20"},"nativeBleBatch":{"id":31,"version":"1.0.0","date":"2026-12-20"},"base":{"id":32,"version":"1.0.7","date":"2026-12-28"},"productIdentity":{"id":33,"version":"1.1.0","date":"2026-12-20"},"internalRtc":{"id":34,"version":"1.0.0","date":"2026-12-20"},"internalMatrix":{"id":35,"version":"1.0.0","date":"2026-12-20"},"iort":{"id":36,"version":"1.0.0","date":"2026-12-22"}}}');

/***/ })

}]);
//# sourceMappingURL=hardware-information.6c612639a8219d49b4e8.js.map
"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["web-link"],{

/***/ "./src/lib/sardu-block-makecode-browser.js":
/*!*************************************************!*\
  !*** ./src/lib/sardu-block-makecode-browser.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   compileMakeCodeInBrowser: () => (/* binding */ compileMakeCodeInBrowser)
/* harmony export */ });
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const origin = 'https://makecode.microbit.org';
const editorUrl = "".concat(origin, "/?controller=2");
const compilerError = () => new Error('SARDUBLOCK_LINK_COMPILER_FAILED');
const maxHexBytes = 16 * 1024 * 1024;
const readHex = download => {
  let hex = download;
  if (download instanceof ArrayBuffer || download instanceof Uint8Array) {
    if (download.byteLength > maxHexBytes) throw compilerError();
    hex = new TextDecoder('utf-8', {
      fatal: true
    }).decode(download);
  }
  if (typeof hex !== 'string' || hex.length > maxHexBytes || !/^:[\da-f]+(?:\r?\n:[\da-f]+)*\r?\n?$/i.test(hex) || !/^:00000001FF\r?$/im.test(hex)) throw compilerError();
  return hex;
};
const compileMakeCodeInBrowser = (_ref, signal) => {
  let {
    files,
    boardId
  } = _ref;
  return new Promise((resolve, reject) => {
    const metadata = JSON.parse((files === null || files === void 0 ? void 0 : files['pxt.json']) || '{}');
    if (metadata.sarduBlockFirmware) {
      return reject(new Error('SARDUBLOCK_MICROBIT_PRECOMPILED_FIRMWARE_REQUIRED'));
    }
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'MakeCode';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    frame.setAttribute('allow', "usb 'none'; serial 'none'; bluetooth 'none'");
    frame.referrerPolicy = 'no-referrer';
    let phase = 'waiting';
    const send = message => frame.contentWindow.postMessage(message, origin);
    const finish = (error, result) => {
      window.clearTimeout(timeout);
      window.removeEventListener('message', receive);
      signal === null || signal === void 0 || signal.removeEventListener('abort', cancel);
      frame.remove();
      if (error) reject(error);else resolve(result);
    };
    const cancel = () => finish(new Error('SARDUBLOCK_COMPILATION_CANCELLED'));
    const receive = _ref2 => {
      let {
        origin: sender,
        source,
        data
      } = _ref2;
      if (sender !== origin || source !== frame.contentWindow || !data || typeof data !== 'object') return;
      if (data.type === 'pxthost' && data.action === 'workspacesync') {
        send(_objectSpread(_objectSpread({}, data), {}, {
          projects: []
        }));
        if (phase === 'waiting') {
          phase = 'importing';
          send({
            type: 'pxteditor',
            id: 'sardu-import',
            action: 'importproject',
            response: true,
            project: {
              text: files
            }
          });
        }
      } else if (data.type === 'pxteditor' && data.id === 'sardu-import' && phase === 'importing') {
        if (!data.success) return finish(compilerError());
        phase = 'compiling';
        send({
          type: 'pxteditor',
          id: 'sardu-compile',
          action: 'compile',
          response: true
        });
      } else if (phase === 'compiling') {
        if (data.type === 'pxteditor' && data.id === 'sardu-compile' && data.success === false) {
          finish(compilerError());
        } else if (data.download !== undefined) {
          try {
            const hex = readHex(data.download);
            finish(null, {
              fileName: "SARDU-Block_".concat(boardId, ".hex"),
              hexBase64: btoa(hex),
              output: ''
            });
          } catch (_unused) {
            finish(compilerError());
          }
        }
      }
    };
    const timeout = window.setTimeout(() => finish(compilerError()), 120000);
    if (signal !== null && signal !== void 0 && signal.aborted) return cancel();
    signal === null || signal === void 0 || signal.addEventListener('abort', cancel, {
      once: true
    });
    window.addEventListener('message', receive);
    frame.src = editorUrl;
    document.body.appendChild(frame);
  });
};

/***/ }),

/***/ "./src/lib/sardu-block-web-download-queue.js":
/*!***************************************************!*\
  !*** ./src/lib/sardu-block-web-download-queue.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createWebDownloadQueue: () => (/* binding */ createWebDownloadQueue),
/* harmony export */   linkArduinoResourceBoards: () => (/* binding */ linkArduinoResourceBoards)
/* harmony export */ });
/* harmony import */ var _download_blob__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./download-blob */ "./src/lib/download-blob.js");
/* harmony import */ var _sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _sardu_block_download_window__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-download-window */ "./src/lib/sardu-block-download-window.js");
/* harmony import */ var _components_downloader_download_queue_import_dialog_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/downloader/download-queue-import-dialog.json */ "./src/components/downloader/download-queue-import-dialog.json");
/* harmony import */ var _components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/downloader/download-queue-file.cjs */ "./src/components/downloader/download-queue-file.cjs");
/* harmony import */ var _components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }





const pickQueueFile = () => new Promise(resolve => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.addEventListener('change', () => {
    var _input$files;
    return resolve(((_input$files = input.files) === null || _input$files === void 0 ? void 0 : _input$files[0]) || null);
  }, {
    once: true
  });
  input.addEventListener('cancel', () => resolve(null), {
    once: true
  });
  input.click();
});
const linkArduinoResourceBoards = version => Array.isArray(version.nativeArduinoBoards) ? version.nativeArduinoBoards.filter(board => typeof (board === null || board === void 0 ? void 0 : board.boardId) === 'string' && typeof board.coreId === 'string').map(_ref => {
  let {
    boardId,
    coreId
  } = _ref;
  return {
    boardId,
    coreId
  };
}) : version.nativeArduinoCoreDownloads || version.arduinoResourceDownloads ? [{
  boardId: 'arduino-nano',
  coreId: 'arduino:avr'
}] : [];
const createWebDownloadQueue = (request, version) => {
  const {
    makeCodeDownloads,
    arduinoResourceDownloads,
    nativeArduinoCoreDownloads,
    nativeArduinoLibraryDownloads,
    nativeMicrobitFirmwareDownloads
  } = version;
  const supportedBoards = new Set(linkArduinoResourceBoards(version).map(board => board.boardId));
  const listeners = new Set();
  let timer;
  let polling = false;
  let downloadActive = false;
  let confirmingNavigation = false;
  let approvedNavigation = false;
  let requestSequence = 0;
  let appliedSequence = 0;
  let latestSnapshot;
  const confirmBeforeLeave = event => {
    if (approvedNavigation) return;
    event.preventDefault();
    event.returnValue = true;
  };
  const updatePolling = () => {
    var _timer;
    if (listeners.size || downloadActive) (_timer = timer) !== null && _timer !== void 0 ? _timer : timer = window.setInterval(poll, 750);else if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
  const getDownloadQueue = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* () {
      const sequence = ++requestSequence;
      const response = yield request('getDownloadQueue', {});
      if (sequence < appliedSequence) return latestSnapshot;
      const needsResourceNames = item => Array.isArray(item.resources) && item.resources.some(resource => typeof resource !== 'string');
      const snapshot = response.requests.some(needsResourceNames) ? _objectSpread(_objectSpread({}, response), {}, {
        requests: response.requests.map(item => {
          if (!needsResourceNames(item)) return item;
          const resources = item.resources.map(resource => typeof resource === 'string' ? resource : resource === null || resource === void 0 ? void 0 : resource.name).filter(name => typeof name === 'string' && name.length);
          return _objectSpread(_objectSpread({}, item), {}, {
            resources
          });
        })
      }) : response;
      appliedSequence = sequence;
      latestSnapshot = snapshot;
      const active = snapshot.requests.some(item => item.runnable);
      if (downloadActive !== active) {
        downloadActive = active;
        if (active) window.addEventListener('beforeunload', confirmBeforeLeave);else window.removeEventListener('beforeunload', confirmBeforeLeave);
        updatePolling();
      }
      return snapshot;
    });
    return function getDownloadQueue() {
      return _ref2.apply(this, arguments);
    };
  }();
  const refresh = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(function* () {
      const snapshot = yield getDownloadQueue();
      for (const listener of listeners) listener(snapshot);
      return snapshot;
    });
    return function refresh() {
      return _ref3.apply(this, arguments);
    };
  }();
  const poll = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(function* () {
      if (polling) return;
      polling = true;
      try {
        yield refresh();
      } catch (error) {
        console.warn('SARDU-Block Link queue:', error);
      } finally {
        polling = false;
      }
    });
    return function poll() {
      return _ref4.apply(this, arguments);
    };
  }();
  const change = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(function* (method, params) {
      const result = yield request(method, params);
      yield refresh();
      return result;
    });
    return function change(_x, _x2) {
      return _ref5.apply(this, arguments);
    };
  }();
  const arduino = (plan, admissionId) => change('prepareArduinoResources', {
    plan,
    admissionId
  });
  const supportsNativePlan = plan => {
    var _plan$makeCodeExtensi, _plan$libraries;
    return !((_plan$makeCodeExtensi = plan.makeCodeExtensions) !== null && _plan$makeCodeExtensi !== void 0 && _plan$makeCodeExtensi.length) && (nativeArduinoCoreDownloads && plan.kind === 'board' && supportedBoards.has(plan.boardId) && (nativeArduinoLibraryDownloads || !((_plan$libraries = plan.libraries) !== null && _plan$libraries !== void 0 && _plan$libraries.length)) || nativeArduinoLibraryDownloads && plan.kind === 'libraries');
  };
  const ensureBoardResources = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(function (boardId) {
      let libraries = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
      let name = arguments.length > 2 ? arguments[2] : undefined;
      let makeCodeExtensions = arguments.length > 3 ? arguments[3] : undefined;
      let admissionId = arguments.length > 4 ? arguments[4] : undefined;
      return function* () {
        const plan = {
          kind: 'board',
          boardId,
          libraries,
          name,
          makeCodeExtensions
        };
        if (!arduinoResourceDownloads && !supportsNativePlan(plan)) return false;
        const importAdmissionId = typeof admissionId === 'string' ? admissionId : undefined;
        const queued = yield arduino(plan, importAdmissionId);
        if (queued && !importAdmissionId) {
          const panel = document.getElementById(_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_2__.DOWNLOAD_WINDOW_ID);
          (0,_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_2__.openDownloadWindow)(panel !== null && panel !== void 0 && panel.getClientRects().length ? {
            queuedName: name || boardId
          } : {
            automatic: true
          });
        }
        return queued;
      }();
    });
    return function ensureBoardResources(_x3) {
      return _ref6.apply(this, arguments);
    };
  }();
  const ensureLibraries = (libraries, name, makeCodeExtensions, _source, admissionId) => {
    const plan = {
      kind: 'libraries',
      libraries,
      name,
      makeCodeExtensions
    };
    return arduinoResourceDownloads || supportsNativePlan(plan) ? arduino(plan, admissionId) : Promise.resolve(false);
  };
  return _objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread({
    getDownloadQueue,
    onDownloadQueue(listener) {
      listeners.add(listener);
      updatePolling();
      return () => {
        listeners.delete(listener);
        updatePolling();
      };
    },
    prepareArduinoCli: admissionId => change('prepareArduinoCli', {
      admissionId
    })
  }, nativeMicrobitFirmwareDownloads ? {
    prepareFirmware(plan, admissionId) {
      return _asyncToGenerator(function* () {
        const queued = yield arduino(plan, admissionId);
        if (queued && !admissionId) (0,_sardu_block_download_window__WEBPACK_IMPORTED_MODULE_2__.openDownloadWindow)({
          automatic: true
        });
        return queued;
      })();
    }
  } : {}), makeCodeDownloads ? {
    prepareMakeCode: (extensions, arduinoByBoard, admissionId, name) => change('prepareMakeCode', {
      extensions,
      arduinoByBoard,
      admissionId,
      name
    })
  } : {}), arduinoResourceDownloads || nativeArduinoCoreDownloads ? {
    ensureBoardResources
  } : {}), arduinoResourceDownloads || nativeArduinoLibraryDownloads ? {
    ensureLibraries
  } : {}), arduinoResourceDownloads ? {
    updateBoardCores: admissionId => arduino({
      kind: 'board-updates'
    }, admissionId),
    updateLibraries: admissionId => arduino({
      kind: 'library-updates'
    }, admissionId)
  } : {}), {}, {
    setDownloadQueuePaused: paused => change('setDownloadQueuePaused', {
      paused
    }),
    setDownloadQueueLimit: limit => change('setDownloadLimit', {
      limit
    }),
    changeDownloadRequest: (id, action) => change('changeDownloadRequest', {
      id,
      action
    }),
    moveWaitingDownloadRequest: (id, beforeId) => change('moveWaitingDownloadRequest', {
      id,
      beforeId
    }),
    cancelResourceDownload: () => change('cancelResourceDownload', {}),
    navigateWithDownloads(navigate, labels) {
      return _asyncToGenerator(function* () {
        if (confirmingNavigation) return;
        confirmingNavigation = true;
        try {
          const snapshot = yield getDownloadQueue();
          if (snapshot.requests.some(item => item.runnable)) {
            const choice = yield (0,_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_1__.requestChoice)(labels.message, [{
              id: 'continue',
              name: labels.continue
            }, {
              id: 'pause',
              name: labels.pause
            }]);
            if (choice !== 'continue' && choice !== 'pause') return;
            if (choice === 'pause') yield change('setDownloadQueuePaused', {
              paused: true
            });
          }
          approvedNavigation = true;
          navigate();
        } finally {
          approvedNavigation = false;
          confirmingNavigation = false;
        }
      })();
    },
    importDownloadQueue() {
      return _asyncToGenerator(function* () {
        const file = yield pickQueueFile();
        if (!file) return null;
        if (file.size > _components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__.MAX_DOWNLOAD_QUEUE_FILE_BYTES) throw new Error('Download queue file is too large.');
        const plans = (0,_components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__.parseDownloadQueueFile)(yield file.text());
        const supported = plan => {
          var _plan$makeCodeExtensi2;
          return plan.kind === 'arduino-cli' || supportsNativePlan(plan) || nativeMicrobitFirmwareDownloads && plan.kind === 'firmware' && plan.boardId === 'microbit-v2' || makeCodeDownloads && ['makecode', 'makecode-extensions'].includes(plan.kind) && (!plan.arduinoByBoard || arduinoResourceDownloads) || arduinoResourceDownloads && ['board', 'libraries', 'board-updates', 'library-updates'].includes(plan.kind) && (!((_plan$makeCodeExtensi2 = plan.makeCodeExtensions) !== null && _plan$makeCodeExtensi2 !== void 0 && _plan$makeCodeExtensi2.length) || makeCodeDownloads);
        };
        const {
          requests
        } = yield getDownloadQueue();
        const unsupported = plans.filter(plan => !supported(plan));
        const queued = new Set(requests.map(item => (0,_components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__.downloadPlanKey)(item.plan)));
        if (unsupported.some(plan => !queued.has((0,_components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__.downloadPlanKey)(plan)))) {
          throw new Error('Unsupported download queue request.');
        }
        const firmware = plans.filter(plan => plan.kind === 'firmware' && supported(plan));
        if (firmware.length && !(yield request('validateFirmwareDownload', {
          plans: firmware
        }))) {
          throw new Error('Unsupported download queue request.');
        }
        if (requests.length) {
          const italian = (document.documentElement.lang || navigator.language).toLowerCase().startsWith('it');
          const {
            message,
            buttons
          } = italian ? _components_downloader_download_queue_import_dialog_json__WEBPACK_IMPORTED_MODULE_3__.it : _components_downloader_download_queue_import_dialog_json__WEBPACK_IMPORTED_MODULE_3__.en;
          const decision = yield (0,_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_1__.requestDialogButtons)(message, _objectSpread(_objectSpread({}, _components_downloader_download_queue_import_dialog_json__WEBPACK_IMPORTED_MODULE_3__.options), {}, {
            buttons
          }));
          if (decision !== 0 && decision !== _components_downloader_download_queue_import_dialog_json__WEBPACK_IMPORTED_MODULE_3__.options.defaultId) return null;
          if (decision === 0) {
            if (unsupported.length) throw new Error('Unsupported download queue request.');
            if (!(yield change('cancelResourceDownload', {})) && (yield getDownloadQueue()).requests.length) {
              throw new Error('Unable to replace the active download queue.');
            }
          }
        }
        return plans;
      })();
    },
    exportDownloadQueue() {
      let additionalPlans = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
      return _asyncToGenerator(function* () {
        const snapshot = yield getDownloadQueue();
        const content = (0,_components_downloader_download_queue_file_cjs__WEBPACK_IMPORTED_MODULE_4__.formatDownloadQueueFile)([...snapshot.requests.map(item => item.plan), ...additionalPlans]);
        (0,_download_blob__WEBPACK_IMPORTED_MODULE_0__["default"])('SARDU-Block-Download.json', new Blob([content], {
          type: 'application/json'
        }));
        return true;
      })();
    }
  });
};

/***/ }),

/***/ "./src/lib/sardu-block-web-link.js":
/*!*****************************************!*\
  !*** ./src/lib/sardu-block-web-link.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initializeWebLink: () => (/* binding */ initializeWebLink)
/* harmony export */ });
/* harmony import */ var _sardu_block_link_websocket__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-link-websocket */ "./src/lib/sardu-block-link-websocket.js");
/* harmony import */ var _sardu_block_link_websocket__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_sardu_block_link_websocket__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _sardu_desktop_api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-desktop-api */ "./src/lib/sardu-desktop-api.js");
/* harmony import */ var _sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-resource-inventory */ "./src/lib/sardu-block-resource-inventory.js");
/* harmony import */ var _sardu_block_web_download_queue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-web-download-queue */ "./src/lib/sardu-block-web-download-queue.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
/* harmony import */ var _sardu_block_makecode_browser__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sardu-block-makecode-browser */ "./src/lib/sardu-block-makecode-browser.js");
/* harmony import */ var _components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/downloader/replay-download-plan */ "./src/components/downloader/replay-download-plan.js");
/* harmony import */ var _sardu_board_discovery_settings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./sardu-board-discovery-settings */ "./src/lib/sardu-board-discovery-settings.js");
/* harmony import */ var _sardu_block_library_discovery__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./sardu-block-library-discovery */ "./src/lib/sardu-block-library-discovery.js");
/* harmony import */ var _sardu_block_direct_serial__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sardu-block-direct-serial */ "./src/lib/sardu-block-direct-serial.js");
/* harmony import */ var _sardu_block_microbit_serial__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sardu-block-microbit-serial */ "./src/lib/sardu-block-microbit-serial.js");
const _excluded = ["selectionId", "reconnectFirmata"],
  _excluded2 = ["selectionId"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.











const requestLink = (method, params, onOutput, onSocket) => new Promise((resolve, reject) => {
  const socket = new (_sardu_block_link_websocket__WEBPACK_IMPORTED_MODULE_0___default())('COMPILER');
  const finish = (error, result) => {
    socket.close();
    if (error) reject(error);else resolve(result);
  };
  socket.setOnOpen(() => {
    try {
      onSocket === null || onSocket === void 0 || onSocket(socket);
      socket.sendMessage({
        jsonrpc: '2.0',
        id: 1,
        method,
        params
      });
    } catch (error) {
      finish(error);
    }
  });
  socket.setOnClose(() => finish(new Error('SARDUBLOCK_LINK_DISCONNECTED')));
  socket.setOnError(finish);
  socket.setHandleMessage(message => {
    if (message.jsonrpc !== '2.0') return;
    if (message.method === 'compilerOutput' && message.params) onOutput === null || onOutput === void 0 || onOutput(message.params);
    if (message.id !== 1) return;
    const error = message.error;
    const reason = typeof (error === null || error === void 0 ? void 0 : error.data) === 'string' ? error.data : error === null || error === void 0 ? void 0 : error.message;
    finish(error ? new Error(reason || 'SARDUBLOCK_LINK_COMPILER_FAILED') : null, message.result);
  });
  void socket.open().catch(finish);
});

// Link issues the destination handles to the socket that lists them.
const linkLivePort = (socket, target, device, openParams) => {
  let id = 2;
  let closed = false;
  const pending = new Map();
  let openingDeadline = null;
  const closeOnRestore = event => {
    if (event.persisted || !socket.isOpen()) close();
  };
  const close = () => {
    if (closed) return;
    closed = true;
    if (device === 'NanoFirmata') {
      document.removeEventListener('freeze', close);
      document.removeEventListener('resume', closeOnRestore);
      window.removeEventListener('pagehide', close);
      window.removeEventListener('pageshow', closeOnRestore);
    }
    if (openingDeadline !== null) clearTimeout(openingDeadline);
    for (const request of pending.values()) request.finish(new Error('SARDUBLOCK_LINK_DISCONNECTED'));
    socket.close();
  };
  if (device === 'NanoFirmata') {
    openingDeadline = setTimeout(close, 20000);
    document.addEventListener('freeze', close);
    document.addEventListener('resume', closeOnRestore);
    window.addEventListener('pagehide', close);
    window.addEventListener('pageshow', closeOnRestore);
  }
  socket.setOnClose(close);
  socket.setOnError(close);
  socket.setHandleMessage(message => {
    const request = pending.get(message.id);
    if (message.jsonrpc !== '2.0' || !request) return;
    request.finish(message.error && new Error(message.error.message), message.result);
  });
  const send = function send(method) {
    let params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return new Promise((resolve, reject) => {
      if (closed) return reject(new Error('SARDUBLOCK_LINK_DISCONNECTED'));
      const requestId = ++id;
      const finish = (error, result) => {
        clearTimeout(timeout);
        pending.delete(requestId);
        if (error) reject(error);else resolve(result);
      };
      const timeout = setTimeout(close, 20000);
      pending.set(requestId, {
        finish
      });
      try {
        socket.sendMessage({
          jsonrpc: '2.0',
          id: requestId,
          method,
          params
        });
      } catch (error) {
        finish(error);
      }
    });
  };
  const hardware = {
    directSerialOpen() {
      return _asyncToGenerator(function* () {
        if (openingDeadline !== null) clearTimeout(openingDeadline);
        try {
          yield send("open".concat(device, "Serial"), openParams);
        } catch (error) {
          if (device === 'NanoFirmata') close();
          throw error;
        }
        return {
          session: target.selectionId,
          path: null
        };
      })();
    },
    directSerialRead() {
      return _asyncToGenerator(function* () {
        const data = yield send("read".concat(device, "Serial"));
        return data === null ? null : Uint8Array.from(atob(data), byte => byte.charCodeAt(0));
      })();
    },
    directSerialWrite: (_, bytes) => send("write".concat(device, "Serial"), {
      data: btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''))
    }),
    directSerialClose: close
  };
  return {
    port: new _sardu_block_direct_serial__WEBPACK_IMPORTED_MODULE_9__.DirectSerialPort(hardware, _objectSpread({
      address: target.port,
      deviceInstanceId: target.selectionId
    }, device === 'MicrobitLive' ? {
      vid: '0D28',
      pid: '0204'
    } : {
      sharedUsb: false
    })),
    close
  };
};
const microbitLiveStream = (socket, target, openParams) => {
  const {
    port,
    close
  } = linkLivePort(socket, target, 'MicrobitLive', openParams);
  const stream = new _sardu_block_microbit_serial__WEBPACK_IMPORTED_MODULE_10__["default"](port, {
    releasePermission: close
  });
  stream.address = target.port || null;
  stream.deviceId = target.selectionId;
  return stream;
};
const useLinkTarget = _ref => {
  let {
    listMethod,
    listParams = {},
    uploadMethod,
    request,
    familyId,
    chooseTarget,
    beforeUpload,
    compileHex,
    signal,
    reconnectLive,
    connectLive,
    reconnectFirmata,
    connectFirmata,
    prepareFirmata,
    onFirmataPrepared,
    onWriteRequested
  } = _ref;
  return new Promise((resolve, reject) => {
    if (signal !== null && signal !== void 0 && signal.aborted) return resolve(null);
    const socket = new (_sardu_block_link_websocket__WEBPACK_IMPORTED_MODULE_0___default())('COMPILER');
    const uploadController = compileHex ? new AbortController() : null;
    let active = true;
    let responseId = 1;
    let selectedTarget;
    const upload = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(function* (params) {
        yield beforeUpload();
        if (!active) return;
        responseId = 2;
        onWriteRequested === null || onWriteRequested === void 0 || onWriteRequested();
        socket.sendMessage({
          jsonrpc: '2.0',
          id: 2,
          method: uploadMethod,
          params: _objectSpread(_objectSpread(_objectSpread({}, request), params), {}, {
            targetId: selectedTarget.targetId
          })
        });
      });
      return function upload(_x) {
        return _ref2.apply(this, arguments);
      };
    }();
    const finish = function finish(error, result) {
      let keepSocket = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      if (!active) return;
      active = false;
      signal === null || signal === void 0 || signal.removeEventListener('abort', cancel);
      uploadController === null || uploadController === void 0 || uploadController.abort();
      if (!keepSocket) socket.close();
      if (error) reject(error);else resolve(result);
    };
    const cancel = () => finish(null, null);
    signal === null || signal === void 0 || signal.addEventListener('abort', cancel, {
      once: true
    });
    socket.setOnOpen(() => {
      try {
        socket.sendMessage({
          jsonrpc: '2.0',
          id: 1,
          method: listMethod,
          params: listParams
        });
      } catch (error) {
        finish(error);
      }
    });
    socket.setOnClose(() => finish(new Error('SARDUBLOCK_LINK_DISCONNECTED')));
    socket.setOnError(finish);
    socket.setHandleMessage(/*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(function* (message) {
        if (!active || message.jsonrpc !== '2.0') return;
        if (message.method === 'compilerOutput' && message.params) {
          for (const listener of outputListeners) listener(_objectSpread(_objectSpread({}, message.params), {}, {
            familyId
          }));
        }
        if (responseId === null || message.id !== responseId) return;
        responseId = null;
        try {
          if (message.error) {
            const {
              data,
              message: reason
            } = message.error;
            throw new Error(typeof data === 'string' ? data : reason || 'SARDUBLOCK_LINK_COMPILER_FAILED');
          }
          if (message.id === 2) {
            var _message$result, _selectedTarget, _message$result2, _selectedTarget2;
            if (reconnectLive && ((_message$result = message.result) === null || _message$result === void 0 ? void 0 : _message$result.status) === 'transferred' && (_selectedTarget = selectedTarget) !== null && _selectedTarget !== void 0 && _selectedTarget.selectionId) {
              return finish(null, _objectSpread(_objectSpread({}, message.result), {}, {
                liveStream: microbitLiveStream(socket, selectedTarget)
              }), true);
            }
            if (reconnectFirmata && (_message$result2 = message.result) !== null && _message$result2 !== void 0 && _message$result2.firmataBuild && (_selectedTarget2 = selectedTarget) !== null && _selectedTarget2 !== void 0 && _selectedTarget2.selectionId) {
              const serial = linkLivePort(socket, selectedTarget, 'NanoFirmata');
              return finish(null, _objectSpread(_objectSpread({}, message.result), {}, {
                livePort: serial.port,
                closeLivePort: serial.close
              }), true);
            }
            return finish(null, message.result);
          }
          if (message.id === 0) {
            const prepared = message.result;
            if (!(prepared !== null && prepared !== void 0 && prepared.artifactId)) throw new Error('SARDUBLOCK_LINK_INVALID_MESSAGE');
            if (!(yield onFirmataPrepared(prepared))) return finish(null, null);
            if (active) yield upload({
              artifactId: prepared.artifactId
            });
            return;
          }
          const targets = message.result;
          if (!Array.isArray(targets)) throw new Error('SARDUBLOCK_LINK_INVALID_MESSAGE');
          const targetId = yield chooseTarget(targets);
          if (!active) return;
          selectedTarget = targets.find(target => target.targetId === targetId);
          if (!selectedTarget) return finish(null, null);
          if (connectLive) return finish(null, microbitLiveStream(socket, selectedTarget, {
            targetId
          }), true);
          if (connectFirmata) return finish(null, linkLivePort(socket, selectedTarget, 'NanoFirmata', {
            targetId
          }), true);
          if (prepareFirmata) {
            responseId = 0;
            socket.sendMessage({
              jsonrpc: '2.0',
              id: 0,
              method: 'prepareNanoFirmata',
              params: prepareFirmata
            });
            return;
          }
          const compiled = compileHex ? yield compileHex(uploadController.signal) : null;
          if (!active) return;
          yield upload(compiled ? {
            hexBase64: compiled.hexBase64
          } : {});
        } catch (error) {
          finish(error);
        }
      });
      return function (_x2) {
        return _ref3.apply(this, arguments);
      };
    }());
    void socket.open().catch(finish);
  });
};
const outputListeners = new Set();
let activeCompilation;
let microbitHexUpload = false;
let microbitLiveSerial = false;
let microbitPrecompiledLive = false;
let prepareMicrobitFirmwareDownload;
const _compile = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(function* (method, request) {
    if (activeCompilation) throw new Error('SARDUBLOCK_LINK_COMPILER_BUSY');
    const operation = {
      request,
      socket: null
    };
    activeCompilation = operation;
    try {
      return yield requestLink(method, request, output => {
        for (const listener of outputListeners) listener(_objectSpread(_objectSpread({}, output), {}, {
          familyId: request.familyId
        }));
      }, socket => {
        operation.socket = socket;
      });
    } finally {
      activeCompilation = null;
    }
  });
  return function compile(_x3, _x4) {
    return _ref4.apply(this, arguments);
  };
}();
const nanoTargetRequest = selectionId => selectionId ? {
  selectionId
} : {
  discoveryTimeoutMs: (0,_sardu_board_discovery_settings__WEBPACK_IMPORTED_MODULE_7__.getBoardDiscoveryTimeout)()
};
const listNanoTargets = selectionId => {
  const params = nanoTargetRequest(selectionId);
  if (selectionId) return requestLink('listNanoUploadTargets', params);
  return (0,_sardu_block_library_discovery__WEBPACK_IMPORTED_MODULE_8__.shareBackgroundUsbTask)(requestLink, "nano:".concat(params.discoveryTimeoutMs), () => requestLink('listNanoUploadTargets', params));
};
const compiler = {
  supportsBoard: boardId => ['arduino-nano', 'microbit-v1', 'microbit-v2'].includes(boardId),
  compile: request => _compile('compile', request),
  compileMicrobit: request => _compile('compileMicrobit', request),
  compileMicrobitInBrowser(request, uploadSignal) {
    return _asyncToGenerator(function* () {
      if (activeCompilation) throw new Error('SARDUBLOCK_LINK_COMPILER_BUSY');
      const controller = new AbortController();
      const cancel = () => controller.abort();
      if (uploadSignal !== null && uploadSignal !== void 0 && uploadSignal.aborted) cancel();else uploadSignal === null || uploadSignal === void 0 || uploadSignal.addEventListener('abort', cancel, {
        once: true
      });
      activeCompilation = {
        request,
        controller
      };
      try {
        return yield (0,_sardu_block_makecode_browser__WEBPACK_IMPORTED_MODULE_5__.compileMakeCodeInBrowser)(request, controller.signal);
      } finally {
        uploadSignal === null || uploadSignal === void 0 || uploadSignal.removeEventListener('abort', cancel);
        activeCompilation = null;
      }
    })();
  },
  listNanoTargets,
  uploadNanoArtifact: (_ref5, _chooseTarget, beforeUpload) => {
    let {
        selectionId,
        reconnectFirmata
      } = _ref5,
      request = _objectWithoutProperties(_ref5, _excluded);
    return useLinkTarget({
      listMethod: 'listNanoUploadTargets',
      listParams: nanoTargetRequest(selectionId),
      uploadMethod: 'uploadNanoArtifact',
      request,
      familyId: request.familyId,
      beforeUpload,
      reconnectFirmata,
      chooseTarget: targets => {
        if (!targets.length) throw new Error('SARDUBLOCK_LINK_UPLOAD_DEVICE_CHANGED');
        return _chooseTarget(targets);
      }
    });
  },
  uploadMicrobitProgram(program, chooseTarget, beforeUpload) {
    let useBrowserCompiler = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
    let signal = arguments.length > 4 ? arguments[4] : undefined;
    return _asyncToGenerator(function* () {
      const precompiled = program.liveFirmware && microbitPrecompiledLive;
      const compileHex = !precompiled && useBrowserCompiler && microbitHexUpload ? signal => compiler.compileMicrobitInBrowser(program, signal) : null;
      let payload = program;
      if (precompiled) {
        const bytes = new TextEncoder().encode(JSON.stringify(program.files));
        const hash = new Uint8Array(yield crypto.subtle.digest('SHA-256', bytes));
        payload = _objectSpread(_objectSpread({}, program), {}, {
          files: {
            'pxt.json': program.files['pxt.json']
          },
          sourceSha256: Array.from(hash, byte => byte.toString(16).padStart(2, '0')).join('')
        });
        if (prepareMicrobitFirmwareDownload) {
          const plan = yield requestLink('getMicrobitFirmwareDownload', payload);
          if (signal !== null && signal !== void 0 && signal.aborted) return {
            status: 'cancelled'
          };
          if (plan && (yield prepareMicrobitFirmwareDownload(plan))) return {
            status: 'firmwareQueued'
          };
        }
      }
      return useLinkTarget({
        listMethod: 'listMicrobitUploadTargets',
        listParams: program.liveFirmware ? {
          includeLiveSerial: true
        } : undefined,
        uploadMethod: precompiled ? 'uploadMicrobitLiveFirmware' : compileHex ? 'uploadMicrobitHex' : 'uploadMicrobitProgram',
        request: {
          program: payload
        },
        familyId: program.familyId,
        chooseTarget,
        beforeUpload,
        compileHex,
        signal,
        reconnectLive: Boolean(precompiled && microbitLiveSerial && program.liveTransport === 'usb')
      });
    })();
  },
  onOutput(listener) {
    outputListeners.add(listener);
    return () => outputListeners.delete(listener);
  },
  cancelCompilation(boardId, familyId) {
    var _operation$socket;
    const operation = activeCompilation;
    if (!operation || operation.request.boardId !== boardId || operation.request.familyId !== familyId) return false;
    if (operation.controller) {
      operation.controller.abort();
      return true;
    }
    if (!((_operation$socket = operation.socket) !== null && _operation$socket !== void 0 && _operation$socket.isOpen())) return false;
    operation.socket.sendMessage({
      jsonrpc: '2.0',
      id: 2,
      method: 'cancelCompilation'
    });
    return true;
  }
};
const host = {
  readInventory: () => requestLink('readInventory', {}),
  compiler
};
const microbitLiveTargetRequest = {
  includeLiveSerial: true
};
const isMicrobitLiveTarget = target => (target === null || target === void 0 ? void 0 : target.revision) === 2 && target.port && target.selectionId;
const nativeMicrobitCompiler = {
  supportsBoard: boardId => boardId === 'microbit-v1' || boardId === 'microbit-v2',
  compileMicrobitInBrowser: compiler.compileMicrobitInBrowser,
  listMicrobitTargets: () => requestLink('listMicrobitUploadTargets', {}),
  uploadMicrobitProgram: (program, chooseTarget, beforeUpload, useBrowserCompiler, signal) => {
    if (!useBrowserCompiler) throw new Error('SARDUBLOCK_LINK_COMPILER_OPERATION_UNSUPPORTED');
    return compiler.uploadMicrobitProgram(program, chooseTarget, beforeUpload, true, signal);
  },
  onOutput: compiler.onOutput,
  cancelCompilation: compiler.cancelCompilation
};
const nativeMicrobitLiveConnection = {
  listMicrobitLiveTargets: function () {
    var _listMicrobitLiveTargets = _asyncToGenerator(function* () {
      return (yield requestLink('listMicrobitUploadTargets', microbitLiveTargetRequest)).filter(isMicrobitLiveTarget);
    });
    function listMicrobitLiveTargets() {
      return _listMicrobitLiveTargets.apply(this, arguments);
    }
    return listMicrobitLiveTargets;
  }(),
  connectMicrobitLive: (selectionId, signal) => useLinkTarget({
    listMethod: 'listMicrobitUploadTargets',
    listParams: microbitLiveTargetRequest,
    connectLive: true,
    signal,
    chooseTarget: targets => {
      const matches = targets.filter(target => isMicrobitLiveTarget(target) && target.selectionId === selectionId);
      if (matches.length !== 1) throw new Error('SARDUBLOCK_LINK_UPLOAD_DEVICE_CHANGED');
      return matches[0].targetId;
    }
  })
};
const connectNanoFirmata = selectionId => useLinkTarget({
  listMethod: 'listNanoUploadTargets',
  listParams: nanoTargetRequest(selectionId),
  connectFirmata: true,
  chooseTarget: targets => {
    const matches = targets.filter(target => target.selectionId === selectionId);
    if (matches.length !== 1) throw new Error('SARDUBLOCK_LINK_UPLOAD_DEVICE_CHANGED');
    return matches[0].targetId;
  }
});
const linkInterrupted = error => /^SARDUBLOCK_LINK_(?:DISCONNECTED|UNAVAILABLE|TIMEOUT)$/.test(error.message);
const installNanoFirmata = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(function* (recovery, _ref7, chooseTarget, approve, beforeUpload) {
    let {
        selectionId
      } = _ref7,
      prepareFirmata = _objectWithoutProperties(_ref7, _excluded2);
    let prepared;
    let writeRequested = false;
    try {
      return yield useLinkTarget({
        listMethod: 'listNanoUploadTargets',
        listParams: nanoTargetRequest(selectionId),
        uploadMethod: 'uploadNanoArtifact',
        request: {
          familyId: prepareFirmata.familyId
        },
        familyId: prepareFirmata.familyId,
        chooseTarget,
        prepareFirmata,
        reconnectFirmata: true,
        onFirmataPrepared: firmware => {
          prepared = firmware;
          return approve(firmware);
        },
        beforeUpload,
        onWriteRequested: () => {
          writeRequested = true;
        }
      });
    } catch (error) {
      if (!recovery || !writeRequested || !prepared || !linkInterrupted(error)) throw error;
      const {
        artifactId
      } = prepared;
      for (let attempt = 0; attempt < 12; attempt++) {
        var _result, _result2;
        if (attempt) yield new Promise(resolve => setTimeout(resolve, 750));
        let result;
        try {
          result = yield requestLink('getNanoFirmataResult', {
            artifactId,
            selectionId
          });
        } catch (readError) {
          if (!linkInterrupted(readError)) throw error;
          continue;
        }
        if (((_result = result) === null || _result === void 0 ? void 0 : _result.state) === 'failed') throw error;
        if (((_result2 = result) === null || _result2 === void 0 ? void 0 : _result2.state) !== 'verified') continue;
        if (result.firmataVersion !== prepared.version || result.firmataBuild !== prepared.build) throw error;
        try {
          const serial = yield connectNanoFirmata(selectionId);
          return _objectSpread(_objectSpread({}, result), {}, {
            livePort: serial.port,
            closeLivePort: serial.close
          });
        } catch (connectError) {
          if (!linkInterrupted(connectError) && connectError.message !== 'SARDUBLOCK_LINK_COMPILER_BUSY') {
            throw connectError;
          }
        }
      }
      throw error;
    }
  });
  return function installNanoFirmata(_x5, _x6, _x7, _x8, _x9) {
    return _ref6.apply(this, arguments);
  };
}();
let probing;
let registered = false;
const initializeWebLink = () => {
  if ((0,_sardu_desktop_api__WEBPACK_IMPORTED_MODULE_1__["default"])() || registered || typeof WebSocket === 'undefined') return;
  if (probing) return probing;
  probing = requestLink('getVersion', {}).then(version => {
    microbitHexUpload = (version === null || version === void 0 ? void 0 : version.microbitHexUpload) === true;
    microbitLiveSerial = (version === null || version === void 0 ? void 0 : version.microbitLiveSerial) === true;
    microbitPrecompiledLive = (version === null || version === void 0 ? void 0 : version.microbitPrecompiledLive) === true;
    let resourceHost = host;
    if ((version === null || version === void 0 ? void 0 : version.resourceInventory) === false) {
      const nativeNano = version.nativeNano === true;
      const microbitCompiler = microbitHexUpload ? _objectSpread(_objectSpread(_objectSpread({}, nativeMicrobitCompiler), {}, {
        microbitPrecompiledLive
      }, version.microbitLiveConnect ? nativeMicrobitLiveConnection : {}), version.microbitOfflineSelection ? {} : {
        listMicrobitTargets: undefined
      }) : null;
      // The original native Nano protocol did not send a board list.
      const programmingBoards = new Set(Array.isArray(version.nativeArduinoProgrammingBoards) ? version.nativeArduinoProgrammingBoards.filter(boardId => typeof boardId === 'string') : ['arduino-nano']);
      const nativeCompiler = nativeNano ? _objectSpread(_objectSpread(_objectSpread(_objectSpread({}, microbitCompiler), {}, {
        supportsBoard: boardId => programmingBoards.has(boardId) || microbitHexUpload && nativeMicrobitCompiler.supportsBoard(boardId),
        compile: compiler.compile,
        supportsBoardDiscoveryTimeout: version.arduinoDiscoveryTimeout === true,
        programmingTargetsForBoard: boardId => programmingBoards.has(boardId) ? compiler.listNanoTargets : null,
        listNanoTargets: compiler.listNanoTargets,
        uploadNanoArtifact: compiler.uploadNanoArtifact
      }, version.nativeNanoFirmata ? {
        uploadNanoFirmata: function uploadNanoFirmata() {
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          return installNanoFirmata(version.nanoFirmataResult && version.nanoFirmataConnect, ...args);
        }
      } : {}), version.nanoFirmataConnect ? {
        connectNanoFirmata
      } : {}), {}, {
        onOutput: compiler.onOutput,
        cancelCompilation: compiler.cancelCompilation
      }) : microbitCompiler;
      if (!version.arduinoCliDownloads) {
        (0,_sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__.registerResourceCompilerHost)(nativeCompiler);
        return;
      }
      resourceHost = _objectSpread(_objectSpread({}, host), {}, {
        compiler: nativeCompiler
      });
    }
    (0,_sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__.registerResourceCompilerHost)(null);
    if (version !== null && version !== void 0 && version.arduinoCliDownloads) {
      const downloadQueue = (0,_sardu_block_web_download_queue__WEBPACK_IMPORTED_MODULE_3__.createWebDownloadQueue)(requestLink, version);
      prepareMicrobitFirmwareDownload = downloadQueue.prepareFirmware;
      const resourceBoards = (0,_sardu_block_web_download_queue__WEBPACK_IMPORTED_MODULE_3__.linkArduinoResourceBoards)(version);
      const boardByCore = new Map([...resourceBoards].reverse().map(_ref8 => {
        let {
          boardId,
          coreId
        } = _ref8;
        return [coreId, boardId];
      }));
      const downloadableBoardIds = new Set(resourceBoards.map(board => board.boardId));
      const isMakeCode = row => row.group === 'software' && row.id.startsWith('MakeCode ');
      const planForRow = row => {
        if ((row === null || row === void 0 ? void 0 : row.state) !== 'missing' || !row.proposedVersion) return null;
        if (row.group === 'software' && row.id === 'Arduino CLI') return (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__.resourceDownloadPlan)(row, 'arduino-cli');
        if (version.makeCodeDownloads && isMakeCode(row)) return (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__.resourceDownloadPlan)(row, 'makecode');
        if (row.group === 'boards' && row.canDownload && row.firmwareBoardId) {
          return (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__.resourceDownloadPlan)(row, 'board', row.firmwareBoardId);
        }
        if (row.group === 'boards' && boardByCore.has(row.id)) {
          return (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__.resourceDownloadPlan)(row, 'board', boardByCore.get(row.id));
        }
        if (row.group === 'libraries' && (version.nativeArduinoLibraryDownloads || version.arduinoResourceDownloads)) {
          return (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__.resourceDownloadPlan)(row, 'libraries');
        }
        return null;
      };
      const canDownload = row => Boolean(planForRow(row));
      const subscribe = listener => {
        let previous = '[]';
        return downloadQueue.onDownloadQueue(snapshot => {
          const completed = JSON.stringify(snapshot.completedRequests || []);
          if (completed === previous) return;
          previous = completed;
          if (completed !== '[]') listener();
        });
      };
      const hardwareResources = version.hardwareResourceStatus ? {
        getBoardResourceStatus: boardId => requestLink('getBoardResourceStatus', {
          boardId
        }),
        getInstalledLibraries: () => requestLink('getInstalledLibraries', {}),
        onResourceChange: subscribe,
        ensureBoardResources: (boardId, libraries, name, extensions) => resourceBoards.some(board => board.boardId === boardId) && downloadQueue.ensureBoardResources(boardId, libraries, name, extensions),
        ensureLibraries: (libraries, name, extensions) => downloadQueue.ensureLibraries(libraries, name, extensions),
        prepareMakeCode: downloadQueue.prepareMakeCode && ((extensions, arduinoByBoard, _start, name) => downloadQueue.prepareMakeCode(extensions, arduinoByBoard, undefined, name))
      } : version.nativeArduinoCoreDownloads ? _objectSpread(_objectSpread({
        getBoardResourceStatus(boardId) {
          return _asyncToGenerator(function* () {
            const catalog = boardId ? _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.ARDUINO_BOARDS.filter(board => board.id === boardId) : _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.ARDUINO_BOARDS;
            const boards = catalog.map(board => ({
              boardId: board.id,
              coreId: (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_4__.arduinoCoreForBoard)(board)
            })).filter(board => board.coreId && !board.boardId.startsWith('microbit-'));
            if (!boards.length) return [];
            const rows = yield resourceHost.readInventory();
            const cli = rows.find(row => row.id === 'Arduino CLI');
            return boards.flatMap(board => {
              var _resourceHost$compile, _resourceHost$compile2;
              const core = rows.find(row => row.id === board.coreId);
              const downloadable = downloadableBoardIds.has(board.boardId);
              if (!core && !downloadable) return [];
              const resources = [cli, core];
              const missing = resources.filter(row => (row === null || row === void 0 ? void 0 : row.state) === 'missing').map(row => row.id);
              const state = missing.length ? 'missing' : resources.every(row => (row === null || row === void 0 ? void 0 : row.state) === 'installed') ? 'installed' : 'unknown';
              const canEnsureResources = downloadable && resources.every(row => (row === null || row === void 0 ? void 0 : row.state) === 'installed' || canDownload(row));
              const offline = _objectSpread(_objectSpread({
                state
              }, missing.length ? {
                missing
              } : {}), missing.length && canEnsureResources ? {
                download: {
                  software: canDownload(cli),
                  boardPackage: canDownload(core)
                }
              } : {});
              const live = version.nanoFirmataConnect && (_resourceHost$compile = resourceHost.compiler) !== null && _resourceHost$compile !== void 0 && (_resourceHost$compile2 = _resourceHost$compile.programmingTargetsForBoard) !== null && _resourceHost$compile2 !== void 0 && _resourceHost$compile2.call(_resourceHost$compile, board.boardId) ? 'unknown' : 'unsupported';
              return [_objectSpread(_objectSpread(_objectSpread({}, offline), board), {}, {
                coreVersion: core === null || core === void 0 ? void 0 : core.installedVersion,
                offline,
                canEnsureResources,
                live: {
                  state: live
                }
              })];
            });
          })();
        },
        canEnsureBoardResources: boardId => downloadableBoardIds.has(boardId),
        ensureBoardResources: downloadQueue.ensureBoardResources
      }, version.nativeArduinoLibraryDownloads ? {
        getInstalledLibraries: () => requestLink('getInstalledLibraries', {}),
        ensureLibraries: (libraries, name, extensions) => downloadQueue.ensureLibraries(libraries, name, extensions)
      } : {}), {}, {
        onResourceChange: subscribe
      }) : undefined;
      (0,_sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__.registerResourceInventoryHost)(_objectSpread(_objectSpread({}, resourceHost), {}, {
        downloadQueue,
        hardwareResources,
        subscribe,
        readInventory: function () {
          var _readInventory = _asyncToGenerator(function* () {
            return (yield resourceHost.readInventory()).map(row => _objectSpread(_objectSpread({}, row), {}, {
              canDownload: canDownload(row)
            }));
          });
          function readInventory() {
            return _readInventory.apply(this, arguments);
          }
          return readInventory;
        }(),
        download(row) {
          const plan = planForRow(row);
          return plan ? (0,_components_downloader_replay_download_plan__WEBPACK_IMPORTED_MODULE_6__["default"])(downloadQueue, plan) : false;
        }
      }));
    } else (0,_sardu_block_resource_inventory__WEBPACK_IMPORTED_MODULE_2__.registerResourceInventoryHost)(host);
    registered = true;
  }).catch(() => {}).finally(() => {
    probing = null;
  });
  return probing;
};

/***/ }),

/***/ "./src/components/downloader/download-queue-import-dialog.json":
/*!*********************************************************************!*\
  !*** ./src/components/downloader/download-queue-import-dialog.json ***!
  \*********************************************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"options":{"title":"SARDU-Block","defaultId":1,"cancelId":2,"withoutBackdrop":true},"it":{"message":"Esiste già una coda di download. Vuoi sostituirla o aggiungere i download importati?","buttons":["Sostituisci coda","Unisci code","Annulla"]},"en":{"message":"A download queue already exists. Replace it or add the imported downloads?","buttons":["Replace queue","Merge queues","Cancel"]}}');

/***/ })

}]);
//# sourceMappingURL=web-link.f7757d80db36904890a9.js.map
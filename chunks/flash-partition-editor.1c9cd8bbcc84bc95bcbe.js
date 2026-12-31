(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["flash-partition-editor"],{

/***/ "./src/components/arduino-code-panel/flash-partition-editor.jsx":
/*!**********************************************************************!*\
  !*** ./src/components/arduino-code-panel/flash-partition-editor.jsx ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FlashPartitionEditor: () => (/* binding */ FlashPartitionEditor),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _lib_sardu_block_flash_partition_editor_cjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../lib/sardu-block-flash-partition-editor.cjs */ "./src/lib/sardu-block-flash-partition-editor.cjs");
/* harmony import */ var _lib_sardu_block_flash_partition_editor_cjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_flash_partition_editor_cjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/sardu-block-flash-partitions */ "./src/lib/sardu-block-flash-partitions.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.






/** The editor owns its DOM outside React; the effect always disposes it and its listeners. */
const FlashPartitionEditor = _ref => {
  let {
    vm,
    family,
    information,
    intl,
    onClose
  } = _ref;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _window$sarduBlockDes;
    const hardware = (_window$sarduBlockDes = window.sarduBlockDesktop) === null || _window$sarduBlockDes === void 0 ? void 0 : _window$sarduBlockDes.hardware;
    const _text = (key, values) => intl.formatMessage({
      id: 'gui.sardu.boardInfo.' + key
    }, values);
    let editor = null,
      running = false,
      mounted = true;
    const child = vm.getSarduBlockFamilyVM(family.id);
    const unsubscribe = hardware === null || hardware === void 0 ? void 0 : hardware.onOutput(event => {
      var _editor;
      if (!running || event.familyId !== family.id) return;
      const key = event.phase === 'connectingBootloader' ? 'partitionBootConnecting' : event.phase === 'bootloaderReady' ? 'partitionBootReady' : event.phase === 'compiling' ? 'partitionCompiling' : event.phase === 'uploading' ? 'partitionWriting' : event.phase === 'preparing' ? 'partitionChecking' : null;
      if (key) (_editor = editor) === null || _editor === void 0 || _editor.sarduBlockProgress(_text(key));
    });
    _lib_sardu_block_flash_partition_editor_cjs__WEBPACK_IMPORTED_MODULE_1___default()(information, _lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_2__, {
      rootId: 'sarduBlockPartitionEditor',
      preview: false,
      onClose,
      locale: intl.locale,
      text: (key, values) => _text('partitionWindow' + key, values),
      onApply: hardware !== null && hardware !== void 0 && hardware.applyPartitions ? (/*#__PURE__*/function () {
        var _ref2 = _asyncToGenerator(function* (layout) {
          var _child$getSarduBlockP;
          const current = (_child$getSarduBlockP = child.getSarduBlockProjectData()) === null || _child$getSarduBlockP === void 0 ? void 0 : _child$getSarduBlockP.hardwareSelection;
          const port = child.runtime.sarduBlockHardwarePort || child.runtime.sarduBlockSelectedPort;
          if (!current || current.boardId !== family.selection.boardId || !port) throw new Error(_text('partitionUsb'));
          const controller = child.runtime.sarduBlockPartitionController;
          if (!controller) throw new Error(_text('partitionFailed'));
          const releaseReservation = controller.reserve();
          running = true;
          editor.sarduBlockProgress(_text('partitionBusy'));
          let released = false,
            reconnect = false,
            confirmation,
            completed = false;
          try {
            var _ref3;
            const source = information.restoreKind === 'firmata' ? yield controller.firmwareSource(layout) : 'void setup() {}\nvoid loop() {}\n';
            const transport = vm.runtime.sarduBlockFamilies.session(family.id).transport;
            const usage = transport !== null && transport !== void 0 && transport.connected && typeof transport.readHardwareInfo === 'function' ? yield transport.readHardwareInfo(() => running && transport.connected) : null;
            if (usage && usage.values.chipId !== information.values.chipId) throw new Error(_text('partitionFailed'));
            const result = yield hardware.applyPartitions({
              familyId: family.id,
              boardId: current.boardId,
              port,
              source,
              flashLayout: layout,
              deviceName: family.name,
              filesystems: (usage === null || usage === void 0 ? void 0 : usage.values.filesystems) || (!((_ref3 = (usage === null || usage === void 0 ? void 0 : usage.values.partitions) || information.values.partitions) !== null && _ref3 !== void 0 && _ref3.some(part => part.type === 1 && part.subtype === 130)) ? [] : undefined),
              expectedChipId: information.values.chipId,
              restoreKind: information.restoreKind
            }, /*#__PURE__*/_asyncToGenerator(function* () {
              confirmation = yield controller.releasePort(port);
              released = true;
            }), /*#__PURE__*/function () {
              var _ref5 = _asyncToGenerator(function* (question) {
                editor.sarduBlockSuspend(true);
                try {
                  const message = question.kind === 'backup' ? _text(question.usageUnknown ? 'partitionBackupUnknown' : 'partitionBackup', {
                    files: intl.formatNumber(question.files),
                    bytes: intl.formatNumber(question.bytes)
                  }) + '\n\n' + _text('partitionBootFolderHelp') : _text('partitionErase') + '\n\n' + _text(question.restoreKind === 'firmata' ? 'partitionRestoreFirmata' : 'partitionRestoreEmpty');
                  return yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__.showEditorConfirm)(message);
                } finally {
                  var _editor2;
                  (_editor2 = editor) === null || _editor2 === void 0 || _editor2.sarduBlockSuspend(false);
                }
              });
              return function (_x2) {
                return _ref5.apply(this, arguments);
              };
            }());
            completed = result.status === 'uploaded';
            if (completed && result.restoreKind === 'firmata' && result.memory) {
              controller.recordCompilation(result.memory, source);
            }
            const message = _text(completed ? 'partitionDone' : 'partitionCancelled');
            editor.sarduBlockProgress(message);
            controller.writeOutput(message);
            if (result.status === 'uploaded' && result.restoreKind === 'empty') {
              child.setSarduBlockHardwareSelection(_objectSpread(_objectSpread({}, current), {}, {
                mode: 'standalone'
              }));
            } else if (released && information.restoreKind === 'firmata' && current.mode === 'realtime') {
              reconnect = true;
            }
            if (completed) onClose(true);
          } catch (error) {
            console.error('Partition operation failed', error);
            controller.writeOutput(error instanceof Error ? error.message : String(error));
            throw new Error(_text('partitionFailed'));
          } finally {
            running = false;
            releaseReservation();
            if (reconnect && !(completed && confirmation && controller.reconnectWrittenEsp && (yield controller.reconnectWrittenEsp(confirmation, information.values.chipId, layout)))) {
              child.emit('SARDU_BLOCK_CONNECT_REQUESTED');
            }
          }
        });
        return function (_x) {
          return _ref2.apply(this, arguments);
        };
      }()) : undefined
    });
    editor = window.document.getElementById('sarduBlockPartitionEditor');
    const controller = child.runtime.sarduBlockPartitionController;
    if (!Number.isSafeInteger(information.projectBytes) && controller !== null && controller !== void 0 && controller.projectBytes) Promise.resolve().then(() => controller.projectBytes(_lib_sardu_block_flash_partitions__WEBPACK_IMPORTED_MODULE_2__.flashLayoutFromReport({
      incomplete: false,
      values: information.values
    }))).then(bytes => {
      var _editor3;
      if (mounted) (_editor3 = editor) === null || _editor3 === void 0 || _editor3.sarduBlockProjectBytes(bytes);
    }).catch(error => console.warn('Could not read the matching project compilation', error));
    return () => {
      var _editor4;
      mounted = false;
      unsubscribe === null || unsubscribe === void 0 || unsubscribe();
      (_editor4 = editor) === null || _editor4 === void 0 || _editor4.sarduBlockClose();
    };
  }, [vm, family.id, information, intl, onClose]);
  return null;
};
FlashPartitionEditor.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object).isRequired,
  family: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object).isRequired,
  information: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object).isRequired,
  intl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object).isRequired,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FlashPartitionEditor);

/***/ }),

/***/ "./src/lib/sardu-block-flash-partition-editor.cjs":
/*!********************************************************!*\
  !*** ./src/lib/sardu-block-flash-partition-editor.cjs ***!
  \********************************************************/
/***/ ((module) => {

function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
module.exports = function createFlashPartitionEditor(information, layoutTools) {
  var _document$getElementB, _information$draft, _information$draft2, _proposal$find, _proposal$find2, _original$find, _original$find2, _information$values$r, _information$draft3;
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    preview: true
  };
  const rootId = options.rootId || 'sarduBlockPartitionPreview';
  (_document$getElementB = document.getElementById(rootId)) === null || _document$getElementB === void 0 || _document$getElementB.sarduBlockClose();
  const text = function text(key, fallback) {
    let values = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    return options.text ? options.text(key, values) : fallback.replace(/\{(\w+)\}/g, (_, name) => values[name]);
  };
  const total = information.values.flashBytes,
    number = new Intl.NumberFormat(options.locale || 'it-IT'),
    MiB = 1048576;
  const installedLayout = layoutTools.flashLayoutFromReport({
    incomplete: false,
    values: information.values
  });
  const original = installedLayout.partitions.map((p, i) => _objectSpread(_objectSpread({}, p), {}, {
    id: 'part' + i,
    fixed: p.type === 1 && [0, 1, 2, 3, 4].includes(p.subtype)
  }));
  const sorted = [...original].sort((a, b) => a.address - b.address);
  if (sorted.some((p, i) => !Number.isSafeInteger(p.address) || !Number.isSafeInteger(p.bytes) || p.bytes <= 0 || p.address < 0 || p.address + p.bytes > total || i && sorted[i - 1].address + sorted[i - 1].bytes > p.address)) throw Error('Intervalli Flash non validi');
  // Editing the layout does not itself write to the device.
  let proposal = (((_information$draft = information.draft) === null || _information$draft === void 0 ? void 0 : _information$draft.parts) || original).map(p => _objectSpread({}, p)),
    selected = ((_information$draft2 = information.draft) === null || _information$draft2 === void 0 ? void 0 : _information$draft2.selected) || ((_proposal$find = proposal.find(p => p.active)) === null || _proposal$find === void 0 ? void 0 : _proposal$find.id) || ((_proposal$find2 = proposal.find(p => p.type === 0)) === null || _proposal$find2 === void 0 ? void 0 : _proposal$find2.id),
    menuAddress = null;
  const previousFocus = document.activeElement,
    root = document.createElement('div');
  root.id = rootId;
  root.dataset.writesEnabled = String(typeof options.onApply === 'function');
  let busy = false,
    closed = false;
  const measured = value => Number.isSafeInteger(value) && value >= 0;
  const installedBytes = measured(information.values.sketchBytes) ? information.values.sketchBytes : null;
  const installedCapacity = measured(information.values.appPartitionBytes) ? information.values.appPartitionBytes : ((_original$find = original.find(part => part.type === 0 && part.address === information.firmwareAddress)) === null || _original$find === void 0 ? void 0 : _original$find.bytes) || ((_original$find2 = original.find(part => part.active)) === null || _original$find2 === void 0 ? void 0 : _original$find2.bytes) || (original.filter(part => part.type === 0).length === 1 ? original.find(part => part.type === 0).bytes : null);
  let projectBytes = measured(information.projectBytes) ? information.projectBytes : null;
  const restoreBytes = information.restoreKind === 'empty' && measured(information.restoreFirmwareBytes) ? information.restoreFirmwareBytes : installedBytes;
  const requiredBytes = () => Math.max(restoreBytes || 0, projectBytes || 0);
  root.style.fontFamily = getComputedStyle(document.querySelector('[class*=arduino-code-panel_panel]') || document.body).fontFamily;
  root.innerHTML = "<style>\n     #sarduBlockPartitionPreview{position:fixed;inset:0;z-index:999990;background:#0008;display:grid;place-items:center;color:#003366;font-size:1rem}\n     #sarduBlockPartitionPreview *{box-sizing:border-box;font-family:inherit}\n     #sarduBlockPartitionPreview .window{width:min(68rem,94vw);max-height:94vh;background:white;border:2px solid #003366;border-radius:.55rem;overflow:auto;box-shadow:0 .6rem 2rem #0005}\n     #sarduBlockPartitionPreview header{position:sticky;top:0;z-index:2;background:#003366;color:white;display:flex;align-items:center;gap:1rem;padding:.7rem 1.25rem}\n     #sarduBlockPartitionPreview h2{font-size:1.25rem;margin:0;flex:1}\n     #sarduBlockPartitionPreview button{background:#003366;color:white;border:1px solid #003366;border-radius:.3rem;padding:.5rem .8rem;cursor:pointer;font-size:inherit}\n     #sarduBlockPartitionPreview button:hover:not(:disabled){color:#CCCC66}\n     #sarduBlockPartitionPreview button:focus-visible,#sarduBlockPartitionPreview input:focus-visible{outline:2px solid #CCCC66;outline-offset:2px}\n     #sarduBlockPartitionPreview button:disabled{opacity:.6;cursor:default}\n     #sarduBlockPartitionPreview .close{border-color:white;padding:.2rem .5rem;font-size:1.3rem}\n     #sarduBlockPartitionPreview main{padding:.7rem 1.25rem;display:grid;gap:.55rem}\n     #sarduBlockPartitionPreview .intro,#sarduBlockPartitionPreview .line{display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap}\n     #sarduBlockPartitionPreview .muted{color:#46576a;font-size:.9rem}\n     #sarduBlockPartitionPreview .badge{border:1px solid #003366;border-radius:.3rem;padding:.3rem .5rem;font-size:.85rem}\n     #sarduBlockPartitionPreview h3{font-size:1rem;margin:.15rem 0 .4rem}\n     #sarduBlockPartitionPreview fieldset{min-width:0;margin:0;padding:.6rem .75rem .75rem;border:1px solid #003366;border-radius:.35rem}\n     #sarduBlockPartitionPreview legend{padding:0 .4rem;font-weight:bold}\n     #sarduBlockPartitionPreview .bar{position:relative;display:flex;height:3.25rem;border:1px solid #003366;background:#f3f4f5;border-radius:.3rem;overflow:hidden}\n     #sarduBlockPartitionPreview .segment{position:relative;flex:none;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:.35rem .6rem;border-right:1px solid white;overflow:hidden;font-size:.9rem}\n     #sarduBlockPartitionPreview .segment b,#sarduBlockPartitionPreview .segment span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n     #sarduBlockPartitionPreview .app{background:#003366;color:white}\n     #sarduBlockPartitionPreview .app.ota-secondary{background:#485D8B;color:white}\n     #sarduBlockPartitionPreview .data{background:#CCCC66;color:#003366}\n     #sarduBlockPartitionPreview .system{background:#737d88;color:white;padding:0}\n     #sarduBlockPartitionPreview .free{background:repeating-linear-gradient(135deg,#fff,#fff .5rem,#e7ebef .5rem,#e7ebef 1rem);color:#003366}\n     #sarduBlockPartitionPreview .selected{box-shadow:inset 0 0 0 3px #003366}\n     #sarduBlockPartitionPreview .handle{position:absolute;right:0;top:0;bottom:0;width:.65rem;cursor:ew-resize;background:#fff5;touch-action:none}\n     #sarduBlockPartitionPreview .handle:after{content:'\u22EE';position:absolute;top:30%;left:0;color:#003366;background:white;border-radius:.2rem}\n     #sarduBlockPartitionPreview .editor{margin-right:auto;display:flex;align-items:center;flex-wrap:wrap}\n     #sarduBlockPartitionPreview .editor label{display:flex;gap:.5rem;align-items:center}\n     #sarduBlockPartitionPreview .firmwareUsage{display:grid;gap:.35rem;margin-top:.65rem;border-top:1px solid #dde3e9;padding-top:.65rem}\n     #sarduBlockPartitionPreview .firmwareUsage[hidden],#sarduBlockPartitionPreview .firmwareUsage [hidden]{display:none}\n     #sarduBlockPartitionPreview .usageLine{display:flex;flex-wrap:wrap;gap:.35rem}\n     #sarduBlockPartitionPreview input{width:7rem;padding:.4rem;border:1px solid #003366;border-radius:.25rem;color:#003366;font-size:inherit}\n     #sarduBlockPartitionPreview select{max-width:100%;padding:.6rem;border:2px solid #003366;border-radius:.25rem;color:white;background:#003366;font-size:inherit;font-weight:bold;flex:1;min-width:min(100%,20rem)}\n     #sarduBlockPartitionPreview select option{color:#003366;background:white}\n     #sarduBlockPartitionPreview select:hover{color:#CCCC66}\n     #sarduBlockPartitionPreview select:focus-visible{outline:2px solid #CCCC66;outline-offset:2px}\n     #sarduBlockPartitionPreview .schemes{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}\n     #sarduBlockPartitionPreview .actions{display:flex;justify-content:flex-end;align-items:center;gap:.5rem;margin-top:.6rem;flex-wrap:wrap}\n     #sarduBlockPartitionPreview .helpBubble{position:fixed;z-index:9;max-width:min(28rem,90vw);padding:.65rem .8rem;border:1px solid #CCCC66;border-radius:.3rem;background:#003366;color:white;box-shadow:0 .2rem .7rem #0005;white-space:pre-line;pointer-events:none;font-size:.9rem;line-height:1.4}\n     #sarduBlockPartitionPreview table{width:100%;border-collapse:collapse;font-size:.9rem}\n     #sarduBlockPartitionPreview th{text-align:left;background:#edf1f5}\n     #sarduBlockPartitionPreview th,#sarduBlockPartitionPreview td{padding:.4rem .6rem;border-bottom:1px solid #dde3e9}\n     #sarduBlockPartitionPreview td:last-child,#sarduBlockPartitionPreview th:last-child{text-align:right;font-variant-numeric:tabular-nums}\n     #sarduBlockPartitionPreview .notice{border-left:.25rem solid #CCCC66;background:#fafaf0;padding:.45rem .7rem;font-size:.9rem;line-height:1.4}\n     #sarduBlockPartitionPreview footer{display:flex;justify-content:flex-end;gap:.75rem;padding:.65rem 1.25rem;border-top:1px solid #ccd5de}\n     #sarduBlockPartitionPreview .feedback:empty{display:none}\n     #sarduBlockPartitionPreview .context{position:fixed;z-index:5;background:white;border:1px solid #003366;padding:.3rem;box-shadow:0 .2rem .6rem #0004;border-radius:.3rem;display:grid;gap:.25rem}\n     #sarduBlockPartitionPreview .context button{text-align:left}\n    </style><section class=\"window\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"sarduPartitionTitle\">\n     <header><h2 id=\"sarduPartitionTitle\">Partizioni della scheda</h2><button class=\"close\" title=\"Chiudi l\u2019anteprima\" aria-label=\"Chiudi\">\xD7</button></header>\n     <main><div class=\"intro\"><div class=\"total\"></div><span class=\"badge\" title=\"Simulazione grafica: non modifica progetto, firmware o partizioni della scheda.\">Anteprima</span></div>\n     <fieldset><legend>Partizioni</legend><div class=\"bar proposed\"></div><div class=\"actions\"><div class=\"editor\"><label><span class=\"selectedName\"></span><input type=\"number\" min=\"0\" step=\"0.0625\" title=\"Modifica la dimensione della partizione selezionata nella proposta\"></label></div><button class=\"empty\" title=\"Cancella tutte le partizioni\">Reset</button><button class=\"restore\" title=\"Ripristina precedente partizionamento\">Ripristina</button></div></fieldset>\n     <fieldset><legend>Schema di partizionamento</legend><div class=\"schemes\"><select class=\"scheme\" aria-label=\"Schema di partizionamento\" title=\"Scegli una disposizione iniziale della Flash. Puoi poi modificare le dimensioni; la scheda non viene riprogrammata.\"><option value=\"installed\">Schema rilevato sulla scheda</option><option value=\"firmware-data\">Firmware + dati</option><option value=\"ota-data\">Firmware con aggiornamenti OTA + dati</option><option value=\"custom\">Personalizzato</option></select></div></fieldset>\n     <div class=\"notice\" title=\"La proposta non cambia le partizioni installate. Il ripartizionamento richiede un caricamento esplicito e pu\xF2 comportare la perdita dei dati esistenti.\">Le modifiche saranno attive dopo il caricamento sulla scheda.</div>\n     <fieldset><legend>Riepilogo</legend><table><thead><tr><th>Destinazione</th><th>Funzione e vincoli</th><th>Byte</th></tr></thead><tbody></tbody><tfoot><tr><th colspan=\"2\">Totale Flash</th><th class=\"sum\"></th></tr></tfoot></table>\n     <div class=\"muted legend\">* Partizione obbligatoria per lo schema scelto.</div></fieldset>\n     <div class=\"muted feedback\" role=\"status\"></div></main>\n     <footer><button class=\"saveCsv\" title=\"Salva le impostazioni di partizionamento in un file CSV sul PC. Non modifica la scheda.\">Salva CSV</button><button class=\"cancel\" title=\"Chiudi senza applicare le modifiche.\">Annulla</button><button class=\"apply\" disabled title=\"Scrive sulla scheda il nuovo partizionamento e cancella tutti i dati presenti, comprese le impostazioni. Se SPIFFS contiene file, propone prima di salvarli sul PC. Dopo la conferma ripristina Firmata, se riconosciuto, oppure carica un programma vuoto. Richiede uno schema valido e un programma che entri nello spazio assegnato. Non ancora attivo in questa anteprima.\">Applica</button></footer>\n    </section>".replaceAll('#sarduBlockPartitionPreview', '#' + rootId);
  document.body.appendChild(root);
  const $ = selector => root.querySelector(selector),
    bytes = n => number.format(n) + ' byte';
  const usage = document.createElement('div');
  usage.className = 'firmwareUsage';
  const usageRow = (key, fallback, helpKey, helpFallback) => {
    const row = document.createElement('div');
    row.className = 'usageLine';
    row.title = text(helpKey, helpFallback);
    row.tabIndex = 0;
    const label = document.createElement('span'),
      value = document.createElement('strong');
    label.textContent = text(key, fallback);
    row.append(label, value);
    usage.appendChild(row);
    return {
      row,
      value
    };
  };
  const installed = usageRow('InstalledUsage', 'Firmware installato:', 'InstalledUsageHelp', 'Dimensione del programma realmente installato sulla scheda. Non e la dimensione del progetto modificato sul PC.');
  const free = usageRow('CurrentFree', 'Spazio libero attuale:', 'CurrentFreeHelp', 'Spazio libero nella partizione firmware attualmente installata sulla scheda. Non cambia modificando la proposta.');
  const project = usageRow('ProjectUsage', 'Progetto corrente:', 'ProjectUsageHelp', 'Dimensione compilata per il codice e la configurazione correnti. In Live riguarda il firmware, non i blocchi eseguiti sul PC.');
  const missing = usageRow('MissingUsage', 'Spazio mancante nella proposta:', 'MissingUsageHelp', 'Byte da aggiungere alla capacita firmware proposta per contenere il progetto compilato.');
  const note = document.createElement('div');
  note.className = 'muted';
  note.textContent = text('UsageNote', 'Se il progetto richiede piu spazio, qui compariranno la dimensione necessaria e i byte mancanti.');
  usage.appendChild(note);
  root.querySelector('fieldset').appendChild(usage);
  if (!options.preview) {
    $('.badge').remove();
    $('.close').title = 'Chiudi';
    $('.apply').title = $('.apply').title.replace(' Non ancora attivo in questa anteprima.', '');
    $('.notice').textContent = 'Un nuovo partizionamento sarà scritto sulla scheda premendo Applica.';
  }
  $('h2').textContent = text('Title', 'Partizioni · {name}', {
    name: information.name
  });
  if (options.text) {
    for (const [selector, key] of [['.close', 'Close'], ['.restore', 'Restore'], ['.apply', 'Apply'], ['.cancel', 'Cancel'], ['.saveCsv', 'Save'], ['.notice', 'Notice'], ['.legend', 'Legend'], ['.sum', 'Total'], ['option[value=installed]', 'Installed'], ['option[value=firmware-data]', 'FirmwareData'], ['option[value=ota-data]', 'OtaData'], ['option[value=custom]', 'Custom']]) {
      if (selector !== '.close' && selector !== '.sum') $(selector).textContent = text(key, '');
    }
    for (const [selector, key] of [['.close', 'Close'], ['.empty', 'ResetHelp'], ['.apply', 'ApplyHelp'], ['.cancel', 'CancelHelp'], ['.saveCsv', 'SaveHelp']]) $(selector).title = text(key, '');
    $('.close').setAttribute('aria-label', text('Close', ''));
    $('.scheme').setAttribute('aria-label', text('Scheme', ''));
    root.querySelectorAll('legend')[1].textContent = text('Scheme', '');
    root.querySelectorAll('legend')[2].textContent = text('Summary', '');
    root.querySelectorAll('thead th')[0].textContent = text('Destination', '');
    root.querySelectorAll('thead th')[1].textContent = text('Constraints', '');
    root.querySelector('tfoot th').textContent = text('Total', '');
  }
  $('.total').textContent = 'Flash: ' + number.format(total / MiB) + ' MiB (' + bytes(total) + ')';
  $('.sum').textContent = number.format(total);
  if (information.readAt) $('h2').title = options.text ? text('ReadHelp', '', {
    date: new Date(information.readAt).toLocaleString(options.locale),
    chip: information.values.chipId
  }) : 'Lettura salvata: ' + new Date(information.readAt).toLocaleString('it-IT') + '\nChip: ' + information.values.chipId + '\nDati della lettura salvata, non di una connessione Live attuale.';
  const type = p => p.free ? 'free' : p.fixed ? 'system' : p.type === 0 ? 'app' : 'data';
  // The measured ESP32 Firmata persistent reset log uses Preferences/NVS.
  const needsNvs = /^ESP32/.test(information.values.chipModel) && ((_information$values$r = information.values.resetErrors) === null || _information$values$r === void 0 ? void 0 : _information$values$r.persistent) === true;
  const required = function required(p) {
    let parts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : proposal;
    const apps = parts.filter(q => q.type === 0).sort((a, b) => a.address - b.address);
    const slots = apps.filter(q => q.subtype >= 16 && q.subtype <= 31),
      ota = slots.length >= 2;
    return p.type === 0 && (ota ? slots.slice(0, 2) : apps.slice(0, 1)).some(q => q.id === p.id) || p.type === 1 && (p.subtype === 0 && ota || p.subtype === 2 && needsNvs);
  };
  const name = function name(p) {
    let parts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : proposal;
    return (p.free ? text('Free', 'Non assegnato') : p.reserved ? text('Reserved', 'Area riservata') : p.type === 0 ? p.subtype >= 17 && p.subtype <= 31 ? text('Slot', 'Slot OTA {slot}', {
      slot: p.subtype - 16
    }) : text('Firmware', 'Firmware') : text('Data', 'Dati · {label}', {
      label: p.label
    })) + (required(p, parts) ? ' *' : '');
  };
  const purpose = p => {
    if (options.text) return text(p.free ? 'FreeHelp' : p.reserved ? 'ReservedHelp' : p.type === 0 ? p.subtype >= 17 && p.subtype <= 31 ? 'SlotHelp' : 'FirmwareHelp' : p.subtype === 2 ? 'NvsHelp' : p.subtype === 0 ? 'OtaHelp' : p.subtype === 130 ? 'SpiffsHelp' : 'DataHelp', '');
    return p.free ? 'Spazio non assegnato nella tabella delle partizioni.' : p.reserved ? 'Area esterna alle partizioni elencate: non considerata libera.' : p.type === 0 ? p.subtype >= 17 && p.subtype <= 31 ? 'Slot per una versione del firmware ricevuta con aggiornamento OTA. Richiede il supporto OTA nel programma.' : 'Programma eseguibile e relative funzioni. Deve poter contenere il firmware compilato.' : p.subtype === 2 ? 'NVS (Non-Volatile Storage): conserva piccole impostazioni anche dopo lo spegnimento, per esempio configurazioni di rete. Normalmente non servono megabyte: Espressif consiglia da 12 a 64 KiB su ESP32. File grandi vanno nel filesystem, non in questa area.' : p.subtype === 0 ? 'otadata: conserva la scelta dello slot firmware da avviare, per esempio ota_0 oppure ota_1. OTA (Over-The-Air) significa aggiornamento via rete. I firmware sono negli slot, non qui.' : p.subtype === 130 ? 'SPIFFS (SPI Flash File System): organizza file e dati persistenti nella Flash. Filesystem significa sistema di archiviazione dei file. La capacita della partizione non coincide con lo spazio utile o libero.' : 'Partizione dati: funzione da verificare per il target.';
  };
  const constraints = p => {
    if (options.text) return p.reserved ? text('Protected', '') : p.type === 1 && p.subtype === 0 ? text('OtaFixed', '', {
      bytes: bytes(8192)
    }) : p.type === 1 && p.subtype === 2 ? (needsNvs ? text('NvsRequired', '') : '') + text('NvsResize', '') : p.type === 0 ? text(required(p) ? 'Required' : 'Optional', '') : text(p.free ? 'Available' : 'Editable', '');
    return p.reserved ? 'Area tecnica protetta, non considerata libera.' : p.type === 1 && p.subtype === 0 ? 'Dimensione fissa ESP32: ' + bytes(8192) + '. Obbligatoria quando si usano aggiornamenti OTA.' : p.type === 1 && p.subtype === 2 ? (needsNvs ? 'Obbligatoria per le impostazioni e il registro persistente del firmware rilevato. ' : '') + 'Rimodulazione sconsigliata: puo richiedere la cancellazione delle impostazioni. Dimensione non fissa.' : p.type === 0 ? required(p) ? 'Obbligatoria nello schema proposto. Dimensione modificabile.' : 'Slot aggiuntivo facoltativo. Dimensione modificabile.' : p.free ? 'Disponibile per nuove partizioni nella tabella delle partizioni.' : 'Dimensione modificabile.';
  };
  $('.restore').title = text('RestoreHelp', 'Ripristina precedente partizionamento:') + '\n' + original.map(p => {
    const purpose = p.type === 0 ? 'programma' : p.type === 1 && p.subtype === 2 ? 'impostazioni persistenti' : p.type === 1 && p.subtype === 0 ? 'scelta del programma da avviare' : p.type === 1 && p.subtype === 130 ? 'file e dati SPIFFS' : 'area dati';
    return p.label + ': ' + bytes(p.bytes) + ' — ' + (options.text ? text(p.type === 0 ? 'Program' : p.type === 1 && p.subtype === 2 ? 'Settings' : p.type === 1 && p.subtype === 0 ? 'BootChoice' : p.type === 1 && p.subtype === 130 ? 'Files' : 'DataHelp', '') : purpose);
  }).join('\n') + '\n' + text('DraftOnly', 'Annulla le modifiche allo schema nella finestra. Non scrive sulla scheda.');
  const help = document.createElement('div');
  help.className = 'helpBubble';
  help.id = 'sarduPartitionHelp';
  help.role = 'tooltip';
  help.hidden = true;
  root.appendChild(help);
  let helpTarget = null,
    selectOpen = false;
  const hideHelp = () => {
    var _helpTarget;
    help.hidden = true;
    (_helpTarget = helpTarget) === null || _helpTarget === void 0 || _helpTarget.removeAttribute('aria-describedby');
    helpTarget = null;
  };
  const showHelp = target => {
    if (selectOpen || root.querySelector('.context')) return;
    const message = (target === null || target === void 0 ? void 0 : target.getAttribute('data-help')) || (target === null || target === void 0 ? void 0 : target.getAttribute('title'));
    if (!message) return;
    if (target.hasAttribute('title')) {
      target.setAttribute('data-help', message);
      target.removeAttribute('title');
    }
    hideHelp();
    helpTarget = target;
    help.textContent = message;
    help.hidden = false;
    target.setAttribute('aria-describedby', help.id);
    const r = target.getBoundingClientRect(),
      b = help.getBoundingClientRect();
    help.style.left = Math.max(8, Math.min(r.x, innerWidth - b.width - 8)) + 'px';
    help.style.top = Math.max(8, r.bottom + b.height + 8 <= innerHeight ? r.bottom + 8 : r.top - b.height - 8) + 'px';
  };
  root.addEventListener('pointerover', event => {
    const target = event.target.closest('[title],[data-help]');
    if (target && root.contains(target)) showHelp(target);else hideHelp();
  });
  root.addEventListener('pointerout', event => {
    var _helpTarget2;
    if (!((_helpTarget2 = helpTarget) !== null && _helpTarget2 !== void 0 && _helpTarget2.contains(event.relatedTarget))) hideHelp();
  });
  root.addEventListener('focusin', event => showHelp(event.target.closest('[title],[data-help]')));
  root.addEventListener('focusout', hideHelp);
  $('.window').addEventListener('scroll', hideHelp);
  root.addEventListener('pointerdown', event => {
    hideHelp();
    selectOpen = Boolean(event.target.closest('select'));
  }, true);
  $('.scheme').addEventListener('keydown', event => {
    if (['ArrowDown', 'ArrowUp', ' ', 'Enter', 'F4'].includes(event.key)) {
      selectOpen = true;
      hideHelp();
    }
  });
  $('.scheme').addEventListener('change', () => {
    selectOpen = false;
    hideHelp();
  });
  $('.scheme').addEventListener('blur', () => {
    selectOpen = false;
    hideHelp();
  });
  for (const [selector, message] of [['.total', 'Flash: memoria che conserva programma e dati anche a scheda spenta. Non è la RAM usata durante l’esecuzione. Un MiB equivale a 1.048.576 byte.'], ['.proposed', 'Clic destro sullo spazio non assegnato per aggiungere una partizione. Trascina il bordo destro di una partizione per ridimensionarla. Le modifiche saranno attive dopo il caricamento.'], ['.editor label', 'Dimensione riservata alla partizione, espressa in MiB. 1 MiB = 1.048.576 byte. La dimensione non indica quanto spazio è già occupato.'], ['.legend', 'L’asterisco indica una partizione necessaria per lo schema scelto. Non significa automaticamente dimensione fissa. Gli slot OTA aggiuntivi oltre quelli necessari non ricevono l’asterisco.'], ['.sum', 'Capacità fisica della Flash nella lettura utilizzata. Le partizioni e gli spazi fuori dalle partizioni devono rientrare in questo totale.']]) $(selector).title = message;
  $('input').title = 'Dimensione riservata nella proposta. Un MiB equivale a 1.048.576 byte. La dimensione non è lo spazio occupato; le aree protette non sono modificabili in questa anteprima.';
  const headingHelp = ['Nome e destinazione della partizione. L’asterisco indica che è necessaria nello schema scelto.', 'Scopo della partizione e vincoli: dimensione fissa, modificabile oppure rimodulazione sconsigliata.', 'Dimensione esatta riservata alla partizione, espressa in byte. Non indica l’occupazione dei file.'];
  [...root.querySelectorAll('thead th')].forEach((th, i) => {
    th.title = headingHelp[i];
    th.tabIndex = 0;
  });
  if (options.text) {
    for (const [selector, key] of [['.total', 'FlashHelp'], ['.proposed', 'BarHelp'], ['.editor label', 'SizeHelp'], ['input', 'SizeHelp'], ['.legend', 'LegendHelp'], ['.sum', 'TotalHelp'], ['.scheme', 'SchemeHelp'], ['.notice', 'ApplyHelp']]) $(selector).title = text(key, '');
    [...root.querySelectorAll('thead th')].forEach((th, i) => {
      th.title = text(['DestinationHelp', 'ConstraintsHelp', 'BytesHelp'][i], '');
    });
    root.querySelectorAll('legend')[0].textContent = text('Partitions', 'Partizioni');
  }
  const extents = parts => {
    const result = [];
    let cursor = 0;
    const gap = (start, end) => {
      const boundary = information.reservedEnd || sorted[0].address;
      if (start < boundary) {
        const reservedEnd = Math.min(end, boundary);
        result.push({
          id: 'reserved' + start,
          address: start,
          bytes: reservedEnd - start,
          reserved: true,
          fixed: true
        });
        start = reservedEnd;
      }
      if (start < end) result.push({
        id: 'gap' + start,
        address: start,
        bytes: end - start,
        free: true
      });
    };
    for (const p of [...parts].sort((a, b) => a.address - b.address)) {
      if (p.address > cursor) gap(cursor, p.address);
      result.push(p);
      cursor = p.address + p.bytes;
    }
    if (cursor < total) gap(cursor, total);
    return result;
  };
  let context = null;
  const hideMenu = () => {
    var _context;
    (_context = context) === null || _context === void 0 || _context.remove();
    context = null;
  };
  const feedback = text => {
    $('.feedback').textContent = text;
  };
  const resize = (id, requested) => {
    if (busy) return;
    const list = extents(proposal),
      index = list.findIndex(p => p.id === id),
      part = list[index],
      next = list[index + 1];
    if (!part || part.fixed || part.free || next !== null && next !== void 0 && next.fixed) {
      feedback(text('CannotResize', 'Questo bordo non può essere spostato nell’anteprima.'));
      return;
    }
    const step = 65536,
      capacity = part.bytes + ((next === null || next === void 0 ? void 0 : next.bytes) || 0),
      minNext = !next || next.free ? 0 : step;
    const size = Math.max(step, Math.min(capacity - minNext, Math.round(requested / step) * step));
    part.bytes = size;
    if (next && !next.free) {
      next.address = part.address + size;
      next.bytes = capacity - size;
    }
    $('.scheme').value = 'custom';
    feedback('');
    hideHelp();
    render();
  };
  const add = (address, kind) => {
    if (busy) return;
    const gap = extents(proposal).find(p => p.free && p.address === address);
    if (!gap) return;
    const start = Math.ceil(gap.address / 65536) * 65536,
      size = Math.floor((gap.address + gap.bytes - start) / 65536) * 65536;
    if (size < 65536) {
      feedback(text('Insufficient', 'Spazio insufficiente per una partizione nell’anteprima.'));
      return;
    }
    const used = new Set(proposal.filter(p => p.type === 0).map(p => p.subtype));
    const subtype = kind === 'data' ? 130 : Array.from({
      length: 16
    }, (_, i) => 16 + i).find(n => !used.has(n));
    if (subtype === undefined) {
      feedback(text('NoSlots', 'Non sono disponibili altri slot OTA nell’anteprima ESP32.'));
      return;
    }
    let label = kind === 'data' ? 'spiffs' : 'app' + (subtype - 16);
    let suffix = 1;
    while (proposal.some(p => p.label === label)) label = (kind === 'data' ? 'spiffs' : 'app' + (subtype - 16)) + '_' + suffix++;
    const p = {
      id: 'new' + Date.now(),
      address: start,
      bytes: size,
      type: kind === 'data' ? 1 : 0,
      subtype,
      label
    };
    proposal.push(p);
    selected = p.id;
    $('.scheme').value = 'custom';
    hideMenu();
    hideHelp();
    render();
    feedback('');
  };
  const openMenu = (event, address) => {
    event.preventDefault();
    hideHelp();
    hideMenu();
    menuAddress = address;
    context = document.createElement('div');
    context.className = 'context';
    for (const [fallback, kind, key] of [['Aggiungi partizione firmware', 'app', 'AddFirmware'], ['Aggiungi slot OTA successivo', 'ota', 'AddOta'], ['Aggiungi partizione dati SPIFFS', 'data', 'AddSpiffs']]) {
      const label = text(key, fallback),
        button = document.createElement('button');
      button.textContent = label;
      button.setAttribute('data-help', text('AddHelp', '{name} nello spazio non assegnato', {
        name: label
      }));
      button.onclick = () => add(menuAddress, kind);
      context.appendChild(button);
    }
    root.appendChild(context);
    const r = context.getBoundingClientRect();
    context.style.left = Math.max(0, Math.min(event.clientX, innerWidth - r.width)) + 'px';
    context.style.top = Math.max(0, Math.min(event.clientY, innerHeight - r.height)) + 'px';
    context.querySelector('button').focus();
  };
  const updateEditor = part => {
    const label = part ? part.type === 1 && part.subtype === 130 ? 'SPIFFS' : part.type === 0 ? name(part).replace(/ \*$/, '') : part.label || name(part) : '';
    $('.selectedName').textContent = label ? text('Size', 'Dimensione {name} (MiB):', {
      name: label
    }) : text('SizeEmpty', 'Dimensione (MiB):');
    $('.selectedName').title = part ? purpose(part) + '\n' + constraints(part) : text('Select', 'Seleziona una partizione nella barra per modificarne la dimensione.');
    const input = $('input');
    input.disabled = !part || part.fixed || part.free;
    input.value = part ? part.bytes / MiB : '';
    input.onchange = () => resize(selected, Number(input.value) * MiB);
  };
  const draw = (bar, parts, editable) => {
    bar.replaceChildren();
    for (const part of parts) {
      const e = document.createElement('div');
      e.className = 'segment ' + type(part) + (part.type === 0 && part.subtype === 17 ? ' ota-secondary' : '') + (editable && part.id === selected ? ' selected' : '');
      e.style.width = part.bytes / total * 100 + '%';
      e.title = name(part, editable ? proposal : original) + ' · ' + bytes(part.bytes) + '\n' + purpose(part) + '\n' + constraints(part);
      e.tabIndex = 0;
      const b = document.createElement('b'),
        s = document.createElement('span');
      b.textContent = name(part, editable ? proposal : original);
      s.textContent = number.format(part.bytes / MiB) + ' MiB';
      if (part.bytes / total >= .06) e.append(b, s);else e.style.padding = '0';
      if (editable) {
        e.onclick = () => {
          if (busy) return;
          hideMenu();
          hideHelp();
          selected = part.id;
          render();
        };
        if (part.free) {
          e.tabIndex = 0;
          e.setAttribute('role', 'button');
          e.setAttribute('aria-label', text('Add', 'Aggiungi partizione nello spazio non assegnato'));
          e.oncontextmenu = event => openMenu(event, part.address);
          e.onkeydown = event => {
            if (['Enter', ' '].includes(event.key)) {
              const r = e.getBoundingClientRect();
              openMenu({
                preventDefault() {
                  event.preventDefault();
                },
                clientX: r.x,
                clientY: r.bottom
              }, part.address);
            }
          };
        }
        const next = parts[parts.indexOf(part) + 1];
        if (!part.fixed && !part.free && !(next !== null && next !== void 0 && next.fixed)) {
          const h = document.createElement('span');
          h.className = 'handle';
          h.title = text('Drag', 'Trascina per ridimensionare {name}', {
            name: name(part)
          });
          h.onpointerdown = event => {
            if (busy) return;
            event.preventDefault();
            event.stopPropagation();
            hideMenu();
            hideHelp();
            selected = part.id;
            root.dataset.selected = selected;
            updateEditor(part);
            for (const segment of bar.children) segment.classList.remove('selected');
            e.classList.add('selected');
            const start = event.clientX,
              initial = part.bytes,
              width = bar.getBoundingClientRect().width;
            h.setPointerCapture(event.pointerId);
            h.onpointermove = move => {
              h.dataset.requested = String(initial + (move.clientX - start) / width * total);
              e.style.opacity = '.7';
              feedback(text('Release', 'Rilascia per aggiornare la tabella delle partizioni.'));
            };
            const finish = () => {
              const requested = Number(h.dataset.requested || initial);
              h.onpointermove = null;
              h.onpointerup = null;
              h.onpointercancel = null;
              resize(part.id, requested);
            };
            h.onpointerup = finish;
            h.onpointercancel = () => {
              h.onpointermove = null;
              render();
            };
          };
          e.appendChild(h);
        }
      }
      bar.appendChild(e);
    }
  };
  const render = () => {
    const parts = extents(proposal);
    root.dataset.proposal = JSON.stringify(proposal);
    root.dataset.scheme = $('.scheme').value;
    root.dataset.selected = selected || '';
    draw($('.proposed'), parts, true);
    updateEditor(parts.find(p => p.id === selected));
    const selectedPart = parts.find(p => p.id === selected);
    usage.hidden = !selectedPart || selectedPart.type !== 0;
    const unavailable = text('UsageUnavailable', 'Non disponibile');
    installed.value.textContent = installedBytes === null ? unavailable : bytes(installedBytes);
    free.value.textContent = installedBytes !== null && measured(installedCapacity) && installedBytes <= installedCapacity ? bytes(installedCapacity - installedBytes) : unavailable;
    project.value.textContent = projectBytes === null ? text('NeedsCompilation', 'Da compilare') : bytes(projectBytes);
    let missingBytes = 0;
    try {
      if (projectBytes !== null) missingBytes = Math.max(0, projectBytes - layoutTools.firmwarePartitionCapacity({
        target: 'esp32',
        flashBytes: total,
        partitions: proposal
      }));
    } catch (_unused) {}
    missing.row.hidden = missingBytes === 0;
    missing.value.textContent = bytes(missingBytes);
    note.hidden = projectBytes !== null;
    let valid = false,
      changed = false;
    try {
      const layout = layoutTools.validateFlashPartitions({
        target: 'esp32',
        flashBytes: total,
        partitions: proposal
      });
      valid = !needsNvs || proposal.some(p => p.type === 1 && p.subtype === 2 && p.label === 'nvs' && p.bytes >= 12288 && !((p.flags || 0) & 2));
      changed = layoutTools.flashPartitionCsv(layout) !== layoutTools.flashPartitionCsv({
        target: 'esp32',
        flashBytes: total,
        partitions: original
      });
    } catch (_unused2) {}
    valid = valid && !layoutTools.firmwareNeedsLargerPartition({
      target: 'esp32',
      flashBytes: total,
      partitions: proposal
    }, requiredBytes());
    root.dataset.validLayout = String(valid);
    $('.apply').disabled = !valid || !changed || root.dataset.writesEnabled !== 'true' || busy;
    $('.saveCsv').disabled = !valid || busy;
    for (const element of root.querySelectorAll('fieldset,footer .cancel,header .close')) element.disabled = busy;
    $('tbody').replaceChildren();
    for (const part of parts) {
      const row = document.createElement('tr');
      const summary = part.reserved ? 'Area tecnica riservata' : part.free ? 'Spazio non assegnato' : part.type === 0 ? 'Programma firmware' : part.subtype === 2 ? 'Impostazioni persistenti' : part.subtype === 0 ? 'Selezione del firmware di avvio · dimensione fissa' : 'File e dati persistenti';
      const translatedSummary = options.text ? text(part.reserved ? 'Technical' : part.free ? 'Free' : part.type === 0 ? 'Program' : part.subtype === 2 ? 'Settings' : part.subtype === 0 ? 'BootChoice' : 'Files', '') : summary;
      for (const value of [name(part), translatedSummary, number.format(part.bytes)]) {
        const cell = document.createElement('td');
        cell.textContent = value;
        cell.title = purpose(part) + '\n' + constraints(part);
        cell.tabIndex = 0;
        row.appendChild(cell);
      }
      $('tbody').appendChild(row);
    }
  };
  const close = function close() {
    var _options$onClose;
    let notify = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
    if (closed) return;
    closed = true;
    document.removeEventListener('keydown', keydown, true);
    root.remove();
    previousFocus === null || previousFocus === void 0 || previousFocus.focus();
    if (notify) (_options$onClose = options.onClose) === null || _options$onClose === void 0 || _options$onClose.call(options);
  };
  root.sarduBlockClose = () => close(false);
  root.sarduBlockSuspend = value => {
    hideHelp();
    root.style.display = value ? 'none' : 'grid';
  };
  root.sarduBlockProgress = feedback;
  root.sarduBlockProjectBytes = value => {
    if (closed) return;
    projectBytes = measured(value) ? value : null;
    render();
  };
  const keydown = event => {
    if (root.style.display === 'none') return;
    if (event.key === 'Escape') {
      if (busy) return;
      if (selectOpen) {
        selectOpen = false;
        hideHelp();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (context) hideMenu();else close();
    } else if (event.key === 'Tab') {
      const nodes = [...root.querySelectorAll('button:not(:disabled),input:not(:disabled),[tabindex="0"]')],
        first = nodes[0],
        last = nodes.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };
  document.addEventListener('keydown', keydown, true);
  $('.close').onclick = () => {
    if (!busy) close();
  };
  $('.cancel').onclick = () => {
    if (!busy) close();
  };
  $('.apply').onclick = /*#__PURE__*/_asyncToGenerator(function* () {
    if (busy || !options.onApply || $('.apply').disabled) return;
    const layout = layoutTools.validateFlashPartitions({
      target: 'esp32',
      flashBytes: total,
      partitions: proposal
    });
    busy = true;
    hideMenu();
    hideHelp();
    render();
    try {
      yield options.onApply(layout);
    } catch (error) {
      feedback(error.message);
    } finally {
      busy = false;
      if (root.isConnected) render();
    }
  });
  $('.restore').onclick = () => {
    var _proposal$find3, _proposal$find4;
    proposal = original.map(p => _objectSpread({}, p));
    selected = ((_proposal$find3 = proposal.find(p => p.active)) === null || _proposal$find3 === void 0 ? void 0 : _proposal$find3.id) || ((_proposal$find4 = proposal.find(p => p.type === 0)) === null || _proposal$find4 === void 0 ? void 0 : _proposal$find4.id);
    $('.scheme').value = 'installed';
    hideMenu();
    hideHelp();
    render();
    feedback('');
  };
  $('.empty').onclick = () => {
    proposal = [];
    selected = null;
    $('.scheme').value = 'custom';
    hideMenu();
    hideHelp();
    render();
    feedback('');
  };
  $('.scheme').onchange = () => {
    const scheme = $('.scheme').value;
    if (scheme === 'installed') {
      $('.restore').click();
      return;
    }
    if (scheme === 'custom') {
      feedback('');
      return;
    }
    try {
      var _proposal$find5;
      const proposed = layoutTools.proposeFlashPartitions(installedLayout, {
        ota: scheme === 'ota-data',
        firmwareBytes: requiredBytes()
      });
      proposal = proposed.partitions.map((p, i) => _objectSpread(_objectSpread({}, p), {}, {
        id: 'preset' + i,
        fixed: p.type === 1 && [0, 1, 2, 3, 4].includes(p.subtype)
      }));
      selected = (_proposal$find5 = proposal.find(p => p.type === 0)) === null || _proposal$find5 === void 0 ? void 0 : _proposal$find5.id;
      hideMenu();
      hideHelp();
      render();
      feedback('');
    } catch (error) {
      feedback(text('Unavailable', 'Schema non disponibile per i dati letti: {error}', {
        error: error.message
      }));
      $('.scheme').value = 'custom';
    }
  };
  $('.saveCsv').onclick = () => {
    try {
      const layout = layoutTools.validateFlashPartitions({
        target: 'esp32',
        flashBytes: total,
        partitions: proposal
      });
      if (layoutTools.firmwareNeedsLargerPartition(layout, requiredBytes())) {
        feedback(text('TooSmall', 'Lo spazio firmware proposto non contiene il programma rilevato.'));
        return;
      }
      const anchor = document.createElement('a');
      anchor.download = layoutTools.flashPartitionFileName(information.name);
      anchor.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(layoutTools.flashPartitionCsv(layout));
      anchor.click();
    } catch (error) {
      feedback(text('SaveFailed', 'Salvataggio non disponibile: {error}', {
        error: error.message
      }));
    }
  };
  $('.scheme').value = ((_information$draft3 = information.draft) === null || _information$draft3 === void 0 ? void 0 : _information$draft3.scheme) || information.initialScheme || 'installed';
  if (!information.draft) $('.scheme').onchange();
  render();
  $('.window').tabIndex = -1;
  $('.window').focus();
  return {
    status: 'PREVIEW',
    name: information.name,
    flashBytes: total,
    partitionsRead: original.length,
    writesEnabled: false,
    dialog: $('.window').getBoundingClientRect().toJSON(),
    viewport: {
      width: innerWidth,
      height: innerHeight
    }
  };
};

/***/ })

}]);
//# sourceMappingURL=flash-partition-editor.1c9cd8bbcc84bc95bcbe.js.map
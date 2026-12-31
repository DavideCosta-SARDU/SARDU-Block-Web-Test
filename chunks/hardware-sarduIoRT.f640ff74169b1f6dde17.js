"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduIoRT"],{

/***/ "./src/lib/sardu-block-iort-extension.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-iort-extension.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ IoRTExtension),
/* harmony export */   getIoRTErrorMessage: () => (/* reexport safe */ _sardu_block_iort_messages__WEBPACK_IMPORTED_MODULE_2__.getIoRTErrorMessage),
/* harmony export */   ioRTMessages: () => (/* reexport safe */ _sardu_block_iort_messages__WEBPACK_IMPORTED_MODULE_2__.ioRTMessages)
/* harmony export */ });
/* harmony import */ var _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
/* harmony import */ var _sardu_block_device_name__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-device-name */ "./src/lib/sardu-block-device-name.js");
/* harmony import */ var _sardu_block_iort_messages__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-iort-messages */ "./src/lib/sardu-block-iort-messages.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





// The ordinary VM executes child blocks; IoRT supplies only identity and received data.
class IoRTExtension {
  constructor(runtime) {
    let formatMessage = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : descriptor => descriptor.default;
    let remove = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    this.runtime = runtime;
    this.formatMessage = formatMessage;
    this.remove = remove;
  }
  getInfo() {
    var _project$families, _project$hardwareSele, _project$hardwareSele2, _project$hardwareSele3, _project$hardwareSele4, _project$hardwareSele5;
    const text = key => this.formatMessage({
      id: "sarduIoRT.".concat(key),
      default: _sardu_block_iort_messages__WEBPACK_IMPORTED_MODULE_2__.ioRTMessages.en["sarduIoRT.".concat(key)]
    });
    const project = this.runtime.sarduBlockIoRT.getProject();
    const enabled = (0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.ioRTEnabled)(project);
    const hideBlocks = !enabled || !(0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.canEnableIoRT)(project) || !(0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.supportsIoRTFamily)(project === null || project === void 0 || (_project$families = project.families) === null || _project$families === void 0 ? void 0 : _project$families.find(family => family.id === project.activeFamilyId));
    return {
      id: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.IORT_EXTENSION_ID,
      name: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.IORT_DISPLAY_NAME,
      blocks: [{
        opcode: 'robotId',
        blockType: 'reporter',
        hideFromPalette: true,
        text: text('robotId'),
        disableMonitor: true,
        tooltip: text('robotId.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT_NAME'
          }
        }
      }, {
        opcode: 'whenReceive',
        blockType: 'hat',
        hideFromPalette: hideBlocks,
        text: text('whenReceive'),
        tooltip: text('whenReceive.tooltip'),
        isEdgeActivated: false,
        shouldRestartExistingThreads: false,
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          }
        }
      }, {
        opcode: 'sendTo',
        blockType: 'conditional',
        branchCount: 1,
        hideFromPalette: hideBlocks,
        text: text('sendTo'),
        tooltip: text('sendTo.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          }
        }
      }, {
        opcode: 'wifiConnect',
        blockType: 'command',
        hideFromPalette: true,
        text: text('wifiConnect'),
        tooltip: text('wifiConnect.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          },
          NETWORK: {
            type: 'string',
            defaultValue: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.IORT_DISPLAY_NAME
          },
          KEY: {
            type: 'string',
            defaultValue: ''
          }
        }
      }, {
        opcode: 'wifiConnectConfigured',
        blockType: 'command',
        hideFromPalette: hideBlocks || ((_project$hardwareSele = project.hardwareSelection) === null || _project$hardwareSele === void 0 ? void 0 : _project$hardwareSele.mode) === 'realtime',
        text: text('wifiConnectConfigured'),
        tooltip: text('wifiConnectConfigured.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          }
        }
      }, {
        opcode: 'configureWifi',
        blockType: 'command',
        hideFromPalette: hideBlocks || ((_project$hardwareSele2 = project.hardwareSelection) === null || _project$hardwareSele2 === void 0 ? void 0 : _project$hardwareSele2.mode) === 'realtime',
        text: text('configureWifi'),
        tooltip: text('configureWifi.tooltip'),
        arguments: {
          NETWORK: {
            type: 'string',
            defaultValue: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.IORT_DISPLAY_NAME
          },
          KEY: {
            type: 'string',
            defaultValue: ''
          }
        }
      }, {
        opcode: 'bluetoothLEConnect',
        blockType: 'command',
        hideFromPalette: hideBlocks || ((_project$hardwareSele3 = project.hardwareSelection) === null || _project$hardwareSele3 === void 0 ? void 0 : _project$hardwareSele3.mode) === 'realtime',
        text: text('bluetoothLEConnect'),
        tooltip: text('bluetoothLEConnect.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          }
        }
      }, {
        opcode: 'bluetoothConnect',
        blockType: 'command',
        hideFromPalette: true,
        text: text('bluetoothConnect'),
        tooltip: text('bluetoothConnect.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          },
          PIN: {
            type: 'string',
            defaultValue: ''
          }
        }
      }, {
        opcode: 'bluetoothClassicConnect',
        blockType: 'command',
        hideFromPalette: hideBlocks || ((_project$hardwareSele4 = project.hardwareSelection) === null || _project$hardwareSele4 === void 0 ? void 0 : _project$hardwareSele4.mode) === 'realtime',
        text: text('bluetoothClassicConnect'),
        tooltip: text('bluetoothClassicConnect.tooltip'),
        arguments: {
          ROBOT: {
            type: 'string',
            menu: 'ROBOT'
          }
        }
      }, {
        opcode: 'configureBluetoothPassword',
        blockType: 'command',
        hideFromPalette: hideBlocks || ((_project$hardwareSele5 = project.hardwareSelection) === null || _project$hardwareSele5 === void 0 ? void 0 : _project$hardwareSele5.mode) === 'realtime',
        text: text('configureBluetoothPassword'),
        tooltip: text('configureBluetoothPassword.tooltip'),
        arguments: {
          PASSWORD: {
            type: 'string',
            defaultValue: '1234'
          }
        }
      }].filter(_ref => {
        let {
          opcode
        } = _ref;
        return !['wifiConnect', 'bluetoothConnect'].includes(opcode);
      }),
      menus: {
        ROBOT_NAME: {
          acceptReporters: false,
          items: 'robots'
        },
        ROBOT: {
          acceptReporters: true,
          items: 'robots'
        }
      }
    };
  }
  robots() {
    var _this$runtime$sarduBl;
    const families = (((_this$runtime$sarduBl = this.runtime.sarduBlockIoRT.getProject()) === null || _this$runtime$sarduBl === void 0 ? void 0 : _this$runtime$sarduBl.families) || []).filter(_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_0__.supportsIoRTFamily);
    return families.length ? families.map(family => {
      var _this$runtime$sarduBl2;
      return {
        text: (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_1__.familyDeviceDisplayName)(family, (_this$runtime$sarduBl2 = this.runtime.sarduBlockFamilies) === null || _this$runtime$sarduBl2 === void 0 ? void 0 : _this$runtime$sarduBl2.session(family.id)),
        value: family.id
      };
    }) : [{
      text: this.formatMessage({
        id: 'sarduIoRT.noRobot',
        default: _sardu_block_iort_messages__WEBPACK_IMPORTED_MODULE_2__.ioRTMessages.en['sarduIoRT.noRobot']
      }),
      value: ''
    }];
  }
  robotId(args) {
    return this.runtime.sarduBlockIoRT.family(String(args.ROBOT)).id;
  }
  whenReceive(args, util) {
    return this.runtime.sarduBlockIoRT.whenReceive(args.ROBOT, util);
  }
  bluetoothConnect() {
    // The autonomous compiler configures the board radio. Live routes already
    // belong to the connected family transports and need no second connection.
  }
  bluetoothClassicConnect() {
    this.bluetoothConnect();
  }
  configureBluetoothPassword() {
    // The autonomous compiler reads this declaration from the destination startup.
  }
  sendTo(args, util) {
    return this.runtime.sarduBlockIoRT.live.sendCommands(String(args.ROBOT), util);
  }
  bluetoothLEConnect() {
    // The same compiler-owned connection lifecycle applies to Bluetooth LE.
  }
  wifiConnect() {
    // The autonomous firmware configures the connection.
  }
  wifiConnectConfigured() {
    this.wifiConnect();
  }
  configureWifi() {
    // The autonomous compiler reads these credentials from the destination startup.
  }
}

/***/ }),

/***/ "./src/lib/sardu-block-iort-live.js":
/*!******************************************!*\
  !*** ./src/lib/sardu-block-iort-live.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ IoRTLive)
/* harmony export */ });
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_block_iort_program__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-iort-program */ "./src/lib/sardu-block-iort-program.js");
/* harmony import */ var _sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-iort-data */ "./src/lib/sardu-block-iort-data.js");
/* harmony import */ var _sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-shared-subscription */ "./src/lib/sardu-block-shared-subscription.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





/** Live uses the existing VM to evaluate sensor arguments and the existing module to read them. */
class IoRTLive {
  constructor(vm) {
    let {
      schedule = true
    } = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    this.vm = vm;
    this.service = vm.runtime.sarduBlockIoRT;
    this.schedule = schedule;
    this.running = false;
    this.frame = null;
    this.nextRead = 0;
    this.groups = [];
    this.tasks = new WeakMap();
    this.receivers = new WeakMap();
    this.commandBranches = new WeakMap();
    this.errors = new Map();
    this.unsubscribe = [(0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__.subscribeSharedEvent)(vm, 'PROJECT_START', () => this.start()), (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__.subscribeSharedEvent)(vm.runtime, 'PROJECT_STOP_ALL', () => this.stop()), (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__.subscribeSharedEvent)(vm, 'SARDU_BLOCK_PROJECT_LOADING', loading => {
      if (loading) this.stop();
    }), (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_3__.subscribeSharedEvent)(vm, 'SARDU_BLOCK_HARDWARE_CHANGED', () => {
      if (!vm.getSarduBlockIoRTEnabled()) this.stop();
    })];
    this.step = now => {
      this.frame = null;
      this.poll(now);
      if (this.running) this.frame = requestAnimationFrame(this.step);
    };
  }
  start() {
    this.stop();
    if (!this.vm.getSarduBlockIoRTEnabled()) return;
    this.running = true;
    this.nextRead = 0;
    if (this.schedule) this.frame = requestAnimationFrame(this.step);
  }
  stop() {
    this.running = false;
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
    for (const group of this.groups) this.cancelGroup(group);
    for (const thread of [...(this.vm.runtime.threads || [])]) {
      if (this.receivers.has(thread)) this.vm.runtime._stopThread(thread);
    }
    this.groups = [];
    this.tasks = new WeakMap();
    this.receivers = new WeakMap();
    this.commandBranches = new WeakMap();
    this.errors.clear();
  }
  cancelGroup(group) {
    for (const task of group.tasks) {
      if (task.thread) this.tasks.delete(task.thread);
      if (task.thread && this.vm.runtime.isActiveThread(task.thread)) this.vm.runtime._stopThread(task.thread);
    }
  }
  definition(familyId, block) {
    var _this$vm$sarduBlockPr;
    const split = block.opcode.indexOf('_');
    const extension = (_this$vm$sarduBlockPr = this.vm.sarduBlockProof.hardwareExtensions[block.opcode.slice(0, split)]) === null || _this$vm$sarduBlockPr === void 0 ? void 0 : _this$vm$sarduBlockPr.forFamily(familyId);
    return extension === null || extension === void 0 ? void 0 : extension.getInfo().blocks.find(info => info.opcode === block.opcode.slice(split + 1));
  }
  sendCommands(destination, util) {
    const {
      thread,
      target
    } = util;
    const block = target.blocks.getBlock(thread.peekStack());
    const source = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(block);
    if (!source || source === destination) throw new Error('SARDUBLOCK_IORT_INVALID_COMMAND');
    const registry = this.vm.runtime.sarduBlockFamilies;
    const sessions = [source, destination].map(id => {
      const family = this.service.family(id);
      if (family.selection.mode !== 'realtime') throw new Error('SARDUBLOCK_IORT_AUTONOMOUS_DATA_UNSUPPORTED');
      const transport = registry.session(id).transport;
      if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
      return {
        id,
        transport
      };
    });
    const commands = new Set();
    for (let id = (_block$inputs = block.inputs) === null || _block$inputs === void 0 || (_block$inputs = _block$inputs.SUBSTACK) === null || _block$inputs === void 0 ? void 0 : _block$inputs.block; id;) {
      var _block$inputs, _this$definition;
      const command = target.blocks.getBlock(id);
      if (!command || commands.has(id) || (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(command) !== destination || ((_this$definition = this.definition(destination, command)) === null || _this$definition === void 0 ? void 0 : _this$definition.blockType) !== 'command') {
        throw new Error('SARDUBLOCK_IORT_INVALID_COMMAND');
      }
      commands.add(id);
      id = command.next;
    }
    if (!commands.size) return;
    this.commandBranches.set(thread, {
      sessions,
      commands,
      epoch: this.service.epoch
    });
    util.startBranch(1, false);
  }
  validateCommand(thread, blockId) {
    const branch = this.commandBranches.get(thread);
    if (!(branch !== null && branch !== void 0 && branch.commands.has(blockId))) return;
    const registry = this.vm.runtime.sarduBlockFamilies;
    if (branch.epoch !== this.service.epoch || branch.sessions.some(_ref => {
      let {
        id,
        transport
      } = _ref;
      return !transport.connected || registry.session(id).transport !== transport;
    })) {
      throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
    }
  }
  plan() {
    const groups = (0,_sardu_block_iort_program__WEBPACK_IMPORTED_MODULE_1__.planIoRTDataSources)({
      targets: this.vm.runtime.targets,
      families: this.service.getProject().families,
      definition: (familyId, block) => this.definition(familyId, block),
      variableValue: (target, id) => {
        var _target$lookupVariabl;
        return (_target$lookupVariabl = target.lookupVariableById(id)) === null || _target$lookupVariabl === void 0 ? void 0 : _target$lookupVariabl.value;
      },
      acceptsSender: sender => {
        const family = this.vm.runtime.sarduBlockFamilies.family(sender);
        const transport = this.vm.runtime.sarduBlockFamilies.session(sender).transport;
        return family.selection.mode === 'realtime' && (transport === null || transport === void 0 ? void 0 : transport.connected) && !this.service.channels.has(sender);
      }
    });
    return groups.map(group => {
      const transport = this.vm.runtime.sarduBlockFamilies.session(group.sender).transport;
      return _objectSpread(_objectSpread({}, group), {}, {
        transport,
        tasks: []
      });
    });
  }
  capture(familyId, componentId, opcode, args, util, value) {
    const task = this.tasks.get(util === null || util === void 0 ? void 0 : util.thread);
    if (!task || familyId !== task.group.sender || opcode !== task.block.opcode || componentId !== (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockComponentId)(task.block)) return value;
    const parameters = _objectSpread({}, args);
    delete parameters.mutation;
    const call = (task.call || 0) + 1;
    task.call = call;
    const accept = result => {
      if (task.call !== call) return result;
      if (!task.group.transport.connected || this.vm.runtime.sarduBlockFamilies.session(familyId).transport !== task.group.transport) {
        throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
      }
      if (this.definition(familyId, task.block).blockType === 'Boolean' && typeof result !== 'boolean') {
        throw new Error('SARDUBLOCK_IORT_INVALID_DATA');
      }
      task.result = (0,_sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_2__.copyIoRTData)({
        source: {
          familyId,
          componentId,
          opcode,
          arguments: parameters
        },
        value: result
      }, familyId, {
        local: true
      });
      return result;
    };
    const failed = error => {
      task.error = error;
      throw error;
    };
    if (value && typeof value.then === 'function') {
      return value.catch(error => {
        if ((0,_sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_2__.isIoRTUltrasonicNoEcho)(opcode, error)) return -1;
        throw error;
      }).then(accept).catch(failed);
    }
    try {
      return accept(value);
    } catch (error) {
      return failed(error);
    }
  }
  launch(group) {
    group.epoch = this.service.epoch;
    if (!group.sources.size) {
      // A hat without sensor conditions can still receive real board data.
      const block = {
        opcode: 'sarduBoard_millis'
      };
      (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.setBlockFamilyId)(block, group.sender);
      const task = {
        group,
        result: null,
        error: null,
        thread: null,
        pending: true
      };
      group.tasks.push(task);
      (0,_sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_2__.readIoRTData)(this.vm, block, {}).then(value => {
        task.result = value;
      }, error => {
        task.error = error;
      }).then(() => {
        task.pending = false;
      });
    }
    for (const source of group.sources.values()) {
      const task = _objectSpread(_objectSpread({}, source), {}, {
        group,
        result: null,
        error: null
      });
      task.thread = this.vm.runtime._pushThread(source.block.id, source.target, {
        stackClick: false
      });
      this.tasks.set(task.thread, task);
      group.tasks.push(task);
    }
  }
  poll(now) {
    if (!this.running || !this.vm.getSarduBlockIoRTEnabled()) return;
    const families = new Set(this.service.getProject().families.map(family => family.id));
    for (const thread of [...(this.vm.runtime.threads || [])]) {
      const group = this.receivers.get(thread);
      if (group && !this.available(group, families)) this.vm.runtime._stopThread(thread);
    }
    this.groups = this.groups.filter(group => {
      var _group$tasks$find;
      if (!this.available(group, families)) {
        this.cancelGroup(group);
        return false;
      }
      if (group.tasks.some(task => task.pending || task.thread && this.vm.runtime.isActiveThread(task.thread))) return true;
      const error = ((_group$tasks$find = group.tasks.find(task => task.error)) === null || _group$tasks$find === void 0 ? void 0 : _group$tasks$find.error) || group.tasks.some(task => !task.result) && new Error('SARDUBLOCK_IORT_DATA_UNAVAILABLE');
      const key = "".concat(group.receiver, ":").concat(group.sender);
      if (error) {
        if (this.errors.get(key) !== error.message) this.vm.emit('SARDU_BLOCK_IORT_ERROR', error);
        this.errors.set(key, error.message);
        return false;
      }
      this.errors.delete(key);
      const threads = this.service.receive(group.receiver, group.sender, group.tasks.map(task => task.result), {
        local: true
      });
      for (const thread of threads) {
        if (!this.receivers.has(thread)) this.receivers.set(thread, group);
      }
      return false;
    });
    if (this.groups.length || now < this.nextRead) return;
    this.nextRead = now + 500;
    try {
      this.groups = this.plan();
      this.errors.delete('plan');
    } catch (error) {
      if (this.errors.get('plan') !== error.message) this.vm.emit('SARDU_BLOCK_IORT_ERROR', error);
      this.errors.set('plan', error.message);
      return;
    }
    for (const group of this.groups) this.launch(group);
  }
  available(group, families) {
    return group.epoch === this.service.epoch && group.transport.connected && families.has(group.sender) && families.has(group.receiver) && this.vm.runtime.sarduBlockFamilies.session(group.sender).transport === group.transport;
  }
  dispose() {
    this.stop();
    this.unsubscribe.forEach(unsubscribe => unsubscribe());
  }
}

/***/ }),

/***/ "./src/lib/sardu-block-iort-module.js":
/*!********************************************!*\
  !*** ./src/lib/sardu-block-iort-module.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ createIoRTModule)
/* harmony export */ });
/* harmony import */ var _sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
/* harmony import */ var _sardu_block_iort_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-iort-runtime */ "./src/lib/sardu-block-iort-runtime.js");
/* harmony import */ var _sardu_block_iort_live__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-iort-live */ "./src/lib/sardu-block-iort-live.js");
/* harmony import */ var _sardu_block_iort_extension__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-iort-extension */ "./src/lib/sardu-block-iort-extension.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





function createIoRTModule(vm, intl) {
  const ioRT = (0,_sardu_block_iort_runtime__WEBPACK_IMPORTED_MODULE_2__.installIoRTRuntime)(vm);
  ioRT.live = new _sardu_block_iort_live__WEBPACK_IMPORTED_MODULE_3__["default"](vm);
  const quit = vm.quit;
  vm.quit = function () {
    ioRT.live.dispose();
    ioRT.dispose();
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return quit.apply(this, args);
  };
  const format = descriptor => intl.formatMessage({
    id: descriptor.id,
    defaultMessage: descriptor.default
  });
  const extension = new _sardu_block_iort_extension__WEBPACK_IMPORTED_MODULE_4__["default"](vm.runtime, format, /*#__PURE__*/_asyncToGenerator(function* () {
    const stage = vm.runtime.getTargetForStage();
    const showBlocksInUse = () => (0,_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.showAlert)(format({
      id: 'sarduIoRT.blocksInUse',
      default: 'Remove the IoRT blocks from every sprite and the Stage before removing the extension.'
    }));
    if ((0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.hasIoRTBlocks)(vm.runtime.targets)) return showBlocksInUse();
    if (!(yield (0,_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_0__.confirmRemoval)(intl, _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.IORT_DISPLAY_NAME, intl.formatMessage({
      id: 'gui.sardu.removal.iort',
      defaultMessage: 'IoRT will be removed from the project and its blocks will disappear from the palette.'
    })))) return;
    if (vm.runtime.getTargetForStage() !== stage || !vm.getSarduBlockIoRTEnabled()) return;
    try {
      vm.setSarduBlockIoRTEnabled(false);
    } catch (error) {
      if (error.message !== 'SARDUBLOCK_IORT_BLOCKS_IN_USE') throw error;
      yield showBlocksInUse();
    }
  }));
  extension.forFamily = () => extension;
  return extension;
}

/***/ }),

/***/ "./src/lib/sardu-block-iort-runtime.js":
/*!*********************************************!*\
  !*** ./src/lib/sardu-block-iort-runtime.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ IoRTRuntime),
/* harmony export */   installIoRTRuntime: () => (/* binding */ installIoRTRuntime)
/* harmony export */ });
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
/* harmony import */ var _sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-shared-subscription */ "./src/lib/sardu-block-shared-subscription.js");
/* harmony import */ var _sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-iort-data */ "./src/lib/sardu-block-iort-data.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





/** Route existing module data independently of robot behavior and transport. */
class IoRTRuntime {
  constructor(runtime, getProject) {
    this.runtime = runtime;
    this.getProject = getProject;
    this.channels = new Map();
    this.contexts = new WeakMap();
    this.incoming = null;
    this.epoch = 0;
    this.stopped = false;
  }
  family(id) {
    var _this$getProject;
    const family = (_this$getProject = this.getProject()) === null || _this$getProject === void 0 ? void 0 : _this$getProject.families.find(item => item.id === id);
    if (!family) throw new Error('SARDUBLOCK_IORT_UNKNOWN_ROBOT');
    if (!(0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.supportsIoRTFamily)(family)) throw new Error('SARDUBLOCK_IORT_BOARD_UNSUPPORTED');
    return family;
  }

  // A channel belongs to one verified device session, never to a board model.
  bind(familyId, channel) {
    this.family(familyId);
    if (this.channels.has(familyId)) throw new Error('SARDUBLOCK_IORT_CHANNEL_IN_USE');
    const binding = {
      channel,
      unsubscribe: null
    };
    this.channels.set(familyId, binding);
    try {
      binding.unsubscribe = channel.subscribe((senderId, sample) => {
        if (this.channels.get(familyId) === binding) this.receive(familyId, senderId, sample);
      });
    } catch (error) {
      this.channels.delete(familyId);
      throw error;
    }
    return () => {
      if (this.channels.get(familyId) !== binding) return;
      this.channels.delete(familyId);
      binding.unsubscribe();
    };
  }
  send(senderId, receiverId, sample) {
    this.family(senderId);
    this.family(receiverId);
    const binding = this.channels.get(senderId);
    if (!binding) throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
    return binding.channel.send(receiverId, (0,_sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_3__.copyIoRTPayload)(sample, senderId));
  }
  receive(receiverId, senderId, sample, options) {
    if (this.stopped) return [];
    this.family(receiverId);
    this.family(senderId);
    const message = Object.freeze({
      receiverId,
      senderId,
      data: (0,_sardu_block_iort_data__WEBPACK_IMPORTED_MODULE_3__.copyIoRTPayload)(sample, senderId, options)
    });
    const previous = this.incoming;
    this.incoming = message;
    try {
      // The hat predicate selects the receiver and sender; child blocks own behavior.
      const threads = this.runtime.startHats(_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.IORT_RECEIVE);
      for (const thread of threads) {
        if (!this.contexts.has(thread)) this.contexts.set(thread, message);
      }
      return threads;
    } finally {
      this.incoming = previous;
    }
  }
  whenReceive(senderId, util) {
    const message = this.contexts.get(util.thread) || this.incoming;
    if (!message || String(senderId) !== message.senderId) return false;
    const root = util.target.blocks.getBlock(util.thread.topBlock);
    if ((0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(root) !== message.receiverId) return false;
    this.contexts.set(util.thread, message);
    return true;
  }
  receivedData(util) {
    const message = this.contexts.get(util.thread);
    if (!message) throw new Error('SARDUBLOCK_IORT_DATA_UNAVAILABLE');
    return message.data;
  }
  readData(familyId, componentId, opcode, blockArguments, thread) {
    var _this$contexts$get;
    const data = (_this$contexts$get = this.contexts.get(thread)) === null || _this$contexts$get === void 0 ? void 0 : _this$contexts$get.data;
    const samples = (Array.isArray(data) ? data : data ? [data] : []).filter(sample => sample.source.familyId === familyId);
    if (!samples.length) return null;
    const parameters = Object.keys(blockArguments).filter(key => key !== 'mutation');
    const sample = samples.find(_ref => {
      let {
        source
      } = _ref;
      return source.componentId === componentId && source.opcode === opcode && parameters.length === Object.keys(source.arguments).length && parameters.every(key => String(blockArguments[key]) === String(source.arguments[key]));
    });
    if (!sample) throw new Error('SARDUBLOCK_IORT_DATA_UNAVAILABLE');
    return sample;
  }
  clear() {
    this.epoch++;
    this.contexts = new WeakMap();
    this.incoming = null;
  }
  stop() {
    this.stopped = true;
    this.clear();
  }
  unbind(familyId) {
    const binding = this.channels.get(familyId);
    if (!binding) return;
    this.channels.delete(familyId);
    binding.unsubscribe();
  }
  dispose() {
    var _this$live;
    (_this$live = this.live) === null || _this$live === void 0 || _this$live.stop();
    const bindings = [...this.channels.values()];
    this.channels.clear();
    this.clear();
    for (const binding of bindings) binding.unsubscribe();
  }
}
const installIoRTRuntime = vm => {
  if (vm.runtime.sarduBlockIoRT) return vm.runtime.sarduBlockIoRT;
  const service = new IoRTRuntime(vm.runtime, () => vm.runtime.sarduBlock);
  let loading = false;
  const restoreForBlocks = () => {
    if (!loading && !vm.getSarduBlockIoRTEnabled() && (0,_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.hasIoRTBlocks)(vm.runtime.targets || [])) {
      vm.setSarduBlockIoRTEnabled(true);
    }
  };
  (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__.subscribeSharedEvent)(vm, 'PROJECT_CHANGED', restoreForBlocks);
  (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__.subscribeSharedEvent)(vm.runtime, 'PROJECT_STOP_ALL', () => service.stop());
  (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__.subscribeSharedEvent)(vm, 'PROJECT_START', () => {
    service.stopped = false;
  });
  (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__.subscribeSharedEvent)(vm, 'SARDU_BLOCK_PROJECT_LOADING', value => {
    loading = value;
    if (loading) service.dispose();else restoreForBlocks();
  });
  (0,_sardu_block_shared_subscription__WEBPACK_IMPORTED_MODULE_2__.subscribeSharedEvent)(vm, 'SARDU_BLOCK_HARDWARE_CHANGED', () => {
    if (!vm.getSarduBlockIoRTEnabled()) {
      service.dispose();
      return;
    }
    const ids = new Set(vm.runtime.sarduBlock.families.map(family => family.id));
    for (const id of service.channels.keys()) {
      if (!ids.has(id)) service.unbind(id);
    }
  });
  vm.runtime.sarduBlockIoRT = service;
  return service;
};

/***/ })

}]);
//# sourceMappingURL=hardware-sarduIoRT.f640ff74169b1f6dde17.js.map
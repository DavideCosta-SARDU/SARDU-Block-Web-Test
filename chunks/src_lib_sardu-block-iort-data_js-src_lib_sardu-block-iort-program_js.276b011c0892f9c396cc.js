"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["src_lib_sardu-block-iort-data_js-src_lib_sardu-block-iort-program_js"],{

/***/ "./src/lib/sardu-block-dht-data.js":
/*!*****************************************!*\
  !*** ./src/lib/sardu-block-dht-data.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DHT_CONFIGURE: () => (/* binding */ DHT_CONFIGURE),
/* harmony export */   DHT_READ_HUMIDITY: () => (/* binding */ DHT_READ_HUMIDITY),
/* harmony export */   DHT_READ_TEMPERATURE: () => (/* binding */ DHT_READ_TEMPERATURE),
/* harmony export */   createDhtIoRTReader: () => (/* binding */ createDhtIoRTReader),
/* harmony export */   dhtStartupFields: () => (/* binding */ dhtStartupFields)
/* harmony export */ });
/* harmony import */ var _sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-component-startup */ "./src/lib/sardu-block-component-startup.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const DHT_CONFIGURE = 'sarduSensors_dhtConfigure';
const DHT_READ_TEMPERATURE = 'sarduSensors_dhtReadTemperature';
const DHT_READ_HUMIDITY = 'sarduSensors_dhtReadHumidity';
const dhtStartupFields = (targets, sensor, startupOpcode) => (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__.componentStartupFields)(targets, sensor, startupOpcode, DHT_CONFIGURE, {
  MODEL: ['DHT_MODEL', 'MODEL'],
  PIN: ['DIGITAL_PIN', 'PIN']
}, {
  missing: 'SARDUBLOCK_DHT_CONFIGURE_AT_STARTUP',
  invalid: 'SARDUBLOCK_DHT_INVALID_CONFIGURATION'
});
const createDhtIoRTReader = (_ref, symbol, resolvePin) => {
  let {
    model,
    pin,
    humidity
  } = _ref;
  if (model !== 'DHT11' && model !== 'DHT22') throw new Error('SARDUBLOCK_IORT_INVALID_DHT_MODEL');
  const modelNumber = model === 'DHT11' ? 11 : 22;
  const dataPin = resolvePin(pin, 'outputPins');
  return {
    valueType: 'number',
    cppType: 'int32_t',
    requiredModules: ['dht'],
    minimumIntervalMs: 2000,
    captureKey: "dht:".concat(modelNumber, ":").concat(dataPin),
    declaration: "SarduBlockDhtReader ".concat(symbol, "(").concat(modelNumber, ", ").concat(dataPin, ", ").concat(Boolean(humidity), ");"),
    request: (client, now) => "".concat(symbol, ".request(").concat(client, ", ").concat(now, ")"),
    accept: reply => "".concat(symbol, ".accept(").concat(reply, ")"),
    readValue: value => "".concat(symbol, ".readValue(").concat(value, ")"),
    invalidate: "".concat(symbol, ".invalidate();"),
    sourceFiles: protocol => [{
      name: 'SarduBlockDhtReader.h',
      source: "#pragma once\n#include <math.h>\n#include <string.h>\nclass SarduBlockDhtReader {\n  uint8_t model, pin;\n  bool humidity;\n  int32_t reading = 0;\n  bool valid = false;\npublic:\n  SarduBlockDhtReader(uint8_t sensorModel, uint8_t dataPin, bool readHumidity)\n    : model(sensorModel), pin(dataPin), humidity(readHumidity) {}\n  void invalidate() { valid = false; }\n  bool request(SarduBlockFirmataClient &client, uint32_t now) {\n    invalidate();\n    const uint8_t args[] = {model, pin};\n    return client.request(".concat(protocol.peripheral.operations.dht, ", args, sizeof(args), now);\n  }\n  bool accept(const SarduBlockFirmataClient::Reply &reply) {\n    invalidate();\n    if (reply.operation != ").concat(protocol.peripheral.operations.dht, " || reply.status || reply.length != 8) return false;\n    float value;\n    memcpy(&value, reply.data + (humidity ? sizeof(value) : 0), sizeof(value));\n    if (!isfinite(value) || (humidity ? (value < 0 || value > 100) : (value < -40 || value > 80))) return false;\n    reading = (int32_t)value; valid = true; return true;\n  }\n  bool readValue(int32_t &value) const {\n    if (!valid) return false;\n    value = reading; return true;\n  }\n};\n")
    }]
  };
};

/***/ }),

/***/ "./src/lib/sardu-block-iort-data.js":
/*!******************************************!*\
  !*** ./src/lib/sardu-block-iort-data.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   copyIoRTData: () => (/* binding */ copyIoRTData),
/* harmony export */   copyIoRTPayload: () => (/* binding */ copyIoRTPayload),
/* harmony export */   isIoRTUltrasonicNoEcho: () => (/* binding */ isIoRTUltrasonicNoEcho),
/* harmony export */   readIoRTData: () => (/* binding */ readIoRTData),
/* harmony export */   resolveIoRTDataModule: () => (/* binding */ resolveIoRTDataModule),
/* harmony export */   sendIoRTData: () => (/* binding */ sendIoRTData)
/* harmony export */ });
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_board_groups__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-board-groups */ "./src/lib/sardu-board-groups.js");
/* harmony import */ var _sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-ultrasonic-data */ "./src/lib/sardu-block-ultrasonic-data.js");
/* harmony import */ var _sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-dht-data */ "./src/lib/sardu-block-dht-data.js");
/* harmony import */ var _sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-basic-peripherals */ "./src/lib/sardu-block-basic-peripherals.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const scalar = value => typeof value === 'boolean' || typeof value === 'string' || typeof value === 'number' && Number.isFinite(value);
const ultrasonicOpcodes = new Set([_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_2__.ULTRASONIC_DISTANCE, 'sarduSensors_ultrasonicDistance', 'sarduBoard_microbitHandDistance']);
const ultrasonicNoEchoText = '-';
const isIoRTUltrasonicNoEcho = (opcode, error) => ultrasonicOpcodes.has(opcode) && (error === null || error === void 0 ? void 0 : error.code) === 'peripheralError' && error.status === 3;

// Copy at the transport boundary so later reads cannot change a running event.
const copyIoRTData = function copyIoRTData(sample, senderId) {
  var _sample$source;
  let {
    local = false
  } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  if (!sample || !scalar(sample.value) || ((_sample$source = sample.source) === null || _sample$source === void 0 ? void 0 : _sample$source.familyId) !== senderId || typeof sample.source.opcode !== 'string' || !sample.source.arguments) {
    throw new Error('SARDUBLOCK_IORT_INVALID_DATA');
  }
  let value = sample.value;
  if (ultrasonicOpcodes.has(sample.source.opcode)) {
    if (local && value === -1) value = ultrasonicNoEchoText;
    if (!(Number.isSafeInteger(value) && value >= 0) && !(local && value === ultrasonicNoEchoText)) {
      throw new Error('SARDUBLOCK_IORT_INVALID_DATA');
    }
  }
  return Object.freeze({
    source: Object.freeze(_objectSpread(_objectSpread({}, sample.source), {}, {
      arguments: Object.freeze(_objectSpread({}, sample.source.arguments))
    })),
    value
  });
};
const copyIoRTPayload = (data, senderId, options) => {
  if (!Array.isArray(data)) return copyIoRTData(data, senderId, options);
  if (!data.length) throw new Error('SARDUBLOCK_IORT_INVALID_DATA');
  return Object.freeze(data.map(sample => copyIoRTData(sample, senderId, options)));
};

// Share module and component validation between Live reads and autonomous compilation.
const resolveIoRTDataModule = (vm, block) => {
  var _vm$sarduBlockProof$h;
  const familyId = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(block);
  const family = vm.runtime.sarduBlockFamilies.family(familyId);
  const separator = block.opcode.indexOf('_');
  const extensionId = block.opcode.slice(0, separator);
  const opcode = block.opcode.slice(separator + 1);
  const extension = (_vm$sarduBlockProof$h = vm.sarduBlockProof.hardwareExtensions[extensionId]) === null || _vm$sarduBlockProof$h === void 0 ? void 0 : _vm$sarduBlockProof$h.forFamily(familyId);
  const definition = extension === null || extension === void 0 ? void 0 : extension.getInfo().blocks.find(info => info.opcode === opcode);
  if (!definition || definition.hideFromPalette || !['reporter', 'Boolean'].includes(definition.blockType)) {
    throw new Error('SARDUBLOCK_IORT_DATA_UNAVAILABLE');
  }
  const componentId = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockComponentId)(block);
  const models = (0,_sardu_board_groups__WEBPACK_IMPORTED_MODULE_1__.getSarduBlockComponentModels)(block.opcode);
  if (models.length && !family.components.some(component => component.id === componentId && models.includes(component.componentId))) throw new Error('SARDUBLOCK_IORT_UNKNOWN_COMPONENT');
  return {
    familyId,
    family,
    componentId,
    extension,
    opcode,
    definition
  };
};

// Read the existing module, with its own conversion, units and device ownership.
const readIoRTData = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(function* (vm, block, blockArguments, util) {
    const familyId = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(block);
    const family = vm.runtime.sarduBlockFamilies.family(familyId);
    const transport = vm.runtime.sarduBlockFamilies.session(familyId).transport;
    if (family.selection.mode !== 'realtime' || !(transport !== null && transport !== void 0 && transport.connected)) {
      throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
    }
    const {
      componentId,
      extension,
      opcode,
      definition
    } = resolveIoRTDataModule(vm, block);
    const args = _objectSpread(_objectSpread({}, blockArguments), {}, {
      mutation: block.mutation
    });
    const value = yield [_sardu_block_ultrasonic_data__WEBPACK_IMPORTED_MODULE_2__.ULTRASONIC_DISTANCE, _sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_3__.DHT_READ_TEMPERATURE, _sardu_block_dht_data__WEBPACK_IMPORTED_MODULE_3__.DHT_READ_HUMIDITY, _sardu_block_basic_peripherals__WEBPACK_IMPORTED_MODULE_4__.BUTTON_READ].includes(block.opcode) ? extension[opcode](args, util, block) : extension[opcode](args, util);
    // Disconnection during the read invalidates its result; it is never a fresh zero.
    if (!transport.connected || vm.runtime.sarduBlockFamilies.session(familyId).transport !== transport) {
      throw new Error('SARDUBLOCK_IORT_NOT_CONNECTED');
    }
    if (definition.blockType === 'Boolean' && typeof value !== 'boolean') {
      throw new Error('SARDUBLOCK_IORT_INVALID_DATA');
    }
    const parameters = _objectSpread({}, blockArguments);
    delete parameters.mutation;
    return copyIoRTData({
      source: {
        familyId,
        componentId,
        opcode: block.opcode,
        arguments: parameters
      },
      value
    }, familyId);
  });
  return function readIoRTData(_x, _x2, _x3, _x4) {
    return _ref.apply(this, arguments);
  };
}();
const sendIoRTData = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(function* (vm, receiverId, block, blockArguments, util) {
    const service = vm.runtime.sarduBlockIoRT;
    const epoch = service.epoch;
    const sample = yield readIoRTData(vm, block, blockArguments, util);
    if (epoch !== service.epoch) throw new Error('SARDUBLOCK_IORT_CANCELLED');
    return service.send(sample.source.familyId, receiverId, sample);
  });
  return function sendIoRTData(_x5, _x6, _x7, _x8, _x9) {
    return _ref2.apply(this, arguments);
  };
}();

/***/ }),

/***/ "./src/lib/sardu-block-iort-program.js":
/*!*********************************************!*\
  !*** ./src/lib/sardu-block-iort-program.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ordinaryIoRTTargets: () => (/* binding */ ordinaryIoRTTargets),
/* harmony export */   planIoRTDataSources: () => (/* binding */ planIoRTDataSources)
/* harmony export */ });
/* harmony import */ var _sardu_block_families__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-families */ "./src/lib/sardu-block-families.js");
/* harmony import */ var _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.


const targetBlocks = target => target.blocks._blocks || target.blocks;

// Reuse the same graph separation for every autonomous backend.
const ordinaryIoRTTargets = targets => targets.map(target => {
  const blocks = _objectSpread({}, targetBlocks(target));
  const pending = Object.values(blocks).filter(block => block.opcode === _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.IORT_RECEIVE).map(block => block.id);
  while (pending.length) {
    const id = pending.pop();
    const block = blocks[id];
    if (!block) continue;
    pending.push(block.next, ...Object.values(block.inputs || {}).map(input => input.block));
    delete blocks[id];
  }
  return {
    blocks
  };
});
const senderValue = (target, block, variableValue) => {
  var _block$fields, _block$inputs;
  if ((_block$fields = block.fields) !== null && _block$fields !== void 0 && _block$fields.ROBOT) return String(block.fields.ROBOT.value);
  const input = targetBlocks(target)[(_block$inputs = block.inputs) === null || _block$inputs === void 0 || (_block$inputs = _block$inputs.ROBOT) === null || _block$inputs === void 0 ? void 0 : _block$inputs.block];
  if ((input === null || input === void 0 ? void 0 : input.opcode) === 'sarduBoard_robotId') return (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(input) || '';
  if ((input === null || input === void 0 ? void 0 : input.opcode) === 'sarduIoRT_robotId' || (input === null || input === void 0 ? void 0 : input.opcode) === 'sarduIoRT_menu_ROBOT') {
    var _input$fields$ROBOT;
    return String(((_input$fields$ROBOT = input.fields.ROBOT) === null || _input$fields$ROBOT === void 0 ? void 0 : _input$fields$ROBOT.value) || '');
  }
  if ((input === null || input === void 0 ? void 0 : input.opcode) === 'data_variable') {
    return String(variableValue(target, input.fields.VARIABLE.id) || '');
  }
  return '';
};

// Read the same block graph for Live and autonomous compilation; never access hardware here.
const planIoRTDataSources = _ref => {
  let {
    targets,
    families,
    definition,
    variableValue = () => null,
    acceptsSender = () => true
  } = _ref;
  const groups = new Map();
  const familyIds = new Set(families.map(family => family.id));
  const compatibleIds = new Set(families.filter(_sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.supportsIoRTFamily).map(family => family.id));
  for (const [targetIndex, target] of targets.entries()) {
    const blocks = targetBlocks(target);
    for (const hat of Object.values(blocks)) {
      if (hat.opcode !== _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_1__.IORT_RECEIVE || !hat.topLevel) continue;
      const receiver = (0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(hat);
      const sender = senderValue(target, hat, variableValue);
      if (!familyIds.has(receiver) || !familyIds.has(sender)) continue;
      if (!compatibleIds.has(receiver) || !compatibleIds.has(sender)) {
        throw new Error('SARDUBLOCK_IORT_BOARD_UNSUPPORTED');
      }
      if (!acceptsSender(sender)) continue;
      const key = "".concat(receiver, ":").concat(sender);
      if (!groups.has(key)) groups.set(key, {
        receiver,
        sender,
        hats: [],
        sources: new Map()
      });
      const group = groups.get(key);
      group.hats.push({
        target,
        block: hat
      });
      const pending = [hat.next];
      const seen = new Set();
      while (pending.length) {
        const id = pending.pop();
        const block = id && blocks[id];
        if (!block || seen.has(id)) continue;
        seen.add(id);
        pending.push(block.next, ...Object.values(block.inputs || {}).map(input => input.block));
        if ((0,_sardu_block_families__WEBPACK_IMPORTED_MODULE_0__.getBlockFamilyId)(block) !== sender || block.opcode.startsWith('sarduIoRT_') || block.opcode === 'sarduBoard_robotId') continue;
        const info = definition(sender, block);
        if (info && !info.hideFromPalette && ['reporter', 'Boolean'].includes(info.blockType)) {
          var _target$id;
          // Target identity matters: block IDs can coincide in different sprites.
          group.sources.set("".concat((_target$id = target.id) !== null && _target$id !== void 0 ? _target$id : targetIndex, ":").concat(id), {
            target,
            block
          });
        }
      }
    }
  }
  return [...groups.values()];
};

/***/ })

}]);
//# sourceMappingURL=src_lib_sardu-block-iort-data_js-src_lib_sardu-block-iort-program_js.276b011c0892f9c396cc.js.map
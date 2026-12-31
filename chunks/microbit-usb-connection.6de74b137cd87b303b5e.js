"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["microbit-usb-connection"],{

/***/ "./src/lib/sardu-block-microbit-usb-connection.js":
/*!********************************************************!*\
  !*** ./src/lib/sardu-block-microbit-usb-connection.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   USB_LIVE_BLOCKS: () => (/* binding */ USB_LIVE_BLOCKS),
/* harmony export */   "default": () => (/* binding */ createUSBConnection),
/* harmony export */   usbBlockSupported: () => (/* reexport safe */ _sardu_block_microbit_usb_peripheral__WEBPACK_IMPORTED_MODULE_0__.usbBlockSupported)
/* harmony export */ });
/* harmony import */ var _sardu_block_microbit_usb_peripheral__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-microbit-usb-peripheral */ "./src/lib/sardu-block-microbit-usb-peripheral.js");
/* harmony import */ var _sardu_block_microbit_block_contract__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-microbit-block-contract */ "./src/lib/sardu-block-microbit-block-contract.js");
/* harmony import */ var _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-microbit-native-profile */ "./src/lib/sardu-block-microbit-native-profile.js");
/* harmony import */ var _sardu_block_microbit_usb_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-microbit-usb-common */ "./src/lib/sardu-block-microbit-usb-common.js");
/* harmony import */ var _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/usb/runtime.cjs */ "./open-modules/firmware/microbit/usb/runtime.cjs");
/* harmony import */ var _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/device-name.cjs */ "./open-modules/firmware/microbit/device-name.cjs");
/* harmony import */ var _open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/memory.cjs */ "./open-modules/firmware/microbit/memory.cjs");
/* harmony import */ var _open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/usb/external-uart.cjs */ "./open-modules/firmware/microbit/usb/external-uart.cjs");
/* harmony import */ var _open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/usb/peripheral-io.cjs */ "./open-modules/firmware/microbit/usb/peripheral-io.cjs");
/* harmony import */ var _open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _sardu_block_device_name__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./sardu-block-device-name */ "./src/lib/sardu-block-device-name.js");
/* harmony import */ var _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sardu-block-microbit-firmware-metadata */ "./src/lib/sardu-block-microbit-firmware-metadata.js");
/* harmony import */ var _sardu_block_microbit_identity__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./sardu-block-microbit-identity */ "./src/lib/sardu-block-microbit-identity.js");
/* harmony import */ var _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./sardu-block-uhandbit-motion */ "./src/lib/sardu-block-uhandbit-motion.js");
/* harmony import */ var _sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./sardu-block-hardware-catalog */ "./src/lib/sardu-block-hardware-catalog.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.















const USB_LIVE_BLOCKS = new Set([..._sardu_block_microbit_usb_peripheral__WEBPACK_IMPORTED_MODULE_0__.USB_BASE_BLOCKS, ...Object.keys(_sardu_block_microbit_block_contract__WEBPACK_IMPORTED_MODULE_1__.MICROBIT_MORE_CONTRACT)]);

/** Negotiate on the confirmed stream; legacy protocol 1 retains its original subset. */
function createUSBConnection(_ref) {
  let {
    stream,
    revision,
    fault,
    closeStream,
    runtime = null,
    requestFirmware = null,
    profile = null
  } = _ref;
  const framePrefix = (profile === null || profile === void 0 ? void 0 : profile.prefix) || 'SARDUBLOCKTEST';
  const firmware = (profile === null || profile === void 0 ? void 0 : profile.firmware) || 'sardu-block-usb';
  const compact = (profile === null || profile === void 0 ? void 0 : profile.compact) === true;
  const requestTimeout = (profile === null || profile === void 0 ? void 0 : profile.requestTimeoutMilliseconds) || 2000;
  let closed = false,
    verified = false,
    releasing = false,
    disconnecting = null,
    receivingEvents = false;
  let counter = 0,
    buffer = '',
    timer = null;
  let tail = Promise.resolve(),
    sample = null,
    commandGeneration = 0,
    pollingGeneration = 0;
  let deviceSerial = null,
    stopping = null,
    boardSessionActive = false;
  let nameIdentity = null;
  const decoder = new TextDecoder(),
    encoder = new TextEncoder(),
    pending = new Map();
  const cancelled = () => Object.assign(new Error('SARDUBLOCK_MICROBIT_CONNECTION_CANCELLED'), {
    code: 'CANCELLED'
  });
  const check = () => {
    if (closed) throw cancelled();
  };
  const close = () => {
    if (closed) return;
    closed = true;
    verified = false;
    receivingEvents = false;
    ++commandGeneration;
    ++pollingGeneration;
    clearTimeout(timer);
    transport.clearCommonEvents();
    peripheral._clearEvents();
    for (const item of pending.values()) {
      clearTimeout(item.timer);
      item.reject(cancelled());
    }
    pending.clear();
    buffer = '';
  };
  const receive = bytes => {
    if (closed) return;
    buffer += decoder.decode(bytes, {
      stream: true
    });
    let index;
    while ((index = buffer.indexOf('\n')) >= 0) {
      const fields = buffer.slice(0, index).trim().split('|');
      buffer = buffer.slice(index + 1);
      if (fields[0] !== framePrefix) continue;
      if (fields[1] === '0' && fields[2] === 'FAULT') {
        fault(new Error(fields[3] === 'RESOURCE' ? 'SARDUBLOCK_MICROBIT_USB_COMMAND_RESOURCE' : fields[3] === 'ARGUMENT' ? 'SARDUBLOCK_MICROBIT_USB_INVALID_ARGUMENT' : 'SARDUBLOCK_MICROBIT_USB_EVENT_OVERFLOW'));
        continue;
      }
      if (fields[1] === '0' && fields[2] === 'EVENT') {
        if (!receivingEvents || runtime && runtime.sarduBlockLiveTransport !== transport) continue;
        try {
          peripheral._receiveEvent(fields[3], Number(fields[4]), fields.slice(5));
          transport.dispatchMicrobitEvent(fields[3], fields.slice(5));
        } catch (error) {
          fault(error);
        }
        continue;
      }
      const item = pending.get(Number(fields[1]));
      if (!item) continue;
      pending.delete(Number(fields[1]));
      clearTimeout(item.timer);
      if (fields[2] === 'ERR' && fields[3] === item.command) {
        item.reject(new Error("SARDUBLOCK_MICROBIT_USB_COMMAND_".concat(fields[4] || 'ERROR')));
      } else if (fields[2] !== 'OK' || fields[3] !== item.command) {
        item.reject(new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE'));
      } else item.resolve(fields.slice(4));
    }
    if (buffer.length > 8192) {
      fault(new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE'));
    }
  };
  const _request = function request(command) {
    let generation = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
    let timeoutMilliseconds = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : requestTimeout;
    if (compact && !profile.commands.includes(command)) {
      return Promise.reject(new Error('SARDUBLOCK_MICROBIT_USB_UNSUPPORTED'));
    }
    // A new script must wait outside the write queue: Stop still needs that queue for HELLO and READ.
    if (generation !== null && stopping) {
      return stopping.then(() => _request(command, generation, args, timeoutMilliseconds));
    }
    let answer;
    const operation = tail.then(/*#__PURE__*/_asyncToGenerator(function* () {
      check();
      if (generation !== null && generation !== commandGeneration) throw cancelled();
      if (pending.size >= 65535) throw new Error('SARDUBLOCK_MICROBIT_CONNECTION_BUSY');
      do {
        counter = counter % 65535 + 1;
      } while (pending.has(counter));
      const id = counter;
      answer = new Promise((resolve, reject) => {
        const timeout = timeoutMilliseconds === null ? null : setTimeout(() => {
          pending.delete(id);
          reject(new Error('SARDUBLOCK_MICROBIT_TIMEOUT'));
        }, timeoutMilliseconds);
        pending.set(id, {
          command,
          generation,
          resolve,
          reject,
          timer: timeout
        });
      });
      // Track the write separately: Stop and heartbeat must not wait for a long animation.
      answer.catch(() => undefined);
      try {
        const frame = "".concat(framePrefix, "|").concat(id, "|").concat(command).concat(args.length ? '|' + args.join('|') : '', "\n");
        if (frame.length > (_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().contract).maxFrameBytes || !_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().validArguments(command, args) || args.some(value => /[|\r\n]/.test(String(value)))) {
          throw new Error('SARDUBLOCK_MICROBIT_USB_INVALID_ARGUMENT');
        }
        yield stream.writeFrame(encoder.encode(frame));
      } catch (error) {
        const item = pending.get(id);
        if (item) {
          pending.delete(id);
          clearTimeout(item.timer);
          item.reject(error);
        }
      }
    }));
    tail = operation.catch(() => undefined);
    return operation.then(() => answer);
  };
  const acceptSample = values => {
    if (values.length !== 8 || values.some(value => !Number.isFinite(value)) || values[0] < 0 || values[2] < 0 || values[2] > 255 || ![0, 1].includes(values[6]) || ![0, 1].includes(values[7])) {
      throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
    }
    check();
    sample = values;
    peripheral.buttonState.A = Boolean(values[6]);
    peripheral.buttonState.B = Boolean(values[7]);
    return values;
  };
  const read = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(function () {
      let duringStop = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return function* () {
        if (stopping && !duringStop) yield stopping;
        const fields = yield _request('READ');
        if (fields.some(value => value.trim() === '')) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
        const values = acceptSample(fields.map(Number));
        if (compact) stream.lastCompactSample = Date.now();
        return values;
      }();
    });
    return function read() {
      return _ref3.apply(this, arguments);
    };
  }();
  const data = () => {
    check();
    if (!sample) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
    return sample;
  };
  const verifyHello = hello => {
    var _profile$capabilities;
    const protocol = Number(hello[0]);
    const expectedCapabilities = (_profile$capabilities = profile === null || profile === void 0 ? void 0 : profile.capabilities) !== null && _profile$capabilities !== void 0 ? _profile$capabilities : revision === 2 ? (_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().contract).capabilitiesV2 : (_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().contract).capabilitiesV1;
    const reportedCapabilities = Number(hello[3]);
    const compatibleReportedCapabilities = revision === 2 && Number.isSafeInteger(reportedCapabilities) && reportedCapabilities >= 0 && reportedCapabilities <= 0xffff ? reportedCapabilities & ~((_open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8___default().capability) | (firmware === 'sardu-block-usb' ? (_open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7___default().capability) : 0)) : reportedCapabilities;
    const baseCapabilities = [expectedCapabilities, expectedCapabilities & ~(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().advancedCapability), expectedCapabilities & ~(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().versionCapability), expectedCapabilities & ~(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().advancedCapability) & ~(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().versionCapability)];
    const compatibleCapabilities = [...baseCapabilities, ...baseCapabilities.map(value => value & ~(_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().capability))];
    const compactCompatible = [expectedCapabilities, expectedCapabilities & ~(_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().capability), expectedCapabilities & ~(_open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6___default().capability), expectedCapabilities & ~((_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().capability) | (_open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6___default().capability))];
    if (!(profile ? ['2'] : ['1', '2']).includes(hello[0]) || !/^-?\d+$/.test(hello[1]) || !Number.isSafeInteger(Number(hello[1])) || protocol === 1 && hello.length !== 2 || protocol === 2 && (hello.length !== 4 || hello[2] !== String(revision) || !(compact ? compactCompatible.includes(reportedCapabilities) : compatibleCapabilities.includes(compatibleReportedCapabilities))) || deviceSerial !== null && hello[1] !== deviceSerial) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
    deviceSerial = hello[1];
    return protocol;
  };
  const peripheral = {
    hardware: revision,
    protocol: firmware,
    usbProtocolVersion: 1,
    compact,
    radioAvailable: (profile === null || profile === void 0 ? void 0 : profile.radioAvailable) !== false,
    isConnected: () => verified && !closed && !releasing,
    isButtonPressed: name => {
      if (name !== 'A' && name !== 'B') throw new Error('SARDUBLOCK_MICROBIT_USB_UNSUPPORTED');
      data();
      return Boolean(peripheral.buttonState[name]);
    },
    readTemperature: () => data()[1],
    readLightLevel: () => data()[2],
    readAcceleration: axis => {
      if (String(axis).toLowerCase() === 'absolute') {
        const values = data();
        return Math.round(Math.hypot(values[3], values[4], values[5]));
      }
      const index = ['x', 'y', 'z'].indexOf(String(axis).toLowerCase());
      if (index < 0) throw new Error('SARDUBLOCK_MICROBIT_USB_UNSUPPORTED');
      return data()[index + 3];
    },
    clearDisplay: () => _request('CLEAR', commandGeneration),
    showHeart: () => _request('HEART', commandGeneration)
  };
  (0,_sardu_block_microbit_usb_peripheral__WEBPACK_IMPORTED_MODULE_0__["default"])(peripheral, _request, () => commandGeneration);
  if (compact) stream.onCompactSample = acceptSample;
  const decodeName = value => {
    if (typeof value !== 'string' || value.length !== (_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().emptyName).length || !/^[0-9A-F]+$/.test(value)) {
      throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
    }
    const bytes = Uint8Array.from(value.match(/../g), byte => parseInt(byte, 16));
    const end = bytes.indexOf(0);
    return (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_9__.validateDeviceName)(new TextDecoder('utf-8', {
      fatal: true
    }).decode(end < 0 ? bytes : bytes.slice(0, end)));
  };
  const transport = {
    firmware,
    peripheral,
    get hardwareProperties() {
      return verified && peripheral.usbProtocolVersion >= 2 ? (0,_sardu_block_microbit_identity__WEBPACK_IMPORTED_MODULE_11__.microbitSiliconProperties)(revision) : {};
    },
    get runtimeMemoryAvailable() {
      return peripheral.usbProtocolVersion >= 2 && (!compact || Boolean(peripheral.usbCapabilities & (_open_modules_firmware_microbit_memory_cjs__WEBPACK_IMPORTED_MODULE_6___default().capability)));
    },
    get deviceSerialNumber() {
      return deviceSerial;
    },
    get factoryName() {
      return (0,_sardu_block_microbit_identity__WEBPACK_IMPORTED_MODULE_11__.microbitFactoryName)(deviceSerial);
    },
    get assignedName() {
      var _nameIdentity;
      return ((_nameIdentity = nameIdentity) === null || _nameIdentity === void 0 ? void 0 : _nameIdentity.assignedName) || '';
    },
    readDeviceNameIdentity() {
      return _asyncToGenerator(function* () {
        if (!(peripheral.usbCapabilities & (_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().capability))) return null;
        if (!nameIdentity) {
          const fields = yield _request('NAME');
          if (fields.length !== 2) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
          nameIdentity = {
            key: "microbit:".concat(deviceSerial),
            unitId: deviceSerial,
            savedName: decodeName(fields[0]),
            assignedName: decodeName(fields[1])
          };
        }
        return nameIdentity;
      })();
    },
    setSessionDeviceName(name) {
      return _asyncToGenerator(function* () {
        const identity = yield transport.readDeviceNameIdentity();
        if (!identity) throw new Error('SARDUBLOCK_DEVICE_NAME_FIRMWARE_REQUIRED');
        const encoded = Array.from(encoder.encode((0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_9__.validateDeviceName)(name)), byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase().padEnd((_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().emptyName).length, '0');
        const fields = yield _request('RENAME', null, [encoded]);
        if (fields.length !== 1 || decodeName(fields[0]) !== (name || identity.savedName)) {
          throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
        }
        nameIdentity = _objectSpread(_objectSpread({}, identity), {}, {
          assignedName: decodeName(fields[0])
        });
        return nameIdentity.assignedName;
      })();
    },
    get connected() {
      return peripheral.isConnected();
    },
    supportsSelection: selection => {
      if ((selection === null || selection === void 0 ? void 0 : selection.backendId) !== 'sardu-block-microbit' || selection.mode !== 'realtime' || Number(selection.boardVersion) !== revision) return false;
      if (selection.robotId === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_12__.UHANDBIT_ID) {
        return revision === 2 && !compact && peripheral.usbProtocolVersion >= 2 && (firmware === 'sardu-block-ble' || Boolean(peripheral.usbCapabilities & (_open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7___default().capability))) && Boolean(peripheral.usbCapabilities & (_open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8___default().capability)) && (selection.componentIds || []).every(id => (0,_sardu_block_hardware_catalog__WEBPACK_IMPORTED_MODULE_13__.getRobot)(_sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_12__.UHANDBIT_ID).componentIds.includes(id) || _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__.MICROBIT_ORIGINAL_COMPONENTS.includes(id));
      }
      return !selection.robotId && (selection.componentIds || []).every(id => peripheral.usbProtocolVersion >= 2 && (compact ? _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__.MICROBIT_COMPACT_COMPONENTS : _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__.MICROBIT_ORIGINAL_COMPONENTS).includes(id));
    },
    requestFirmware,
    verifySelection(selection) {
      const components = selection.componentIds || [];
      if (selection.robotId === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_12__.UHANDBIT_ID && revision === 2 && !compact && (!(peripheral.usbCapabilities & (_open_modules_firmware_microbit_usb_peripheral_io_cjs__WEBPACK_IMPORTED_MODULE_8___default().capability)) || firmware !== 'sardu-block-ble' && !(peripheral.usbCapabilities & (_open_modules_firmware_microbit_usb_external_uart_cjs__WEBPACK_IMPORTED_MODULE_7___default().capability)))) {
        throw Object.assign(new Error('SARDUBLOCK_MICROBIT_ADVANCED_FIRMWARE_REQUIRED'), {
          code: 'MODULES_MISSING'
        });
      }
      if (peripheral.usbProtocolVersion < 2 && components.length && components.every(id => _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__.MICROBIT_ORIGINAL_COMPONENTS.includes(id))) {
        throw Object.assign(new Error('SARDUBLOCK_MICROBIT_USB_UPDATE_REQUIRED'), {
          code: 'MODULES_MISSING'
        });
      }
      if (!this.supportsSelection(selection)) throw new Error('SARDUBLOCK_MICROBIT_USB_UNSUPPORTED');
      transport.verifyGraph();
    },
    prepareSelection(selection) {
      var _this = this;
      return _asyncToGenerator(function* () {
        _this.verifySelection(selection);
        yield transport.synchronizeSubscriptions();
      })();
    },
    readMillis: () => Promise.resolve(data()[0]),
    readHardwareInfo() {
      let isCurrent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : () => true;
      return _asyncToGenerator(function* () {
        if (stopping) yield stopping;
        if (!isCurrent()) throw cancelled();
        const runtimeFields = /*#__PURE__*/function () {
          var _ref4 = _asyncToGenerator(function* () {
            const sample = yield read();
            if (!isCurrent()) throw cancelled();
            return {
              uptimeMillis: sample[0],
              temperatureMilliCelsius: Math.round(sample[1] * 1000)
            };
          });
          return function runtimeFields() {
            return _ref4.apply(this, arguments);
          };
        }();
        if (compact) {
          const sample = data();
          const values = _objectSpread(_objectSpread({
            chipId: deviceSerial
          }, transport.hardwareProperties), {}, {
            uptimeMillis: sample[0],
            temperatureMilliCelsius: Math.round(sample[1] * 1000)
          });
          if (transport.runtimeMemoryAvailable) {
            const fields = yield _request('MEMORY');
            if (!isCurrent()) throw cancelled();
            const [total, free, minimum, flashFirmwareBytes] = fields.map(Number);
            if (![3, 4].includes(fields.length) || ![total, free, minimum].every(value => Number.isSafeInteger(value) && value >= 0) || free > total || minimum > free) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
            if (total > 0) Object.assign(values, {
              heapTotal: total,
              heapFree: free,
              heapMinimum: minimum
            });
            if (Number.isSafeInteger(flashFirmwareBytes) && flashFirmwareBytes > 0 && flashFirmwareBytes <= values.flashBytes) {
              values.flashFirmwareBytes = flashFirmwareBytes;
            }
          }
          return {
            values,
            incomplete: true
          };
        }
        let fields;
        try {
          fields = yield _request('INFO');
        } catch (error) {
          if (!isCurrent()) throw cancelled();
          if (!['SARDUBLOCK_MICROBIT_USB_COMMAND_ARGUMENT', 'SARDUBLOCK_MICROBIT_USB_COMMAND_COMMAND'].includes(error.message)) throw error;
          return {
            values: _objectSpread(_objectSpread({
              chipId: deviceSerial
            }, transport.hardwareProperties), yield runtimeFields()),
            incomplete: true
          };
        }
        if (!isCurrent()) throw cancelled();
        if (fields.length !== 1) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
        const values = JSON.parse(fields[0]);
        if (!values || typeof values !== 'object' || Array.isArray(values) || typeof values.chipModel !== 'string' || !Number.isSafeInteger(values.flashBytes) || values.flashBytes <= 0 || !Number.isSafeInteger(values.sramBytes) || values.sramBytes <= 0) {
          throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
        }
        return {
          values: _objectSpread(_objectSpread({}, values), yield runtimeFields()),
          incomplete: false
        };
      })();
    },
    readMicros: () => peripheral.readMicros(),
    commonBlocks: compact ? _sardu_block_microbit_native_profile__WEBPACK_IMPORTED_MODULE_2__.COMPACT_COMMON_BLOCKS : _sardu_block_microbit_usb_common__WEBPACK_IMPORTED_MODULE_3__.USB_COMMON_BLOCKS,
    setPinMode: (pin, mode) => {
      if (!['INPUT', 'INPUT_PULLUP', 'OUTPUT'].includes(mode)) throw new Error('SARDUBLOCK_MICROBIT_USB_INVALID_ARGUMENT');
      return mode === 'OUTPUT' ? peripheral.configureOutput(pin) : peripheral.configureInput(pin, mode === 'INPUT_PULLUP');
    },
    readAnalog: pin => peripheral.readAnalogIn(pin),
    readDigital: pin => peripheral.readDigitalLevel(pin),
    readButton: function () {
      var _readButton = _asyncToGenerator(function* (pin, pullup) {
        yield peripheral.setPullMode(pin, pullup ? 2 : 0);
        return peripheral.readDigitalLevel(pin);
      });
      function readButton(_x, _x2) {
        return _readButton.apply(this, arguments);
      }
      return readButton;
    }(),
    writeDigital: (pin, value) => peripheral.setPinOutput(pin, value === 'HIGH' || value === 1),
    writePwm: (pin, percent) => peripheral.setPinPWM(pin, Math.round(Number(percent) * 1023 / 100)),
    writeServo: (pin, angle) => peripheral.setPinServo(pin, angle),
    stop: () => {
      if (stopping) return stopping;
      if (closed || releasing) return Promise.resolve();
      let reopened = false;
      const operation = _asyncToGenerator(function* () {
        var _stream$cancelWrites;
        ++commandGeneration;
        ++pollingGeneration;
        (_stream$cancelWrites = stream.cancelWrites) === null || _stream$cancelWrites === void 0 || _stream$cancelWrites.call(stream);
        receivingEvents = false;
        clearTimeout(timer);
        for (const [id, item] of pending) {
          if (item.generation !== null) {
            pending.delete(id);
            clearTimeout(item.timer);
            item.reject(cancelled());
          }
        }
        peripheral._clearEvents(true);
        transport.clearCommonEvents();
        try {
          yield _request('STOP');
          boardSessionActive = false;
          if (releasing || closed) return;
          // STOP ends the device session. Re-establish it without restarting scripts.
          const hello = yield _request('HELLO');
          if (verifyHello(hello) !== peripheral.usbProtocolVersion) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
          boardSessionActive = true;
          yield read(true);
          if (!closed && !releasing) {
            receivingEvents = true;
            reopened = true;
          }
        } catch (error) {
          if (!closed && !releasing) throw error;
        }
      })();
      const pendingStop = operation.finally(() => {
        if (stopping === pendingStop) {
          stopping = null;
          if (reopened && !closed && !releasing) poll();
        }
      });
      stopping = pendingStop;
      return pendingStop;
    },
    disconnect: () => {
      var _stream$cancelWrites2;
      if (disconnecting) return disconnecting;
      releasing = true;
      receivingEvents = false;
      transport.clearCommonEvents();
      const pendingStop = stopping;
      if (!pendingStop) (_stream$cancelWrites2 = stream.cancelWrites) === null || _stream$cancelWrites2 === void 0 || _stream$cancelWrites2.call(stream);
      ++commandGeneration;
      ++pollingGeneration;
      clearTimeout(timer);
      disconnecting = _asyncToGenerator(function* () {
        try {
          if (pendingStop) yield pendingStop;
          if (!closed && boardSessionActive) {
            yield _request('STOP');
            boardSessionActive = false;
          }
        } finally {
          close();
          yield closeStream();
        }
      })();
      return disconnecting;
    },
    startHeartbeat: () => {
      if (!closed && !stopping && !releasing) poll();
    }
  };
  (0,_sardu_block_microbit_usb_common__WEBPACK_IMPORTED_MODULE_3__["default"])(transport, _request, () => commandGeneration, runtime);
  const poll = () => {
    clearTimeout(timer);
    if (closed || stopping || releasing) return;
    const generation = pollingGeneration;
    timer = setTimeout(/*#__PURE__*/_asyncToGenerator(function* () {
      try {
        var _peripheral$isScrolli;
        if (closed || stopping || releasing || generation !== pollingGeneration) return;
        yield transport.synchronizeSubscriptions();
        if (closed || stopping || releasing || generation !== pollingGeneration) return;
        // Compact matrix acknowledgements already carry actual sensor samples while scrolling.
        if (compact && (_peripheral$isScrolli = peripheral.isScrolling) !== null && _peripheral$isScrolli !== void 0 && _peripheral$isScrolli.call(peripheral)) {
          poll();
          return;
        }
        yield read();
        if (!closed && generation === pollingGeneration) poll();
      } catch (error) {
        if (!closed && generation === pollingGeneration) fault(error);
      }
    }), 250);
  };
  return {
    firmware,
    setFaultHandler: handler => {
      fault = handler;
    },
    lifecycle: {
      close,
      release: function () {
        var _release = _asyncToGenerator(function* () {
          close();
          yield closeStream();
        });
        function release() {
          return _release.apply(this, arguments);
        }
        return release;
      }()
    },
    open: function () {
      var _open = _asyncToGenerator(function () {
        let {
          identifyOnly = false
        } = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        return function* () {
          if (revision === 1 && !compact) throw new Error(_sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_10__.USB_V1_MEMORY_ERROR);
          yield stream.connect(receive, error => fault(error));
          check();
          const hello = yield _request('HELLO');
          peripheral.usbProtocolVersion = verifyHello(hello);
          if (stream.expectedDeviceSerialNumber != null && deviceSerial !== String(stream.expectedDeviceSerialNumber)) {
            throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
          }
          boardSessionActive = true;
          peripheral.usbCapabilities = peripheral.usbProtocolVersion === 2 ? Number(hello[3]) : 0;
          if (peripheral.usbCapabilities & (_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_4___default().versionCapability)) {
            const fields = yield _request('VERSION').catch(error => {
              var _error$message;
              if (!((_error$message = error.message) !== null && _error$message !== void 0 && _error$message.startsWith('SARDUBLOCK_MICROBIT_USB_COMMAND_'))) throw error;
              return [];
            });
            if (fields.length === 1 && /^\d+\.\d+\.\d+$/.test(fields[0])) {
              transport.firmwareVersion = fields[0];
            }
          }
          if (!identifyOnly) yield read();
          verified = true;
          receivingEvents = !identifyOnly;
          if (peripheral.usbCapabilities & (_open_modules_firmware_microbit_device_name_cjs__WEBPACK_IMPORTED_MODULE_5___default().capability)) {
            if (identifyOnly) yield transport.readDeviceNameIdentity();else yield (0,_sardu_block_device_name__WEBPACK_IMPORTED_MODULE_9__.restoreSessionDeviceName)(transport);
          }
        }();
      });
      function open() {
        return _open.apply(this, arguments);
      }
      return open;
    }(),
    createTransport: () => transport
  };
}

/***/ })

}]);
//# sourceMappingURL=microbit-usb-connection.6de74b137cd87b303b5e.js.map
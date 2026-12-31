(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["microbit-ble-connection"],{

/***/ "./src/lib/sardu-block-microbit-ble-connection.js":
/*!********************************************************!*\
  !*** ./src/lib/sardu-block-microbit-ble-connection.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MicrobitBLEStream: () => (/* binding */ MicrobitBLEStream),
/* harmony export */   "default": () => (/* binding */ createBLEConnection)
/* harmony export */ });
/* harmony import */ var _sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-microbit-ble */ "./src/lib/sardu-block-microbit-ble.js");
/* harmony import */ var _sardu_block_microbit_usb_connection__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-microbit-usb-connection */ "./src/lib/sardu-block-microbit-usb-connection.js");
/* harmony import */ var _open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/ble/runtime.cjs */ "./open-modules/firmware/microbit/ble/runtime.cjs");
/* harmony import */ var _open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



const cancelled = () => Object.assign(new Error('SARDUBLOCK_MICROBIT_CONNECTION_CANCELLED'), {
  code: 'CANCELLED'
});

/** One V1 binary matrix frame fits into a single UART packet (19 bytes including newline). */
const compactMatrixPayload = (message, sample) => {
  const match = /^SARDUBLOCKBLE\|(\d{1,5})\|MATRIX\|((?:0|255)(?:,(?:0|255)){24})$/.exec(message);
  if (!match) return null;
  const id = Number(match[1]);
  if (id < 1 || id > 65535) return null;
  const mask = match[2].split(',').reduce((value, pixel, index) => value | (pixel === '255' ? 1 << index : 0), 0);
  return {
    id,
    sample,
    payload: '~' + (id | (sample ? 65536 : 0)).toString(32).toUpperCase().padStart(4, '0') + mask.toString(32).toUpperCase().padStart(5, '0')
  };
};

/** Application acknowledgements prevent overflowing MakeCode's 60-byte UART receive buffer. */
class MicrobitBLEStream extends _sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__["default"] {
  constructor(runtime, id, connected) {
    // CODAL advertises its GAP name without necessarily advertising the UART service UUID.
    super(runtime, id, connected, null, {
      filters: [{
        namePrefix: 'BBC micro:bit'
      }, {
        services: [_sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__.MICROBIT_UART.service]
      }],
      optionalServices: [_sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__.MICROBIT_UART.service]
    });
    this.protocol = 'sardu-block-ble';
    this.frameId = 0;
    this.writeGeneration = 0;
    this.writeQueue = Promise.resolve();
    this.notificationBuffer = '';
    this.frameDecoder = new TextDecoder();
    this.frameEncoder = new TextEncoder();
  }
  get endpoint() {
    return this;
  }
  startReceiving(receive) {
    var _this = this;
    const acknowledge = function acknowledge(key, applied) {
      var _this$acknowledgement;
      let sample = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      if (((_this$acknowledgement = _this.acknowledgement) === null || _this$acknowledgement === void 0 ? void 0 : _this$acknowledgement.key) !== key) return;
      const pending = _this.acknowledgement;
      if (applied && (!pending.matrixRequest || Boolean(sample) !== Boolean(pending.matrixSample))) {
        _this.disconnect();
        return;
      }
      if (sample) {
        try {
          var _this$onCompactSample;
          (_this$onCompactSample = _this.onCompactSample) === null || _this$onCompactSample === void 0 || _this$onCompactSample.call(_this, sample);
        } catch (error) {
          _this.disconnect();
          return;
        }
        _this.lastCompactSample = Date.now();
      }
      _this.acknowledgement = null;
      clearTimeout(pending.timer);
      pending.resolve();
      if (applied) receive(_this.frameEncoder.encode("".concat((_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().prefix), "|").concat(pending.matrixRequest, "|OK|MATRIX\n")));
    };
    return super.startReceiving(bytes => {
      if (this.compactSample) {
        const pending = this.compactSample;
        if (pending.length + bytes.length > 13) {
          this.disconnect();
          return;
        }
        pending.data.set(bytes, pending.length);
        pending.length += bytes.length;
        if (pending.length < 13) return;
        this.compactSample = null;
        const view = new DataView(pending.data.buffer);
        const buttons = pending.data[12];
        if (buttons > 3) {
          this.disconnect();
          return;
        }
        acknowledge(pending.key, true, [view.getUint32(0, true), view.getInt8(4), pending.data[5], view.getInt16(6, true), view.getInt16(8, true), view.getInt16(10, true), buttons & 1, buttons >> 1]);
        return;
      }
      if (this.compactMatrix && bytes.length === 8 && bytes[0] === 61 && bytes[7] === 30) {
        var _this$acknowledgement2;
        const key = String.fromCharCode(...bytes.slice(1, 7));
        if (!/^[a-f0-9]{6}$/i.test(key) || ((_this$acknowledgement2 = this.acknowledgement) === null || _this$acknowledgement2 === void 0 ? void 0 : _this$acknowledgement2.key) !== key || !this.acknowledgement.matrixSample) {
          this.disconnect();
          return;
        }
        this.compactSample = {
          key,
          data: new Uint8Array(13),
          length: 0
        };
        return;
      }
      this.notificationBuffer += this.frameDecoder.decode(bytes, {
        stream: true
      });
      if (this.notificationBuffer.length > 8192) {
        this.disconnect();
        return;
      }
      let end;
      while ((end = this.notificationBuffer.indexOf('\n')) >= 0) {
        const line = this.notificationBuffer.slice(0, end).replace(/\r$/, '');
        this.notificationBuffer = this.notificationBuffer.slice(end + 1);
        if (/^[!=][a-f0-9]{6}$/i.test(line)) {
          acknowledge(line.slice(1), line[0] === '=');
        } else receive(this.frameEncoder.encode(line + '\n'));
      }
    });
  }
  cancelWrites() {
    ++this.writeGeneration;
    const pending = this.acknowledgement;
    this.acknowledgement = null;
    if (pending) {
      clearTimeout(pending.timer);
      pending.reject(cancelled());
    }
  }
  writeFrame(bytes) {
    var _this2 = this;
    const generation = this.writeGeneration;
    const written = this.writeQueue.then(/*#__PURE__*/_asyncToGenerator(function* () {
      if (_this2._closed || generation !== _this2.writeGeneration) throw cancelled();
      const frame = _this2.frameDecoder.decode(bytes);
      if (!/^[\x20-\x7e]+\n$/.test(frame) || frame.length > (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().maxFrameBytes)) {
        throw new Error('SARDUBLOCK_MICROBIT_USB_INVALID_ARGUMENT');
      }
      const message = frame.slice(0, -1);
      const matrix = _this2.compactMatrix ? compactMatrixPayload(message, Boolean(_this2.onCompactSample) && Date.now() - (_this2.lastCompactSample || 0) >= 250) : null;
      const payload = matrix ? matrix.payload : message;
      const id = (++_this2.frameId % 65536).toString(16).padStart(4, '0');
      for (let offset = 0, index = 0; offset < payload.length; offset += (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().fragmentPayloadBytes), index++) {
        if (_this2._closed || generation !== _this2.writeGeneration) throw cancelled();
        const key = id + index.toString(16).padStart(2, '0');
        const last = offset + (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().fragmentPayloadBytes) >= payload.length;
        const packet = '@' + key + (last ? '1' : '0') + payload.slice(offset, offset + (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().fragmentPayloadBytes)) + '\n';
        let pending;
        const acknowledged = new Promise((resolve, reject) => {
          pending = {
            key,
            resolve,
            reject,
            timer: null,
            matrixRequest: matrix === null || matrix === void 0 ? void 0 : matrix.id,
            matrixSample: matrix === null || matrix === void 0 ? void 0 : matrix.sample
          };
          _this2.acknowledgement = pending;
        });
        acknowledged.catch(() => undefined);
        try {
          yield _this2.requestRemote('write', {
            serviceId: _sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__.MICROBIT_UART.service,
            characteristicId: _sardu_block_microbit_ble__WEBPACK_IMPORTED_MODULE_0__.MICROBIT_UART.receive,
            encoding: 'base64',
            withResponse: true,
            message: window.btoa(packet)
          });
          // Register before writing: the notification may precede the GATT response.
          // Its deadline starts only after Windows has actually completed the write.
          if (_this2.acknowledgement === pending) pending.timer = setTimeout(() => {
            if (_this2.acknowledgement !== pending) return;
            _this2.acknowledgement = null;
            pending.reject(new Error('SARDUBLOCK_MICROBIT_BLE_TIMEOUT'));
            _this2.disconnect();
          }, 2000);
          yield acknowledged;
        } catch (error) {
          _this2.cancelWrites();
          throw error;
        }
      }
    }));
    this.writeQueue = written.catch(() => undefined);
    return written;
  }
  disconnect() {
    this.cancelWrites();
    this.compactSample = null;
    this.notificationBuffer = '';
    super.disconnect();
  }
}
function createBLEConnection(options) {
  if (![1, 2].includes(options.revision)) throw new Error('SARDUBLOCK_MICROBIT_INVALID_RESPONSE');
  const compact = options.revision === 1;
  if (options.stream) options.stream.compactMatrix = compact;
  return (0,_sardu_block_microbit_usb_connection__WEBPACK_IMPORTED_MODULE_1__["default"])(_objectSpread(_objectSpread({}, options), {}, {
    profile: {
      prefix: (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().prefix),
      compact,
      commands: compact ? (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().compactCommands) : null,
      capabilities: compact ? (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().compactCapabilities) : (_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_2___default().capabilities),
      firmware: 'sardu-block-ble',
      radioAvailable: false,
      requestTimeoutMilliseconds: 15000
    }
  }));
}

/***/ }),

/***/ "./src/lib/sardu-block-microbit-ble.js":
/*!*********************************************!*\
  !*** ./src/lib/sardu-block-microbit-ble.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MICROBIT_UART: () => (/* binding */ MICROBIT_UART),
/* harmony export */   "default": () => (/* binding */ MicrobitNativeBLE)
/* harmony export */ });
/* harmony import */ var _sardu_block_native_ble__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-native-ble */ "./src/lib/sardu-block-native-ble.js");
/* harmony import */ var _sardu_block_native_ble__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_sardu_block_native_ble__WEBPACK_IMPORTED_MODULE_0__);
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// Extends the separately credited Scratch BLE transport without its early connected event.

const MICROBIT_UART = {
  service: '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
  // DAL/CODAL default direction differs from the generic Nordic NUS profile.
  transmit: '6e400002-b5a3-f393-e0a9-e50e24dcca9e',
  receive: '6e400003-b5a3-f393-e0a9-e50e24dcca9e'
};
const fromBase64 = text => Uint8Array.from(window.atob(text), character => character.charCodeAt(0));
const toBase64 = bytes => window.btoa(String.fromCharCode(...bytes));
class MicrobitNativeBLE extends (_sardu_block_native_ble__WEBPACK_IMPORTED_MODULE_0___default()) {
  constructor(runtime, extensionId, onConnect, onDisconnect) {
    let options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
    super(runtime, extensionId, options || {
      filters: [{
        namePrefix: 'BBC micro:bit'
      }, {
        services: [MICROBIT_UART.service]
      }]
    }, onConnect, onDisconnect);
    this._closed = false;
  }
  requestRemote(method, params) {
    var _this = this;
    return _asyncToGenerator(function* () {
      let timer;
      try {
        return yield new Promise((resolve, reject) => {
          timer = setTimeout(() => {
            reject(new Error('SARDUBLOCK_MICROBIT_BLE_TIMEOUT'));
            _this.disconnect();
          }, 15000);
          if (_this._closed || !_this._socket.isOpen()) {
            reject(new Error('SARDUBLOCK_LINK_DISCONNECTED'));
            return;
          }
          _this.sendRemoteRequest(method, params).then(resolve, reject);
        });
      } finally {
        clearTimeout(timer);
      }
    })();
  }
  didReceiveCall(method, params) {
    var _this$onDiscovered;
    const result = super.didReceiveCall(method, params);
    if (method === 'didDiscoverPeripheral') (_this$onDiscovered = this.onDiscovered) === null || _this$onDiscovered === void 0 || _this$onDiscovered.call(this, params);
    return result;
  }
  connectPeripheral(id) {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      try {
        yield _this2.requestRemote('connect', {
          peripheralId: id
        });
        if (_this2._closed) throw new Error('SARDUBLOCK_LINK_DISCONNECTED');
        _this2.deviceId = String(id);
        _this2._connected = true;
        yield _this2._connectCallback(_this2);
        if (_this2._closed || !_this2._socket.isOpen()) return;
        _this2._runtime.emit(_this2._runtime.constructor.PERIPHERAL_CONNECTED, {
          extensionId: _this2._extensionId
        });
      } catch (error) {
        if (!_this2._closed) _this2._handleRequestError(error);
        _this2.disconnect();
      }
    })();
  }
  startReceiving(receive) {
    this._characteristicDidChangeCallback = message => receive(fromBase64(message));
    return this.requestRemote('startNotifications', {
      serviceId: MICROBIT_UART.service,
      characteristicId: MICROBIT_UART.transmit
    });
  }

  // Same stream contract as confirmed USB; firmware verification remains in the session.
  connect(receive, onFault) {
    if (this._closed || !this._connected) return Promise.reject(new Error('SARDUBLOCK_LINK_DISCONNECTED'));
    this._streamFault = onFault;
    return this.startReceiving(receive);
  }
  close() {
    this._streamFault = null;
    this.disconnect();
    return Promise.resolve();
  }
  writeFrame(bytes) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      for (let offset = 0; offset < bytes.length; offset += 20) {
        yield _this3.requestRemote('write', {
          serviceId: MICROBIT_UART.service,
          characteristicId: MICROBIT_UART.receive,
          encoding: 'base64',
          withResponse: true,
          message: toBase64(bytes.slice(offset, offset + 20))
        });
      }
    })();
  }
  disconnect() {
    var _this$_resetCallback;
    if (this._closed) return;
    const fault = this._streamFault;
    this._streamFault = null;
    this._closed = true;
    this._connected = false;
    clearTimeout(this._discoverTimeoutID);
    this._discoverTimeoutID = null;
    const pending = this._openRequests;
    this._openRequests = {};
    Object.values(pending).forEach(request => request.reject(new Error('SARDUBLOCK_LINK_DISCONNECTED')));
    this._socket.cancel();
    (_this$_resetCallback = this._resetCallback) === null || _this$_resetCallback === void 0 || _this$_resetCallback.call(this, this);
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_DISCONNECTED, {
      extensionId: this._extensionId
    });
    fault === null || fault === void 0 || fault(new Error('SARDUBLOCK_LINK_DISCONNECTED'));
  }
  handleDisconnectError() {
    const connected = this._connected;
    this.disconnect();
    if (connected) this._runtime.emit(this._runtime.constructor.PERIPHERAL_CONNECTION_LOST_ERROR, {
      extensionId: this._extensionId
    });
  }
}

/***/ }),

/***/ "./src/lib/sardu-block-microbit-usb-connection.js":
/*!********************************************************!*\
  !*** ./src/lib/sardu-block-microbit-usb-connection.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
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

/***/ }),

/***/ "./src/lib/sardu-block-native-ble.js":
/*!*******************************************!*\
  !*** ./src/lib/sardu-block-native-ble.js ***!
  \*******************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Scratch VM 4.8.102, BSD-3-Clause. See legal/scratch-vm-BSD-LICENSE.txt.
// SARDU-Block changes: cancel pending Link operations and report verified bridge errors.
const JSONRPC = __webpack_require__(/*! ./sardu-block-native-jsonrpc */ "./src/lib/sardu-block-native-jsonrpc.js");
class BLE extends JSONRPC {
  /**
   * A BLE peripheral socket object.  It handles connecting, over web sockets, to
   * BLE peripherals, and reading and writing data to them.
   * @param {Runtime} runtime - the Runtime for sending/receiving GUI update events.
   * @param {string} extensionId - the id of the extension using this socket.
   * @param {object} peripheralOptions - the list of options for peripheral discovery.
   * @param {object} connectCallback - a callback for connection.
   * @param {object} resetCallback - a callback for resetting extension state.
   */
  constructor(runtime, extensionId, peripheralOptions, connectCallback) {
    let resetCallback = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
    super();
    this._socket = runtime.getScratchLinkSocket('BLE');
    this._socket.setOnOpen(this.requestPeripheral.bind(this));
    this._socket.setOnClose(this.handleDisconnectError.bind(this));
    this._socket.setOnError(this._handleRequestError.bind(this));
    this._socket.setHandleMessage(this._handleMessage.bind(this));
    this._sendMessage = this._socket.sendMessage.bind(this._socket);
    this._availablePeripherals = {};
    this._connectCallback = connectCallback;
    this._connected = false;
    this._characteristicDidChangeCallback = null;
    this._resetCallback = resetCallback;
    this._discoverTimeoutID = null;
    this._extensionId = extensionId;
    this._peripheralOptions = peripheralOptions;
    this._runtime = runtime;
    this._socket.open();
  }

  /**
   * Request connection to the peripheral.
   * If the web socket is not yet open, request when the socket promise resolves.
   */
  requestPeripheral() {
    this._availablePeripherals = {};
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }
    this._discoverTimeoutID = window.setTimeout(this._handleDiscoverTimeout.bind(this), 15000);
    this.sendRemoteRequest('discover', this._peripheralOptions).catch(e => {
      this._handleRequestError(e);
    });
  }

  /**
   * Try connecting to the input peripheral id, and then call the connect
   * callback if connection is successful.
   * @param {number} id - the id of the peripheral to connect to
   */
  connectPeripheral(id) {
    this.sendRemoteRequest('connect', {
      peripheralId: id
    }).then(() => {
      this._connected = true;
      this._runtime.emit(this._runtime.constructor.PERIPHERAL_CONNECTED);
      this._connectCallback();
    }).catch(e => {
      this._handleRequestError(e);
    });
  }

  /**
   * Close the websocket.
   */
  disconnect() {
    this._socket.cancel();
    const pending = this._openRequests;
    this._openRequests = {};
    Object.values(pending).forEach(request => request.reject(new Error('SARDUBLOCK_LINK_DISCONNECTED')));
    if (this._connected) {
      this._connected = false;
    }
    if (this._socket.isOpen()) {
      this._socket.close();
    }
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }

    // Sets connection status icon to orange
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_DISCONNECTED);
  }

  /**
   * @return {bool} whether the peripheral is connected.
   */
  isConnected() {
    return this._connected;
  }

  /**
   * Start receiving notifications from the specified ble service.
   * @param {number} serviceId - the ble service to read.
   * @param {number} characteristicId - the ble characteristic to get notifications from.
   * @param {object} onCharacteristicChanged - callback for characteristic change notifications.
   * @return {Promise} - a promise from the remote startNotifications request.
   */
  startNotifications(serviceId, characteristicId) {
    let onCharacteristicChanged = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    const params = {
      serviceId,
      characteristicId
    };
    this._characteristicDidChangeCallback = onCharacteristicChanged;
    return this.sendRemoteRequest('startNotifications', params).catch(e => {
      this.handleDisconnectError(e);
    });
  }

  /**
   * Read from the specified ble service.
   * @param {number} serviceId - the ble service to read.
   * @param {number} characteristicId - the ble characteristic to read.
   * @param {boolean} optStartNotifications - whether to start receiving characteristic change notifications.
   * @param {object} onCharacteristicChanged - callback for characteristic change notifications.
   * @return {Promise} - a promise from the remote read request.
   */
  read(serviceId, characteristicId) {
    let optStartNotifications = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    let onCharacteristicChanged = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
    const params = {
      serviceId,
      characteristicId
    };
    if (optStartNotifications) {
      params.startNotifications = true;
    }
    if (onCharacteristicChanged) {
      this._characteristicDidChangeCallback = onCharacteristicChanged;
    }
    return this.sendRemoteRequest('read', params).catch(e => {
      this.handleDisconnectError(e);
    });
  }

  /**
   * Write data to the specified ble service.
   * @param {number} serviceId - the ble service to write.
   * @param {number} characteristicId - the ble characteristic to write.
   * @param {string} message - the message to send.
   * @param {string} encoding - the message encoding type.
   * @param {boolean} withResponse - if true, resolve after peripheral's response.
   * @return {Promise} - a promise from the remote send request.
   */
  write(serviceId, characteristicId, message) {
    let encoding = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
    let withResponse = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
    const params = {
      serviceId,
      characteristicId,
      message
    };
    if (encoding) {
      params.encoding = encoding;
    }
    if (withResponse !== null) {
      params.withResponse = withResponse;
    }
    return this.sendRemoteRequest('write', params).catch(e => {
      this.handleDisconnectError(e);
    });
  }

  /**
   * Handle a received call from the socket.
   * @param {string} method - a received method label.
   * @param {object} params - a received list of parameters.
   * @return {object} - optional return value.
   */
  didReceiveCall(method, params) {
    switch (method) {
      case 'didDiscoverPeripheral':
        this._availablePeripherals[params.peripheralId] = params;
        this._runtime.emit(this._runtime.constructor.PERIPHERAL_LIST_UPDATE, this._availablePeripherals);
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case 'userDidPickPeripheral':
        this._availablePeripherals[params.peripheralId] = params;
        this._runtime.emit(this._runtime.constructor.USER_PICKED_PERIPHERAL, this._availablePeripherals);
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case 'userDidNotPickPeripheral':
        this._runtime.emit(this._runtime.constructor.PERIPHERAL_SCAN_TIMEOUT);
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case 'characteristicDidChange':
        if (this._characteristicDidChangeCallback) {
          this._characteristicDidChangeCallback(params.message);
        }
        break;
      case 'ping':
        return 42;
    }
  }

  /**
   * Handle an error resulting from losing connection to a peripheral.
   *
   * This could be due to:
   * - battery depletion
   * - going out of bluetooth range
   * - being powered down
   *
   * Disconnect the socket, and if the extension using this socket has a
   * reset callback, call it. Finally, emit an error to the runtime.
   */
  handleDisconnectError(/* e */
  ) {
    // log.error(`BLE error: ${JSON.stringify(e)}`);

    if (!this._connected) return;
    this.disconnect();
    if (this._resetCallback) {
      this._resetCallback();
    }
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_CONNECTION_LOST_ERROR, {
      message: "Scratch lost connection to",
      extensionId: this._extensionId
    });
  }
  _handleRequestError(error) {
    const code = typeof (error === null || error === void 0 ? void 0 : error.data) === 'string' && error.data.startsWith('SARDUBLOCK_') ? error.data : error === null || error === void 0 ? void 0 : error.message;
    if (typeof code === 'string' && code.startsWith('SARDUBLOCK_')) {
      this._runtime.emit('SARDU_BLOCK_LINK_ERROR', {
        code,
        extensionId: this._extensionId
      });
    }
    // log.error(`BLE error: ${JSON.stringify(e)}`);

    this._runtime.emit(this._runtime.constructor.PERIPHERAL_REQUEST_ERROR, {
      message: "Scratch lost connection to",
      extensionId: this._extensionId
    });
  }
  _handleDiscoverTimeout() {
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }
    this._discoverTimeoutID = null;
    if (this._connected || Object.keys(this._availablePeripherals).length) return;
    this._socket.cancel();
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_SCAN_TIMEOUT);
  }
}
module.exports = BLE;

/***/ }),

/***/ "./src/lib/sardu-block-native-jsonrpc.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-native-jsonrpc.js ***!
  \***********************************************/
/***/ ((module) => {

// Scratch VM 4.8.102, BSD-3-Clause. See legal/scratch-vm-BSD-LICENSE.txt.
class JSONRPC {
  constructor() {
    this._requestID = 0;
    this._openRequests = {};
  }

  /**
   * Make an RPC request and retrieve the result.
   * @param {string} method - the remote method to call.
   * @param {object} params - the parameters to pass to the remote method.
   * @returns {Promise} - a promise for the result of the call.
   */
  sendRemoteRequest(method, params) {
    const requestID = this._requestID++;
    const promise = new Promise((resolve, reject) => {
      this._openRequests[requestID] = {
        resolve,
        reject
      };
    });
    this._sendRequest(method, params, requestID);
    return promise;
  }

  /**
   * Make an RPC notification with no expectation of a result or callback.
   * @param {string} method - the remote method to call.
   * @param {object} params - the parameters to pass to the remote method.
   */
  sendRemoteNotification(method, params) {
    this._sendRequest(method, params);
  }

  /**
   * Handle an RPC request from remote, should return a result or Promise for result, if appropriate.
   * @param {string} method - the method requested by the remote caller.
   * @param {object} params - the parameters sent with the remote caller's request.
   */
  didReceiveCall(/* method , params */
  ) {
    throw new Error('Must override didReceiveCall');
  }
  _sendMessage(/* jsonMessageObject */
  ) {
    throw new Error('Must override _sendMessage');
  }
  _sendRequest(method, params, id) {
    const request = {
      jsonrpc: '2.0',
      method,
      params
    };
    if (id !== null) {
      request.id = id;
    }
    this._sendMessage(request);
  }
  _handleMessage(json) {
    if (json.jsonrpc !== '2.0') {
      throw new Error("Bad or missing JSON-RPC version in message: ".concat(json));
    }
    if (Object.prototype.hasOwnProperty.call(json, 'method')) {
      this._handleRequest(json);
    } else {
      this._handleResponse(json);
    }
  }
  _sendResponse(id, result, error) {
    const response = {
      jsonrpc: '2.0',
      id
    };
    if (error) {
      response.error = error;
    } else {
      response.result = result || null;
    }
    this._sendMessage(response);
  }
  _handleResponse(json) {
    const {
      result,
      error,
      id
    } = json;
    const openRequest = this._openRequests[id];
    delete this._openRequests[id];
    if (openRequest) {
      if (error) {
        openRequest.reject(error);
      } else {
        openRequest.resolve(result);
      }
    }
  }
  _handleRequest(json) {
    const {
      method,
      params,
      id
    } = json;
    const rawResult = this.didReceiveCall(method, params);
    if (id !== null && typeof id !== 'undefined') {
      Promise.resolve(rawResult).then(result => {
        this._sendResponse(id, result);
      }, error => {
        this._sendResponse(id, null, error);
      });
    }
  }
}
module.exports = JSONRPC;

/***/ }),

/***/ "./open-modules/firmware/microbit/ble/compact.cjs":
/*!********************************************************!*\
  !*** ./open-modules/firmware/microbit/ble/compact.cjs ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// SPDX-License-Identifier: MIT
const release = __webpack_require__(/*! ../release.json */ "./open-modules/firmware/microbit/release.json");
const deviceName = __webpack_require__(/*! ../device-name.cjs */ "./open-modules/firmware/microbit/device-name.cjs");
const memory = __webpack_require__(/*! ../memory.cjs */ "./open-modules/firmware/microbit/memory.cjs");
const {
  bufferedWriter,
  bluetoothConfiguration
} = __webpack_require__(/*! ./uart-framing.cjs */ "./open-modules/firmware/microbit/ble/uart-framing.cjs");
// Version reporting and the atomic single-packet binary matrix capability.
const compactCapabilities = 512 | 1024 | 2048 | deviceName.capability | memory.capability;
const matrixSource = "function drawMatrix(mask: number) {\n    led.stopAnimation();\n    for (let i = 0; i < 25; i++) {\n        if (mask & (1 << i)) led.plot(i % 5, Math.idiv(i, 5));\n        else led.unplot(i % 5, Math.idiv(i, 5));\n    }\n}";
const commands = [['HELLO', 0], ['PING', 0], ['STOP', 0], ['READ', 0], ['MOTION', 0], ['HEART', 0], ['CLEAR', 0], ['WRITE', 2], ['DIGITAL', 1], ['ANALOG', 1], ['MATRIX', 255], ['LedPlot', 2], ['LedPoint', 2], ['LedToggle', 2], ['LedUnplot', 2], ['LedPlotBrightness', 255], ['LedPointBrightness', 255], ['LedSetBrightness', 1], ['LedBrightness', 0], ['LedStopAnimation', 255], ['LedEnable', 255], ['LedDisplayMode', 255], ['true', 255], ['false', 255], ['Greyscale', 255], ['BlackAndWhite', 255], ['VERSION', 0], ['OUTPUT', 1], ['INPUT', 2], ['PULL', 2], ['NAME', 0], ['RENAME', 1], ['MEMORY', 0]];

// Every supported command ends at a leaf. The second byte stores either the
// edge count or the command ID with bit seven set.
function commandTables() {
  const root = {
    edges: new Map(),
    opcode: 0
  };
  let names = '';
  for (const [index, [name]] of commands.entries()) {
    if (commands[index][1] === 255) continue;
    let node = root;
    for (const character of name) {
      if (!node.edges.has(character)) node.edges.set(character, {
        edges: new Map(),
        opcode: 0
      });
      node = node.edges.get(character);
    }
    node.opcode = index + 1;
    node.nameOffset = names.length;
    names += name + '|';
  }
  const nodes = [];
  const visit = node => {
    node.index = nodes.length;
    nodes.push(node);
    for (const child of node.edges.values()) visit(child);
  };
  visit(root);
  if (nodes.length > 255) throw Error('Compact BLE command table exceeds byte indices');
  const nodeBytes = [],
    edgeBytes = [];
  for (const node of nodes) {
    if (node.edges.size >= 128 || node.opcode >= 128 || node.opcode && node.edges.size) {
      throw Error('Invalid compact BLE command trie');
    }
    nodeBytes.push(node.opcode ? node.nameOffset : edgeBytes.length / 2, node.opcode ? 128 | node.opcode : node.edges.size);
    for (const [character, child] of node.edges) edgeBytes.push(character.charCodeAt(0), child.index);
  }
  const hex = bytes => bytes.map(byte => byte.toString(16).padStart(2, '0')).join('');
  if (names.length > 255) throw Error('Compact BLE command name table exceeds byte indices');
  const nameBytes = Array.from(names, character => character.charCodeAt(0));
  const counts = [255, ...commands.map(entry => entry[1])];
  return {
    data: hex([...nodeBytes, ...edgeBytes, ...nameBytes, ...counts]),
    edgeOffset: nodeBytes.length,
    nameOffset: nodeBytes.length + edgeBytes.length,
    countOffset: nodeBytes.length + edgeBytes.length + nameBytes.length
  };
}

// The V1 firmware parses fragments in place and serializes responses with one
// reusable buffer, avoiding allocation of complete command and response strings.
function createCompactBLEProject() {
  const tables = commandTables();
  const main = "\n".concat(deviceName.compactSource, "\n").concat(memory.source, "\n// Copyright (c) 2026 Davide Costa <davide@sardu.pro>. MIT.\nlet bleFrameId = -1;\nlet frameLength = 0;\nlet requestId = 0;\nlet readingCommand = false;\nlet validFrame = true;\nconst commandTable = hex`").concat(tables.data, "`;\nlet nameNode = 0;\nlet opcode = 0;\nlet argumentCount = 0;\nlet argumentValue = -1;\nlet arg0 = 0;\nlet arg1 = 0;\nlet nameArgumentLength = 0;\nfunction nextNode(node: number, code: number): number {\n    const count = commandTable[node * 2 + 1];\n    if (count & 128) return -1;\n    const first = ").concat(tables.edgeOffset, " + commandTable[node * 2] * 2;\n    const end = first + count * 2;\n    for (let index = first; index < end; index += 2) if (commandTable[index] === code) return commandTable[index + 1];\n    return -1;\n}\nfunction parsedOpcode(): number {\n    const value = commandTable[nameNode * 2 + 1];\n    return value & 128 ? value & 127 : 0;\n}\nfunction resetCommand() {\n    nameNode = 0; opcode = 0; argumentCount = 0; argumentValue = -1;\n    arg0 = 0;\n    nameArgumentLength = 0;\n}\nfunction commitArgument(): boolean {\n    if (argumentCount >= commandTable[").concat(tables.countOffset, " + opcode]) return false;\n    \n    if (argumentValue < 0) return false;\n    if (argumentCount === 0) arg0 = argumentValue;\n    else arg1 = argumentValue;\n    argumentCount++; argumentValue = -1;\n    return true;\n}\nfunction readFragment(packet: string) {\n    const prefix = \"SARDUBLOCKBLE|\";\n    for (let index = 8; index < packet.length && validFrame; index++) {\n        const code = packet.charCodeAt(index);\n        if (frameLength < prefix.length) {\n            if (code !== prefix.charCodeAt(frameLength)) validFrame = false;\n        } else if (!readingCommand) {\n            if (code >= 48 && code <= 57) {\n                requestId = requestId * 10 + code - 48;\n                if (requestId > 65535) validFrame = false;\n            } else if (code === 124 && requestId > 0) readingCommand = true;\n            else validFrame = false;\n        } else if (!opcode) {\n            if (code === 124) {\n                opcode = parsedOpcode();\n                if (!opcode || !commandTable[").concat(tables.countOffset, " + opcode]) validFrame = false;\n            } else {\n                nameNode = nextNode(nameNode, code);\n                if (nameNode < 0) validFrame = false;\n            }\n        } else if (opcode === 32) {\n            const digit = sarduBlockNameHexDigit(code);\n            if (nameArgumentLength >= ").concat(deviceName.emptyName.length, " || digit < 0) validFrame = false;\n            else {\n                const index = nameArgumentLength >> 1;\n                if (nameArgumentLength & 1) sarduBlockNameBuffer[index] |= digit;\n                else sarduBlockNameBuffer[index] = digit << 4;\n                nameArgumentLength++;\n            }\n        } else if (code === 124) {\n            if (!commitArgument()) validFrame = false;\n        } else if (code >= 48 && code <= 57) {\n            argumentValue = (argumentValue < 0 ? 0 : argumentValue) * 10 + code - 48;\n            if (argumentValue > 65535) validFrame = false;\n        } else validFrame = false;\n        frameLength++;\n    }\n}\nfunction finishCommand(): boolean {\n    if (!validFrame || !readingCommand) return false;\n    if (!opcode) opcode = parsedOpcode();\n    else if (opcode === 32) return nameArgumentLength === ").concat(deviceName.emptyName.length, ";\n    else if (!commitArgument()) return false;\n    return opcode > 0 && argumentCount === commandTable[").concat(tables.countOffset, " + opcode];\n}\nlet bleNextFragment = 0;\nlet active = false;\nlet lastRequest = 0;\n").concat(bufferedWriter(8), "\nfunction appendInteger(value: number) {\n    if (value < 0) {\n        appendByte(45);\n    } else value = -value;\n    let divisor = 1;\n    while (divisor < 1000000000 && value <= -10 * divisor) divisor *= 10;\n    while (divisor > 0) {\n        const digit = Math.idiv(value, divisor);\n        appendByte(48 - digit);\n        value -= digit * divisor;\n        divisor = Math.idiv(divisor, 10);\n    }\n}\nfunction endLine() {appendPart(\"\\n\"); flush();}\nfunction appendNumberField(value: number) {appendByte(124); appendInteger(value);}\nfunction appendNameField(assigned: boolean) {\n    appendByte(124);\n    for (let index = 0; index < ").concat(deviceName.emptyName.length, "; index++) appendByte(sarduBlockNameChar(index, assigned));\n}\nfunction send(line: string) {appendPart(line); endLine();}\nlet drivenPins = 0;\nfunction releaseOutputs() {\n    for (let pin = 0; pin < 3; pin++) {\n        if (drivenPins & (1 << pin)) {\n            pins.digitalWritePin(DigitalPin.P0 + pin, 0);\n            pins.digitalReadPin(DigitalPin.P0 + pin);\n        }\n    }\n    drivenPins = 0;\n}\nfunction abandonFrame() {\n    active = false; releaseOutputs(); bleFrameId = -1; bleNextFragment = 0;\n}\n").concat(matrixSource, "\nfunction responseHeader(id: number, success: boolean) {\n    appendPart(\"SARDUBLOCKBLE|\"); appendInteger(id); appendPart(success ? \"|OK|\" : \"|ERR|\");\n    if (opcode === 11) appendPart(\"MATRIX\");\n    else {\n        let index = ").concat(tables.nameOffset, " + commandTable[nameNode * 2];\n        while (commandTable[index] !== 124) appendByte(commandTable[index++]);\n    }\n}\nfunction commandError(id: number, reason: string) {\n    responseHeader(id, false); appendPart(reason); endLine();\n}\nfunction receiveCommand(id: number) {\n    let result = -1;\n    if (opcode === 1) {releaseOutputs(); active = true; lastRequest = control.millis(); showBLEConnected();}\n    else if (opcode === 3) {active = false; releaseOutputs(); basic.clearScreen();}\n    else if (!active) {\n        commandError(id, \"|NO_SESSION\"); return;\n    } else if (opcode === 7) basic.clearScreen();\n    else if (opcode === 6) basic.showIcon(IconNames.Heart, 0);\n    else if (opcode === 8 && arg0 <= 2 && arg1 <= 1) {\n        pins.digitalWritePin(DigitalPin.P0 + arg0, arg1); drivenPins |= 1 << arg0;\n    } else if (opcode === 9 && arg0 <= 2) {\n        result = pins.digitalReadPin(DigitalPin.P0 + arg0); drivenPins &= ~(1 << arg0);\n    } else if (opcode === 10 && arg0 <= 2) {\n        result = pins.analogReadPin(AnalogPin.P0 + arg0); drivenPins &= ~(1 << arg0);\n    } else if (opcode === 28 && arg0 <= 2) {\n        if (!(drivenPins & (1 << arg0))) pins.digitalWritePin(DigitalPin.P0 + arg0, 0);\n        drivenPins |= 1 << arg0;\n    } else if ((opcode === 29 || opcode === 30) && arg0 <= 2 && arg1 <= 2 && (opcode === 30 || arg1 !== 1)) {\n        pins.digitalReadPin(DigitalPin.P0 + arg0); drivenPins &= ~(1 << arg0);\n        pins.setPull(DigitalPin.P0 + arg0, arg1 === 2 ? PinPullMode.PullUp : arg1 === 1 ? PinPullMode.PullDown : PinPullMode.PullNone);\n    } else if (opcode === 12 && arg0 <= 4 && arg1 <= 4) led.plot(arg0, arg1);\n    else if (opcode === 15 && arg0 <= 4 && arg1 <= 4) led.unplot(arg0, arg1);\n    else if (opcode === 14 && arg0 <= 4 && arg1 <= 4) led.toggle(arg0, arg1);\n    else if (opcode === 13 && arg0 <= 4 && arg1 <= 4) result = led.point(arg0, arg1) ? 1 : 0;\n    else if (opcode === 18 && arg0 <= 255) led.setBrightness(arg0);\n    else if (opcode === 19) result = led.brightness();\n    \n    else if (opcode === 32) sarduBlockRename();\n    else if (opcode !== 2 && opcode !== 4 && opcode !== 5 && opcode !== 27 && opcode !== 31 && opcode !== 33) {\n        commandError(id, \"|ARGUMENT\"); return;\n    }\n    if (opcode === 4) result = input.lightLevel();\n    responseHeader(id, true);\n    if (opcode === 4) {\n        appendNumberField(control.millis());\n        appendNumberField(input.temperature());\n        appendNumberField(result);\n        appendNumberField(input.acceleration(Dimension.X));\n        appendNumberField(input.acceleration(Dimension.Y));\n        appendNumberField(input.acceleration(Dimension.Z));\n        appendNumberField(input.buttonIsPressed(Button.A) ? 1 : 0);\n        appendNumberField(input.buttonIsPressed(Button.B) ? 1 : 0);\n    } else if (opcode === 5) {\n        appendNumberField(input.rotation(Rotation.Pitch));\n        appendNumberField(input.rotation(Rotation.Roll));\n        appendByte(124); appendPart(\"\" + input.magneticForce(Dimension.X));\n        appendByte(124); appendPart(\"\" + input.magneticForce(Dimension.Y));\n        appendByte(124); appendPart(\"\" + input.magneticForce(Dimension.Z));\n    } else if (opcode === 1) {\n        appendPart(\"|2|\"); appendInteger(control.deviceSerialNumber()); appendPart(\"|1|").concat(compactCapabilities, "\");\n    } else if (opcode === 27) {appendPart(\"|").concat(release.version, "\");\n    } else if (opcode === 31) {appendNameField(false); appendNameField(true);}\n    else if (opcode === 32) {appendNameField(true);}\n    else if (opcode === 33) {\n        const stats = sarduBlockMemory.snapshot();\n        appendNumberField(sarduBlockMemory.total(stats));\n        appendNumberField(sarduBlockMemory.free(stats));\n        appendNumberField(sarduBlockMemory.minimum(stats));\n        appendNumberField(sarduBlockMemory.firmwareEnd());\n    }\n    else if (opcode === 2) {appendNumberField(control.millis());}\n    else if (result >= 0) {appendNumberField(result);}\n    endLine();\n}\nlet bleConnected = false;\nfunction showBLEConnected() {\n    led.stopAnimation();\n    for (let y = 0; y < 5; y++) {\n        const mask = y === 0 ? 15 : y === 1 ? 16 : y === 2 ? 14 : y === 3 ? 1 : 30;\n        for (let x = 0; x < 5; x++) {\n            if (mask & (16 >> x)) led.plot(x, y); else led.unplot(x, y);\n        }\n    }\n}\nfunction showDeviceName() {while (!bleConnected) basic.showString(control.deviceName());}\nfunction acknowledge(packet: string, marker: number) {\n    tx[0] = marker;\n    for (let i = 1; i < 7; i++) tx[i] = packet.charCodeAt(i);\n    tx[7] = 10;\n    bluetooth.uartWriteBuffer(tx);\n}\nfunction acknowledgeMatrixSample(packet: string) {\n    tx[0] = 61;\n    for (let i = 1; i < 7; i++) tx[i] = packet.charCodeAt(i);\n    tx[7] = 30;\n    bluetooth.uartWriteBuffer(tx);\n    tx.setNumber(NumberFormat.UInt32LE, 0, control.millis());\n    tx[4] = input.temperature();\n    tx[5] = input.lightLevel();\n    tx.setNumber(NumberFormat.Int16LE, 6, input.acceleration(Dimension.X));\n    bluetooth.uartWriteBuffer(tx);\n    tx.setNumber(NumberFormat.Int16LE, 0, input.acceleration(Dimension.Y));\n    tx.setNumber(NumberFormat.Int16LE, 2, input.acceleration(Dimension.Z));\n    tx[4] = (input.buttonIsPressed(Button.A) ? 1 : 0) | (input.buttonIsPressed(Button.B) ? 2 : 0);\n    drawMatrix(arg0);\n    bluetooth.uartWriteBuffer(tx.slice(0, 5));\n}\nfunction receiveMatrix(packet: string): boolean {\n    if (packet.length !== 18 || packet.charCodeAt(7) !== 49) return false;\n    let value = 0;\n    for (let i = 9; i < 18; i++) {\n        const code = packet.charCodeAt(i);\n        const digit = code >= 48 && code <= 57 ? code - 48 : code >= 65 && code <= 86 ? code - 55 : -1;\n        if (digit < 0) return false;\n        value = (value << 5) | digit;\n        if (i === 12) {requestId = value; value = 0;}\n    }\n    if (requestId < 1 || requestId > 131071 || !(requestId & 65535)) return false;\n    const sample = (requestId & 65536) !== 0;\n    requestId &= 65535;\n    opcode = 11;\n    arg0 = value;\n    if (active) {\n        if (sample) acknowledgeMatrixSample(packet);\n        else {drawMatrix(value); acknowledge(packet, 61);}\n    } else {\n        acknowledge(packet, 33);\n        receiveCommand(requestId);\n    }\n    return true;\n}\n// Initialise the light sensor before the BLE UART callback needs it.\ninput.lightLevel();\nbluetooth.onBluetoothConnected(function () {\n    bleConnected = true; led.stopAnimation();\n});\nbluetooth.startUartService();\nbluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {\n    const packet = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine));\n    if (packet.length < 9 || packet.length > 18 || packet.charCodeAt(0) !== 64 || (packet.charCodeAt(7) !== 48 && packet.charCodeAt(7) !== 49)) {\n        abandonFrame(); return;\n    }\n    let header = 0;\n    for (let i = 1; i < 7; i++) {\n        const code = packet.charCodeAt(i);\n        const digit = code >= 48 && code <= 57 ? code - 48 : code >= 65 && code <= 70 ? code - 55 : code >= 97 && code <= 102 ? code - 87 : -1;\n        if (digit < 0) {abandonFrame(); return;}\n        header = (header << 4) | digit;\n    }\n    const id = header >> 8;\n    const index = header & 255;\n    if (index === 0) {bleFrameId = id; bleNextFragment = 0; frameLength = 0; requestId = 0; readingCommand = false; validFrame = true; resetCommand();}\n    if (id !== bleFrameId || index !== bleNextFragment || frameLength + packet.length - 8 > 480) {\n        abandonFrame(); return;\n    }\n\n    if (active && control.millis() - lastRequest > 5000) {\n        active = false; releaseOutputs(); basic.clearScreen();\n    }\n    if (active) lastRequest = control.millis();\n\n    if (!bleConnected) {bleConnected = true; led.stopAnimation();}\n    // The binary matrix packet completes atomically and needs only one indication.\n    if (index === 0 && packet.charCodeAt(8) === 126) {\n        bleFrameId = -1; bleNextFragment = 0;\n        if (!receiveMatrix(packet)) {active = false; releaseOutputs(); send(\"SARDUBLOCKBLE|0|FAULT|ARGUMENT\");}\n        resetCommand();\n        return;\n    }\n    readFragment(packet);\n    bleNextFragment++;\n    // Application acknowledgements keep the official 60-byte UART buffer bounded.\n    acknowledge(packet, 33);\n    if (packet.charCodeAt(7) === 49) {\n        bleFrameId = -1; bleNextFragment = 0;\n        if (finishCommand()) receiveCommand(requestId);\n        else {active = false; releaseOutputs(); send(\"SARDUBLOCKBLE|0|FAULT|ARGUMENT\");}\n        resetCommand();\n    }\n});\nbluetooth.onBluetoothDisconnected(function () {\n    resetCommand();\n    releaseOutputs();\n    active = false; bleConnected = false; bleFrameId = -1; bleNextFragment = 0; txLength = 0;\n    led.stopAnimation(); basic.clearScreen(); showDeviceName();\n});\nshowDeviceName();\n");
  const metadata = {
    name: 'sardu-block-microbit-ble',
    version: release.version,
    sarduBlockFirmware: 'microbit-ble-compact-1',
    dependencies: {
      core: '*',
      bluetooth: '*'
    },
    files: ['main.ts', 'README.md'],
    yotta: bluetoothConfiguration(1)
  };
  return {
    'main.ts': main,
    'pxt.json': JSON.stringify(metadata, null, 2),
    'README.md': '# Micro:bit e prus Bluetooth V1\\n\\nProtocol 2. Compact GPIO, sensors and LED matrix profile.\\n' + 'Copyright (c) 2026 Davide Costa <davide@sardu.pro>. MIT.\\n'
  };
}
module.exports = {
  createCompactBLEProject,
  compactCapabilities,
  matrixSource,
  compactCommands: [...commands.filter(entry => entry[1] !== 255).map(entry => entry[0]), 'MATRIX']
};

/***/ }),

/***/ "./open-modules/firmware/microbit/ble/runtime.cjs":
/*!********************************************************!*\
  !*** ./open-modules/firmware/microbit/ble/runtime.cjs ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// SPDX-License-Identifier: MIT
const usb = __webpack_require__(/*! ../usb/runtime.cjs */ "./open-modules/firmware/microbit/usb/runtime.cjs");
const framing = __webpack_require__(/*! ./uart-framing.cjs */ "./open-modules/firmware/microbit/ble/uart-framing.cjs");
const {
  createCompactBLEProject,
  compactCapabilities,
  compactCommands
} = __webpack_require__(/*! ./compact.cjs */ "./open-modules/firmware/microbit/ble/compact.cjs");
const prefix = 'SARDUBLOCKBLE';
const capabilities = 127 | usb.advancedCapability | usb.versionCapability | (__webpack_require__(/*! ../device-name.cjs */ "./open-modules/firmware/microbit/device-name.cjs").capability);
const {
  fragmentPayloadBytes
} = framing;

/** Keep the verified command implementation common; BLE replaces only its wire and Radio profile. */
function createBLEProject(revision) {
  let extension = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  if (revision === 1) {
    if (extension) throw Error('SARDUBLOCK_IORT_BOARD_UNSUPPORTED');
    return createCompactBLEProject();
  }
  if (revision !== 2) throw Error('SARDUBLOCK_MICROBIT_BLE_V2_REQUIRED');
  const peripherals = options.peripheralIO === true;
  const peripheralIO = __webpack_require__(/*! ../usb/peripheral-io.cjs */ "./open-modules/firmware/microbit/usb/peripheral-io.cjs");
  const files = usb.createUSBProject(2, !extension || extension.microphone, {
    peripheralIO: peripherals,
    latestHandSound: options.latestHandSound,
    handCalibration: options.handCalibration
  });
  let main = files['main.ts'];
  const replace = (before, after) => {
    if (!main.includes(before)) throw Error('BLE firmware source boundary unavailable: ' + before);
    main = main.replace(before, after);
  };
  const cut = (start, end) => {
    const first = main.indexOf(start),
      last = main.indexOf(end, first + start.length);
    if (first < 0 || last < 0) throw Error('BLE firmware source range unavailable: ' + start);
    main = main.slice(0, first) + main.slice(last);
  };
  cut('function radioPacket(', 'music.onEvent(MusicEvent.MelodyNotePlayed');
  cut('    if (name.substr(0, 5) === "Radio")', '    if (name === "PING")');
  main = main.replace(/^    if \(name === "Radio[^"]*"\) return args\.length.*\r?\n/gm, '');
  replace('serial.setBaudRate(BaudRate.BaudRate115200);\nserial.setRxBufferSize(' + usb.contract.rxBufferBytes + ');', 'bluetooth.startUartService();');
  replace('serial.writeLine(message);', 'writeBLELine(message);');
  main = "".concat(framing.bufferedWriter(20), "\nfunction writeBLELine(message: string) {\n") + "    for (let i = 0; i < message.length; i++) {\n" + "        if (message.charCodeAt(i) > 127) {bluetooth.uartWriteString(message + \"\\n\"); return;}\n" + "    }\n    appendPart(message); appendPart(\"\\n\"); flush();\n}\n" + main;
  replace('const sarduBlockUARTAvailable = false;', 'const sarduBlockUARTAvailable = true;');
  if (extension) replace('function stop() {', "function stop() {\n    ".concat(extension.stop, "();"));
  replace('stop(); active = true; lastRequest = control.millis();', 'stop(); showBLEConnected(); active = true; lastRequest = control.millis();');
  const optionalCapability = peripherals ? peripheralIO.capability : 0;
  replace('(sarduBlockUSBHardware.revision() === 2 ? ' + (usb.contract.capabilitiesV2 | optionalCapability) + ' : ' + usb.contract.capabilitiesV1 + ')', String(capabilities | optionalCapability));
  cut('// The native UART buffer is uint8-sized.', 'basic.forever(function () {');
  replace('basic.forever(function () {\n    if (active && control.millis() - lastRequest > 5000) stop();', "\nlet bleFrame = \"\";\nlet bleFrameId = \"\";\nlet bleNextFragment = 0;\nlet bleConnected = false;\nfunction showBLEConnected() {\n    basic.showLeds(`\n        . # # # #\n        # . . . .\n        . # # # .\n        . . . . #\n        # # # # .\n    `, 0);\n}\nbluetooth.onBluetoothConnected(function () {\n    bleConnected = true;\n    led.stopAnimation();\n    showBLEConnected();\n});\n".concat(framing.receiveHandler({
    maximumFrameBytes: Math.max(usb.contract.maxFrameBytes, (extension === null || extension === void 0 ? void 0 : extension.maxFrameBytes) || 0),
    fault: "stop(); bleFrame = \"\"; send(\"".concat(prefix, "|0|FAULT|ARGUMENT\"); return;"),
    traffic: "    // UART traffic proves the link is up even if its connection event was missed.\n    if (!bleConnected) {\n        bleConnected = true;\n        led.stopAnimation();\n    }",
    activity: '    if (active) lastRequest = control.millis();',
    receive: extension ? "if (validHex(line, ".concat(extension.maxFrameBytes / 2, ")) {if (!active) ").concat(extension.receive, "(line);}\n        else receiveLine(line);") : 'receiveLine(line);'
  }), "\nbluetooth.onBluetoothDisconnected(function () {\n    bleConnected = false;\n    stop(); bleFrame = \"\"; bleFrameId = \"\"; bleNextFragment = 0;\n    while (outbox.length) outbox.pop(); outboxBytes = 0;\n});\nbasic.forever(function () {\n    if (!bleConnected && !active) basic.showString(control.deviceName());\n    if (active && control.millis() - lastRequest > 5000) stop();"));
  main = main.replaceAll('SARDUBLOCKTEST', prefix);
  main += '\nsarduBlockSerialStart();\n';
  if (extension) main += '\n' + extension.source + '\n';
  if (/\bradio\.|RadioPacketProperty|serial\.onDataReceived|serial\.writeLine/.test(main)) {
    throw Error('BLE firmware retains an incompatible transport or Radio dependency');
  }
  const metadata = JSON.parse(files['pxt.json']);
  metadata.name = 'sardu-block-microbit-ble';
  metadata.sarduBlockFirmware = 'microbit-ble-2';
  delete metadata.dependencies.radio;
  metadata.dependencies.bluetooth = '*';
  metadata.yotta = framing.bluetoothConfiguration(2);
  return _objectSpread(_objectSpread({}, files), {}, {
    'main.ts': main,
    'pxt.json': JSON.stringify(metadata, null, 2),
    'README.md': '# Micro:bit e prus Bluetooth\n\nProtocol 2, V2. Radio unavailable while BLE is active.\n' + 'Copyright (c) 2026 Davide Costa <davide@sardu.pro>. MIT.\n'
  });
}
module.exports = {
  createBLEProject,
  prefix,
  capabilities,
  compactCapabilities,
  compactCommands,
  fragmentPayloadBytes,
  maxFrameBytes: usb.contract.maxFrameBytes
};

/***/ }),

/***/ "./open-modules/firmware/microbit/ble/uart-framing.cjs":
/*!*************************************************************!*\
  !*** ./open-modules/firmware/microbit/ble/uart-framing.cjs ***!
  \*************************************************************/
/***/ ((module) => {

function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// SPDX-License-Identifier: MIT
// Shared by Live and autonomous programs: acknowledgement bounds the native UART buffer.
const fragmentPayloadBytes = 10;
// SARDU-Block carries its events through the UART service.
const bluetoothConfiguration = revision => ({
  config: {
    'microbit-dal': {
      bluetooth: _objectSpread(_objectSpread({
        enabled: 1,
        pairing_mode: 0,
        private_addressing: 0,
        open: 1,
        whitelist: 0
      }, revision === 1 ? {
        event_service: 0
      } : {}), {}, {
        advertising_timeout: 0,
        security_level: 'SECURITY_MODE_ENCRYPTION_NO_MITM'
      })
    }
  }
});
// Reuse a single outgoing buffer. The compact profile also uses it for the
// eight-byte application acknowledgement; the full profile can use the full ATT payload.
function bufferedWriter(size) {
  return "const tx = pins.createBuffer(".concat(size, ");\nlet txLength = 0;\nfunction flush() {\n    if (!txLength) return;\n    const length = txLength;\n    txLength = 0;\n    bluetooth.uartWriteBuffer(length === ").concat(size, " ? tx : tx.slice(0, length));\n}\nfunction appendByte(value: number) {\n    tx[txLength++] = value;\n    if (txLength === ").concat(size, ") flush();\n}\nfunction appendPart(part: string) {\n    for (let index = 0; index < part.length; index++) {\n        appendByte(part.charCodeAt(index));\n    }\n}");
}
function receiveHandler(_ref) {
  let {
    maximumFrameBytes,
    fault,
    traffic,
    activity,
    receive
  } = _ref;
  if (!Number.isSafeInteger(maximumFrameBytes) || maximumFrameBytes < 1 || maximumFrameBytes > 255 * fragmentPayloadBytes) throw Error('Invalid BLE frame capacity');
  return "bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {\n    const packet = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine));\n    if (packet.length < 9 || packet.length > ".concat(8 + fragmentPayloadBytes, " || packet.charAt(0) !== \"@\" ||\n        !validHex(packet.substr(1, 6), 3) || (packet.charAt(7) !== \"0\" && packet.charAt(7) !== \"1\")) {\n        ").concat(fault, "\n    }\n    const id = packet.substr(1, 4);\n    const index = parseInt(packet.substr(5, 2), 16);\n    if (index === 0) {bleFrame = \"\"; bleFrameId = id; bleNextFragment = 0;}\n    if (id !== bleFrameId || index !== bleNextFragment || bleFrame.length + packet.length - 8 > ").concat(maximumFrameBytes, ") {\n        ").concat(fault, "\n    }\n").concat(traffic, "\n    bleFrame += packet.substr(8);\n    bleNextFragment++;\n").concat(activity, "\n    // Application acknowledgements keep the official 60-byte UART buffer bounded.\n    send(\"!\" + id + packet.substr(5, 2));\n    if (packet.charAt(7) === \"1\") {\n        const line = bleFrame;\n        bleFrame = \"\"; bleFrameId = \"\"; bleNextFragment = 0;\n        ").concat(receive, "\n    }\n});");
}
module.exports = {
  fragmentPayloadBytes,
  receiveHandler,
  bufferedWriter,
  bluetoothConfiguration
};

/***/ })

}]);
//# sourceMappingURL=microbit-ble-connection.0466c2d761b755b705fd.js.map
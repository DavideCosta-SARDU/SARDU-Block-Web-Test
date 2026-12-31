"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduXrp"],{

/***/ "./src/lib/sardu-block-xrp-extension.js":
/*!**********************************************!*\
  !*** ./src/lib/sardu-block-xrp-extension.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createXrpFormatter: () => (/* reexport safe */ _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.createXrpFormatter),
/* harmony export */   "default": () => (/* binding */ SarduBlockXrpExtension),
/* harmony export */   xrpMessages: () => (/* reexport safe */ _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMessages),
/* harmony export */   xrpMotor: () => (/* reexport safe */ _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMotor),
/* harmony export */   xrpPower: () => (/* reexport safe */ _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpPower)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-xrp-contract */ "./src/lib/sardu-block-xrp-contract.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



class SarduBlockXrpExtension {
  constructor(runtime, formatMessage) {
    this.runtime = runtime;
    this.formatMessage = formatMessage;
  }
  getInfo() {
    var _this$runtime$sarduBl;
    const text = key => this.formatMessage({
      id: "sarduXrp.".concat(key),
      default: _sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMessages[key][0]
    });
    const hidden = ((_this$runtime$sarduBl = this.runtime.sarduBlock) === null || _this$runtime$sarduBl === void 0 || (_this$runtime$sarduBl = _this$runtime$sarduBl.hardwareSelection) === null || _this$runtime$sarduBl === void 0 ? void 0 : _this$runtime$sarduBl.robotId) !== 'xrp';
    const motor = {
      type: 'string',
      menu: 'MOTOR',
      defaultValue: '0'
    };
    const power = {
      type: 'number',
      defaultValue: 30
    };
    const block = function block(opcode) {
      let args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      let blockType = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'command';
      return {
        opcode,
        blockType,
        text: text(opcode),
        tooltip: text("".concat(opcode, "Help")),
        hideFromPalette: hidden,
        disableMonitor: true,
        arguments: args
      };
    };
    return {
      id: 'sarduXrp',
      name: text('name'),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [block('drive', {
        LEFT: _objectSpread({}, power),
        RIGHT: _objectSpread({}, power)
      }), block('motor', {
        MOTOR: _objectSpread({}, motor),
        POWER: _objectSpread({}, power)
      }), block('stop'), block('encoder', {
        MOTOR: _objectSpread({}, motor)
      }, 'reporter'), block('resetEncoder', {
        MOTOR: _objectSpread({}, motor)
      })],
      menus: {
        MOTOR: {
          acceptReporters: false,
          items: [{
            value: '0',
            text: text('left')
          }, {
            value: '1',
            text: text('right')
          }, {
            value: '2',
            text: '3'
          }, {
            value: '3',
            text: '4'
          }]
        }
      }
    };
  }
  _transport() {
    var _this$runtime$sarduBl2;
    const selection = (_this$runtime$sarduBl2 = this.runtime.sarduBlock) === null || _this$runtime$sarduBl2 === void 0 ? void 0 : _this$runtime$sarduBl2.hardwareSelection;
    if ((selection === null || selection === void 0 ? void 0 : selection.robotId) !== 'xrp') throw new Error('SARDUBLOCK_XRP_REQUIRED');
    if (selection.mode !== 'realtime') return null;
    const transport = this.runtime.sarduBlockLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDUBLOCK_XRP_NOT_CONNECTED');
    return transport;
  }
  _run(data) {
    const transport = this._transport();
    return transport ? transport.runXrp(data) : Promise.resolve([]);
  }
  motor(args) {
    const power = (0,_sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpPower)(args.POWER);
    return this._run([2, (0,_sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMotor)(args.MOTOR), power & 255, power >> 8 & 255]);
  }
  drive(args) {
    return this._run([5, ...[args.LEFT, args.RIGHT].flatMap(value => {
      const power = (0,_sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpPower)(value);
      return [power & 255, power >> 8 & 255];
    })]);
  }
  stop() {
    return this._run([0]);
  }
  resetEncoder(args) {
    return this._run([4, (0,_sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMotor)(args.MOTOR)]);
  }
  encoder(args) {
    var _this = this;
    return _asyncToGenerator(function* () {
      const reply = yield _this._run([3, (0,_sardu_block_xrp_contract__WEBPACK_IMPORTED_MODULE_1__.xrpMotor)(args.MOTOR)]);
      if (!_this._transport()) return 0;
      if (reply.length !== 4) throw new Error('SARDUBLOCK_XRP_INVALID_REPLY');
      return new DataView(Uint8Array.from(reply).buffer).getInt32(0, true);
    })();
  }
}

/***/ })

}]);
//# sourceMappingURL=hardware-sarduXrp.7e9856791ca4c8951bb0.js.map
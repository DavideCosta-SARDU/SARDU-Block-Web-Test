"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["hardware-sarduOtto"],{

/***/ "./src/lib/sardu-block-otto-extension.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-otto-extension.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-colors */ "./src/lib/sardu-block-colors.js");
/* harmony import */ var _sardu_block_quadruped_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-quadruped-blocks */ "./src/lib/sardu-block-quadruped-blocks.js");
/* harmony import */ var _sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-firmata-otto */ "./src/lib/sardu-firmata-otto.js");
/* harmony import */ var _sardu_block_otto_poses__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-otto-poses */ "./src/lib/sardu-block-otto-poses.js");
/* harmony import */ var _sardu_block_iort_otto__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sardu-block-iort-otto */ "./src/lib/sardu-block-iort-otto.js");
/* harmony import */ var _sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./sardu-block-component-startup */ "./src/lib/sardu-block-component-startup.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const ArgumentType = {
  STRING: 'string',
  NUMBER: 'number'
};
const BlockType = {
  COMMAND: 'command',
  REPORTER: 'reporter',
  BOOLEAN: 'Boolean',
  EVENT: 'event',
  CONDITIONAL: 'conditional'
};

class Scratch3SarduOtto {
  constructor(runtime, formatMessage) {
    this.formatMessage = formatMessage;
    this.runtime = runtime;
  }
  getInfo() {
    var _this$runtime;
    const quad = (0,_sardu_block_quadruped_blocks__WEBPACK_IMPORTED_MODULE_1__.quadrupedBlocks)(this.runtime, this.formatMessage);
    const hidden = ((_this$runtime = this.runtime) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.sarduEdu) === null || _this$runtime === void 0 || (_this$runtime = _this$runtime.hardwareSelection) === null || _this$runtime === void 0 ? void 0 : _this$runtime.robotId) !== 'otto-diy';
    const tooltips = {
      configure: 'Select the board pins connected to the four Otto servos and buzzer. Apply calibration, move to home and release the servos.',
      home: 'Move the four Otto servos to their calibrated home position, then release them.',
      joint: 'Move the selected Otto servo to the specified angle, using its saved calibration.',
      releaseServos: 'Stop sending control signals to all four Otto servos. This does not switch off their power supply.',
      move: 'Perform the selected movement with the specified number of steps and time per step in milliseconds.',
      dance: 'Perform the selected dance with the specified number of cycles, time per cycle and amplitude.',
      sing: 'Play the selected Otto sound using the configured buzzer.',
      beep: 'Play a tone at the specified frequency and duration, followed by the specified silence. Durations are in milliseconds.',
      gesture: 'Perform the selected Otto gesture, combining movement and sound.'
    };
    const command = function command(opcode, text) {
      let args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      return {
        opcode,
        text,
        tooltip: message("sarduOtto.".concat(opcode, ".tooltip"), tooltips[opcode]),
        blockType: BlockType.COMMAND,
        hideFromPalette: hidden,
        arguments: args
      };
    };
    const message = (id, text) => this.formatMessage({
      id,
      default: text,
      description: "Otto DIY ".concat(id, " block")
    });
    const menuLabels = {
      'walk-forward': 'walk forward',
      'walk-backward': 'walk backward',
      'turn-left': 'turn left',
      'turn-right': 'turn right',
      'bend-left': 'bend left',
      'bend-right': 'bend right',
      'shake-left': 'shake left leg',
      'shake-right': 'shake right leg',
      jump: 'jump',
      'moonwalker-left': 'moonwalk left',
      'moonwalker-right': 'moonwalk right',
      'crusaito-forward': 'cross step forward',
      'crusaito-backward': 'cross step backward',
      'flapping-forward': 'flap forward',
      'flapping-backward': 'flap backward',
      swing: 'swing',
      'tiptoe-swing': 'tiptoe swing',
      jitter: 'jitter',
      updown: 'up and down',
      'ascending-turn': 'ascending turn',
      S_connection: 'connection',
      S_disconnection: 'disconnection',
      S_buttonPushed: 'button pressed',
      S_mode1: 'mode 1',
      S_mode2: 'mode 2',
      S_mode3: 'mode 3',
      S_surprise: 'surprise',
      S_OhOoh: 'oh-oh',
      S_OhOoh2: 'oh-oh 2',
      S_cuddly: 'cuddly',
      S_sleeping: 'sleeping',
      S_happy: 'happy',
      S_superHappy: 'very happy',
      S_happy_short: 'happy (short)',
      S_sad: 'sad',
      S_confused: 'confused',
      S_fart1: 'fart 1',
      S_fart2: 'fart 2',
      S_fart3: 'fart 3',
      OttoHappy: 'happy',
      OttoSuperHappy: 'very happy',
      OttoSad: 'sad',
      OttoSleeping: 'sleeping',
      OttoFart: 'fart',
      OttoConfused: 'confused',
      OttoLove: 'love',
      OttoAngry: 'angry',
      OttoFretful: 'restless',
      OttoMagic: 'magic',
      OttoWave: 'wave',
      OttoVictory: 'victory',
      OttoFail: 'failure'
    };
    const menu = values => ({
      acceptReporters: false,
      items: values.map(value => ({
        text: message("sarduOtto.menu.".concat(value), menuLabels[value]),
        value
      }))
    });
    return {
      id: 'sarduOtto',
      name: this.formatMessage({
        id: 'sarduOtto.name',
        default: 'Otto DIY',
        description: 'Otto DIY category'
      }),
      color1: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color2: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      color3: (0,_sardu_block_colors__WEBPACK_IMPORTED_MODULE_0__.hardwareColorAt)(0),
      blocks: [command('configure', message('sarduOtto.configure', 'set Otto left leg [YL] right leg [YR] left foot [RL] right foot [RR] buzzer [BUZZER]'), {
        YL: {
          type: ArgumentType.NUMBER,
          defaultValue: 2
        },
        YR: {
          type: ArgumentType.NUMBER,
          defaultValue: 3
        },
        RL: {
          type: ArgumentType.NUMBER,
          defaultValue: 4
        },
        RR: {
          type: ArgumentType.NUMBER,
          defaultValue: 5
        },
        BUZZER: {
          type: ArgumentType.NUMBER,
          defaultValue: 13
        }
      }), command('home', message('sarduOtto.home', 'move Otto to home position')), command('joint', message('sarduOtto.joint', 'move Otto [JOINT] to [ANGLE] degrees'), {
        JOINT: {
          type: ArgumentType.STRING,
          menu: 'OTTO_JOINT',
          defaultValue: 'YL'
        },
        ANGLE: {
          type: ArgumentType.NUMBER,
          defaultValue: 90
        }
      }), command('releaseServos', message('sarduOtto.releaseServos', 'release Otto servos')), command('move', message('sarduOtto.move', 'Otto [MOVE] [STEPS] steps in [TIME] ms'), {
        MOVE: {
          type: ArgumentType.STRING,
          menu: 'MOVE'
        },
        STEPS: {
          type: ArgumentType.NUMBER,
          defaultValue: 1
        },
        TIME: {
          type: ArgumentType.NUMBER,
          defaultValue: 1000
        }
      }), command('dance', message('sarduOtto.dance', 'Otto dance [DANCE] [STEPS] steps in [TIME] ms amplitude [HEIGHT]'), {
        DANCE: {
          type: ArgumentType.STRING,
          menu: 'DANCE'
        },
        STEPS: {
          type: ArgumentType.NUMBER,
          defaultValue: 1
        },
        TIME: {
          type: ArgumentType.NUMBER,
          defaultValue: 1000
        },
        HEIGHT: {
          type: ArgumentType.NUMBER,
          defaultValue: 20
        }
      }), command('sing', message('sarduOtto.sing', 'Otto sound [SOUND]'), {
        SOUND: {
          type: ArgumentType.STRING,
          menu: 'SOUND'
        }
      }), command('beep', message('sarduOtto.beep', 'Otto beep [FREQUENCY] Hz for [DURATION] ms silence [SILENCE] ms'), {
        FREQUENCY: {
          type: ArgumentType.NUMBER,
          defaultValue: 440
        },
        DURATION: {
          type: ArgumentType.NUMBER,
          defaultValue: 200
        },
        SILENCE: {
          type: ArgumentType.NUMBER,
          defaultValue: 50
        }
      }), command('gesture', message('sarduOtto.gesture', 'Otto gesture [GESTURE]'), {
        GESTURE: {
          type: ArgumentType.STRING,
          menu: 'GESTURE'
        }
      })].concat(quad.blocks),
      menus: _objectSpread(_objectSpread({}, quad.menus), {}, {
        OTTO_JOINT: {
          acceptReporters: false,
          items: _sardu_block_otto_poses__WEBPACK_IMPORTED_MODULE_3__.OTTO_JOINTS.map((value, index) => ({
            value,
            text: message("sarduOtto.calibration.".concat(['leftLeg', 'rightLeg', 'leftFoot', 'rightFoot'][index]), ['left leg', 'right leg', 'left foot', 'right foot'][index])
          }))
        },
        MOVE: menu(_sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.MOVEMENTS),
        DANCE: menu(_sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.DANCES),
        SOUND: menu(_sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.SOUNDS),
        GESTURE: menu(_sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.GESTURES)
      })
    };
  }
  _run(action, util) {
    var _this$runtime2;
    if (((_this$runtime2 = this.runtime) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.sarduEdu) === null || _this$runtime2 === void 0 || (_this$runtime2 = _this$runtime2.hardwareSelection) === null || _this$runtime2 === void 0 ? void 0 : _this$runtime2.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) return Promise.reject(new Error('SARDU-Block live transport is not connected for Otto'));
    if (action !== 'I') (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__.validateRobotLivePins)(this.runtime, util);
    for (var _len = arguments.length, values = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
      values[_key - 2] = arguments[_key];
    }
    return transport.runOtto(action, ...values);
  }
  _quad(action) {
    var _this$runtime3;
    let args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    let util = arguments.length > 2 ? arguments[2] : undefined;
    if (((_this$runtime3 = this.runtime) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.sarduEdu) === null || _this$runtime3 === void 0 || (_this$runtime3 = _this$runtime3.hardwareSelection) === null || _this$runtime3 === void 0 ? void 0 : _this$runtime3.mode) !== 'realtime') return;
    const transport = this.runtime.sarduEduLiveTransport;
    if (!(transport !== null && transport !== void 0 && transport.connected)) throw new Error('SARDU-Block Live transport is not connected for the quadruped');
    if (action !== 'configure') (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__.validateRobotLivePins)(this.runtime, util);
    return transport.runQuadruped(action, args);
  }
  quadConfigure(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__.validateRobotLiveStartup)(this.runtime, util);
    return this._quad('configure', args);
  }
  quadCalibrate(args, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__.validateRobotLiveStartup)(this.runtime, util, args.JOINT);
    return this._quad('calibrate', args, util);
  }
  quadHome(args, util) {
    return this._quad('home', args, util);
  }
  quadJoint(args, util) {
    return this._quad('joint', args, util);
  }
  quadMove(args, util) {
    return this._quad('move', args, util);
  }
  quadRelease(args, util) {
    return this._quad('release', args, util);
  }
  configure(a, util) {
    (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_5__.validateRobotLiveStartup)(this.runtime, util);
    return this._run('I', util, a.YL, a.YR, a.RL, a.RR, a.BUZZER);
  }
  home(args, util) {
    return this._run('H', util);
  }
  joint(args, util) {
    return this._run('J', util, args.JOINT, args.ANGLE);
  }
  releaseServos(args, util) {
    return this._run('R', util);
  }
  getIoRTAction(request) {
    return request.destination.selection.robotId === 'otto-diy-quadruped' ? (0,_sardu_block_iort_otto__WEBPACK_IMPORTED_MODULE_4__.compileIoRTQuadrupedAction)(request) : (0,_sardu_block_iort_otto__WEBPACK_IMPORTED_MODULE_4__.compileIoRTOttoAction)(request);
  }
  move(a, util) {
    return this._run('M', util, a.MOVE, a.STEPS, a.TIME);
  }
  dance(a, util) {
    return this._run('D', util, a.DANCE, a.STEPS, a.TIME, a.HEIGHT);
  }
  sing(a, util) {
    return this._run('S', util, _sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.SOUNDS.indexOf(a.SOUND) + 1);
  }
  beep(a, util) {
    return this._run('B', util, a.FREQUENCY, a.DURATION, a.SILENCE);
  }
  gesture(a, util) {
    return this._run('G', util, _sardu_firmata_otto__WEBPACK_IMPORTED_MODULE_2__.GESTURES.indexOf(a.GESTURE) + 1);
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Scratch3SarduOtto);

/***/ })

}]);
//# sourceMappingURL=hardware-sarduOtto.c8537c10d9588eaebe29.js.map
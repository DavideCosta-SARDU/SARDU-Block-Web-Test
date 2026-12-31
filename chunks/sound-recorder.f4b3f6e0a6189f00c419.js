(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["sound-recorder"],{

/***/ "./src/components/audio-trimmer/audio-trimmer.jsx":
/*!********************************************************!*\
  !*** ./src/components/audio-trimmer/audio-trimmer.jsx ***!
  \********************************************************/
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
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./audio-trimmer.css */ "./src/components/audio-trimmer/audio-trimmer.css");
/* harmony import */ var _selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./selection-handle.jsx */ "./src/components/audio-trimmer/selection-handle.jsx");
/* harmony import */ var _playhead_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./playhead.jsx */ "./src/components/audio-trimmer/playhead.jsx");







const AudioTrimmer = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimmer),
  ref: props.containerRef
}, props.trimStart === null ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimBackground, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].startTrimBackground),
  style: {
    width: "".concat(100 * props.trimStart, "%")
  },
  onMouseDown: props.onTrimStartMouseDown,
  onTouchStart: props.onTrimStartMouseDown
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimBackgroundMask)
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  handleStyle: _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].leftHandle
})), props.playhead ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_playhead_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  playbackPosition: props.playhead
}) : null, props.trimEnd === null ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimBackground, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].endTrimBackground),
  style: {
    left: "".concat(100 * props.trimEnd, "%"),
    width: "".concat(100 - 100 * props.trimEnd, "%")
  },
  onMouseDown: props.onTrimEndMouseDown,
  onTouchStart: props.onTrimEndMouseDown
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].absolute, _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].trimBackgroundMask)
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_selection_handle_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  handleStyle: _audio_trimmer_css__WEBPACK_IMPORTED_MODULE_3__["default"].rightHandle
})));
AudioTrimmer.propTypes = {
  containerRef: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func),
  onTrimEndMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onTrimStartMouseDown: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number),
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number),
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioTrimmer);

/***/ }),

/***/ "./src/components/meter/meter.jsx":
/*!****************************************!*\
  !*** ./src/components/meter/meter.jsx ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _meter_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./meter.css */ "./src/components/meter/meter.css");



const Meter = props => {
  const {
    level,
    width,
    height
  } = props;
  const nGreen = 11;
  const nYellow = 5;
  const nRed = 3;
  const nBars = nGreen + nYellow + nRed;
  const barSpacing = 2.5;
  const barRounding = 3;
  const barHeight = (height - barSpacing * (nBars + 1)) / nBars;
  const nBarsToMask = nBars - Math.floor(level * nBars);
  const scale = (nBarsToMask * (barHeight + barSpacing) + barSpacing / 2) / height;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].maskContainer,
    style: {
      height: "".concat(height, "px")
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
    className: _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].container,
    height: height,
    width: width
  }, Array(nBars).fill(0).map((value, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("rect", {
    className: index < nGreen ? _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].green : index < nGreen + nYellow ? _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].yellow : _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].red,
    height: barHeight,
    key: index,
    rx: barRounding,
    ry: barRounding,
    width: width - 2,
    x: 1,
    y: height - (barSpacing + barHeight) * (index + 1)
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _meter_css__WEBPACK_IMPORTED_MODULE_1__["default"].mask,
    style: {
      transform: "scaleY(".concat(scale, ")")
    }
  }));
};
Meter.propTypes = {
  height: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().number),
  level: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().number),
  width: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Meter);

/***/ }),

/***/ "./src/components/record-modal/playback-step.jsx":
/*!*******************************************************!*\
  !*** ./src/components/record-modal/playback-step.jsx ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../waveform/waveform.jsx */ "./src/components/waveform/waveform.jsx");
/* harmony import */ var _meter_meter_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../meter/meter.jsx */ "./src/components/meter/meter.jsx");
/* harmony import */ var _containers_audio_trimmer_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/audio-trimmer.jsx */ "./src/containers/audio-trimmer.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _record_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./record-modal.css */ "./src/components/record-modal/record-modal.css");
/* harmony import */ var _icon_back_svg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./icon--back.svg */ "./src/components/record-modal/icon--back.svg");
/* harmony import */ var _icon_stop_playback_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./icon--stop-playback.svg */ "./src/components/record-modal/icon--stop-playback.svg");
/* harmony import */ var _icon_play_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./icon--play.svg */ "./src/components/record-modal/icon--play.svg");











const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  stopMsg: {
    "id": "gui.playbackStep.stopMsg",
    "defaultMessage": "Stop"
  },
  playMsg: {
    "id": "gui.playbackStep.playMsg",
    "defaultMessage": "Play"
  },
  loadingMsg: {
    "id": "gui.playbackStep.loadingMsg",
    "defaultMessage": "Loading..."
  },
  saveMsg: {
    "id": "gui.playbackStep.saveMsg",
    "defaultMessage": "Save"
  },
  reRecordMsg: {
    "id": "gui.playbackStep.reRecordMsg",
    "defaultMessage": "Re-record"
  }
});
const PlaybackStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].visualizationContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].meterContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_meter_meter_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  height: 172,
  level: 0,
  width: 20
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].waveformContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  data: props.levels,
  height: 150,
  level: 0,
  width: 480
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_audio_trimmer_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  playhead: props.playhead,
  trimEnd: props.trimEnd,
  trimStart: props.trimStart,
  onSetTrimEnd: props.onSetTrimEnd,
  onSetTrimStart: props.onSetTrimStart
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].mainButtonRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].mainButton,
  onClick: props.playing ? props.onStopPlaying : props.onPlay
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  draggable: false,
  src: props.playing ? _icon_stop_playback_svg__WEBPACK_IMPORTED_MODULE_8__ : _icon_play_svg__WEBPACK_IMPORTED_MODULE_9__
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].playingText
}, props.playing ? props.intl.formatMessage(messages.stopMsg) : props.intl.formatMessage(messages.playMsg))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].buttonRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].rerecordButton,
  onClick: props.onBack
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  draggable: false,
  src: _icon_back_svg__WEBPACK_IMPORTED_MODULE_7__
}), props.intl.formatMessage(messages.reRecordMsg)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].okButton,
  disabled: props.encoding,
  onClick: props.onSubmit
}, props.encoding ? props.intl.formatMessage(messages.loadingMsg) : props.intl.formatMessage(messages.saveMsg))));
PlaybackStep.propTypes = {
  encoding: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().bool).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape.isRequired,
  levels: prop_types__WEBPACK_IMPORTED_MODULE_10___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_10___default().number)).isRequired,
  onBack: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  onSetTrimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  onSetTrimStart: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  onStopPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  onSubmit: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().func).isRequired,
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().number),
  playing: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().bool).isRequired,
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().number).isRequired,
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_10___default().number).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)(PlaybackStep));

/***/ }),

/***/ "./src/components/record-modal/record-modal.jsx":
/*!******************************************************!*\
  !*** ./src/components/record-modal/record-modal.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _containers_recording_step_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../containers/recording-step.jsx */ "./src/containers/recording-step.jsx");
/* harmony import */ var _containers_playback_step_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/playback-step.jsx */ "./src/containers/playback-step.jsx");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _record_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./record-modal.css */ "./src/components/record-modal/record-modal.css");








const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  title: {
    "id": "gui.recordModal.title",
    "defaultMessage": "Record Sound"
  }
});
const RecordModal = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].modalContent,
  contentLabel: props.intl.formatMessage(messages.title),
  onRequestClose: props.onCancel
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].body
}, props.samples ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_playback_step_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  encoding: props.encoding,
  levels: props.levels,
  playhead: props.playhead,
  playing: props.playing,
  sampleRate: props.sampleRate,
  samples: props.samples,
  trimEnd: props.trimEnd,
  trimStart: props.trimStart,
  onBack: props.onBack,
  onPlay: props.onPlay,
  onSetPlayhead: props.onSetPlayhead,
  onSetTrimEnd: props.onSetTrimEnd,
  onSetTrimStart: props.onSetTrimStart,
  onStopPlaying: props.onStopPlaying,
  onSubmit: props.onSubmit
}) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_recording_step_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  recording: props.recording,
  onRecord: props.onRecord,
  onStopRecording: props.onStopRecording
})));
RecordModal.propTypes = {
  encoding: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  levels: prop_types__WEBPACK_IMPORTED_MODULE_7___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_7___default().number)),
  onBack: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onPlay: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onRecord: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onSetPlayhead: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onSetTrimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onSetTrimStart: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onStopPlaying: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onStopRecording: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onSubmit: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().number),
  playing: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool),
  recording: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool),
  sampleRate: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().number),
  samples: prop_types__WEBPACK_IMPORTED_MODULE_7___default().instanceOf(Float32Array),
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().number).isRequired,
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().number).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(RecordModal));

/***/ }),

/***/ "./src/components/record-modal/recording-step.jsx":
/*!********************************************************!*\
  !*** ./src/components/record-modal/recording-step.jsx ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _meter_meter_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../meter/meter.jsx */ "./src/components/meter/meter.jsx");
/* harmony import */ var _waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../waveform/waveform.jsx */ "./src/components/waveform/waveform.jsx");
/* harmony import */ var _record_modal_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./record-modal.css */ "./src/components/record-modal/record-modal.css");
/* harmony import */ var _icon_stop_recording_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./icon--stop-recording.svg */ "./src/components/record-modal/icon--stop-recording.svg");








const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_1__.defineMessages)({
  beginRecord: {
    "id": "gui.recordingStep.beginRecord",
    "defaultMessage": "Begin recording by clicking the button below"
  },
  permission: {
    "id": "gui.recordingStep.permission",
    "defaultMessage": "{arrow}We need your permission to use your microphone"
  },
  stop: {
    "id": "gui.recordingStep.stop",
    "defaultMessage": "Stop recording"
  },
  record: {
    "id": "gui.recordingStep.record",
    "defaultMessage": "Record"
  }
});
const RecordingStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].visualizationContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].meterContainer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_meter_meter_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  height: 172,
  level: props.level,
  width: 20
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].waveformContainer
}, props.levels ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_waveform_waveform_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  data: props.levels,
  height: 150,
  level: 0,
  width: 440
}) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].helpText
}, props.listening ? props.intl.formatMessage(messages.beginRecord) : props.intl.formatMessage(messages.permission, {
  arrow: props.isRtl ? '↗️ \u00A0' : '↖️ \u00A0'
})))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].mainButtonRow
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].mainButton,
  disabled: !props.listening,
  onClick: props.recording ? props.onStopRecording : props.onRecord
}, props.recording ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
  draggable: false,
  src: _icon_stop_recording_svg__WEBPACK_IMPORTED_MODULE_6__
}) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].recordButton,
  height: "52",
  width: "52"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].recordButtonCircle,
  cx: "26",
  cy: "26",
  r: "25"
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].recordButtonCircleOutline,
  cx: "26",
  cy: "26",
  r: 27 + props.level * 5
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].helpText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
  className: _record_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].recordingText
}, props.recording ? props.intl.formatMessage(messages.stop) : props.intl.formatMessage(messages.record))))));
RecordingStep.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool),
  level: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().number),
  levels: prop_types__WEBPACK_IMPORTED_MODULE_7___default().arrayOf((prop_types__WEBPACK_IMPORTED_MODULE_7___default().number)),
  listening: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool),
  onRecord: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  onStopRecording: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func).isRequired,
  recording: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(RecordingStep));

/***/ }),

/***/ "./src/containers/audio-trimmer.jsx":
/*!******************************************!*\
  !*** ./src/containers/audio-trimmer.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_audio_trimmer_audio_trimmer_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/audio-trimmer/audio-trimmer.jsx */ "./src/components/audio-trimmer/audio-trimmer.jsx");
/* harmony import */ var _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/drag-recognizer */ "./src/lib/drag-recognizer.js");





const MIN_LENGTH = 0.01; // Used to stop sounds being trimmed smaller than 1%

class AudioTrimmer extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleTrimStartMouseDown', 'handleTrimEndMouseDown', 'handleTrimStartMouseMove', 'handleTrimEndMouseMove', 'storeRef']);
    this.trimStartDragRecognizer = new _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_3__["default"]({
      onDrag: this.handleTrimStartMouseMove,
      touchDragAngle: 90,
      distanceThreshold: 0
    });
    this.trimEndDragRecognizer = new _lib_drag_recognizer__WEBPACK_IMPORTED_MODULE_3__["default"]({
      onDrag: this.handleTrimEndMouseMove,
      touchDragAngle: 90,
      distanceThreshold: 0
    });
  }
  handleTrimStartMouseMove(currentOffset, initialOffset) {
    const dx = (currentOffset.x - initialOffset.x) / this.containerSize;
    const newTrim = Math.max(0, Math.min(this.props.trimEnd - MIN_LENGTH, this.initialTrim + dx));
    this.props.onSetTrimStart(newTrim);
  }
  handleTrimEndMouseMove(currentOffset, initialOffset) {
    const dx = (currentOffset.x - initialOffset.x) / this.containerSize;
    const newTrim = Math.min(1, Math.max(this.props.trimStart + MIN_LENGTH, this.initialTrim + dx));
    this.props.onSetTrimEnd(newTrim);
  }
  handleTrimStartMouseDown(e) {
    this.containerSize = this.containerElement.getBoundingClientRect().width;
    this.trimStartDragRecognizer.start(e);
    this.initialTrim = this.props.trimStart;
  }
  handleTrimEndMouseDown(e) {
    this.containerSize = this.containerElement.getBoundingClientRect().width;
    this.trimEndDragRecognizer.start(e);
    this.initialTrim = this.props.trimEnd;
  }
  storeRef(el) {
    this.containerElement = el;
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_audio_trimmer_audio_trimmer_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      containerRef: this.storeRef,
      playhead: this.props.playhead,
      trimEnd: this.props.trimEnd,
      trimStart: this.props.trimStart,
      onTrimEndMouseDown: this.handleTrimEndMouseDown,
      onTrimStartMouseDown: this.handleTrimStartMouseDown
    });
  }
}
AudioTrimmer.propTypes = {
  onSetTrimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onSetTrimStart: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  playhead: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
  trimEnd: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
  trimStart: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioTrimmer);

/***/ }),

/***/ "./src/containers/playback-step.jsx":
/*!******************************************!*\
  !*** ./src/containers/playback-step.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_record_modal_playback_step_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/record-modal/playback-step.jsx */ "./src/components/record-modal/playback-step.jsx");
/* harmony import */ var _lib_audio_audio_buffer_player_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/audio/audio-buffer-player.js */ "./src/lib/audio/audio-buffer-player.js");
const _excluded = ["sampleRate", "onPlay", "onStopPlaying", "onSetPlayhead"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }





class PlaybackStep extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handlePlay', 'handleStopPlaying']);
  }
  componentDidMount() {
    this.audioBufferPlayer = new _lib_audio_audio_buffer_player_js__WEBPACK_IMPORTED_MODULE_3__["default"](this.props.samples, this.props.sampleRate);
  }
  componentWillUnmount() {
    this.audioBufferPlayer.stop();
  }
  handlePlay() {
    this.audioBufferPlayer.play(this.props.trimStart, this.props.trimEnd, this.props.onSetPlayhead, this.props.onStopPlaying);
    this.props.onPlay();
  }
  handleStopPlaying() {
    this.audioBufferPlayer.stop();
    this.props.onStopPlaying();
  }
  render() {
    const _this$props = this.props,
      {
        sampleRate,
        // eslint-disable-line no-unused-vars
        onPlay,
        // eslint-disable-line no-unused-vars
        onStopPlaying,
        // eslint-disable-line no-unused-vars
        onSetPlayhead // eslint-disable-line no-unused-vars
      } = _this$props,
      componentProps = _objectWithoutProperties(_this$props, _excluded);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_record_modal_playback_step_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _extends({
      onPlay: this.handlePlay,
      onStopPlaying: this.handleStopPlaying
    }, componentProps));
  }
}
PlaybackStep.propTypes = _objectSpread({
  sampleRate: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number).isRequired,
  samples: prop_types__WEBPACK_IMPORTED_MODULE_4___default().instanceOf(Float32Array).isRequired
}, _components_record_modal_playback_step_jsx__WEBPACK_IMPORTED_MODULE_2__["default"].propTypes);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PlaybackStep);

/***/ }),

/***/ "./src/containers/record-modal.jsx":
/*!*****************************************!*\
  !*** ./src/containers/record-modal.jsx ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/audio/audio-util.js */ "./src/lib/audio/audio-util.js");
/* harmony import */ var _components_record_modal_record_modal_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/record-modal/record-modal.jsx */ "./src/components/record-modal/record-modal.jsx");
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");








class RecordModal extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleRecord', 'handleStopRecording', 'handlePlay', 'handleStopPlaying', 'handleBack', 'handleSubmit', 'handleCancel', 'handleSetPlayhead', 'handleSetTrimStart', 'handleSetTrimEnd']);
    this.state = {
      samples: null,
      encoding: false,
      levels: null,
      playhead: null,
      playing: false,
      recording: false,
      sampleRate: null,
      trimStart: 0,
      trimEnd: 1
    };
  }
  handleRecord() {
    this.setState({
      recording: true
    });
  }
  handleStopRecording(samples, sampleRate, levels, trimStart, trimEnd) {
    if (samples.length > 0) {
      this.setState({
        samples,
        sampleRate,
        levels,
        trimStart,
        trimEnd,
        recording: false
      });
    }
  }
  handlePlay() {
    this.setState({
      playing: true
    });
  }
  handleStopPlaying() {
    this.setState({
      playing: false,
      playhead: null
    });
  }
  handleBack() {
    this.setState({
      playing: false,
      samples: null
    });
  }
  handleSetTrimEnd(trimEnd) {
    this.setState({
      trimEnd
    });
  }
  handleSetTrimStart(trimStart) {
    this.setState({
      trimStart
    });
  }
  handleSetPlayhead(playhead) {
    this.setState({
      playhead
    });
  }
  handleSubmit() {
    this.setState({
      encoding: true
    }, () => {
      const sampleCount = this.state.samples.length;
      const startIndex = Math.floor(this.state.trimStart * sampleCount);
      const endIndex = Math.floor(this.state.trimEnd * sampleCount);
      const clippedSamples = this.state.samples.slice(startIndex, endIndex);
      (0,_lib_audio_audio_util_js__WEBPACK_IMPORTED_MODULE_4__.encodeAndAddSoundToVM)(this.props.vm, clippedSamples, this.state.sampleRate, 'recording1', () => {
        this.props.onClose();
        this.props.onNewSound();
      });
    });
  }
  handleCancel() {
    this.props.onClose();
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_record_modal_record_modal_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      encoding: this.state.encoding,
      levels: this.state.levels,
      playhead: this.state.playhead,
      playing: this.state.playing,
      recording: this.state.recording,
      sampleRate: this.state.sampleRate,
      samples: this.state.samples,
      trimEnd: this.state.trimEnd,
      trimStart: this.state.trimStart,
      onBack: this.handleBack,
      onCancel: this.handleCancel,
      onPlay: this.handlePlay,
      onRecord: this.handleRecord,
      onSetPlayhead: this.handleSetPlayhead,
      onSetTrimEnd: this.handleSetTrimEnd,
      onSetTrimStart: this.handleSetTrimStart,
      onStopPlaying: this.handleStopPlaying,
      onStopRecording: this.handleStopRecording,
      onSubmit: this.handleSubmit
    });
  }
}
RecordModal.propTypes = {
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onNewSound: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_7___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_2___default()))
};
const mapStateToProps = state => ({
  vm: state.scratchGui.vm
});
const mapDispatchToProps = dispatch => ({
  onClose: () => {
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_6__.closeSoundRecorder)());
  }
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps, mapDispatchToProps)(RecordModal));

/***/ }),

/***/ "./src/containers/recording-step.jsx":
/*!*******************************************!*\
  !*** ./src/containers/recording-step.jsx ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_record_modal_recording_step_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/record-modal/recording-step.jsx */ "./src/components/record-modal/recording-step.jsx");
/* harmony import */ var _lib_audio_audio_recorder_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/audio/audio-recorder.js */ "./src/lib/audio/audio-recorder.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
const _excluded = ["onRecord", "onStopRecording"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }







const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  alertMsg: {
    "id": "gui.recordingStep.alertMsg",
    "defaultMessage": "Could not start recording"
  }
});
class RecordingStep extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handleRecord', 'handleStopRecording', 'handleStarted', 'handleLevelUpdate', 'handleRecordingError']);
    this.state = {
      listening: false,
      level: 0,
      levels: null
    };
  }
  componentDidMount() {
    this.audioRecorder = new _lib_audio_audio_recorder_js__WEBPACK_IMPORTED_MODULE_3__["default"]();
    this.audioRecorder.startListening(this.handleStarted, this.handleLevelUpdate, this.handleRecordingError);
  }
  componentWillUnmount() {
    this.audioRecorder.dispose();
  }
  handleStarted() {
    this.setState({
      listening: true
    });
  }
  handleRecordingError() {
    this.setState({
      listening: false
    });
    (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_4__.showAlert)(this.props.intl.formatMessage(messages.alertMsg), 'error');
  }
  handleLevelUpdate(level) {
    this.setState({
      level: level,
      levels: this.props.recording ? (this.state.levels || []).concat([level]) : this.state.levels
    });
  }
  handleRecord() {
    this.audioRecorder.startRecording();
    this.props.onRecord();
  }
  handleStopRecording() {
    const {
      samples,
      sampleRate,
      levels,
      trimStart,
      trimEnd
    } = this.audioRecorder.stop();
    this.props.onStopRecording(samples, sampleRate, levels, trimStart, trimEnd);
  }
  render() {
    const _this$props = this.props,
      {
        onRecord,
        // eslint-disable-line no-unused-vars
        onStopRecording // eslint-disable-line no-unused-vars
      } = _this$props,
      componentProps = _objectWithoutProperties(_this$props, _excluded);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_record_modal_recording_step_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _extends({
      level: this.state.level,
      levels: this.state.levels,
      listening: this.state.listening,
      onRecord: this.handleRecord,
      onStopRecording: this.handleStopRecording
    }, componentProps));
  }
}
RecordingStep.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape.isRequired,
  onRecord: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  onStopRecording: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func).isRequired,
  recording: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)(RecordingStep));

/***/ }),

/***/ "./src/lib/audio/audio-recorder.js":
/*!*****************************************!*\
  !*** ./src/lib/audio/audio-recorder.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var get_float_time_domain_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! get-float-time-domain-data */ "./node_modules/get-float-time-domain-data/lib/get-float-time-domain-data.js");
/* harmony import */ var get_float_time_domain_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(get_float_time_domain_data__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _editor_media_inputs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../editor-media-inputs */ "./src/lib/editor-media-inputs.js");
/* harmony import */ var _shared_audio_context_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shared-audio-context.js */ "./src/lib/audio/shared-audio-context.js");
/* harmony import */ var _audio_util_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./audio-util.js */ "./src/lib/audio/audio-util.js");




class AudioRecorder {
  constructor() {
    this.audioContext = new _shared_audio_context_js__WEBPACK_IMPORTED_MODULE_2__["default"]();
    this.bufferLength = 8192;
    this.userMediaStream = null;
    this.mediaStreamSource = null;
    this.sourceNode = null;
    this.scriptProcessorNode = null;
    this.recordedSamples = 0;
    this.recording = false;
    this.buffers = [];
    this.disposed = false;
  }
  startListening(onStarted, onUpdate, onError) {
    try {
      (0,_editor_media_inputs__WEBPACK_IMPORTED_MODULE_1__.requestEditorMedia)({
        audio: true
      }, {
        manual: true,
        source: 'recording'
      }).then(userMediaStream => {
        if (this.disposed) {
          userMediaStream.getTracks().forEach(track => track.stop());
          return;
        }
        this.attachUserMediaStream(userMediaStream, onUpdate);
        for (const track of userMediaStream.getAudioTracks()) {
          const onStopped = () => {
            if (this.disposed) return;
            this.dispose();
            onError(new Error('Microphone stopped.'));
          };
          track.addEventListener('sardu-block-media-stopped', onStopped, {
            once: true
          });
          track.addEventListener('ended', onStopped, {
            once: true
          });
        }
        onStarted();
      }).catch(e => {
        if (!this.disposed) {
          if (this.userMediaStream) this.dispose();
          onError(e);
        }
      });
    } catch (e) {
      if (!this.disposed) {
        onError(e);
      }
    }
  }
  startRecording() {
    this.recording = true;
  }
  attachUserMediaStream(userMediaStream, onUpdate) {
    this.userMediaStream = userMediaStream;
    this.mediaStreamSource = this.audioContext.createMediaStreamSource(userMediaStream);
    this.sourceNode = this.audioContext.createGain();
    this.scriptProcessorNode = this.audioContext.createScriptProcessor(this.bufferLength, 1, 1);
    this.scriptProcessorNode.onaudioprocess = processEvent => {
      if (this.recording && !this.disposed) {
        this.buffers.push(new Float32Array(processEvent.inputBuffer.getChannelData(0)));
      }
    };
    this.analyserNode = this.audioContext.createAnalyser();
    this.analyserNode.fftSize = 2048;
    const bufferLength = this.analyserNode.frequencyBinCount;
    const dataArray = new Float32Array(bufferLength);
    const update = () => {
      if (this.disposed) return;
      this.analyserNode.getFloatTimeDomainData(dataArray);
      onUpdate((0,_audio_util_js__WEBPACK_IMPORTED_MODULE_3__.computeRMS)(dataArray));
      requestAnimationFrame(update);
    };
    requestAnimationFrame(update);

    // Wire everything together, ending in the destination
    this.mediaStreamSource.connect(this.sourceNode);
    this.sourceNode.connect(this.analyserNode);
    this.analyserNode.connect(this.scriptProcessorNode);
    this.scriptProcessorNode.connect(this.audioContext.destination);
  }
  stop() {
    const buffer = new Float32Array(this.buffers.length * this.bufferLength);
    let offset = 0;
    for (let i = 0; i < this.buffers.length; i++) {
      const bufferChunk = this.buffers[i];
      buffer.set(bufferChunk, offset);
      offset += bufferChunk.length;
    }
    const chunkLevels = (0,_audio_util_js__WEBPACK_IMPORTED_MODULE_3__.computeChunkedRMS)(buffer);
    const maxRMS = Math.max.apply(null, chunkLevels);
    const threshold = maxRMS / 8;
    let firstChunkAboveThreshold = null;
    let lastChunkAboveThreshold = null;
    for (let i = 0; i < chunkLevels.length; i++) {
      if (chunkLevels[i] > threshold) {
        if (firstChunkAboveThreshold === null) firstChunkAboveThreshold = i + 1;
        lastChunkAboveThreshold = i + 1;
      }
    }
    let trimStart = Math.max(2, firstChunkAboveThreshold - 2) / this.buffers.length;
    let trimEnd = Math.min(this.buffers.length - 2, lastChunkAboveThreshold + 2) / this.buffers.length;

    // With very few samples, the automatic trimming can produce invalid values
    if (trimStart >= trimEnd) {
      trimStart = 0;
      trimEnd = 1;
    }
    return {
      levels: chunkLevels,
      samples: buffer,
      sampleRate: this.audioContext.sampleRate,
      trimStart: trimStart,
      trimEnd: trimEnd
    };
  }
  dispose() {
    var _this$userMediaStream, _this$scriptProcessor, _this$analyserNode, _this$sourceNode, _this$mediaStreamSour;
    if (this.disposed) return;
    this.disposed = true;
    (_this$userMediaStream = this.userMediaStream) === null || _this$userMediaStream === void 0 || _this$userMediaStream.getTracks().filter(track => track.readyState !== 'ended').forEach(track => track.stop());
    if (this.scriptProcessorNode) this.scriptProcessorNode.onaudioprocess = null;
    (_this$scriptProcessor = this.scriptProcessorNode) === null || _this$scriptProcessor === void 0 || _this$scriptProcessor.disconnect();
    (_this$analyserNode = this.analyserNode) === null || _this$analyserNode === void 0 || _this$analyserNode.disconnect();
    (_this$sourceNode = this.sourceNode) === null || _this$sourceNode === void 0 || _this$sourceNode.disconnect();
    (_this$mediaStreamSour = this.mediaStreamSource) === null || _this$mediaStreamSour === void 0 || _this$mediaStreamSour.disconnect();
  }
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AudioRecorder);

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/meter/meter.css":
/*!********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/meter/meter.css ***!
  \********************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .meter_green_l0EgI {\n    fill: rgb(171, 220, 170);\n    stroke: rgb(174, 211, 168);\n} .meter_yellow_SSTGF {\n    fill: rgb(251, 219, 130);\n    stroke: rgb(239, 212, 134);\n} .meter_red_LCWeS {\n    fill: rgb(251, 194, 142);\n    stroke: rgb(235, 189, 142);\n} .meter_mask-container_sAWRb {\n    position: relative;\n} .meter_mask_KSDau {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 100%;\n    width: 100%;\n    transform-origin: top;\n    will-change: transform;\n    background: hsla(215, 100%, 95%, 1);\n    opacity: 0.75;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/meter/meter.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,wBAAwB;IACxB,0BAA0B;AAC9B,EAEA;IACI,wBAAwB;IACxB,0BAA0B;AAC9B,EAEA;IACI,wBAAwB;IACxB,0BAA0B;AAC9B,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,YAAY;IACZ,WAAW;IACX,qBAAqB;IACrB,sBAAsB;IACtB,mCAAuB;IACvB,aAAa;AACjB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.green {\n    fill: rgb(171, 220, 170);\n    stroke: rgb(174, 211, 168);\n}\n\n.yellow {\n    fill: rgb(251, 219, 130);\n    stroke: rgb(239, 212, 134);\n}\n\n.red {\n    fill: rgb(251, 194, 142);\n    stroke: rgb(235, 189, 142);\n}\n\n.mask-container {\n    position: relative;\n}\n\n.mask {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 100%;\n    width: 100%;\n    transform-origin: top;\n    will-change: transform;\n    background: $ui-primary;\n    opacity: 0.75;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"green": "meter_green_l0EgI",
	"yellow": "meter_yellow_SSTGF",
	"red": "meter_red_LCWeS",
	"mask-container": "meter_mask-container_sAWRb",
	"maskContainer": "meter_mask-container_sAWRb",
	"mask": "meter_mask_KSDau"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/record-modal/record-modal.css":
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/record-modal/record-modal.css ***!
  \**********************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .record-modal_modal-content_YXxUQ {\n    width: 600px;\n} .record-modal_body_jBbNz {\n    background: hsla(0, 100%, 100%, 1);\n    padding: 1.5rem 2.25rem;\n} .record-modal_visualization-container_f9ZvX {\n    display: flex;\n    justify-content: space-around;\n} .record-modal_meter-container_xHLmi, .record-modal_waveform-container_GQD\\+w {\n    background: hsla(215, 100%, 95%, 1);\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    border-radius: 5px;\n    padding: 3px;\n    /* Force these to be on their own render layer because they update often */\n    transform: translateZ(0);\n} .record-modal_meter-container_xHLmi {\n    margin-right: 5px;\n    height: 180px;\n} .record-modal_waveform-container_GQD\\+w {\n    display: flex;\n    justify-content: space-around;\n    align-items: center;\n    width: 100%;\n    height: 180px;\n    position: relative;\n} .record-modal_help-text_BLuQZ {\n    margin: 10px auto 0;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: rgb(167, 170, 181);\n    font-size: 0.95rem;\n    font-weight: 500;\n} .record-modal_playing-text_QLt51 {\n    color: #003366;\n} .record-modal_recording-text_Ya2cr {\n    color: hsla(20, 100%, 55%, 1);\n} .record-modal_main-button-row_c9\\+Lv {\n    display: flex;\n    justify-content: space-around;\n    margin-top: 15px;\n} .record-modal_main-button-row_c9\\+Lv button {\n    padding: 0.5rem 0.75rem;\n    border-radius: 0.25rem;\n    background: transparent;\n    border: none;\n} .record-modal_main-button-row_c9\\+Lv button:disabled {\n    opacity: 0.25;\n} .record-modal_main-button-row_c9\\+Lv button:active, .record-modal_main-button-row_c9\\+Lv button:focus {\n    outline: none;\n} .record-modal_button-row_Hei\\+L {\n    font-weight: bolder;\n    text-align: right;\n    display: flex;\n    justify-content: space-between;\n} .record-modal_button-row_Hei\\+L button {\n    padding: 0.75rem 1rem;\n    border-radius: 0.25rem;\n    background: white;\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\n    font-weight: 600;\n    font-size: 0.85rem;\n    color: #003366;\n} .record-modal_button-row_Hei\\+L button.record-modal_ok-button_42dFs {\n    background: #003366;\n    border: #003366;\n    color: white;\n} .record-modal_button-row_Hei\\+L button + button {\n    margin-left: 0.5rem;\n} .record-modal_main-button_2on8m {\n    text-align: center;\n} /* Increase specificity to make sure this wins out over normalize.css */ svg.record-modal_record-button_gNcac {\n    overflow: visible;\n} .record-modal_record-button-circle_8xXhB {\n    fill: hsla(20, 100%, 55%, 1);\n    stroke: hsla(20, 100%, 45%, 1);\n} .record-modal_record-button-circle-outline_brMPy {\n    fill: hsla(20, 100%, 55%, 1);\n    opacity: 0.2;\n    transition: 0.1s;\n} [dir=\"rtl\"] .record-modal_rerecord-button_pkUlv img {\n    transform: scaleX(-1);\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/record-modal/record-modal.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,YAAY;AAChB,EAEA;IACI,kCAAqB;IACrB,uBAAuB;AAC3B,EAEA;IACI,aAAa;IACb,6BAA6B;AACjC,EAEA;IACI,mCAAuB;IACvB,uCAAuC;IACvC,kBAAkB;IAClB,YAAY;IACZ,0EAA0E;IAC1E,wBAAwB;AAC5B,EAEA;IACI,iBAAiB;IACjB,aAAa;AACjB,EAEA;IACI,aAAa;IACb,6BAA6B;IAC7B,mBAAmB;IACnB,WAAW;IACX,aAAa;IACb,kBAAkB;AACtB,EAEA;IACI,mBAAmB;IACnB,uFAAuF;IACvF,yBAAyB;IACzB,kBAAkB;IAClB,gBAAgB;AACpB,EAEA;IACI,cAAuB;AAC3B,EAEA;IACI,6BAAmB;AACvB,EAEA;IACI,aAAa;IACb,6BAA6B;IAC7B,gBAAgB;AACpB,EAEA;IACI,uBAAuB;IACvB,sBAAsB;IACtB,uBAAuB;IACvB,YAAY;AAChB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,mBAAmB;IACnB,iBAAiB;IACjB,aAAa;IACb,8BAA8B;AAClC,EAEA;IACI,qBAAqB;IACrB,sBAAsB;IACtB,iBAAiB;IACjB,uCAAuC;IACvC,gBAAgB;IAChB,kBAAkB;IAClB,cAAuB;AAC3B,EAEA;IACI,mBAA4B;IAC5B,eAAwB;IACxB,YAAY;AAChB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,kBAAkB;AACtB,EAEA,uEAAuE,EACvE;IACI,iBAAiB;AACrB,EAEA;IACI,4BAAkB;IAClB,8BAAqB;AACzB,EAEA;IACI,4BAAkB;IAClB,YAAY;IACZ,gBAAgB;AACpB,EAEA;IACI,qBAAqB;AACzB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.modal-content {\n    width: 600px;\n}\n\n.body {\n    background: $ui-white;\n    padding: 1.5rem 2.25rem;\n}\n\n.visualization-container {\n    display: flex;\n    justify-content: space-around;\n}\n\n.meter-container, .waveform-container {\n    background: $ui-primary;\n    border: 1px solid $ui-black-transparent;\n    border-radius: 5px;\n    padding: 3px;\n    /* Force these to be on their own render layer because they update often */\n    transform: translateZ(0);\n}\n\n.meter-container {\n    margin-right: 5px;\n    height: 180px;\n}\n\n.waveform-container {\n    display: flex;\n    justify-content: space-around;\n    align-items: center;\n    width: 100%;\n    height: 180px;\n    position: relative;\n}\n\n.help-text {\n    margin: 10px auto 0;\n    font-family: var(--sardu-block-font-ui, \"Helvetica Neue\", Helvetica, Arial, sans-serif);\n    color: rgb(167, 170, 181);\n    font-size: 0.95rem;\n    font-weight: 500;\n}\n\n.playing-text {\n    color: $looks-secondary;\n}\n\n.recording-text {\n    color: $red-primary;\n}\n\n.main-button-row {\n    display: flex;\n    justify-content: space-around;\n    margin-top: 15px;\n}\n\n.main-button-row button {\n    padding: 0.5rem 0.75rem;\n    border-radius: 0.25rem;\n    background: transparent;\n    border: none;\n}\n\n.main-button-row button:disabled {\n    opacity: 0.25;\n}\n\n.main-button-row button:active, .main-button-row button:focus {\n    outline: none;\n}\n\n.button-row {\n    font-weight: bolder;\n    text-align: right;\n    display: flex;\n    justify-content: space-between;\n}\n\n.button-row button {\n    padding: 0.75rem 1rem;\n    border-radius: 0.25rem;\n    background: white;\n    border: 1px solid $ui-black-transparent;\n    font-weight: 600;\n    font-size: 0.85rem;\n    color: $looks-secondary;\n}\n\n.button-row button.ok-button {\n    background: $looks-secondary;\n    border: $looks-secondary;\n    color: white;\n}\n\n.button-row button + button {\n    margin-left: 0.5rem;\n}\n\n.main-button {\n    text-align: center;\n}\n\n/* Increase specificity to make sure this wins out over normalize.css */\nsvg.record-button {\n    overflow: visible;\n}\n\n.record-button-circle {\n    fill: $red-primary;\n    stroke: $red-tertiary;\n}\n\n.record-button-circle-outline {\n    fill: $red-primary;\n    opacity: 0.2;\n    transition: 0.1s;\n}\n\n[dir=\"rtl\"] .rerecord-button img {\n    transform: scaleX(-1);\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-content": "record-modal_modal-content_YXxUQ",
	"modalContent": "record-modal_modal-content_YXxUQ",
	"body": "record-modal_body_jBbNz",
	"visualization-container": "record-modal_visualization-container_f9ZvX",
	"visualizationContainer": "record-modal_visualization-container_f9ZvX",
	"meter-container": "record-modal_meter-container_xHLmi",
	"meterContainer": "record-modal_meter-container_xHLmi",
	"waveform-container": "record-modal_waveform-container_GQD+w",
	"waveformContainer": "record-modal_waveform-container_GQD+w",
	"help-text": "record-modal_help-text_BLuQZ",
	"helpText": "record-modal_help-text_BLuQZ",
	"playing-text": "record-modal_playing-text_QLt51",
	"playingText": "record-modal_playing-text_QLt51",
	"recording-text": "record-modal_recording-text_Ya2cr",
	"recordingText": "record-modal_recording-text_Ya2cr",
	"main-button-row": "record-modal_main-button-row_c9+Lv",
	"mainButtonRow": "record-modal_main-button-row_c9+Lv",
	"button-row": "record-modal_button-row_Hei+L",
	"buttonRow": "record-modal_button-row_Hei+L",
	"ok-button": "record-modal_ok-button_42dFs",
	"okButton": "record-modal_ok-button_42dFs",
	"main-button": "record-modal_main-button_2on8m",
	"mainButton": "record-modal_main-button_2on8m",
	"record-button": "record-modal_record-button_gNcac",
	"recordButton": "record-modal_record-button_gNcac",
	"record-button-circle": "record-modal_record-button-circle_8xXhB",
	"recordButtonCircle": "record-modal_record-button-circle_8xXhB",
	"record-button-circle-outline": "record-modal_record-button-circle-outline_brMPy",
	"recordButtonCircleOutline": "record-modal_record-button-circle-outline_brMPy",
	"rerecord-button": "record-modal_rerecord-button_pkUlv",
	"rerecordButton": "record-modal_rerecord-button_pkUlv"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/get-float-time-domain-data/lib/get-float-time-domain-data.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/get-float-time-domain-data/lib/get-float-time-domain-data.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


if (__webpack_require__.g.AnalyserNode && !__webpack_require__.g.AnalyserNode.prototype.getFloatTimeDomainData) {
  var uint8 = new Uint8Array(2048);
  __webpack_require__.g.AnalyserNode.prototype.getFloatTimeDomainData = function(array) {
    this.getByteTimeDomainData(uint8);
    for (var i = 0, imax = array.length; i < imax; i++) {
      array[i] = (uint8[i] - 128) * 0.0078125;
    }
  };
}


/***/ }),

/***/ "./src/components/meter/meter.css":
/*!****************************************!*\
  !*** ./src/components/meter/meter.css ***!
  \****************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./meter.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/meter/meter.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_meter_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/record-modal/record-modal.css":
/*!******************************************************!*\
  !*** ./src/components/record-modal/record-modal.css ***!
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./record-modal.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/record-modal/record-modal.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_record_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/record-modal/icon--back.svg":
/*!****************************************************!*\
  !*** ./src/components/record-modal/icon--back.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjE4cHgiIGhlaWdodD0iOHB4IiB2aWV3Qm94PSIwIDAgMTggOCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDMuMiAoMzkwNjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPnJlLXJlY29yZDwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00NDYuMDAwMDAwLCAtNDU0LjAwMDAwMCkiIGZpbGw9IiMwMDMzNjYiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC00LS0tUGxheWluZy1UcmltIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUmUtcmVjb3JkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MzQuMDAwMDAwLCA0MDAuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTIzLjY5NTE3NzMsMTguMDg4NjI3MiBMMjAuNTA4NTIwNCwyMS4yODA2ODQxIEMyMC4yNjkxMTYyLDIxLjUxNDY4ODMgMTkuOTQ1MTEwNCwyMS42NDY2OTA3IDE5LjYwODUwNDQsMjEuNjQ2NjkwNyBDMTkuMjczMDk4NCwyMS42NDY2OTA3IDE4Ljk0OTA5MjYsMjEuNTE0Njg4MyAxOC43MDg0ODgzLDIxLjI4MDY4NDEgTDE1LjUyMzAzMTUsMTguMDg4NjI3MiBDMTUuMTU3MDI1LDE3LjcyMjYyMDcgMTUuMDQ5MDIzLDE3LjE3NjYxMDkgMTUuMjQ3MDI2NiwxNi43MDI2MDI1IEMxNS40NDUwMzAxLDE2LjIyODU5NCAxNS45MDEwMzgyLDE1LjkyMjU4ODYgMTYuNDE3MDQ3NCwxNS45MjI1ODg2IEwxNy41NjMwNjc5LDE1LjkyMjU4ODYgQzE3LjUzMzA2NzMsMTUuNjQ2NTgzNiAxNy40NTUwNjYsMTUuMzM0NTc4MSAxNy4zMjMwNjM2LDE1LjAwNDU3MjIgQzE3LjI4MTY2MjksMTQuOTA4NTcwNSAxNy4yMzkwNjIxLDE0LjgxMjU2ODggMTcuMTkxMDYxMiwxNC43MTY1NjcgQzE3LjEyNTA2MDEsMTQuNjA4NTY1MSAxNy4xMzE2NjAyLDE0LjU3ODU2NDYgMTcuMDQxMDU4NiwxNC40NDY1NjIyIEMxNi44OTcwNTYsMTQuMjMwNTU4NCAxNi43NjUwNTM2LDE0LjA2ODU1NTUgMTYuNjA4NDUwOSwxMy44ODI1NTIyIEMxNi4yOTEwNDUyLDEzLjU0MDU0NjEgMTUuOTA3MDM4MywxMy4yNDY1NDA4IDE1LjQ5OTAzMTEsMTMuMDMwNTM3IEMxNS4wODUwMjM3LDEyLjgxNDUzMzEgMTQuNjUzMDE2LDEyLjY4MjUzMDggMTQuMjY5MDA5MSwxMi42MTA1Mjk1IEMxMy44OTEwMDI0LDEyLjU0NDUyODMgMTMuNTQyOTk2MiwxMi41Mzg1MjgyIDEzLjMzODk5MjUsMTIuNTM4NTI4MiBDMTMuMjM2OTkwNywxMi41MzI1MjgxIDEzLjEwNDk4ODQsMTIuNTU2NTI4NSAxMy4wMzg5ODcyLDEyLjU2MjUyODYgQzEyLjk2Njk4NTksMTIuNTY4NTI4NyAxMi45MjQ5ODUyLDEyLjU3NDUyODggMTIuOTI0OTg1MiwxMi41NzQ1Mjg4IEMxMi40OTg5Nzc2LDEyLjYxNjUyOTYgMTIuMTE0OTcwNywxMi4zMDQ1MjQgMTIuMDcyOTcsMTEuODc4NTE2NCBDMTIuMDM2OTY5MywxMS41MTg1MSAxMi4yNDY5NzMxLDExLjE5NDUwNDIgMTIuNTY0OTc4NywxMS4wNzQ1MDIxIEMxMi41NjQ5Nzg3LDExLjA3NDUwMjEgMTIuNjA2OTc5NSwxMS4wNTY1MDE4IDEyLjY3Mjk4MDcsMTEuMDMyNTAxMyBDMTIuNzUwOTgyLDExLjAwODUwMDkgMTIuODIyOTgzMywxMC45NjY1MDAxIDEyLjk5MDk4NjMsMTAuOTE4NDk5MyBDMTMuMzI2OTkyMywxMC44MTY0OTc1IDEzLjc1Mjk5OTksMTAuNzA4NDk1NSAxNC4zMTEwMDk5LDEwLjY1NDQ5NDYgQzE0Ljg2MzAxOTcsMTAuNjA2NDkzNyAxNS41MjkwMzE2LDEwLjYxODQ5MzkgMTYuMjMxNjQ0MSwxMC43NjI0OTY1IEMxNi45MzMwNTY2LDEwLjkxMjQ5OTIgMTcuNjcxMDY5OCwxMS4xOTQ1MDQyIDE4LjM1NTA4MiwxMS42MDI1MTE1IEMxOC42NzkwODc4LDExLjgxMjUxNTIgMTkuMDI3MDk0LDEyLjA1ODUxOTYgMTkuMjk3MDk4OCwxMi4yOTg1MjM5IEMxOS40MTcxMDEsMTIuMzg4NTI1NSAxOS42MjExMDQ2LDEyLjU5MjUyOTIgMTkuNzQxMTA2NywxMi43MTg1MzE0IEMxOS44NzkxMDkyLDEyLjg2MjUzNCAyMC4wMDUxMTE0LDEzLjAwNjUzNjUgMjAuMTMxNzEzNywxMy4xNTY1MzkyIEMyMC42MTcxMjI0LDEzLjc1NjU0OTkgMjAuOTc3MTI4OCwxNC40MDQ1NjE1IDIxLjIxMTEzMywxNC45OTI1NzIgQzIxLjM0OTEzNTQsMTUuMzI4NTc4IDIxLjQ0NTEzNzEsMTUuNjQ2NTgzNiAyMS41MTcxMzg0LDE1LjkyMjU4ODYgTDIyLjgwMTE2MTMsMTUuOTIyNTg4NiBDMjMuMzE3MTcwNSwxNS45MjI1ODg2IDIzLjc3MzE3ODcsMTYuMjI4NTk0IDIzLjk3MTE4MjIsMTYuNzAyNjAyNSBDMjQuMTY5MTg1NywxNy4xNzY2MTA5IDI0LjA2MTE4MzgsMTcuNzIyNjIwNyAyMy42OTUxNzczLDE4LjA4ODYyNzIiIGlkPSJyZS1yZWNvcmQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE4LjA2ODk2MywgMTYuMTM3OTI2KSBzY2FsZSgtMSwgMSkgcm90YXRlKC00NS4wMDAwMDApIHRyYW5zbGF0ZSgtMTguMDY4OTYzLCAtMTYuMTM3OTI2KSAiPjwvcGF0aD4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/record-modal/icon--play.svg":
/*!****************************************************!*\
  !*** ./src/components/record-modal/icon--play.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjQ5cHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iLTUgMCA0OSA0OCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNDMuMiAoMzkwNjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPgogICAgPHRpdGxlPnBsYXk8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cGF0aCBkPSJNMTcuMjIxNDY1MSw4LjM0NDk5NDQzIEMxOS43NzY2NDE5LDQuMDg2MzY2NTMgMjMuOTIzNDA1Nyw0LjA5MzAzOTQ2IDI2LjQ3NDU3ODcsOC4zNDQ5OTQ0MyBMNDAuMTUyMDk3NCwzMS4xNDA4NTkgQzQyLjcwNzI3NDEsMzUuMzk5NDg2OSA0MC43NDg5NjcyLDM4Ljg1MTc4NjkgMzUuNzcyNjYzNywzOC44NTE3ODY5IEw3LjkyMzM4MDA2LDM4Ljg1MTc4NjkgQzIuOTQ5NTA4OSwzOC44NTE3ODY5IDAuOTkyNzczNDI5LDM1LjM5MjgxNCAzLjU0Mzk0NjQxLDMxLjE0MDg1OSBMMTcuMjIxNDY1MSw4LjM0NDk5NDQzIFoiIGlkPSJwYXRoLTEiPjwvcGF0aD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xNi43JSIgeT0iLTE5LjMlIiB3aWR0aD0iMTMzLjUlIiBoZWlnaHQ9IjEzOC42JSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMi41IiBvcGVyYXRvcj0iZGlsYXRlIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93U3ByZWFkT3V0ZXIxIj48L2ZlTW9ycGhvbG9neT4KICAgICAgICAgICAgPGZlT2Zmc2V0IGR4PSIwIiBkeT0iMCIgaW49InNoYWRvd1NwcmVhZE91dGVyMSIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVPZmZzZXQ+CiAgICAgICAgICAgIDxmZUNvbXBvc2l0ZSBpbj0ic2hhZG93T2Zmc2V0T3V0ZXIxIiBpbjI9IlNvdXJjZUFscGhhIiBvcGVyYXRvcj0ib3V0IiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbXBvc2l0ZT4KICAgICAgICAgICAgPGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAuMjk4MDM5MjE2ICAgMCAwIDAgMCAwLjU5MjE1Njg2MyAgIDAgMCAwIDAgMSAgMCAwIDAgMC4xIDAiIHR5cGU9Im1hdHJpeCIgaW49InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbG9yTWF0cml4PgogICAgICAgIDwvZmlsdGVyPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9IkRlc2t0b3AtLS0xMjgweDcyMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTYyMy4wMDAwMDAsIC0zNDcuMDAwMDAwKSI+CiAgICAgICAgICAgIDxnIGlkPSJTdGVwLTMtLS1BbHRlcmluZy1TdWdnZXN0ZWQtVHJpbSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDQyLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9IlBsYXktLy1SZWNvcmQtLy1TdG9wIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MjMuMDAwMDAwLCAzMDcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPGcgaWQ9InBsYXkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIxLjg0OTEzMSwgMjIuMDAyNjU2KSByb3RhdGUoOTAuMDAwMDAwKSB0cmFuc2xhdGUoLTIxLjg0OTEzMSwgLTIyLjAwMjY1NikgIj4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBmaWxsPSJibGFjayIgZmlsbC1vcGFjaXR5PSIxIiBmaWx0ZXI9InVybCgjZmlsdGVyLTIpIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBzdHJva2U9IiM2NzM2QjUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0iIzAwMzM2NiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/components/record-modal/icon--stop-playback.svg":
/*!*************************************************************!*\
  !*** ./src/components/record-modal/icon--stop-playback.svg ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjUycHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iMCAwIDUyIDUyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+c3RvcC1wbGF5YmFjazwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPgogICAgICAgIDxyZWN0IGlkPSJwYXRoLTEiIHg9IjAiIHk9IjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSI0NCIgcng9IjQiPjwvcmVjdD4KICAgICAgICA8ZmlsdGVyIHg9Ii0xMy42JSIgeT0iLTEzLjYlIiB3aWR0aD0iMTI3LjMlIiBoZWlnaHQ9IjEyNy4zJSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVNb3JwaG9sb2d5IHJhZGl1cz0iMiIgb3BlcmF0b3I9ImRpbGF0ZSIgaW49IlNvdXJjZUFscGhhIiByZXN1bHQ9InNoYWRvd1NwcmVhZE91dGVyMSI+PC9mZU1vcnBob2xvZ3k+CiAgICAgICAgICAgIDxmZU9mZnNldCBkeD0iMCIgZHk9IjAiIGluPSJzaGFkb3dTcHJlYWRPdXRlcjEiIHJlc3VsdD0ic2hhZG93T2Zmc2V0T3V0ZXIxIj48L2ZlT2Zmc2V0PgogICAgICAgICAgICA8ZmVDb21wb3NpdGUgaW49InNoYWRvd09mZnNldE91dGVyMSIgaW4yPSJTb3VyY2VBbHBoYSIgb3BlcmF0b3I9Im91dCIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb21wb3NpdGU+CiAgICAgICAgICAgIDxmZUNvbG9yTWF0cml4IHZhbHVlcz0iMCAwIDAgMCAwLjI5ODAzOTIxNiAgIDAgMCAwIDAgMC41OTIxNTY4NjMgICAwIDAgMCAwIDEgIDAgMCAwIDAuMSAwIiB0eXBlPSJtYXRyaXgiIGluPSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICA8L2ZpbHRlcj4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MTkuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC00LS0tUGxheWluZy1UcmltIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUGxheS0vLVJlY29yZC0vLVN0b3AiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYyMy4wMDAwMDAsIDMwNy4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8ZyBpZD0ic3RvcC1wbGF5YmFjayI+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMSIgZmlsdGVyPSJ1cmwoI2ZpbHRlci0yKSIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iIzAwMzM2NiIgZmlsbC1ydWxlPSJldmVub2RkIiB4bGluazpocmVmPSIjcGF0aC0xIj48L3VzZT4KICAgICAgICAgICAgICAgICAgICAgICAgPHJlY3Qgc3Ryb2tlPSIjNjczNkI1IiBzdHJva2Utd2lkdGg9IjEiIHg9IjAuNSIgeT0iMC41IiB3aWR0aD0iNDMiIGhlaWdodD0iNDMiIHJ4PSI0Ij48L3JlY3Q+CiAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/record-modal/icon--stop-recording.svg":
/*!**************************************************************!*\
  !*** ./src/components/record-modal/icon--stop-recording.svg ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjUycHgiIGhlaWdodD0iNTJweCIgdmlld0JveD0iMCAwIDUyIDUyIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+c3RvcC1yZWNvcmRpbmc8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8cmVjdCBpZD0icGF0aC0xIiB4PSIyMCIgeT0iMCIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjQ0IiByeD0iNCI+PC9yZWN0PgogICAgICAgIDxmaWx0ZXIgeD0iLTEzLjYlIiB5PSItMTMuNiUiIHdpZHRoPSIxMjcuMyUiIGhlaWdodD0iMTI3LjMlIiBmaWx0ZXJVbml0cz0ib2JqZWN0Qm91bmRpbmdCb3giIGlkPSJmaWx0ZXItMiI+CiAgICAgICAgICAgIDxmZU1vcnBob2xvZ3kgcmFkaXVzPSIyIiBvcGVyYXRvcj0iZGlsYXRlIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93U3ByZWFkT3V0ZXIxIj48L2ZlTW9ycGhvbG9neT4KICAgICAgICAgICAgPGZlT2Zmc2V0IGR4PSIwIiBkeT0iMCIgaW49InNoYWRvd1NwcmVhZE91dGVyMSIgcmVzdWx0PSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVPZmZzZXQ+CiAgICAgICAgICAgIDxmZUNvbXBvc2l0ZSBpbj0ic2hhZG93T2Zmc2V0T3V0ZXIxIiBpbjI9IlNvdXJjZUFscGhhIiBvcGVyYXRvcj0ib3V0IiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZUNvbXBvc2l0ZT4KICAgICAgICAgICAgPGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDEgICAwIDAgMCAwIDAuNCAgIDAgMCAwIDAgMC4xMDE5NjA3ODQgIDAgMCAwIDAuMSAwIiB0eXBlPSJtYXRyaXgiIGluPSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICA8L2ZpbHRlcj4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJEZXNrdG9wLS0tMTI4MHg3MjAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC02MTkuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iU3RlcC0yLS0tUmVjb3JkaW5nIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCwgNDIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8ZyBpZD0iUGxheS0vLVJlY29yZC0vLVN0b3AiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYwMy4wMDAwMDAsIDMwNy4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICA8ZyBpZD0ic3RvcC1yZWNvcmRpbmciPgogICAgICAgICAgICAgICAgICAgICAgICA8dXNlIGZpbGw9ImJsYWNrIiBmaWxsLW9wYWNpdHk9IjEiIGZpbHRlcj0idXJsKCNmaWx0ZXItMikiIHhsaW5rOmhyZWY9IiNwYXRoLTEiPjwvdXNlPgogICAgICAgICAgICAgICAgICAgICAgICA8dXNlIGZpbGw9IiNGRjY2MUEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgICAgIDxyZWN0IHN0cm9rZT0iI0U2NEQwMCIgc3Ryb2tlLXdpZHRoPSIxIiB4PSIyMC41IiB5PSIwLjUiIHdpZHRoPSI0MyIgaGVpZ2h0PSI0MyIgcng9IjQiPjwvcmVjdD4KICAgICAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgICAgICA8L2c+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==";

/***/ })

}]);
//# sourceMappingURL=sound-recorder.f4b3f6e0a6189f00c419.js.map
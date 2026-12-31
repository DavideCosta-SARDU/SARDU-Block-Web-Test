"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["microbit-audio-editor"],{

/***/ "./src/lib/sardu-block-microbit-audio-editor.js":
/*!******************************************************!*\
  !*** ./src/lib/sardu-block-microbit-audio-editor.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   openMicrobitAudioEditor: () => (/* binding */ openMicrobitAudioEditor)
/* harmony export */ });
/* harmony import */ var _sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-microbit-audio-model */ "./src/lib/sardu-block-microbit-audio-model.js");
/* harmony import */ var _sardu_block_microbit_media__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sardu-block-microbit-media */ "./src/lib/sardu-block-microbit-media.js");
/* harmony import */ var _sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-music-notes */ "./src/lib/sardu-block-music-notes.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



const styleText = "\n[data-sardublock-audio-editor]{font-family:inherit;font-size:14px;color:#003366;padding:8px;width:min(364px,calc(100vw - 3rem));box-sizing:border-box;}\n[data-sardublock-audio-editor] button,[data-sardublock-audio-editor] input,[data-sardublock-audio-editor] select{font:inherit;color:#003366;border:1px solid #a7b7c8;border-radius:4px;background:white;box-sizing:border-box;}\n[data-sardublock-audio-editor] button{cursor:pointer;padding:6px 8px;}\n[data-sardublock-audio-editor] button:disabled{cursor:default;}\n[data-sardublock-audio-editor] button:focus-visible,[data-sardublock-audio-editor] input:focus-visible,[data-sardublock-audio-editor] select:focus-visible{outline:2px solid #CCCC66;outline-offset:1px;}\n[data-sardublock-audio-editor] h3{font-size:16px;margin:0 0 8px;}\n[data-sardublock-audio-editor] .audio-grid{display:grid;grid-template-columns:48px repeat(8,1fr);gap:3px;align-items:center;}\n[data-sardublock-audio-editor] .audio-grid button{padding:0;height:24px;min-width:0;}\n[data-sardublock-audio-editor] .audio-grid button[aria-pressed=true]{background:#003366;color:white;border-color:#003366;}\n[data-sardublock-audio-editor] .melody-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;}\n[data-sardublock-audio-editor] .melody-controls select{max-width:100%;padding:5px;min-height:30px;}\n[data-sardublock-audio-editor] .audio-grid select{min-width:0;width:100%;font-size:12px;}\n[data-sardublock-audio-editor=\"melody\"]{width:min(560px,calc(100vw - 3rem));}\n[data-sardublock-audio-editor] .audio-actions{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;}\n[data-sardublock-audio-editor] .audio-controls{display:grid;grid-template-columns:1fr 1fr;gap:8px;}\n[data-sardublock-audio-editor] .audio-controls label{display:flex;flex-direction:column;gap:3px;}\n[data-sardublock-audio-editor] .audio-controls input,[data-sardublock-audio-editor] .audio-controls select{width:100%;padding:5px;min-height:30px;}\n[data-sardublock-audio-editor=\"note\"]{width:min(640px,calc(100vw - 3rem));}\n[data-sardublock-audio-editor] .piano{display:flex;gap:4px;}\n[data-sardublock-audio-editor] .piano-octave{flex:1;min-width:0;}\n[data-sardublock-audio-editor] .piano-octave-label{text-align:center;margin:0 0 4px;}\n[data-sardublock-audio-editor] .piano-keys{display:flex;position:relative;height:90px;}\n[data-sardublock-audio-editor] .piano-keys button{padding:0;border-radius:0;}\n[data-sardublock-audio-editor] .piano-white{flex:1;min-width:0;background:#fff;}\n[data-sardublock-audio-editor] .piano-black{position:absolute;top:0;width:8%;height:62%;background:#003366;color:#fff;transform:translateX(-50%);z-index:1;}\n[data-sardublock-audio-editor] .piano-keys button[aria-pressed=true]{background:#CCCC66;color:#003366;}\n[data-sardublock-audio-editor] .piano-keys button:hover,[data-sardublock-audio-editor] .piano-keys button:focus-visible{outline:2px solid #003366;outline-offset:-2px;z-index:2;}\n[data-sardublock-audio-editor] .piano-black:hover,[data-sardublock-audio-editor] .piano-black:focus-visible{outline-color:#CCCC66;}\n[data-sardublock-audio-editor] .piano-readout{display:block;text-align:center;margin-top:8px;min-height:1.5em;font-size:1.25em;font-weight:600;}\n";
const openMicrobitAudioEditor = (blocks, field, kind, getLocale) => {
  const locale = getLocale(),
    it = String(locale).startsWith('it');
  const text = (en, italian) => it ? italian : en;
  const element = function element(tag) {
    let attributes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    let label = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    node.textContent = label;
    return node;
  };
  const popup = blocks.DropDownDiv;
  popup.hideWithoutAnimation();
  popup.clearContent();
  const content = popup.getContentDiv(),
    host = element('div', {
      'data-sardublock-audio-editor': kind
    });
  const previousMaxHeight = content.style.maxHeight;
  const previousGroup = blocks.Events.getGroup();
  if (!previousGroup) blocks.Events.setGroup(true);
  content.style.maxHeight = 'calc(100vh - 2rem)';
  host.appendChild(element('style', {}, styleText));
  host.appendChild(element('h3', {}, kind === 'note' ? text('Choose a note', 'Scegli una nota') : kind === 'melody' ? text('Melody editor', 'Editor melodia') : text('Sound effect editor', 'Editor effetto sonoro')));
  let redrawMelody = null,
    previewTempo = null,
    audioContext = null,
    previewTimer = null;
  const stopPreview = () => {
    clearTimeout(previewTimer);
    if (audioContext) {
      void audioContext.close();
      audioContext = null;
    }
  };
  if (kind === 'note') {
    const piano = element('div', {
      class: 'piano',
      role: 'group',
      'aria-label': text('Piano keyboard', 'Tastiera del pianoforte')
    });
    const readout = element('output', {
      class: 'piano-readout',
      'aria-live': 'polite'
    });
    const keys = [];
    const label = (note, octave) => "".concat((0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_2__.musicSelectionLabel)("".concat(note).concat(octave), locale), " \xB7 ").concat((0,_sardu_block_music_notes__WEBPACK_IMPORTED_MODULE_2__.musicNoteFrequency)(note, octave), " Hz");
    const refreshNote = () => {
      for (const {
        key,
        value
      } of keys) key.setAttribute('aria-pressed', String(field.getValue() === value));
      const value = field.getValue();
      readout.textContent = label(value.slice(0, -1), Number(value.slice(-1)));
    };
    for (const octave of [3, 4, 5]) {
      const section = element('div', {
        class: 'piano-octave'
      });
      section.appendChild(element('div', {
        class: 'piano-octave-label'
      }, (it ? ['Grave', 'Centrale', 'Acuta'] : ['Low', 'Middle', 'High'])[octave - 3]));
      const keyboard = element('div', {
        class: 'piano-keys'
      });
      const addKey = (note, blackPosition) => {
        const value = "".concat(note).concat(octave);
        const name = label(note, octave);
        const key = element('button', {
          type: 'button',
          class: blackPosition === undefined ? 'piano-white' : 'piano-black',
          title: name,
          'aria-label': name,
          'aria-pressed': 'false'
        });
        if (blackPosition !== undefined) key.style.left = "".concat(blackPosition * 100 / 7, "%");
        key.onpointerenter = key.onfocus = () => {
          readout.textContent = name;
        };
        key.onpointerleave = key.onblur = refreshNote;
        key.onclick = () => {
          field.setValue(value);
          refreshNote();
        };
        keyboard.appendChild(key);
        keys.push({
          key,
          value
        });
      };
      for (const note of ['C', 'D', 'E', 'F', 'G', 'A', 'B']) addKey(note);
      for (const [note, position] of [['CSharp', 1], ['Eb', 2], ['FSharp', 4], ['GSharp', 5], ['Bb', 6]]) addKey(note, position);
      section.appendChild(keyboard);
      piano.appendChild(section);
    }
    host.appendChild(piano);
    host.appendChild(readout);
    refreshNote();
  } else if (kind === 'melody') {
    const presets = element('div', {
      class: 'melody-controls'
    });
    const song = element('select', {
      'aria-label': text('Song', 'Brano'),
      title: text('Choose a song to edit', 'Scegli un brano da modificare')
    });
    for (const [value, preset] of Object.entries(_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.MELODY_PRESETS)) song.appendChild(element('option', {
      value
    }, it ? preset.it : preset.en));
    const part = element('select', {
      'aria-label': text('Part of song', 'Parte del brano'),
      title: text('Choose refrain or complete song', 'Scegli ritornello o brano completo')
    });
    part.appendChild(element('option', {
      value: 'refrain'
    }, text('Refrain', 'Ritornello')));
    part.appendChild(element('option', {
      value: 'complete'
    }, text('Complete', 'Completa')));
    const load = element('button', {
      type: 'button',
      title: text('Load the selected part into the editor', 'Carica la parte selezionata nel compositore')
    }, text('Load', 'Carica'));
    presets.append(song, part, load);
    host.appendChild(presets);
    const navigation = element('div', {
      class: 'melody-controls'
    });
    const previous = element('button', {
      type: 'button',
      title: text('Previous eight notes', 'Otto note precedenti')
    }, '‹');
    const next = element('button', {
      type: 'button',
      title: text('Next eight notes', 'Otto note successive')
    }, '›');
    const position = element('output', {
      'aria-live': 'polite'
    });
    const add = element('button', {
      type: 'button',
      title: text('Add eight notes', 'Aggiungi otto note')
    }, '+ 8');
    const remove = element('button', {
      type: 'button',
      title: text('Remove the last eight notes', 'Rimuovi le ultime otto note')
    }, '− 8');
    navigation.append(previous, position, next, add, remove);
    host.appendChild(navigation);
    const grid = element('div', {
      class: 'audio-grid',
      role: 'group',
      'aria-label': text('Eight melody steps', 'Otto passi della melodia')
    });
    host.appendChild(grid);
    let page = 0;
    const labelNote = note => (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.musicNoteLabel)(note.replace('#', 'Sharp'), locale);
    const noteSet = ['C5', 'B', 'Bb', 'A', 'G#', 'G', 'F#', 'F', 'E', 'Eb', 'D', 'C#', 'C', 'B3', 'Bb3', 'A3', 'G#3', 'G3', 'F#3', 'F3', 'E3', 'Eb3', 'D3', 'C#3', 'C3', 'B5', 'Bb5', 'A5', 'G#5', 'G5', 'F#5', 'F5', 'E5', 'Eb5', 'D5', 'C#5'];
    const addNoteMenu = (step, column) => {
      const label = text('Note', 'Nota') + ' ' + (column + 1);
      const menu = element('select', {
        'aria-label': label,
        title: label
      });
      for (const note of ['-', ...noteSet]) menu.appendChild(element('option', {
        value: note
      }, labelNote(note)));
      menu.value = step.note;
      menu.onchange = () => {
        field.setValue((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.setMelodyNote)(field.getValue(), column, menu.value));
        redrawMelody();
      };
      return menu;
    };
    const redraw = () => {
      const steps = (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodySteps)(field.getValue());
      page = Math.min(page, Math.ceil(steps.length / 8) - 1);
      const first = page * 8;
      const visible = steps.slice(first, first + 8);
      position.textContent = "".concat(first + 1, "\u2013").concat(first + visible.length, " / ").concat(steps.length);
      previous.disabled = !page;
      next.disabled = first + 8 >= steps.length;
      add.disabled = steps.length + 8 > 255;
      remove.disabled = steps.length <= 8;
      grid.replaceChildren(element('span'));
      for (let index = 0; index < visible.length; index++) grid.appendChild(element('span', {}, String(first + index + 1)));
      const rows = [...new Set([..._sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.MELODY_NOTES, ...visible.map(step => step.note).filter(note => note !== '-')])].sort((a, b) => (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodyStep)(b).frequency - (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodyStep)(a).frequency);
      const pad = () => {
        for (let index = visible.length; index < 8; index++) grid.appendChild(element('span'));
      };
      pad();
      for (const note of rows) {
        grid.appendChild(element('span', {}, labelNote(note)));
        visible.forEach((step, index) => {
          const column = first + index,
            label = labelNote(note) + ' · ' + (column + 1);
          const selected = step.note === note;
          const button = element('button', {
            type: 'button',
            title: label,
            'aria-label': label,
            'aria-pressed': String(selected),
            'data-note': note,
            'data-step': column
          }, selected ? '♪' : '');
          button.onclick = () => {
            field.setValue((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.setMelodyNote)(field.getValue(), column, selected ? '-' : note));
            redraw();
          };
          grid.appendChild(button);
        });
        pad();
      }
      grid.appendChild(element('span', {}, text('Note', 'Nota')));
      visible.forEach((step, index) => grid.appendChild(addNoteMenu(step, first + index)));
      pad();
      grid.appendChild(element('span', {}, text('Beats', 'Battiti')));
      visible.forEach((step, index) => {
        const column = first + index,
          label = text('Beats for note', 'Battiti della nota') + ' ' + (column + 1);
        const menu = element('select', {
          'aria-label': label,
          title: label
        });
        for (const units of _sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.MELODY_DURATIONS) menu.appendChild(element('option', {
          value: units
        }, String(units / 4)));
        menu.value = String(step.units);
        menu.onchange = () => {
          field.setValue((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.setMelodyDuration)(field.getValue(), column, menu.value));
          redraw();
        };
        grid.appendChild(menu);
      });
      pad();
    };
    redrawMelody = redraw;
    previous.onclick = () => {
      page--;
      redraw();
    };
    next.onclick = () => {
      page++;
      redraw();
    };
    add.onclick = () => {
      field.setValue("".concat(field.getValue(), " - - - - - - - -"));
      page = Math.floor(((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodyNotes)(field.getValue()).length - 1) / 8);
      redraw();
    };
    remove.onclick = () => {
      field.setValue((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodyNotes)(field.getValue()).slice(0, Math.max(8, (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodyNotes)(field.getValue()).length - 8)).join(' '));
      redraw();
    };
    load.onclick = () => {
      stopPreview();
      field.setValue(_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.MELODY_PRESETS[song.value][part.value]);
      page = 0;
      redraw();
    };
    redraw();
    const row = element('label', {}, text('Listen at tempo (bpm) ', 'Ascolta al tempo (bpm) '));
    const tempo = element('input', {
      type: 'number',
      required: '',
      min: 40,
      max: 500,
      value: 120,
      'aria-label': text('Preview tempo', 'Tempo anteprima')
    });
    tempo.style.width = '76px';
    row.style.display = 'block';
    row.style.marginTop = '8px';
    row.appendChild(tempo);
    host.appendChild(row);
    previewTempo = tempo;
  } else {
    const controls = element('div', {
      class: 'audio-controls'
    });
    host.appendChild(controls);
    const model = (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.soundModel)(field.getValue());
    const update = (key, value) => field.setValue((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.serializeSound)(_objectSpread(_objectSpread({}, (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.soundModel)(field.getValue())), {}, {
      [key]: value
    })));
    for (const [key, en, italian, maximum] of [['wave', 'Waveform', 'Forma d’onda'], ['duration', 'Duration (ms)', 'Durata (ms)', 9999], ['startFrequency', 'Start frequency (Hz)', 'Frequenza iniziale (Hz)', 10000], ['endFrequency', 'End frequency (Hz)', 'Frequenza finale (Hz)', 10000], ['startVolume', 'Start volume (0–255)', 'Volume iniziale (0–255)', 255], ['endVolume', 'End volume (0–255)', 'Volume finale (0–255)', 255], ['effect', 'Effect', 'Effetto'], ['interpolation', 'Interpolation', 'Interpolazione']]) {
      const label = element('label', {}, text(en, italian));
      let input;
      if (maximum !== undefined) {
        input = element('input', {
          type: 'number',
          required: '',
          min: 0,
          max: maximum,
          value: model[key],
          'data-parameter': key
        });
        input.onchange = () => {
          if (input.checkValidity()) update(key, Number(input.value));
        };
        input.onblur = () => {
          if (!input.checkValidity()) input.value = String((0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.soundModel)(field.getValue())[key]);
        };
      } else {
        input = element('select', {
          'data-parameter': key
        });
        const menu = {
          wave: 'WAVE',
          effect: 'SOUND_EFFECT',
          interpolation: 'CURVE'
        }[key];
        for (const [value, english, translated] of _sardu_block_microbit_media__WEBPACK_IMPORTED_MODULE_1__.MICROBIT_MEDIA_ENUMS[menu]) {
          const option = element('option', {
            value
          }, text(english, translated));
          option.selected = value === model[key];
          input.appendChild(option);
        }
        input.onchange = () => update(key, input.value);
      }
      input.title = text(en, italian);
      label.appendChild(input);
      controls.appendChild(label);
    }
  }
  const actions = element('div', {
    class: 'audio-actions'
  });
  host.appendChild(actions);
  // Computer listening is a separate, deferred preview step; editing and PXT playback are available.
  for (const label of kind !== 'sound' ? [] : [text('Listen on computer', 'Ascolta sul computer'), text('Stop', 'Ferma')]) {
    actions.appendChild(element('button', {
      type: 'button',
      disabled: '',
      title: text('Computer listening preview is not available yet.', 'L’anteprima di ascolto sul computer non è ancora disponibile.')
    }, label));
  }
  if (kind === 'melody') {
    const play = element('button', {
      type: 'button',
      title: text('Listen to the edited melody on the computer', 'Ascolta la melodia modificata sul computer')
    }, text('Listen on computer', 'Ascolta sul computer'));
    const stop = element('button', {
      type: 'button',
      title: text('Stop listening', 'Ferma l’ascolto')
    }, text('Stop', 'Ferma'));
    play.onclick = () => {
      if (!previewTempo.checkValidity()) return;
      stopPreview();
      const context = new window.AudioContext();
      audioContext = context;
      let start = context.currentTime + 0.03;
      for (const {
        frequency,
        units
      } of (0,_sardu_block_microbit_audio_model__WEBPACK_IMPORTED_MODULE_0__.melodySteps)(field.getValue())) {
        const duration = units * 15 / Number(previewTempo.value);
        if (frequency) {
          const oscillator = context.createOscillator(),
            gain = context.createGain();
          oscillator.frequency.value = frequency;
          gain.gain.value = 0.12;
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + duration - Math.min(0.02, duration / 10));
        }
        start += duration;
      }
      previewTimer = setTimeout(stopPreview, (start - context.currentTime) * 1000);
    };
    stop.onclick = stopPreview;
    actions.append(play, stop);
    const clear = element('button', {
      type: 'button'
    }, text('Clear', 'Cancella'));
    clear.onclick = () => {
      stopPreview();
      field.setValue('- - - - - - - -');
      redrawMelody();
    };
    actions.appendChild(clear);
  }
  content.appendChild(host);
  popup.setColour(field.sourceBlock_.getColour(), field.sourceBlock_.getColourTertiary());
  popup.showPositionedByBlock.call(field, field, field.sourceBlock_, () => {
    host.remove();
    stopPreview();
    content.style.maxHeight = previousMaxHeight;
    if (!previousGroup) blocks.Events.setGroup(false);
  });
};

/***/ })

}]);
//# sourceMappingURL=microbit-audio-editor.882997536284ddd28540.js.map
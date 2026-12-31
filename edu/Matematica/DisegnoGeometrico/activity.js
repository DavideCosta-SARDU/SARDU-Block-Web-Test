/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.jsx":
/*!***************************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.jsx ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu.jsx */ "../../../../components/context-menu/context-menu.jsx");
/* harmony import */ var _components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../drawing-engine.js */ "./src/edu/drawing-engine.js");
/* harmony import */ var _drawing_icons_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../drawing-icons.js */ "./src/edu/drawing-icons.js");
/* harmony import */ var _graph_paper_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../graph-paper.js */ "./src/edu/graph-paper.js");
/* harmony import */ var _drawing_surface_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../drawing-surface.js */ "./src/edu/drawing-surface.js");
/* harmony import */ var _paper_grid_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../paper-grid.js */ "./src/edu/paper-grid.js");
/* harmony import */ var _resizable_panels_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../resizable-panels.js */ "./src/edu/resizable-panels.js");
/* harmony import */ var _lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../lib/sardu-block-project-file */ "../../../../lib/sardu-block-project-file");
/* harmony import */ var _lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _components_menu_bar_icon_settings_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/menu-bar/icon--settings.svg */ "./src/components/menu-bar/icon--settings.svg");
/* harmony import */ var _extension_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./extension.js */ "./src/edu/activities/Matematica/DisegnoGeometrico/extension.js");
/* harmony import */ var _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./drawing-panel.css */ "./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.














const download = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const characterOptions = [...Array.from('←↑→↓°²³±×÷·≤≥≠∞√∠∑∫∂ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψω'), ...Array.from({
  length: 94
}, (_, index) => String.fromCharCode(index + 33))];
const DrawingPanel = _ref => {
  let {
    vm,
    intl
  } = _ref;
  const extension = vm.sarduBlockNativeExtensions.geometricDrawing;
  const [engine, setEngine] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(extension.engine);
  const [, refresh] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [selection, setSelection] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [selections, setSelections] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [tool, setTool] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('polygon');
  const [pendingPolygon, setPendingPolygon] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [pdfOpen, setPdfOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [landscape, setLandscape] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [label, setLabel] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [anglePreview, setAnglePreview] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [customStep, setCustomStep] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!_paper_grid_js__WEBPACK_IMPORTED_MODULE_8__.magnetPresets.includes(engine.grid.stepCm));
  const outer = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    inner = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    frame = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    drawing = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const controller = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    measure = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const measureVisibility = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const labelEditor = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const textInput = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    characterPicker = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    eraserPicker = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),
    selectedCharacter = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [character, setCharacter] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const italian = /^it(?:-|$)/i.test(intl.locale);
  const tr = (key, it, en) => intl.formatMessage({
    id: "gui.geometricDrawing.".concat(key),
    defaultMessage: italian ? it : en
  });
  const name = intl.formatMessage({
    id: 'gui.extension.geometricDrawing.name',
    defaultMessage: 'Disegno geometrico'
  });
  const number = value => intl.formatNumber(value, {
    maximumFractionDigits: 3
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const updated = next => {
      if (next !== engine) {
        setEngine(next);
        setCustomStep(!_paper_grid_js__WEBPACK_IMPORTED_MODULE_8__.magnetPresets.includes(next.grid.stepCm));
      }
      refresh(value => value + 1);
    };
    vm.runtime.on(_extension_js__WEBPACK_IMPORTED_MODULE_12__.drawingUpdated, updated);
    return () => vm.runtime.removeListener(_extension_js__WEBPACK_IMPORTED_MODULE_12__.drawingUpdated, updated);
  }, [vm, engine]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const detachRight = (0,_resizable_panels_js__WEBPACK_IMPORTED_MODULE_9__.attachResizablePanels)(window, [inner.current], {
      side: 'right',
      locale: intl.locale,
      visibilityControl: measureVisibility.current
    });
    const detachLeft = (0,_resizable_panels_js__WEBPACK_IMPORTED_MODULE_9__.attachResizablePanels)(window, [outer.current], {
      side: 'left',
      locale: intl.locale,
      initialWidth: 16
    });
    return () => {
      detachLeft();
      detachRight();
    };
  }, [intl.locale]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const svg = drawing.current;
    setLabel(null);
    const render = state => {
      var _state$drag, _state$drag2, _engine$pending;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const view = (0,_graph_paper_js__WEBPACK_IMPORTED_MODULE_6__.graphPaperViewport)(rect, engine.grid.displayPixelsPerCm, 1);
      svg.setAttribute('viewBox', view.join(' '));
      const paper = (0,_graph_paper_js__WEBPACK_IMPORTED_MODULE_6__.createGraphPaper)(svg, view, {
        step: engine.grid.sizeCm,
        subdivisions: engine.grid.subdivisions,
        ruled: false,
        visible: engine.grid.visible,
        axes: engine.grid.axes,
        label: "".concat(number(engine.grid.sizeCm), " cm")
      });
      svg.replaceChildren(paper, (0,_drawing_surface_js__WEBPACK_IMPORTED_MODULE_7__.createDrawingLayer)(svg, engine, _objectSpread(_objectSpread({}, state), {}, {
        rotationLabel: tr('rotateFree', 'Ruota liberamente', 'Rotate freely'),
        resizeLabel: tr('resizeArrow', 'Ridimensiona la freccia', 'Resize arrow')
      })));
      const rotating = ((_state$drag = state.drag) === null || _state$drag === void 0 ? void 0 : _state$drag.arrowHandle) === 'rotate' || (_state$drag2 = state.drag) !== null && _state$drag2 !== void 0 && _state$drag2.rotationHandle ? engine.entities.find(entity => entity.id === state.drag.id) : null;
      setAnglePreview(rotating ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingEntityAngle)((0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.rotateDrawingEntityFromPointer)(rotating, state.drag.start, {
        x: state.drag.start.x + state.drag.dx,
        y: state.drag.start.y + state.drag.dy
      })) : null);
      for (const outline of svg.querySelectorAll('[data-drawing-character-selection]')) {
        const id = outline.getAttribute('data-drawing-character-selection');
        const glyph = svg.querySelector("[data-drawing-character][data-drawing-id=\"".concat(id, "\"]"));
        const bounds = glyph === null || glyph === void 0 ? void 0 : glyph.getBBox();
        if (bounds) {
          const padding = Number(glyph.getAttribute('stroke-width')) / 2;
          for (const [key, value] of Object.entries({
            x: bounds.x - padding,
            y: bounds.y - padding,
            width: bounds.width + padding * 2,
            height: bounds.height + padding * 2
          })) outline.setAttribute(key, value);
        }
      }
      setPendingPolygon(((_engine$pending = engine.pending) === null || _engine$pending === void 0 ? void 0 : _engine$pending.kind) === 'polygon' ? engine.pending.points.length : 0);
    };
    const report = error => {
      if ((error === null || error === void 0 ? void 0 : error.message) === 'merge') setError(tr('mergeError', 'Seleziona tratti consecutivi dello stesso stile, senza diramazioni.', 'Select connected strokes of the same style, without branches.'));else if ((error === null || error === void 0 ? void 0 : error.message) === 'split') setError(tr('splitError', 'Seleziona un punto interno al segmento da spezzare.', 'Choose an interior point on the segment to split.'));else setError(tr('invalidShape', 'Completa una figura geometrica valida.', 'Complete a valid geometric figure.'));
    };
    const requestLabel = (existing, point, mode) => {
      if (mode === 'characters') return selectedCharacter.current;
      return new Promise(resolve => {
        const editor = _objectSpread({
          text: (existing === null || existing === void 0 ? void 0 : existing.text) || '',
          point,
          resolve
        }, (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingTextFormat)(existing || {}));
        labelEditor.current = editor;
        setLabel(editor);
      });
    };
    const interaction = (0,_drawing_surface_js__WEBPACK_IMPORTED_MODULE_7__.attachDrawingInteraction)(svg, engine, {
      render,
      selected: (id, ids) => {
        setSelection(id);
        setSelections(ids);
      },
      changed: () => {
        setError('');
        extension.changed();
      },
      report,
      requestLabel
    });
    controller.current = interaction;
    interaction.choose(tool);
    const updateSize = () => {
      const bounds = outer.current.getBoundingClientRect();
      if (!bounds.width || bounds.top < 0) return;
      const container = outer.current.closest('section');
      const inset = container ? parseFloat(window.getComputedStyle(container).paddingBottom) || 0 : 0;
      const available = "".concat(Math.max(500, Math.floor(window.innerHeight - bounds.top - inset)), "px");
      if (outer.current.style.height !== available) outer.current.style.height = available;
      const height = "".concat((0,_graph_paper_js__WEBPACK_IMPORTED_MODULE_6__.wholeGraphPaperHeight)(Math.max(0, frame.current.clientHeight - 2), engine.grid.displayPixelsPerCm), "px");
      if (frame.current.style.getPropertyValue('--sardu-paper-height') !== height) {
        frame.current.style.setProperty('--sardu-paper-height', height);
      }
      interaction.redraw();
    };
    measure.current = updateSize;
    const observer = new ResizeObserver(updateSize);
    observer.observe(frame.current);
    observer.observe(outer.current);
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => {
      var _labelEditor$current;
      window.removeEventListener('resize', updateSize);
      observer.disconnect();
      interaction.detach();
      (_labelEditor$current = labelEditor.current) === null || _labelEditor$current === void 0 || _labelEditor$current.resolve(null);
      labelEditor.current = null;
      controller.current = null;
      measure.current = null;
    };
  }, [engine, intl.locale]);
  const finishLabel = value => {
    var _labelEditor$current2;
    (_labelEditor$current2 = labelEditor.current) === null || _labelEditor$current2 === void 0 || _labelEditor$current2.resolve(value);
    labelEditor.current = null;
    setLabel(null);
  };
  const applyLabel = () => {
    const input = textInput.current;
    if (!input || !label) return;
    const scale = drawing.current.getScreenCTM().a;
    finishLabel({
      text: input.value,
      character: false,
      font: label.font,
      fontSizeCm: label.fontSizeCm,
      boxWidthCm: input.offsetWidth / scale,
      boxHeightCm: input.offsetHeight / scale
    });
  };
  const selectCharacter = value => {
    if (labelEditor.current && textInput.current) {
      const input = textInput.current;
      input.setRangeText(value, input.selectionStart, input.selectionEnd, 'end');
      input.focus();
    } else {
      selectedCharacter.current = value;
      setCharacter(value);
      choose('characters');
    }
    if (characterPicker.current) characterPicker.current.open = false;
  };
  const labelPosition = () => {
    const svg = drawing.current,
      matrix = svg.getScreenCTM();
    const point = new DOMPoint(label.point.x, -label.point.y).matrixTransform(matrix);
    const rect = svg.getBoundingClientRect();
    return {
      left: "clamp(0px, ".concat(point.x - rect.left, "px, calc(100% - 16rem))"),
      top: "clamp(0px, ".concat(point.y - rect.top - label.fontSizeCm * matrix.a, "px, calc(100% - 8rem))")
    };
  };
  const choose = next => {
    var _controller$current;
    if (labelEditor.current) finishLabel(null);
    setError('');
    setTool(next);
    (_controller$current = controller.current) === null || _controller$current === void 0 || _controller$current.choose(next);
  };
  function configureGrid(changes) {
    try {
      var _measure$current;
      engine.configureGrid(changes);
      extension.changed();
      setError('');
      (_measure$current = measure.current) === null || _measure$current === void 0 || _measure$current.call(measure);
    } catch (reason) {
      setError(reason.message);
    }
  }
  function configureStyle(changes) {
    try {
      engine.configureStyle(changes);
      extension.changed();
      setError('');
    } catch (reason) {
      setError(reason.message);
    }
  }
  const history = redo => {
    var _controller$current2, _controller$current3;
    (_controller$current2 = controller.current) === null || _controller$current2 === void 0 || _controller$current2.cancel();
    if (redo ? engine.redo() : engine.undo()) extension.changed();
    (_controller$current3 = controller.current) === null || _controller$current3 === void 0 || _controller$current3.clearSelection();
  };
  const perform = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (action) {
      if (busy) return;
      setBusy(true);
      setError('');
      try {
        yield action();
      } catch (reason) {
        setError(reason.message);
      } finally {
        setBusy(false);
      }
    });
    return function perform(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  const save = () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    if ((0,_lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__.getDesktopProjectFiles)()) yield (0,_lib_sardu_block_project_file__WEBPACK_IMPORTED_MODULE_10__.saveDesktopProject)(vm, name, true);else download(yield vm.saveProjectSb3(), "".concat(name, ".sb3"));
  }));
  const pdf = () => {
    try {
      download(extension.pdf(landscape), 'disegno-geometrico.pdf');
      setPdfOpen(false);
      setError('');
    } catch (reason) {
      setError(reason instanceof RangeError ? tr('oversized', 'Il disegno non entra nello spazio stampabile A4 in scala 1:1. Prova l’orientamento orizzontale o misure inferiori.', 'The drawing does not fit the printable A4 area at 1:1 scale. Try landscape orientation or smaller dimensions.') : reason.message);
    }
  };
  const selected = selections.length === 1 ? engine.entities.find(entity => entity.id === selection) : null;
  const dimensions = selected ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingMeasurements)(selected) : null;
  const vertexLabels = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingVertexLabels)(engine.entities);
  const closedFigures = engine.entities.filter(entity => ['polygon', 'ellipse'].includes(entity.kind));
  const figureSelected = figure => selections.includes(figure.id);
  const visibleFigures = closedFigures.filter(figure => !selections.length || figureSelected(figure));
  const pointNames = selected && ['segment', 'polyline', 'polygon'].includes(selected.kind) ? selected.points.map(point => vertexLabels.get((0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingVertexKey)(point))) : null;
  const tools = [['select', '↖', tr('select', 'Seleziona', 'Select'), tr('selectHelp', 'Seleziona e sposta. Trascina dal vuoto per selezionare un’area; Maiusc+clic per più oggetti.', 'Select and move. Drag from an empty area to select a region; Shift+click for multiple objects.')], ['stroke', '✎', tr('freehand', 'Mano libera', 'Freehand'), tr('freehandHelp', 'Disegna un tratto continuo.', 'Draw a continuous stroke.')], ['segment', '╱', tr('segment', 'Segmento', 'Segment'), tr('segmentHelp', 'Unisci due punti con un segmento.', 'Join two points with a segment.')], ['polygon', '⬠', tr('polygon', 'Poligono', 'Polygon'), tr('polygonHelp', 'Aggiungi i vertici e clicca sul primo per chiudere la figura.', 'Add vertices and click the first to close the figure.')], ['ellipse', '⬭', tr('ellipse', 'Ellisse', 'Ellipse'), tr('ellipseHelp', 'Indica due angoli opposti del rettangolo che contiene l’ellisse.', 'Choose two opposite corners of the ellipse bounds.')], ['text', 'T', tr('text', 'Testo', 'Text'), tr('textHelp', 'Scrivi o modifica un testo direttamente sul foglio.', 'Write or edit text directly on the paper.')], ['characters', 'π', tr('characters', 'Caratteri', 'Characters'), tr('charactersHelp', 'Scegli un carattere dalla tabella e inseriscilo sul foglio o nel testo.', 'Choose a character from the table and insert it on the paper or in text.')], ['eraser', '▱', tr('eraser', 'Gomma', 'Eraser'), tr('eraserHelp', 'Scegli la gomma per il tratto intero o per una singola unità.', 'Choose an eraser for the whole stroke or one unit.')]];
  const menuItems = [['copy', tr('copy', 'Copia', 'Copy'), tr('copyHelp', 'Copia gli oggetti selezionati (Ctrl+C).', 'Copy selected objects (Ctrl+C).'), !selections.length], ['cut', tr('cut', 'Taglia', 'Cut'), tr('cutHelp', 'Taglia gli oggetti selezionati (Ctrl+X).', 'Cut selected objects (Ctrl+X).'), !selections.length], ['paste', tr('paste', 'Incolla', 'Paste'), tr('pasteHelp', 'Incolla gli oggetti copiati (Ctrl+V).', 'Paste copied objects (Ctrl+V).'), !engine.canPaste], ['group', tr('group', 'Raggruppa', 'Group'), tr('groupHelp', 'Raggruppa gli oggetti, anche separati, senza modificarne la forma.', 'Group objects, including disconnected ones, without changing their shape.'), selections.length < 2], ['ungroup', tr('ungroup', 'Separa gruppo', 'Ungroup'), tr('ungroupHelp', 'Rende nuovamente indipendenti gli oggetti raggruppati.', 'Make grouped objects independent again.'), !engine.entities.some(entity => selections.includes(entity.id) && entity.groupId !== undefined)], ['merge', tr('merge', 'Fondi', 'Merge'), tr('mergeHelp', 'Fonde tratti consecutivi dello stesso stile in un unico oggetto.', 'Merge connected strokes of the same style into a single object.'), selections.length < 2 || engine.entities.some(entity => selections.includes(entity.id) && !['segment', 'polyline', 'stroke'].includes(entity.kind))], ['split', tr('split', 'Spezza', 'Split'), tr('splitHelp', 'Divide il tratto nel punto indicato con il tasto destro.', 'Split the stroke at the right-clicked point.'), !['segment', 'polyline', 'stroke'].includes(selected === null || selected === void 0 ? void 0 : selected.kind)], ['divide', tr('divide', 'Dividi in lati', 'Divide into sides'), tr('divideHelp', 'Separa i lati della figura in segmenti indipendenti.', 'Separate the sides of the figure into independent segments.'), !['polygon', 'polyline'].includes(selected === null || selected === void 0 ? void 0 : selected.kind)], ['convertPolygon', tr('convertPolygon', 'Converti in poligono', 'Convert to polygon'), tr('convertPolygonHelp', 'Converte il contorno chiuso a cui appartiene il tratto selezionato in un poligono.', 'Convert the closed contour containing the selected stroke into a polygon.'), !(0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingPolygonConversion)(engine.entities, selected === null || selected === void 0 ? void 0 : selected.id)], ['rotateFree', tr('rotateFree', 'Ruota liberamente', 'Rotate freely'), tr('rotateFreeHelp', 'Trascina una delle maniglie per ruotare l’oggetto.', 'Drag a handle to rotate the object.'), !selected], ['rotate', tr('rotate90', 'Ruota di 90°', 'Rotate 90°'), tr('rotate90Help', 'Ruota l’oggetto in senso orario di 90 gradi.', 'Rotate the object clockwise by 90 degrees.'), !selected], ['mirrorHorizontal', tr('mirrorHorizontal', 'Specchia orizzontalmente', 'Mirror horizontally'), tr('mirrorHorizontalHelp', 'Rifletti la selezione rispetto al suo asse verticale.', 'Reflect the selection across its vertical axis.'), !selections.length || (selected === null || selected === void 0 ? void 0 : selected.kind) === 'text'], ['mirrorVertical', tr('mirrorVertical', 'Specchia verticalmente', 'Mirror vertically'), tr('mirrorVerticalHelp', 'Rifletti la selezione rispetto al suo asse orizzontale.', 'Reflect the selection across its horizontal axis.'), !selections.length || (selected === null || selected === void 0 ? void 0 : selected.kind) === 'text']].filter(_ref4 => {
    let [,,, unavailable] = _ref4;
    return !unavailable;
  });
  const toolIcon = id => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    "aria-hidden": "true",
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].toolIcon,
    style: {
      maskImage: "url(\"".concat((0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_5__.drawingIcon)(id), "\")")
    }
  });
  const polygonTitle = (figure, values) => {
    const {
      type,
      sides,
      regular
    } = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.classifyDrawingPolygon)(figure, values);
    const names = {
      triangleEquilateral: ['Triangolo equilatero', 'Equilateral triangle'],
      triangleRightIsosceles: ['Triangolo rettangolo isoscele', 'Isosceles right triangle'],
      triangleRight: ['Triangolo rettangolo', 'Right triangle'],
      triangleIsosceles: ['Triangolo isoscele', 'Isosceles triangle'],
      triangleScalene: ['Triangolo scaleno', 'Scalene triangle'],
      square: ['Quadrato', 'Square'],
      rectangle: ['Rettangolo', 'Rectangle'],
      rhombus: ['Rombo', 'Rhombus'],
      parallelogram: ['Parallelogramma', 'Parallelogram'],
      trapezoid: ['Trapezio', 'Trapezoid'],
      quadrilateral: ['Quadrilatero', 'Quadrilateral']
    };
    if (names[type]) return tr(type, ...names[type]);
    const polygonNames = {
      5: ['Pentagono', 'Pentagon'],
      6: ['Esagono', 'Hexagon'],
      7: ['Ettagono', 'Heptagon'],
      8: ['Ottagono', 'Octagon'],
      9: ['Ennagono', 'Nonagon'],
      10: ['Decagono', 'Decagon'],
      11: ['Endecagono', 'Hendecagon'],
      12: ['Dodecagono', 'Dodecagon']
    };
    if (polygonNames[sides]) {
      const [it, en] = polygonNames[sides];
      return regular ? tr("regularPolygon".concat(sides), "".concat(it, " regolare"), "Regular ".concat(en.toLowerCase())) : tr("polygon".concat(sides), it, en);
    }
    return intl.formatMessage({
      id: "gui.geometricDrawing.".concat(regular ? 'regularPolygonSides' : 'polygonSides'),
      defaultMessage: regular ? italian ? 'Poligono regolare di {sides} lati' : 'Regular {sides}-sided polygon' : italian ? 'Poligono di {sides} lati' : '{sides}-sided polygon'
    }, {
      sides
    });
  };
  const measureCard = figure => {
    const values = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingMeasurements)(figure);
    const names = figure.kind === 'polygon' ? figure.points.map(point => vertexLabels.get((0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingVertexKey)(point))) : [];
    const circle = figure.kind === 'ellipse' && values.rx === values.ry;
    const chosen = figureSelected(figure);
    const title = figure.kind === 'polygon' ? "".concat(polygonTitle(figure, values), " ").concat([...names].sort().join('')) : circle ? tr('circle', 'Cerchio', 'Circle') : tr('ellipse', 'Ellisse', 'Ellipse');
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
      key: figure.id,
      className: "".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].measureCard, " ").concat(chosen ? _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].selectedMeasure : '')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", null, title), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].measurementList
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('perimeter', 'Perimetro', 'Perimeter')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(values.perimeter), " cm")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('area', 'Area', 'Area')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(values.area), " cm\xB2")), circle && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('radius', 'Raggio', 'Radius')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(values.rx), " cm")), figure.kind === 'ellipse' && !circle && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, figure.rotationDeg ? tr('majorAxis', 'Semiasse maggiore', 'Major radius') : tr('horizontalAxis', 'Semiasse orizzontale', 'Horizontal radius')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(figure.rotationDeg ? Math.max(values.rx, values.ry) : values.rx), " cm")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, figure.rotationDeg ? tr('minorAxis', 'Semiasse minore', 'Minor radius') : tr('verticalAxis', 'Semiasse verticale', 'Vertical radius')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(figure.rotationDeg ? Math.min(values.rx, values.ry) : values.ry), " cm")))), figure.kind === 'polygon' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].measureDetails
    }, values.lengths.map((value, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      key: "side-".concat(index)
    }, names[index], names[(index + 1) % names.length], " = ", number(value), " cm")), values.angles.map((value, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      key: "angle-".concat(index)
    }, "\u2220", names[index], " = ", number(value), "\xB0"))));
  };
  const numeric = function numeric(value, label, apply) {
    let min = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0.0001;
    let step = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 'any';
    let max = arguments.length > 5 ? arguments[5] : undefined;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
      type: "number",
      key: "".concat(label, "-").concat(value),
      min: min,
      max: max,
      step: step,
      defaultValue: value,
      title: label,
      onBlur: event => {
        const next = Number(event.target.value);
        if (event.target.value && event.target.checkValidity() && Number.isFinite(next)) {
          if (next !== value) apply(next);
        } else event.target.value = value;
      },
      onKeyDown: event => {
        if (event.key === 'Enter') event.target.blur();
      }
    });
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    ref: outer,
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].work
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("aside", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].tools
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, tr('tools', 'Strumenti', 'Tools')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].toolButtons,
    role: "group",
    "aria-label": tr('tools', 'Strumenti', 'Tools')
  }, tools.map(_ref5 => {
    let [id,, name, help] = _ref5;
    return id === 'characters' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("details", {
      key: id,
      ref: characterPicker,
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].characterPicker
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("summary", {
      title: help,
      "aria-pressed": tool === id
    }, tool === id && character ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].chosenCharacter
    }, character) : toolIcon(id), " ", name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
      className: "".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].settingsBody, " ").concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].characterTable),
      role: "group",
      "aria-label": name
    }, characterOptions.map(value => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      key: value,
      type: "button",
      title: "".concat(value, " U+").concat(value.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')),
      onClick: () => selectCharacter(value)
    }, value)))) : id === 'eraser' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("details", {
      key: id,
      ref: eraserPicker,
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].characterPicker
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("summary", {
      title: help,
      "aria-pressed": ['eraser', 'eraserPart'].includes(tool)
    }, toolIcon(id), " ", name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
      className: "".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].settingsBody, " ").concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].eraserOptions)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      type: "button",
      "aria-pressed": tool === 'eraser',
      title: tr('eraserWholeHelp', 'Cancella l’intero oggetto.', 'Erase the whole object.'),
      onClick: () => {
        choose('eraser');
        eraserPicker.current.open = false;
      }
    }, toolIcon(id), " ", tr('eraserWhole', 'Gomma grande', 'Large eraser')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      type: "button",
      "aria-pressed": tool === 'eraserPart',
      title: tr('eraserPartHelp', 'Cancella una porzione di tratto pari al passo del magnete.', 'Erase a portion of the stroke equal to the snap step.'),
      onClick: () => {
        choose('eraserPart');
        eraserPicker.current.open = false;
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      "aria-hidden": "true",
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].smallEraser
    }, toolIcon(id)), " ", tr('eraserPart', 'Gomma piccola', 'Small eraser'), " (", number(engine.grid.stepCm), " cm)"))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      key: id,
      type: "button",
      title: help,
      "aria-pressed": tool === id,
      onClick: () => choose(id)
    }, toolIcon(id), " ", name);
  })), pendingPolygon > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].toolButtons
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: pendingPolygon < 3,
    onClick: () => {
      var _controller$current4;
      return (_controller$current4 = controller.current) === null || _controller$current4 === void 0 ? void 0 : _controller$current4.complete();
    },
    title: tr('closeHelp', 'Chiude il poligono con l’ultimo lato.', 'Close the polygon with its final side.')
  }, tr('close', 'Chiudi figura', 'Close figure')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    onClick: () => {
      var _controller$current5;
      return (_controller$current5 = controller.current) === null || _controller$current5 === void 0 ? void 0 : _controller$current5.cancel();
    }
  }, tr('cancel', 'Annulla costruzione', 'Cancel construction'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, tr('strokeStyle', 'Tratto', 'Stroke')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].field
  }, tr('color', 'Colore', 'Color'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "color",
    title: tr('colorHelp', 'Colore del tratto.', 'Stroke color.'),
    value: engine.style.color,
    onChange: event => configureStyle({
      color: event.target.value
    })
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].field
  }, tr('width', 'Spessore (mm)', 'Width (mm)'), numeric(Number((engine.style.widthCm * 10).toPrecision(15)), tr('widthHelp', 'Spessore del tratto in millimetri.', 'Stroke width in millimeters.'), value => configureStyle({
    widthCm: value / 10
  }), 0.1)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, tr('magnet', 'Magnete', 'Snap')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].check
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "checkbox",
    checked: engine.grid.magnet,
    onChange: event => configureGrid({
      magnet: event.target.checked
    })
  }), tr('snap', 'Aggancia alla griglia', 'Snap to grid')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].field
  }, tr('step', 'Passo', 'Step'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: customStep ? 'custom' : String(engine.grid.stepCm),
    title: tr('stepHelp', 'Passo del magnete.', 'Snap step.'),
    onChange: event => {
      setCustomStep(event.target.value === 'custom');
      if (event.target.value !== 'custom') configureGrid({
        stepCm: Number(event.target.value)
      });
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "1"
  }, "1 cm"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "0.5"
  }, "5 mm"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "0.1"
  }, "1 mm"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "custom"
  }, tr('custom', 'Personalizzato', 'Custom')))), customStep && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].field
  }, tr('customStep', 'Passo (cm)', 'Step (cm)'), numeric(engine.grid.stepCm, tr('customStepHelp', 'Passo personalizzato in centimetri.', 'Custom step in centimeters.'), value => configureGrid({
    stepCm: value
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].history
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: !engine.canUndo,
    onClick: () => history(false),
    title: tr('undoHelp', 'Annulla l’ultima azione.', 'Undo the last action.')
  }, "\u21B6 ", tr('undo', 'Annulla', 'Undo')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: !engine.canRedo,
    onClick: () => history(true),
    title: tr('redoHelp', 'Ripristina l’ultima azione annullata.', 'Redo the last undone action.')
  }, "\u21B7 ", tr('redo', 'Ripristina', 'Redo'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].clearSheet,
    disabled: !engine.entities.length,
    onClick: () => {
      var _controller$current6;
      if (labelEditor.current) finishLabel(null);
      (_controller$current6 = controller.current) === null || _controller$current6 === void 0 || _controller$current6.action('clear');
    },
    title: tr('clearHelp', 'Cancella tutto il foglio. Puoi annullare l’operazione.', 'Clear the entire sheet. You can undo this action.')
  }, tr('clearSheet', 'Pulisci foglio', 'Clear sheet'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("article", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].main
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("style", null, _graph_paper_js__WEBPACK_IMPORTED_MODULE_6__.graphPaperLayoutStyles), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    ref: inner,
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].workarea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].sheet
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].heading
  }, name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    ref: frame,
    "data-whole-centimeters": "",
    className: "sardu-paper-frame ".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].frame)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "preview ".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].preview)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__.ContextMenuTrigger, {
    id: "sardu-geometric-drawing-menu",
    holdToDisplay: -1,
    attributes: {
      className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].contextSurface
    },
    disable: Boolean(label)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    ref: drawing,
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].drawing,
    tabIndex: 0,
    role: "application",
    "aria-label": tr('sheet', 'Foglio millimetrato. Usa le frecce e la barra spaziatrice per inserire punti.', 'Graph paper. Use arrow keys and the space bar to add points.')
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__.ContextMenu, {
    id: "sardu-geometric-drawing-menu",
    onHide: () => {
      var _drawing$current;
      return (_drawing$current = drawing.current) === null || _drawing$current === void 0 ? void 0 : _drawing$current.focus();
    }
  }, menuItems.map(_ref6 => {
    let [id, name, help, disabled] = _ref6;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__.MenuItem, {
      key: id,
      disabled: disabled,
      onClick: () => {
        var _controller$current7;
        return (_controller$current7 = controller.current) === null || _controller$current7 === void 0 ? void 0 : _controller$current7.action(id);
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      title: help
    }, name));
  }), selections.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_context_menu_context_menu_jsx__WEBPACK_IMPORTED_MODULE_3__.DangerousMenuItem, {
    onClick: () => {
      var _controller$current8;
      return (_controller$current8 = controller.current) === null || _controller$current8 === void 0 ? void 0 : _controller$current8.action('delete');
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    title: tr('deleteHelp', 'Elimina gli oggetti selezionati (Canc).', 'Delete selected objects (Delete).')
  }, tr('delete', 'Elimina', 'Delete')))), label && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].labelEditor,
    style: labelPosition(),
    onKeyDown: event => {
      event.stopPropagation();
      if (event.key === 'Escape' || event.key === 'Enter' && event.ctrlKey) {
        event.preventDefault();
        if (event.key === 'Escape') finishLabel(null);else applyLabel();
      }
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].labelToolbar
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    "aria-label": tr('font', 'Font', 'Font'),
    value: label.font,
    onChange: event => setLabel(_objectSpread(_objectSpread({}, label), {}, {
      font: event.target.value
    }))
  }, _drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingFonts.map(font => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    key: font
  }, font))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "number",
    min: "4",
    max: "144",
    step: "1",
    "aria-label": tr('fontSize', 'Dimensione font (pt)', 'Font size (pt)'),
    value: Math.round(label.fontSizeCm * 72 / 2.54),
    onChange: event => {
      const size = Number(event.target.value);
      if (size >= 4 && size <= 144) setLabel(_objectSpread(_objectSpread({}, label), {}, {
        fontSizeCm: size * 2.54 / 72
      }));
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    title: tr('applyText', 'Applica testo (Ctrl+Invio)', 'Apply text (Ctrl+Enter)'),
    onClick: applyLabel
  }, "\u2713"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    title: tr('cancelText', 'Annulla testo (Esc)', 'Cancel text (Esc)'),
    onClick: () => finishLabel(null)
  }, "\xD7")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("textarea", {
    ref: textInput,
    autoFocus: true,
    "aria-label": tr('text', 'Testo', 'Text'),
    defaultValue: label.text,
    style: {
      fontFamily: label.font,
      fontSize: "".concat(label.fontSizeCm * drawing.current.getScreenCTM().a, "px"),
      width: "".concat(label.boxWidthCm * drawing.current.getScreenCTM().a, "px"),
      height: "".concat(label.boxHeightCm * drawing.current.getScreenCTM().a, "px")
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "sardu-paper-footer"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("details", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].settings
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("summary", {
    title: tr('settings', 'Impostazioni del foglio', 'Paper settings'),
    "aria-label": tr('settings', 'Impostazioni del foglio', 'Paper settings')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    src: _components_menu_bar_icon_settings_svg__WEBPACK_IMPORTED_MODULE_11__,
    alt: ""
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].settingsBody
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('gridVisible', 'Mostra griglia', 'Show grid'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "checkbox",
    checked: engine.grid.visible,
    onChange: event => configureGrid({
      visible: event.target.checked
    })
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('gridSize', 'Passo foglio (cm)', 'Grid spacing (cm)'), numeric(engine.grid.sizeCm, tr('gridSize', 'Passo foglio (cm)', 'Grid spacing (cm)'), value => configureGrid({
    sizeCm: value
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('subdivisions', 'Suddivisioni', 'Subdivisions'), numeric(engine.grid.subdivisions, tr('subdivisions', 'Suddivisioni', 'Subdivisions'), value => configureGrid({
    subdivisions: value
  }), 1, 1)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('scale', 'Scala schermo (px/cm)', 'Screen scale (px/cm)'), numeric(engine.grid.displayPixelsPerCm, tr('scale', 'Scala schermo (px/cm)', 'Screen scale (px/cm)'), value => configureGrid({
    displayPixelsPerCm: value
  }), 1, 1)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('axes', 'Assi X e Y', 'X and Y axes'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "checkbox",
    checked: engine.grid.axes,
    onChange: event => configureGrid({
      axes: event.target.checked
    })
  })))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].statusRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].status,
    "aria-live": "polite"
  }, engine.grid.magnet ? "".concat(tr('magnetOn', 'Magnete attivo', 'Snap active'), " \xB7 ").concat(tr('step', 'Passo', 'Step'), " ").concat(number(engine.grid.stepCm), " cm") : tr('magnetOff', 'Magnete disattivato', 'Snap off')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].check,
    title: tr('showMeasuresHelp', 'Mostra o nasconde la colonna delle misure e dello Stage.', 'Show or hide the measurements and Stage column.')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    ref: measureVisibility,
    type: "checkbox",
    defaultChecked: true
  }), tr('showMeasures', 'Mostra misure', 'Show measurements'))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].legend
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, selections.length > 1 ? "".concat(selections.length, " ").concat(tr('selectedObjects', 'oggetti selezionati', 'selected objects')) : selected ? selected.kind === 'text' ? selected.text : "".concat(tr('selected', 'Punti della figura', 'Figure points'), ": ").concat(pointNames ? pointNames.join(', ') : selected.points.length) : tr('drawPrompt', 'Seleziona uno strumento e inizia a disegnare.', 'Choose a tool and start drawing.')), selected && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].rotationPanel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('rotationDegrees', 'Rotazione (°)', 'Rotation (°)'), numeric(Number((anglePreview !== null && anglePreview !== void 0 ? anglePreview : (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_4__.drawingEntityAngle)(selected)).toFixed(3)), ['arrow', 'segment'].includes(selected.kind) ? tr('rotationDegreesHelp', 'Imposta l’angolo: 0° destra, 90° alto, 180° sinistra, 270° basso.', 'Set the angle: 0° right, 90° up, 180° left, 270° down.') : tr('rotationObjectHelp', 'Imposta l’angolo rispetto all’orientamento iniziale della figura.', 'Set the angle relative to the original orientation of the object.'), value => {
    if (engine.setEntityAngle(selected.id, value)) {
      var _controller$current9;
      extension.changed();
      (_controller$current9 = controller.current) === null || _controller$current9 === void 0 || _controller$current9.redraw();
    }
  }, 0, 'any', 360)))), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].error,
    role: "alert"
  }, error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: busy,
    onClick: save,
    title: tr('saveHelp', 'Salva il progetto Scratch con il disegno.', 'Save the Scratch project with the drawing.')
  }, tr('save', 'Salvataggio', 'Save')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    onClick: () => setPdfOpen(previous => !previous),
    "aria-expanded": pdfOpen,
    title: tr('pdfHelp', 'Esporta il foglio in scala 1:1.', 'Export paper at 1:1 scale.')
  }, "PDF"), pdfOpen && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].pdfOptions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, tr('orientation', 'Orientamento', 'Orientation'), " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: landscape ? 'landscape' : 'portrait',
    onChange: event => setLandscape(event.target.value === 'landscape')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "portrait"
  }, tr('portrait', 'Verticale', 'Portrait')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "landscape"
  }, tr('landscape', 'Orizzontale', 'Landscape')))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    onClick: pdf
  }, tr('export', 'Esporta', 'Export'))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("aside", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].measures
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, tr('allMeasurements', 'Misure delle figure', 'Figure measurements')), dimensions && !['polygon', 'ellipse'].includes(selected.kind) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "".concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].measurementList, " ").concat(_drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].selectedMeasure)
  }, selected.kind === 'ellipse' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('horizontalAxis', 'Semiasse orizzontale', 'Horizontal radius')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(dimensions.rx), " cm")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('verticalAxis', 'Semiasse verticale', 'Vertical radius')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(dimensions.ry), " cm"))), ['polygon', 'polyline'].includes(selected.kind) && dimensions.lengths.map((value, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    key: "side-".concat(index)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('side', 'Lato', 'Side'), " ", pointNames ? "".concat(pointNames[index]).concat(pointNames[(index + 1) % pointNames.length]) : index + 1), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(value), " cm"))), dimensions.angles && dimensions.angles.map((value, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    key: "angle-".concat(index)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('angle', 'Angolo', 'Angle'), " ", pointNames ? pointNames[index] : index + 1), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(value), "\xB0"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, dimensions.perimeter === undefined ? tr('length', 'Lunghezza', 'Length') : tr('perimeter', 'Perimetro', 'Perimeter')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(dimensions.length), " cm")), dimensions.area !== undefined && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, tr('area', 'Area', 'Area')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, number(dimensions.area), " cm\xB2"))), visibleFigures.map(measureCard), !dimensions && !visibleFigures.length && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, tr('measurePrompt', 'Seleziona una figura per vederne le misure.', 'Select a figure to see its measurements.')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", null, "Stage"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _drawing_panel_css__WEBPACK_IMPORTED_MODULE_13__["default"].stageButtons
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: busy || !engine.entities.length,
    onClick: () => perform(() => extension.exportSprite()),
    title: tr('spriteHelp', 'Crea uno sprite Scratch del disegno.', 'Create a Scratch sprite of the drawing.')
  }, tr('sprite', 'Crea sprite sullo Stage', 'Create Stage sprite')), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    disabled: busy || !engine.entities.length,
    onClick: () => perform(() => extension.exportSprite(true)),
    title: tr('penHelp', 'Crea ed esegue i blocchi della Penna che riproducono il disegno.', 'Create and run Pen blocks that replay the drawing.')
  }, tr('pen', 'Riproduci con Penna', 'Replay with Pen')))))));
};
DrawingPanel.propTypes = {
  vm: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(DrawingPanel));

/***/ }),

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/extension.js":
/*!**********************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/extension.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GeometricDrawingExtension),
/* harmony export */   drawingId: () => (/* binding */ drawingId),
/* harmony export */   drawingUpdated: () => (/* binding */ drawingUpdated)
/* harmony export */ });
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! format-message */ "format-message");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(format_message__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../drawing-engine.js */ "./src/edu/drawing-engine.js");
/* harmony import */ var _paper_pdf_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../paper-pdf.js */ "./src/edu/paper-pdf.js");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../lib/sardu-block-game-events */ "../../../../lib/sardu-block-game-events");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _stage_drawing_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./stage-drawing.js */ "./src/edu/activities/Matematica/DisegnoGeometrico/stage-drawing.js");
/* harmony import */ var _icon_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icon.svg */ "./src/edu/activities/Matematica/DisegnoGeometrico/icon.svg");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.






const drawingId = 'sarduBlockGeometricDrawing';
const drawingUpdated = 'SARDU_BLOCK_GEOMETRIC_DRAWING_UPDATED';
class GeometricDrawingExtension {
  constructor(runtime, vm) {
    this.runtime = runtime;
    this.vm = vm;
    this.engine = new _drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.DrawingEngine();
    this.exporting = false;
  }
  get italian() {
    var _this$vm;
    return /^it(?:-|$)/i.test(((_this$vm = this.vm) === null || _this$vm === void 0 ? void 0 : _this$vm.getLocale()) || 'it');
  }
  text(key, it, en) {
    return format_message__WEBPACK_IMPORTED_MODULE_0___default()({
      id: "".concat(drawingId, ".").concat(key),
      default: this.italian ? it : en
    });
  }
  getInfo() {
    return {
      id: drawingId,
      name: this.text('name', 'Disegno geometrico', 'Geometric drawing'),
      blockIconURI: _icon_svg__WEBPACK_IMPORTED_MODULE_5__,
      menuIconURI: _icon_svg__WEBPACK_IMPORTED_MODULE_5__,
      blocks: [{
        opcode: 'showEdu',
        blockType: 'command',
        text: this.text('showEdu', 'mostra disegno in EDU', 'show drawing in EDU'),
        tooltip: this.text('showEdu.tooltip', 'Apre il foglio di Disegno geometrico.', 'Open the geometric drawing sheet.')
      }]
    };
  }
  showEdu() {
    this.runtime.emit(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_3__.gameStarted, drawingId);
  }
  serializeProject() {
    return this.engine.serialize();
  }
  prepareProjectState(saved) {
    return new _drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.DrawingEngine(saved);
  }
  restoreProjectState(engine) {
    this.engine = engine;
    this.runtime.emit(drawingUpdated, engine);
  }
  changed() {
    this.runtime.emit(drawingUpdated, this.engine);
    this.runtime.emit('PROJECT_CHANGED');
  }
  exportSprite() {
    var _this = this;
    let pen = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    return _asyncToGenerator(function* () {
      if (_this.exporting || !_this.engine.entities.length) return null;
      _this.exporting = true;
      try {
        const entities = _this.engine.serialize().entities;
        return yield (0,_stage_drawing_js__WEBPACK_IMPORTED_MODULE_4__.exportDrawingSprite)(_this.vm, entities, _this.text('name', 'Disegno geometrico', 'Geometric drawing'), pen);
      } finally {
        _this.exporting = false;
      }
    })();
  }
  pdf() {
    let landscape = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    return (0,_paper_pdf_js__WEBPACK_IMPORTED_MODULE_2__.createVectorPaperPDF)(this.engine.entities.flatMap(_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths), this.engine.grid, {
      landscape,
      paper: 'millimetric'
    });
  }
}

/***/ }),

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/stage-drawing.js":
/*!**************************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/stage-drawing.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   drawingCostume: () => (/* binding */ drawingCostume),
/* harmony export */   drawingStageTransform: () => (/* binding */ drawingStageTransform),
/* harmony export */   exportDrawingSprite: () => (/* binding */ exportDrawingSprite),
/* harmony export */   penSteps: () => (/* binding */ penSteps)
/* harmony export */ });
/* harmony import */ var _native_vector_assets_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../native-vector-assets.js */ "./src/edu/native-vector-assets.js");
/* harmony import */ var _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../lib/sardu-block-script-overlap */ "../../../../lib/sardu-block-script-overlap");
/* harmony import */ var _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _drawing_engine_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../drawing-engine.js */ "./src/edu/drawing-engine.js");
/* harmony import */ var _geometry_math_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../geometry-math.js */ "./src/edu/geometry-math.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




const stageUnitsPerCentimeter = 20;
function drawingBounds(entities) {
  const bounds = {
    left: Infinity,
    right: -Infinity,
    bottom: Infinity,
    top: -Infinity
  };
  for (const path of entities.flatMap(_drawing_engine_js__WEBPACK_IMPORTED_MODULE_2__.drawingPaths)) {
    if (path.text !== undefined && !path.arrow) {
      for (const point of (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_3__.drawingTextPathBounds)(path)) {
        bounds.left = Math.min(bounds.left, point.x);
        bounds.right = Math.max(bounds.right, point.x);
        bounds.bottom = Math.min(bounds.bottom, point.y);
        bounds.top = Math.max(bounds.top, point.y);
      }
      continue;
    }
    const padding = path.outline ? 0 : path.arrow ? path.fontSizeCm : path.widthCm / 2;
    for (const point of path.outline || path.points) {
      bounds.left = Math.min(bounds.left, point.x - padding);
      bounds.right = Math.max(bounds.right, point.x + padding);
      bounds.bottom = Math.min(bounds.bottom, point.y - padding);
      bounds.top = Math.max(bounds.top, point.y + padding);
    }
  }
  return bounds;
}
function drawingStageTransform(entities, stageWidth, stageHeight) {
  if (!entities.length) throw new Error('Empty drawing.');
  const bounds = drawingBounds(entities);
  const width = bounds.right - bounds.left,
    height = bounds.top - bounds.bottom;
  const scale = Math.min(stageUnitsPerCentimeter, stageWidth / width, stageHeight / height);
  const inside = bounds.left * scale >= -stageWidth / 2 && bounds.right * scale <= stageWidth / 2 && bounds.bottom * scale >= -stageHeight / 2 && bounds.top * scale <= stageHeight / 2;
  const center = {
    x: (bounds.left + bounds.right) / 2,
    y: (bounds.bottom + bounds.top) / 2
  };
  const position = inside ? {
    x: center.x * scale,
    y: center.y * scale
  } : {
    x: 0,
    y: 0
  };
  return {
    bounds,
    width: width * scale,
    height: height * scale,
    scale,
    position,
    point: _point => ({
      x: (_point.x - center.x) * scale + position.x,
      y: (_point.y - center.y) * scale + position.y
    })
  };
}
function drawingCostume(entities, transform) {
  const {
    bounds,
    scale,
    width,
    height
  } = transform;
  const paths = entities.flatMap(_drawing_engine_js__WEBPACK_IMPORTED_MODULE_2__.drawingPaths).map(path => {
    if (path.outline) {
      const points = path.outline.map(point => "".concat((point.x - bounds.left) * scale, " ").concat((bounds.top - point.y) * scale));
      return "<path d=\"M".concat(points.join('L'), "Z\" fill=\"").concat(path.color, "\"/>");
    }
    if (path.text !== undefined) {
      const point = path.points[0];
      const text = path.text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (path.arrow) return "<text x=\"0\" y=\"0\" dominant-baseline=\"central\" font-size=\"".concat(path.fontSizeCm * scale, "\" textLength=\"").concat(path.textLengthCm * scale, "\" lengthAdjust=\"spacingAndGlyphs\" transform=\"translate(").concat((point.x - bounds.left) * scale, " ").concat((bounds.top - point.y) * scale, ") rotate(").concat(-path.angle * 180 / Math.PI, ")\" fill=\"").concat(path.color, "\">").concat(text, "</text>");
      const x = (point.x - bounds.left) * scale,
        y = (bounds.top - point.y) * scale;
      const rotation = path.rotationDeg ? " transform=\"rotate(".concat(-path.rotationDeg, " ").concat(x, " ").concat(y, ")\"") : '';
      return "<text x=\"".concat(x, "\" y=\"").concat(y, "\" font-size=\"").concat((path.fontSizeCm || _drawing_engine_js__WEBPACK_IMPORTED_MODULE_2__.drawingTextSizeCm) * scale, "\" font-family=\"").concat(path.font || 'Arial', "\" xml:space=\"preserve\" fill=\"").concat(path.color, "\"").concat(rotation).concat(path.character ? " stroke=\"".concat(path.color, "\" stroke-width=\"").concat(path.widthCm * scale, "\" stroke-linejoin=\"round\"") : '', ">").concat(text, "</text>");
    }
    const points = path.points.map(point => "".concat((point.x - bounds.left) * scale, " ").concat((bounds.top - point.y) * scale));
    const data = "M".concat(points.join('L')).concat(path.closed ? 'Z' : '');
    return "<path d=\"".concat(data, "\" fill=\"none\" stroke=\"").concat(path.color, "\" stroke-width=\"").concat(path.widthCm * scale, "\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>");
  });
  return {
    svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"".concat(width, "\" height=\"").concat(height, "\" viewBox=\"0 0 ").concat(width, " ").concat(height, "\">").concat(paths.join(''), "</svg>"),
    rotationCenterX: width / 2,
    rotationCenterY: height / 2
  };
}
function penSteps(entities, transform) {
  const steps = [{
    opcode: 'looks_hide'
  }];
  const coordinate = value => Number(value.toPrecision(15));
  const go = point => {
    const {
      x,
      y
    } = transform.point(point);
    return {
      opcode: 'motion_gotoxy',
      values: {
        X: coordinate(x),
        Y: coordinate(y)
      }
    };
  };
  for (const path of entities.flatMap(_drawing_engine_js__WEBPACK_IMPORTED_MODULE_2__.drawingPaths)) {
    if (path.text !== undefined) continue;
    steps.push({
      opcode: 'pen_penUp'
    }, go(path.points[0]), {
      opcode: 'pen_setPenColorToColor',
      values: {
        COLOR: path.color
      }
    }, {
      opcode: 'pen_setPenSizeTo',
      values: {
        SIZE: coordinate(path.widthCm * transform.scale)
      }
    }, {
      opcode: 'pen_penDown'
    }, ...path.points.slice(1).map(go));
    if (path.closed) steps.push(go(path.points[0]));
    steps.push({
      opcode: 'pen_penUp'
    });
  }
  if (entities.some(entity => ['text', 'arrow'].includes(entity.kind))) steps.push({
    opcode: 'pen_penUp'
  }, {
    opcode: 'motion_gotoxy',
    values: {
      X: coordinate(transform.position.x),
      Y: coordinate(transform.position.y)
    }
  }, {
    opcode: 'looks_show'
  }, {
    opcode: 'pen_stamp'
  }, {
    opcode: 'looks_hide'
  });
  return steps;
}
function writePenScript(vm, steps) {
  const doc = document.implementation.createDocument(null, 'block');
  const root = doc.documentElement;
  const id = crypto.randomUUID();
  root.setAttribute('type', 'event_whenflagclicked');
  root.setAttribute('id', id);
  let parent = root;
  for (const step of steps) {
    const next = doc.createElement('next');
    const block = doc.createElement('block');
    block.setAttribute('type', step.opcode);
    block.setAttribute('id', crypto.randomUUID());
    for (const [name, value] of Object.entries(step.values || {})) {
      const input = doc.createElement('value');
      input.setAttribute('name', name);
      const shadow = doc.createElement('shadow');
      const color = name === 'COLOR';
      shadow.setAttribute('type', color ? 'colour_picker' : 'math_number');
      shadow.setAttribute('id', crypto.randomUUID());
      const field = doc.createElement('field');
      field.setAttribute('name', color ? 'COLOUR' : 'NUM');
      field.textContent = String(value);
      shadow.appendChild(field);
      input.appendChild(shadow);
      block.appendChild(input);
    }
    next.appendChild(block);
    parent.appendChild(next);
    parent = block;
  }
  vm.blockListener({
    type: 'create',
    blockId: id,
    xml: root
  });
  (0,_lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__.queueScriptPlacement)(vm, id);
  vm.emitWorkspaceUpdate();
  return id;
}
function exportDrawingSprite(_x, _x2, _x3) {
  return _exportDrawingSprite.apply(this, arguments);
}
function _exportDrawingSprite() {
  _exportDrawingSprite = _asyncToGenerator(function (vm, entities, name) {
    let pen = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
    return function* () {
      const [width, height] = vm.renderer.getNativeSize();
      const transform = drawingStageTransform(entities, width, height);
      if (pen && !vm.extensionManager.isExtensionLoaded('pen')) yield vm.extensionManager.loadExtensionURL('pen');
      const labels = entities.filter(entity => ['text', 'arrow'].includes(entity.kind));
      const costume = pen && labels.length ? labels : entities;
      const target = yield (0,_native_vector_assets_js__WEBPACK_IMPORTED_MODULE_0__.addVectorSprite)(vm, drawingCostume(costume, transform), name, transform.position);
      if (pen) {
        vm.setEditingTarget(target.id);
        const root = writePenScript(vm, penSteps(entities, transform));
        vm.runtime.toggleScript(root, {
          target,
          stackClick: true
        });
      }
      return target;
    }();
  });
  return _exportDrawingSprite.apply(this, arguments);
}

/***/ }),

/***/ "./src/edu/drawing-engine.js":
/*!***********************************!*\
  !*** ./src/edu/drawing-engine.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DrawingEngine: () => (/* binding */ DrawingEngine),
/* harmony export */   classifyDrawingPolygon: () => (/* binding */ classifyDrawingPolygon),
/* harmony export */   defaultArrowThicknessCm: () => (/* binding */ defaultArrowThicknessCm),
/* harmony export */   drawingArrowAngle: () => (/* binding */ drawingArrowAngle),
/* harmony export */   drawingArrowGeometry: () => (/* binding */ drawingArrowGeometry),
/* harmony export */   drawingClosedFigures: () => (/* binding */ drawingClosedFigures),
/* harmony export */   drawingEntityAngle: () => (/* binding */ drawingEntityAngle),
/* harmony export */   drawingFonts: () => (/* binding */ drawingFonts),
/* harmony export */   drawingMeasurements: () => (/* binding */ drawingMeasurements),
/* harmony export */   drawingPaths: () => (/* binding */ drawingPaths),
/* harmony export */   drawingPointLabel: () => (/* binding */ drawingPointLabel),
/* harmony export */   drawingPolygonConversion: () => (/* binding */ drawingPolygonConversion),
/* harmony export */   drawingRotationCenter: () => (/* binding */ drawingRotationCenter),
/* harmony export */   drawingTextBox: () => (/* binding */ drawingTextBox),
/* harmony export */   drawingTextBoxCorners: () => (/* binding */ drawingTextBoxCorners),
/* harmony export */   drawingTextFormat: () => (/* binding */ drawingTextFormat),
/* harmony export */   drawingTextLines: () => (/* binding */ drawingTextLines),
/* harmony export */   drawingTextSizeCm: () => (/* reexport safe */ _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextSizeCm),
/* harmony export */   drawingTextWidth: () => (/* reexport safe */ _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextWidth),
/* harmony export */   drawingVertexKey: () => (/* binding */ drawingVertexKey),
/* harmony export */   drawingVertexLabels: () => (/* binding */ drawingVertexLabels),
/* harmony export */   isTwoPointTool: () => (/* binding */ isTwoPointTool),
/* harmony export */   polygonFromClosedStroke: () => (/* binding */ polygonFromClosedStroke),
/* harmony export */   rotateDrawingEntity: () => (/* binding */ rotateDrawingEntity),
/* harmony export */   rotateDrawingEntityFromPointer: () => (/* binding */ rotateDrawingEntityFromPointer),
/* harmony export */   transformDrawingArrow: () => (/* binding */ transformDrawingArrow)
/* harmony export */ });
/* harmony import */ var _paper_grid_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./paper-grid.js */ "./src/edu/paper-grid.js");
/* harmony import */ var _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./geometry-math.js */ "./src/edu/geometry-math.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



const drawingFonts = ['Arial', 'Times New Roman', 'Courier New'];
const drawingTextFormat = entity => ({
  font: entity.font || drawingFonts[0],
  fontSizeCm: entity.fontSizeCm || _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextSizeCm,
  boxWidthCm: entity.boxWidthCm || Math.max(4, Array.from(entity.text || '').length * _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextSizeCm),
  boxHeightCm: entity.boxHeightCm || 2
});
function drawingTextLines(entity) {
  const format = drawingTextFormat(entity);
  const limit = Math.max(1, Math.floor(format.boxWidthCm / (format.fontSizeCm * 0.6)));
  return entity.text.split('\n').flatMap(line => {
    const lines = [];
    let remaining = Array.from(line);
    while (remaining.length > limit) {
      let end = remaining.slice(0, limit + 1).lastIndexOf(' ');
      if (end <= 0) end = limit;
      lines.push(remaining.slice(0, end).join(''));
      remaining = remaining.slice(end);
      if (remaining[0] === ' ') remaining.shift();
    }
    return [...lines, remaining.join('')];
  });
}
function drawingTextBox(entity) {
  const format = drawingTextFormat(entity);
  return _objectSpread(_objectSpread({}, format), {}, {
    boxHeightCm: Math.max(format.boxHeightCm, drawingTextLines(entity).length * format.fontSizeCm * 1.2)
  });
}
const kinds = ['stroke', 'segment', 'polygon', 'polyline', 'arrow', 'ellipse', 'text'];
const isTwoPointTool = kind => ['segment', 'arrow', 'ellipse'].includes(kind);
const initialStyle = Object.freeze({
  color: '#23699c',
  widthCm: 0.07
});
const samePoint = (a, b) => a.x === b.x && a.y === b.y;
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const copyPoint = point => ({
  x: point.x,
  y: point.y
});
const defaultArrowThicknessCm = 0.16;
function drawingArrowAngle(entity) {
  const [a, b] = entity.points;
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 360) % 360;
}
const drawingEntityAngle = entity => ['arrow', 'segment'].includes(entity.kind) ? drawingArrowAngle(entity) : entity.rotationDeg || 0;
function drawingRotationCenter(entity) {
  if (entity.kind === 'text') {
    const [anchor] = entity.points,
      box = drawingTextBox(entity);
    return {
      x: anchor.x + box.boxWidthCm / 2,
      y: anchor.y + box.fontSizeCm - box.boxHeightCm / 2
    };
  }
  const points = entity.points;
  return {
    x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
    y: points.reduce((sum, point) => sum + point.y, 0) / points.length
  };
}
function drawingTextBoxCorners(entity) {
  const [anchor] = entity.points,
    box = drawingTextBox(entity),
    center = drawingRotationCenter(entity);
  const left = anchor.x,
    right = left + box.boxWidthCm,
    top = anchor.y + box.fontSizeCm,
    bottom = top - box.boxHeightCm;
  return [{
    x: left,
    y: top
  }, {
    x: right,
    y: top
  }, {
    x: right,
    y: bottom
  }, {
    x: left,
    y: bottom
  }].map(point => (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.rotateDrawingPoint)(point, center, entity.rotationDeg || 0));
}
function rotateDrawingEntity(entity, degrees) {
  const angle = (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.normalizeDrawingAngle)(degrees),
    current = drawingEntityAngle(entity);
  const difference = Math.abs(angle - current);
  if (Math.min(difference, 360 - difference) < 1e-9) return entity;
  if (['text', 'ellipse'].includes(entity.kind)) return _objectSpread(_objectSpread({}, entity), {}, {
    rotationDeg: angle
  });
  const center = drawingRotationCenter(entity);
  const points = entity.points.map(point => (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.rotateDrawingPoint)(point, center, angle - current));
  return ['arrow', 'segment'].includes(entity.kind) ? _objectSpread(_objectSpread({}, entity), {}, {
    points
  }) : _objectSpread(_objectSpread({}, entity), {}, {
    points,
    rotationDeg: angle
  });
}
function rotateDrawingEntityFromPointer(entity, start, point) {
  const center = drawingRotationCenter(entity);
  const delta = (Math.atan2(point.y - center.y, point.x - center.x) - Math.atan2(start.y - center.y, start.x - center.x)) * 180 / Math.PI;
  return rotateDrawingEntity(entity, drawingEntityAngle(entity) + delta);
}
function drawingArrowGeometry(entity) {
  var _entity$arrowThicknes;
  const [a, b] = entity.points;
  const length = distance(a, b),
    thickness = (_entity$arrowThicknes = entity.arrowThicknessCm) !== null && _entity$arrowThicknes !== void 0 ? _entity$arrowThicknes : defaultArrowThicknessCm;
  const ux = (b.x - a.x) / length,
    uy = (b.y - a.y) / length;
  const at = function at(along) {
    let normal = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return {
      x: a.x + ux * along - uy * normal,
      y: a.y + uy * along + ux * normal
    };
  };
  const head = Math.min(length * 0.45, thickness * 3.2);
  const half = thickness / 2,
    wing = Math.max(half, Math.min(length * 0.3, thickness * 1.65));
  const outline = [at(0, -half), at(length - head, -half), at(length - head, -wing), b, at(length - head, wing), at(length - head, half), at(0, half)];
  return {
    length,
    thickness,
    wing,
    at,
    outline
  };
}
function transformDrawingArrow(entity, handle, start, point) {
  const [a, b] = entity.points,
    {
      length,
      thickness,
      at
    } = drawingArrowGeometry(entity);
  const dx = point.x - start.x,
    dy = point.y - start.y;
  const ux = (b.x - a.x) / length,
    uy = (b.y - a.y) / length;
  if (handle === 'start' || handle === 'end') {
    const delta = dx * ux + dy * uy,
      minimum = Math.min(length, 0.25);
    return _objectSpread(_objectSpread({}, entity), {}, {
      points: handle === 'start' ? [at(Math.min(length - minimum, delta)), b] : [a, at(Math.max(minimum, length + delta))]
    });
  }
  if (handle === 'top' || handle === 'bottom') {
    const normal = dx * -uy + dy * ux;
    return _objectSpread(_objectSpread({}, entity), {}, {
      arrowThicknessCm: Math.max(0.025, Math.min(1.5, thickness + (handle === 'top' ? normal : -normal) / 1.65))
    });
  }
  if (handle === 'rotate') {
    return rotateDrawingEntityFromPointer(entity, start, point);
  }
  return entity;
}
function drawingPaths(entity) {
  const {
    points,
    kind,
    style
  } = entity;
  if (kind === 'text') {
    const format = drawingTextFormat(entity);
    const center = drawingRotationCenter(entity),
      rotationDeg = entity.rotationDeg || 0;
    return drawingTextLines(entity).map((text, index) => _objectSpread(_objectSpread(_objectSpread({
      points: [(0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.rotateDrawingPoint)({
        x: points[0].x,
        y: points[0].y - index * format.fontSizeCm * 1.2
      }, center, rotationDeg)],
      rotationDeg,
      text
    }, entity.character ? {
      character: true
    } : {}), style), format));
  }
  if (kind === 'arrow' && points.length === 2) {
    const [a, b] = points;
    const geometry = drawingArrowGeometry(entity);
    return [_objectSpread({
      points,
      text: '→',
      arrow: true,
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      textLengthCm: geometry.length,
      fontSizeCm: _geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextSizeCm * 1.5,
      outline: geometry.outline
    }, style)];
  }
  if (kind === 'ellipse' && points.length === 2) {
    const [a, b] = points;
    const x = (a.x + b.x) / 2,
      y = (a.y + b.y) / 2;
    const rx = Math.abs(b.x - a.x) / 2,
      ry = Math.abs(b.y - a.y) / 2;
    return [_objectSpread({
      points: Array.from({
        length: 72
      }, (_, index) => {
        const angle = index * Math.PI / 36;
        return (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.rotateDrawingPoint)({
          x: x + rx * Math.cos(angle),
          y: y + ry * Math.sin(angle)
        }, {
          x,
          y
        }, entity.rotationDeg || 0);
      }),
      closed: true
    }, style)];
  }
  return [_objectSpread({
    points,
    closed: kind === 'polygon'
  }, style)];
}
const drawingPointLabel = index => index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
const drawingVertexKey = point => JSON.stringify([point.x, point.y]);
function drawingVertexGraph(entities) {
  let includeStrokes = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  const graph = new Map();
  for (const entity of entities) {
    if (!['segment', 'polyline', 'polygon'].includes(entity.kind) && !(includeStrokes && entity.kind === 'stroke')) continue;
    const vertices = entity.points.map(point => {
      const key = drawingVertexKey(point);
      if (!graph.has(key)) graph.set(key, {
        key,
        point,
        neighbors: new Set()
      });
      return graph.get(key);
    });
    const chain = entity.kind === 'polygon' ? [...vertices, vertices[0]] : vertices;
    for (let index = 1; index < chain.length; index++) {
      chain[index - 1].neighbors.add(chain[index]);
      chain[index].neighbors.add(chain[index - 1]);
    }
  }
  return graph;
}
const compareVertices = (a, b) => a.point.x - b.point.x || b.point.y - a.point.y;
function drawingVertexLabels(entities) {
  const graph = drawingVertexGraph(entities),
    labels = new Map();
  const ordered = [...graph.values()].sort(compareVertices);
  for (const start of ordered) {
    if (labels.has(start.key)) continue;
    const component = new Set(),
      pending = [start];
    while (pending.length) {
      const vertex = pending.pop();
      if (component.has(vertex)) continue;
      component.add(vertex);
      pending.push(...vertex.neighbors);
    }
    const endpoints = [...component].filter(vertex => vertex.neighbors.size === 1).sort(compareVertices);
    pending.push(endpoints[0] || start);
    while (pending.length) {
      const vertex = pending.pop();
      if (labels.has(vertex.key)) continue;
      labels.set(vertex.key, drawingPointLabel(labels.size));
      pending.push(...[...vertex.neighbors].sort(compareVertices).reverse());
    }
  }
  return labels;
}
function validPoint(point) {
  if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new Error('Invalid drawing point.');
  return copyPoint(point);
}
function validStyle(style) {
  if (!style || !/^#[0-9a-f]{6}$/i.test(style.color) || !Number.isFinite(style.widthCm) || style.widthCm <= 0) {
    throw new Error('Invalid drawing style.');
  }
  return {
    color: style.color,
    widthCm: style.widthCm
  };
}
function drawingMeasurements(entity) {
  const {
    points,
    kind
  } = entity;
  if (kind === 'text') return null;
  if (kind === 'ellipse') {
    const rx = Math.abs(points[1].x - points[0].x) / 2,
      ry = Math.abs(points[1].y - points[0].y) / 2;
    const perimeter = (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.ellipsePerimeter)(rx, ry);
    return {
      lengths: [],
      length: perimeter,
      perimeter,
      area: Math.PI * rx * ry,
      rx,
      ry
    };
  }
  const closed = kind === 'polygon';
  const lengths = points.slice(1).map((point, index) => distance(points[index], point));
  if (closed) lengths.push(distance(points[points.length - 1], points[0]));
  const length = lengths.reduce((sum, value) => sum + value, 0);
  if (!closed) return {
    lengths,
    length
  };
  let signedArea = 0;
  const angles = points.map((point, index) => {
    const previous = points[(index + points.length - 1) % points.length];
    const next = points[(index + 1) % points.length];
    signedArea += point.x * next.y - next.x * point.y;
    const incoming = {
      x: previous.x - point.x,
      y: previous.y - point.y
    };
    const outgoing = {
      x: next.x - point.x,
      y: next.y - point.y
    };
    return Math.atan2(incoming.x * outgoing.y - incoming.y * outgoing.x, incoming.x * outgoing.x + incoming.y * outgoing.y) * 180 / Math.PI;
  });
  return {
    lengths,
    length,
    perimeter: length,
    area: Math.abs(signedArea) / 2,
    angles: angles.map(angle => (signedArea > 0 ? -angle : angle) + (signedArea > 0 ? angle > 0 : angle < 0) * 360)
  };
}
const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
const between = (a, b, c) => Math.min(a.x, b.x) <= c.x && c.x <= Math.max(a.x, b.x) && Math.min(a.y, b.y) <= c.y && c.y <= Math.max(a.y, b.y);
function intersects(a, b, c, d) {
  const abC = cross(a, b, c),
    abD = cross(a, b, d),
    cdA = cross(c, d, a),
    cdB = cross(c, d, b);
  if ((abC > 0 && abD < 0 || abC < 0 && abD > 0) && (cdA > 0 && cdB < 0 || cdA < 0 && cdB > 0)) return true;
  return abC === 0 && between(a, b, c) || abD === 0 && between(a, b, d) || cdA === 0 && between(c, d, a) || cdB === 0 && between(c, d, b);
}
function validPolygon(points) {
  if (points.length < 3 || drawingMeasurements({
    kind: 'polygon',
    points
  }).area <= 0) return false;
  if (new Set(points.map(point => JSON.stringify([point.x, point.y]))).size !== points.length) return false;
  for (let i = 0; i < points.length; i++) {
    const next = (i + 1) % points.length;
    const previous = points[(i + points.length - 1) % points.length];
    const point = points[i],
      following = points[next];
    if (cross(previous, point, following) === 0 && (previous.x - point.x) * (following.x - point.x) + (previous.y - point.y) * (following.y - point.y) > 0) return false;
    for (let j = i + 2; j < points.length; j++) {
      const end = (j + 1) % points.length;
      if (end === i) continue;
      if (intersects(points[i], points[next], points[j], points[end])) return false;
    }
  }
  return true;
}
function polygonCorners(points) {
  return points.filter((point, index) => {
    const previous = points[(index + points.length - 1) % points.length];
    const next = points[(index + 1) % points.length];
    const tolerance = Number.EPSILON * 32 * Math.max(1, distance(previous, point) * distance(point, next));
    return Math.abs(cross(previous, point, next)) > tolerance || !between(previous, next, point);
  });
}
function polygonFromClosedStroke(entity) {
  if (!entity || !['stroke', 'polyline'].includes(entity.kind) || entity.points.length < 4 || !samePoint(entity.points[0], entity.points[entity.points.length - 1])) return null;
  const corners = polygonCorners(entity.points.slice(0, -1));
  return validPolygon(corners) ? corners : null;
}
function classifyDrawingPolygon(entity) {
  let measurements = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : drawingMeasurements(entity);
  const corners = polygonCorners(entity.points);
  const sides = corners.length;
  const {
    lengths,
    angles
  } = sides === entity.points.length ? measurements : drawingMeasurements({
    kind: 'polygon',
    points: corners
  });
  const near = (a, b) => Math.abs(a - b) <= 1e-8 * Math.max(Math.abs(a), Math.abs(b));
  const equalSides = lengths.every(length => near(length, lengths[0]));
  const regular = equalSides && angles.every(angle => near(angle, (sides - 2) * 180 / sides));
  let type = 'polygon';
  if (sides === 3) {
    const right = angles.some(angle => near(angle, 90));
    const isosceles = lengths.some((length, index) => near(length, lengths[(index + 1) % sides]));
    if (equalSides) type = 'triangleEquilateral';else if (right && isosceles) type = 'triangleRightIsosceles';else if (right) type = 'triangleRight';else if (isosceles) type = 'triangleIsosceles';else type = 'triangleScalene';
  } else if (sides === 4) {
    const right = angles.every(angle => near(angle, 90));
    const parallel = index => {
      const a = corners[index],
        b = corners[index + 1];
      const c = corners[index + 2],
        d = corners[(index + 3) % sides];
      const determinant = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
      return Math.abs(determinant) <= 1e-8 * lengths[index] * lengths[index + 2];
    };
    if (right && equalSides) type = 'square';else if (right) type = 'rectangle';else if (equalSides) type = 'rhombus';else if (parallel(0) && parallel(1)) type = 'parallelogram';else if (parallel(0) || parallel(1)) type = 'trapezoid';else type = 'quadrilateral';
  }
  return {
    type,
    sides,
    regular
  };
}
function strokeDistances(points) {
  const distances = [0];
  for (let index = 1; index < points.length; index++) distances.push(distances[index - 1] + distance(points[index - 1], points[index]));
  return distances;
}
function strokeSlice(points, distances, from, to) {
  if (to <= from) return [];
  const result = [];
  for (let index = 1; index < points.length; index++) {
    const start = distances[index - 1],
      end = distances[index];
    if (end <= from || start >= to || end === start) continue;
    const a = points[index - 1],
      b = points[index];
    for (const value of [Math.max(start, from), Math.min(end, to)]) {
      const t = (value - start) / (end - start);
      const point = t === 0 ? a : t === 1 ? b : {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t
      };
      if (!result.length || !samePoint(result[result.length - 1], point)) result.push(point);
    }
  }
  return result;
}
function drawingClosedFigures(entities) {
  const figures = entities.filter(entity => ['polygon', 'ellipse'].includes(entity.kind));
  const openTraces = entities.filter(entity => ['segment', 'polyline', 'stroke'].includes(entity.kind) && !samePoint(entity.points[0], entity.points[entity.points.length - 1]));
  const graph = drawingVertexGraph(openTraces, true);
  // Remove open branches before looking for closed, unambiguous contours.
  const leaves = [...graph.values()].filter(vertex => vertex.neighbors.size < 2);
  while (leaves.length) {
    const vertex = leaves.pop();
    if (!graph.delete(vertex.key)) continue;
    for (const neighbor of vertex.neighbors) {
      neighbor.neighbors.delete(vertex);
      if (neighbor.neighbors.size < 2) leaves.push(neighbor);
    }
  }
  const visited = new Set();
  for (const start of [...graph.values()].sort(compareVertices)) {
    if (visited.has(start)) continue;
    const component = [],
      pending = [start];
    while (pending.length) {
      const vertex = pending.pop();
      if (visited.has(vertex)) continue;
      visited.add(vertex);
      component.push(vertex);
      pending.push(...vertex.neighbors);
    }
    if (component.length < 3 || component.some(vertex => vertex.neighbors.size !== 2)) continue;
    const points = [start.point];
    let previous = start,
      current = [...start.neighbors].sort(compareVertices)[0];
    while (current !== start) {
      points.push(current.point);
      const next = [...current.neighbors].find(neighbor => neighbor !== previous);
      previous = current;
      current = next;
    }
    if (validPolygon(points)) {
      const keys = new Set(component.map(vertex => vertex.key));
      const sourceIds = openTraces.filter(entity => entity.points.slice(1).some((point, index) => keys.has(drawingVertexKey(point)) && keys.has(drawingVertexKey(entity.points[index])))).map(entity => entity.id);
      figures.push({
        id: "contour-".concat([...keys].sort().join('-')),
        kind: 'polygon',
        points,
        sourceIds
      });
    }
  }
  return figures;
}
function drawingPolygonConversion(entities, id) {
  const entity = entities.find(item => item.id === id);
  if (!entity || !['segment', 'polyline', 'stroke'].includes(entity.kind)) return null;
  const direct = polygonFromClosedStroke(entity);
  if (direct) return {
    ids: [id],
    points: direct
  };
  const figure = drawingClosedFigures(entities).find(item => {
    var _item$sourceIds;
    return (_item$sourceIds = item.sourceIds) === null || _item$sourceIds === void 0 ? void 0 : _item$sourceIds.includes(id);
  });
  if (!figure) return null;
  const sources = entities.filter(item => figure.sourceIds.includes(item.id));
  // Replace only complete sides of the recognized contour, never attached branches.
  const edgeKey = (a, b) => JSON.stringify([drawingVertexKey(a), drawingVertexKey(b)].sort());
  const edges = new Set(figure.points.map((point, index) => edgeKey(point, figure.points[(index + 1) % figure.points.length])));
  for (const source of sources) {
    if (source.style.color !== entity.style.color || source.style.widthCm !== entity.style.widthCm || source.groupId !== entity.groupId) return null;
    for (let index = 1; index < source.points.length; index++) {
      if (!edges.delete(edgeKey(source.points[index - 1], source.points[index]))) return null;
    }
  }
  if (edges.size) return null;
  const points = polygonFromClosedStroke({
    kind: 'polyline',
    points: [...figure.points, figure.points[0]]
  });
  return points ? {
    ids: figure.sourceIds,
    points
  } : null;
}
function validateEntity(entity) {
  var _entity$arrowThicknes2;
  if (!entity || !Number.isSafeInteger(entity.id) || entity.id < 1 || !kinds.includes(entity.kind) || !Array.isArray(entity.points)) throw new Error('Invalid drawing entity.');
  const points = entity.points.map(validPoint);
  const group = entity.groupId === undefined ? {} : {
    groupId: entity.groupId
  };
  if (entity.rotationDeg !== undefined && !Number.isFinite(entity.rotationDeg)) throw new Error('Invalid drawing rotation.');
  const rotation = entity.rotationDeg === undefined || entity.kind === 'arrow' ? {} : {
    rotationDeg: (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.normalizeDrawingAngle)(entity.rotationDeg)
  };
  if (group.groupId !== undefined && (!Number.isSafeInteger(group.groupId) || group.groupId < 1)) throw new Error('Invalid drawing group.');
  if (entity.kind === 'text') {
    if (points.length !== 1 || typeof entity.text !== 'string' || !entity.text.trim()) throw new Error('Invalid drawing text.');
    const format = drawingTextFormat(entity);
    if (!drawingFonts.includes(format.font) || [format.fontSizeCm, format.boxWidthCm, format.boxHeightCm].some(value => !Number.isFinite(value) || value <= 0)) throw new Error('Invalid text format.');
    return _objectSpread(_objectSpread(_objectSpread(_objectSpread({
      id: entity.id,
      kind: entity.kind,
      points,
      style: validStyle(entity.style),
      text: entity.text
    }, format), entity.character ? {
      character: true
    } : {}), rotation), group);
  }
  if (points.length < 2 || points.some((point, index) => index > 0 && samePoint(point, points[index - 1])) || isTwoPointTool(entity.kind) && points.length !== 2 || entity.kind === 'ellipse' && (points[0].x === points[1].x || points[0].y === points[1].y) || entity.kind === 'polygon' && !validPolygon(points)) {
    throw new Error('Incomplete or invalid drawing entity.');
  }
  const arrow = entity.kind === 'arrow' ? {
    arrowThicknessCm: (_entity$arrowThicknes2 = entity.arrowThicknessCm) !== null && _entity$arrowThicknes2 !== void 0 ? _entity$arrowThicknes2 : defaultArrowThicknessCm
  } : {};
  if (entity.kind === 'arrow' && (!Number.isFinite(arrow.arrowThicknessCm) || arrow.arrowThicknessCm <= 0)) throw new Error('Invalid arrow thickness.');
  return _objectSpread(_objectSpread(_objectSpread({
    id: entity.id,
    kind: entity.kind,
    points,
    style: validStyle(entity.style)
  }, arrow), rotation), group);
}
function documentState(saved) {
  if (saved === undefined || saved === null) return {
    version: 1,
    nextId: 1,
    entities: [],
    grid: _objectSpread({}, _paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.defaultGrid),
    style: _objectSpread({}, initialStyle)
  };
  if (saved.version !== 1 || !Array.isArray(saved.entities) || !Number.isSafeInteger(saved.nextId) || saved.nextId < 1) {
    throw new Error('Invalid drawing document.');
  }
  const entities = saved.entities.map(validateEntity);
  if (new Set(entities.map(entity => entity.id)).size !== entities.length || entities.some(entity => entity.id >= saved.nextId || entity.groupId >= saved.nextId)) {
    throw new Error('Invalid drawing identifiers.');
  }
  const grid = Object.fromEntries(Object.keys(_paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.defaultGrid).filter(key => saved.grid && Object.hasOwn(saved.grid, key)).map(key => [key, saved.grid[key]]));
  return {
    version: 1,
    entities,
    nextId: saved.nextId,
    grid: (0,_paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.updateGrid)(_paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.defaultGrid, grid),
    style: validStyle(saved.style)
  };
}
class DrawingEngine {
  constructor(saved) {
    this.document = documentState(saved);
    this.undoStack = [];
    this.redoStack = [];
    this.pending = null;
    this.clipboard = null;
  }
  get grid() {
    return this.document.grid;
  }
  get style() {
    return this.document.style;
  }
  get entities() {
    return this.document.entities;
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }
  serialize() {
    return documentState(this.document);
  }
  configureGrid(changes) {
    this.document = _objectSpread(_objectSpread({}, this.document), {}, {
      grid: (0,_paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.updateGrid)(this.grid, changes)
    });
  }
  configureStyle(changes) {
    this.document = _objectSpread(_objectSpread({}, this.document), {}, {
      style: validStyle(_objectSpread(_objectSpread({}, this.style), changes))
    });
  }
  point(point) {
    let grid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.grid;
    return (0,_paper_grid_js__WEBPACK_IMPORTED_MODULE_0__.snapPosition)(validPoint(point), grid);
  }
  constructionPoint(point) {
    let grid = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.grid;
    const snapped = this.point(point, grid);
    if (!grid.magnet) return snapped;
    const tolerance = 8 / grid.displayPixelsPerCm;
    let closest = null,
      gap = tolerance;
    for (const entity of this.entities) {
      if (!['segment', 'polyline', 'stroke', 'polygon'].includes(entity.kind)) continue;
      const candidates = entity.kind === 'polygon' ? entity.points : [entity.points[0], entity.points[entity.points.length - 1]];
      for (const candidate of candidates) {
        const nextGap = distance(candidate, point);
        if (nextGap <= gap) {
          closest = candidate;
          gap = nextGap;
        }
      }
    }
    return closest ? copyPoint(closest) : snapped;
  }
  begin(kind, point) {
    if (!kinds.includes(kind)) throw new Error('Invalid drawing tool.');
    const initial = ['segment', 'polygon', 'stroke'].includes(kind) ? this.constructionPoint(point) : this.point(point);
    this.pending = {
      kind,
      points: [initial],
      style: _objectSpread({}, this.style),
      grid: _objectSpread({}, this.grid)
    };
  }
  append(point) {
    if (!this.pending) return false;
    const snapped = ['segment', 'polygon', 'stroke'].includes(this.pending.kind) ? this.constructionPoint(point, this.pending.grid) : this.point(point, this.pending.grid);
    const points = this.pending.points;
    if (samePoint(snapped, points[points.length - 1])) return false;
    if (isTwoPointTool(this.pending.kind) && points.length === 2) points[1] = snapped;else points.push(snapped);
    return true;
  }
  cancel() {
    this.pending = null;
  }
  closesPolygon(point) {
    const pending = this.pending;
    if ((pending === null || pending === void 0 ? void 0 : pending.kind) !== 'polygon' || pending.points.length < 3) return false;
    const first = pending.points[0];
    return samePoint(this.constructionPoint(point, pending.grid), first) || distance(point, first) <= 8 / pending.grid.displayPixelsPerCm;
  }
  finish() {
    if (!this.pending) return null;
    const {
      kind,
      style,
      points
    } = this.pending;
    const vertices = kind === 'polygon' && points.length > 3 && samePoint(points[0], points[points.length - 1]) ? points.slice(0, -1) : points;
    const entity = validateEntity({
      id: this.document.nextId,
      kind,
      style,
      points: vertices
    });
    this.change([...this.entities, entity], this.document.nextId + 1);
    this.cancel();
    return entity;
  }
  addText(point, text) {
    let format = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    const entity = validateEntity(_objectSpread({
      id: this.document.nextId,
      kind: 'text',
      points: [this.point(point)],
      style: this.style,
      text
    }, format));
    this.change([...this.entities, entity], this.document.nextId + 1);
    return entity;
  }
  addCharacter(point, text) {
    const fontSizeCm = Math.max(_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextSizeCm, this.style.widthCm * 8);
    return this.addText(point, text, {
      character: true,
      fontSizeCm,
      boxWidthCm: fontSizeCm,
      boxHeightCm: fontSizeCm * 1.2
    });
  }
  addArrow(point, character) {
    const directions = {
      '→': [1, 0],
      '←': [-1, 0],
      '↑': [0, 1],
      '↓': [0, -1]
    };
    const direction = directions[character];
    if (!direction) return null;
    const anchor = this.point(point),
      length = Math.max(this.grid.sizeCm, this.grid.stepCm);
    const entity = validateEntity({
      id: this.document.nextId,
      kind: 'arrow',
      style: this.style,
      arrowThicknessCm: this.style.widthCm,
      points: [anchor, {
        x: anchor.x + direction[0] * length,
        y: anchor.y + direction[1] * length
      }]
    });
    this.change([...this.entities, entity], this.document.nextId + 1);
    return entity;
  }
  editText(id, text) {
    let format = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    const entity = this.entities.find(item => item.id === id && item.kind === 'text');
    if (!entity) return false;
    const updated = validateEntity(_objectSpread(_objectSpread({}, entity), {}, {
      text
    }, format));
    if (JSON.stringify(entity) === JSON.stringify(updated)) return false;
    this.change(this.entities.map(item => item.id === id ? updated : item));
    return true;
  }
  resizeText(id, point, format) {
    const entity = this.entities.find(item => item.id === id && item.kind === 'text');
    if (!entity) return false;
    const updated = validateEntity(_objectSpread(_objectSpread(_objectSpread({}, entity), format), {}, {
      points: [point]
    }));
    if (JSON.stringify(entity) === JSON.stringify(updated)) return false;
    this.change(this.entities.map(item => item.id === id ? updated : item));
    return true;
  }
  selectionIds(ids) {
    const selected = new Set(Array.isArray(ids) ? ids : [ids]);
    const groups = new Set(this.entities.filter(entity => selected.has(entity.id) && entity.groupId !== undefined).map(entity => entity.groupId));
    return this.entities.filter(entity => selected.has(entity.id) || groups.has(entity.groupId)).map(entity => entity.id);
  }
  copy(ids) {
    const selected = new Set(this.selectionIds(ids));
    const entities = this.entities.filter(item => selected.has(item.id));
    if (!entities.length) return false;
    this.clipboard = entities.map(validateEntity);
    return true;
  }
  paste() {
    if (!this.clipboard) return [];
    const offset = this.grid.stepCm;
    let nextId = this.document.nextId;
    const groups = new Map();
    const entities = this.clipboard.map(source => {
      if (source.groupId !== undefined && !groups.has(source.groupId)) groups.set(source.groupId, nextId++);
      return validateEntity(_objectSpread(_objectSpread({}, source), {}, {
        id: nextId++,
        groupId: groups.get(source.groupId),
        points: source.points.map(point => ({
          x: point.x + offset,
          y: point.y - offset
        }))
      }));
    });
    this.change([...this.entities, ...entities], nextId);
    this.clipboard = entities.map(validateEntity);
    return entities;
  }
  get canPaste() {
    var _this$clipboard;
    return Boolean((_this$clipboard = this.clipboard) === null || _this$clipboard === void 0 ? void 0 : _this$clipboard.length);
  }
  group(ids) {
    const selection = new Set(this.selectionIds(ids));
    if (selection.size < 2) return false;
    this.change(this.entities.map(entity => selection.has(entity.id) ? _objectSpread(_objectSpread({}, entity), {}, {
      groupId: this.document.nextId
    }) : entity), this.document.nextId + 1);
    return true;
  }
  ungroup(ids) {
    const selection = new Set(this.selectionIds(ids));
    if (!this.entities.some(entity => selection.has(entity.id) && entity.groupId !== undefined)) return false;
    this.change(this.entities.map(entity => {
      if (!selection.has(entity.id)) return entity;
      const individual = _objectSpread({}, entity);
      delete individual.groupId;
      return individual;
    }));
    return true;
  }
  merge(ids) {
    const selection = new Set(this.selectionIds(ids));
    const segments = this.entities.filter(entity => selection.has(entity.id));
    if (segments.length < 2 || segments.some(entity => !['segment', 'polyline', 'stroke'].includes(entity.kind) || entity.style.color !== segments[0].style.color || entity.style.widthCm !== segments[0].style.widthCm)) return null;
    const vertices = new Map();
    const key = point => JSON.stringify([point.x, point.y]);
    for (const segment of segments) for (const [index, point] of [segment.points[0], segment.points[segment.points.length - 1]].entries()) {
      const id = key(point);
      if (!vertices.has(id)) vertices.set(id, []);
      vertices.get(id).push({
        segment,
        index
      });
    }
    if ([...vertices.values()].some(edges => edges.length > 2)) return null;
    const start = segments.flatMap(segment => [segment.points[0], segment.points[segment.points.length - 1]]).find(point => vertices.get(key(point)).length === 1) || segments[0].points[0];
    const points = [start],
      used = new Set();
    let current = start;
    while (used.size < segments.length) {
      const edge = vertices.get(key(current)).find(item => !used.has(item.segment.id));
      if (!edge) return null;
      used.add(edge.segment.id);
      const chain = edge.index === 0 ? edge.segment.points : [...edge.segment.points].reverse();
      points.push(...chain.slice(1));
      current = chain[chain.length - 1];
    }
    const closed = samePoint(points[0], points[points.length - 1]);
    const freehand = segments.some(entity => entity.kind === 'stroke');
    if (closed && !freehand) points.pop();
    if (closed && !freehand && !validPolygon(points)) return null;
    const merged = validateEntity({
      id: this.document.nextId,
      kind: freehand ? 'stroke' : closed ? 'polygon' : 'polyline',
      points,
      style: segments[0].style
    });
    this.change([...this.entities.filter(entity => !selection.has(entity.id)), merged], this.document.nextId + 1);
    return merged;
  }
  divide(id) {
    const entity = this.entities.find(item => item.id === id && ['polygon', 'polyline'].includes(item.kind));
    if (!entity) return [];
    const chain = entity.kind === 'polygon' ? [...entity.points, entity.points[0]] : entity.points;
    const pieces = chain.slice(1).map((point, index) => validateEntity({
      id: this.document.nextId + index,
      kind: 'segment',
      points: [chain[index], point],
      style: entity.style
    }));
    this.change(this.entities.flatMap(item => item.id === id ? pieces : item), this.document.nextId + pieces.length);
    return pieces;
  }
  convertToPolygon(id) {
    const entity = this.entities.find(item => item.id === id);
    const conversion = drawingPolygonConversion(this.entities, id);
    if (!conversion) return null;
    const polygon = validateEntity(_objectSpread(_objectSpread({}, entity), {}, {
      kind: 'polygon',
      points: conversion.points
    }));
    this.change(this.entities.flatMap(item => item.id === id ? [polygon] : conversion.ids.includes(item.id) ? [] : [item]));
    return polygon;
  }
  erasePart(id, point) {
    let size = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this.grid.stepCm;
    const entity = this.entities.find(item => item.id === id && ['segment', 'polyline', 'polygon', 'stroke', 'ellipse'].includes(item.kind));
    if (!entity || !Number.isFinite(size) || size <= 0) return false;
    const path = drawingPaths(entity)[0];
    const points = path.closed ? [...path.points, path.points[0]] : path.points;
    const distances = strokeDistances(points),
      total = distances[distances.length - 1];
    let nearest = {
      gap: Infinity,
      along: 0
    };
    for (let index = 1; index < points.length; index++) {
      const a = points[index - 1],
        b = points[index],
        dx = b.x - a.x,
        dy = b.y - a.y;
      const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy)));
      const gap = Math.hypot(point.x - a.x - t * dx, point.y - a.y - t * dy);
      if (gap < nearest.gap) nearest = {
        gap,
        along: distances[index - 1] + t * (distances[index] - distances[index - 1])
      };
    }
    const from = path.closed ? nearest.along - size / 2 : Math.max(0, Math.min(total - size, nearest.along - size / 2));
    const to = from + size;
    let remaining;
    if (path.closed) {
      if (size >= total) return this.remove(id);
      const start = (to % total + total) % total;
      const doubled = [...points, ...points.slice(1)];
      remaining = [strokeSlice(doubled, strokeDistances(doubled), start, start + total - size)];
    } else remaining = [strokeSlice(points, distances, 0, Math.max(0, from)), strokeSlice(points, distances, Math.min(total, to), total)];
    const pieces = remaining.filter(part => part.length >= 2).map((part, index) => validateEntity(_objectSpread(_objectSpread({}, entity), {}, {
      id: this.document.nextId + index,
      kind: ['stroke', 'ellipse'].includes(entity.kind) ? 'stroke' : part.length === 2 ? 'segment' : 'polyline',
      points: part
    })));
    this.change(this.entities.flatMap(item => item.id === id ? pieces : item), this.document.nextId + pieces.length);
    return true;
  }
  resizeArrow(id, index, point) {
    const entity = this.entities.find(item => item.id === id && item.kind === 'arrow');
    if (!entity) return false;
    const next = this.point(point);
    if (samePoint(next, entity.points[index]) || samePoint(next, entity.points[1 - index])) return false;
    this.change(this.entities.map(item => item.id === id ? _objectSpread(_objectSpread({}, item), {}, {
      points: item.points.map((value, i) => i === index ? next : value)
    }) : item));
    return true;
  }
  transformArrow(id, handle, start, point) {
    const entity = this.entities.find(item => item.id === id && item.kind === 'arrow');
    if (!entity || samePoint(start, point)) return false;
    const updated = validateEntity(transformDrawingArrow(entity, handle, start, point));
    if (JSON.stringify(entity) === JSON.stringify(updated)) return false;
    this.change(this.entities.map(item => item.id === id ? updated : item));
    return true;
  }
  setEntityAngle(id, degrees) {
    const entity = this.entities.find(item => item.id === id);
    if (!entity || !Number.isFinite(degrees)) return false;
    const rotated = rotateDrawingEntity(entity, degrees);
    if (rotated === entity) return false;
    const updated = validateEntity(rotated);
    this.change(this.entities.map(item => item.id === id ? updated : item));
    return true;
  }
  rotateFromPointer(id, start, point) {
    const entity = this.entities.find(item => item.id === id);
    if (!entity || samePoint(start, point)) return false;
    const rotated = rotateDrawingEntityFromPointer(entity, start, point);
    if (rotated === entity) return false;
    const updated = validateEntity(rotated);
    this.change(this.entities.map(item => item.id === id ? updated : item));
    return true;
  }
  split(id, point) {
    const entity = this.entities.find(item => item.id === id && ['segment', 'polyline', 'stroke'].includes(item.kind));
    if (!entity) return null;
    const snapped = this.point(point);
    let nearest = null;
    for (let index = 1; index < entity.points.length; index++) {
      const a = entity.points[index - 1],
        b = entity.points[index];
      const dx = b.x - a.x,
        dy = b.y - a.y;
      const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy)));
      const projected = {
        x: a.x + t * dx,
        y: a.y + t * dy
      };
      const gap = distance(point, projected);
      if (!nearest || gap < nearest.gap) nearest = {
        index,
        a,
        dx,
        dy,
        gap
      };
    }
    const {
      index,
      a,
      dx,
      dy
    } = nearest;
    const t = Math.max(0, Math.min(1, ((snapped.x - a.x) * dx + (snapped.y - a.y) * dy) / (dx * dx + dy * dy)));
    const joint = {
      x: a.x + t * dx,
      y: a.y + t * dy
    };
    const first = entity.points.slice(0, index),
      second = entity.points.slice(index);
    if (!samePoint(first[first.length - 1], joint)) first.push(joint);
    if (!samePoint(second[0], joint)) second.unshift(joint);
    if (first.length < 2 || second.length < 2) return null;
    const pieces = [first, second].map((points, offset) => validateEntity(_objectSpread(_objectSpread({}, entity), {}, {
      id: this.document.nextId + offset,
      kind: entity.kind === 'stroke' ? 'stroke' : points.length === 2 ? 'segment' : 'polyline',
      points
    })));
    this.change(this.entities.flatMap(item => item.id === id ? pieces : [item]), this.document.nextId + 2);
    return pieces;
  }
  rotateArrow(id) {
    const entity = this.entities.find(item => item.id === id && item.kind === 'arrow');
    if (!entity) return false;
    const [a, b] = entity.points;
    this.change(this.entities.map(item => item.id === id ? _objectSpread(_objectSpread({}, item), {}, {
      points: [a, {
        x: a.x + b.y - a.y,
        y: a.y - b.x + a.x
      }]
    }) : item));
    return true;
  }
  mirror(ids, axis) {
    const selection = new Set(this.selectionIds(ids));
    const entities = this.entities.filter(entity => selection.has(entity.id));
    if (!entities.length || !['x', 'y'].includes(axis)) return false;
    const values = entities.flatMap(entity => entity.points.map(point => point[axis]));
    const center = (Math.min(...values) + Math.max(...values)) / 2;
    if (values.every(value => value === center)) return false;
    this.change(this.entities.map(entity => selection.has(entity.id) ? _objectSpread(_objectSpread({}, entity), {}, {
      points: entity.points.map(point => _objectSpread(_objectSpread({}, point), {}, {
        [axis]: 2 * center - point[axis]
      }))
    }, entity.rotationDeg !== undefined && entity.kind !== 'text' ? {
      rotationDeg: (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_1__.normalizeDrawingAngle)(-entity.rotationDeg)
    } : {}) : entity));
    return true;
  }
  change(entities) {
    let nextId = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.document.nextId;
    this.undoStack.push(this.entities);
    this.redoStack = [];
    this.document = _objectSpread(_objectSpread({}, this.document), {}, {
      entities,
      nextId
    });
  }
  move(id, anchor) {
    let ids = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : id;
    const entity = this.entities.find(item => item.id === id);
    if (!entity) return false;
    const point = this.point(anchor);
    const dx = point.x - entity.points[0].x,
      dy = point.y - entity.points[0].y;
    if (dx === 0 && dy === 0) return false;
    const selection = new Set(this.selectionIds(ids));
    this.change(this.entities.map(item => selection.has(item.id) ? _objectSpread(_objectSpread({}, item), {}, {
      points: item.points.map(value => ({
        x: value.x + dx,
        y: value.y + dy
      }))
    }) : item));
    return true;
  }
  remove(id) {
    const entities = this.entities.filter(item => item.id !== id);
    if (entities.length === this.entities.length) return false;
    this.change(entities);
    return true;
  }
  removeSelection(ids) {
    const selection = new Set(this.selectionIds(ids));
    if (!selection.size) return false;
    this.change(this.entities.filter(entity => !selection.has(entity.id)));
    return true;
  }
  undo() {
    this.cancel();
    if (!this.canUndo) return false;
    this.redoStack.push(this.entities);
    this.document = _objectSpread(_objectSpread({}, this.document), {}, {
      entities: this.undoStack.pop()
    });
    return true;
  }
  redo() {
    this.cancel();
    if (!this.canRedo) return false;
    this.undoStack.push(this.entities);
    this.document = _objectSpread(_objectSpread({}, this.document), {}, {
      entities: this.redoStack.pop()
    });
    return true;
  }
}

/***/ }),

/***/ "./src/edu/drawing-icons.js":
/*!**********************************!*\
  !*** ./src/edu/drawing-icons.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   drawingCursor: () => (/* binding */ drawingCursor),
/* harmony export */   drawingIcon: () => (/* binding */ drawingIcon)
/* harmony export */ });
/* harmony import */ var _eraser_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./eraser.svg */ "./src/edu/eraser.svg");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const icons = {
  select: ['<path d="M4 3l14 10-7 1-3 7z" fill="currentColor" stroke="none"/>', 4, 3],
  stroke: ['<path d="M4 17l-1 4 4-1L20 7l-4-4zM14 5l4 4"/>', 3, 21],
  segment: ['<path d="M4 20L20 4"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="4" r="1.5"/>', 4, 20],
  polygon: ['<path d="M12 3l9 7-3 10H6L3 10z"/>', 12, 3],
  ellipse: ['<path d="M12 2v3M12 8L4 21l1-5M12 8l8 13-1-5M7 15h10"/><circle cx="12" cy="6" r="2"/><path d="M4 21c4-3 12-3 16 0" stroke-dasharray="1.5 2"/>', 4, 21],
  text: ['<path d="M4 5h16M4 5v3M20 5v3M12 5v15M8 20h8"/>', 12, 20],
  characters: ['<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M3 9h18M3 15h18"/>', 12, 12],
  rotate: ['<path d="M4 10a8 8 0 0 1 13-5l2 2M19 3v4h-4M20 14a8 8 0 0 1-13 5l-2-2M5 21v-4h4"/>', 12, 12]
};
function drawingIcon(tool) {
  if (tool === 'eraser' || tool === 'eraserPart') return _eraser_svg__WEBPACK_IMPORTED_MODULE_0__;
  const [body] = icons[tool];
  const markup = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" stroke=\"#003366\" color=\"#003366\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">".concat(body, "</svg>");
  return "data:image/svg+xml,".concat(encodeURIComponent(markup));
}
function drawingCursor(tool) {
  const erasing = ['eraser', 'eraserPart'].includes(tool);
  const [, x, y] = erasing ? [null, 10, 14] : icons[tool] || icons.select;
  return "url(\"".concat(drawingIcon(icons[tool] || erasing ? tool : 'select'), "\") ").concat(x, " ").concat(y, ", ").concat(tool === 'select' ? 'default' : 'crosshair');
}

/***/ }),

/***/ "./src/edu/drawing-surface.js":
/*!************************************!*\
  !*** ./src/edu/drawing-surface.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attachDrawingInteraction: () => (/* binding */ attachDrawingInteraction),
/* harmony export */   createDrawingLayer: () => (/* binding */ createDrawingLayer)
/* harmony export */ });
/* harmony import */ var _graph_paper_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./graph-paper.js */ "./src/edu/graph-paper.js");
/* harmony import */ var _drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./drawing-engine.js */ "./src/edu/drawing-engine.js");
/* harmony import */ var _drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./drawing-icons.js */ "./src/edu/drawing-icons.js");
/* harmony import */ var _geometry_math_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./geometry-math.js */ "./src/edu/geometry-math.js");
const _excluded = ["text"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




const resizeTextBox = (entity, side, dx, dy) => {
  const format = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextBox)(entity),
    point = _objectSpread({}, entity.points[0]);
  const angle = entity.rotationDeg || 0;
  const local = (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_3__.rotateDrawingPoint)({
    x: dx,
    y: dy
  }, {
    x: 0,
    y: 0
  }, -angle);
  const minimum = format.fontSizeCm;
  if (side === 'right') format.boxWidthCm = Math.max(minimum, format.boxWidthCm + local.x);
  if (side === 'left') {
    const width = Math.max(minimum, format.boxWidthCm - local.x);
    point.x += format.boxWidthCm - width;
    format.boxWidthCm = width;
  }
  if (side === 'bottom') format.boxHeightCm = Math.max(minimum, format.boxHeightCm - local.y);
  if (side === 'top') {
    const height = Math.max(minimum, format.boxHeightCm + local.y);
    point.y += height - format.boxHeightCm;
    format.boxHeightCm = height;
  }
  if (angle) {
    const before = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingRotationCenter)(entity);
    const after = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingRotationCenter)(_objectSpread(_objectSpread(_objectSpread({}, entity), format), {}, {
      points: [point]
    }));
    const desired = (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_3__.rotateDrawingPoint)(after, before, angle);
    point.x += desired.x - after.x;
    point.y += desired.y - after.y;
  }
  return {
    point,
    format
  };
};
const svgNode = (svg, tag, attributes) => {
  const node = svg.ownerDocument.createElementNS(svg.namespaceURI, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
};
const pathData = (points, closed) => points.length ? "M".concat(points.map(point => "".concat(point.x, " ").concat(-point.y)).join('L')).concat(closed ? 'Z' : '') : '';
function createDrawingLayer(svg, engine) {
  var _svg$getScreenCTM;
  let {
    selection,
    selections = [],
    cursor,
    drag,
    marquee,
    tool = 'select',
    rotateMode = false,
    rotationLabel = 'Ruota',
    resizeLabel = 'Ridimensiona'
  } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  const group = svgNode(svg, 'g', {
    'data-edu-drawing-layer': ''
  });
  const pixelsPerCm = ((_svg$getScreenCTM = svg.getScreenCTM()) === null || _svg$getScreenCTM === void 0 ? void 0 : _svg$getScreenCTM.a) || engine.grid.displayPixelsPerCm;
  const vertexLabels = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingVertexLabels)(engine.entities),
    displayedVertices = new Set();
  const rotationHandles = entity => {
    if (!rotateMode || selections.length !== 1 || !selections.includes(entity.id)) return;
    const points = entity.kind === 'text' ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextBoxCorners)(entity) : (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(entity).flatMap(path => path.outline || path.points);
    const inset = 12 / pixelsPerCm,
      radius = 2.5 / pixelsPerCm,
      hit = 9 / pixelsPerCm;
    const bounds = points.reduce((all, point) => ({
      left: Math.min(all.left, point.x),
      right: Math.max(all.right, point.x),
      bottom: Math.min(all.bottom, point.y),
      top: Math.max(all.top, point.y)
    }), {
      left: Infinity,
      right: -Infinity,
      bottom: Infinity,
      top: -Infinity
    });
    const left = bounds.left - inset,
      right = bounds.right + inset,
      bottom = bounds.bottom - inset,
      top = bounds.top + inset;
    for (const [x, y] of [[left, top], [right, top], [left, bottom], [right, bottom]]) {
      const node = svgNode(svg, 'g', {
        'data-drawing-id': entity.id,
        'data-drawing-rotation-handle': '',
        cursor: (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)('rotate')
      });
      const title = svgNode(svg, 'title', {});
      title.textContent = rotationLabel;
      node.appendChild(title);
      node.appendChild(svgNode(svg, 'rect', {
        x: x - hit,
        y: -y - hit,
        width: hit * 2,
        height: hit * 2,
        fill: 'transparent',
        'stroke-width': 0,
        'pointer-events': 'fill'
      }));
      node.appendChild(svgNode(svg, 'circle', {
        cx: x,
        cy: -y,
        r: radius,
        fill: 'white',
        stroke: '#003366',
        'stroke-width': 1 / pixelsPerCm,
        'pointer-events': 'none'
      }));
      group.appendChild(node);
    }
  };
  const draw = function draw(points, style, closed, id) {
    let preview = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
    let vertices = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : true;
    const path = svgNode(svg, 'path', {
      d: pathData(points, closed),
      fill: 'none',
      stroke: style.color,
      'stroke-width': style.widthCm,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    });
    if (preview) {
      path.setAttribute('stroke-dasharray', "".concat(0.12, " ", 0.08));
      path.setAttribute('pointer-events', 'none');
    } else {
      const hit = svgNode(svg, 'path', {
        d: pathData(points, closed),
        fill: 'none',
        stroke: 'transparent',
        'stroke-width': Math.max(style.widthCm, 12 / pixelsPerCm),
        'pointer-events': 'stroke',
        'data-drawing-id': id
      });
      group.appendChild(hit);
      path.setAttribute('data-drawing-id', id);
      path.setAttribute('pointer-events', 'stroke');
    }
    group.appendChild(path);
    if (vertices) {
      const radius = 4 / pixelsPerCm;
      const fontSize = 14 / pixelsPerCm;
      for (const [index, point] of points.entries()) {
        var _engine$entities$find;
        if (selections.includes(id) || id === selection || preview) group.appendChild(svgNode(svg, 'circle', {
          cx: point.x,
          cy: -point.y,
          r: radius,
          fill: style.color,
          'pointer-events': 'none'
        }));
        const original = (_engine$entities$find = engine.entities.find(item => item.id === id)) === null || _engine$entities$find === void 0 ? void 0 : _engine$entities$find.points[index];
        const key = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingVertexKey)(point);
        if (!preview && original && !displayedVertices.has(key)) {
          displayedVertices.add(key);
          const label = svgNode(svg, 'text', {
            x: point.x + radius * 2,
            y: -point.y - radius * 2,
            'font-size': fontSize,
            fill: '#003366',
            'pointer-events': 'none'
          });
          label.textContent = vertexLabels.get((0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingVertexKey)(original));
          group.appendChild(label);
        }
      }
    }
  };
  for (const entity of engine.entities) {
    const points = drag !== null && drag !== void 0 && drag.ids.includes(entity.id) ? entity.points.map((point, index) => drag.vertex === undefined || index === drag.vertex ? {
      x: point.x + drag.dx,
      y: point.y + drag.dy
    } : point) : entity.points;
    const rotated = drag !== null && drag !== void 0 && drag.rotationHandle && drag.id === entity.id ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.rotateDrawingEntityFromPointer)(entity, drag.start, {
      x: drag.start.x + drag.dx,
      y: drag.start.y + drag.dy
    }) : null;
    if (entity.kind === 'text') {
      const resize = drag !== null && drag !== void 0 && drag.side && drag.id === entity.id ? resizeTextBox(entity, drag.side, drag.dx, drag.dy) : null;
      const displayed = rotated || _objectSpread(_objectSpread(_objectSpread({}, entity), (resize === null || resize === void 0 ? void 0 : resize.format) || {}), {}, {
        points: resize ? [resize.point] : points
      });
      const format = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextBox)(displayed),
        anchor = displayed.points[0];
      const center = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingRotationCenter)(displayed);
      const textGroup = svgNode(svg, 'g', {
        transform: "rotate(".concat(-(displayed.rotationDeg || 0), " ").concat(center.x, " ").concat(-center.y, ")")
      });
      group.appendChild(textGroup);
      const x = anchor.x,
        y = -anchor.y - format.fontSizeCm;
      const w = format.boxWidthCm,
        h = format.boxHeightCm;
      const active = selections.includes(entity.id) || entity.id === selection;
      if (entity.character) {
        const label = svgNode(svg, 'text', {
          x: anchor.x,
          y: -anchor.y,
          'font-size': format.fontSizeCm,
          'font-family': format.font,
          fill: entity.style.color,
          stroke: entity.style.color,
          'stroke-width': entity.style.widthCm,
          'stroke-linejoin': 'round',
          'data-drawing-id': entity.id,
          'data-drawing-character': '',
          'pointer-events': 'bounding-box'
        });
        label.textContent = entity.text;
        textGroup.appendChild(label);
        if (active) textGroup.appendChild(svgNode(svg, 'rect', {
          x,
          y,
          width: w,
          height: h,
          fill: 'none',
          stroke: entity.style.color,
          'stroke-width': 1 / pixelsPerCm,
          'stroke-dasharray': '.05 .05',
          'data-drawing-character-selection': entity.id,
          'pointer-events': 'none'
        }));
        rotationHandles(displayed);
        continue;
      }
      textGroup.appendChild(svgNode(svg, 'rect', {
        x,
        y,
        width: w,
        height: h,
        fill: 'transparent',
        stroke: active ? entity.style.color : 'none',
        'stroke-width': 1 / pixelsPerCm,
        'stroke-dasharray': '.05 .05',
        'data-drawing-id': entity.id
      }));
      for (const path of (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(_objectSpread(_objectSpread({}, displayed), {}, {
        rotationDeg: 0
      }))) {
        const label = svgNode(svg, 'text', {
          x: path.points[0].x,
          y: -path.points[0].y,
          'font-size': path.fontSizeCm,
          'font-family': path.font,
          fill: entity.style.color,
          'pointer-events': 'none',
          'xml:space': 'preserve'
        });
        label.textContent = path.text;
        textGroup.appendChild(label);
      }
      if (active && selections.length === 1 && !rotateMode) {
        const radius = 4 / pixelsPerCm;
        for (const [side, cx, cy] of [['left', x, y + h / 2], ['right', x + w, y + h / 2], ['top', x + w / 2, y], ['bottom', x + w / 2, y + h]]) {
          textGroup.appendChild(svgNode(svg, 'rect', {
            x: cx - radius,
            y: cy - radius,
            width: radius * 2,
            height: radius * 2,
            fill: 'white',
            stroke: entity.style.color,
            'stroke-width': 1 / pixelsPerCm,
            'data-drawing-id': entity.id,
            'data-drawing-side': side,
            cursor: ['left', 'right'].includes(side) ? 'ew-resize' : 'ns-resize'
          }));
        }
      }
      rotationHandles(displayed);
    } else if (entity.kind === 'arrow') {
      const displayed = drag !== null && drag !== void 0 && drag.arrowHandle && drag.id === entity.id ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.transformDrawingArrow)(entity, drag.arrowHandle, drag.start, {
        x: drag.start.x + drag.dx,
        y: drag.start.y + drag.dy
      }) : _objectSpread(_objectSpread({}, entity), {}, {
        points
      });
      const {
        outline,
        at,
        length,
        wing
      } = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingArrowGeometry)(displayed);
      const arrowGroup = svgNode(svg, 'g', {
        'data-drawing-arrow-group': ''
      });
      if ((drag === null || drag === void 0 ? void 0 : drag.id) === entity.id) arrowGroup.setAttribute('data-drawing-arrow-active', drag.arrowHandle || 'move');
      if (rotateMode && selections.includes(entity.id)) arrowGroup.setAttribute('data-drawing-rotate-mode', '');
      arrowGroup.appendChild(svgNode(svg, 'path', _objectSpread({
        d: pathData(outline, true),
        fill: entity.style.color,
        'data-drawing-id': entity.id,
        'data-drawing-arrow-body': ''
      }, tool === 'select' ? {
        cursor: 'move'
      } : {})));
      group.appendChild(arrowGroup);
      if (selections.length === 1 && selections.includes(entity.id)) {
        const [a, b] = displayed.points;
        const direction = Math.atan2(a.y - b.y, b.x - a.x);
        const handle = function handle(name, point) {
          let rotate = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
          const hit = 9 / pixelsPerCm,
            radius = 2.5 / pixelsPerCm;
          const action = rotate || rotateMode ? 'rotate' : name;
          const angle = direction + (['top', 'bottom'].includes(name) ? Math.PI / 2 : 0);
          const index = (Math.round(angle / (Math.PI / 4)) % 4 + 4) % 4;
          const cursor = action === 'rotate' ? (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)('rotate') : ['ew-resize', 'nwse-resize', 'ns-resize', 'nesw-resize'][index];
          const node = svgNode(svg, 'g', {
            'data-drawing-id': entity.id,
            'data-drawing-arrow-handle': action,
            cursor
          });
          const title = svgNode(svg, 'title', {});
          title.textContent = action === 'rotate' ? rotationLabel : resizeLabel;
          node.appendChild(title);
          node.appendChild(svgNode(svg, 'rect', {
            x: point.x - hit,
            y: -point.y - hit,
            width: hit * 2,
            height: hit * 2,
            fill: 'transparent',
            'stroke-width': 0,
            'pointer-events': 'fill'
          }));
          node.appendChild(svgNode(svg, rotate ? 'circle' : 'rect', _objectSpread(_objectSpread(_objectSpread({}, rotate ? {
            cx: point.x,
            cy: -point.y,
            r: radius
          } : {
            x: point.x - radius,
            y: -point.y - radius,
            width: radius * 2,
            height: radius * 2
          }), {}, {
            fill: 'white',
            stroke: '#003366',
            'stroke-width': 1 / pixelsPerCm,
            'data-drawing-arrow-grip': ''
          }, rotate ? {
            'data-drawing-rotation-grip': ''
          } : {}), {}, {
            'pointer-events': 'none'
          })));
          arrowGroup.appendChild(node);
        };
        handle('start', a);
        handle('end', b);
        handle('top', at(length / 2, Math.max(wing, 0.2)));
        handle('bottom', at(length / 2, -Math.max(wing, 0.2)));
        if (!rotateMode) {
          handle('rotate', at(-19 / pixelsPerCm), true);
          handle('rotate', at(length + 19 / pixelsPerCm), true);
        }
      }
    } else {
      const displayed = rotated || _objectSpread(_objectSpread({}, entity), {}, {
        points
      });
      const paths = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(displayed);
      for (const [index, path] of paths.entries()) draw(path.points, path, path.closed, entity.id, false, index === 0 && !['stroke', 'ellipse'].includes(entity.kind));
      rotationHandles(displayed);
    }
  }
  if (engine.pending) {
    const {
      points,
      style,
      kind
    } = engine.pending;
    const previewPoints = cursor && kind !== 'stroke' ? [...points, cursor] : points;
    for (const path of (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)({
      kind,
      points: previewPoints,
      style
    })) draw(path.points, path, kind === 'ellipse' && path.closed, undefined, true, !['stroke', 'ellipse', 'arrow'].includes(kind));
  }
  if (cursor && !engine.pending) group.appendChild(svgNode(svg, 'circle', {
    cx: cursor.x,
    cy: -cursor.y,
    r: 3 / pixelsPerCm,
    fill: '#003366',
    'pointer-events': 'none'
  }));
  if (marquee) group.appendChild(svgNode(svg, 'rect', {
    x: Math.min(marquee.start.x, marquee.end.x),
    y: -Math.max(marquee.start.y, marquee.end.y),
    width: Math.abs(marquee.end.x - marquee.start.x),
    height: Math.abs(marquee.end.y - marquee.start.y),
    fill: '#003366',
    'fill-opacity': 0.06,
    stroke: '#003366',
    'stroke-width': 1 / pixelsPerCm,
    'stroke-dasharray': "".concat(4 / pixelsPerCm, " ").concat(3 / pixelsPerCm),
    'pointer-events': 'none'
  }));
  return group;
}
function attachDrawingInteraction(svg, engine, _ref) {
  let {
    render,
    changed,
    selected,
    report,
    requestLabel
  } = _ref;
  let tool = 'polygon',
    selection = null,
    cursor = null,
    drag = null,
    pointer = null,
    marquee = null;
  let selections = [];
  let contextPoint = null;
  let editingText = false,
    detached = false,
    rotateMode = false;
  const redraw = () => render({
    selection,
    selections,
    cursor: ['select', 'eraser', 'eraserPart'].includes(tool) || drag ? null : cursor,
    drag,
    marquee,
    rotateMode,
    tool
  });
  const select = ids => {
    var _selections$;
    rotateMode = false;
    selections = engine.selectionIds(ids);
    selection = (_selections$ = selections[0]) !== null && _selections$ !== void 0 ? _selections$ : null;
    selected(selection, selections);
  };
  const commit = () => {
    changed();
    redraw();
  };
  const complete = () => {
    try {
      const entity = engine.finish();
      if (entity) {
        select(entity.id);
        commit();
      }
    } catch (error) {
      report(error);
    }
  };
  const cancel = () => {
    const captured = pointer;
    engine.cancel();
    drag = null;
    marquee = null;
    pointer = null;
    rotateMode = false;
    svg.style.cursor = (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)(tool);
    if (captured !== null && svg.hasPointerCapture(captured)) svg.releasePointerCapture(captured);
    redraw();
  };
  const choose = next => {
    cancel();
    tool = next;
    rotateMode = false;
    svg.style.cursor = (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)(next);
    select(null);
    redraw();
  };
  const entityAt = (event, point) => {
    var _event$target$closest, _svg$getScreenCTM2;
    const direct = Number((_event$target$closest = event.target.closest('[data-drawing-id]')) === null || _event$target$closest === void 0 ? void 0 : _event$target$closest.getAttribute('data-drawing-id'));
    if (direct && engine.entities.some(entity => entity.id === direct)) return direct;
    const tolerance = 8 / (((_svg$getScreenCTM2 = svg.getScreenCTM()) === null || _svg$getScreenCTM2 === void 0 ? void 0 : _svg$getScreenCTM2.a) || engine.grid.displayPixelsPerCm);
    const distanceToSegment = (a, b) => {
      const dx = b.x - a.x,
        dy = b.y - a.y;
      const projection = dx || dy ? Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy))) : 0;
      return Math.hypot(point.x - a.x - projection * dx, point.y - a.y - projection * dy);
    };
    for (const entity of [...engine.entities].reverse()) {
      if (entity.kind === 'text') {
        const anchor = entity.points[0],
          format = (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextBox)(entity);
        const local = (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_3__.rotateDrawingPoint)(point, (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingRotationCenter)(entity), -(entity.rotationDeg || 0));
        if (local.x >= anchor.x - tolerance && local.x <= anchor.x + format.boxWidthCm + tolerance && local.y >= anchor.y + format.fontSizeCm - format.boxHeightCm - tolerance && local.y <= anchor.y + format.fontSizeCm + tolerance) return entity.id;
        continue;
      }
      for (const path of (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(entity)) {
        const points = path.closed ? [...path.points, path.points[0]] : path.points;
        if (points.slice(1).some((end, index) => distanceToSegment(points[index], end) <= Math.max(tolerance, path.widthCm / 2))) return entity.id;
      }
    }
    return null;
  };
  const raw = event => (0,_graph_paper_js__WEBPACK_IMPORTED_MODULE_0__.paperPosition)(svg, event.clientX, event.clientY);
  const updateCursor = point => {
    var _engine$pending;
    const grid = ((_engine$pending = engine.pending) === null || _engine$pending === void 0 ? void 0 : _engine$pending.grid) || engine.grid;
    cursor = ['segment', 'polygon', 'stroke'].includes(tool) ? engine.constructionPoint(point, grid) : engine.point(point, grid);
  };
  const addPoint = point => {
    if (!engine.pending) engine.begin(tool, point);else if (tool === 'polygon' && engine.closesPolygon(point)) complete();else if (engine.append(point) && (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.isTwoPointTool)(tool)) complete();
    redraw();
  };
  const pointerDown = event => {
    if (event.button !== 0 || event.isPrimary === false) return;
    if (pointer !== null) cancel();
    svg.focus();
    const point = raw(event);
    updateCursor(point);
    const activeTextHandle = event.target.getAttribute('data-drawing-side');
    const arrowHandleNode = event.target.closest('[data-drawing-arrow-handle]');
    const activeArrowHandle = arrowHandleNode === null || arrowHandleNode === void 0 ? void 0 : arrowHandleNode.getAttribute('data-drawing-arrow-handle');
    const rotationHandleNode = event.target.closest('[data-drawing-rotation-handle]');
    const activeRotationHandle = rotationHandleNode === null || rotationHandleNode === void 0 ? void 0 : rotationHandleNode.hasAttribute('data-drawing-rotation-handle');
    if (['select', 'eraser', 'eraserPart'].includes(tool) || tool === 'text' && activeTextHandle || (activeArrowHandle || activeRotationHandle) && selections.length === 1) {
      const id = entityAt(event, point);
      if (tool === 'eraser' && id !== null) {
        engine.remove(id);
        select(null);
        commit();
      } else if (tool === 'eraserPart' && id !== null) {
        if (engine.erasePart(id, point)) {
          select(null);
          commit();
        }
      } else if (id !== null) {
        if (event.shiftKey || event.ctrlKey || event.metaKey) {
          const group = engine.selectionIds(id);
          select(selections.includes(id) ? selections.filter(item => !group.includes(item)) : [...selections, ...group]);
          redraw();
          event.preventDefault();
          return;
        }
        if (!selections.includes(id)) select(id);
        const entity = engine.entities.find(item => item.id === id);
        const handle = event.target.getAttribute('data-drawing-vertex');
        const vertex = handle !== null && entity.kind === 'arrow' && selections.length === 1 ? Number(handle) : undefined;
        const side = entity.kind === 'text' && selections.length === 1 ? event.target.getAttribute('data-drawing-side') : null;
        const arrowHandle = entity.kind === 'arrow' && selections.length === 1 ? activeArrowHandle : null;
        const rotationHandle = Boolean(activeRotationHandle && selections.length === 1);
        drag = {
          id,
          ids: selections,
          vertex,
          side,
          arrowHandle,
          rotationHandle,
          start: point,
          anchor: entity.points[vertex !== null && vertex !== void 0 ? vertex : 0],
          dx: 0,
          dy: 0
        };
        if (arrowHandle === 'rotate' || rotationHandle) svg.style.cursor = (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)('rotate');else if (arrowHandle) svg.style.cursor = arrowHandleNode.getAttribute('cursor');else if (entity.kind === 'arrow' && !arrowHandle) svg.style.cursor = 'move';
        pointer = event.pointerId;
        svg.setPointerCapture(pointer);
      } else if (tool === 'select') {
        const additive = event.shiftKey || event.ctrlKey || event.metaKey;
        marquee = {
          start: point,
          end: point,
          previous: additive ? selections.slice() : []
        };
        if (!additive) select(null);
        pointer = event.pointerId;
        svg.setPointerCapture(pointer);
      } else select(null);
    } else if ((tool === 'text' || tool === 'characters') && !editingText) {
      const mode = tool;
      const id = entityAt(event, point),
        existing = engine.entities.find(entity => entity.id === id && entity.kind === 'text');
      editingText = true;
      Promise.resolve(requestLabel(mode === 'text' ? existing : null, mode === 'text' && existing ? (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(existing)[0].points[0] : engine.point(point), mode)).then(result => {
        if (detached || !result) return;
        if (mode === 'characters') {
          const entity = engine.addArrow(point, result) || engine.addCharacter(point, result);
          select(entity.id);
          commit();
        } else if (result.text.trim()) {
          const {
              text
            } = result,
            format = _objectWithoutProperties(result, _excluded);
          if (existing ? engine.editText(existing.id, text, format) : true) {
            select(existing ? existing.id : engine.addText(point, text, format).id);
            commit();
          }
        }
      }).catch(report).finally(() => {
        editingText = false;
        svg.focus();
      });
    } else if (tool === 'text' || tool === 'characters') {
      return;
    } else if (tool === 'stroke') {
      engine.begin(tool, point);
      pointer = event.pointerId;
      svg.setPointerCapture(pointer);
    } else addPoint(point);
    event.preventDefault();
    redraw();
  };
  const pointerMove = event => {
    if (event.isPrimary === false || pointer !== null && event.pointerId !== pointer) return;
    if (pointer !== null && event.pointerType === 'mouse' && !(event.buttons & 1)) {
      pointerUp(event, false);
      return;
    }
    const point = raw(event);
    updateCursor(point);
    if (drag) {
      if (point.x === drag.start.x && point.y === drag.start.y) {
        drag.dx = 0;
        drag.dy = 0;
      } else if (drag.side || drag.arrowHandle || drag.rotationHandle) {
        drag.dx = point.x - drag.start.x;
        drag.dy = point.y - drag.start.y;
      } else {
        const anchor = engine.point({
          x: drag.anchor.x + point.x - drag.start.x,
          y: drag.anchor.y + point.y - drag.start.y
        });
        drag.dx = anchor.x - drag.anchor.x;
        drag.dy = anchor.y - drag.anchor.y;
      }
    } else if (marquee) {
      marquee.end = point;
    } else if (tool === 'stroke' && pointer !== null) {
      var _event$getCoalescedEv;
      const events = ((_event$getCoalescedEv = event.getCoalescedEvents) === null || _event$getCoalescedEv === void 0 ? void 0 : _event$getCoalescedEv.call(event)) || [];
      for (const sample of events.length ? events : [event]) engine.append(raw(sample));
    }
    redraw();
  };
  const pointerUp = function pointerUp(event) {
    var _svg$hasPointerCaptur;
    let appendFinal = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
    if (pointer === null || event.pointerId !== pointer) return;
    const moved = drag;
    const box = marquee;
    const captured = pointer;
    pointer = null;
    drag = null;
    marquee = null;
    svg.style.cursor = (0,_drawing_icons_js__WEBPACK_IMPORTED_MODULE_2__.drawingCursor)(tool);
    if ((_svg$hasPointerCaptur = svg.hasPointerCapture) !== null && _svg$hasPointerCaptur !== void 0 && _svg$hasPointerCaptur.call(svg, captured)) svg.releasePointerCapture(captured);
    if (moved) {
      if (moved.dx || moved.dy) {
        const anchor = {
          x: moved.anchor.x + moved.dx,
          y: moved.anchor.y + moved.dy
        };
        if (moved.rotationHandle) {
          if (engine.rotateFromPointer(moved.id, moved.start, {
            x: moved.start.x + moved.dx,
            y: moved.start.y + moved.dy
          })) commit();
          rotateMode = false;
        } else if (moved.arrowHandle) {
          if (engine.transformArrow(moved.id, moved.arrowHandle, moved.start, {
            x: moved.start.x + moved.dx,
            y: moved.start.y + moved.dy
          })) commit();
          rotateMode = false;
        } else if (moved.side) {
          const entity = engine.entities.find(item => item.id === moved.id);
          const resized = resizeTextBox(entity, moved.side, moved.dx, moved.dy);
          if (engine.resizeText(moved.id, resized.point, resized.format)) commit();
        } else if (moved.vertex === undefined ? engine.move(moved.id, anchor, moved.ids) : engine.resizeArrow(moved.id, moved.vertex, anchor)) commit();
      }
    } else if (box) {
      const minX = Math.min(box.start.x, box.end.x),
        maxX = Math.max(box.start.x, box.end.x);
      const minY = Math.min(box.start.y, box.end.y),
        maxY = Math.max(box.start.y, box.end.y);
      const contains = point => point.x >= minX && point.x <= maxX && point.y >= minY && point.y <= maxY;
      const enclosed = entity => {
        if (entity.kind === 'text') {
          return (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingTextBoxCorners)(entity).every(contains);
        }
        return (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingPaths)(entity).every(path => (path.outline || path.points).every(contains));
      };
      select([...box.previous, ...engine.entities.filter(enclosed).map(entity => entity.id)]);
    } else if (tool === 'stroke') {
      var _engine$pending2;
      if (appendFinal) engine.append(raw(event));
      if (((_engine$pending2 = engine.pending) === null || _engine$pending2 === void 0 ? void 0 : _engine$pending2.points.length) > 1) complete();else engine.cancel();
    }
    redraw();
  };
  const lostPointer = event => {
    if (pointer !== null && event.pointerId === pointer) cancel();
  };
  const pointerLeave = () => {
    if (pointer === null) {
      cursor = null;
      redraw();
    }
  };
  const action = command => {
    if (command === 'clear') {
      cancel();
      if (engine.removeSelection(engine.entities.map(entity => entity.id))) {
        select(null);
        commit();
      }
      return;
    }
    if (command === 'copy') {
      if (engine.copy(selections)) selected(selection, selections.slice());
      return;
    }
    if (command === 'cut') {
      if (engine.copy(selections) && engine.removeSelection(selections)) {
        select(null);
        commit();
      }
      return;
    }
    if (command === 'delete') {
      if (engine.removeSelection(selections)) {
        select(null);
        commit();
      }
      return;
    }
    if (command === 'paste') {
      const entities = engine.paste();
      if (entities.length) {
        select(entities.map(entity => entity.id));
        commit();
      }
      return;
    }
    if (command === 'group' && engine.group(selections)) {
      select(selections);
      commit();
    } else if (command === 'ungroup' && engine.ungroup(selections)) {
      select(selections);
      commit();
    } else if (command === 'rotate') {
      const entity = engine.entities.find(item => item.id === selection);
      if (entity && (entity.kind === 'arrow' ? engine.rotateArrow(selection) : engine.setEntityAngle(selection, (0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.drawingEntityAngle)(entity) - 90))) commit();
    } else if (command === 'rotateFree' && selections.length === 1 && engine.entities.some(entity => entity.id === selection)) {
      rotateMode = true;
      redraw();
    } else if (command === 'mirrorHorizontal' && engine.mirror(selections, 'x')) commit();else if (command === 'mirrorVertical' && engine.mirror(selections, 'y')) commit();else if (command === 'split' && contextPoint) {
      const pieces = engine.split(selection, contextPoint);
      if (pieces) {
        select(pieces.map(entity => entity.id));
        commit();
      } else report(new Error('split'));
    } else if (command === 'merge') {
      const merged = engine.merge(selections);
      if (merged) {
        select(merged.id);
        commit();
      } else report(new Error('merge'));
    } else if (command === 'divide') {
      const pieces = engine.divide(selection);
      if (pieces.length) {
        select(pieces.map(entity => entity.id));
        commit();
      }
    } else if (command === 'convertPolygon') {
      const polygon = engine.convertToPolygon(selection);
      if (polygon) {
        select(polygon.id);
        commit();
      }
    }
  };
  const contextMenu = event => {
    contextPoint = raw(event);
    const id = entityAt(event, contextPoint);
    if (id === null) {
      event.preventDefault();
      event.stopPropagation();
      select(null);
      redraw();
      return;
    }
    if (!selections.includes(id)) select(id);
    // Keep the SVG event target attached until the shared context menu receives the event.
    svg.ownerDocument.defaultView.requestAnimationFrame(() => {
      if (!detached) redraw();
    });
  };
  const keyDown = event => {
    var _engine$pending3;
    const shortcut = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (event.key === 'Escape' && (engine.pending || drag || pointer !== null || rotateMode)) {
      cancel();
      event.stopPropagation();
    } else if (event.key === 'Enter' && tool === 'polygon' && ((_engine$pending3 = engine.pending) === null || _engine$pending3 === void 0 ? void 0 : _engine$pending3.points.length) >= 3) complete();else if (event.key === 'Delete' && selection !== null) action('delete');else if (shortcut && (key === 'c' || key === 'x')) {
      action(key === 'x' ? 'cut' : 'copy');
    } else if (shortcut && key === 'v') {
      action('paste');
    } else if (shortcut && key === 'z') {
      if (event.shiftKey ? engine.redo() : engine.undo()) {
        select(null);
        commit();
      }
    } else if (shortcut && key === 'y') {
      if (engine.redo()) {
        select(null);
        commit();
      }
    } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      const step = engine.grid.stepCm;
      const point = cursor || {
        x: 0,
        y: 0
      };
      updateCursor({
        x: point.x + (event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0),
        y: point.y + (event.key === 'ArrowUp' ? step : event.key === 'ArrowDown' ? -step : 0)
      });
      redraw();
    } else if (event.key === ' ' && cursor && tool !== 'arrow' && ((0,_drawing_engine_js__WEBPACK_IMPORTED_MODULE_1__.isTwoPointTool)(tool) || tool === 'polygon')) addPoint(cursor);else return;
    event.preventDefault();
    event.stopPropagation();
  };
  const listeners = {
    pointerdown: pointerDown,
    pointermove: pointerMove,
    pointerup: pointerUp,
    contextmenu: contextMenu,
    pointercancel: lostPointer,
    lostpointercapture: lostPointer,
    pointerleave: pointerLeave,
    keydown: keyDown
  };
  for (const [event, listener] of Object.entries(listeners)) svg.addEventListener(event, listener);
  const view = svg.ownerDocument.defaultView;
  const outsideUp = event => pointerUp(event);
  const blur = () => {
    if (pointer !== null) cancel();
  };
  view.addEventListener('pointerup', outsideUp, true);
  view.addEventListener('pointercancel', lostPointer, true);
  view.addEventListener('blur', blur);
  return {
    choose,
    complete,
    cancel,
    redraw,
    action,
    clearSelection: () => {
      select(null);
      redraw();
    },
    detach: () => {
      var _svg$hasPointerCaptur2;
      detached = true;
      if (pointer !== null && (_svg$hasPointerCaptur2 = svg.hasPointerCapture) !== null && _svg$hasPointerCaptur2 !== void 0 && _svg$hasPointerCaptur2.call(svg, pointer)) svg.releasePointerCapture(pointer);
      pointer = null;
      drag = null;
      engine.cancel();
      view.removeEventListener('pointerup', outsideUp, true);
      view.removeEventListener('pointercancel', lostPointer, true);
      view.removeEventListener('blur', blur);
      for (const [event, listener] of Object.entries(listeners)) svg.removeEventListener(event, listener);
    }
  };
}

/***/ }),

/***/ "./src/edu/geometry-math.js":
/*!**********************************!*\
  !*** ./src/edu/geometry-math.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   drawingTextPathBounds: () => (/* binding */ drawingTextPathBounds),
/* harmony export */   drawingTextSizeCm: () => (/* binding */ drawingTextSizeCm),
/* harmony export */   drawingTextWidth: () => (/* binding */ drawingTextWidth),
/* harmony export */   ellipsePerimeter: () => (/* binding */ ellipsePerimeter),
/* harmony export */   normalizeDrawingAngle: () => (/* binding */ normalizeDrawingAngle),
/* harmony export */   rotateDrawingPoint: () => (/* binding */ rotateDrawingPoint)
/* harmony export */ });
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const ellipsePerimeter = (rx, ry) => Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
const drawingTextSizeCm = 14 / 60;
const drawingTextWidth = function drawingTextWidth(text) {
  let size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : drawingTextSizeCm;
  return Array.from(text).length * size;
};
const normalizeDrawingAngle = degrees => (degrees % 360 + 360) % 360;
function rotateDrawingPoint(point, center, degrees) {
  if (degrees % 360 === 0) return {
    x: point.x,
    y: point.y
  };
  const radians = degrees * Math.PI / 180;
  const zero = value => Math.abs(value) < 1e-12 ? 0 : value;
  const cosine = zero(Math.cos(radians)),
    sine = zero(Math.sin(radians));
  const x = point.x - center.x,
    y = point.y - center.y;
  return {
    x: center.x + x * cosine - y * sine,
    y: center.y + x * sine + y * cosine
  };
}
function drawingTextPathBounds(path) {
  const point = path.points[0],
    size = path.fontSizeCm || drawingTextSizeCm;
  const width = drawingTextWidth(path.text, size),
    padding = path.character ? path.widthCm / 2 : 0;
  return [{
    x: point.x - padding,
    y: point.y - size / 4 - padding
  }, {
    x: point.x + width + padding,
    y: point.y - size / 4 - padding
  }, {
    x: point.x + width + padding,
    y: point.y + size + padding
  }, {
    x: point.x - padding,
    y: point.y + size + padding
  }].map(corner => rotateDrawingPoint(corner, point, path.rotationDeg || 0));
}

/***/ }),

/***/ "./src/edu/graph-paper.js":
/*!********************************!*\
  !*** ./src/edu/graph-paper.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createGraphPaper: () => (/* binding */ createGraphPaper),
/* harmony export */   graphPaperLayoutStyles: () => (/* binding */ graphPaperLayoutStyles),
/* harmony export */   graphPaperViewport: () => (/* binding */ graphPaperViewport),
/* harmony export */   paperPosition: () => (/* binding */ paperPosition),
/* harmony export */   wholeGraphPaperHeight: () => (/* binding */ wholeGraphPaperHeight)
/* harmony export */ });
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const svgElement = (doc, tag, attributes) => {
  const node = doc.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
};
function graphPaperViewport(rect, pixelsPerCm, centimetersPerUnit) {
  let origin = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {
    x: 0,
    y: 0
  };
  const pixelsPerUnit = pixelsPerCm * centimetersPerUnit;
  const width = rect.width / pixelsPerUnit;
  const height = rect.height / pixelsPerUnit;
  return [origin.x - 2 / centimetersPerUnit, origin.y - 8 / centimetersPerUnit, width, height];
}
function wholeGraphPaperHeight(availableHeight, pixelsPerCm) {
  const centimeters = Math.floor(availableHeight / pixelsPerCm);
  return centimeters > 0 ? centimeters * pixelsPerCm : availableHeight;
}
const graphPaperLayoutStyles = "\n.sardu-paper-frame[data-whole-centimeters] { position: relative; border: 0; background: transparent; }\n.sardu-paper-frame[data-whole-centimeters] > .preview {\n    flex: 0 0 auto; height: var(--sardu-paper-height, calc(100% - 2px)); min-height: 0;\n    margin: 1px; border: 0; outline: 1px solid #c4cfdb; border-radius: .35rem; overflow: hidden;\n}\n.sardu-paper-frame[data-whole-centimeters] > .sardu-paper-footer {\n    position: absolute; top: calc(var(--sardu-paper-height, 100%) + 1px - .5rem); right: calc(1px + .5rem);\n    transform: translateY(-100%); min-height: 0; padding: 0; border: 0; z-index: 2;\n}";
function paperPosition(svg, clientX, clientY) {
  let centimetersPerUnit = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
  const point = svg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  const local = point.matrixTransform(svg.getScreenCTM().inverse());
  return {
    x: local.x * centimetersPerUnit,
    y: -local.y * centimetersPerUnit
  };
}
function markPaperScale(svg, group, view, step, origin, label, ruled) {
  const [left, top, width, height] = view;
  const pixels = svg.getBoundingClientRect().width;
  if (!pixels) return;
  const size = 14 * width / pixels;
  const tick = Math.min(step * 0.16, 6 * width / pixels);
  const edgeInset = width / pixels;
  const x = origin.x + (Math.floor((left + width - edgeInset - origin.x) / step) - 1) * step;
  const lastLine = origin.y + Math.floor((top + height - edgeInset - (ruled ? 0 : tick) - origin.y) / step) * step;
  const y = ruled ? lastLine - step : lastLine;
  if (x < left || y < top) return;
  const make = (tag, properties) => svgElement(svg.ownerDocument, tag, properties);
  const mark = make('g', {
    'data-sardu-scale-cell': '',
    'pointer-events': 'none'
  });
  const stroke = {
    stroke: '#003366',
    'stroke-width': 1.8,
    'vector-effect': 'non-scaling-stroke',
    fill: 'none'
  };
  if (ruled) {
    mark.append(make('path', _objectSpread(_objectSpread({}, stroke), {}, {
      d: "M".concat(x, " ").concat(y, "h").concat(step * 0.25, "m").concat(-step * 0.125, " 0v").concat(step, "m").concat(-step * 0.125, " 0h").concat(step * 0.25)
    })));
  } else {
    mark.append(make('path', _objectSpread(_objectSpread({}, stroke), {}, {
      d: "M".concat(x, " ").concat(y - tick, "V").concat(y + tick, "M").concat(x, " ").concat(y, "H").concat(x + step, "M").concat(x + step, " ").concat(y - tick, "V").concat(y + tick)
    })));
  }
  const text = make('text', {
    x: x + step / 2,
    y: y - size * 0.3,
    'font-size': size,
    'font-weight': 600,
    'text-anchor': 'middle',
    fill: '#003366',
    stroke: '#fff',
    'stroke-width': size * 0.15,
    'paint-order': 'stroke'
  });
  text.textContent = label;
  mark.append(text);
  group.append(mark);
}
function createGraphPaper(svg, view, _ref) {
  let {
    step,
    origin = {
      x: 0,
      y: 0
    },
    subdivisions,
    ruled,
    visible,
    label,
    axes = false
  } = _ref;
  const [x, y, width, height] = view;
  const make = (tag, attributes) => svgElement(svg.ownerDocument, tag, attributes);
  const group = make('g', {
    'pointer-events': 'none'
  });
  group.append(make('rect', {
    x,
    y,
    width,
    height,
    fill: '#fff'
  }));
  const pixelsPerUnit = svg.getBoundingClientRect().width / width;
  const lines = (name, size, color, weight) => {
    if (size * pixelsPerUnit < 1) return;
    const segments = [];
    if (!ruled) {
      for (let i = Math.ceil((x - origin.x) / size); i <= Math.floor((x + width - origin.x) / size); i++) {
        segments.push("M".concat(origin.x + i * size, " ").concat(y, "V").concat(y + height));
      }
    }
    for (let i = Math.ceil((y - origin.y) / size); i <= Math.floor((y + height - origin.y) / size); i++) {
      segments.push("M".concat(x, " ").concat(origin.y + i * size, "H").concat(x + width));
    }
    group.append(make('path', {
      'data-paper-lines': name,
      d: segments.join(' '),
      fill: 'none',
      stroke: color,
      'stroke-width': weight,
      'vector-effect': 'non-scaling-stroke'
    }));
  };
  if (visible && Number.isFinite(step) && step > 0) {
    if (!ruled && subdivisions > 1) {
      lines('minor', step / subdivisions, '#dbe7ef', 0.6);
      if (subdivisions % 2 === 0) lines('middle', step / 2, '#c0d3e0', 0.75);
    }
    lines('major', step, '#98b3c9', 1);
    markPaperScale(svg, group, view, step, origin, label, ruled);
  }
  if (axes) {
    for (const coords of [{
      x1: x,
      y1: origin.y,
      x2: x + width,
      y2: origin.y
    }, {
      x1: origin.x,
      y1: y,
      x2: origin.x,
      y2: y + height
    }]) {
      group.append(make('line', _objectSpread(_objectSpread({}, coords), {}, {
        stroke: '#526c82',
        'stroke-width': 1.2,
        'vector-effect': 'non-scaling-stroke'
      })));
    }
    const fontSize = 22 / Math.max(1 / width, pixelsPerUnit);
    if (y <= origin.y && y + height >= origin.y) {
      const axis = make('text', {
        x: x + width - fontSize,
        y: origin.y - fontSize * 0.4,
        'font-size': fontSize,
        'font-weight': 'bold',
        fill: '#003366'
      });
      axis.textContent = 'X';
      group.append(axis);
    }
    if (x <= origin.x && x + width >= origin.x) {
      const axis = make('text', {
        x: origin.x + fontSize * 0.4,
        y: y + fontSize,
        'font-size': fontSize,
        'font-weight': 'bold',
        fill: '#003366'
      });
      axis.textContent = 'Y';
      group.append(axis);
    }
  }
  return group;
}

/***/ }),

/***/ "./src/edu/native-vector-assets.js":
/*!*****************************************!*\
  !*** ./src/edu/native-vector-assets.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addVectorSprite: () => (/* binding */ addVectorSprite),
/* harmony export */   costumeFor: () => (/* binding */ costumeFor)
/* harmony export */ });
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
const costumeFor = (storage, name, graphic) => {
  const asset = storage.createAsset(storage.AssetType.ImageVector, storage.DataFormat.SVG, new TextEncoder().encode(graphic.svg), null, true);
  return {
    name,
    dataFormat: storage.DataFormat.SVG,
    asset,
    assetId: asset.assetId,
    md5: "".concat(asset.assetId, ".").concat(storage.DataFormat.SVG),
    bitmapResolution: 1,
    rotationCenterX: graphic.rotationCenterX,
    rotationCenterY: graphic.rotationCenterY
  };
};
function addVectorSprite(_x, _x2, _x3, _x4) {
  return _addVectorSprite.apply(this, arguments);
}
function _addVectorSprite() {
  _addVectorSprite = _asyncToGenerator(function* (vm, graphic, name, position) {
    const costume = costumeFor(vm.runtime.storage, name, graphic);
    const existing = new Set(vm.runtime.targets.map(target => target.id));
    const sprite = {
      name,
      isStage: false,
      x: position.x,
      y: position.y,
      visible: true,
      size: 100,
      rotationStyle: 'all around',
      direction: 90,
      draggable: true,
      currentCostume: 0,
      blocks: {},
      variables: {},
      costumes: [costume],
      sounds: []
    };
    yield vm.addSprite(JSON.stringify(sprite));
    const target = vm.runtime.targets.find(item => {
      var _item$getCostumes$ite;
      return !existing.has(item.id) && ((_item$getCostumes$ite = item.getCostumes()[item.currentCostume]) === null || _item$getCostumes$ite === void 0 ? void 0 : _item$getCostumes$ite.assetId) === costume.assetId;
    });
    if (!target) throw new Error('Vector sprite was not created.');
    return target;
  });
  return _addVectorSprite.apply(this, arguments);
}

/***/ }),

/***/ "./src/edu/paper-grid.js":
/*!*******************************!*\
  !*** ./src/edu/paper-grid.js ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   centimetersPerUnit: () => (/* binding */ centimetersPerUnit),
/* harmony export */   defaultGrid: () => (/* binding */ defaultGrid),
/* harmony export */   gridLinePositions: () => (/* binding */ gridLinePositions),
/* harmony export */   magnetPresets: () => (/* binding */ magnetPresets),
/* harmony export */   paperSettings: () => (/* binding */ paperSettings),
/* harmony export */   pointsPerCentimeter: () => (/* binding */ pointsPerCentimeter),
/* harmony export */   snapCoordinate: () => (/* binding */ snapCoordinate),
/* harmony export */   snapPosition: () => (/* binding */ snapPosition),
/* harmony export */   toCentimeters: () => (/* binding */ toCentimeters),
/* harmony export */   translatePoints: () => (/* binding */ translatePoints),
/* harmony export */   updateGrid: () => (/* binding */ updateGrid)
/* harmony export */ });
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const centimetersPerUnit = Object.freeze({
  mm: 0.1,
  cm: 1,
  dm: 10,
  m: 100,
  dam: 1000,
  hm: 10000,
  km: 100000,
  in: 2.54,
  ft: 30.48
});
const magnetPresets = Object.freeze([1, 0.5, 0.1]);
const defaultGrid = Object.freeze({
  visible: true,
  axes: false,
  sizeCm: 1,
  subdivisions: 10,
  displayPixelsPerCm: 60,
  magnet: true,
  stepCm: 1
});
const pointsPerCentimeter = 72 / 2.54;
const toCentimeters = (value, unit) => value * centimetersPerUnit[unit];
function updateGrid(previous, changes) {
  const grid = _objectSpread(_objectSpread({}, previous), changes);
  if (typeof grid.visible !== 'boolean' || typeof grid.axes !== 'boolean' || typeof grid.magnet !== 'boolean' || !Number.isFinite(grid.sizeCm) || grid.sizeCm <= 0 || !Number.isSafeInteger(grid.subdivisions) || grid.subdivisions <= 0 || !Number.isFinite(grid.displayPixelsPerCm) || grid.displayPixelsPerCm < 1 || !Number.isFinite(grid.stepCm) || grid.stepCm <= 0) {
    throw new RangeError('Grid dimensions must be finite and positive.');
  }
  return grid;
}
function paperSettings(saved) {
  var _saved$position, _saved$position2;
  if (saved === undefined || saved === null) return {
    paper: 'millimetric',
    grid: _objectSpread({}, defaultGrid),
    position: {
      x: defaultGrid.sizeCm,
      y: defaultGrid.sizeCm
    }
  };
  if (!saved || typeof saved !== 'object' || !['millimetric', 'squared', 'ruled'].includes(saved.paper) || !saved.grid || typeof saved.grid !== 'object' || !Number.isFinite((_saved$position = saved.position) === null || _saved$position === void 0 ? void 0 : _saved$position.x) || !Number.isFinite((_saved$position2 = saved.position) === null || _saved$position2 === void 0 ? void 0 : _saved$position2.y)) {
    throw new Error('Invalid geometry paper settings.');
  }
  const changes = Object.fromEntries(Object.keys(defaultGrid).filter(key => Object.hasOwn(saved.grid, key)).map(key => [key, saved.grid[key]]));
  return {
    paper: saved.paper,
    grid: updateGrid(defaultGrid, changes),
    position: {
      x: saved.position.x,
      y: saved.position.y
    }
  };
}
function snapCoordinate(value, step) {
  if (!Number.isFinite(value) || !Number.isFinite(step) || step <= 0) {
    throw new RangeError('Invalid grid coordinate or step.');
  }
  const snapped = Math.sign(value) * Math.round(Math.abs(value) / step) * step;
  // Remove representation noise from decimal grid increments.
  return Number(snapped.toPrecision(15));
}
const snapPosition = (position, grid) => grid.magnet ? {
  x: snapCoordinate(position.x, grid.stepCm),
  y: snapCoordinate(position.y, grid.stepCm)
} : _objectSpread({}, position);
function translatePoints(points, position) {
  return points.map(_ref => {
    let [x, y] = _ref;
    return [x + position.x, y + position.y];
  });
}
function gridLinePositions(minimum, maximum, step) {
  if (![minimum, maximum, step].every(Number.isFinite) || step <= 0 || maximum < minimum) {
    throw new RangeError('Invalid grid bounds.');
  }
  const first = Math.ceil(minimum / step);
  const last = Math.floor(maximum / step);
  return Array.from({
    length: Math.max(0, last - first + 1)
  }, (_, index) => Number(((first + index) * step).toPrecision(15)));
}

/***/ }),

/***/ "./src/edu/paper-pdf.js":
/*!******************************!*\
  !*** ./src/edu/paper-pdf.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createVectorPaperPDF: () => (/* binding */ createVectorPaperPDF),
/* harmony export */   vectorPaperPage: () => (/* binding */ vectorPaperPage)
/* harmony export */ });
/* harmony import */ var _pdf_engine_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pdf-engine.js */ "./src/edu/pdf-engine.js");
/* harmony import */ var _paper_grid_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./paper-grid.js */ "./src/edu/paper-grid.js");
/* harmony import */ var _geometry_math_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./geometry-math.js */ "./src/edu/geometry-math.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.



const toPoints = value => value * _paper_grid_js__WEBPACK_IMPORTED_MODULE_1__.pointsPerCentimeter;
function vectorPaperPage(paths, grid) {
  let {
    landscape = false,
    paper = 'squared'
  } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  const widthCm = landscape ? 29.7 : 21;
  const heightCm = landscape ? 21 : 29.7;
  const halfWidth = widthCm / 2 - 1.5;
  const halfHeight = heightCm / 2 - 1.5;
  const width = toPoints(widthCm),
    height = toPoints(heightCm);
  const page = (0,_pdf_engine_js__WEBPACK_IMPORTED_MODULE_0__.documentPage)(width, height);
  let centerX = 0,
    centerY = 0;
  if (paths.length) {
    const bounds = paths.reduce((all, path) => {
      if (path.text !== undefined && !path.arrow) {
        for (const point of (0,_geometry_math_js__WEBPACK_IMPORTED_MODULE_2__.drawingTextPathBounds)(path)) {
          all.minX = Math.min(all.minX, point.x);
          all.maxX = Math.max(all.maxX, point.x);
          all.minY = Math.min(all.minY, point.y);
          all.maxY = Math.max(all.maxY, point.y);
        }
        return all;
      }
      for (const point of path.outline || path.points) {
        const padding = path.outline ? 0 : path.arrow ? path.fontSizeCm : path.widthCm / 2;
        all.minX = Math.min(all.minX, point.x - padding);
        all.maxX = Math.max(all.maxX, point.x + padding);
        all.minY = Math.min(all.minY, point.y - padding);
        all.maxY = Math.max(all.maxY, point.y + padding);
      }
      return all;
    }, {
      minX: Infinity,
      maxX: -Infinity,
      minY: Infinity,
      maxY: -Infinity
    });
    const {
      minX,
      maxX,
      minY,
      maxY
    } = bounds;
    if (maxX - minX > 2 * halfWidth || maxY - minY > 2 * halfHeight) {
      throw new RangeError('Figure does not fit the printable area at 1:1 scale.');
    }
    if (minX < -halfWidth || maxX > halfWidth) centerX = (minX + maxX) / 2;
    if (minY < -halfHeight || maxY > halfHeight) centerY = (minY + maxY) / 2;
  }
  const minX = centerX - halfWidth,
    maxX = centerX + halfWidth;
  const minY = centerY - halfHeight,
    maxY = centerY + halfHeight;
  const x = value => width / 2 + toPoints(value - centerX);
  const y = value => height / 2 - toPoints(value - centerY);
  const drawGrid = (step, color, weight) => {
    if (toPoints(step) < weight * 2) return;
    if (paper !== 'ruled') {
      for (const value of (0,_paper_grid_js__WEBPACK_IMPORTED_MODULE_1__.gridLinePositions)(minX, maxX, step)) {
        page.segment(x(value), y(minY), x(value), y(maxY), color, weight);
      }
    }
    for (const value of (0,_paper_grid_js__WEBPACK_IMPORTED_MODULE_1__.gridLinePositions)(minY, maxY, step)) {
      page.segment(x(minX), y(value), x(maxX), y(value), color, weight);
    }
  };
  if (grid.visible) {
    if (paper !== 'ruled' && grid.subdivisions > 1) {
      drawGrid(grid.sizeCm / grid.subdivisions, '#dbe7ef', 0.25);
      if (grid.subdivisions % 2 === 0) drawGrid(grid.sizeCm / 2, '#c0d3e0', 0.35);
    }
    drawGrid(grid.sizeCm, '#98b3c9', 0.5);
  }
  if (grid.axes && minY <= 0 && maxY >= 0) page.segment(x(minX), y(0), x(maxX), y(0), '#526c82', 0.7);
  if (grid.axes && minX <= 0 && maxX >= 0) page.segment(x(0), y(minY), x(0), y(maxY), '#526c82', 0.7);
  for (const path of paths) {
    if (path.outline) page.path(path.outline.map(point => [x(point.x), y(point.y)]), path.color, null, 0, true);else if (path.arrow) page.arrowText(x(path.points[0].x), y(path.points[0].y), toPoints(path.fontSizeCm), toPoints(path.textLengthCm), path.angle, path.color);else if (path.text !== undefined) page.labelText(path.text, x(path.points[0].x), y(path.points[0].y), toPoints(path.fontSizeCm || _geometry_math_js__WEBPACK_IMPORTED_MODULE_2__.drawingTextSizeCm), path.color, path.font, path.character ? toPoints(path.widthCm) : 0, path.rotationDeg);else page.path(path.points.map(point => [x(point.x), y(point.y)]), null, path.color, toPoints(path.widthCm), path.closed);
  }
  return page;
}
function createVectorPaperPDF(paths, grid, options) {
  const page = vectorPaperPage(paths, grid, options);
  return (0,_pdf_engine_js__WEBPACK_IMPORTED_MODULE_0__.buildPdf)([page.cmds], page.width, page.height);
}

/***/ }),

/***/ "./src/edu/pdf-engine.js":
/*!*******************************!*\
  !*** ./src/edu/pdf-engine.js ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   asciiPdf: () => (/* binding */ asciiPdf),
/* harmony export */   buildPdf: () => (/* binding */ buildPdf),
/* harmony export */   documentPage: () => (/* binding */ documentPage)
/* harmony export */ });
// Vector PDF functions reused from SARDU Edu Geometry. © 2026 Davide Costa.
const ink = '#243044',
  line = '#dce2eb';
function asciiPdf(s) {
  const map = {
    '−': '-',
    '×': 'x',
    '√': 'sqrt',
    'π': 'pi',
    '≈': '~',
    '∠': 'angle ',
    '²': '²',
    '³': '³',
    '⁰': '0',
    '¹': '1',
    '⁴': '4',
    '⁵': '5',
    '⁶': '6',
    '⁷': '7',
    '⁸': '8',
    '⁹': '9',
    '·': '·',
    '→': '->',
    '≤': '<=',
    '≥': '>=',
    'α': 'alpha',
    'β': 'beta',
    'γ': 'gamma',
    'Δ': 'Delta',
    'θ': 'theta',
    '∞': 'infinity',
    '’': "'",
    '—': '-',
    '–': '-',
    '°': '°'
  };
  return String(s).replace(/[−×√π≈∠²³⁰¹⁴⁵⁶⁷⁸⁹·→≤≥αβγΔθ∞’—–]/g, c => map[c] || c);
}
function latin(s) {
  let preserve = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  const str = preserve ? String(s) : asciiPdf(s);
  let result = '';
  for (const c of str) {
    const n = c.codePointAt(0);
    if (n > 127) {
      result += '\\' + (n <= 255 ? n : 63).toString(8).padStart(3, '0');
      continue;
    }
    result += c === '\\' || c === '(' || c === ')' ? '\\' + c : c;
  }
  return result;
}
const symbolCodes = Object.fromEntries([...Array.from('ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψω').map((character, index) => [character, 'ABGDEZHQIKLMNXOPRSTUFCYWabgdezhqiklmnxoprstufcyw'[index]]), ['≤', '\u00a3'], ['≥', '\u00b3'], ['≠', '\u00b9'], ['∞', '\u00a5'], ['√', '\u00d6'], ['∠', '\u00d0'], ['∑', '\u00e5'], ['∫', '\u00f2'], ['∂', '\u00b6'], ['←', '\u00ac'], ['↑', '\u00ad'], ['→', '\u00ae'], ['↓', '\u00af']]);
function hex(c) {
  const v = c.replace('#', '');
  return [0, 2, 4].map(i => (parseInt(v.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');
}
function num(v) {
  return Number(v.toFixed(3));
}
function buildPdf(pages, width, height) {
  const enc = new TextEncoder(),
    objs = [];
  const add = s => (objs.push(s), objs.length);
  const catalog = add(''),
    tree = add(''),
    fontRegular = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),
    fontBold = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'),
    fontSymbol = add('<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>');
  const fontTimes = add('<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>');
  const fontCourier = add('<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>');
  const refs = [];
  for (const commands of pages) {
    const content = commands.join('\n') + '\n';
    const data = enc.encode(content);
    const stream = add("<< /Length ".concat(data.length, " >>\nstream\n").concat(content, "endstream"));
    const p = add("<< /Type /Page /Parent ".concat(tree, " 0 R /MediaBox [0 0 ").concat(width, " ").concat(height, "] /Resources << /Font << /F1 ").concat(fontRegular, " 0 R /F2 ").concat(fontBold, " 0 R /F3 ").concat(fontSymbol, " 0 R /F4 ").concat(fontTimes, " 0 R /F5 ").concat(fontCourier, " 0 R >> >> /Contents ").concat(stream, " 0 R >>"));
    refs.push(p);
  }
  objs[catalog - 1] = "<< /Type /Catalog /Pages ".concat(tree, " 0 R >>");
  objs[tree - 1] = "<< /Type /Pages /Count ".concat(refs.length, " /Kids [").concat(refs.map(x => x + ' 0 R').join(' '), "] >>");
  const parts = [enc.encode('%PDF-1.4\n%SARDU\n')],
    offsets = [0];
  let total = parts[0].length;
  for (let i = 0; i < objs.length; i++) {
    offsets.push(total);
    const b = enc.encode("".concat(i + 1, " 0 obj\n").concat(objs[i], "\nendobj\n"));
    parts.push(b);
    total += b.length;
  }
  const xref = total;
  let tail = "xref\n0 ".concat(objs.length + 1, "\n0000000000 65535 f \n");
  for (const off of offsets.slice(1)) tail += String(off).padStart(10, '0') + ' 00000 n \n';
  tail += "trailer\n<< /Size ".concat(objs.length + 1, " /Root ").concat(catalog, " 0 R >>\nstartxref\n").concat(xref, "\n%%EOF");
  parts.push(enc.encode(tail));
  return new Blob(parts, {
    type: 'application/pdf'
  });
}
function documentPage(width, height) {
  const cmds = [];
  return {
    cmds,
    width,
    height,
    text(s, x, y) {
      let size = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 11;
      let bold = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
      let color = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : ink;
      cmds.push("BT /".concat(bold ? 'F2' : 'F1', " ").concat(num(size), " Tf ").concat(hex(color), " rg 1 0 0 1 ").concat(num(x), " ").concat(num(height - y - size), " Tm (").concat(latin(s), ") Tj ET"));
    },
    labelText(s, x, y, size) {
      let color = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : ink;
      let family = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 'Arial';
      let strokeWidth = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 0;
      let rotationDeg = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 0;
      const regularFont = family === 'Times New Roman' ? 'F4' : family === 'Courier New' ? 'F5' : 'F1';
      const runs = [];
      for (const character of String(s)) {
        const glyph = symbolCodes[character],
          font = glyph ? 'F3' : regularFont;
        const last = runs[runs.length - 1];
        if (last && last.font === font) last.text += glyph || character;else runs.push({
          font,
          text: glyph || character
        });
      }
      const stroke = strokeWidth > 0,
        radians = rotationDeg * Math.PI / 180,
        c = Math.cos(radians),
        sin = Math.sin(radians);
      cmds.push("".concat(stroke ? "q ".concat(hex(color), " RG ").concat(num(strokeWidth), " w ") : '', "BT ").concat(stroke ? '2 Tr ' : '').concat(hex(color), " rg ").concat(num(c), " ").concat(num(sin), " ").concat(num(-sin), " ").concat(num(c), " ").concat(num(x), " ").concat(num(height - y), " Tm ").concat(runs.map(run => "/".concat(run.font, " ").concat(num(size), " Tf (").concat(latin(run.text, true), ") Tj")).join(' '), " ET").concat(stroke ? ' Q' : ''));
    },
    arrowText(x, y, size, width, angle) {
      let color = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : ink;
      const c = Math.cos(angle),
        s = Math.sin(angle),
        stretch = width / (size * .987);
      cmds.push("BT /F3 ".concat(num(size), " Tf ").concat(hex(color), " rg ").concat(num(c * stretch), " ").concat(num(s * stretch), " ").concat(num(-s), " ").concat(num(c), " ").concat(num(x + s * size * .25), " ").concat(num(height - y - c * size * .25), " Tm (").concat(latin(symbolCodes['→'], true), ") Tj ET"));
    },
    segment(x1, y1, x2, y2) {
      let color = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : line;
      let stroke = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : .6;
      cmds.push("".concat(hex(color), " RG ").concat(num(stroke), " w ").concat(num(x1), " ").concat(num(height - y1), " m ").concat(num(x2), " ").concat(num(height - y2), " l S"));
    },
    path(points, fill, stroke) {
      let sw = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
      let closed = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
      if (!points.length) return;
      let s = "".concat(hex(stroke || ink), " RG ").concat(hex(fill || '#ffffff'), " rg ").concat(num(sw), " w ").concat(num(points[0][0]), " ").concat(num(height - points[0][1]), " m ");
      for (const p of points.slice(1)) s += "".concat(num(p[0]), " ").concat(num(height - p[1]), " l ");
      if (closed) s += 'h ';
      s += fill && stroke ? 'B' : fill ? 'f' : 'S';
      cmds.push(s);
    },
    circle(x, y, r, fill, stroke) {
      let sw = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
      const p = [];
      for (let i = 0; i <= 72; i++) {
        const a = i * 2 * Math.PI / 72;
        p.push([x + r * Math.cos(a), y + r * Math.sin(a)]);
      }
      this.path(p, fill, stroke, sw, true);
    }
  };
}


/***/ }),

/***/ "./src/edu/resizable-panels.js":
/*!*************************************!*\
  !*** ./src/edu/resizable-panels.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attachResizablePanels: () => (/* binding */ attachResizablePanels)
/* harmony export */ });
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// Reusable splitter for a group of educational activity layouts.
const documentStyles = new WeakMap();
function attachResizablePanels(frame, layouts) {
  let {
    side = 'right',
    locale = 'it',
    initialWidth = 21,
    visibilityControl
  } = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  const doc = frame.document;
  const italian = /^it(?:-|$)/i.test(locale);
  const left = side === 'left';
  const sideLabel = italian ? left ? 'sinistra' : 'destra' : side;
  const rootFont = Number.parseFloat(frame.getComputedStyle(doc.documentElement).fontSize);
  const minimum = 11 * rootFont;
  let width = initialWidth * rootFont;
  let collapsed = visibilityControl ? !visibilityControl.checked : false;
  const panels = [];
  let sharedStyle = documentStyles.get(doc);
  if (!sharedStyle) {
    const style = doc.createElement('style');
    style.textContent = "\n        [data-edu-resizable-panel=\"right\"] { grid-template-columns: minmax(0,1fr) 1.5rem clamp(11rem,var(--edu-panel-width),48%) !important; }\n        [data-edu-resizable-panel=\"left\"] { grid-template-columns: clamp(11rem,var(--edu-panel-width),48%) 1.5rem minmax(0,1fr) !important; }\n        [data-edu-resizable-panel] { column-gap: .3rem !important; align-items: start; }\n        [data-edu-resizable-panel] > .edu-panel-controls { position:relative;grid-column:2;grid-row:1;align-self:stretch;min-height:0; }\n        [data-edu-resizable-panel=\"right\"] > .edu-panel-main {grid-column:1;grid-row:1;min-width:0;}\n        [data-edu-resizable-panel=\"right\"] > .edu-panel-side {grid-column:3;grid-row:1;min-width:0;}\n        [data-edu-resizable-panel=\"left\"] > .edu-panel-side {grid-column:1;grid-row:1;min-width:0;}\n        [data-edu-resizable-panel=\"left\"] > .edu-panel-main {grid-column:3;grid-row:1;min-width:0;}\n        .edu-panel-controls > .edu-panel-collapse,.edu-panel-controls > .edu-panel-resize {\n            display:flex;align-items:center;justify-content:center;position:absolute;left:0;width:1.5rem;\n            color:#fff !important;background:#003366 !important;border:1px solid #fff !important;border-radius:.35rem;\n            font-weight:bold;padding:0 !important;box-sizing:border-box;user-select:none;\n        }\n        .edu-panel-controls > .edu-panel-collapse {top:0;height:1.5rem;cursor:pointer;}\n        .edu-panel-controls > .edu-panel-resize {top:50%;height:2.5rem;transform:translateY(-50%);cursor:ew-resize;touch-action:none;font-size:1.05rem;}\n        .edu-panel-controls > :hover {background:#cccc66 !important;color:#003366 !important;}\n        .edu-panel-controls > :focus-visible {outline:2px solid #cccc66;outline-offset:2px;}\n        [data-edu-resizable-panel=\"right\"].edu-panel-collapsed {grid-template-columns:minmax(0,1fr) 1.5rem !important;}\n        [data-edu-resizable-panel=\"left\"].edu-panel-collapsed {grid-template-columns:1.5rem minmax(0,1fr) !important;}\n        [data-edu-resizable-panel].edu-panel-collapsed > .edu-panel-side,[data-edu-resizable-panel].edu-panel-collapsed > .edu-panel-controls > .edu-panel-resize {display:none !important;}\n        [data-edu-resizable-panel=\"left\"].edu-panel-collapsed > .edu-panel-controls {grid-column:1;}\n        [data-edu-resizable-panel=\"left\"].edu-panel-collapsed > .edu-panel-main {grid-column:2;}\n        @media(max-width:900px){\n            [data-edu-resizable-panel],[data-edu-resizable-panel].edu-panel-collapsed {grid-template-columns:minmax(0,1fr) !important;}\n            [data-edu-resizable-panel] > .edu-panel-controls {grid-column:1 !important;grid-row:1;min-height:1.5rem;position:relative;}\n            [data-edu-resizable-panel=\"right\"] > .edu-panel-controls>.edu-panel-collapse {left:auto;right:0;}\n            [data-edu-resizable-panel] .edu-panel-resize {display:none !important;}\n            [data-edu-resizable-panel] > .edu-panel-main {grid-column:1 !important;grid-row:2;}\n            [data-edu-resizable-panel] > .edu-panel-side {grid-column:1 !important;grid-row:3;}\n            [data-edu-resizable-panel=\"left\"]:not(.edu-panel-collapsed) > .edu-panel-side {grid-row:2;}\n            [data-edu-resizable-panel=\"left\"]:not(.edu-panel-collapsed) > .edu-panel-main {grid-row:3;}\n        }\n    ";
    doc.head.append(style);
    sharedStyle = {
      style,
      users: 0
    };
    documentStyles.set(doc, sharedStyle);
  }
  sharedStyle.users++;
  function update() {
    if (visibilityControl) visibilityControl.checked = !collapsed;
    for (const panel of panels) {
      panel.layout.style.setProperty('--edu-panel-width', "".concat(width, "px"));
      panel.layout.classList.toggle('edu-panel-collapsed', collapsed);
      const title = italian ? "".concat(collapsed ? 'Mostra' : 'Nascondi', " colonna ").concat(sideLabel) : "".concat(collapsed ? 'Show' : 'Hide', " ").concat(sideLabel, " column");
      panel.toggle.textContent = collapsed === left ? '›' : '‹';
      panel.toggle.title = title;
      panel.toggle.setAttribute('aria-label', title);
      panel.toggle.setAttribute('aria-expanded', String(!collapsed));
      panel.grip.setAttribute('aria-valuenow', String(Math.round(width)));
    }
  }
  const changeVisibility = () => {
    collapsed = !visibilityControl.checked;
    update();
  };
  visibilityControl === null || visibilityControl === void 0 || visibilityControl.addEventListener('change', changeVisibility);
  function setWidth(layout, value) {
    const maximum = Math.max(minimum, layout.getBoundingClientRect().width * 0.48);
    width = Math.max(minimum, Math.min(value, maximum));
    update();
  }
  for (const layout of layouts) {
    const main = left ? layout.lastElementChild : layout.firstElementChild;
    const sidebar = left ? layout.firstElementChild : layout.lastElementChild;
    if (!main || !sidebar || main === sidebar) continue;
    layout.dataset.eduResizablePanel = side;
    main.classList.add('edu-panel-main');
    sidebar.classList.add('edu-panel-side');
    const controls = doc.createElement('div');
    controls.className = 'edu-panel-controls';
    const toggle = doc.createElement('button');
    toggle.type = 'button';
    toggle.className = 'edu-panel-collapse';
    toggle.addEventListener('click', () => {
      collapsed = !collapsed;
      update();
    });
    const grip = doc.createElement('div');
    grip.className = 'edu-panel-resize';
    grip.textContent = '‹›';
    grip.title = italian ? "Trascina per ridimensionare la colonna ".concat(sideLabel) : "Drag to resize the ".concat(sideLabel, " column");
    grip.setAttribute('role', 'separator');
    grip.setAttribute('aria-orientation', 'vertical');
    grip.setAttribute('aria-label', grip.title);
    grip.setAttribute('aria-valuemin', String(Math.round(minimum)));
    grip.tabIndex = 0;
    let drag = null;
    grip.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      drag = {
        x: event.clientX,
        width: sidebar.getBoundingClientRect().width
      };
      grip.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    grip.addEventListener('pointermove', event => {
      if (!drag) return;
      setWidth(layout, drag.width + (left ? 1 : -1) * (event.clientX - drag.x));
    });
    const stop = () => {
      drag = null;
    };
    grip.addEventListener('pointerup', stop);
    grip.addEventListener('pointercancel', stop);
    grip.addEventListener('lostpointercapture', stop);
    grip.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const delta = event.key === 'ArrowRight' ? 20 : -20;
      setWidth(layout, sidebar.getBoundingClientRect().width + (left ? delta : -delta));
      event.preventDefault();
    });
    controls.append(toggle, grip);
    layout.insertBefore(controls, layout.children[1]);
    panels.push({
      layout,
      main,
      sidebar,
      controls,
      toggle,
      grip
    });
  }
  update();
  return () => {
    visibilityControl === null || visibilityControl === void 0 || visibilityControl.removeEventListener('change', changeVisibility);
    for (const {
      layout,
      main,
      sidebar,
      controls
    } of panels) {
      controls.remove();
      main.classList.remove('edu-panel-main');
      sidebar.classList.remove('edu-panel-side');
      layout.classList.remove('edu-panel-collapsed');
      delete layout.dataset.eduResizablePanel;
      layout.style.removeProperty('--edu-panel-width');
    }
    if (--sharedStyle.users === 0) {
      sharedStyle.style.remove();
      documentStyles.delete(doc);
    }
  };
}

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css":
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css ***!
  \*******************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".drawing-panel_work_1qMMP {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr);\n    align-items: stretch;\n    min-width: 0;\n    color: #003366;\n    gap: .5rem;\n}\n.drawing-panel_tools_W1YKb, .drawing-panel_main_E7n0n {\n    min-width: 0;\n    border: 1px solid #d5e0eb;\n    border-radius: .35rem;\n    background: white;\n    padding: .85rem;\n    box-sizing: border-box;\n}\n.drawing-panel_tools_W1YKb {\n    align-self: start;\n    max-height: 100%;\n    overflow: auto;\n}\n.drawing-panel_tools_W1YKb h2, .drawing-panel_measures_AA75b h2 { font-size: 1.05rem; margin: .25rem 0 .75rem; }\n.drawing-panel_tools_W1YKb h2:not(:first-child), .drawing-panel_measures_AA75b h2:not(:first-child) { margin-top: 1rem; }\n.drawing-panel_main_E7n0n { display: flex; flex-direction: column; min-height: 0; height: 100%; }\n.drawing-panel_heading_KnkfP { text-align: center; margin: 0 0 .35rem; font-size: 1.12rem; line-height: 1.25; }\n.drawing-panel_workarea_CrZpY { display: grid; flex: 1; min-height: 0; gap: .5rem; align-items: stretch !important; }\n.drawing-panel_sheet_ekHGl { min-width: 0; min-height: 0; height: 100%; display: flex; flex-direction: column; }\n.drawing-panel_frame_wztmB { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.drawing-panel_preview_ahjgv { min-width: 0; position: relative; }\n.drawing-panel_contextSurface_t3n5M { width: 100%; height: 100%; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; }\n.drawing-panel_labelEditor_oq8We { position: absolute; z-index: 3; max-width: 100%; padding: .25rem .4rem;\n    border: 1px solid #003366; border-radius: .25rem; background: white; }\n.drawing-panel_labelToolbar_T6jeN { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; margin-bottom: .25rem; }\n.drawing-panel_labelToolbar_T6jeN input { width: 4rem; }\n.drawing-panel_labelEditor_oq8We textarea { display: block; min-width: 5rem; min-height: 2rem; max-width: 100%; resize: both;\n    box-sizing: border-box; color: inherit; background: white; border: 1px solid #c4cfdb; line-height: 1.2; }\n.drawing-panel_drawing_uZCvd { width: 100%; height: 100%; display: block; touch-action: none; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; background: white; cursor: crosshair; }\n.drawing-panel_settings_9kYfA { position: relative; display: flex; align-items: center; }\n.drawing-panel_settings_9kYfA summary { background: #003366; border-radius: .25rem; width: 2rem; height: 2rem;\n    display: flex; align-items: center; justify-content: center; cursor: pointer; list-style: none; }\n.drawing-panel_settings_9kYfA summary::-webkit-details-marker { display: none; }\n.drawing-panel_settings_9kYfA summary img { width: 1rem; height: 1rem; }\n.drawing-panel_settingsBody_XDnz6 { position: absolute; bottom: calc(100% + .35rem); right: 0; z-index: 4; width: 17rem;\n    max-width: 75vw; padding: .65rem; border: 1px solid #c4cfdb; border-radius: .35rem;\n    background: white; display: flex; flex-direction: column; gap: .45rem; box-shadow: 0 3px 12px #00336620; }\n.drawing-panel_settingsBody_XDnz6 label { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }\n.drawing-panel_settingsBody_XDnz6 input[type=\"number\"] { width: 5rem; }\n.drawing-panel_characterPicker_p-Xb- summary { list-style: none; cursor: pointer; border: 1px solid #003366; border-radius: .25rem; padding: .45rem .65rem; }\n.drawing-panel_characterPicker_p-Xb- summary::-webkit-details-marker { display: none; }\n.drawing-panel_characterPicker_p-Xb- summary:hover { background: #cccc66; }\n.drawing-panel_characterPicker_p-Xb- summary[aria-pressed=\"true\"] { background: #003366; color: white; }\n.drawing-panel_characterTable_DNy38 { position: static; display: grid; width: auto; max-width: none; grid-template-columns: repeat(auto-fit, minmax(2rem, 1fr));\n    max-height: 15rem; overflow: auto; margin-top: .25rem; gap: .25rem; }\n.drawing-panel_characterTable_DNy38 button { padding: .25rem; text-align: center; }\n.drawing-panel_eraserOptions_nnjcZ { position: static; width: auto; max-width: none; margin-top: .25rem; }\n.drawing-panel_eraserOptions_nnjcZ button { display: flex; align-items: center; gap: .35rem; }\n.drawing-panel_smallEraser_OQWgR { display: inline-flex; width: 1.3rem; justify-content: center; }\n.drawing-panel_smallEraser_OQWgR .drawing-panel_toolIcon_dBRYh { width: .8rem; height: .8rem; }\n.drawing-panel_toolButtons_xqh3O, .drawing-panel_stageButtons_5PAgM, .drawing-panel_measurementList_cikLb { display: grid; gap: .45rem; }\n.drawing-panel_toolButtons_xqh3O { margin-bottom: 1rem; }\n.drawing-panel_toolButtons_xqh3O button { text-align: left; }\n.drawing-panel_toolButtons_xqh3O > button, .drawing-panel_characterPicker_p-Xb- summary { display: flex; align-items: center; gap: .4rem; }\n.drawing-panel_toolIcon_dBRYh, .drawing-panel_chosenCharacter_DFGqd { display: inline-flex; align-items: center; justify-content: center; width: 1.3rem; height: 1.3rem; flex: none; }\n.drawing-panel_toolIcon_dBRYh { background: currentColor; -webkit-mask-position: center; mask-position: center; -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }\n.drawing-panel_clearSheet_KSZOJ { width: 100%; margin-top: .45rem; }\n.drawing-panel_work_1qMMP button, .drawing-panel_work_1qMMP select, .drawing-panel_work_1qMMP input { font: inherit; color: inherit; box-sizing: border-box; }\n.drawing-panel_work_1qMMP button { background: white; border: 1px solid #003366; border-radius: .25rem; padding: .45rem .65rem; cursor: pointer; }\n.drawing-panel_work_1qMMP button:hover:not(:disabled) { background: #cccc66; }\n.drawing-panel_work_1qMMP button[aria-pressed=\"true\"], .drawing-panel_stageButtons_5PAgM button, .drawing-panel_actions_MV3lz button { color: white; background: #003366; }\n.drawing-panel_work_1qMMP button[aria-pressed=\"true\"]:hover:not(:disabled), .drawing-panel_stageButtons_5PAgM button:hover:not(:disabled), .drawing-panel_actions_MV3lz button:hover:not(:disabled) { color: #cccc66; background: #003366; }\n.drawing-panel_work_1qMMP button:disabled { opacity: .55; cursor: default; }\n.drawing-panel_work_1qMMP :focus-visible { outline: 2px solid #cccc66; outline-offset: 2px; }\n.drawing-panel_field_czH9G { display: flex; flex-direction: column; gap: .25rem; margin: .45rem 0; font-size: .875rem; }\n.drawing-panel_field_czH9G input, .drawing-panel_field_czH9G select, .drawing-panel_settingsBody_XDnz6 input[type=\"number\"], .drawing-panel_settingsBody_XDnz6 select {\n    border: 1px solid #c4cfdb; border-radius: .35rem; padding: .35rem .5rem; width: 100%; background: white;\n}\n.drawing-panel_check_Osx4c { display: flex; gap: .35rem; align-items: center; font-size: .875rem; }\n.drawing-panel_history_F1JwA { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .35rem; margin-top: .75rem; }\n.drawing-panel_history_F1JwA button { padding: .4rem; overflow-wrap: anywhere; }\n.drawing-panel_measures_AA75b { align-self: start; min-width: 0; max-height: 100%; overflow-y: auto; padding-top: calc(1.12rem * 1.25 + .35rem); box-sizing: border-box; }\n.drawing-panel_measureCard_sgN1R { margin: .55rem 0 .75rem; border: 1px solid transparent; border-radius: .35rem; }\n.drawing-panel_measureCard_sgN1R h3 { margin: .1rem 0 .35rem; font-size: .95rem; }\n.drawing-panel_selectedMeasure_bAsS9 { border: 1px solid #003366; border-radius: .35rem; padding: .35rem; }\n.drawing-panel_measureDetails_5NZKL { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .25rem; padding: .35rem 0; font-size: .8rem; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-grip] { opacity: 0; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-group]:hover [data-drawing-arrow-grip], .drawing-panel_drawing_uZCvd [data-drawing-arrow-group][data-drawing-arrow-active] [data-drawing-arrow-grip] { opacity: 1; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-group] [data-drawing-rotation-grip] { opacity: 0; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-handle=\"rotate\"]:hover [data-drawing-rotation-grip], .drawing-panel_drawing_uZCvd [data-drawing-arrow-group][data-drawing-arrow-active=\"rotate\"] [data-drawing-rotation-grip] { opacity: 1; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-group][data-drawing-arrow-active=\"move\"] [data-drawing-arrow-grip] { opacity: 0; }\n.drawing-panel_drawing_uZCvd [data-drawing-arrow-group][data-drawing-arrow-active=\"move\"] [data-drawing-arrow-handle] { pointer-events: none; cursor: move; }\n.drawing-panel_drawing_uZCvd [data-drawing-rotate-mode] [data-drawing-arrow-grip] { opacity: 1; }\n.drawing-panel_measurementList_cikLb div { display: flex; justify-content: space-between; gap: .45rem; padding: .45rem;\n    border: 1px solid #d5e0eb; border-radius: .35rem; font-size: .875rem; }\n.drawing-panel_status_CQJ1o { min-height: 1.4rem; margin: .45rem 0; font-size: .875rem; }\n.drawing-panel_statusRow_irFQh { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .45rem; }\n.drawing-panel_rotationPanel_CSKr2 { display: flex; align-items: center; }\n.drawing-panel_rotationPanel_CSKr2 label { display: flex; align-items: center; gap: .45rem; font-size: .875rem; }\n.drawing-panel_rotationPanel_CSKr2 input { width: 5rem; border: 1px solid #c4cfdb; border-radius: .35rem; padding: .35rem .5rem; }\n.drawing-panel_legend_iUyUc { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: .45rem;\n    min-height: 2.5rem; padding: .45rem; border: 1px solid #d5e0eb; border-radius: .35rem;\n    background: #f5f8fa; font-size: .875rem; overflow: auto; }\n.drawing-panel_legend_iUyUc > span { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.drawing-panel_actions_MV3lz { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: .45rem; margin-top: .65rem; }\n.drawing-panel_error_zL9vh { margin: .35rem 0; color: #a32020; font-size: .875rem; }\n.drawing-panel_pdfOptions_QIud2 { display: flex; align-items: center; gap: .45rem; }\n@media (max-width: 900px) { .drawing-panel_work_1qMMP { height: auto !important; } .drawing-panel_main_E7n0n { min-height: 32rem; } .drawing-panel_frame_wztmB { min-height: 18rem; } }\n", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"work": "drawing-panel_work_1qMMP",
	"tools": "drawing-panel_tools_W1YKb",
	"main": "drawing-panel_main_E7n0n",
	"measures": "drawing-panel_measures_AA75b",
	"heading": "drawing-panel_heading_KnkfP",
	"workarea": "drawing-panel_workarea_CrZpY",
	"sheet": "drawing-panel_sheet_ekHGl",
	"frame": "drawing-panel_frame_wztmB",
	"preview": "drawing-panel_preview_ahjgv",
	"contextSurface": "drawing-panel_contextSurface_t3n5M",
	"labelEditor": "drawing-panel_labelEditor_oq8We",
	"labelToolbar": "drawing-panel_labelToolbar_T6jeN",
	"drawing": "drawing-panel_drawing_uZCvd",
	"settings": "drawing-panel_settings_9kYfA",
	"settingsBody": "drawing-panel_settingsBody_XDnz6",
	"characterPicker": "drawing-panel_characterPicker_p-Xb-",
	"characterTable": "drawing-panel_characterTable_DNy38",
	"eraserOptions": "drawing-panel_eraserOptions_nnjcZ",
	"smallEraser": "drawing-panel_smallEraser_OQWgR",
	"toolIcon": "drawing-panel_toolIcon_dBRYh",
	"toolButtons": "drawing-panel_toolButtons_xqh3O",
	"stageButtons": "drawing-panel_stageButtons_5PAgM",
	"measurementList": "drawing-panel_measurementList_cikLb",
	"chosenCharacter": "drawing-panel_chosenCharacter_DFGqd",
	"clearSheet": "drawing-panel_clearSheet_KSZOJ",
	"actions": "drawing-panel_actions_MV3lz",
	"field": "drawing-panel_field_czH9G",
	"check": "drawing-panel_check_Osx4c",
	"history": "drawing-panel_history_F1JwA",
	"measureCard": "drawing-panel_measureCard_sgN1R",
	"selectedMeasure": "drawing-panel_selectedMeasure_bAsS9",
	"measureDetails": "drawing-panel_measureDetails_5NZKL",
	"status": "drawing-panel_status_CQJ1o",
	"statusRow": "drawing-panel_statusRow_irFQh",
	"rotationPanel": "drawing-panel_rotationPanel_CSKr2",
	"legend": "drawing-panel_legend_iUyUc",
	"error": "drawing-panel_error_zL9vh",
	"pdfOptions": "drawing-panel_pdfOptions_QIud2"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join("");
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === "string") {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, ""]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ }),

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css":
/*!***************************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./drawing-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_drawing_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/icon.svg":
/*!******************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/icon.svg ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "icon.svg";

/***/ }),

/***/ "./src/components/menu-bar/icon--settings.svg":
/*!****************************************************!*\
  !*** ./src/components/menu-bar/icon--settings.svg ***!
  \****************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik04LjI3MjA2IDIuNjgzNzdDOC40MDgxOCAyLjI3NTQzIDguNzkwMzIgMiA5LjIyMDc1IDJIMTAuNzc5MkMxMS4yMDk3IDIgMTEuNTkxOCAyLjI3NTQzIDExLjcyNzkgMi42ODM3N0wxMi4zMjE5IDQuNDY1OEMxMi43OTE0IDQuNjYzIDEzLjIzMDQgNC45MTgxOCAxMy42MzAyIDUuMjIyMzhMMTUuNDcyMSA0Ljg0NTQ3QzE1Ljg5MzggNC43NTkxNyAxNi4zMjM0IDQuOTUyNCAxNi41Mzg2IDUuMzI1MTZMMTcuMzE3OCA2LjY3NDg1QzE3LjUzMyA3LjA0NzYxIDE3LjQ4NTYgNy41MTYyNyAxNy4yIDcuODM4MzJMMTUuOTUyOSA5LjI0NDY4QzE1Ljk4NCA5LjQ5MjA4IDE2IDkuNzQ0MTcgMTYgMTBDMTYgMTAuMjU1OCAxNS45ODQgMTAuNTA3OSAxNS45NTI5IDEwLjc1NTNMMTcuMiAxMi4xNjE3QzE3LjQ4NTYgMTIuNDgzNyAxNy41MzMgMTIuOTUyNCAxNy4zMTc4IDEzLjMyNTJMMTYuNTM4NiAxNC42NzQ4QzE2LjMyMzQgMTUuMDQ3NiAxNS44OTM4IDE1LjI0MDggMTUuNDcyMSAxNS4xNTQ1TDEzLjYzMDIgMTQuNzc3NkMxMy4yMzA0IDE1LjA4MTggMTIuNzkxNCAxNS4zMzcgMTIuMzIxOSAxNS41MzQyTDExLjcyNzkgMTcuMzE2MkMxMS41OTE4IDE3LjcyNDYgMTEuMjA5NyAxOCAxMC43NzkyIDE4SDkuMjIwNzVDOC43OTAzMiAxOCA4LjQwODE4IDE3LjcyNDYgOC4yNzIwNiAxNy4zMTYyTDcuNjc4MDUgMTUuNTM0MkM3LjIwODYyIDE1LjMzNyA2Ljc2OTU1IDE1LjA4MTggNi4zNjk4MiAxNC43Nzc2TDQuNTI3OTIgMTUuMTU0NUM0LjEwNjIzIDE1LjI0MDggMy42NzY2MyAxNS4wNDc2IDMuNDYxNDEgMTQuNjc0OEwyLjY4MjE3IDEzLjMyNTJDMi40NjY5NiAxMi45NTI0IDIuNTE0NDIgMTIuNDgzNyAyLjggMTIuMTYxN0w0LjA0NzA4IDEwLjc1NTNDNC4wMTYgMTAuNTA3OSAzLjk5OTk5IDEwLjI1NTggMy45OTk5OSAxMEMzLjk5OTk5IDkuNzQ0MTYgNC4wMTYgOS40OTIwNyA0LjA0NzA3IDkuMjQ0NjZMMi44IDcuODM4MzJDMi41MTQ0MiA3LjUxNjI3IDIuNDY2OTYgNy4wNDc2MSAyLjY4MjE3IDYuNjc0ODVMMy40NjE0MSA1LjMyNTE2QzMuNjc2NjMgNC45NTI0IDQuMTA2MjMgNC43NTkxNyA0LjUyNzkyIDQuODQ1NDdMNi4zNjk4IDUuMjIyMzhDNi43Njk1NCA0LjkxODE4IDcuMjA4NjEgNC42NjMgNy42NzgwNSA0LjQ2NThMOC4yNzIwNiAyLjY4Mzc3Wk05Ljk5OTk5IDhDOC44OTU0MiA4IDcuOTk5OTkgOC44OTU0MyA3Ljk5OTk5IDEwQzcuOTk5OTkgMTEuMTA0NiA4Ljg5NTQyIDEyIDkuOTk5OTkgMTJDMTEuMTA0NiAxMiAxMiAxMS4xMDQ2IDEyIDEwQzEyIDguODk1NDMgMTEuMTA0NiA4IDkuOTk5OTkgOFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/edu/eraser.svg":
/*!****************************!*\
  !*** ./src/edu/eraser.svg ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjIwcHgiIGhlaWdodD0iMjBweCIgdmlld0JveD0iMCAwIDIwIDIwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+ZXJhc2VyPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9IlBhZ2UtMSIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9ImVyYXNlciIgZmlsbD0iIzU3NUU3NSI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMy41MzcwMDYxLDE0LjgyOTE1OTcgTDEwLjk2NjA1NDUsMTQuODI5MTU5NyBMOC4zMDE2MTM4LDEyLjE2NDcxOSBMMTEuMTY4NjE0NCw5LjI5NzcxODQyIEwxNS4xMjYzMjE2LDEzLjI1NTQyNTcgTDEzLjUzNzAwNjEsMTQuODI5MTU5NyBaIE0xNi43Nzc5NjMzLDEyLjY5NDQ5MDggTDExLjE2ODYxNDQsNy4xMDA3MjM0MyBMOC4zMDE2MTM4LDQuMjMzNzIyODcgQzguMDA1NTY0ODMsMy45MjIwOTIzOCA3LjUwNjk1NjA0LDMuOTIyMDkyMzggNy4xOTUzMjU1NCw0LjIzMzcyMjg3IEwzLjIyMjAzNjczLDguMjA3MDExNjkgQzIuOTI1OTg3NzYsOC41MDMwNjA2NiAyLjkyNTk4Nzc2LDkuMDAxNjY5NDUgMy4yMjIwMzY3Myw5LjI5NzcxODQyIEw2LjEwNDYxODgxLDEyLjE2NDcxOSBMMTAuMDkzNDg5MSwxNi4xNTM1ODkzIEMxMC4yMzM3MjI5LDE2LjMwOTQwNDYgMTAuNDM2MjgyNywxNi4zODczMTIyIDEwLjYzODg0MjUsMTYuMzg3MzEyMiBMMTMuODY0MjE4MSwxNi4zODczMTIyIEMxNC4wNjY3NzgsMTYuMzg3MzEyMiAxNC4yNjkzMzc4LDE2LjMwOTQwNDYgMTQuNDA5NTcxNSwxNi4xNTM1ODkzIEwxNi43Nzc5NjMzLDEzLjgwMDc3OTEgQzE3LjA3NDAxMjIsMTMuNTA0NzMwMSAxNy4wNzQwMTIyLDEzLjAwNjEyMTMgMTYuNzc3OTYzMywxMi42OTQ0OTA4IEwxNi43Nzc5NjMzLDEyLjY5NDQ5MDggWiIgaWQ9ImVyYXNlci1pY29uIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "../../../../components/context-menu/context-menu.jsx":
/*!***********************************************!*\
  !*** external ["SarduEduHost","ContextMenu"] ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ContextMenu"];

/***/ }),

/***/ "../../../../lib/sardu-block-game-events":
/*!**********************************************!*\
  !*** external ["SarduEduHost","GameEvents"] ***!
  \**********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["GameEvents"];

/***/ }),

/***/ "../../../../lib/sardu-block-project-file":
/*!***********************************************!*\
  !*** external ["SarduEduHost","ProjectFile"] ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ProjectFile"];

/***/ }),

/***/ "prop-types":
/*!*********************************************!*\
  !*** external ["SarduEduHost","PropTypes"] ***!
  \*********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["PropTypes"];

/***/ }),

/***/ "react":
/*!*****************************************!*\
  !*** external ["SarduEduHost","React"] ***!
  \*****************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["React"];

/***/ }),

/***/ "react-intl":
/*!*********************************************!*\
  !*** external ["SarduEduHost","ReactIntl"] ***!
  \*********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ReactIntl"];

/***/ }),

/***/ "../../../../lib/sardu-block-script-overlap":
/*!***************************************************!*\
  !*** external ["SarduEduHost","ScriptPlacement"] ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ScriptPlacement"];

/***/ }),

/***/ "format-message":
/*!*************************************************!*\
  !*** external ["SarduEduHost","formatMessage"] ***!
  \*************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["formatMessage"];

/***/ }),

/***/ "./src/edu/activities/Matematica/DisegnoGeometrico/manifest.json":
/*!***********************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/manifest.json ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"id":"sarduBlockGeometricDrawing","serviceKey":"geometricDrawing","order":31,"catalogOrder":31,"title":{"id":"gui.extension.geometricDrawing.name","defaultMessage":"Disegno geometrico"},"description":{"id":"gui.extension.geometricDrawing.description","defaultMessage":"Disegna figure sulla carta millimetrata e calcola le loro misure."},"manufacturer":"Davide Costa","icon":"icon.svg","requiresExtensions":["pen"]}');

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**********************************************************************!*\
  !*** ./src/edu/activities/Matematica/DisegnoGeometrico/activity.jsx ***!
  \**********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _drawing_panel_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./drawing-panel.jsx */ "./src/edu/activities/Matematica/DisegnoGeometrico/drawing-panel.jsx");
/* harmony import */ var _extension_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./extension.js */ "./src/edu/activities/Matematica/DisegnoGeometrico/extension.js");
/* harmony import */ var _icon_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon.svg */ "./src/edu/activities/Matematica/DisegnoGeometrico/icon.svg");
/* harmony import */ var _manifest_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./manifest.json */ "./src/edu/activities/Matematica/DisegnoGeometrico/manifest.json");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  View: _drawing_panel_jsx__WEBPACK_IMPORTED_MODULE_0__["default"],
  Extension: _extension_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  title: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.title,
  description: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.description,
  iconURL: _icon_svg__WEBPACK_IMPORTED_MODULE_2__,
  manufacturer: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.manufacturer
});
})();

window.SarduEduActivity = __webpack_exports__;
/******/ })()
;
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/board.jsx":
/*!**************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/board.jsx ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Bin: () => (/* binding */ Bin),
/* harmony export */   Robot: () => (/* binding */ Robot),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./game */ "./src/edu/activities/Coding/PercorsiDelRobot/game.js");
/* harmony import */ var _RaccoltaDifferenziata_rifiuti_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RaccoltaDifferenziata/rifiuti.png */ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/rifiuti.png");
/* harmony import */ var _RaccoltaDifferenziata_cestini_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./RaccoltaDifferenziata/cestini.png */ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/cestini.png");
/* harmony import */ var _Standard_ostacoli_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Standard/ostacoli.png */ "./src/edu/activities/Coding/PercorsiDelRobot/Standard/ostacoli.png");
/* harmony import */ var _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./robot-path-game.css */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");








const directions = ['alto', 'destra', 'basso', 'sinistra'];
const columns = ['A', 'B', 'C', 'D', 'E', 'F'];
const rows = [6, 5, 4, 3, 2, 1];
const objectName = object => object.replace(/-/g, ' ');
const obstacleArt = {
  muro: {
    viewBox: '302 46 214 188',
    outline: 'M312 137Q312 128 326 123L339 119V102L371 91H406V74Q406 64 422 61L467 53Q485 53 488 63L489 86L503 89L507 106V199L334 225Q316 228 311 215Z'
  },
  masso: {
    viewBox: '55 48 216 182',
    outline: 'M62 166Q60 128 87 98L115 69Q148 45 169 61Q204 57 226 89Q247 101 260 140Q270 175 246 199Q216 221 164 220Q114 225 86 205Q62 189 62 166Z'
  }
};
const Waste = _ref => {
  let {
    object
  } = _ref;
  const row = _game__WEBPACK_IMPORTED_MODULE_3__.robotPathBins.findIndex(bin => bin.oggetti.includes(object));
  if (row < 0) return null;
  const column = _game__WEBPACK_IMPORTED_MODULE_3__.robotPathBins[row].oggetti.indexOf(object);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].waste,
    role: "img",
    "aria-label": objectName(object),
    title: objectName(object)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    src: _RaccoltaDifferenziata_rifiuti_png__WEBPACK_IMPORTED_MODULE_4__,
    alt: "",
    draggable: false,
    style: {
      transform: "translate(".concat(-column * 20, "%, ").concat(-row * 20, "%)")
    }
  }));
};
Waste.propTypes = {
  object: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired
};
const Robot = _ref2 => {
  let {
    heading = 0
  } = _ref2;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    viewBox: "16 4 96 118",
    "aria-hidden": "true",
    style: heading ? {
      transform: "rotate(".concat(heading * 90, "deg)")
    } : undefined
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("g", {
    stroke: "currentColor",
    strokeWidth: "4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    fill: "none",
    d: "M64 29V17M40 104v12h17v-12m14 0v12h17v-12M36 72l-13 10v12m69-22 13 10v12"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("circle", {
    fill: "#fff",
    cx: "64",
    cy: "12",
    r: "5"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("rect", {
    fill: "#e5effb",
    x: "41",
    y: "66",
    width: "46",
    height: "39",
    rx: "9"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("rect", {
    fill: "#fff",
    x: "29",
    y: "29",
    width: "70",
    height: "43",
    rx: "11"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    fill: "none",
    d: "M55 56q9 8 18 0"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("circle", {
    fill: "currentColor",
    cx: "50",
    cy: "46",
    r: "4"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("circle", {
    fill: "currentColor",
    cx: "78",
    cy: "46",
    r: "4"
  }));
};
Robot.propTypes = {
  heading: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().number)
};
const Bin = _ref3 => {
  let {
    bin,
    index,
    deposited
  } = _ref3;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    title: deposited ? "".concat(bin.nome, ": ").concat(objectName(deposited.oggetto)) : bin.nome
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].bin,
    "aria-hidden": "true",
    style: {
      '--bin-index': index
    }
  }, deposited && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Waste, {
    object: deposited.oggetto
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: deposited ? _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].openBin : _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].closedBin
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    src: _RaccoltaDifferenziata_cestini_png__WEBPACK_IMPORTED_MODULE_5__,
    alt: "",
    draggable: false
  })), deposited && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].binLid
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    src: _RaccoltaDifferenziata_cestini_png__WEBPACK_IMPORTED_MODULE_5__,
    alt: "",
    draggable: false
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].binName
  }, bin.nome));
};
Bin.propTypes = {
  bin: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    nome: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired
  }).isRequired,
  deposited: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object),
  index: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().number).isRequired
};
const RobotPathBoard = _ref4 => {
  let {
    level,
    pose,
    onCell,
    finished,
    caption
  } = _ref4;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("table", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].board
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("caption", null, caption || /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.level",
    defaultMessage: "Percorso {level}",
    values: {
      level: level.id
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("colgroup", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("col", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].coordinateColumn
  }), columns.map(column => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("col", {
    key: column,
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].gridColumn
  }))), level.mode === 'RaccoltaDifferenziata' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null), _game__WEBPACK_IMPORTED_MODULE_3__.robotPathBins.map((bin, index) => {
    var _pose$deposited;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
      key: bin.cestino,
      scope: "col"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Bin, {
      bin: bin,
      index: index,
      deposited: ((_pose$deposited = pose.deposited) === null || _pose$deposited === void 0 ? void 0 : _pose$deposited.bin) === bin.cestino ? pose.deposited : null
    }));
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tbody", null, rows.map(row => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", {
    key: row
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
    scope: "row"
  }, row), columns.map(column => {
    var _level$obstacleTypes, _pose$waste, _level$obstacles;
    const cell = "".concat(column).concat(row);
    const obstacle = ((_level$obstacleTypes = level.obstacleTypes) === null || _level$obstacleTypes === void 0 ? void 0 : _level$obstacleTypes[cell]) || 'muro';
    const {
      viewBox,
      outline
    } = obstacleArt[obstacle];
    const contents = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, !finished && cell === pose.cell && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].robot,
      role: "img",
      "aria-label": "Robot ".concat(cell, ", direzione ").concat(directions[pose.heading]),
      title: "Robot ".concat(cell)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Robot, {
      heading: pose.heading
    }), pose.carried && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].carried
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Waste, {
      object: pose.carried.oggetto
    }))), cell === ((_pose$waste = pose.waste) === null || _pose$waste === void 0 ? void 0 : _pose$waste.casella) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Waste, {
      object: pose.waste.oggetto
    }), pose.prizes.includes(cell) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].prize,
      role: "img",
      "aria-label": "Premio",
      title: "Premio"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
      viewBox: "0 0 100 100",
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("polygon", {
      points: "50,4 64,34 97,39 73,63 79,95 50,80 21,95 27,63 3,39 36,34",
      fill: "currentColor"
    }))), ((_level$obstacles = level.obstacles) === null || _level$obstacles === void 0 ? void 0 : _level$obstacles.includes(cell)) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", {
      className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].prize,
      role: "img",
      "aria-label": obstacle,
      title: obstacle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
      viewBox: viewBox,
      "aria-hidden": "true"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("image", {
      href: _Standard_ostacoli_png__WEBPACK_IMPORTED_MODULE_6__,
      width: "1536",
      height: "1024",
      style: {
        clipPath: "path('".concat(outline, "')")
      }
    }))));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
      key: column,
      "data-cell": cell
    }, onCell ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].cellControl,
      type: "button",
      "aria-label": cell,
      onClick: () => onCell(cell)
    }, contents) : contents);
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tfoot", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null), columns.map(column => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
    key: column,
    scope: "col"
  }, column)))));
};
RobotPathBoard.propTypes = {
  level: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired,
  finished: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  caption: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().node),
  onCell: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func),
  pose: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (RobotPathBoard);

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/cards.jsx":
/*!**************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/cards.jsx ***!
  \**************************************************************/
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
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../components/arduino-code-panel/arduino-code-panel.css */ "../../../../components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./robot-path-game.css */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");





const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  forward: {
    "id": "gui.robotPath.cards.forward",
    "defaultMessage": "Avanti"
  },
  backward: {
    "id": "gui.robotPath.cards.backward",
    "defaultMessage": "Indietro"
  },
  left: {
    "id": "gui.robotPath.cards.left",
    "defaultMessage": "Gira a sinistra"
  },
  right: {
    "id": "gui.robotPath.cards.right",
    "defaultMessage": "Gira a destra"
  },
  pickup: {
    "id": "gui.robotPath.cards.pickup",
    "defaultMessage": "Raccogli il rifiuto"
  },
  deposit: {
    "id": "gui.robotPath.cards.deposit",
    "defaultMessage": "Deposita il rifiuto"
  },
  remove: {
    "id": "gui.robotPath.cards.remove",
    "defaultMessage": "Rimuovi: {move}"
  },
  run: {
    "id": "gui.robotPath.cards.runHelp",
    "defaultMessage": "Esegui le mosse della sequenza."
  },
  reset: {
    "id": "gui.robotPath.cards.resetGameHelp",
    "defaultMessage": "Torna al primo quadro e azzera sequenza, punti e tentativi."
  }
});
const movementAngles = {
  forward: 0,
  backward: 180,
  left: -90,
  right: 90
};
const actionPaths = {
  pickup: 'M9 19h12v7H9zM15 15V4m-5 5 5-5 5 5',
  deposit: 'M9 19h12v7H9zM15 4v11m-5-5 5 5 5-5'
};
const move = (intl, command) => intl.formatMessage(messages[command]);
const Card = _ref => {
  let {
    command,
    intl,
    onClick,
    removable,
    disabled
  } = _ref;
  const label = move(intl, command);
  const title = removable ? intl.formatMessage(messages.remove, {
    move: label
  }) : label;
  const action = command === 'pickup' || command === 'deposit';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: "".concat((_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3___default().controlButton), " ").concat(_robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].card, " ").concat(action && !removable ? _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].actionCard : ''),
    "aria-label": title,
    title: title,
    disabled: disabled,
    onClick: onClick
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("svg", {
    viewBox: "0 0 30 30",
    className: action ? undefined : _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].movementIcon,
    "aria-hidden": "true"
  }, action ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    d: actionPaths[command],
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    d: "M15 2.5 28 15.5h-6.5V24h-13V15.5H2zM8.5 26.5h13m-13 2.5h13",
    transform: "translate(0 -0.75) rotate(".concat(movementAngles[command], " 15 15.75)"),
    fill: "white",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("g", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("circle", {
    cx: "12",
    cy: "13",
    r: "1.3",
    fill: "currentColor"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("circle", {
    cx: "18",
    cy: "13",
    r: "1.3",
    fill: "currentColor"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("path", {
    d: "M12 16q3 3.4 6 0",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.2",
    strokeLinecap: "round"
  })))), action && !removable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, label));
};
Card.propTypes = {
  command: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  removable: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  disabled: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool)
};
const Cards = _ref2 => {
  let {
    intl,
    recycling,
    steps,
    busy,
    canReset,
    onAdd,
    onRemove,
    onRun,
    onReset
  } = _ref2;
  const choices = recycling ? [...Object.keys(movementAngles), ...Object.keys(actionPaths)] : Object.keys(movementAngles);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].cardPlan
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].cardPalette
  }, choices.map(command => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Card, {
    key: command,
    command: command,
    intl: intl,
    disabled: busy,
    onClick: () => onAdd(command)
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: "".concat((_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3___default().controlButton), " ").concat(_robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].run),
    title: intl.formatMessage(messages.run),
    disabled: busy || !steps.length,
    onClick: onRun
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.cards.go",
    defaultMessage: "VAI"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_4__["default"].sequence,
    "aria-label": intl.formatMessage({
      id: 'gui.robotPath.cards.sequence',
      defaultMessage: 'Sequenza delle mosse'
    })
  }, steps.map(_ref3 => {
    let {
      id,
      command
    } = _ref3;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Card, {
      key: id,
      command: command,
      intl: intl,
      removable: true,
      disabled: busy,
      onClick: () => onRemove(id, move(intl, command))
    });
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_3___default().controlButton),
    disabled: busy || !canReset,
    title: intl.formatMessage(messages.reset),
    onClick: onReset
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.cards.resetGame",
    defaultMessage: "Reset gioco"
  })));
};
Cards.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  recycling: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool).isRequired,
  steps: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().array).isRequired,
  busy: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool).isRequired,
  canReset: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool).isRequired,
  onAdd: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  onRemove: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  onRun: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  onReset: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Cards);

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/extension.js":
/*!*****************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/extension.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RobotPathExtension),
/* harmony export */   robotPathId: () => (/* binding */ robotPathId),
/* harmony export */   robotPathManufacturer: () => (/* binding */ robotPathManufacturer),
/* harmony export */   robotPathTitle: () => (/* binding */ robotPathTitle),
/* harmony export */   robotPathUpdated: () => (/* binding */ robotPathUpdated)
/* harmony export */ });
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! format-message */ "format-message");
/* harmony import */ var format_message__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(format_message__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./game */ "./src/edu/activities/Coding/PercorsiDelRobot/game.js");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../lib/sardu-block-game-events */ "../../../../lib/sardu-block-game-events");
/* harmony import */ var _lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_2__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }



const robotPathId = 'sarduBlockRobotPath';
const robotPathUpdated = 'SARDU_BLOCK_ROBOT_PATH_UPDATED';
const robotPathTitle = {
  id: 'gui.robotPath.title',
  defaultMessage: 'Percorsi del robot'
};
const robotPathManufacturer = 'Davide Costa';
class RobotPathExtension {
  constructor(runtime) {
    this.runtime = runtime;
    this.programs = new WeakMap();
    this.resultsByMode = new Map();
    this.view = null;
    runtime.on('PROJECT_STOP_ALL', () => {
      this.programs = new WeakMap();
      this.publish(null);
    });
  }
  getInfo() {
    return {
      id: robotPathId,
      name: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
        id: 'sarduBlockRobotPath.name',
        default: 'Percorsi del robot'
      }),
      manufacturer: robotPathManufacturer,
      blocks: [{
        opcode: 'start',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.start',
          default: 'prepara percorso [LEVEL]'
        }),
        arguments: {
          LEVEL: {
            type: 'number',
            defaultValue: 1,
            menu: 'levels'
          }
        }
      }, {
        opcode: 'forward',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.forward',
          default: 'Vai avanti'
        })
      }, {
        opcode: 'backward',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.backward',
          default: 'Vai indietro'
        })
      }, {
        opcode: 'left',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.left',
          default: 'Gira a sinistra'
        })
      }, {
        opcode: 'right',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.right',
          default: 'Gira a destra'
        })
      }, {
        opcode: 'collect',
        blockType: 'command',
        hideFromPalette: true,
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.collect',
          default: 'Prendi il premio'
        })
      }, {
        opcode: 'startRecycling',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.startRecycling',
          default: 'prepara raccolta differenziata [LEVEL]'
        }),
        arguments: {
          LEVEL: {
            type: 'number',
            defaultValue: 1,
            menu: 'recyclingLevels'
          }
        }
      }, {
        opcode: 'pickup',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.pickup',
          default: 'Raccogli il rifiuto'
        })
      }, {
        opcode: 'deposit',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.deposit',
          default: 'Deposita il rifiuto'
        })
      }, {
        opcode: 'go',
        blockType: 'command',
        text: format_message__WEBPACK_IMPORTED_MODULE_0___default()({
          id: 'sarduBlockRobotPath.go',
          default: 'VAI'
        })
      }],
      menus: {
        levels: {
          items: 'listStandardLevels'
        },
        recyclingLevels: {
          items: 'listRecyclingLevels'
        }
      }
    };
  }
  publish(view) {
    this.view = view;
    this.runtime.emit(robotPathUpdated, view);
  }
  resetGame() {
    this.programs = new WeakMap();
    this.resultsByMode.clear();
    this.publish(null);
  }
  start(_ref, _ref2) {
    let {
      LEVEL
    } = _ref;
    let {
      thread
    } = _ref2;
    return this.prepare('Standard', LEVEL, thread);
  }
  startRecycling(_ref3, _ref4) {
    let {
      LEVEL
    } = _ref3;
    let {
      thread
    } = _ref4;
    return this.prepare('RaccoltaDifferenziata', LEVEL, thread);
  }
  listStandardLevels() {
    return (0,_game__WEBPACK_IMPORTED_MODULE_1__.robotLevelsFor)(this.runtime, 'Standard').map(level => String(level.id));
  }
  listRecyclingLevels() {
    return (0,_game__WEBPACK_IMPORTED_MODULE_1__.robotLevelsFor)(this.runtime, 'RaccoltaDifferenziata').map(level => String(level.id));
  }
  prepare(mode, id, thread) {
    const programs = this.programs;
    const begin = () => {
      if (programs !== this.programs) return;
      const levels = (0,_game__WEBPACK_IMPORTED_MODULE_1__.robotLevelsFor)(this.runtime, mode);
      const level = levels.find(item => item.id === Number(id)) || levels[0];
      programs.set(thread, {
        level,
        commands: []
      });
    };
    const pending = (0,_game__WEBPACK_IMPORTED_MODULE_1__.prepareRobotLevels)(this.runtime, mode);
    return pending ? pending.then(begin) : begin();
  }
  queue(thread, command) {
    if (!this.programs.has(thread)) {
      const pending = this.start({
        LEVEL: 1
      }, {
        thread
      });
      if (pending) return pending.then(() => {
        var _this$programs$get;
        return (_this$programs$get = this.programs.get(thread)) === null || _this$programs$get === void 0 ? void 0 : _this$programs$get.commands.push(command);
      });
    }
    this.programs.get(thread).commands.push(command);
  }
  forward(args, _ref5) {
    let {
      thread
    } = _ref5;
    return this.queue(thread, 'forward');
  }
  backward(args, _ref6) {
    let {
      thread
    } = _ref6;
    return this.queue(thread, 'backward');
  }
  left(args, _ref7) {
    let {
      thread
    } = _ref7;
    return this.queue(thread, 'left');
  }
  right(args, _ref8) {
    let {
      thread
    } = _ref8;
    return this.queue(thread, 'right');
  }
  collect(args, _ref9) {
    let {
      thread
    } = _ref9;
    return this.queue(thread, 'collect');
  }
  pickup(args, _ref10) {
    let {
      thread
    } = _ref10;
    return this.queue(thread, 'pickup');
  }
  deposit(args, _ref11) {
    let {
      thread
    } = _ref11;
    return this.queue(thread, 'deposit');
  }
  go(args, _ref12) {
    let {
      thread
    } = _ref12;
    const program = this.programs.get(thread);
    if (!program) return;
    this.programs.delete(thread);
    const {
      level
    } = program;
    const result = (0,_game__WEBPACK_IMPORTED_MODULE_1__.runRobotPath)(level, program.commands);
    const results = this.resultsByMode.get(level.mode) || new Map();
    const previous = results.get(level.id);
    results.set(level.id, {
      points: Math.max((previous === null || previous === void 0 ? void 0 : previous.points) || 0, result.points),
      attempts: ((previous === null || previous === void 0 ? void 0 : previous.attempts) || 0) + 1
    });
    this.resultsByMode.set(level.mode, results);
    this.publish(_objectSpread({
      level
    }, result));
    this.runtime.emit(_lib_sardu_block_game_events__WEBPACK_IMPORTED_MODULE_2__.gameStarted, robotPathId);
  }
}

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/game.js":
/*!************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/game.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MAX_ROBOT_PATH_PRIZES: () => (/* binding */ MAX_ROBOT_PATH_PRIZES),
/* harmony export */   parseRobotPathLevels: () => (/* binding */ parseRobotPathLevels),
/* harmony export */   prepareRobotLevels: () => (/* binding */ prepareRobotLevels),
/* harmony export */   robotInitialFrame: () => (/* binding */ robotInitialFrame),
/* harmony export */   robotLevelsFor: () => (/* binding */ robotLevelsFor),
/* harmony export */   robotPathBins: () => (/* binding */ robotPathBins),
/* harmony export */   robotPathFiles: () => (/* binding */ robotPathFiles),
/* harmony export */   robotPathLevels: () => (/* binding */ robotPathLevels),
/* harmony export */   robotPathModes: () => (/* binding */ robotPathModes),
/* harmony export */   robotRecyclingLevels: () => (/* binding */ robotRecyclingLevels),
/* harmony export */   runRobotPath: () => (/* binding */ runRobotPath),
/* harmony export */   setRobotPathLevels: () => (/* binding */ setRobotPathLevels)
/* harmony export */ });
/* harmony import */ var _Standard_livelli_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Standard/livelli.json */ "./src/edu/activities/Coding/PercorsiDelRobot/Standard/livelli.json");
/* harmony import */ var _RaccoltaDifferenziata_livelli_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./RaccoltaDifferenziata/livelli.json */ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/livelli.json");
/* harmony import */ var _rifiuti_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./rifiuti.json */ "./src/edu/activities/Coding/PercorsiDelRobot/rifiuti.json");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../preferences */ "../../../preferences");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_preferences__WEBPACK_IMPORTED_MODULE_3__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }




const directions = [[0, 1],
// North: row numbers increase upwards.
[1, 0], [0, -1], [-1, 0]];
const commands = {
  forward: {
    distance: 1,
    turn: 0
  },
  backward: {
    distance: -1,
    turn: 0
  },
  left: {
    distance: 0,
    turn: -1
  },
  right: {
    distance: 0,
    turn: 1
  }
};
const boardSize = {
  columns: 6,
  rows: 6
};
const MAX_ROBOT_PATH_PRIZES = 4;
const headingByDirection = {
  alto: 0,
  destra: 1,
  basso: 2,
  sinistra: 3
};
const columnOrigin = 'A'.charCodeAt(0);
const robotPathBins = _rifiuti_json__WEBPACK_IMPORTED_MODULE_2__;
const robotPathModes = {
  Standard: _Standard_livelli_json__WEBPACK_IMPORTED_MODULE_0__,
  RaccoltaDifferenziata: _RaccoltaDifferenziata_livelli_json__WEBPACK_IMPORTED_MODULE_1__
};
const robotPathFiles = Object.fromEntries(Object.keys(robotPathModes).map(mode => [mode, (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.eduFileAccess)({
  game: 'PercorsiDelRobot',
  mode,
  document: 'livelli.json'
})]));
const cellValid = cell => typeof cell === 'string' && /^[A-F][1-6]$/.test(cell);
const nextPose = (level, _ref, command) => {
  let {
    cell,
    heading
  } = _ref;
  const {
    distance,
    turn
  } = commands[command];
  const direction = (heading + turn + directions.length) % directions.length;
  const [columnStep, rowStep] = directions[direction];
  const column = cell.charCodeAt(0) - columnOrigin + columnStep * distance;
  const row = Number(cell.slice(1)) + rowStep * distance;
  if (column < 0 || column >= level.columns || row < 1 || row > level.rows) return null;
  return {
    cell: "".concat(String.fromCharCode(columnOrigin + column)).concat(row),
    heading: direction
  };
};
const minimumMoves = (level, targets, delivery) => {
  const queue = [{
    cell: level.start,
    heading: level.heading,
    remaining: targets,
    moves: 0
  }];
  const seen = new Set();
  for (let index = 0; index < queue.length; index++) {
    const state = queue[index];
    const remaining = state.remaining.filter(target => target !== state.cell);
    const key = "".concat(state.cell, "/").concat(state.heading, "/").concat(remaining.join(','));
    if (seen.has(key)) continue;
    if (!remaining.length && (!delivery || state.cell === delivery)) return state.moves;
    seen.add(key);
    for (const command of Object.keys(commands)) {
      const pose = nextPose(level, state, command);
      if (pose && !level.obstacles.includes(pose.cell)) queue.push(_objectSpread(_objectSpread({}, pose), {}, {
        remaining,
        moves: state.moves + 1
      }));
    }
  }
  throw new Error('Obiettivo irraggiungibile');
};
const parseRobotPathLevels = (mode, document) => {
  if (!document || document.versione !== 1 || !Array.isArray(document.livelli) || !document.livelli.length || !Object.prototype.hasOwnProperty.call(robotPathModes, mode)) throw new Error('livelli.json');
  const ids = new Set();
  return document.livelli.map(_ref2 => {
    let {
      id,
      difficolta,
      partenza,
      casellePremio,
      rifiuto,
      ostacoli = [],
      tipiOstacoli = {}
    } = _ref2;
    const start = partenza === null || partenza === void 0 ? void 0 : partenza.casella;
    const heading = headingByDirection[partenza === null || partenza === void 0 ? void 0 : partenza.direzione];
    const prizes = mode === 'Standard' ? casellePremio : [];
    const bin = mode === 'RaccoltaDifferenziata' && _rifiuti_json__WEBPACK_IMPORTED_MODULE_2__.find(item => item.oggetti.includes(rifiuto === null || rifiuto === void 0 ? void 0 : rifiuto.oggetto));
    if (!Number.isSafeInteger(id) || id < 1 || ids.has(id) || !Number.isSafeInteger(difficolta) || difficolta < 1 || !cellValid(start) || !Number.isInteger(heading) || !Array.isArray(ostacoli) || !ostacoli.every(cellValid) || ostacoli.includes(start) || !Array.isArray(prizes) || prizes.length > MAX_ROBOT_PATH_PRIZES || !prizes.every(cellValid) || new Set(prizes).size !== prizes.length || (mode === 'Standard' ? !prizes.length : !bin || !cellValid(rifiuto === null || rifiuto === void 0 ? void 0 : rifiuto.casella))) {
      throw new Error('Livello non valido');
    }
    ids.add(id);
    const waste = bin ? _objectSpread(_objectSpread({}, rifiuto), {}, {
      bin: bin.cestino
    }) : null;
    if (!tipiOstacoli || typeof tipiOstacoli !== 'object' || Array.isArray(tipiOstacoli) || Object.entries(tipiOstacoli).some(_ref3 => {
      let [cell, type] = _ref3;
      return !ostacoli.includes(cell) || !['muro', 'masso'].includes(type);
    })) {
      throw new Error("Invalid obstacle artwork in level ".concat(id));
    }
    const level = _objectSpread(_objectSpread({}, boardSize), {}, {
      mode,
      id,
      difficulty: difficolta,
      start,
      heading,
      prizes,
      waste,
      obstacles: ostacoli,
      obstacleTypes: tipiOstacoli
    });
    return _objectSpread(_objectSpread({}, level), {}, {
      minimumMoves: minimumMoves(level, waste ? [waste.casella] : prizes, waste && "".concat(waste.bin, "6"))
    });
  });
};
const robotPathLevels = parseRobotPathLevels('Standard', _Standard_livelli_json__WEBPACK_IMPORTED_MODULE_0__);
const robotRecyclingLevels = parseRobotPathLevels('RaccoltaDifferenziata', _RaccoltaDifferenziata_livelli_json__WEBPACK_IMPORTED_MODULE_1__);
const configuredLevels = new WeakMap();
const preferenceReads = new WeakMap();
const setRobotPathLevels = (runtime, mode, document) => {
  const parsed = parseRobotPathLevels(mode, document);
  configuredLevels.set(runtime, _objectSpread(_objectSpread({}, configuredLevels.get(runtime)), {}, {
    [mode]: parsed
  }));
  return parsed;
};
const robotLevelsFor = (runtime, mode) => {
  var _configuredLevels$get;
  return ((_configuredLevels$get = configuredLevels.get(runtime)) === null || _configuredLevels$get === void 0 ? void 0 : _configuredLevels$get[mode]) || (mode === 'RaccoltaDifferenziata' ? robotRecyclingLevels : robotPathLevels);
};
const prepareRobotLevels = (runtime, mode) => {
  var _configuredLevels$get2;
  if ((_configuredLevels$get2 = configuredLevels.get(runtime)) !== null && _configuredLevels$get2 !== void 0 && _configuredLevels$get2[mode] || !robotPathFiles[mode].available()) return null;
  if (!preferenceReads.has(runtime)) preferenceReads.set(runtime, new Map());
  const reads = preferenceReads.get(runtime);
  if (!reads.has(mode)) {
    reads.set(mode, robotPathFiles[mode].read('data').then(text => {
      var _configuredLevels$get3;
      if (text !== null && !((_configuredLevels$get3 = configuredLevels.get(runtime)) !== null && _configuredLevels$get3 !== void 0 && _configuredLevels$get3[mode])) setRobotPathLevels(runtime, mode, (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.parseEduJson)(text));
    }).catch(() => undefined).finally(() => reads.set(mode, null)));
  }
  return reads.get(mode);
};
const robotInitialFrame = level => ({
  cell: level.start,
  heading: level.heading,
  prizes: level.prizes,
  waste: level.waste,
  carried: null,
  deposited: null
});

// Frames include the initial pose so every replay starts from the same state.
const runRobotPath = (level, program) => {
  let frame = robotInitialFrame(level);
  if (!level.waste) frame = _objectSpread(_objectSpread({}, frame), {}, {
    prizes: frame.prizes.filter(prize => prize !== frame.cell)
  });
  let moves = 0;
  const frames = [frame];
  const reached = () => {
    const extraMoves = moves - level.minimumMoves;
    const points = extraMoves === 0 ? 5 : extraMoves === 1 ? 3 : 1;
    return {
      frames,
      moves,
      outcome: 'reached',
      points
    };
  };
  if (!level.waste && !frame.prizes.length) return reached();
  for (const command of program) {
    var _level$obstacles;
    if (command === 'pickup') {
      var _frame$waste;
      if (((_frame$waste = frame.waste) === null || _frame$waste === void 0 ? void 0 : _frame$waste.casella) === frame.cell) frame = _objectSpread(_objectSpread({}, frame), {}, {
        waste: null,
        carried: frame.waste
      });
      frames.push(frame);
      continue;
    }
    if (command === 'deposit') {
      if (!frame.carried || frame.cell[1] !== '6' || frame.cell[0] === 'F') continue;
      if (frame.cell[0] !== frame.carried.bin) return {
        frames,
        moves,
        outcome: 'wrongBin',
        points: 0
      };
      frames.push(_objectSpread(_objectSpread({}, frame), {}, {
        deposited: frame.carried,
        carried: null
      }));
      return reached();
    }
    if (!Object.prototype.hasOwnProperty.call(commands, command)) {
      continue;
    }
    moves++;
    const pose = nextPose(level, frame, command);
    if (!pose) return {
      frames,
      moves,
      outcome: 'outsideGrid',
      points: 0
    };
    if ((_level$obstacles = level.obstacles) !== null && _level$obstacles !== void 0 && _level$obstacles.includes(pose.cell)) return {
      frames,
      moves,
      outcome: 'obstacle',
      points: 0
    };
    frame = _objectSpread(_objectSpread(_objectSpread({}, frame), pose), {}, {
      prizes: frame.prizes.filter(prize => prize !== pose.cell)
    });
    frames.push(frame);
    if (!level.waste && !frame.prizes.length) return reached();
  }
  return {
    frames,
    moves,
    outcome: 'missed',
    points: 0
  };
};

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/level-editor.jsx":
/*!*********************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/level-editor.jsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   readRobotRules: () => (/* binding */ readRobotRules)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../preferences */ "../../../preferences");
/* harmony import */ var _preferences__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_preferences__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./game */ "./src/edu/activities/Coding/PercorsiDelRobot/game.js");
/* harmony import */ var _board_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./board.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/board.jsx");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../components/arduino-code-panel/arduino-code-panel.css */ "../../../../components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./robot-path-game.css */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }








const directions = ['alto', 'destra', 'basso', 'sinistra'];
const fileMessages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  save: {
    "id": "gui.robotPath.files.save",
    "defaultMessage": "Salva"
  },
  load: {
    "id": "gui.robotPath.files.load",
    "defaultMessage": "Carica"
  },
  import: {
    "id": "gui.robotPath.files.import",
    "defaultMessage": "Carica da file"
  },
  folder: {
    "id": "gui.robotPath.files.folder",
    "defaultMessage": "Apri cartella"
  }
});
const rulesPath = mode => "./edu/Coding/PercorsiDelRobot/".concat(mode, "/Regole.txt");
const readRobotRules = mode => (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.readEduRules)(_game__WEBPACK_IMPORTED_MODULE_4__.robotPathFiles[mode], rulesPath(mode));
const LevelEditor = _ref => {
  let {
    mode,
    runtime,
    onLevels
  } = _ref;
  const files = _game__WEBPACK_IMPORTED_MODULE_4__.robotPathFiles[mode];
  const standard = _game__WEBPACK_IMPORTED_MODULE_4__.robotPathModes[mode];
  const recycling = mode === 'RaccoltaDifferenziata';
  const [personal, setPersonal] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [document, setDocument] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(standard);
  const [source, setSource] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('standard');
  const [draft, setDraft] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(standard.livelli[0]);
  const [tool, setTool] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('start');
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [message, setMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _files$read;
    let mounted = true;
    (_files$read = files.read('data')) === null || _files$read === void 0 || _files$read.then(text => {
      if (!mounted || text === null) return;
      const parsed = (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.parseEduJson)(text);
      (0,_game__WEBPACK_IMPORTED_MODULE_4__.parseRobotPathLevels)(mode, parsed);
      setPersonal(parsed);
    }).catch(() => {
      if (mounted) setMessage('error');
    });
    return () => {
      mounted = false;
    };
  }, [files, mode]);
  const perform = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function* (action) {
      setBusy(true);
      setMessage(null);
      try {
        yield action();
      } catch (_unused) {
        setMessage('error');
      } finally {
        setBusy(false);
      }
    });
    return function perform(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  const open = (name, data) => {
    setSource(name);
    setDocument(data);
    setDraft(data.livelli[0]);
  };
  const load = () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    const text = yield files.read('data');
    const data = text === null ? standard : (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.parseEduJson)(text);
    const levels = (0,_game__WEBPACK_IMPORTED_MODULE_4__.setRobotPathLevels)(runtime, mode, data);
    setPersonal(text === null ? null : data);
    open(text === null ? 'standard' : 'personal', data);
    onLevels(levels);
    setMessage('loaded');
  }));
  const importFile = () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    const text = yield files.importFile();
    if (text === null) return;
    const data = (0,_preferences__WEBPACK_IMPORTED_MODULE_3__.parseEduJson)(text);
    (0,_game__WEBPACK_IMPORTED_MODULE_4__.parseRobotPathLevels)(mode, data);
    open('imported', data);
  }));
  const save = event => {
    event.preventDefault();
    perform(/*#__PURE__*/_asyncToGenerator(function* () {
      const levels = document.livelli.slice();
      const position = levels.findIndex(level => level.id === draft.id);
      levels[position < 0 ? levels.length : position] = draft;
      const updated = {
        versione: 1,
        livelli: levels
      };
      (0,_game__WEBPACK_IMPORTED_MODULE_4__.parseRobotPathLevels)(mode, updated);
      yield files.save((0,_preferences__WEBPACK_IMPORTED_MODULE_3__.serializeEduJson)(updated));
      const loaded = (0,_game__WEBPACK_IMPORTED_MODULE_4__.setRobotPathLevels)(runtime, mode, updated);
      setPersonal(updated);
      setDocument(updated);
      setSource('personal');
      onLevels(loaded);
      setMessage('saved');
    }));
  };
  const newLevel = () => {
    const id = Math.max(...document.livelli.map(level => level.id)) + 1;
    setDraft(_objectSpread(_objectSpread({
      id,
      difficolta: 1,
      partenza: {
        casella: 'A1',
        direzione: 'alto'
      }
    }, recycling ? {
      rifiuto: {
        casella: 'A2',
        oggetto: _game__WEBPACK_IMPORTED_MODULE_4__.robotPathBins[0].oggetti[0]
      }
    } : {
      casellePremio: ['A2']
    }), {}, {
      ostacoli: []
    }));
  };
  const toggleCell = (list, cell) => list.includes(cell) ? list.filter(value => value !== cell) : [...list, cell];
  const chooseCell = cell => {
    if (busy) return;
    if (tool === 'start') setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      partenza: _objectSpread(_objectSpread({}, draft.partenza), {}, {
        casella: cell
      })
    }));
    if (tool === 'prize') {
      const prizes = toggleCell(draft.casellePremio || [], cell);
      if (prizes.length <= _game__WEBPACK_IMPORTED_MODULE_4__.MAX_ROBOT_PATH_PRIZES) setDraft(_objectSpread(_objectSpread({}, draft), {}, {
        casellePremio: prizes
      }));
    }
    if (tool === 'waste') setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      rifiuto: _objectSpread(_objectSpread({}, draft.rifiuto), {}, {
        casella: cell
      })
    }));
    if (tool === 'muro' || tool === 'masso') {
      const ostacoli = draft.ostacoli || [];
      const tipiOstacoli = _objectSpread({}, draft.tipiOstacoli);
      if (ostacoli.includes(cell) && (tipiOstacoli[cell] || 'muro') === tool) {
        delete tipiOstacoli[cell];
        setDraft(_objectSpread(_objectSpread({}, draft), {}, {
          tipiOstacoli,
          ostacoli: ostacoli.filter(value => value !== cell)
        }));
      } else {
        tipiOstacoli[cell] = tool;
        setDraft(_objectSpread(_objectSpread({}, draft), {}, {
          tipiOstacoli,
          ostacoli: ostacoli.includes(cell) ? ostacoli : [...ostacoli, cell]
        }));
      }
    }
  };
  const pose = {
    cell: draft.partenza.casella,
    heading: directions.indexOf(draft.partenza.direzione),
    prizes: draft.casellePremio || [],
    waste: draft.rifiuto
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("form", {
    onSubmit: save
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].controls
  }, (personal || source === 'imported') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.fileSource",
    defaultMessage: "File da aprire"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: source,
    disabled: busy,
    onChange: event => {
      const name = event.target.value;
      open(name, name === 'personal' ? personal : standard);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "standard"
  }, "Standard"), personal && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "personal"
  }, "Personalizzato"), source === 'imported' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "imported"
  }, "File importato"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.editLevel",
    defaultMessage: "Livello da modificare"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: draft.id,
    disabled: busy,
    onChange: event => setDraft(document.livelli.find(level => level.id === Number(event.target.value)))
  }, document.livelli.map(level => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    key: level.id,
    value: level.id
  }, level.id)), !document.livelli.some(level => level.id === draft.id) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: draft.id
  }, draft.id))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
    disabled: busy,
    onClick: newLevel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.newLevel",
    defaultMessage: "Nuovo livello"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.difficulty",
    defaultMessage: "Difficolt\xE0"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: "number",
    min: "1",
    step: "1",
    size: "3",
    required: true,
    disabled: busy,
    value: draft.difficolta,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      difficolta: event.target.valueAsNumber || ''
    }))
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.heading",
    defaultMessage: "Direzione iniziale"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    disabled: busy,
    value: draft.partenza.direzione,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      partenza: _objectSpread(_objectSpread({}, draft.partenza), {}, {
        direzione: event.target.value
      })
    }))
  }, directions.map(direction => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    key: direction
  }, direction)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.cellTool",
    defaultMessage: "Cosa vuoi mettere nella casella?"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: tool,
    disabled: busy,
    onChange: event => setTool(event.target.value)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "start"
  }, "Robot"), recycling ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "waste"
  }, "Rifiuto") : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "prize"
  }, "Premio"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "muro"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.wall",
    defaultMessage: "Muro"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: "masso"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.rock",
    defaultMessage: "Masso"
  })))), recycling && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.waste",
    defaultMessage: "Rifiuto"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    value: draft.rifiuto.oggetto,
    disabled: busy,
    onChange: event => setDraft(_objectSpread(_objectSpread({}, draft), {}, {
      rifiuto: _objectSpread(_objectSpread({}, draft.rifiuto), {}, {
        oggetto: event.target.value
      })
    }))
  }, _game__WEBPACK_IMPORTED_MODULE_4__.robotPathBins.map(bin => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("optgroup", {
    key: bin.cestino,
    label: bin.nome
  }, bin.oggetti.map(object => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    key: object,
    value: object
  }, object.replace(/-/g, ' ')))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_board_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    level: {
      id: draft.id,
      mode,
      obstacles: draft.ostacoli,
      obstacleTypes: draft.tipiOstacoli
    },
    pose: pose,
    onCell: chooseCell
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_7__["default"].controls
  }, [['save', null], ['load', load], ['import', importFile], ['folder', () => perform(/*#__PURE__*/_asyncToGenerator(function* () {
    return files.openDirectory(yield readRobotRules(mode));
  }))]].map(_ref7 => {
    let [id, action] = _ref7;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
      key: id,
      type: action ? 'button' : 'submit',
      className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().controlButton),
      disabled: busy,
      onClick: action || undefined
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, fileMessages[id]));
  })), message === 'error' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.fileError",
    defaultMessage: "Controlla il file e che tutti gli obiettivi siano raggiungibili."
  })), message && message !== 'error' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "status"
  }, message === 'saved' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.levelsSaved",
    defaultMessage: "Livelli salvati."
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.levelsLoaded",
    defaultMessage: "Livelli caricati."
  })));
};
LevelEditor.propTypes = {
  mode: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired,
  runtime: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired,
  onLevels: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LevelEditor);

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-example.jsx":
/*!***************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/robot-path-example.jsx ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RobotPathExample)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "prop-types");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "react-intl");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_intl__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _board__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./board */ "./src/edu/activities/Coding/PercorsiDelRobot/board.jsx");
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./game */ "./src/edu/activities/Coding/PercorsiDelRobot/game.js");
/* harmony import */ var _robot_path_game_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./robot-path-game.css */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");






const standard = {
  id: 1,
  difficolta: 1,
  partenza: {
    casella: 'A1',
    direzione: 'alto'
  },
  casellePremio: ['B2']
};
const recycling = {
  id: 1,
  difficolta: 1,
  partenza: {
    casella: 'C2',
    direzione: 'alto'
  },
  rifiuto: {
    casella: 'C4',
    oggetto: 'scatola-cartone'
  }
};
function RobotPathExample(_ref) {
  let {
    mode
  } = _ref;
  const demo = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const isRecycling = mode === 'RaccoltaDifferenziata';
    const [level] = (0,_game__WEBPACK_IMPORTED_MODULE_4__.parseRobotPathLevels)(mode, {
      versione: 1,
      livelli: [isRecycling ? recycling : standard]
    });
    const moves = isRecycling ? ['forward', 'forward', 'pickup', 'forward', 'forward', 'deposit'] : ['forward', 'right', 'forward'];
    return {
      level,
      frames: (0,_game__WEBPACK_IMPORTED_MODULE_4__.runRobotPath)(level, moves).frames
    };
  }, [mode]);
  const [step, setStep] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (step >= demo.frames.length - 1) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 550);
    return () => clearTimeout(timer);
  }, [demo, step]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_5__["default"].exampleBoard
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_board__WEBPACK_IMPORTED_MODULE_3__["default"], {
    level: demo.level,
    pose: demo.frames[step],
    caption: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
      id: "gui.robotPath.exampleCaption",
      defaultMessage: "Simulazione"
    })
  }));
}
RobotPathExample.propTypes = {
  mode: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired
};

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.jsx":
/*!************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.jsx ***!
  \************************************************************************/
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
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../lib/sardu-block-dialogs */ "../../../../lib/sardu-block-dialogs");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../components/arduino-code-panel/arduino-code-panel.css */ "../../../../components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/PercorsiDelRobot/extension.js");
/* harmony import */ var _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../edu-outcome.jsx */ "../../../edu-outcome.jsx");
/* harmony import */ var _edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../edu-rules-example.jsx */ "../../../edu-rules-example.jsx");
/* harmony import */ var _edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _robot_path_example_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./robot-path-example.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-example.jsx");
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./game */ "./src/edu/activities/Coding/PercorsiDelRobot/game.js");
/* harmony import */ var _sequence__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./sequence */ "./src/edu/activities/Coding/PercorsiDelRobot/sequence.js");
/* harmony import */ var _board_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./board.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/board.jsx");
/* harmony import */ var _cards_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./cards.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/cards.jsx");
/* harmony import */ var _level_editor_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./level-editor.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/level-editor.jsx");
/* harmony import */ var _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./robot-path-game.css */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }















const standard = 'Standard';
const recyclingMode = 'RaccoltaDifferenziata';
const replayStepMs = 450;
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  mode: {
    "id": "gui.robotPath.mode",
    "defaultMessage": "Modalit\xE0"
  },
  level: {
    "id": "gui.robotPath.preview",
    "defaultMessage": "Livello"
  },
  modeHelp: {
    "id": "gui.robotPath.modeHelp",
    "defaultMessage": "Scegli il tipo di sfida."
  },
  levelHelp: {
    "id": "gui.robotPath.levelHelp",
    "defaultMessage": "Scegli il livello da mostrare sulla griglia."
  },
  rulesHelp: {
    "id": "gui.robotPath.rulesHelp",
    "defaultMessage": "Mostra le istruzioni della modalit\xE0 scelta."
  },
  standard: {
    "id": "gui.robotPath.standard",
    "defaultMessage": "Standard"
  },
  recycling: {
    "id": "gui.robotPath.recycling",
    "defaultMessage": "Raccolta differenziata"
  },
  remove: {
    "id": "gui.robotPath.remove",
    "defaultMessage": "Vuoi rimuovere \xAB{move}\xBB dalla sequenza?"
  },
  reset: {
    "id": "gui.robotPath.reset",
    "defaultMessage": "Vuoi cancellare tutta la sequenza?"
  },
  resetGame: {
    "id": "gui.robotPath.resetGame",
    "defaultMessage": "Vuoi azzerare sequenza, punteggi, tentativi e progressi del gioco?"
  },
  advanced: {
    "id": "gui.robotPath.advanced",
    "defaultMessage": "Avanzate"
  },
  advancedHelp: {
    "id": "gui.robotPath.advancedHelp",
    "defaultMessage": "Apri le opzioni per gestire i livelli."
  },
  advancedPrompt: {
    "id": "gui.robotPath.advancedPrompt",
    "defaultMessage": "Gestisci i livelli della modalit\xE0 scelta."
  },
  cancel: {
    "id": "gui.robotPath.cancelAdvanced",
    "defaultMessage": "Annulla"
  },
  edit: {
    "id": "gui.robotPath.editLevels",
    "defaultMessage": "Modifica livelli"
  },
  back: {
    "id": "gui.robotPath.backToGame",
    "defaultMessage": "Torna al gioco"
  },
  retryHelp: {
    "id": "gui.robotPath.retryHelp",
    "defaultMessage": "Torna alla partenza e conserva le carte."
  }
});
const outcomes = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  missed: {
    "id": "gui.robotPath.missed",
    "defaultMessage": "Obiettivo non completato."
  },
  outsideGrid: {
    "id": "gui.robotPath.outsideGrid",
    "defaultMessage": "Il robot ha tentato di uscire dalla griglia."
  },
  obstacle: {
    "id": "gui.robotPath.obstacle",
    "defaultMessage": "Il robot ha incontrato un ostacolo."
  },
  wrongBin: {
    "id": "gui.robotPath.wrongBin",
    "defaultMessage": "Il cestino \xE8 sbagliato. Il robot tiene il rifiuto."
  }
});
const preview = level => ({
  level,
  frames: [(0,_game__WEBPACK_IMPORTED_MODULE_9__.robotInitialFrame)(level)]
});
const RobotPathGame = _ref => {
  var _vm$sarduBlockNativeE;
  let {
    intl,
    vm
  } = _ref;
  const {
    runtime
  } = vm;
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(standard);
  const [levels, setLevels] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => (0,_game__WEBPACK_IMPORTED_MODULE_9__.robotLevelsFor)(runtime, standard));
  const [run, setRun] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => ({
    key: 0,
    view: preview(levels[0])
  }));
  const [step, setStep] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [rules, setRules] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [rulesError, setRulesError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [editing, setEditing] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [reading, setReading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [steps, setSteps] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [busy, setBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [writeError, setWriteError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [previousResult, setPreviousResult] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const lock = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const boardArea = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const root = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const advancedButton = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const {
    level,
    frames,
    outcome
  } = run.view;
  const finished = step >= frames.length - 1;
  const result = finished && outcome ? run.view : previousResult;
  const pose = frames[Math.min(step, frames.length - 1)];
  const extension = (_vm$sarduBlockNativeE = vm.sarduBlockNativeExtensions) === null || _vm$sarduBlockNativeE === void 0 ? void 0 : _vm$sarduBlockNativeE.robotPath;
  const results = extension === null || extension === void 0 ? void 0 : extension.resultsByMode.get(mode);
  const levelIndex = levels.findIndex(item => item.id === level.id);
  const next = levels[levelIndex + 1] || levels.find(item => {
    var _results$get;
    return !((results === null || results === void 0 || (_results$get = results.get(item.id)) === null || _results$get === void 0 ? void 0 : _results$get.points) > 0);
  });
  const completed = outcome === 'reached' && levelIndex === levels.length - 1 && !next;
  const finalPoints = completed ? levels.reduce((sum, item) => sum + results.get(item.id).points, 0) : null;
  const finalAttempts = completed && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("small", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.finalAttempts",
    defaultMessage: "{attempts, plural, one {# tentativo} other {# tentativi}}",
    values: {
      attempts: levels.reduce((sum, item) => sum + results.get(item.id).attempts, 0)
    }
  }));
  const fmt = (message, values) => intl.formatMessage(message, values);
  const show = nextLevel => {
    setStep(0);
    setRun(previous => ({
      key: previous.key + 1,
      view: preview(nextLevel)
    }));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    var _vm$sarduBlockNativeE2;
    const update = view => {
      if (view) {
        setMode(view.level.mode);
        setLevels((0,_game__WEBPACK_IMPORTED_MODULE_9__.robotLevelsFor)(runtime, view.level.mode));
        setEditing(false);
        setPreviousResult(null);
        setStep(0);
        setRun(previous => ({
          key: previous.key + 1,
          view
        }));
      } else {
        setStep(0);
        setRun(previous => ({
          key: previous.key + 1,
          view: preview(previous.view.level)
        }));
      }
    };
    runtime.on(_extension__WEBPACK_IMPORTED_MODULE_5__.robotPathUpdated, update);
    const extension = (_vm$sarduBlockNativeE2 = vm.sarduBlockNativeExtensions) === null || _vm$sarduBlockNativeE2 === void 0 ? void 0 : _vm$sarduBlockNativeE2.robotPath;
    if (extension !== null && extension !== void 0 && extension.view) update(extension.view);
    return () => runtime.removeListener(_extension__WEBPACK_IMPORTED_MODULE_5__.robotPathUpdated, update);
  }, [runtime, vm]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (finished) return undefined;
    const timer = setTimeout(() => setStep(step + 1), replayStepMs);
    return () => clearTimeout(timer);
  }, [step, finished, run.key]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    let mounted = true;
    const pending = (0,_game__WEBPACK_IMPORTED_MODULE_9__.prepareRobotLevels)(runtime, mode);
    if (pending) pending.then(() => {
      if (!mounted) return;
      const configured = (0,_game__WEBPACK_IMPORTED_MODULE_9__.robotLevelsFor)(runtime, mode);
      setLevels(configured);
      setRun(previous => previous.view.outcome ? previous : {
        key: previous.key + 1,
        view: preview(configured.find(item => item.id === previous.view.level.id) || configured[0])
      });
    });
    return () => {
      mounted = false;
    };
  }, [runtime, mode]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const element = root.current;
    const board = boardArea.current;
    const table = board === null || board === void 0 ? void 0 : board.querySelector('table');
    const panel = element === null || element === void 0 ? void 0 : element.closest('section[aria-label]');
    if (!element || !table || !panel || editing) return undefined;
    const measure = () => {
      var _table$tBodies$, _table$rows, _table$tFoot, _table$caption;
      const panelBox = panel.getBoundingClientRect();
      const top = element.getBoundingClientRect().top - panelBox.top + panel.scrollTop;
      const available = panel.clientHeight - top - parseFloat(getComputedStyle(panel).paddingBottom);
      const room = element.clientWidth;
      const grid = (_table$tBodies$ = table.tBodies[0]) === null || _table$tBodies$ === void 0 ? void 0 : _table$tBodies$.getBoundingClientRect();
      if (!grid || available <= 0 || !room) return;
      element.style.setProperty('--edu-board-footer', "".concat(table.getBoundingClientRect().bottom - grid.bottom, "px"));
      const computed = getComputedStyle(table);
      const ruler = ((_table$rows = table.rows[table.tHead ? table.tHead.rows.length : 0]) === null || _table$rows === void 0 || (_table$rows = _table$rows.cells[0]) === null || _table$rows === void 0 ? void 0 : _table$rows.getBoundingClientRect().width) || 0;
      const footer = ((_table$tFoot = table.tFoot) === null || _table$tFoot === void 0 ? void 0 : _table$tFoot.getBoundingClientRect().height) || 0;
      const caption = ((_table$caption = table.caption) === null || _table$caption === void 0 ? void 0 : _table$caption.getBoundingClientRect().height) || 0;
      const labels = table.tHead ? Math.max(...Array.from(table.tHead.querySelectorAll(".".concat(_robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].binName)), item => item.getBoundingClientRect().height)) : 0;
      const before = parseFloat(getComputedStyle(panel).fontSize);
      const requiredSide = Math.min(before * 16, room / 4);
      const height = (available - footer - caption - labels - before / 2) / (table.tHead ? 6.8 : 6);
      const width = (room - ruler - 2 * requiredSide) / 6;
      const cell = Math.max(before * 2.25, Math.floor(Math.min(height, width)));
      if (parseFloat(computed.getPropertyValue('--grid-cell')) !== cell) element.style.setProperty('--edu-board-cell', "".concat(cell, "px"));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [editing, mode]);
  const updateProgram = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(function (next) {
      let play = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      let nextLevel = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : level;
      return function* () {
        if (lock.current) return false;
        lock.current = true;
        setBusy(true);
        setWriteError(false);
        try {
          const block = yield (0,_sequence__WEBPACK_IMPORTED_MODULE_10__.writeSequence)(vm, nextLevel.mode, nextLevel.id, next.map(card => card.command));
          setSteps(next);
          if (play) (0,_sequence__WEBPACK_IMPORTED_MODULE_10__.playSequence)(vm, block);
          return true;
        } catch (error) {
          setWriteError(true);
          console.error('SARDU-Block Edu sequence:', error);
          return false;
        } finally {
          lock.current = false;
          setBusy(false);
        }
      }();
    });
    return function updateProgram(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  const changeLevel = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(function (nextLevel) {
      let nextSteps = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : steps;
      return function* () {
        if (steps.length && !(yield updateProgram(nextSteps, false, nextLevel))) return false;
        setMode(nextLevel.mode);
        setPreviousResult(null);
        show(nextLevel);
        return true;
      }();
    });
    return function changeLevel(_x2) {
      return _ref3.apply(this, arguments);
    };
  }();
  const toggleRules = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(function* () {
      if (rules !== null) {
        setRules(null);
        return;
      }
      setReading(true);
      setRulesError(false);
      try {
        setRules(yield (0,_level_editor_jsx__WEBPACK_IMPORTED_MODULE_13__.readRobotRules)(mode));
      } catch (_unused) {
        setRulesError(true);
      } finally {
        setReading(false);
      }
    });
    return function toggleRules() {
      return _ref4.apply(this, arguments);
    };
  }();
  const openAdvanced = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(function* () {
      const answer = yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__.requestDialogButtons)(fmt(messages.advancedPrompt), {
        title: fmt(messages.advanced),
        buttons: [fmt(messages.cancel), fmt(editing ? messages.back : messages.edit)],
        cancelId: 0,
        defaultId: 0
      });
      if (answer === 1) setEditing(!editing);
    });
    return function openAdvanced() {
      return _ref5.apply(this, arguments);
    };
  }();
  const advanced = _game__WEBPACK_IMPORTED_MODULE_9__.robotPathFiles[mode].available() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    ref: advancedButton,
    className: "".concat((_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4___default().controlButton), " ").concat(_robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].advanced),
    title: fmt(messages.advancedHelp),
    onClick: openAdvanced
  }, fmt(messages.advanced));
  const retry = () => {
    setPreviousResult(run.view);
    show(level);
  };
  const advance = () => {
    if (!next) return;
    (0,_sequence__WEBPACK_IMPORTED_MODULE_10__.releaseSequence)(vm);
    setSteps([]);
    setPreviousResult(null);
    show(next);
  };
  const fullBinIndex = pose.deposited ? _game__WEBPACK_IMPORTED_MODULE_9__.robotPathBins.findIndex(bin => bin.cestino === pose.deposited.bin) : -1;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    ref: root,
    className: editing ? _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].editingLayout : _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].gameLayout
  }, editing ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, advanced, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_level_editor_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], {
    key: mode,
    mode: mode,
    runtime: runtime,
    onLevels: updated => {
      setLevels(updated);
      show(updated.find(item => item.id === level.id) || updated[0]);
    }
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].playControls
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].controls
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    "aria-label": fmt(messages.mode),
    title: fmt(messages.modeHelp),
    value: mode,
    disabled: reading || busy,
    onChange: (/*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(function* (event) {
        const next = event.target.value;
        const options = (0,_game__WEBPACK_IMPORTED_MODULE_9__.robotLevelsFor)(runtime, next);
        const incompatible = next === standard && steps.some(card => card.command === 'pickup' || card.command === 'deposit');
        if (incompatible) {
          if (!(yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__.confirmAction)(fmt(messages.reset)))) return;
        }
        if (!(yield changeLevel(options[0], incompatible ? [] : steps))) return;
        setLevels(options);
        setRules(null);
        setRulesError(false);
      });
      return function (_x3) {
        return _ref6.apply(this, arguments);
      };
    }())
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: standard
  }, fmt(messages.standard)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    value: recyclingMode
  }, fmt(messages.recycling))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", null, fmt(messages.level), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("select", {
    title: fmt(messages.levelHelp),
    value: level.id,
    disabled: busy,
    onChange: event => {
      const selected = levels.find(item => item.id === Number(event.target.value));
      if (selected) changeLevel(selected);
    }
  }, levels.map(item => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("option", {
    key: item.id,
    value: item.id
  }, item.id)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4___default().controlButton),
    disabled: reading,
    title: fmt(messages.rulesHelp),
    "aria-expanded": rules !== null,
    onClick: toggleRules
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.rules",
    defaultMessage: "Regole"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].instructions
  }, mode === standard ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.standardGoal",
    defaultMessage: "Guida il robot fino alla stella per prendere il premio."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.standardSequence",
    defaultMessage: "Prepara la sequenza con le carte, poi premi \xABVAI\xBB."
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.recyclingGoal",
    defaultMessage: "Raccogli il rifiuto e portalo al cestino giusto."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.recyclingSequence",
    defaultMessage: "Prepara la sequenza con le carte, poi premi \xABVAI\xBB."
  })))), rules !== null && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("aside", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].rulesText
  }, rules), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((_edu_rules_example_jsx__WEBPACK_IMPORTED_MODULE_7___default()), {
    key: mode
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_robot_path_example_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
    mode: mode
  }))), rulesError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.rulesError",
    defaultMessage: "Impossibile aprire le regole."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_cards_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
    intl: intl,
    recycling: mode === recyclingMode,
    steps: steps,
    busy: busy || !finished,
    canReset: steps.length > 0 || Boolean(extension === null || extension === void 0 ? void 0 : extension.resultsByMode.size) || levelIndex > 0,
    onAdd: command => updateProgram([...steps, {
      id: crypto.randomUUID(),
      command
    }]),
    onRemove: (/*#__PURE__*/function () {
      var _ref7 = _asyncToGenerator(function* (id, move) {
        if (yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__.confirmAction)(fmt(messages.remove, {
          move
        }))) {
          updateProgram(steps.filter(card => card.id !== id));
        }
      });
      return function (_x4, _x5) {
        return _ref7.apply(this, arguments);
      };
    }()),
    onReset: /*#__PURE__*/_asyncToGenerator(function* () {
      if (!(yield (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_3__.confirmAction)(fmt(messages.resetGame)))) return;
      if (steps.length && !(yield updateProgram([]))) return;
      extension === null || extension === void 0 || extension.resetGame();
      setPreviousResult(null);
      show(levels[0]);
    }),
    onRun: () => updateProgram(steps, true)
  }), writeError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.sequenceError",
    defaultMessage: "Impossibile aggiornare la sequenza in Codice."
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].boardArea,
    ref: boardArea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_board_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    level: level,
    pose: pose,
    finished: finished && outcome === 'reached'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].resultArea
  }, result && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    role: "status",
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].result
  }, finished && completed ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].points
  }, finalPoints), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.finalScoreLabel",
    defaultMessage: "Punteggio finale"
  }), ' · ', finalAttempts)) : result.points > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].points,
    "aria-label": intl.formatMessage({
      id: 'gui.robotPath.points',
      defaultMessage: 'Punti: {points}'
    }, {
      points: result.points
    })
  }, result.points), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, fmt(_edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_6__.eduPraise[result.points])), result.outcome !== 'reached' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, fmt(outcomes[result.outcome])), finished && outcome === 'reached' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].successScene
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_board_jsx__WEBPACK_IMPORTED_MODULE_11__.Robot, null), fullBinIndex >= 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_board_jsx__WEBPACK_IMPORTED_MODULE_11__.Bin, {
    bin: _game__WEBPACK_IMPORTED_MODULE_9__.robotPathBins[fullBinIndex],
    index: fullBinIndex,
    deposited: pose.deposited
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.moves",
    defaultMessage: "Mosse: {moves} \xB7 Minimo: {minimum}",
    values: {
      moves: result.moves,
      minimum: result.level.minimumMoves
    }
  })), outcome && finished && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: _robot_path_game_css__WEBPACK_IMPORTED_MODULE_14__["default"].controls
  }, (outcome !== 'reached' || result.moves > result.level.minimumMoves) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4___default().controlButton),
    title: fmt(messages.retryHelp),
    onClick: retry
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.retry",
    defaultMessage: "Riprova"
  })), outcome === 'reached' && !completed && next && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("button", {
    type: "button",
    className: (_components_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_4___default().controlButton),
    onClick: advance
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.next",
    defaultMessage: "Vai avanti"
  })))), advanced), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((_edu_outcome_jsx__WEBPACK_IMPORTED_MODULE_6___default()), {
    resultKey: finished && outcome ? run.key : null,
    points: run.view.points,
    headline: completed && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
      id: "gui.robotPath.finalPraise",
      defaultMessage: "BRAVISSIMO"
    }),
    details: completed && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
      id: "gui.robotPath.completed",
      defaultMessage: "Percorso completato"
    }),
    onNext: !completed && outcome === 'reached' && next ? advance : undefined,
    onRetry: !completed && outcome && (outcome !== 'reached' || run.view.moves > level.minimumMoves) ? retry : undefined
  }, completed && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "gui.robotPath.finalScore",
    defaultMessage: "Punteggio finale: {points} punti",
    values: {
      points: finalPoints
    }
  }), ' · ', finalAttempts))));
};
RobotPathGame.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape.isRequired,
  vm: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    runtime: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired
  }).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(RobotPathGame));

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/sequence.js":
/*!****************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/sequence.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   playSequence: () => (/* binding */ playSequence),
/* harmony export */   prepareRobotPathProject: () => (/* binding */ prepareRobotPathProject),
/* harmony export */   releaseSequence: () => (/* binding */ releaseSequence),
/* harmony export */   writeSequence: () => (/* binding */ writeSequence)
/* harmony export */ });
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/PercorsiDelRobot/extension.js");
/* harmony import */ var _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../lib/sardu-block-script-overlap */ "../../../../lib/sardu-block-script-overlap");
/* harmony import */ var _lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__);
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


const programs = new WeakMap();
const namespace = "".concat(_extension__WEBPACK_IMPORTED_MODULE_0__.robotPathId, "_");
const ownsProgram = (target, program) => (program === null || program === void 0 ? void 0 : program.target) === target && program.blocks.every(_ref => {
  let {
    id,
    opcode,
    parent,
    next
  } = _ref;
  const block = target.blocks.getBlock(id);
  return block && block.opcode === opcode && block.parent === parent && block.next === next && (id === program.root || !block.topLevel) && Object.keys(block.inputs).length === 0;
}) && (_setup$fields$LEVEL => {
  const root = target.blocks.getBlock(program.root);
  const setup = target.blocks.getBlock(program.setup);
  return root.topLevel && String((_setup$fields$LEVEL = setup.fields.LEVEL) === null || _setup$fields$LEVEL === void 0 ? void 0 : _setup$fields$LEVEL.value) === String(program.level);
})();
function writeSequence(_x, _x2, _x3, _x4) {
  return _writeSequence.apply(this, arguments);
}
function _writeSequence() {
  _writeSequence = _asyncToGenerator(function (vm, mode, level, commands) {
    let starter = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;
    return function* () {
      const target = vm.editingTarget;
      if (!target) throw new Error('Nessuno sprite selezionato');
      if (!vm.extensionManager.isExtensionLoaded(_extension__WEBPACK_IMPORTED_MODULE_0__.robotPathId)) yield vm.extensionManager.loadExtensionURL(_extension__WEBPACK_IMPORTED_MODULE_0__.robotPathId);
      if (target !== vm.editingTarget) throw new Error('Lo sprite selezionato è cambiato');
      const previous = programs.get(vm);
      const replace = ownsProgram(target, previous);
      const create = starter || commands.length > 0;
      if (!create && !replace) return null;
      const original = replace && target.blocks.getBlock(previous.root);
      // Queued Blockly events may still refer to the replaced stack.
      const rootId = crypto.randomUUID();
      const recycling = mode === 'RaccoltaDifferenziata';
      const setupOpcode = namespace + (recycling ? 'startRecycling' : 'start');
      const opcodes = ['event_whenflagclicked', setupOpcode, ...commands.map(command => namespace + command)];
      if (commands.length) opcodes.push(namespace + 'go');
      const ids = [rootId, ...opcodes.slice(1).map(() => crypto.randomUUID())];
      if (create) {
        const doc = document.implementation.createDocument(null, 'block');
        const root = doc.documentElement;
        root.setAttribute('type', opcodes[0]);
        root.setAttribute('id', rootId);
        if ((original === null || original === void 0 ? void 0 : original.x) != null && Number.isFinite(Number(original.x))) {
          root.setAttribute('x', original.x);
        }
        if ((original === null || original === void 0 ? void 0 : original.y) != null && Number.isFinite(Number(original.y))) {
          root.setAttribute('y', original.y);
        }
        const field = doc.createElement('field');
        field.setAttribute('name', 'LEVEL');
        field.textContent = String(level);
        let parent = root;
        for (let i = 1; i < opcodes.length; i++) {
          const next = doc.createElement('next');
          const child = doc.createElement('block');
          child.setAttribute('type', opcodes[i]);
          child.setAttribute('id', ids[i]);
          if (i === 1) child.appendChild(field);
          next.appendChild(child);
          parent.appendChild(next);
          parent = child;
        }
        if (replace) vm.blockListener({
          type: 'delete',
          blockId: previous.root
        });
        vm.blockListener({
          type: 'create',
          blockId: rootId,
          xml: root
        });
        programs.set(vm, {
          target,
          root: rootId,
          setup: ids[1],
          level,
          blocks: ids.map((id, i) => ({
            id,
            opcode: opcodes[i],
            parent: ids[i - 1] || null,
            next: ids[i + 1] || null
          }))
        });
      } else {
        vm.blockListener({
          type: 'delete',
          blockId: previous.root
        });
        programs.delete(vm);
      }
      if (!replace && create) (0,_lib_sardu_block_script_overlap__WEBPACK_IMPORTED_MODULE_1__.queueScriptPlacement)(vm, rootId);
      vm.emitWorkspaceUpdate();
      return create ? rootId : null;
    }();
  });
  return _writeSequence.apply(this, arguments);
}
const prepareRobotPathProject = vm => writeSequence(vm, 'Standard', 1, [], true);
function playSequence(vm, root) {
  if (root) vm.runtime.toggleScript(root, {
    target: vm.editingTarget,
    stackClick: true
  });
}
function releaseSequence(vm) {
  const previous = programs.get(vm);
  if (ownsProgram(vm.editingTarget, previous)) {
    const root = previous.target.blocks.getBlock(previous.root);
    // Keep the completed program in Code without starting it alongside the next level.
    vm.blockListener({
      type: 'move',
      blockId: previous.setup,
      oldParentId: previous.root,
      newCoordinate: {
        x: Number(root.x) || 0,
        y: Number(root.y) || 0
      }
    });
    vm.blockListener({
      type: 'delete',
      blockId: previous.root
    });
    vm.emitWorkspaceUpdate();
  }
  programs.delete(vm);
}

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css":
/*!****************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css ***!
  \****************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(function(i){return i[1]});
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n/* layout contants from `layout-constants.js` */\r\n\r\n/* #E5F0FF */\r\n\r\n/* #E9F1FC */\r\n\r\n/* #D9E3F2 */\r\n\r\n/* 90% transparent version of motion-primary */\r\n\r\n/* #FFFFFF */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 25% transparent version of ui-white */\r\n\r\n/* 15% transparent version of black */\r\n\r\n/* #575E75 */\r\n\r\n/* #4C97FF */\r\n\r\n/* #3373CC */\r\n\r\n/* #FF661A */\r\n\r\n/* #E64D00 */\r\n\r\n/* #CF63CF */\r\n\r\n/* #BD42BD */\r\n\r\n/* #FFAB19 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0B8E69 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #FFB366 */\r\n\r\n/* #FF8C1A */\r\n\r\n/* #0FBD8C */\r\n\r\n/* #0B8E69 */\r\n\r\n/* 35% transparent version of extensions-primary */\r\n\r\n/* opaque version of extensions-transparent, on white bg */\r\n\r\n/* lighter than motion-primary */\r\n\r\n.robot-path-game_gameLayout_TRP1x {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) -webkit-max-content minmax(0, 1fr);\n    grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr);\n    gap: var(--sardu-block-layout-inset, 0.5rem);\n}\r\n\r\n.robot-path-game_playControls_vvFWh, .robot-path-game_boardArea_j6AXg, .robot-path-game_resultArea_JPKq0 {\n    min-width: 0;\n}\r\n\r\n.robot-path-game_board_7WdC0 {\n    --grid-cell: var(--edu-board-cell, 4.65rem);\n    --coordinate-width: clamp(1.3rem, 3vw, 2.4rem);\n    --grid-line: 0.0625rem;\n    table-layout: fixed;\n    width: calc(6 * var(--grid-cell) + var(--coordinate-width));\n    max-width: 100%;\n    margin-inline: auto;\n    border-collapse: collapse;\n    text-align: center;\n    color: #172534;\n}\r\n\r\n.robot-path-game_board_7WdC0 caption {\n    caption-side: bottom;\n    -webkit-margin-before: 0.3rem;\n            margin-block-start: 0.3rem;\n    font-weight: bold;\n}\r\n\r\n.robot-path-game_coordinateColumn_32wDy {\n    width: var(--coordinate-width);\n}\r\n\r\n.robot-path-game_gridColumn_rpnN4 {\n    width: var(--grid-cell);\n}\r\n\r\n.robot-path-game_board_7WdC0 tbody td {\n    border: var(--grid-line) solid currentColor;\n    background: #fff;\n    box-sizing: border-box;\n    padding: 0;\n    height: var(--grid-cell);\n    vertical-align: middle;\n}\r\n\r\n.robot-path-game_board_7WdC0 tbody th, .robot-path-game_board_7WdC0 tfoot th {\n    font-size: clamp(0.95rem, 2vh, 1.5rem);\n    font-weight: bold;\n}\r\n\r\n.robot-path-game_board_7WdC0 tfoot th {\n    -webkit-padding-before: 0.2rem;\n            padding-block-start: 0.2rem;\n}\r\n\r\n.robot-path-game_board_7WdC0 thead th {\n    font-weight: normal;\n    vertical-align: bottom;\n    padding: 0;\n}\r\n\r\n.robot-path-game_bin_k7DPB {\n    position: relative;\n    margin-inline: auto;\n    width: 83%;\n    aspect-ratio: 280.4 / 270;\n    isolation: isolate;\n}\r\n\r\n.robot-path-game_closedBin_RpoEs, .robot-path-game_openBin_sxT4z, .robot-path-game_binLid_sqVd1 {\n    display: block;\n    position: absolute;\n    inset: 0;\n    overflow: hidden;\n}\r\n\r\n.robot-path-game_bin_k7DPB img, .robot-path-game_waste_Cytat img {\n    display: block;\n    position: absolute;\n    width: 500%;\n    max-width: none;\n    height: auto;\n    pointer-events: none;\n}\r\n\r\n.robot-path-game_bin_k7DPB > span > img {\n    top: -181.48%;\n    transform: translateX(calc(var(--bin-index) * -20%));\n}\r\n\r\n.robot-path-game_openBin_sxT4z {\n    -webkit-clip-path: inset(27% 0 0 0);\n            clip-path: inset(27% 0 0 0);\n}\r\n\r\n.robot-path-game_binLid_sqVd1 {\n    -webkit-clip-path: inset(0 0 73% 0);\n            clip-path: inset(0 0 73% 0);\n    transform: rotate(38deg);\n    transform-origin: 78% 24%;\n}\r\n\r\n.robot-path-game_waste_Cytat {\n    display: inline-block;\n    position: relative;\n    inline-size: calc(100% - 0.5rem);\n    aspect-ratio: 1261 / 1247;\n    overflow: hidden;\n    vertical-align: middle;\n}\r\n\r\n.robot-path-game_bin_k7DPB .robot-path-game_waste_Cytat {\n    position: absolute;\n    inset: 0 auto auto 25%;\n    inline-size: 55%;\n}\r\n\r\n.robot-path-game_bin_k7DPB > .robot-path-game_waste_Cytat > img {\n    top: 0;\n}\r\n\r\n.robot-path-game_binName_SJPvr {\n    display: block;\n    font-size: clamp(0.52rem, 1vw, 0.7rem);\n    overflow-wrap: anywhere;\n}\r\n\r\n.robot-path-game_binName_SJPvr {\n    display: grid;\n    place-items: center;\n    color: #fff;\n    background: #263545;\n    min-block-size: 2lh;\n    padding: 0.1rem;\n    align-content: center;\n}\r\n\r\n.robot-path-game_robot_eAqWW {\n    position: relative;\n    display: inline-grid;\n    place-items: center;\n    inline-size: calc(100% - 0.5rem);\n    aspect-ratio: 1;\n    vertical-align: middle;\n    color: #003366;\n}\r\n\r\n.robot-path-game_robot_eAqWW svg, .robot-path-game_prize_E57GD svg {\n    width: 100%;\n    height: 100%;\n}\r\n\r\n.robot-path-game_carried_7Mrk\\+ {\n    position: absolute;\n    inset-inline-end: 0;\n    inset-block-end: 0;\n    inline-size: 40%;\n}\r\n\r\n.robot-path-game_carried_7Mrk\\+ .robot-path-game_waste_Cytat {\n    inline-size: 100%;\n}\r\n\r\n.robot-path-game_prize_E57GD {\n    color: #CCCC66;\n    display: inline-block;\n    vertical-align: middle;\n    inline-size: calc(100% - 0.5rem);\n    aspect-ratio: 1;\n}\r\n\r\n.robot-path-game_cellControl_8qyNO {\n    display: block;\n    inline-size: 100%;\n    block-size: calc(var(--grid-cell) - var(--grid-line));\n    border: 0;\n    padding: 0;\n    background: transparent;\n    color: inherit;\n    cursor: pointer;\n}\r\n\r\n.robot-path-game_cellControl_8qyNO:focus-visible {\n    outline: 0.125rem solid #0064c8;\n    outline-offset: -0.125rem;\n}\r\n\r\n.robot-path-game_controls_O4ymA {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.5rem;\n    margin-bottom: 0.5rem;\n}\r\n\r\n.robot-path-game_controls_O4ymA label {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n}\r\n\r\n.robot-path-game_controls_O4ymA select, .robot-path-game_controls_O4ymA > button {\n    box-sizing: border-box;\n    min-block-size: 2.25rem;\n    font: inherit;\n}\r\n\r\n.robot-path-game_controls_O4ymA > button {\n    flex: 0 1 auto;\n    width: auto;\n    min-width: min(8rem, 100%);\n    max-width: 100%;\n}\r\n\r\n.robot-path-game_instructions_kLEjQ {\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n    font-weight: bold;\n    line-height: 1.4;\n    margin-block: 0.85rem;\n}\r\n\r\n.robot-path-game_cardPlan_Xl5Wq {\n    --card-size: 5rem;\n    --card-gap: 0.5rem;\n}\r\n\r\n.robot-path-game_cardPalette_3FleL {\n    display: flex;\n    flex-wrap: wrap;\n    gap: var(--card-gap);\n    margin-block: 1.35rem 1rem;\n}\r\n\r\n.robot-path-game_cardPalette_3FleL > .robot-path-game_card_2ofa1, .robot-path-game_sequence_xzsm5 > .robot-path-game_card_2ofa1 {\n    position: relative;\n    display: inline-grid;\n    place-items: center;\n    inline-size: var(--card-size);\n    block-size: var(--card-size);\n    flex: 0 0 auto;\n    padding: 0.15rem;\n    margin: 0;\n}\r\n\r\n.robot-path-game_cardPalette_3FleL > .robot-path-game_actionCard_9ObGZ {\n    inline-size: calc(2 * var(--card-size) + var(--card-gap));\n    grid-template-rows: 1fr auto;\n    font-weight: bold;\n}\r\n\r\n.robot-path-game_card_2ofa1 svg {\n    width: 65%;\n    height: 65%;\n}\r\n\r\n.robot-path-game_card_2ofa1 .robot-path-game_movementIcon_B-rMZ {\n    width: 90%;\n    height: 90%;\n}\r\n\r\n.robot-path-game_actionCard_9ObGZ svg {\n    width: auto;\n    max-height: 2.2rem;\n}\r\n\r\n.robot-path-game_cardPlan_Xl5Wq > .robot-path-game_run_8VQIM {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    inline-size: calc(2 * var(--card-size) + var(--card-gap));\n    block-size: calc(var(--card-size) + 0.5rem);\n    font-size: 4.5rem;\n    line-height: 1;\n    font-weight: bold;\n}\r\n\r\n.robot-path-game_sequence_xzsm5 {\n    position: relative;\n    display: grid;\n    grid-template-columns: repeat(auto-fill, var(--card-size));\n    grid-auto-rows: var(--card-size);\n    gap: var(--card-gap);\n    align-content: start;\n    min-block-size: calc(2 * var(--card-size) + var(--card-gap));\n    margin-block: 2.25rem 0.85rem;\n}\r\n\r\n.robot-path-game_sequence_xzsm5::before, .robot-path-game_sequence_xzsm5::after {\n    content: \"\";\n    position: absolute;\n    inset-inline: 0;\n    block-size: var(--card-size);\n    box-sizing: border-box;\n    border: 1px solid currentColor;\n    border-radius: 0.2rem;\n    opacity: 0.38;\n    pointer-events: none;\n}\r\n\r\n.robot-path-game_sequence_xzsm5::before { inset-block-start: 0; }\r\n\r\n.robot-path-game_sequence_xzsm5::after { inset-block-start: calc(var(--card-size) + var(--card-gap)); }\r\n\r\n.robot-path-game_resultArea_JPKq0 {\n    display: flex;\n    align-items: flex-end;\n    flex-direction: column;\n    -webkit-padding-after: var(--edu-board-footer, 2.5rem);\n            padding-block-end: var(--edu-board-footer, 2.5rem);\n}\r\n\r\n.robot-path-game_result_bHrqt {\n    align-self: stretch;\n    container-type: inline-size;\n    -webkit-margin-after: 1rem;\n            margin-block-end: 1rem;\n    font-size: 1.3rem;\n    font-weight: bold;\n    text-align: center;\n}\r\n\r\n.robot-path-game_result_bHrqt p {\n    margin-block: 0.5rem;\n}\r\n\r\n.robot-path-game_points_mIWYz {\n    display: block;\n    font-size: min(var(--edu-board-cell, 4.65rem), 65cqi);\n    line-height: 1;\n    white-space: nowrap;\n}\r\n\r\n.robot-path-game_successScene_g6VJu {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    align-items: flex-end;\n    gap: 1rem;\n    max-width: 32rem;\n    margin-inline: auto;\n    color: #003366;\n}\r\n\r\n.robot-path-game_successScene_g6VJu svg {\n    display: block;\n    width: 100%;\n}\r\n\r\n.robot-path-game_successScene_g6VJu > svg {\n    grid-column: 2;\n}\r\n\r\n.robot-path-game_result_bHrqt > .robot-path-game_controls_O4ymA {\n    justify-content: center;\n}\r\n\r\n.robot-path-game_resultArea_JPKq0 > .robot-path-game_advanced_SFakL, .robot-path-game_editingLayout_3uuHT > .robot-path-game_advanced_SFakL {\n    -webkit-margin-before: auto;\n            margin-block-start: auto;\n    inline-size: auto;\n    flex: none;\n    font-size: 1.125rem;\n}\r\n\r\n.robot-path-game_rulesText_i2zPB {\n    white-space: pre-wrap;\n    -webkit-user-select: text;\n       -moz-user-select: text;\n        -ms-user-select: text;\n            user-select: text;\n}\r\n\r\n.robot-path-game_exampleBoard_pXbzA {\n    --edu-board-cell: 2rem;\n    margin-block: 0.75rem;\n}\n", ""]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"gameLayout": "robot-path-game_gameLayout_TRP1x",
	"playControls": "robot-path-game_playControls_vvFWh",
	"boardArea": "robot-path-game_boardArea_j6AXg",
	"resultArea": "robot-path-game_resultArea_JPKq0",
	"board": "robot-path-game_board_7WdC0",
	"coordinateColumn": "robot-path-game_coordinateColumn_32wDy",
	"gridColumn": "robot-path-game_gridColumn_rpnN4",
	"bin": "robot-path-game_bin_k7DPB",
	"closedBin": "robot-path-game_closedBin_RpoEs",
	"openBin": "robot-path-game_openBin_sxT4z",
	"binLid": "robot-path-game_binLid_sqVd1",
	"waste": "robot-path-game_waste_Cytat",
	"binName": "robot-path-game_binName_SJPvr",
	"robot": "robot-path-game_robot_eAqWW",
	"prize": "robot-path-game_prize_E57GD",
	"carried": "robot-path-game_carried_7Mrk+",
	"cellControl": "robot-path-game_cellControl_8qyNO",
	"controls": "robot-path-game_controls_O4ymA",
	"instructions": "robot-path-game_instructions_kLEjQ",
	"cardPlan": "robot-path-game_cardPlan_Xl5Wq",
	"cardPalette": "robot-path-game_cardPalette_3FleL",
	"card": "robot-path-game_card_2ofa1",
	"sequence": "robot-path-game_sequence_xzsm5",
	"actionCard": "robot-path-game_actionCard_9ObGZ",
	"movementIcon": "robot-path-game_movementIcon_B-rMZ",
	"run": "robot-path-game_run_8VQIM",
	"result": "robot-path-game_result_bHrqt",
	"points": "robot-path-game_points_mIWYz",
	"successScene": "robot-path-game_successScene_g6VJu",
	"advanced": "robot-path-game_advanced_SFakL",
	"editingLayout": "robot-path-game_editingLayout_3uuHT",
	"rulesText": "robot-path-game_rulesText_i2zPB",
	"exampleBoard": "robot-path-game_exampleBoard_pXbzA"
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

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css":
/*!************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css ***!
  \************************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./robot-path-game.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_robot_path_game_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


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

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/icon.png":
/*!*************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/icon.png ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "icon.png";

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/cestini.png":
/*!**************************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/cestini.png ***!
  \**************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/cestini.786a968a1bb481616756.png";

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/rifiuti.png":
/*!**************************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/rifiuti.png ***!
  \**************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/rifiuti.02e64ebd33fe9aec6eb6.png";

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/Standard/ostacoli.png":
/*!**************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/Standard/ostacoli.png ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "assets/ostacoli.04cbaf84621d55727736.png";

/***/ }),

/***/ "../../../../lib/sardu-block-dialogs":
/*!*******************************************!*\
  !*** external ["SarduEduHost","Dialogs"] ***!
  \*******************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["Dialogs"];

/***/ }),

/***/ "../../../../lib/sardu-block-game-events":
/*!**********************************************!*\
  !*** external ["SarduEduHost","GameEvents"] ***!
  \**********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["GameEvents"];

/***/ }),

/***/ "../../../edu-outcome.jsx":
/*!*******************************************!*\
  !*** external ["SarduEduHost","Outcome"] ***!
  \*******************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["Outcome"];

/***/ }),

/***/ "../../../preferences":
/*!***********************************************!*\
  !*** external ["SarduEduHost","Preferences"] ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["Preferences"];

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

/***/ "../../../edu-rules-example.jsx":
/*!************************************************!*\
  !*** external ["SarduEduHost","RulesExample"] ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["RulesExample"];

/***/ }),

/***/ "../../../../lib/sardu-block-script-overlap":
/*!***************************************************!*\
  !*** external ["SarduEduHost","ScriptPlacement"] ***!
  \***************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["ScriptPlacement"];

/***/ }),

/***/ "../../../../components/arduino-code-panel/arduino-code-panel.css":
/*!*************************************************!*\
  !*** external ["SarduEduHost","controlStyles"] ***!
  \*************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["controlStyles"];

/***/ }),

/***/ "format-message":
/*!*************************************************!*\
  !*** external ["SarduEduHost","formatMessage"] ***!
  \*************************************************/
/***/ ((module) => {

"use strict";
module.exports = window["SarduEduHost"]["formatMessage"];

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/livelli.json":
/*!***************************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/RaccoltaDifferenziata/livelli.json ***!
  \***************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"livelli":[{"id":1,"difficolta":1,"partenza":{"casella":"A1","direzione":"alto"},"rifiuto":{"casella":"A3","oggetto":"torsolo"}},{"id":2,"difficolta":1,"partenza":{"casella":"B1","direzione":"alto"},"rifiuto":{"casella":"B3","oggetto":"bottiglia-plastica"}},{"id":3,"difficolta":1,"partenza":{"casella":"C1","direzione":"alto"},"rifiuto":{"casella":"C3","oggetto":"giornale"}},{"id":4,"difficolta":2,"partenza":{"casella":"C1","direzione":"alto"},"rifiuto":{"casella":"D3","oggetto":"barattolo-vetro"}},{"id":5,"difficolta":2,"partenza":{"casella":"F1","direzione":"alto"},"rifiuto":{"casella":"F3","oggetto":"spugna"}}]}');

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/Standard/livelli.json":
/*!**************************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/Standard/livelli.json ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"livelli":[{"id":1,"difficolta":1,"partenza":{"casella":"D1","direzione":"alto"},"casellePremio":["D4"]},{"id":2,"difficolta":1,"partenza":{"casella":"A4","direzione":"destra"},"casellePremio":["E4"]},{"id":3,"difficolta":2,"partenza":{"casella":"D1","direzione":"alto"},"casellePremio":["E4"]},{"id":4,"difficolta":1,"partenza":{"casella":"C5","direzione":"basso"},"casellePremio":["E3"]},{"id":5,"difficolta":1,"partenza":{"casella":"F3","direzione":"alto"},"casellePremio":["B3"]},{"id":6,"difficolta":1,"partenza":{"casella":"A2","direzione":"alto"},"casellePremio":["F5"]},{"id":7,"difficolta":1,"partenza":{"casella":"A5","direzione":"sinistra"},"casellePremio":["D3"]},{"id":8,"difficolta":1,"partenza":{"casella":"D1","direzione":"alto"},"casellePremio":["D4","F4"]},{"id":9,"difficolta":1,"partenza":{"casella":"D4","direzione":"destra"},"casellePremio":["E2","E4"]},{"id":10,"difficolta":1,"partenza":{"casella":"E4","direzione":"alto"},"casellePremio":["D6","B5","C3"]},{"id":11,"difficolta":1,"partenza":{"casella":"C5","direzione":"basso"},"casellePremio":["C3","A4","E4"]},{"id":12,"difficolta":1,"partenza":{"casella":"D2","direzione":"alto"},"casellePremio":["C3","C4","D4","D3"]},{"id":13,"difficolta":1,"partenza":{"casella":"D3","direzione":"alto"},"casellePremio":["F3"],"ostacoli":["E3"]},{"id":14,"difficolta":1,"partenza":{"casella":"C5","direzione":"sinistra"},"casellePremio":["D3"],"ostacoli":["C4","D4"]},{"id":15,"difficolta":1,"partenza":{"casella":"B3","direzione":"alto"},"casellePremio":["C5"],"ostacoli":["B4","C3"]},{"id":16,"difficolta":1,"partenza":{"casella":"C3","direzione":"alto"},"casellePremio":["E2","E4"],"ostacoli":["D3"]},{"id":17,"difficolta":1,"partenza":{"casella":"D6","direzione":"basso"},"casellePremio":["F2"],"ostacoli":["E5","F4","D3","E2"]},{"id":18,"difficolta":1,"partenza":{"casella":"E6","direzione":"destra"},"casellePremio":["C2"],"ostacoli":["D6","C5","E4","D3"]},{"id":19,"difficolta":1,"partenza":{"casella":"D4","direzione":"alto"},"casellePremio":["A3"]},{"id":20,"difficolta":1,"partenza":{"casella":"E4","direzione":"destra"},"casellePremio":["D4","D1","B1"]},{"id":21,"difficolta":1,"partenza":{"casella":"F5","direzione":"basso"},"casellePremio":["F2","C3"]},{"id":22,"difficolta":1,"partenza":{"casella":"D2","direzione":"alto"},"casellePremio":["D6"],"ostacoli":["D4"]},{"id":23,"difficolta":1,"partenza":{"casella":"D4","direzione":"sinistra"},"casellePremio":["C2","A3","A5"],"ostacoli":["A4","D3","B2","A1"]},{"id":24,"difficolta":1,"partenza":{"casella":"E6","direzione":"destra"},"casellePremio":["B6","B1","E1"],"ostacoli":["B4"]}]}');

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/manifest.json":
/*!******************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/manifest.json ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"versione":1,"id":"sarduBlockRobotPath","serviceKey":"robotPath","order":20,"catalogOrder":20,"title":{"id":"gui.robotPath.title","defaultMessage":"Percorsi del robot"},"description":{"id":"gui.extension.robotPath.description","defaultMessage":"Programma il robot con i blocchi e guidalo fino al premio."},"manufacturer":"Davide Costa","icon":"icon.png"}');

/***/ }),

/***/ "./src/edu/activities/Coding/PercorsiDelRobot/rifiuti.json":
/*!*****************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/rifiuti.json ***!
  \*****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('[{"cestino":"A","nome":"Umido e organico","colore":"marrone","oggetti":["torsolo","buccia-banana","buccia-arancia","gusci-uovo","scarti-fragole"]},{"cestino":"B","nome":"Plastica","colore":"giallo","oggetti":["bottiglia-plastica","vasetto-yogurt","flacone-shampoo","vaschetta-plastica","flacone-detersivo"]},{"cestino":"C","nome":"Carta e cartone","colore":"blu","oggetti":["giornale","scatola-cartone","sacchetto-carta","tubo-cartone","busta-lettera"]},{"cestino":"D","nome":"Vetro e metallo","colore":"verde","oggetti":["bottiglia-vetro","scatoletta","barattolo-vetro","lattina","flacone-vetro"]},{"cestino":"E","nome":"Misto secco","colore":"grigio","oggetti":["spugna","sacchetto-rifiuti","mascherina","spazzolino","candela"]}]');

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
/*!*****************************************************************!*\
  !*** ./src/edu/activities/Coding/PercorsiDelRobot/activity.jsx ***!
  \*****************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _robot_path_game_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./robot-path-game.jsx */ "./src/edu/activities/Coding/PercorsiDelRobot/robot-path-game.jsx");
/* harmony import */ var _extension__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./extension */ "./src/edu/activities/Coding/PercorsiDelRobot/extension.js");
/* harmony import */ var _icon_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icon.png */ "./src/edu/activities/Coding/PercorsiDelRobot/icon.png");
/* harmony import */ var _manifest_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./manifest.json */ "./src/edu/activities/Coding/PercorsiDelRobot/manifest.json");
/* harmony import */ var _sequence__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sequence */ "./src/edu/activities/Coding/PercorsiDelRobot/sequence.js");





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  View: _robot_path_game_jsx__WEBPACK_IMPORTED_MODULE_0__["default"],
  Extension: _extension__WEBPACK_IMPORTED_MODULE_1__["default"],
  prepareProject: _sequence__WEBPACK_IMPORTED_MODULE_4__.prepareRobotPathProject,
  title: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.title,
  description: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.description,
  iconURL: _icon_png__WEBPACK_IMPORTED_MODULE_2__,
  manufacturer: _manifest_json__WEBPACK_IMPORTED_MODULE_3__.manufacturer
});
})();

window.SarduEduActivity = __webpack_exports__;
/******/ })()
;
"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["src_lib_sardu-block-alvik-contract_js"],{

/***/ "./src/lib/sardu-block-alvik-contract.js":
/*!***********************************************!*\
  !*** ./src/lib/sardu-block-alvik-contract.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   alvikBooleanReading: () => (/* binding */ alvikBooleanReading),
/* harmony export */   alvikDirections: () => (/* binding */ alvikDirections),
/* harmony export */   alvikMenuIndex: () => (/* binding */ alvikMenuIndex),
/* harmony export */   alvikMenus: () => (/* binding */ menus),
/* harmony export */   alvikMessages: () => (/* binding */ alvikMessages),
/* harmony export */   alvikReaderMenus: () => (/* binding */ alvikReaderMenus),
/* harmony export */   alvikReading: () => (/* binding */ alvikReading),
/* harmony export */   alvikTextReadings: () => (/* binding */ alvikTextReadings),
/* harmony export */   createAlvikFormatter: () => (/* binding */ createAlvikFormatter)
/* harmony export */ });
/* harmony import */ var _open_modules_firmware_alvik_protocol_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../open-modules/firmware/alvik/protocol.json */ "./open-modules/firmware/alvik/protocol.json");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const alvikMessages = {
  distance: ['Alvik distance [DIRECTION] (cm)', 'distanza Alvik [DIRECTION] (cm)'],
  distanceHelp: ['Reads the onboard distance sensor in the selected direction.', 'Legge il sensore di distanza integrato nella direzione selezionata.'],
  wheels: ['Alvik wheels left [LEFT] right [RIGHT] rpm', 'ruote Alvik sinistra [LEFT] destra [RIGHT] giri/min'],
  wheelsHelp: ['Sets wheel speed from −70 to 70 revolutions per minute.', 'Imposta la velocità delle ruote da −70 a 70 giri al minuto.'],
  wheelsPercent: ['Alvik wheels left [LEFT]% right [RIGHT]%', 'ruote Alvik sinistra [LEFT]% destra [RIGHT]%'],
  wheelsPercentHelp: ['Sets each wheel from −100% to 100% of the 70 rpm limit.', 'Imposta ciascuna ruota da −100% a 100% del limite di 70 giri/min.'],
  resetEncoder: ['reset Alvik encoder [SIDE]', 'reset encoder Alvik [SIDE]'],
  resetEncoderHelp: ['Sets the selected wheel position to zero without moving the wheel.', 'Azzera la posizione della ruota selezionata senza muoverla.'],
  stop: ['stop Alvik', 'ferma Alvik'],
  stopHelp: ['Sets both wheel speeds to zero.', 'Imposta a zero la velocità di entrambe le ruote.'],
  left: ['left', 'sinistra'],
  centerLeft: ['center-left', 'centro-sinistra'],
  center: ['center', 'centro'],
  centerRight: ['center-right', 'centro-destra'],
  right: ['right', 'destra'],
  red: ['red', 'rosso'],
  green: ['green', 'verde'],
  blue: ['blue', 'blu'],
  yellow: ['yellow', 'giallo'],
  magenta: ['magenta', 'magenta'],
  cyan: ['cyan', 'ciano'],
  white: ['white', 'bianco'],
  off: ['off', 'spento'],
  on: ['on', 'acceso'],
  x: ['X', 'X'],
  y: ['Y', 'Y'],
  z: ['Z', 'Z'],
  roll: ['roll', 'rollio'],
  pitch: ['pitch', 'beccheggio'],
  yaw: ['yaw', 'imbardata'],
  ok: ['OK', 'OK'],
  cancel: ['cancel', 'annulla'],
  up: ['up', 'su'],
  down: ['down', 'giù'],
  top: ['top', 'alto'],
  bottom: ['bottom', 'basso'],
  a: ['A', 'A'],
  b: ['B', 'B'],
  heading: ['heading (°)', 'direzione (°)'],
  linear: ['linear (cm/s)', 'lineare (cm/s)'],
  angular: ['angular (°/s)', 'angolare (°/s)'],
  line: ['Alvik line sensor [VALUE]', 'sensore seguilinea Alvik [VALUE]'],
  lineHelp: ['Reads the reflected infrared light at the selected position.', 'Legge la luce infrarossa riflessa nella posizione selezionata.'],
  color: ['Alvik colour channel [VALUE]', 'canale colore Alvik [VALUE]'],
  colorHelp: ['Reads one raw RGB channel of the colour sensor.', 'Legge il valore grezzo di un canale RGB del sensore colore.'],
  acceleration: ['Alvik acceleration [VALUE]', 'accelerazione Alvik [VALUE]'],
  accelerationHelp: ['Reads acceleration on one axis.', 'Legge l’accelerazione su un asse.'],
  gyro: ['Alvik gyroscope [VALUE]', 'giroscopio Alvik [VALUE]'],
  gyroHelp: ['Reads the rotation rate on one axis.', 'Legge la velocità di rotazione su un asse.'],
  orientation: ['Alvik orientation [VALUE] (°)', 'orientamento Alvik [VALUE] (°)'],
  orientationHelp: ['Reads the selected orientation angle.', 'Legge l’angolo di orientamento selezionato.'],
  touch: ['Alvik touch button [VALUE] pressed?', 'tasto Alvik [VALUE] premuto?'],
  touchHelp: ['Checks whether the selected touch button is pressed.', 'Controlla se il tasto capacitivo è premuto.'],
  wheelSpeed: ['Alvik wheel [VALUE] speed (rpm)', 'velocità ruota Alvik [VALUE] (giri/min)'],
  wheelSpeedHelp: ['Reads the actual wheel speed from its encoder.', 'Legge la velocità effettiva della ruota dal suo encoder.'],
  wheelPosition: ['Alvik wheel [VALUE] position (°)', 'posizione ruota Alvik [VALUE] (°)'],
  wheelPositionHelp: ['Reads the wheel angle from its encoder.', 'Legge l’angolo della ruota dal suo encoder.'],
  battery: ['Alvik battery (%)', 'batteria Alvik (%)'],
  batteryHelp: ['Reads the battery charge percentage.', 'Legge la percentuale di carica della batteria.'],
  charging: ['Alvik battery charging?', 'batteria Alvik in carica?'],
  chargingHelp: ['Checks whether Alvik is charging.', 'Controlla se Alvik è in carica.'],
  servoPosition: ['Alvik servo [VALUE] position (°) (optional)', 'posizione servo Alvik [VALUE] (°) (opzionale)'],
  servoPositionHelp: ['Reports the angle commanded to the servo port.', 'Riporta l’angolo impostato sulla porta servo.'],
  verticalDistance: ['Alvik ToF distance [VALUE] (cm)', 'distanza ToF Alvik [VALUE] (cm)'],
  verticalDistanceHelp: ['Reads the upper or lower zone of the front ToF sensor.', 'Legge la zona alta o bassa del sensore ToF frontale.'],
  led: ['set Alvik LED [SIDE] to [COLOR]', 'imposta LED Alvik [SIDE] su [COLOR]'],
  ledHelp: ['Sets the colour of the selected onboard RGB LED.', 'Imposta il colore del LED RGB integrato selezionato.'],
  servo: ['set Alvik servo [PORT] to [ANGLE] ° (optional)', 'imposta servo Alvik [PORT] a [ANGLE] ° (opzionale)'],
  servoHelp: ['Moves an external servo connected to port A or B.', 'Muove un servo esterno collegato alla porta A o B.'],
  illuminator: ['turn Alvik colour sensor light [STATE]', 'imposta luce del sensore colore Alvik [STATE]'],
  illuminatorHelp: ['Controls the light used by the colour sensor.', 'Controlla la luce di illuminazione del sensore colore.'],
  anyTouch: ['any Alvik touch button pressed?', 'un tasto Alvik è premuto?'],
  anyTouchHelp: ['Checks whether any onboard touch button is pressed.', 'Controlla se è premuto un tasto capacitivo.'],
  shaken: ['Alvik shaken?', 'Alvik è stato scosso?'],
  shakenHelp: ['Reports shake detection from the IMU.', 'Legge il rilevamento dello scuotimento dall’IMU.'],
  lifted: ['Alvik lifted?', 'Alvik è sollevato?'],
  liftedHelp: ['Reports whether the carrier detects that the robot has been lifted.', 'Legge il rilevamento del sollevamento dal carrier.'],
  pose: ['Alvik position [VALUE]', 'posizione Alvik [VALUE]'],
  poseHelp: ['X and Y are measured in centimetres from the robot’s origin.', 'X e Y sono misurati in centimetri rispetto all’origine del robot.'],
  driveSpeed: ['Alvik drive speed [VALUE]', 'velocità Alvik [VALUE]'],
  driveSpeedHelp: ['Reads the current speed of the robot.', 'Legge la velocità effettiva del robot.'],
  detectedColor: ['Alvik detected colour', 'colore riconosciuto da Alvik'],
  detectedColorHelp: ['Returns the colour name used by the Arduino Alvik library.', 'Riporta il nome del colore usato dalla libreria Arduino Alvik.'],
  tilt: ['Alvik tilt direction', 'direzione di inclinazione Alvik'],
  tiltHelp: ['Reads the tilt direction reported by the IMU.', 'Legge dall’IMU la direzione di inclinazione.'],
  resetPose: ['reset Alvik coordinates and heading', 'azzera coordinate e orientamento Alvik'],
  resetPoseHelp: ['Sets the current position and heading as the origin.', 'Imposta la posizione e la direzione correnti come origine.']
};
const alvikDirections = ['left', 'centerLeft', 'center', 'centerRight', 'right'];
const menus = {
  DIRECTION: alvikDirections,
  LINE: ['left', 'center', 'right'],
  RGB: ['red', 'green', 'blue'],
  AXIS: ['x', 'y', 'z'],
  ORIENTATION: ['roll', 'pitch', 'yaw'],
  TOUCH: ['ok', 'cancel', 'center', 'up', 'left', 'down', 'right'],
  SIDE: ['left', 'right'],
  SERVO: ['a', 'b'],
  VERTICAL: ['top', 'bottom'],
  LED_COLOR: ['off', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'],
  STATE: ['off', 'on'],
  POSE: ['x', 'y', 'heading'],
  SPEED: ['linear', 'angular']
};
const alvikReaderMenus = {
  line: 'LINE',
  color: 'RGB',
  acceleration: 'AXIS',
  gyro: 'AXIS',
  orientation: 'ORIENTATION',
  touch: 'TOUCH',
  wheelSpeed: 'SIDE',
  wheelPosition: 'SIDE',
  battery: null,
  charging: null,
  servoPosition: 'SERVO',
  verticalDistance: 'VERTICAL',
  anyTouch: null,
  shaken: null,
  lifted: null,
  pose: 'POSE',
  driveSpeed: 'SPEED'
};
const alvikBooleanReading = key => ['touch', 'charging', 'anyTouch', 'shaken', 'lifted'].includes(key);
const alvikTextReadings = _open_modules_firmware_alvik_protocol_json__WEBPACK_IMPORTED_MODULE_0__.textReadings;
const alvikMenuIndex = (menu, value) => {
  const index = menus[menu].indexOf(value);
  if (index < 0) throw new Error('Invalid Alvik menu value');
  return index;
};
const alvikReading = (key, value) => [_open_modules_firmware_alvik_protocol_json__WEBPACK_IMPORTED_MODULE_0__.readings[key], alvikReaderMenus[key] ? alvikMenuIndex(alvikReaderMenus[key], value) : 0];
const createAlvikFormatter = vm => descriptor => alvikMessages[descriptor.id.split('.').pop()][String(vm.getLocale()).startsWith('it') ? 1 : 0];


/***/ }),

/***/ "./open-modules/firmware/alvik/protocol.json":
/*!***************************************************!*\
  !*** ./open-modules/firmware/alvik/protocol.json ***!
  \***************************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"operation":83,"revision":4,"identity":[65,76,86,75],"commands":{"state":0,"stop":1,"keepalive":2,"wheels":3,"distance":4,"read":5,"led":6,"servo":7,"illuminator":8,"readText":9,"resetPose":10,"resetEncoder":11},"readings":{"line":0,"color":1,"acceleration":2,"gyro":3,"orientation":4,"touch":5,"wheelSpeed":6,"wheelPosition":7,"battery":8,"charging":9,"servoPosition":10,"verticalDistance":11,"anyTouch":12,"shaken":13,"lifted":14,"pose":15,"driveSpeed":16},"textReadings":{"detectedColor":0,"tilt":1},"reservedPins":[0,5,6,7,13,43,44,46]}');

/***/ })

}]);
//# sourceMappingURL=src_lib_sardu-block-alvik-contract_js.3e534f8fd8f269aa733a.js.map
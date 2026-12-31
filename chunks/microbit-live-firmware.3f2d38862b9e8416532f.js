(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["microbit-live-firmware"],{

/***/ "./src/lib/sardu-block-microbit-usb-firmware.js":
/*!******************************************************!*\
  !*** ./src/lib/sardu-block-microbit-usb-firmware.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BLE_FIRMWARE_NAME: () => (/* reexport safe */ _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.BLE_FIRMWARE_NAME),
/* harmony export */   MICROBIT_FIRMWARE_VERSION: () => (/* reexport safe */ _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.MICROBIT_FIRMWARE_VERSION),
/* harmony export */   USB_FIRMWARE_FILES: () => (/* binding */ USB_FIRMWARE_FILES),
/* harmony export */   USB_FIRMWARE_NAME: () => (/* reexport safe */ _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.USB_FIRMWARE_NAME),
/* harmony export */   USB_V1_MEMORY_ERROR: () => (/* reexport safe */ _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.USB_V1_MEMORY_ERROR),
/* harmony export */   createBLEFirmwareFiles: () => (/* binding */ createBLEFirmwareFiles),
/* harmony export */   createUSBFirmwareFiles: () => (/* binding */ createUSBFirmwareFiles),
/* harmony export */   isUSBV1Unavailable: () => (/* reexport safe */ _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.isUSBV1Unavailable)
/* harmony export */ });
/* harmony import */ var _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/usb/runtime.cjs */ "./open-modules/firmware/microbit/usb/runtime.cjs");
/* harmony import */ var _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../open-modules/firmware/microbit/ble/runtime.cjs */ "./open-modules/firmware/microbit/ble/runtime.cjs");
/* harmony import */ var _open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sardu-block-uhandbit-motion */ "./src/lib/sardu-block-uhandbit-motion.js");
/* harmony import */ var _sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-microbit-firmware-metadata */ "./src/lib/sardu-block-microbit-firmware-metadata.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.





const createBLEFirmwareFiles = function createBLEFirmwareFiles(revision) {
  let selection = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  return _open_modules_firmware_microbit_ble_runtime_cjs__WEBPACK_IMPORTED_MODULE_1___default().createBLEProject(Number(revision), null, {
    peripheralIO: (selection === null || selection === void 0 ? void 0 : selection.robotId) === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__.UHANDBIT_ID,
    latestHandSound: (selection === null || selection === void 0 ? void 0 : selection.robotId) === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__.UHANDBIT_ID,
    handCalibration: (selection === null || selection === void 0 ? void 0 : selection.robotId) === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__.UHANDBIT_ID
  });
};
const USB_FIRMWARE_FILES = _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_0___default().createUSBProject(2);
const createUSBFirmwareFiles = function createUSBFirmwareFiles(revision) {
  let selection = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  if (Number(revision) === 1) throw new Error(_sardu_block_microbit_firmware_metadata__WEBPACK_IMPORTED_MODULE_3__.USB_V1_MEMORY_ERROR);
  const hand = (selection === null || selection === void 0 ? void 0 : selection.robotId) === _sardu_block_uhandbit_motion__WEBPACK_IMPORTED_MODULE_2__.UHANDBIT_ID;
  return _open_modules_firmware_microbit_usb_runtime_cjs__WEBPACK_IMPORTED_MODULE_0___default().createUSBProject(Number(revision), Number(revision) === 2, {
    externalUART: hand,
    peripheralIO: hand,
    latestHandSound: hand,
    handCalibration: hand
  });
};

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
//# sourceMappingURL=microbit-live-firmware.3f2d38862b9e8416532f.js.map
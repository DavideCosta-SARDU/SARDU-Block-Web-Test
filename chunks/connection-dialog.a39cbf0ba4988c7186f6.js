(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["connection-dialog"],{

/***/ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/ihex.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@microbit/microbit-universal-hex/dist/esm5/ihex.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MAX_RECORD_STR_LEN: () => (/* binding */ MAX_RECORD_STR_LEN),
/* harmony export */   RecordType: () => (/* binding */ RecordType),
/* harmony export */   blockEndRecord: () => (/* binding */ blockEndRecord),
/* harmony export */   blockStartRecord: () => (/* binding */ blockStartRecord),
/* harmony export */   convertExtSegToLinAddressRecord: () => (/* binding */ convertExtSegToLinAddressRecord),
/* harmony export */   convertRecordTo: () => (/* binding */ convertRecordTo),
/* harmony export */   createRecord: () => (/* binding */ createRecord),
/* harmony export */   endOfFileRecord: () => (/* binding */ endOfFileRecord),
/* harmony export */   extLinAddressRecord: () => (/* binding */ extLinAddressRecord),
/* harmony export */   findDataFieldLength: () => (/* binding */ findDataFieldLength),
/* harmony export */   getRecordData: () => (/* binding */ getRecordData),
/* harmony export */   getRecordType: () => (/* binding */ getRecordType),
/* harmony export */   iHexToRecordStrs: () => (/* binding */ iHexToRecordStrs),
/* harmony export */   paddedDataRecord: () => (/* binding */ paddedDataRecord),
/* harmony export */   parseRecord: () => (/* binding */ parseRecord)
/* harmony export */ });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils */ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/utils.js");
/**
 * Generate and process Intel Hex records.
 * @packageDocumentation
 *
 * (c) 2020 Micro:bit Educational Foundation and contributors.
 * SPDX-License-Identifier: MIT
 */

/** Values for the Record Type field, including Universal Hex custom types. */
var RecordType;
(function (RecordType) {
    RecordType[RecordType["Data"] = 0] = "Data";
    RecordType[RecordType["EndOfFile"] = 1] = "EndOfFile";
    RecordType[RecordType["ExtendedSegmentAddress"] = 2] = "ExtendedSegmentAddress";
    RecordType[RecordType["StartSegmentAddress"] = 3] = "StartSegmentAddress";
    RecordType[RecordType["ExtendedLinearAddress"] = 4] = "ExtendedLinearAddress";
    RecordType[RecordType["StartLinearAddress"] = 5] = "StartLinearAddress";
    RecordType[RecordType["BlockStart"] = 10] = "BlockStart";
    RecordType[RecordType["BlockEnd"] = 11] = "BlockEnd";
    RecordType[RecordType["PaddedData"] = 12] = "PaddedData";
    RecordType[RecordType["CustomData"] = 13] = "CustomData";
    RecordType[RecordType["OtherData"] = 14] = "OtherData";
})(RecordType || (RecordType = {}));
/**
 * The maximum data bytes per record is 0xFF, 16 and 32 bytes are the two most
 * common lengths, but DAPLink doesn't support more than 32 bytes.
 */
var RECORD_DATA_MAX_BYTES = 32;
/**
 * Constants for the record character lengths.
 */
var START_CODE_STR = ':';
var START_CODE_INDEX = 0;
var START_CODE_STR_LEN = START_CODE_STR.length;
var BYTE_COUNT_STR_INDEX = START_CODE_INDEX + START_CODE_STR_LEN;
var BYTE_COUNT_STR_LEN = 2;
var ADDRESS_STR_INDEX = BYTE_COUNT_STR_INDEX + BYTE_COUNT_STR_LEN;
var ADDRESS_STR_LEN = 4;
var RECORD_TYPE_STR_INDEX = ADDRESS_STR_INDEX + ADDRESS_STR_LEN;
var RECORD_TYPE_STR_LEN = 2;
var DATA_STR_INDEX = RECORD_TYPE_STR_INDEX + RECORD_TYPE_STR_LEN;
var DATA_STR_LEN_MIN = 0;
var CHECKSUM_STR_LEN = 2;
var MIN_RECORD_STR_LEN = START_CODE_STR_LEN +
    BYTE_COUNT_STR_LEN +
    ADDRESS_STR_LEN +
    RECORD_TYPE_STR_LEN +
    DATA_STR_LEN_MIN +
    CHECKSUM_STR_LEN;
var MAX_RECORD_STR_LEN = MIN_RECORD_STR_LEN - DATA_STR_LEN_MIN + RECORD_DATA_MAX_BYTES * 2;
/**
 * Checks if a given number is a valid Record type.
 *
 * @param recordType Number to check
 * @returns True if it's a valid Record type.
 */
function isRecordTypeValid(recordType) {
    // Checking ranges is more efficient than object key comparison
    // This also allow us use a const enum (compilation replaces it by literals)
    if ((recordType >= RecordType.Data &&
        recordType <= RecordType.StartLinearAddress) ||
        (recordType >= RecordType.BlockStart && recordType <= RecordType.OtherData)) {
        return true;
    }
    return false;
}
/**
 * Calculates the Intel Hex checksum.
 *
 * This is basically the LSB of the two's complement of the sum of all bytes.
 *
 * @param dataBytes A byte array to calculate the checksum into.
 * @returns Checksum byte.
 */
function calcChecksumByte(dataBytes) {
    var sum = dataBytes.reduce(function (accumulator, currentValue) { return accumulator + currentValue; }, 0);
    return -sum & 0xff;
}
/**
 * Creates an Intel Hex record with normal or custom record types.
 *
 * @param address - The two least significant bytes for the data address.
 * @param recordType - Record type, could be one of the standard types or any
 *    of the custom types created for forming a Universal Hex.
 * @param dataBytes - Byte array with the data to include in the record.
 * @returns A string with the Intel Hex record.
 */
function createRecord(address, recordType, dataBytes) {
    if (address < 0 || address > 0xffff) {
        throw new Error("Record (" + recordType + ") address out of range: " + address);
    }
    var byteCount = dataBytes.length;
    if (byteCount > RECORD_DATA_MAX_BYTES) {
        throw new Error("Record (" + recordType + ") data has too many bytes (" + byteCount + ").");
    }
    if (!isRecordTypeValid(recordType)) {
        throw new Error("Record type '" + recordType + "' is not valid.");
    }
    var recordContent = _utils__WEBPACK_IMPORTED_MODULE_0__.concatUint8Arrays([
        new Uint8Array([byteCount, address >> 8, address & 0xff, recordType]),
        dataBytes,
    ]);
    var recordContentStr = _utils__WEBPACK_IMPORTED_MODULE_0__.byteArrayToHexStr(recordContent);
    var checksumStr = _utils__WEBPACK_IMPORTED_MODULE_0__.byteToHexStrFast(calcChecksumByte(recordContent));
    return "" + START_CODE_STR + recordContentStr + checksumStr;
}
/**
 * Check if an Intel Hex record conforms to the following rules:
 *  - Correct length of characters
 *  - Starts with a colon
 *
 * TODO: Apply more rules.
 *
 * @param iHexRecord - Single Intel Hex record to check.
 * @returns A boolean indicating if the record is valid.
 */
function validateRecord(iHexRecord) {
    if (iHexRecord.length < MIN_RECORD_STR_LEN) {
        throw new Error("Record length too small: " + iHexRecord);
    }
    if (iHexRecord.length > MAX_RECORD_STR_LEN) {
        throw new Error("Record length is too large: " + iHexRecord);
    }
    if (iHexRecord[0] !== ':') {
        throw new Error("Record does not start with a \":\": " + iHexRecord);
    }
    return true;
}
/**
 * Retrieves the Record Type form an Intel Hex record line.
 *
 * @param iHexRecord Intel hex record line without line terminator.
 * @returns The RecordType value.
 */
function getRecordType(iHexRecord) {
    validateRecord(iHexRecord);
    var recordTypeCharStart = START_CODE_STR_LEN + BYTE_COUNT_STR_LEN + ADDRESS_STR_LEN;
    var recordTypeStr = iHexRecord.slice(recordTypeCharStart, recordTypeCharStart + RECORD_TYPE_STR_LEN);
    var recordType = parseInt(recordTypeStr, 16);
    if (!isRecordTypeValid(recordType)) {
        throw new Error("Record type '" + recordTypeStr + "' from record '" + iHexRecord + "' is not valid.");
    }
    return recordType;
}
/**
 * Retrieves the data field from a record.
 *
 * @param iHexRecord Intel Hex record string.
 * @returns The record Data in a byte array.
 */
function getRecordData(iHexRecord) {
    try {
        // The only thing after the Data bytes is the Checksum (2 characters)
        return _utils__WEBPACK_IMPORTED_MODULE_0__.hexStrToBytes(iHexRecord.slice(DATA_STR_INDEX, -2));
    }
    catch (e) {
        throw new Error("Could not parse Intel Hex record \"" + iHexRecord + "\": " + e.message);
    }
}
/**
 * Parses an Intel Hex record into an Record object with its respective fields.
 *
 * @param iHexRecord Intel hex record line without line terminator.
 * @returns New object with the Record interface.
 */
function parseRecord(iHexRecord) {
    validateRecord(iHexRecord);
    var recordBytes;
    try {
        recordBytes = _utils__WEBPACK_IMPORTED_MODULE_0__.hexStrToBytes(iHexRecord.substring(1));
    }
    catch (e) {
        throw new Error("Could not parse Intel Hex record \"" + iHexRecord + "\": " + e.message);
    }
    var byteCountIndex = 0;
    var byteCount = recordBytes[0];
    var addressIndex = byteCountIndex + BYTE_COUNT_STR_LEN / 2;
    var address = (recordBytes[addressIndex] << 8) + recordBytes[addressIndex + 1];
    var recordTypeIndex = addressIndex + ADDRESS_STR_LEN / 2;
    var recordType = recordBytes[recordTypeIndex];
    var dataIndex = recordTypeIndex + RECORD_TYPE_STR_LEN / 2;
    var checksumIndex = dataIndex + byteCount;
    var data = recordBytes.slice(dataIndex, checksumIndex);
    var checksum = recordBytes[checksumIndex];
    var totalLength = checksumIndex + CHECKSUM_STR_LEN / 2;
    if (recordBytes.length > totalLength) {
        throw new Error("Parsed record \"" + iHexRecord + "\" is larger than indicated by the byte count." +
            ("\n\tExpected: " + totalLength + "; Length: " + recordBytes.length + "."));
    }
    return {
        byteCount: byteCount,
        address: address,
        recordType: recordType,
        data: data,
        checksum: checksum,
    };
}
/**
 * Creates an End Of File Intel Hex record.
 *
 * @returns End of File record with new line.
 */
function endOfFileRecord() {
    // No need to use createRecord(), this record is always the same
    return ':00000001FF';
}
/**
 * Creates an Extended Linear Address record from a 4 byte address.
 *
 * @param address - Full 32 bit address.
 * @returns The Extended Linear Address Intel Hex record.
 */
function extLinAddressRecord(address) {
    if (address < 0 || address > 0xffffffff) {
        throw new Error("Address '" + address + "' for Extended Linear Address record is out of range.");
    }
    return createRecord(0, RecordType.ExtendedLinearAddress, new Uint8Array([(address >> 24) & 0xff, (address >> 16) & 0xff]));
}
/**
 * Creates a Block Start (custom) Intel Hex Record.
 *
 * @param boardId Board ID to embed into the record, 0 to 0xFFF.
 * @returns A Block Start (custom) Intel Hex record.
 */
function blockStartRecord(boardId) {
    if (boardId < 0 || boardId > 0xffff) {
        throw new Error('Board ID out of range when creating Block Start record.');
    }
    return createRecord(0, RecordType.BlockStart, new Uint8Array([(boardId >> 8) & 0xff, boardId & 0xff, 0xc0, 0xde]));
}
/**
 * Create Block End (custom) Intel Hex Record.
 *
 * The Data field in this Record will be ignored and can be used for padding.
 *
 * @param padBytesLen Number of bytes to add to the Data field.
 * @returns A Block End (custom) Intel Hex record.
 */
function blockEndRecord(padBytesLen) {
    // This function is called very often with the same arguments, so cache
    // those results for better performance
    switch (padBytesLen) {
        case 0x4:
            // Common for blocks that have full Data records with 0x10 bytes and a
            // single Extended Linear Address record
            return ':0400000BFFFFFFFFF5';
        case 0x0c:
            // The most common padding, when a block has 10 full (0x10) Data records
            return ':0C00000BFFFFFFFFFFFFFFFFFFFFFFFFF5';
        default:
            // Input sanitation will be done in createRecord, no need to do it here too
            var recordData = new Uint8Array(padBytesLen).fill(0xff);
            return createRecord(0, RecordType.BlockEnd, recordData);
    }
}
/**
 * Create a Padded Data (custom) Intel Hex Record.
 * This record is used to add padding data, to be ignored by DAPLink, to be able
 * to create blocks of 512-bytes.
 *
 * @param padBytesLen Number of bytes to add to the Data field.
 * @returns A Padded Data (custom) Intel Hex record.
 */
function paddedDataRecord(padBytesLen) {
    // Input sanitation will be done in createRecord, no need to do it here too
    var recordData = new Uint8Array(padBytesLen).fill(0xff);
    return createRecord(0, RecordType.PaddedData, recordData);
}
/**
 * Changes the record type of a Record to a Custom Data type.
 *
 * The data field is kept, but changing the record type will trigger the
 * checksum to be updated as well.
 *
 * @param iHexRecord Intel hex record line without line terminator.
 * @returns A Custom Data Intel Hex record with the same data field.
 */
function convertRecordTo(iHexRecord, recordType) {
    var oRecord = parseRecord(iHexRecord);
    var recordContent = new Uint8Array(oRecord.data.length + 4);
    recordContent[0] = oRecord.data.length;
    recordContent[1] = oRecord.address >> 8;
    recordContent[2] = oRecord.address & 0xff;
    recordContent[3] = recordType;
    recordContent.set(oRecord.data, 4);
    var recordContentStr = _utils__WEBPACK_IMPORTED_MODULE_0__.byteArrayToHexStr(recordContent);
    var checksumStr = _utils__WEBPACK_IMPORTED_MODULE_0__.byteToHexStrFast(calcChecksumByte(recordContent));
    return "" + START_CODE_STR + recordContentStr + checksumStr;
}
/**
 * Converts and Extended Segment Linear Address record to an Extended Linear
 * Address record.
 *
 * @throws {Error} When the record does not contain exactly 2 bytes.
 * @throws {Error} When the Segmented Address is not a multiple of 0x1000.
 *
 * @param iHexRecord Intel hex record line without line terminator.
 */
function convertExtSegToLinAddressRecord(iHexRecord) {
    var segmentAddress = getRecordData(iHexRecord);
    if (segmentAddress.length !== 2 ||
        segmentAddress[0] & 0xf || // Only process multiples of 0x1000
        segmentAddress[1] !== 0) {
        throw new Error("Invalid Extended Segment Address record " + iHexRecord);
    }
    var startAddress = segmentAddress[0] << 12;
    return extLinAddressRecord(startAddress);
}
/**
 * Separates an Intel Hex file (string) into an array of Record strings.
 *
 * @param iHexStr Intel Hex file as a string.
 * @returns Array of Records in string format.
 */
function iHexToRecordStrs(iHexStr) {
    // For some reason this is quicker than .split(/\r?\n/)
    // Up to x200 faster in Chrome (!) and x1.5 faster in Firefox
    var output = iHexStr.replace(/\r/g, '').split('\n');
    // Boolean filter removes all falsy values as some of these files contain
    // multiple empty lines we want to remove
    return output.filter(Boolean);
}
/**
 * Iterates through the beginning of an array of Intel Hex records to find the
 * longest record data field length.
 *
 * Once it finds 12 records at the maximum size found so far (starts at 16
 * bytes) it will stop iterating.
 *
 * This is useful to identify the expected max size of the data records for an
 * Intel Hex, and then be able to generate new custom records of the same size.
 *
 * @param iHexRecords Array of Intel Hex Records.
 * @returns Number of data bytes in a full record.
 */
function findDataFieldLength(iHexRecords) {
    var maxDataBytes = 16;
    var maxDataBytesCount = 0;
    for (var _i = 0, iHexRecords_1 = iHexRecords; _i < iHexRecords_1.length; _i++) {
        var record = iHexRecords_1[_i];
        var dataBytesLength = (record.length - MIN_RECORD_STR_LEN) / 2;
        if (dataBytesLength > maxDataBytes) {
            maxDataBytes = dataBytesLength;
            maxDataBytesCount = 0;
        }
        else if (dataBytesLength === maxDataBytes) {
            maxDataBytesCount++;
        }
        if (maxDataBytesCount > 12) {
            break;
        }
    }
    if (maxDataBytes > RECORD_DATA_MAX_BYTES) {
        throw new Error("Intel Hex record data size is too large: " + maxDataBytes);
    }
    return maxDataBytes;
}

//# sourceMappingURL=ihex.js.map

/***/ }),

/***/ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/universal-hex.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@microbit/microbit-universal-hex/dist/esm5/universal-hex.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createUniversalHex: () => (/* binding */ createUniversalHex),
/* harmony export */   iHexToCustomFormatBlocks: () => (/* binding */ iHexToCustomFormatBlocks),
/* harmony export */   iHexToCustomFormatSection: () => (/* binding */ iHexToCustomFormatSection),
/* harmony export */   isMakeCodeForV1Hex: () => (/* binding */ isMakeCodeForV1Hex),
/* harmony export */   isUniversalHex: () => (/* binding */ isUniversalHex),
/* harmony export */   microbitBoardId: () => (/* binding */ microbitBoardId),
/* harmony export */   separateUniversalHex: () => (/* binding */ separateUniversalHex)
/* harmony export */ });
/* harmony import */ var _ihex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ihex */ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/ihex.js");
/**
 * Convert between standard Intel Hex strings and Universal Hex strings.
 *
 * This module provides the main functionality to convert Intel Hex strings
 * (with their respective Board IDs) into the Universal Hex format.
 *
 * It can also separate a Universal Hex string into the individual Intel Hex
 * strings that forms it.
 *
 * The content here assumes familiarity with the
 * [Universal Hex Specification](https://github.com/microbit-foundation/spec-universal-hex)
 * and the rest of
 * [this library documentation](https://microbit-foundation.github.io/microbit-universal-hex/).
 * @packageDocumentation
 *
 * (c) 2020 Micro:bit Educational Foundation and the project contributors.
 * SPDX-License-Identifier: MIT
 */

var V1_BOARD_IDS = [0x9900, 0x9901];
var BLOCK_SIZE = 512;
/**
 * The Board ID is used to identify the different targets from a Universal Hex.
 * In this case the target represents a micro:bit version.
 * For micro:bit V1 (v1.3, v1.3B and v1.5) the `boardId` is `0x9900`, and for
 * V2 `0x9903`.
 */
var microbitBoardId;
(function (microbitBoardId) {
    microbitBoardId[microbitBoardId["V1"] = 39168] = "V1";
    microbitBoardId[microbitBoardId["V2"] = 39171] = "V2";
})(microbitBoardId || (microbitBoardId = {}));
/**
 * Converts an Intel Hex string into a Hex string using the 512 byte blocks
 * format and the Universal Hex specific record types.
 *
 * The output of this function is not a fully formed Universal Hex, but one part
 * of a Universal Hex, ready to be merged by the calling code.
 *
 * More information on this "block" format:
 *   https://github.com/microbit-foundation/spec-universal-hex
 *
 * @throws {Error} When the Board ID is not between 0 and 2^16.
 * @throws {Error} When there is an EoF record not at the end of the file.
 *
 * @param iHexStr - Intel Hex string to convert into the custom format with 512
 *    byte blocks and the customer records.
 * @returns New Intel Hex string with the custom format.
 */
function iHexToCustomFormatBlocks(iHexStr, boardId) {
    // Hex files for v1.3 and v1.5 continue using the normal Data Record Type
    var replaceDataRecord = !V1_BOARD_IDS.includes(boardId);
    // Generate some constant records
    var startRecord = _ihex__WEBPACK_IMPORTED_MODULE_0__.blockStartRecord(boardId);
    var currentExtAddr = _ihex__WEBPACK_IMPORTED_MODULE_0__.extLinAddressRecord(0);
    // Pre-calculate known record lengths
    var extAddrRecordLen = currentExtAddr.length;
    var startRecordLen = startRecord.length;
    var endRecordBaseLen = _ihex__WEBPACK_IMPORTED_MODULE_0__.blockEndRecord(0).length;
    var padRecordBaseLen = _ihex__WEBPACK_IMPORTED_MODULE_0__.paddedDataRecord(0).length;
    var hexRecords = _ihex__WEBPACK_IMPORTED_MODULE_0__.iHexToRecordStrs(iHexStr);
    var recordPaddingCapacity = _ihex__WEBPACK_IMPORTED_MODULE_0__.findDataFieldLength(hexRecords);
    if (!hexRecords.length)
        return '';
    if (isUniversalHexRecords(hexRecords)) {
        throw new Error("Board ID " + boardId + " Hex is already a Universal Hex.");
    }
    // Each loop iteration corresponds to a 512-bytes block
    var ih = 0;
    var blockLines = [];
    while (ih < hexRecords.length) {
        var blockLen = 0;
        // Check for an extended linear record to not repeat it after a block start
        var firstRecordType = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(hexRecords[ih]);
        if (firstRecordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress) {
            currentExtAddr = hexRecords[ih];
            ih++;
        }
        else if (firstRecordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedSegmentAddress) {
            currentExtAddr = _ihex__WEBPACK_IMPORTED_MODULE_0__.convertExtSegToLinAddressRecord(hexRecords[ih]);
            ih++;
        }
        blockLines.push(currentExtAddr);
        blockLen += extAddrRecordLen + 1;
        blockLines.push(startRecord);
        blockLen += startRecordLen + 1;
        blockLen += endRecordBaseLen + 1;
        var endOfFile = false;
        while (hexRecords[ih] &&
            BLOCK_SIZE >= blockLen + hexRecords[ih].length + 1) {
            var record = hexRecords[ih++];
            var recordType = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(record);
            if (replaceDataRecord && recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.Data) {
                record = _ihex__WEBPACK_IMPORTED_MODULE_0__.convertRecordTo(record, _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.CustomData);
            }
            else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress) {
                currentExtAddr = record;
            }
            else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedSegmentAddress) {
                record = _ihex__WEBPACK_IMPORTED_MODULE_0__.convertExtSegToLinAddressRecord(record);
                currentExtAddr = record;
            }
            else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.EndOfFile) {
                endOfFile = true;
                break;
            }
            blockLines.push(record);
            blockLen += record.length + 1;
        }
        if (endOfFile) {
            // Error if we encounter an EoF record and it's not the end of the file
            if (ih !== hexRecords.length) {
                // Might be MakeCode hex for V1 as they did this with the EoF record
                if (isMakeCodeForV1HexRecords(hexRecords)) {
                    throw new Error("Board ID " + boardId + " Hex is from MakeCode, import this hex into the MakeCode editor to create a Universal Hex.");
                }
                else {
                    throw new Error("EoF record found at record " + ih + " of " + hexRecords.length + " in Board ID " + boardId + " hex");
                }
            }
            // The EoF record goes after the Block End Record, it won't break 512-byte
            // boundary as it was already calculated in the previous loop that it fits
            blockLines.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.blockEndRecord(0));
            blockLines.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord());
        }
        else {
            // We might need additional padding records
            // const charsLeft = BLOCK_SIZE - blockLen;
            while (BLOCK_SIZE - blockLen > recordPaddingCapacity * 2) {
                var record = _ihex__WEBPACK_IMPORTED_MODULE_0__.paddedDataRecord(Math.min((BLOCK_SIZE - blockLen - (padRecordBaseLen + 1)) / 2, recordPaddingCapacity));
                blockLines.push(record);
                blockLen += record.length + 1;
            }
            blockLines.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.blockEndRecord((BLOCK_SIZE - blockLen) / 2));
        }
    }
    blockLines.push(''); // Ensure there is a blank new line at the end
    return blockLines.join('\n');
}
/**
 * Converts an Intel Hex string into a Hex string using custom records and
 * aligning the content size to a 512-byte boundary.
 *
 * The output of this function is not a fully formed Universal Hex, but one part
 * of a Universal Hex, ready to be merged by the calling code.
 *
 * More information on this "section" format:
 *   https://github.com/microbit-foundation/spec-universal-hex
 *
 * @throws {Error} When the Board ID is not between 0 and 2^16.
 * @throws {Error} When there is an EoF record not at the end of the file.
 *
 * @param iHexStr - Intel Hex string to convert into the custom format with 512
 *    byte blocks and the customer records.
 * @returns New Intel Hex string with the custom format.
 */
function iHexToCustomFormatSection(iHexStr, boardId) {
    var sectionLines = [];
    var sectionLen = 0;
    var ih = 0;
    var addRecordLength = function (record) {
        sectionLen += record.length + 1; // Extra character counted for '\n'
    };
    var addRecord = function (record) {
        sectionLines.push(record);
        addRecordLength(record);
    };
    var hexRecords = _ihex__WEBPACK_IMPORTED_MODULE_0__.iHexToRecordStrs(iHexStr);
    if (!hexRecords.length)
        return '';
    if (isUniversalHexRecords(hexRecords)) {
        throw new Error("Board ID " + boardId + " Hex is already a Universal Hex.");
    }
    // If first record is not an Extended Segmented/Linear Address we start at 0x0
    var iHexFirstRecordType = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(hexRecords[0]);
    if (iHexFirstRecordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress) {
        addRecord(hexRecords[0]);
        ih++;
    }
    else if (iHexFirstRecordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedSegmentAddress) {
        addRecord(_ihex__WEBPACK_IMPORTED_MODULE_0__.convertExtSegToLinAddressRecord(hexRecords[0]));
        ih++;
    }
    else {
        addRecord(_ihex__WEBPACK_IMPORTED_MODULE_0__.extLinAddressRecord(0));
    }
    // Add the Block Start record to the beginning of the segment
    addRecord(_ihex__WEBPACK_IMPORTED_MODULE_0__.blockStartRecord(boardId));
    // Iterate through the rest of the records and add them
    var replaceDataRecord = !V1_BOARD_IDS.includes(boardId);
    var endOfFile = false;
    while (ih < hexRecords.length) {
        var record = hexRecords[ih++];
        var recordType = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(record);
        if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.Data) {
            addRecord(replaceDataRecord
                ? _ihex__WEBPACK_IMPORTED_MODULE_0__.convertRecordTo(record, _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.CustomData)
                : record);
        }
        else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedSegmentAddress) {
            addRecord(_ihex__WEBPACK_IMPORTED_MODULE_0__.convertExtSegToLinAddressRecord(record));
        }
        else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress) {
            addRecord(record);
        }
        else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.EndOfFile) {
            endOfFile = true;
            break;
        }
    }
    if (ih !== hexRecords.length) {
        // The End Of File record was encountered mid-file, might be a MakeCode hex
        if (isMakeCodeForV1HexRecords(hexRecords)) {
            throw new Error("Board ID " + boardId + " Hex is from MakeCode, import this hex into the MakeCode editor to create a Universal Hex.");
        }
        else {
            throw new Error("EoF record found at record " + ih + " of " + hexRecords.length + " in Board ID " + boardId + " hex ");
        }
    }
    // Add to the section size calculation the minimum length for the Block End
    // record that will be placed at the end (no padding included yet)
    addRecordLength(_ihex__WEBPACK_IMPORTED_MODULE_0__.blockEndRecord(0));
    // Calculate padding required to end in a 512-byte boundary
    var recordNoDataLenChars = _ihex__WEBPACK_IMPORTED_MODULE_0__.paddedDataRecord(0).length + 1;
    var recordDataMaxBytes = _ihex__WEBPACK_IMPORTED_MODULE_0__.findDataFieldLength(hexRecords);
    var paddingCapacityChars = recordDataMaxBytes * 2;
    var charsNeeded = (BLOCK_SIZE - (sectionLen % BLOCK_SIZE)) % BLOCK_SIZE;
    while (charsNeeded > paddingCapacityChars) {
        var byteLen = (charsNeeded - recordNoDataLenChars) >> 1; // Integer div 2
        var record = _ihex__WEBPACK_IMPORTED_MODULE_0__.paddedDataRecord(Math.min(byteLen, recordDataMaxBytes));
        addRecord(record);
        charsNeeded = (BLOCK_SIZE - (sectionLen % BLOCK_SIZE)) % BLOCK_SIZE;
    }
    sectionLines.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.blockEndRecord(charsNeeded >> 1));
    if (endOfFile)
        sectionLines.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord());
    sectionLines.push(''); // Ensure there is a blank new line at the end
    return sectionLines.join('\n');
}
/**
 * Creates a Universal Hex from a collection of Intel Hex strings and their
 * board IDs.
 *
 * For the current micro:bit board versions use the values from the
 * `microbitBoardId` enum.
 *
 * @param hexes An array of objects containing an Intel Hex string and the board
 *     ID associated with it.
 * @param blocks Indicate if the Universal Hex format should be "blocks"
 *     instead of "sections". The current specification recommends using the
 *     default "sections" format as is much quicker in micro:bits with DAPLink
 *     version 0234.
 * @returns A Universal Hex string.
 */
function createUniversalHex(hexes, blocks) {
    if (blocks === void 0) { blocks = false; }
    if (!hexes.length)
        return '';
    var iHexToCustomFormat = blocks
        ? iHexToCustomFormatBlocks
        : iHexToCustomFormatSection;
    var eofNlRecord = _ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord() + '\n';
    var customHexes = [];
    // We remove the EoF record from all but the last hex file so that the last
    // blocks are padded and there is single EoF record
    for (var i = 0; i < hexes.length - 1; i++) {
        var customHex = iHexToCustomFormat(hexes[i].hex, hexes[i].boardId);
        if (customHex.endsWith(eofNlRecord)) {
            customHex = customHex.slice(0, customHex.length - eofNlRecord.length);
        }
        customHexes.push(customHex);
    }
    // Process the last hex file with a guaranteed EoF record
    var lastCustomHex = iHexToCustomFormat(hexes[hexes.length - 1].hex, hexes[hexes.length - 1].boardId);
    customHexes.push(lastCustomHex);
    if (!lastCustomHex.endsWith(eofNlRecord)) {
        customHexes.push(eofNlRecord);
    }
    return customHexes.join('');
}
/**
 * Checks if the provided hex string is a Universal Hex.
 *
 * Very simple test only checking for the opening Extended Linear Address and
 * Block Start records.
 *
 * The string is manually iterated as this method can be x20 faster than
 * breaking the string into records and checking their types with the ihex
 * functions.
 *
 * @param hexStr Hex string to check
 * @return True if the hex is an Universal Hex.
 */
function isUniversalHex(hexStr) {
    // Check the beginning of the Extended Linear Address record
    var elaRecordBeginning = ':02000004';
    if (hexStr.slice(0, elaRecordBeginning.length) !== elaRecordBeginning) {
        return false;
    }
    // Find the index for the next record, as we have unknown line endings
    var i = elaRecordBeginning.length;
    while (hexStr[++i] !== ':' && i < _ihex__WEBPACK_IMPORTED_MODULE_0__.MAX_RECORD_STR_LEN + 3)
        ;
    // Check the beginning of the Block Start record
    var blockStartBeginning = ':0400000A';
    if (hexStr.slice(i, i + blockStartBeginning.length) !== blockStartBeginning) {
        return false;
    }
    return true;
}
/**
 * Checks if the provided array of hex records form part of a Universal Hex.
 *
 * @param records Array of hex records to check.
 * @return True if the records belong to a Universal Hex.
 */
function isUniversalHexRecords(records) {
    return (_ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(records[0]) === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress &&
        _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(records[1]) === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.BlockStart &&
        _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(records[records.length - 1]) ===
            _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.EndOfFile);
}
/**
 * Checks if the array of records belongs to an Intel Hex file from MakeCode for
 * micro:bit V1.
 *
 * @param records Array of hex records to check.
 * @return True if the records belong to a MakeCode hex file for micro:bit V1.
 */
function isMakeCodeForV1HexRecords(records) {
    var i = records.indexOf(_ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord());
    if (i === records.length - 1) {
        // A MakeCode v0 hex file will place the metadata in RAM before the EoF
        while (--i > 0) {
            if (records[i] === _ihex__WEBPACK_IMPORTED_MODULE_0__.extLinAddressRecord(0x20000000)) {
                return true;
            }
        }
    }
    while (++i < records.length) {
        // Other data records used to store the MakeCode project metadata (v2 and v3)
        if (_ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(records[i]) === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.OtherData) {
            return true;
        }
        // In MakeCode v1 metadata went to RAM memory space 0x2000_0000
        if (records[i] === _ihex__WEBPACK_IMPORTED_MODULE_0__.extLinAddressRecord(0x20000000)) {
            return true;
        }
    }
    return false;
}
/**
 * Checks if the Hex string is an Intel Hex file from MakeCode for micro:bit V1.
 *
 * @param hexStr Hex string to check
 * @return True if the hex is an Universal Hex.
 */
function isMakeCodeForV1Hex(hexStr) {
    return isMakeCodeForV1HexRecords(_ihex__WEBPACK_IMPORTED_MODULE_0__.iHexToRecordStrs(hexStr));
}
/**
 * Separates a Universal Hex into its individual Intel Hexes.
 *
 * @param universalHexStr Universal Hex string with the Universal Hex.
 * @returns An array of object with boardId and hex keys.
 */
function separateUniversalHex(universalHexStr) {
    var records = _ihex__WEBPACK_IMPORTED_MODULE_0__.iHexToRecordStrs(universalHexStr);
    if (!records.length)
        throw new Error('Empty Universal Hex.');
    if (!isUniversalHexRecords(records)) {
        throw new Error('Universal Hex format invalid.');
    }
    var passThroughRecords = [
        _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.Data,
        _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.EndOfFile,
        _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedSegmentAddress,
        _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.StartSegmentAddress,
    ];
    // Initialise the structure to hold the different hexes
    var hexes = {};
    var currentBoardId = 0;
    for (var i = 0; i < records.length; i++) {
        var record = records[i];
        var recordType = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(record);
        if (passThroughRecords.includes(recordType)) {
            hexes[currentBoardId].hex.push(record);
        }
        else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.CustomData) {
            hexes[currentBoardId].hex.push(_ihex__WEBPACK_IMPORTED_MODULE_0__.convertRecordTo(record, _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.Data));
        }
        else if (recordType === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.ExtendedLinearAddress) {
            // Extended Linear Address can be found as the start of a new block
            // No need to check array size as it's confirmed hex ends with an EoF
            var nextRecord = records[i + 1];
            if (_ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordType(nextRecord) === _ihex__WEBPACK_IMPORTED_MODULE_0__.RecordType.BlockStart) {
                // Processes the Block Start record (only first 2 bytes for Board ID)
                var blockStartData = _ihex__WEBPACK_IMPORTED_MODULE_0__.getRecordData(nextRecord);
                if (blockStartData.length !== 4) {
                    throw new Error("Block Start record invalid: " + nextRecord);
                }
                currentBoardId = (blockStartData[0] << 8) + blockStartData[1];
                hexes[currentBoardId] = hexes[currentBoardId] || {
                    boardId: currentBoardId,
                    lastExtAdd: record,
                    hex: [record],
                };
                i++;
            }
            if (hexes[currentBoardId].lastExtAdd !== record) {
                hexes[currentBoardId].lastExtAdd = record;
                hexes[currentBoardId].hex.push(record);
            }
        }
    }
    // Form the return object with the same format as createUniversalHex() input
    var returnArray = [];
    Object.keys(hexes).forEach(function (boardId) {
        // Ensure all hexes (and not just the last) contain the EoF record
        var hex = hexes[boardId].hex;
        if (hex[hex.length - 1] !== _ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord()) {
            hex[hex.length] = _ihex__WEBPACK_IMPORTED_MODULE_0__.endOfFileRecord();
        }
        returnArray.push({
            boardId: hexes[boardId].boardId,
            hex: hex.join('\n') + '\n',
        });
    });
    return returnArray;
}

//# sourceMappingURL=universal-hex.js.map

/***/ }),

/***/ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/utils.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@microbit/microbit-universal-hex/dist/esm5/utils.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   byteArrayToHexStr: () => (/* binding */ byteArrayToHexStr),
/* harmony export */   byteToHexStr: () => (/* binding */ byteToHexStr),
/* harmony export */   byteToHexStrFast: () => (/* binding */ byteToHexStrFast),
/* harmony export */   concatUint8Arrays: () => (/* binding */ concatUint8Arrays),
/* harmony export */   hexStrToBytes: () => (/* binding */ hexStrToBytes)
/* harmony export */ });
/**
 * General utilities.
 * @packageDocumentation
 *
 * (c) 2020 Micro:bit Educational Foundation and the project contributors.
 * SPDX-License-Identifier: MIT
 */
/**
 * Convert from a string with a hexadecimal number into a Uint8Array byte array.
 *
 * @export
 * @param hexStr A string with a hexadecimal number.
 * @returns A Uint8Array with the number broken down in bytes.
 */
function hexStrToBytes(hexStr) {
    if (hexStr.length % 2 !== 0) {
        throw new Error("Hex string \"" + hexStr + "\" is not divisible by 2.");
    }
    var byteArray = hexStr.match(/.{1,2}/g);
    if (byteArray) {
        return new Uint8Array(byteArray.map(function (byteStr) {
            var byteNum = parseInt(byteStr, 16);
            if (Number.isNaN(byteNum)) {
                throw new Error("There were some non-hex characters in \"" + hexStr + "\".");
            }
            else {
                return byteNum;
            }
        }));
    }
    else {
        return new Uint8Array();
    }
}
/**
 * Convert a positive integer byte (0 to 0xFF) into a hex string.
 *
 * @export
 * @param byte Number to convert into a hex string.
 * @param prefix Boolean to add '0x' to the beginning of the string.
 * @returns String with hex value, padded to always at least 2 characters.
 */
function byteToHexStr(byte, prefix) {
    if (prefix === void 0) { prefix = false; }
    if (!Number.isInteger(byte)) {
        throw new Error("Number to convert to hex is not an integer: " + byte);
    }
    if (byte < 0 || byte > 0xff) {
        throw new Error("Number to convert to hex does not fit in an unsigned byte: " + byte);
    }
    var hexStr = byteToHexStrFast(byte);
    return prefix ? "0x" + hexStr : hexStr;
}
/**
 * A version of byteToHexStr() without input sanitation, only to be called when
 * the caller can guarantee the input is a positive integer between 0 and 0xFF.
 *
 * @export
 * @param byte Number to convert into a hex string.
 * @returns String with hex value, padded to always have 2 characters.
 */
function byteToHexStrFast(byte) {
    return byte.toString(16).toUpperCase().padStart(2, '0');
}
/**
 * Converts a Uint8Array into a string with base 16 hex digits. It doesn't
 * include an opening '0x'.
 *
 * @export
 * @param byteArray Uint8Array to convert to hex.
 * @returns String with base 16 hex digits.
 */
function byteArrayToHexStr(byteArray) {
    return byteArray.reduce(function (accumulator, current) {
        return accumulator + current.toString(16).toUpperCase().padStart(2, '0');
    }, '');
}
/**
 * Concatenates an array of Uint8Arrays into a single Uint8Array.
 *
 * @export
 * @param arraysToConcat Arrays to concatenate.
 * @returns Single concatenated Uint8Array.
 */
function concatUint8Arrays(arraysToConcat) {
    var fullLength = arraysToConcat.reduce(function (accumulator, currentValue) { return accumulator + currentValue.length; }, 0);
    var combined = new Uint8Array(fullLength);
    arraysToConcat.reduce(function (accumulator, currentArray) {
        combined.set(currentArray, accumulator);
        return accumulator + currentArray.length;
    }, 0);
    return combined;
}
//# sourceMappingURL=utils.js.map

/***/ }),

/***/ "./src/lib/libraries/extensions/library-cards.js":
/*!*******************************************************!*\
  !*** ./src/lib/libraries/extensions/library-cards.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _cards_music_jsx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cards/music.jsx */ "./src/lib/libraries/extensions/cards/music.jsx");
/* harmony import */ var _cards_pen_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cards/pen.jsx */ "./src/lib/libraries/extensions/cards/pen.jsx");
/* harmony import */ var _cards_videoSensing_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cards/videoSensing.jsx */ "./src/lib/libraries/extensions/cards/videoSensing.jsx");
/* harmony import */ var _cards_faceSensing_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./cards/faceSensing.jsx */ "./src/lib/libraries/extensions/cards/faceSensing.jsx");
/* harmony import */ var _cards_sarduHandGestures_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./cards/sarduHandGestures.jsx */ "./src/lib/libraries/extensions/cards/sarduHandGestures.jsx");
/* harmony import */ var _cards_text2speech_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./cards/text2speech.jsx */ "./src/lib/libraries/extensions/cards/text2speech.jsx");
/* harmony import */ var _cards_translate_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cards/translate.jsx */ "./src/lib/libraries/extensions/cards/translate.jsx");
/* harmony import */ var _cards_makeymakey_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./cards/makeymakey.jsx */ "./src/lib/libraries/extensions/cards/makeymakey.jsx");
/* harmony import */ var _cards_microbit_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./cards/microbit.jsx */ "./src/lib/libraries/extensions/cards/microbit.jsx");
/* harmony import */ var _cards_microbitMore_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./cards/microbitMore.jsx */ "./src/lib/libraries/extensions/cards/microbitMore.jsx");
/* harmony import */ var _cards_ev3_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./cards/ev3.jsx */ "./src/lib/libraries/extensions/cards/ev3.jsx");
/* harmony import */ var _cards_boost_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./cards/boost.jsx */ "./src/lib/libraries/extensions/cards/boost.jsx");
/* harmony import */ var _cards_wedo2_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./cards/wedo2.jsx */ "./src/lib/libraries/extensions/cards/wedo2.jsx");
/* harmony import */ var _cards_gdxfor_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./cards/gdxfor.jsx */ "./src/lib/libraries/extensions/cards/gdxfor.jsx");
/* harmony import */ var _cards_iort_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./cards/iort.jsx */ "./src/lib/libraries/extensions/cards/iort.jsx");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.
// Generated by scripts/hardware-manifest-index.cjs from individual manifests.















/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([_cards_music_jsx__WEBPACK_IMPORTED_MODULE_0__["default"], _cards_pen_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], _cards_videoSensing_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], _cards_faceSensing_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], _cards_sarduHandGestures_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], _cards_text2speech_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], _cards_translate_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], _cards_makeymakey_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], _cards_microbit_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], _cards_microbitMore_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], _cards_ev3_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], _cards_boost_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], _cards_wedo2_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], _cards_gdxfor_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], _cards_iort_jsx__WEBPACK_IMPORTED_MODULE_14__["default"]]);

/***/ }),

/***/ "./src/components/connection-modal/auto-scanning-step.jsx":
/*!****************************************************************!*\
  !*** ./src/components/connection-modal/auto-scanning-step.jsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PHASES: () => (/* binding */ PHASES),
/* harmony export */   "default": () => (/* binding */ AutoScanningStep)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! keymirror */ "./node_modules/keymirror/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(keymirror__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/balanced-formatted-message.jsx */ "./src/containers/balanced-formatted-message.jsx");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _dots_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dots.jsx */ "./src/components/connection-modal/dots.jsx");
/* harmony import */ var _no_devices_found_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./no-devices-found.jsx */ "./src/components/connection-modal/no-devices-found.jsx");
/* harmony import */ var _close_button_icon_close_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../close-button/icon--close.svg */ "./src/components/close-button/icon--close.svg");
/* harmony import */ var _icons_back_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./icons/back.svg */ "./src/components/connection-modal/icons/back.svg");
/* harmony import */ var _icons_bluetooth_white_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./icons/bluetooth-white.svg */ "./src/components/connection-modal/icons/bluetooth-white.svg");
/* harmony import */ var _icons_enter_update_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./icons/enter-update.svg */ "./src/components/connection-modal/icons/enter-update.svg");
/* harmony import */ var _icons_searching_png__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./icons/searching.png */ "./src/components/connection-modal/icons/searching.png");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
/* harmony import */ var _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
















const PHASES = keymirror__WEBPACK_IMPORTED_MODULE_2___default()({
  prescan: null,
  pressbutton: null,
  notfound: null
});
const AutoScanningStep = props => {
  // Offer to update both during scan and after a failed scan, as long there's an update function.
  // It's possible the scan will find "some" device but not the desired device,
  // so don't limit the update offer to just the PHASES.notfound case.
  const showUpdate = !!(props.onUpdatePeripheral && (props.phase === PHASES.pressbutton || props.phase === PHASES.notfound));
  const connectionButton = props.arduinoStyle ? _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_14__["default"].controlButton : _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].connectionButton;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].activityArea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].activityAreaInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].centeredRow
  }, props.phase === PHASES.prescan && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].radarBig,
    src: _icons_searching_png__WEBPACK_IMPORTED_MODULE_12__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bluetoothCenteredIcon,
    src: _icons_bluetooth_white_svg__WEBPACK_IMPORTED_MODULE_10__
  })), props.phase === PHASES.pressbutton && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].radarBig, _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].radarSpin),
    src: _icons_searching_png__WEBPACK_IMPORTED_MODULE_12__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].connectionTipIcon,
    src: props.connectionTipIconURL
  })), props.phase === PHASES.notfound && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_no_devices_found_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
    automatic: true
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomArea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].instructions)
  }, props.phase === PHASES.prescan && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Have your device nearby, then begin searching.",
    id: "gui.connection.auto-scanning.prescan"
  }), props.phase === PHASES.pressbutton && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Press the button on your device.",
    id: "gui.connection.auto-scanning.pressbutton"
  })), showUpdate && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].instructions)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    defaultMessage: "If you don't see your device, you may need to update it to work with Scratch.",
    description: "Prompt for updating a peripheral device",
    id: "gui.connection.auto-scanning.updatePeripheralPrompt"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dots_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomAreaItem,
    counter: 0,
    total: 3
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].buttonRow)
  }, props.phase === PHASES.prescan && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: connectionButton,
    onClick: props.onStartScan
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Start Searching",
    id: "gui.connection.auto-scanning.start-search"
  })), props.phase === PHASES.pressbutton && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].segmentedButton
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    disabled: true,
    className: connectionButton
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Searching...",
    id: "gui.connection.connecting-searchbutton"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: connectionButton,
    onClick: props.onRefresh
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].abortConnectingIcon,
    src: _close_button_icon_close_svg__WEBPACK_IMPORTED_MODULE_8__
  }))), props.phase === PHASES.notfound && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: connectionButton,
    onClick: props.onRefresh
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].buttonIconLeft,
    src: _icons_back_svg__WEBPACK_IMPORTED_MODULE_9__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Try again",
    id: "gui.connection.auto-scanning.try-again"
  })), showUpdate && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].bottomAreaItem, connectionButton),
    onClick: props.onUpdatePeripheral
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Update my Device",
    id: "gui.connection.auto-scanning.updatePeripheralButton"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].buttonIconRight,
    src: _icons_enter_update_svg__WEBPACK_IMPORTED_MODULE_11__
  })))));
};
AutoScanningStep.propTypes = {
  arduinoStyle: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().bool),
  connectionTipIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().string),
  onRefresh: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().func),
  onStartScan: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().func),
  onUpdatePeripheral: (prop_types__WEBPACK_IMPORTED_MODULE_15___default().func),
  phase: prop_types__WEBPACK_IMPORTED_MODULE_15___default().oneOf(Object.keys(PHASES))
};
AutoScanningStep.defaultProps = {
  phase: PHASES.prescan
};


/***/ }),

/***/ "./src/components/connection-modal/connected-step.jsx":
/*!************************************************************!*\
  !*** ./src/components/connection-modal/connected-step.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./peripheral-activity.jsx */ "./src/components/connection-modal/peripheral-activity.jsx");
/* harmony import */ var _dots_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./dots.jsx */ "./src/components/connection-modal/dots.jsx");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_6__);








const ConnectedStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  bluetoothClassName: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].bluetoothConnectedIcon,
  connectionIconURL: props.connectionIconURL
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].bottomArea
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].instructions)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Connected",
  id: "gui.connection.connected"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dots_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  success: true,
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].bottomAreaItem,
  total: 3
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].cornerButtons)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
  className: classnames__WEBPACK_IMPORTED_MODULE_6___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].redButton, _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].connectionButton),
  onClick: props.onDisconnect
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Disconnect",
  id: "gui.connection.disconnect"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].connectionButton,
  onClick: props.onCancel
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Go to Editor",
  id: "gui.connection.go-to-editor"
})))));
ConnectedStep.propTypes = {
  connectionIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().string).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onDisconnect: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ConnectedStep);

/***/ }),

/***/ "./src/components/connection-modal/connecting-step.jsx":
/*!*************************************************************!*\
  !*** ./src/components/connection-modal/connecting-step.jsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./peripheral-activity.jsx */ "./src/components/connection-modal/peripheral-activity.jsx");
/* harmony import */ var _dots_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./dots.jsx */ "./src/components/connection-modal/dots.jsx");
/* harmony import */ var _close_button_icon_close_svg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../close-button/icon--close.svg */ "./src/components/close-button/icon--close.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");









const ConnectingStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  bluetoothClassName: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].bluetoothConnectingIcon,
  connectionIconURL: props.connectionIconURL
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].bottomArea
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].instructions)
}, props.connectingMessage), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dots_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].bottomAreaItem,
  counter: 1,
  total: 3
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].segmentedButton)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
  disabled: true,
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].connectionButton
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Connecting...",
  id: "gui.connection.connecting-cancelbutton"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].connectionButton,
  onClick: props.onDisconnect
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_7__["default"].abortConnectingIcon,
  src: _close_button_icon_close_svg__WEBPACK_IMPORTED_MODULE_6__
})))));
ConnectingStep.propTypes = {
  connectingMessage: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().node).isRequired,
  connectionIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().string).isRequired,
  onDisconnect: (prop_types__WEBPACK_IMPORTED_MODULE_8___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ConnectingStep);

/***/ }),

/***/ "./src/components/connection-modal/connection-modal.jsx":
/*!**************************************************************!*\
  !*** ./src/components/connection-modal/connection-modal.jsx ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PHASES: () => (/* binding */ PHASES),
/* harmony export */   "default": () => (/* binding */ ConnectionModalComponent)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! keymirror */ "./node_modules/keymirror/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(keymirror__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _containers_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/scanning-step.jsx */ "./src/containers/scanning-step.jsx");
/* harmony import */ var _containers_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../containers/auto-scanning-step.jsx */ "./src/containers/auto-scanning-step.jsx");
/* harmony import */ var _connecting_step_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./connecting-step.jsx */ "./src/components/connection-modal/connecting-step.jsx");
/* harmony import */ var _connected_step_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./connected-step.jsx */ "./src/components/connection-modal/connected-step.jsx");
/* harmony import */ var _error_step_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./error-step.jsx */ "./src/components/connection-modal/error-step.jsx");
/* harmony import */ var _unavailable_step_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./unavailable-step.jsx */ "./src/components/connection-modal/unavailable-step.jsx");
/* harmony import */ var _update_peripheral_step_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./update-peripheral-step.jsx */ "./src/components/connection-modal/update-peripheral-step.jsx");
/* harmony import */ var _microbit_firmware_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./microbit-firmware.jsx */ "./src/components/connection-modal/microbit-firmware.jsx");
/* harmony import */ var _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }















const PHASES = keymirror__WEBPACK_IMPORTED_MODULE_1___default()({
  scanning: null,
  connecting: null,
  connected: null,
  error: null,
  unavailable: null,
  updatePeripheral: null
});
const ConnectionModalComponent = props => {
  const arduinoStyle = ['microbit', 'microbitMore', 'sarduBlockMicrobit'].includes(props.extensionId);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: arduinoStyle ? "".concat(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].modalContent, " ").concat(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].arduinoModalContent, " ").concat(_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__["default"].connectionPrompt) : _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].modalContent,
    contentLabel: props.name,
    headerClassName: arduinoStyle ? "".concat(_arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__["default"].header, " ").concat(_connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].arduinoModalHeader) : _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].header,
    headerImage: props.connectionSmallIconURL,
    id: "connectionModal",
    onHelp: props.onHelp,
    onRequestClose: props.onCancel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_13__["default"].body,
    style: props.firmwareBusy ? {
      display: 'none'
    } : undefined
  }, props.phase === PHASES.scanning && !props.useAutoScan && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], _extends({}, props, {
    arduinoStyle: arduinoStyle
  })), props.phase === PHASES.scanning && props.useAutoScan && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_containers_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], _extends({}, props, {
    arduinoStyle: arduinoStyle
  })), props.phase === PHASES.connecting && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_connecting_step_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], props), props.phase === PHASES.connected && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_connected_step_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], props), props.phase === PHASES.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_error_step_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], props), props.phase === PHASES.unavailable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_unavailable_step_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], props), props.phase === PHASES.updatePeripheral && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_update_peripheral_step_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], props)), props.extensionId === 'microbit' && props.phase !== PHASES.connected && props.phase !== PHASES.connecting && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_microbit_firmware_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    busy: props.firmwareBusy,
    result: props.firmwareResult,
    error: props.firmwareError,
    onPrepare: props.onPrepareFirmware
  }));
};
ConnectionModalComponent.propTypes = {
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string),
  firmwareBusy: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().bool),
  firmwareResult: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string),
  firmwareError: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string),
  onPrepareFirmware: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().func),
  onScanTimeout: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().func),
  connectingMessage: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().node).isRequired,
  connectionSmallIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string),
  connectionTipIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().node),
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().func).isRequired,
  onHelp: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().func).isRequired,
  phase: prop_types__WEBPACK_IMPORTED_MODULE_14___default().oneOf(Object.keys(PHASES)).isRequired,
  title: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().string).isRequired,
  useAutoScan: (prop_types__WEBPACK_IMPORTED_MODULE_14___default().bool).isRequired
};
ConnectionModalComponent.defaultProps = {
  connectingMessage: 'Connecting'
};


/***/ }),

/***/ "./src/components/connection-modal/dots.jsx":
/*!**************************************************!*\
  !*** ./src/components/connection-modal/dots.jsx ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");





const Dots = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(props.className, _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].dotsRow)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].dotsHolder, {
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].dotsHolderError]: props.error,
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].dotsHolderSuccess]: props.success
  })
}, Array(props.total).fill(0).map((_, i) => {
  let type = 'inactive';
  if (props.counter === i) type = 'active';
  if (props.success) type = 'success';
  if (props.error) type = 'error';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Dot, {
    key: "dot-".concat(i),
    type: type
  });
})));
Dots.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  counter: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number),
  error: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  success: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  total: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().number)
};
const Dot = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].dot, {
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].inactiveStepDot]: props.type === 'inactive',
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].activeStepDot]: props.type === 'active',
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].successDot]: props.type === 'success',
    [_connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].errorDot]: props.type === 'error'
  })
});
Dot.propTypes = {
  type: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Dots);

/***/ }),

/***/ "./src/components/connection-modal/error-step.jsx":
/*!********************************************************!*\
  !*** ./src/components/connection-modal/error-step.jsx ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./peripheral-activity.jsx */ "./src/components/connection-modal/peripheral-activity.jsx");
/* harmony import */ var _failure_actions_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./failure-actions.jsx */ "./src/components/connection-modal/failure-actions.jsx");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");








const ErrorStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_peripheral_activity_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
  connectionIconURL: props.connectionIconURL
}), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].bottomArea
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].instructions)
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Oops, looks like something went wrong.",
  id: "gui.connection.error.errorMessage"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_failure_actions_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
  onScanning: props.onScanning,
  onHelp: props.onHelp,
  retryLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Try again",
    id: "gui.connection.error.tryagainbutton"
  }),
  helpLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Help",
    id: "gui.connection.error.helpbutton"
  })
})));
ErrorStep.propTypes = {
  connectionIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().string).isRequired,
  onHelp: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onScanning: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ErrorStep);

/***/ }),

/***/ "./src/components/connection-modal/failure-actions.jsx":
/*!*************************************************************!*\
  !*** ./src/components/connection-modal/failure-actions.jsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _dots_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dots.jsx */ "./src/components/connection-modal/dots.jsx");
/* harmony import */ var _icons_help_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./icons/help.svg */ "./src/components/connection-modal/icons/help.svg");
/* harmony import */ var _icons_back_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icons/back.svg */ "./src/components/connection-modal/icons/back.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");








const FailureActions = _ref => {
  let {
    onScanning,
    onHelp,
    retryLabel,
    helpLabel
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dots_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    error: true,
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].bottomAreaItem,
    total: 3
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].buttonRow)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].connectionButton,
    onClick: onScanning
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].buttonIconLeft, _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].buttonIconBack),
    src: _icons_back_svg__WEBPACK_IMPORTED_MODULE_5__
  }), retryLabel), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].connectionButton,
    onClick: onHelp
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].buttonIconLeft,
    src: _icons_help_svg__WEBPACK_IMPORTED_MODULE_4__
  }), helpLabel)));
};
FailureActions.propTypes = {
  onScanning: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onHelp: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  retryLabel: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().node).isRequired,
  helpLabel: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().node).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FailureActions);

/***/ }),

/***/ "./src/components/connection-modal/microbit-firmware.jsx":
/*!***************************************************************!*\
  !*** ./src/components/connection-modal/microbit-firmware.jsx ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");




const MicrobitFirmware = _ref => {
  let {
    busy,
    result,
    error,
    onPrepare
  } = _ref;
  const guide = 'https://scratch.mit.edu/microbit';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_2__["default"].firmwarePreparation
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_2__["default"].buttonRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
    href: guide,
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.guide",
    defaultMessage: "Official preparation guide"
  })), onPrepare && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_2__["default"].connectionButton,
    disabled: busy,
    onClick: onPrepare
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.prepare",
    defaultMessage: "Download and install"
  }))), onPrepare && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.downloadSource",
    defaultMessage: "Download of the official {firmware} firmware",
    values: {
      firmware: 'Scratch'
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    role: "status",
    "aria-live": "polite"
  }, busy && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.busy",
    defaultMessage: "Preparing the program. Complete the confirmation windows. Do not unplug the board during transfer."
  }), result === 'cancelled' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.cancelled",
    defaultMessage: "Preparation cancelled. No program was written to the board."
  }), result === 'transferred' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.transferred",
    defaultMessage: "HEX transfer completed. Wait for the board to restart, then select it in the device search. Firmware operation is confirmed only by a successful connection."
  }), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.microbitFirmware.error",
    defaultMessage: "Preparation could not be completed: {error}",
    values: {
      error
    }
  })));
};
MicrobitFirmware.propTypes = {
  busy: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool),
  result: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  error: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  onPrepare: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MicrobitFirmware);

/***/ }),

/***/ "./src/components/connection-modal/no-devices-found.jsx":
/*!**************************************************************!*\
  !*** ./src/components/connection-modal/no-devices-found.jsx ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _icons_warning_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icons/warning.svg */ "./src/components/connection-modal/icons/warning.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }





const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_0__.defineMessages)({
  automatic: {
    "id": "gui.connection.auto-scanning.noPeripheralsFound",
    "defaultMessage": "No devices found"
  },
  manual: {
    "id": "gui.connection.scanning.noPeripheralsFound",
    "defaultMessage": "No devices found"
  }
});
const NoDevicesFound = _ref => {
  let {
    automatic
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].helpStepImage,
    src: _icons_warning_svg__WEBPACK_IMPORTED_MODULE_2__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, _extends({
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].helpStepText
  }, messages[automatic ? 'automatic' : 'manual'])));
};
NoDevicesFound.propTypes = {
  automatic: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (NoDevicesFound);

/***/ }),

/***/ "./src/components/connection-modal/peripheral-activity.jsx":
/*!*****************************************************************!*\
  !*** ./src/components/connection-modal/peripheral-activity.jsx ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _icons_bluetooth_white_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./icons/bluetooth-white.svg */ "./src/components/connection-modal/icons/bluetooth-white.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");





const PeripheralActivity = _ref => {
  let {
    bluetoothClassName,
    connectionIconURL
  } = _ref;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].activityArea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_1__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].centeredRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].peripheralActivity
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_3__["default"].peripheralActivityIcon,
    src: connectionIconURL
  }), bluetoothClassName && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: bluetoothClassName,
    src: _icons_bluetooth_white_svg__WEBPACK_IMPORTED_MODULE_2__
  }))));
};
PeripheralActivity.propTypes = {
  bluetoothClassName: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  connectionIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PeripheralActivity);

/***/ }),

/***/ "./src/components/connection-modal/peripheral-tile.jsx":
/*!*************************************************************!*\
  !*** ./src/components/connection-modal/peripheral-tile.jsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");







class PeripheralTile extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default()(this, ['handleConnecting']);
  }
  handleConnecting() {
    this.props.onConnecting(this.props.peripheralId);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTile
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileName
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileImage,
      src: this.props.connectionSmallIconURL
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileNameWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileNameLabel
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Device name",
      id: "gui.connection.peripheral-name-label"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileNameText
    }, this.props.name))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].peripheralTileWidgets
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].signalStrengthMeter
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].signalBar, {
        [_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].greenBar]: this.props.rssi > -80
      })
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].signalBar, {
        [_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].greenBar]: this.props.rssi > -60
      })
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].signalBar, {
        [_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].greenBar]: this.props.rssi > -40
      })
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].signalBar, {
        [_connection_modal_css__WEBPACK_IMPORTED_MODULE_5__["default"].greenBar]: this.props.rssi > -20
      })
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      onClick: this.handleConnecting
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
      defaultMessage: "Connect",
      id: "gui.connection.connect"
    }))));
  }
}
PeripheralTile.propTypes = {
  connectionSmallIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  onConnecting: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().func),
  peripheralId: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().string),
  rssi: (prop_types__WEBPACK_IMPORTED_MODULE_6___default().number)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (PeripheralTile);

/***/ }),

/***/ "./src/components/connection-modal/scanning-step.jsx":
/*!***********************************************************!*\
  !*** ./src/components/connection-modal/scanning-step.jsx ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../containers/balanced-formatted-message.jsx */ "./src/containers/balanced-formatted-message.jsx");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _peripheral_tile_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./peripheral-tile.jsx */ "./src/components/connection-modal/peripheral-tile.jsx");
/* harmony import */ var _dots_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dots.jsx */ "./src/components/connection-modal/dots.jsx");
/* harmony import */ var _no_devices_found_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./no-devices-found.jsx */ "./src/components/connection-modal/no-devices-found.jsx");
/* harmony import */ var _icons_enter_update_svg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./icons/enter-update.svg */ "./src/components/connection-modal/icons/enter-update.svg");
/* harmony import */ var _icons_searching_png__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./icons/searching.png */ "./src/components/connection-modal/icons/searching.png");
/* harmony import */ var _icons_refresh_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./icons/refresh.svg */ "./src/components/connection-modal/icons/refresh.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
/* harmony import */ var _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../arduino-code-panel/arduino-code-panel.css */ "./src/components/arduino-code-panel/arduino-code-panel.css");














const ScanningStep = props => {
  const showUpdate = !!(props.onUpdatePeripheral && !props.scanning);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].activityArea
  }, props.scanning ? props.peripheralList.length === 0 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].activityAreaInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].centeredRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].radarSmall, _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].radarSpin),
    src: _icons_searching_png__WEBPACK_IMPORTED_MODULE_9__
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Looking for devices",
    id: "gui.connection.scanning.lookingforperipherals"
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].peripheralTilePane
  }, props.peripheralList.map(peripheral => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_peripheral_tile_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    connectionSmallIconURL: props.connectionSmallIconURL,
    key: peripheral.peripheralId,
    name: peripheral.name,
    peripheralId: peripheral.peripheralId,
    rssi: peripheral.rssi,
    onConnecting: props.onConnecting
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].centeredRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_no_devices_found_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].bottomArea
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].instructions)
  }, (props.scanning || props.peripheralList.length > 0) &&
  /*#__PURE__*/
  // Show this message if we're still scanning OR if we've found devices
  react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Select your device in the list above.",
    id: "gui.connection.scanning.instructions"
  }), showUpdate &&
  /*#__PURE__*/
  // Show this message if we're done scanning AND we can update
  // Note that it's possible the list includes devices but does not include the desired device,
  // so don't limit this message to the (props.peripheralList.length === 0) case
  react__WEBPACK_IMPORTED_MODULE_1__.createElement(_containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    defaultMessage: "If you don't see your device, you may need to update it to work with Scratch.",
    description: "Prompt for updating a peripheral device",
    id: "gui.connection.scanning.updatePeripheralPrompt"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dots_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].bottomAreaItem,
    counter: 0,
    total: 3
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].buttonRow)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: props.arduinoStyle ? _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__["default"].controlButton : _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].connectionButton,
    onClick: props.onRefresh
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Refresh",
    id: "gui.connection.search"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].buttonIconRight,
    src: _icons_refresh_svg__WEBPACK_IMPORTED_MODULE_10__
  })), showUpdate && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: props.arduinoStyle ? _arduino_code_panel_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_12__["default"].controlButton : _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].connectionButton,
    onClick: props.onUpdatePeripheral
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Update my Device",
    id: "gui.connection.scanning.updatePeripheralButton"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_11__["default"].buttonIconRight,
    src: _icons_enter_update_svg__WEBPACK_IMPORTED_MODULE_8__
  })))));
};
ScanningStep.propTypes = {
  arduinoStyle: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool),
  connectionSmallIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
  onConnecting: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onRefresh: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  onUpdatePeripheral: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func),
  peripheralList: prop_types__WEBPACK_IMPORTED_MODULE_13___default().arrayOf(prop_types__WEBPACK_IMPORTED_MODULE_13___default().shape({
    name: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
    rssi: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().number),
    peripheralId: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string)
  })),
  scanning: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().bool).isRequired
};
ScanningStep.defaultProps = {
  peripheralList: [],
  scanning: true
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ScanningStep);

/***/ }),

/***/ "./src/components/connection-modal/unavailable-step.jsx":
/*!**************************************************************!*\
  !*** ./src/components/connection-modal/unavailable-step.jsx ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _failure_actions_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./failure-actions.jsx */ "./src/components/connection-modal/failure-actions.jsx");
/* harmony import */ var _icons_bluetooth_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./icons/bluetooth.svg */ "./src/components/connection-modal/icons/bluetooth.svg");
/* harmony import */ var _icons_scratchlink_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./icons/scratchlink.svg */ "./src/components/connection-modal/icons/scratchlink.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");








const UnavailableStep = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].body
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].activityArea
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].scratchLinkHelp
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].scratchLinkHelpStep
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepNumber
}, '1'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepImage
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].scratchLinkIcon,
  src: _icons_scratchlink_svg__WEBPACK_IMPORTED_MODULE_5__
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepText
}, props.linkUnavailableMessage || /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Make sure you have Scratch Link installed and running",
  id: "gui.connection.unavailable.installscratchlink"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].scratchLinkHelpStep
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepNumber
}, '2'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepImage
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].scratchLinkIcon,
  src: _icons_bluetooth_svg__WEBPACK_IMPORTED_MODULE_4__
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].helpStepText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
  defaultMessage: "Check that Bluetooth is enabled",
  id: "gui.connection.unavailable.enablebluetooth"
}))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
  className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_6__["default"].bottomArea
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_failure_actions_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
  onScanning: props.onScanning,
  onHelp: props.onHelp,
  retryLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Try again",
    id: "gui.connection.unavailable.tryagainbutton"
  }),
  helpLabel: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_0__.FormattedMessage, {
    defaultMessage: "Help",
    id: "gui.connection.unavailable.helpbutton"
  })
})));
UnavailableStep.propTypes = {
  linkUnavailableMessage: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().node),
  onHelp: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func),
  onScanning: (prop_types__WEBPACK_IMPORTED_MODULE_7___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (UnavailableStep);

/***/ }),

/***/ "./src/components/connection-modal/update-peripheral-step.jsx":
/*!********************************************************************!*\
  !*** ./src/components/connection-modal/update-peripheral-step.jsx ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var regenerator_runtime_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! regenerator-runtime/runtime */ "./node_modules/regenerator-runtime/runtime.js");
/* harmony import */ var regenerator_runtime_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(regenerator_runtime_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! keymirror */ "./node_modules/keymirror/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(keymirror__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../containers/balanced-formatted-message.jsx */ "./src/containers/balanced-formatted-message.jsx");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _progress_ring_progress_ring_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../progress-ring/progress-ring.jsx */ "./src/components/progress-ring/progress-ring.jsx");
/* harmony import */ var _icons_back_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./icons/back.svg */ "./src/components/connection-modal/icons/back.svg");
/* harmony import */ var _icons_send_update_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./icons/send-update.svg */ "./src/components/connection-modal/icons/send-update.svg");
/* harmony import */ var _icons_send_update_white_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./icons/send-update-white.svg */ "./src/components/connection-modal/icons/send-update-white.svg");
/* harmony import */ var _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./connection-modal.css */ "./src/components/connection-modal/connection-modal.css");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }















/** @enum{string} UPDATE_ACTIVITY */
const UPDATE_ACTIVITY = keymirror__WEBPACK_IMPORTED_MODULE_5___default()({
  getReady: null,
  sendUpdate: null,
  results: null
});
const microBitFirmwareUrl = 'https://microbit.org/get-started/user-guide/firmware/';
class UpdatePeripheralStep extends react__WEBPACK_IMPORTED_MODULE_3__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_4___default()(this, ['handleSendUpdate']);
    this.state = {
      /** @type {UPDATE_ACTIVITY} */
      activity: UPDATE_ACTIVITY.getReady,
      /** @type {number} */
      progressPercentage: 0,
      /** @type {Error?} */
      err: null,
      /** @type {any} */
      res: null
    };
  }
  handleSendUpdate() {
    var _this = this;
    return _asyncToGenerator(function* () {
      _this.setState({
        activity: UPDATE_ACTIVITY.sendUpdate,
        progress: 0,
        err: null,
        res: null
      });
      try {
        const res = yield _this.props.onSendPeripheralUpdate(progress => {
          // On my computer, I get a progress update every 0.005% or so.
          // Rendering the progress ring is a little expensive, so filtering updates here reduces the CPU load.
          // Updating every 1% doesn't look very smooth, but 0.5% (1/200) looks good to me.
          _this.setState({
            progressPercentage: Math.floor(progress * 200) / 2
          });
        });
        _this.setState({
          activity: UPDATE_ACTIVITY.results,
          res
        });
      } catch (err) {
        _this.setState({
          activity: UPDATE_ACTIVITY.results,
          err
        });
      }
    })();
  }
  renderGetReady() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].activityArea
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].scratchLinkHelp
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].scratchLinkHelpStep
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].helpStepNumber
    }, '1'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("img", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].helpStepImage,
      src: this.props.connectionSmallIconURL
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].helpStepText,
      defaultMessage: "Connect your {extensionName} to this device using a USB cable.",
      id: "gui.connection.updatePeripheral.microBitConnect",
      values: {
        extensionName: this.props.name
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].scratchLinkHelpStep
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].helpStepNumber
    }, '2'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("img", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].helpStepImage,
      src: _icons_send_update_svg__WEBPACK_IMPORTED_MODULE_10__
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Press \"Do Update\" and allow the update to complete.",
      id: "gui.connection.updatePeripheral.pressUpdate"
    }))));
  }
  renderSendUpdate() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].activityArea
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_progress_ring_progress_ring_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
      sizePx: 36,
      value: this.state.progressPercentage,
      max: 100
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Updating {progressPercentage}%",
      id: "gui.connection.updatePeripheral.progress",
      values: {
        progressPercentage: Math.floor(this.state.progressPercentage)
      }
    }));
  }
  renderResults() {
    let resultsContent;
    if (this.state.err === null) {
      resultsContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Update successful!",
        id: "gui.connection.updatePeripheral.updateSuccessful"
      });
    } else if (this.state.err.name === 'AbortError' || this.state.err.name === 'NotFoundError') {
      resultsContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        id: "gui.sarduBlock.microbitFirmware.webUsbCancelled",
        defaultMessage: "Preparation cancelled. No program was written to the board."
      });
    } else if (this.state.err.message === 'No valid interfaces found.') {
      // this is a special case where the micro:bit's communication firmware is too old to support WebUSB
      resultsContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
        defaultMessage: "Please visit this link to update your micro:bit firmware: {microBitFirmwareLink}",
        description: "Message to indicate that the special micro:bit interface firmware needs to be updated",
        id: "gui.connection.updatePeripheral.updateMicroBitFirmware",
        values: {
          microBitFirmwareLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("a", {
            rel: "noopener noreferrer",
            target: "_blank",
            href: microBitFirmwareUrl
          }, microBitFirmwareUrl)
        }
      });
    } else {
      resultsContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
        className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].scratchLinkError
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].centeredRow,
        defaultMessage: "Update failed.",
        id: "gui.connection.updatePeripheral.updateFailed"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("textarea", {
        className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].scratchLinkErrorDetails,
        readOnly: true
      }, this.state.err.message));
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].activityArea
    }, resultsContent);
  }
  render() {
    const showGetReady = this.state.activity === UPDATE_ACTIVITY.getReady;
    const showSendUpdate = this.state.activity === UPDATE_ACTIVITY.sendUpdate;
    const showResults = this.state.activity === UPDATE_ACTIVITY.results;
    const showBadResults = showResults && !!this.state.err;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].body
    }, showGetReady && this.renderGetReady(), showSendUpdate && this.renderSendUpdate(), showResults && this.renderResults(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].bottomArea
    }, !showResults && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_containers_balanced_formatted_message_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].bottomAreaItem,
      defaultMessage: 'Do not leave or reload Scratch or disconnect your {extensionName} ' + 'until the update is complete.',
      description: "Notice to not disrupt the peripheral update process",
      id: "gui.connection.updatePeripheral.doNotDisconnect",
      values: {
        extensionName: this.props.name
      }
    }), !showSendUpdate && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].bottomAreaItem, _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].buttonRow)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("button", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].connectionButton,
      onClick: this.props.onScanning
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("img", {
      className: classnames__WEBPACK_IMPORTED_MODULE_2___default()(_connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].buttonIconLeft, _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].buttonIconBack),
      src: _icons_back_svg__WEBPACK_IMPORTED_MODULE_9__
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Go Back",
      id: "gui.connection.updatePeripheral.goBackButton"
    })), (showGetReady || showBadResults) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("button", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].connectionButton,
      onClick: this.handleSendUpdate
    }, showGetReady && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Do Update",
      id: "gui.connection.updatePeripheral.updateNowButton"
    }), showBadResults && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
      defaultMessage: "Try Again",
      id: "gui.connection.updatePeripheral.updateAgainButton"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("img", {
      className: _connection_modal_css__WEBPACK_IMPORTED_MODULE_12__["default"].buttonIconRight,
      src: _icons_send_update_white_svg__WEBPACK_IMPORTED_MODULE_11__
    })))));
  }
}
UpdatePeripheralStep.propTypes = {
  connectionSmallIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().string).isRequired,
  onScanning: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired,
  onSendPeripheralUpdate: (prop_types__WEBPACK_IMPORTED_MODULE_13___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (UpdatePeripheralStep);

/***/ }),

/***/ "./src/components/progress-ring/progress-ring.jsx":
/*!********************************************************!*\
  !*** ./src/components/progress-ring/progress-ring.jsx ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _progress_ring_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./progress-ring.css */ "./src/components/progress-ring/progress-ring.css");
const _excluded = ["className", "max", "sizePx", "strokeWidthPx", "value"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
/**
 * This progress ring is like a progress bar (`<progress />`), but circular.
 * Like `<progress />`, it has a `value` prop and a `max` prop. The `value`
 * prop is the current progress, and the `max` prop is the maximum progress.
 * The `value` prop can be any number between 0 and `max`, inclusive.
 * The `max` prop can be any number greater than 0, and defaults to 1.
 * Indeterminate progress is not supported.
 * The required `sizePx` prop is the outer diameter of the ring, in pixels.
 * The optional `strokeWidthPx` prop is the width of the ring, in pixels.
 */





const ProgressRingComponent = _ref => {
  let {
      className,
      max = 1,
      sizePx,
      strokeWidthPx,
      value
    } = _ref,
    props = _objectWithoutProperties(_ref, _excluded);
  if (typeof strokeWidthPx === 'undefined') {
    strokeWidthPx = sizePx / 6;
  }
  const center = sizePx / 2;
  const diameter = sizePx - strokeWidthPx;
  const radius = diameter / 2;
  const circumference = Math.PI * diameter;
  const offset = circumference * (1 - value / max);
  const ringSvgProps = {
    cx: center,
    cy: center,
    r: radius
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", _extends({
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_progress_ring_css__WEBPACK_IMPORTED_MODULE_2__["default"].progressRing, className),
    style: {
      width: sizePx,
      height: sizePx
    }
  }, props), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", {
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(_progress_ring_css__WEBPACK_IMPORTED_MODULE_2__["default"].progressRingSvg, className),
    viewBox: "0 0 ".concat(sizePx, " ").concat(sizePx)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", _extends({
    className: _progress_ring_css__WEBPACK_IMPORTED_MODULE_2__["default"].progressRingRing
  }, ringSvgProps, {
    style: {
      strokeWidth: "".concat(strokeWidthPx, "px")
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", _extends({
    className: _progress_ring_css__WEBPACK_IMPORTED_MODULE_2__["default"].progressRingValue
  }, ringSvgProps, {
    style: {
      strokeDasharray: circumference,
      strokeDashoffset: offset,
      strokeWidth: "".concat(strokeWidthPx, "px")
    },
    transform: "rotate(-90 ".concat(center, " ").concat(center, ")")
  }))));
};
ProgressRingComponent.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().string),
  max: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number),
  // default = 1
  sizePx: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number).isRequired,
  strokeWidthPx: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number),
  // default = sizePx/6
  value: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().number).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ProgressRingComponent);

/***/ }),

/***/ "./src/containers/auto-scanning-step.jsx":
/*!***********************************************!*\
  !*** ./src/containers/auto-scanning-step.jsx ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/connection-modal/auto-scanning-step.jsx */ "./src/components/connection-modal/auto-scanning-step.jsx");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);





class AutoScanningStep extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handlePeripheralListUpdate', 'handlePeripheralScanTimeout', 'handleStartScan', 'handleRefresh']);
    this.state = {
      phase: _components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__.PHASES.prescan
    };
  }
  componentWillUnmount() {
    // @todo: stop the peripheral scan here
    this.unbindPeripheralUpdates();
  }
  handlePeripheralScanTimeout() {
    this.setState({
      phase: _components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__.PHASES.notfound
    });
    this.unbindPeripheralUpdates();
  }
  handlePeripheralListUpdate(newList) {
    // TODO: sort peripherals by signal strength? so they don't jump around
    const peripheralArray = Object.keys(newList).map(id => newList[id]);
    if (peripheralArray.length > 0) {
      this.props.onConnecting(peripheralArray[0].peripheralId);
    }
  }
  bindPeripheralUpdates() {
    this.props.vm.on('PERIPHERAL_LIST_UPDATE', this.handlePeripheralListUpdate);
    this.props.vm.on('PERIPHERAL_SCAN_TIMEOUT', this.handlePeripheralScanTimeout);
  }
  unbindPeripheralUpdates() {
    this.props.vm.removeListener('PERIPHERAL_LIST_UPDATE', this.handlePeripheralListUpdate);
    this.props.vm.removeListener('PERIPHERAL_SCAN_TIMEOUT', this.handlePeripheralScanTimeout);
  }
  handleRefresh() {
    // @todo: stop the peripheral scan here, it is more important for auto scan
    // due to timeout and cancellation
    this.setState({
      phase: _components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__.PHASES.prescan
    });
    this.unbindPeripheralUpdates();
  }
  handleStartScan() {
    this.bindPeripheralUpdates();
    this.props.vm.scanForPeripheral(this.props.extensionId);
    this.setState({
      phase: _components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__.PHASES.pressbutton
    });
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_connection_modal_auto_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      connectionTipIconURL: this.props.connectionTipIconURL,
      phase: this.state.phase,
      title: this.props.extensionId,
      onRefresh: this.handleRefresh,
      onStartScan: this.handleStartScan,
      onUpdatePeripheral: this.props.onUpdatePeripheral
    });
  }
}
AutoScanningStep.propTypes = {
  connectionTipIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
  onConnecting: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  onUpdatePeripheral: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_4___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default())).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AutoScanningStep);

/***/ }),

/***/ "./src/containers/balanced-formatted-message.jsx":
/*!*******************************************************!*\
  !*** ./src/containers/balanced-formatted-message.jsx ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _balanced_text_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./balanced-text.jsx */ "./src/containers/balanced-text.jsx");
const _excluded = ["className", "resize", "style"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }




const BalancedFormattedMessage = props => {
  const {
      className,
      resize,
      style
    } = props,
    otherProps = _objectWithoutProperties(props, _excluded);
  const balancedTextProps = {
    className,
    resize,
    style
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, otherProps, function () {
    for (var _len = arguments.length, children = new Array(_len), _key = 0; _key < _len; _key++) {
      children[_key] = arguments[_key];
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_balanced_text_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], balancedTextProps, children);
  });
};
BalancedFormattedMessage.propTypes = _objectSpread(_objectSpread({}, react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage.propTypes), {}, {
  resize: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool)
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BalancedFormattedMessage);

/***/ }),

/***/ "./src/containers/balanced-text.jsx":
/*!******************************************!*\
  !*** ./src/containers/balanced-text.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var balance_text__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! balance-text */ "./node_modules/balance-text/balancetext.js");
/* harmony import */ var balance_text__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(balance_text__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_2__);
const _excluded = ["children", "resize", "style"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var s = Object.getOwnPropertySymbols(e); for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (e.includes(n)) continue; t[n] = r[n]; } return t; }
/*
 * Attempts to balance the length of each line of wrapped text.
 * If the text does not wrap, this component will have no effect.
 * See https://developer.chrome.com/blog/css-text-wrap-balance/
 * Patterned after `react-balance-text` with adjustments to support our method of styling.
 * We may want to replace this with react-wrap-balancer once we use React >= 16.8
 */





class BalancedText extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default()(this, ['balanceText', 'handleResize']);
    this.state = {
      forceHide: true
    };
  }
  componentDidMount() {
    self.addEventListener('resize', this.handleResize);
    this.stopHiding();
  }
  componentDidUpdate() {
    this.balanceText();
  }
  componentWillUnmount() {
    self.removeEventListener('resize', this.handleResize);
  }
  handleResize() {
    if (this.props.resize) {
      this.balanceText();
    }
  }
  balanceText() {
    const {
      container
    } = this;
    if (container) {
      balance_text__WEBPACK_IMPORTED_MODULE_1___default()(container, {});
    }
  }
  stopHiding() {
    this.setState({
      forceHide: false
    });
    setTimeout(() => this.balanceText(), 0);
  }
  render() {
    let _this$props = this.props,
      {
        children,
        resize,
        // eslint-disable-line no-unused-vars
        style
      } = _this$props,
      otherProps = _objectWithoutProperties(_this$props, _excluded);
    if (this.state.forceHide) {
      style = Object.assign({}, style, {
        visibility: 'hidden'
      });
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", _extends({}, otherProps, {
      style: style
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("span", {
      ref: container => {
        this.container = container;
      }
    }, children));
  }
}
BalancedText.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().node),
  resize: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().bool),
  style: (prop_types__WEBPACK_IMPORTED_MODULE_3___default().object) // eslint-disable-line react/forbid-prop-types
};
BalancedText.defaultProps = {
  resize: true
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BalancedText);

/***/ }),

/***/ "./src/containers/connection-modal.jsx":
/*!*********************************************!*\
  !*** ./src/containers/connection-modal.jsx ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConnectionModal: () => (/* binding */ ConnectionModal),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../lib/sardu-block-dialogs */ "./src/lib/sardu-block-dialogs.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/connection-modal/connection-modal.jsx */ "./src/components/connection-modal/connection-modal.jsx");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _lib_analytics__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../lib/analytics */ "./src/lib/analytics.js");
/* harmony import */ var _lib_libraries_extensions_index_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/libraries/extensions/index.jsx */ "./src/lib/libraries/extensions/index.jsx");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");
/* harmony import */ var _lib_microbit_update__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/microbit-update */ "./src/lib/microbit-update.js");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }












class ConnectionModal extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default()(this, ['handleScanning', 'handleCancel', 'handleConnected', 'handlePeripheralDisconnected', 'handleConnecting', 'handleDisconnect', 'handleError', 'handleHelp', 'handleSendUpdate', 'handlePrepareFirmware', 'handleFirmwareOffer', 'handleUpdatePeripheral']);
    this.state = {
      firmwareBusy: false,
      firmwareResult: null,
      firmwareError: null,
      extension: _lib_libraries_extensions_index_jsx__WEBPACK_IMPORTED_MODULE_7__["default"].find(ext => ext.extensionId === props.extensionId) || (props.extensionId === 'sarduBlockMicrobit' ? _lib_libraries_extensions_index_jsx__WEBPACK_IMPORTED_MODULE_7__["default"].find(ext => ext.extensionId === 'microbitMore') : null),
      phase: props.vm.getPeripheralIsConnected(props.extensionId) ? _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connected : _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.scanning
    };
  }
  componentDidMount() {
    this._mounted = true;
    this.props.vm.on('PERIPHERAL_CONNECTED', this.handleConnected);
    this.props.vm.on('PERIPHERAL_REQUEST_ERROR', this.handleError);
    this.props.vm.on('PERIPHERAL_DISCONNECTED', this.handlePeripheralDisconnected);
  }
  componentWillUnmount() {
    this._mounted = false;
    this.props.vm.removeListener('PERIPHERAL_CONNECTED', this.handleConnected);
    this.props.vm.removeListener('PERIPHERAL_REQUEST_ERROR', this.handleError);
    this.props.vm.removeListener('PERIPHERAL_DISCONNECTED', this.handlePeripheralDisconnected);
  }
  handlePeripheralDisconnected(event) {
    if (this.props.extensionId !== 'sarduBlockMicrobit' || event !== null && event !== void 0 && event.extensionId && event.extensionId !== this.props.extensionId || this.state.phase !== _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connected || this.props.vm.getPeripheralIsConnected(this.props.extensionId)) return;
    this.props.onCancel();
  }
  handleScanning() {
    this.setState({
      phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.scanning
    });
  }
  handleConnecting(peripheralId) {
    this.props.vm.connectPeripheral(this.props.extensionId, peripheralId);
    this.setState({
      phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connecting
    });
    _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
      category: 'extensions',
      action: 'connecting',
      label: this.props.extensionId
    });
  }
  handleDisconnect() {
    try {
      this.props.vm.disconnectPeripheral(this.props.extensionId);
    } finally {
      this.props.onCancel();
    }
  }
  handleCancel() {
    if (this.state.firmwareBusy) return;
    try {
      // If we're not connected to a peripheral, close the websocket so we stop scanning.
      if (!this.props.vm.getPeripheralIsConnected(this.props.extensionId)) {
        this.props.vm.disconnectPeripheral(this.props.extensionId);
      }
    } finally {
      // Close the modal.
      this.props.onCancel();
    }
  }
  handleError(event) {
    if (this.state.firmwareBusy) return;
    if (event !== null && event !== void 0 && event.extensionId && event.extensionId !== this.props.extensionId) return;
    // Assume errors that come in during scanning phase are the result of not
    // having scratch-link installed.
    if (this.state.phase === _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.scanning || this.state.phase === _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.unavailable) {
      this.setState({
        phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.unavailable
      });
    } else {
      this.setState({
        phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.error
      });
      _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
        category: 'extensions',
        action: 'connecting error',
        label: this.props.extensionId
      });
    }
    if ((event === null || event === void 0 ? void 0 : event.code) !== 'SARDUBLOCK_DEVICE_BUSY') this.handleFirmwareOffer();
  }
  handleConnected(event) {
    if (event !== null && event !== void 0 && event.extensionId && event.extensionId !== this.props.extensionId) return;
    if (!this.props.vm.getPeripheralIsConnected(this.props.extensionId)) return;
    this.setState({
      phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connected
    });
    _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
      category: 'extensions',
      action: 'connected',
      label: this.props.extensionId
    });
    if (['microbit', 'microbitMore', 'sarduBlockMicrobit'].includes(this.props.extensionId)) this.props.onCancel();
  }
  handleHelp() {
    window.open(this.state.extension.helpLink, '_blank');
    _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
      category: 'extensions',
      action: 'help',
      label: this.props.extensionId
    });
  }
  handleUpdatePeripheral() {
    this.setState({
      phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.updatePeripheral
    });
    _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
      category: 'extensions',
      action: 'enter peripheral update flow',
      label: this.props.extensionId
    });
  }
  handleFirmwareOffer() {
    var _this = this;
    return _asyncToGenerator(function* () {
      var _window$sarduBlockDes;
      const api = (_window$sarduBlockDes = window.sarduBlockDesktop) === null || _window$sarduBlockDes === void 0 ? void 0 : _window$sarduBlockDes.microbit;
      if (!(api !== null && api !== void 0 && api.listFirmwareBoards) || _this._firmwareOffered || _this._checkingFirmware || _this.props.extensionId !== 'microbit' || _this._preparingFirmware || _this.props.vm.getPeripheralIsConnected(_this.props.extensionId) || _this.state.phase === _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connecting) return;
      _this._checkingFirmware = true;
      try {
        const result = yield api.listFirmwareBoards();
        const scan = Array.isArray(result) ? {
          volumes: result,
          maintenance: false
        } : result;
        if (!_this._mounted || _this._firmwareOffered || _this._preparingFirmware || _this.props.vm.getPeripheralIsConnected(_this.props.extensionId) || _this.state.phase === _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.connecting) return;
        if (!scan.volumes.length) {
          if (scan.maintenance) _this.setState({
            firmwareError: String(_this.props.intl.locale).startsWith('it') ? 'È stata rilevata l’unità MAINTENANCE. Riavvia la micro:bit in modalità normale e riprova.' : 'A MAINTENANCE drive was detected. Restart the micro:bit in normal mode and try again.'
          });
          return;
        }
        _this._firmwareOffered = true;
        yield _this.handlePrepareFirmware();
      } catch (error) {
        if (_this._mounted) _this.setState({
          firmwareError: error.message
        });
      } finally {
        _this._checkingFirmware = false;
      }
    })();
  }
  handlePrepareFirmware() {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      if (_this2._preparingFirmware) return;
      _this2._firmwareOffered = true;
      _this2._preparingFirmware = true;
      _this2.setState({
        firmwareBusy: true,
        firmwareResult: null,
        firmwareError: null
      });
      try {
        _this2.props.vm.disconnectPeripheral(_this2.props.extensionId);
        const result = yield window.sarduBlockDesktop.microbit.prepareFirmware(_this2.props.extensionId);
        if (_this2._mounted) _this2.setState({
          firmwareResult: result.status,
          phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.scanning
        });
      } catch (error) {
        if (_this2._mounted) _this2.setState({
          firmwareError: error.message,
          phase: _components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__.PHASES.scanning
        });
      } finally {
        _this2._preparingFirmware = false;
        if (_this2._mounted) {
          _this2.setState({
            firmwareBusy: false
          });
          _this2.props.vm.scanForPeripheral(_this2.props.extensionId);
        }
      }
    })();
  }
  /**
   * Handle sending an update to the peripheral.
   * @param {function(number): void} [progressCallback] Optional callback for progress updates in the range of [0..1].
   * @returns {Promise} Resolves when the update is complete.
   */
  handleSendUpdate(progressCallback) {
    _lib_analytics__WEBPACK_IMPORTED_MODULE_6__["default"].event({
      category: 'extensions',
      action: 'send update to peripheral',
      label: this.props.extensionId
    });

    // TODO: get this functionality from the extension
    return (0,_lib_microbit_update__WEBPACK_IMPORTED_MODULE_10__.selectAndUpdateMicroBit)(progressCallback, {
      download: () => (0,_lib_sardu_block_dialogs__WEBPACK_IMPORTED_MODULE_2__.confirmAction)(this.props.intl.formatMessage({
        id: 'gui.sardu.microbitFirmware.webDownload',
        defaultMessage: 'Download and install the micro:bit firmware?\nThe contents of the board will be overwritten.'
      }))
    });
  }
  render() {
    var _window$sarduBlockDes2;
    const nativeFirmware = this.props.extensionId === 'microbit' && ((_window$sarduBlockDes2 = window.sarduBlockDesktop) === null || _window$sarduBlockDes2 === void 0 || (_window$sarduBlockDes2 = _window$sarduBlockDes2.microbit) === null || _window$sarduBlockDes2 === void 0 ? void 0 : _window$sarduBlockDes2.prepareFirmware);
    const canUpdatePeripheral = !nativeFirmware && this.props.extensionId === 'microbit' && (0,_lib_microbit_update__WEBPACK_IMPORTED_MODULE_10__.isMicroBitUpdateSupported)();
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_connection_modal_connection_modal_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      firmwareBusy: this.state.firmwareBusy,
      firmwareResult: this.state.firmwareResult,
      firmwareError: this.state.firmwareError,
      onPrepareFirmware: nativeFirmware ? this.handlePrepareFirmware : null,
      onScanTimeout: this.handleFirmwareOffer,
      linkUnavailableMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
        defaultMessage: "Install and start SARDU-Block Link, then try again.",
        id: "gui.sarduBlock.link.installAndStart"
      }),
      connectingMessage: this.state.extension && this.state.extension.connectingMessage,
      connectionIconURL: this.state.extension && this.state.extension.connectionIconURL,
      connectionSmallIconURL: this.state.extension && this.state.extension.connectionSmallIconURL,
      connectionTipIconURL: this.state.extension && this.state.extension.connectionTipIconURL,
      extensionId: this.props.extensionId,
      name: this.state.extension && this.state.extension.name,
      phase: this.state.phase,
      title: this.props.extensionId,
      useAutoScan: this.state.extension && this.state.extension.useAutoScan,
      vm: this.props.vm,
      onCancel: this.handleCancel,
      onConnected: this.handleConnected,
      onConnecting: this.handleConnecting,
      onDisconnect: this.handleDisconnect,
      onHelp: this.handleHelp,
      onScanning: this.handleScanning,
      onSendPeripheralUpdate: canUpdatePeripheral ? this.handleSendUpdate : null,
      onUpdatePeripheral: canUpdatePeripheral ? this.handleUpdatePeripheral : null
    });
  }
}
ConnectionModal.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape.isRequired,
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().string).isRequired,
  onCancel: (prop_types__WEBPACK_IMPORTED_MODULE_11___default().func).isRequired,
  vm: prop_types__WEBPACK_IMPORTED_MODULE_11___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_5___default())).isRequired
};
const mapStateToProps = state => ({
  extensionId: state.scratchGui.connectionModal.extensionId
});
const mapDispatchToProps = dispatch => ({
  onCancel: () => {
    dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_9__.closeConnectionModal)());
  }
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_8__.connect)(mapStateToProps, mapDispatchToProps)((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)(ConnectionModal)));


/***/ }),

/***/ "./src/containers/scanning-step.jsx":
/*!******************************************!*\
  !*** ./src/containers/scanning-step.jsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_connection_modal_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/connection-modal/scanning-step.jsx */ "./src/components/connection-modal/scanning-step.jsx");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-vm */ "./node_modules/scratch-vm/src/index.js");
/* harmony import */ var scratch_vm__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(scratch_vm__WEBPACK_IMPORTED_MODULE_3__);





class ScanningStep extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_1___default()(this, ['handlePeripheralListUpdate', 'handlePeripheralScanTimeout', 'handleRefresh']);
    this.state = {
      scanning: true,
      peripheralList: []
    };
  }
  componentDidMount() {
    this.props.vm.on('PERIPHERAL_LIST_UPDATE', this.handlePeripheralListUpdate);
    this.props.vm.on('PERIPHERAL_SCAN_TIMEOUT', this.handlePeripheralScanTimeout);
    if (!this.props.firmwareBusy) this.props.vm.scanForPeripheral(this.props.extensionId);
  }
  componentWillUnmount() {
    // @todo: stop the peripheral scan here
    this.props.vm.removeListener('PERIPHERAL_LIST_UPDATE', this.handlePeripheralListUpdate);
    this.props.vm.removeListener('PERIPHERAL_SCAN_TIMEOUT', this.handlePeripheralScanTimeout);
  }
  handlePeripheralScanTimeout() {
    if (this.state.peripheralList.length === 0 && this.props.onScanTimeout) this.props.onScanTimeout();
    this.setState({
      scanning: false
    });
  }
  handlePeripheralListUpdate(newList) {
    // TODO: sort peripherals by signal strength? so they don't jump around
    const peripheralArray = Object.keys(newList).map(id => newList[id]);
    this.setState({
      peripheralList: peripheralArray
    });
  }
  handleRefresh() {
    if (this.props.firmwareBusy) return;
    this.setState({
      scanning: true,
      peripheralList: []
    }, () => this.props.vm.scanForPeripheral(this.props.extensionId));
  }
  render() {
    var _this$props$vm$runtim, _peripheral$preferred;
    const peripheral = (_this$props$vm$runtim = this.props.vm.runtime) === null || _this$props$vm$runtim === void 0 || (_this$props$vm$runtim = _this$props$vm$runtim.peripheralExtensions) === null || _this$props$vm$runtim === void 0 ? void 0 : _this$props$vm$runtim[this.props.extensionId];
    const preferred = peripheral === null || peripheral === void 0 || (_peripheral$preferred = peripheral.preferredPeripheral) === null || _peripheral$preferred === void 0 ? void 0 : _peripheral$preferred.call(peripheral, this.state.peripheralList);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_connection_modal_scanning_step_jsx__WEBPACK_IMPORTED_MODULE_2__["default"], {
      connectionSmallIconURL: this.props.connectionSmallIconURL,
      peripheralList: preferred ? [preferred] : this.state.peripheralList,
      phase: this.state.phase,
      scanning: this.state.scanning,
      title: this.props.extensionId,
      onConnected: this.props.onConnected,
      onConnecting: this.props.onConnecting,
      onRefresh: this.handleRefresh,
      onUpdatePeripheral: this.props.onUpdatePeripheral
    });
  }
}
ScanningStep.propTypes = {
  firmwareBusy: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  connectionSmallIconURL: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  extensionId: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired,
  onConnected: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  onConnecting: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func).isRequired,
  onUpdatePeripheral: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onScanTimeout: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  vm: prop_types__WEBPACK_IMPORTED_MODULE_4___default().instanceOf((scratch_vm__WEBPACK_IMPORTED_MODULE_3___default())).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ScanningStep);

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/boost.jsx":
/*!******************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/boost.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _boost_boost_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../boost/boost.png */ "./src/lib/libraries/extensions/boost/boost.png");
/* harmony import */ var _boost_boost_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../boost/boost-small.svg */ "./src/lib/libraries/extensions/boost/boost-small.svg");
/* harmony import */ var _boost_boost_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../boost/boost-illustration.svg */ "./src/lib/libraries/extensions/boost/boost-illustration.svg");
/* harmony import */ var _boost_boost_button_illustration_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../boost/boost-button-illustration.svg */ "./src/lib/libraries/extensions/boost/boost-button-illustration.svg");







/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'LEGO BOOST',
  extensionId: 'boost',
  collaborator: 'LEGO',
  iconURL: _boost_boost_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _boost_boost_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Bring robotic creations to life.",
    id: "gui.extension.boost.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: true,
  internetConnectionRequired: true,
  launchPeripheralConnectionFlow: true,
  useAutoScan: true,
  connectionIconURL: _boost_boost_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _boost_boost_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectionTipIconURL: _boost_boost_button_illustration_svg__WEBPACK_IMPORTED_MODULE_5__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting",
    id: "gui.extension.boost.connectingMessage"
  }),
  helpLink: 'https://scratch.mit.edu/boost'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/ev3.jsx":
/*!****************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/ev3.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _ev3_ev3_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ev3/ev3.png */ "./src/lib/libraries/extensions/ev3/ev3.png");
/* harmony import */ var _ev3_ev3_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../ev3/ev3-small.svg */ "./src/lib/libraries/extensions/ev3/ev3-small.svg");
/* harmony import */ var _ev3_ev3_hub_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../ev3/ev3-hub-illustration.svg */ "./src/lib/libraries/extensions/ev3/ev3-hub-illustration.svg");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'LEGO MINDSTORMS EV3',
  extensionId: 'ev3',
  collaborator: 'LEGO',
  iconURL: _ev3_ev3_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _ev3_ev3_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Build interactive robots and more.",
    id: "gui.extension.ev3.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: true,
  internetConnectionRequired: true,
  launchPeripheralConnectionFlow: true,
  useAutoScan: false,
  connectionIconURL: _ev3_ev3_hub_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _ev3_ev3_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting. Make sure the pin on your EV3 is set to 1234.",
    id: "gui.extension.ev3.connectingMessage"
  }),
  helpLink: 'https://scratch.mit.edu/ev3'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/faceSensing.jsx":
/*!************************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/faceSensing.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _face_sensing_catalog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../face-sensing-catalog */ "./src/lib/face-sensing-catalog.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.faceSensing.name",
    defaultMessage: "Face Sensing"
  }),
  extensionId: _face_sensing_catalog__WEBPACK_IMPORTED_MODULE_2__.faceSensingId,
  iconURL: _face_sensing_catalog__WEBPACK_IMPORTED_MODULE_2__.faceSensingIconURL,
  manufacturer: 'Davide Costa',
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.faceSensing.description",
    defaultMessage: "Detect and count faces with the webcam, recognize facial expressions and draw facial landmarks on the Stage."
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/gdxfor.jsx":
/*!*******************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/gdxfor.jsx ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _gdxfor_gdxfor_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../gdxfor/gdxfor.png */ "./src/lib/libraries/extensions/gdxfor/gdxfor.png");
/* harmony import */ var _gdxfor_gdxfor_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../gdxfor/gdxfor-small.svg */ "./src/lib/libraries/extensions/gdxfor/gdxfor-small.svg");
/* harmony import */ var _gdxfor_gdxfor_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../gdxfor/gdxfor-illustration.svg */ "./src/lib/libraries/extensions/gdxfor/gdxfor-illustration.svg");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'Go Direct Force & Acceleration',
  extensionId: 'gdxfor',
  collaborator: 'Vernier',
  iconURL: _gdxfor_gdxfor_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _gdxfor_gdxfor_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Sense push, pull, motion, and spin.",
    id: "gui.extension.gdxfor.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: true,
  internetConnectionRequired: true,
  launchPeripheralConnectionFlow: true,
  useAutoScan: false,
  connectionIconURL: _gdxfor_gdxfor_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _gdxfor_gdxfor_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting",
    id: "gui.extension.gdxfor.connectingMessage"
  }),
  helpLink: 'https://scratch.mit.edu/vernier'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/iort.jsx":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/iort.jsx ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../sardu-block-iort-project */ "./src/lib/sardu-block-iort-project.js");
/* harmony import */ var _docs_SVG_Estensioni_robot_dialogo_iort_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../docs/SVG/Estensioni/robot-dialogo-iort.svg */ "../../docs/SVG/Estensioni/robot-dialogo-iort.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_2__.IORT_DISPLAY_NAME,
  extensionId: _sardu_block_iort_project__WEBPACK_IMPORTED_MODULE_2__.IORT_EXTENSION_ID,
  maintainer: 'Davide Costa',
  manufacturer: 'Davide Costa',
  iconURL: _docs_SVG_Estensioni_robot_dialogo_iort_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.iort.description",
    defaultMessage: "Internet of Robotic Things. Connect boards, robots and all-in-one devices and share data and commands."
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/makeymakey.jsx":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/makeymakey.jsx ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _makeymakey_makeymakey_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../makeymakey/makeymakey.png */ "./src/lib/libraries/extensions/makeymakey/makeymakey.png");
/* harmony import */ var _makeymakey_makeymakey_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../makeymakey/makeymakey-small.svg */ "./src/lib/libraries/extensions/makeymakey/makeymakey-small.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'Makey Makey',
  extensionId: 'makeymakey',
  collaborator: 'JoyLabz',
  iconURL: _makeymakey_makeymakey_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _makeymakey_makeymakey_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Make anything into a key.",
    id: "gui.extension.makeymakey.description"
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/microbit.jsx":
/*!*********************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/microbit.jsx ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _microbit_microbit_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../microbit/microbit.png */ "./src/lib/libraries/extensions/microbit/microbit.png");
/* harmony import */ var _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../microbit/microbit-small.svg */ "./src/lib/libraries/extensions/microbit/microbit-small.svg");
/* harmony import */ var _microbit_microbit_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../microbit/microbit-illustration.svg */ "./src/lib/libraries/extensions/microbit/microbit-illustration.svg");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'micro:bit',
  extensionId: 'microbit',
  collaborator: 'micro:bit',
  iconURL: _microbit_microbit_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connect your projects with the world.",
    id: "gui.extension.microbit.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: true,
  internetConnectionRequired: true,
  launchPeripheralConnectionFlow: true,
  useAutoScan: false,
  connectionIconURL: _microbit_microbit_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting",
    id: "gui.extension.microbit.connectingMessage"
  }),
  helpLink: 'https://scratch.mit.edu/microbit'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/microbitMore.jsx":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/microbitMore.jsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _microbit_microbit_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../microbit/microbit.png */ "./src/lib/libraries/extensions/microbit/microbit.png");
/* harmony import */ var _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../microbit/microbit-small.svg */ "./src/lib/libraries/extensions/microbit/microbit-small.svg");
/* harmony import */ var _microbit_microbit_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../microbit/microbit-illustration.svg */ "./src/lib/libraries/extensions/microbit/microbit-illustration.svg");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'Micro:bit e prus',
  extensionId: 'microbitMore',
  manufacturer: 'Davide Costa',
  iconURL: _microbit_microbit_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Program micro:bit V1 and V2 Offline, or V2 through Live USB and Bluetooth with SARDU-Block firmware.",
    id: "gui.sardu.microbitMore.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: false,
  internetConnectionRequired: false,
  launchPeripheralConnectionFlow: true,
  useAutoScan: false,
  connectionIconURL: _microbit_microbit_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _microbit_microbit_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting and checking SARDU-Block micro:bit firmware",
    id: "gui.sardu.microbitMore.connecting"
  }),
  helpLink: 'https://microbit.org/'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/music.jsx":
/*!******************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/music.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _music_music_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../music/music.png */ "./src/lib/libraries/extensions/music/music.png");
/* harmony import */ var _music_music_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../music/music-small.svg */ "./src/lib/libraries/extensions/music/music-small.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Music",
    id: "gui.extension.music.name"
  }),
  extensionId: 'music',
  iconURL: _music_music_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _music_music_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Play instruments and drums.",
    id: "gui.extension.music.description"
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/pen.jsx":
/*!****************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/pen.jsx ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _pen_pen_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../pen/pen.png */ "./src/lib/libraries/extensions/pen/pen.png");
/* harmony import */ var _pen_pen_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../pen/pen-small.svg */ "./src/lib/libraries/extensions/pen/pen-small.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Pen",
    id: "gui.extension.pen.name"
  }),
  extensionId: 'pen',
  iconURL: _pen_pen_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _pen_pen_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Draw with your sprites.",
    id: "gui.extension.pen.description"
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/sarduHandGestures.jsx":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/sarduHandGestures.jsx ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _media_pipe_catalog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../media-pipe-catalog */ "./src/lib/media-pipe-catalog.js");
/* harmony import */ var _videoSensing_video_sensing_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../videoSensing/video-sensing.png */ "./src/lib/libraries/extensions/videoSensing/video-sensing.png");
/* harmony import */ var _videoSensing_video_sensing_small_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../videoSensing/video-sensing-small.svg */ "./src/lib/libraries/extensions/videoSensing/video-sensing-small.svg");





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, _media_pipe_catalog__WEBPACK_IMPORTED_MODULE_2__.handGesturesCatalogMessages.name),
  extensionId: _media_pipe_catalog__WEBPACK_IMPORTED_MODULE_2__.handGesturesId,
  iconURL: _videoSensing_video_sensing_png__WEBPACK_IMPORTED_MODULE_3__,
  insetIconURL: _videoSensing_video_sensing_small_svg__WEBPACK_IMPORTED_MODULE_4__,
  manufacturer: 'Davide Costa',
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, _media_pipe_catalog__WEBPACK_IMPORTED_MODULE_2__.handGesturesCatalogMessages.description),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/text2speech.jsx":
/*!************************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/text2speech.jsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _text2speech_text2speech_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../text2speech/text2speech.png */ "./src/lib/libraries/extensions/text2speech/text2speech.png");
/* harmony import */ var _text2speech_text2speech_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../text2speech/text2speech-small.svg */ "./src/lib/libraries/extensions/text2speech/text2speech-small.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Text to Speech",
    id: "gui.extension.text2speech.name"
  }),
  extensionId: 'text2speech',
  collaborator: 'Amazon Web Services',
  iconURL: _text2speech_text2speech_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _text2speech_text2speech_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Make your projects talk.",
    id: "gui.extension.text2speech.description"
  }),
  featured: true,
  internetConnectionRequired: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/translate.jsx":
/*!**********************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/translate.jsx ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _translate_translate_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../translate/translate.png */ "./src/lib/libraries/extensions/translate/translate.png");
/* harmony import */ var _translate_translate_small_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../translate/translate-small.png */ "./src/lib/libraries/extensions/translate/translate-small.png");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Translate",
    id: "gui.extension.translate.name"
  }),
  extensionId: 'translate',
  collaborator: 'Google',
  iconURL: _translate_translate_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _translate_translate_small_png__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Translate text into many languages.",
    id: "gui.extension.translate.description"
  }),
  featured: true,
  internetConnectionRequired: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/videoSensing.jsx":
/*!*************************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/videoSensing.jsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _videoSensing_video_sensing_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../videoSensing/video-sensing.png */ "./src/lib/libraries/extensions/videoSensing/video-sensing.png");
/* harmony import */ var _videoSensing_video_sensing_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../videoSensing/video-sensing-small.svg */ "./src/lib/libraries/extensions/videoSensing/video-sensing-small.svg");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Video Sensing",
    id: "gui.extension.videosensing.name"
  }),
  extensionId: 'videoSensing',
  iconURL: _videoSensing_video_sensing_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _videoSensing_video_sensing_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Sense motion with the camera.",
    id: "gui.extension.videosensing.description"
  }),
  featured: true
});

/***/ }),

/***/ "./src/lib/libraries/extensions/cards/wedo2.jsx":
/*!******************************************************!*\
  !*** ./src/lib/libraries/extensions/cards/wedo2.jsx ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _wedo2_wedo_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../wedo2/wedo.png */ "./src/lib/libraries/extensions/wedo2/wedo.png");
/* harmony import */ var _wedo2_wedo_small_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../wedo2/wedo-small.svg */ "./src/lib/libraries/extensions/wedo2/wedo-small.svg");
/* harmony import */ var _wedo2_wedo_illustration_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../wedo2/wedo-illustration.svg */ "./src/lib/libraries/extensions/wedo2/wedo-illustration.svg");
/* harmony import */ var _wedo2_wedo_button_illustration_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../wedo2/wedo-button-illustration.svg */ "./src/lib/libraries/extensions/wedo2/wedo-button-illustration.svg");


 // TODO: Rename file names to match variable/prop names?




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'LEGO Education WeDo 2.0',
  extensionId: 'wedo2',
  collaborator: 'LEGO',
  iconURL: _wedo2_wedo_png__WEBPACK_IMPORTED_MODULE_2__,
  insetIconURL: _wedo2_wedo_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Build with motors and sensors.",
    id: "gui.extension.wedo2.description"
  }),
  featured: true,
  disabled: false,
  bluetoothRequired: true,
  internetConnectionRequired: true,
  launchPeripheralConnectionFlow: true,
  useAutoScan: true,
  connectionIconURL: _wedo2_wedo_illustration_svg__WEBPACK_IMPORTED_MODULE_4__,
  connectionSmallIconURL: _wedo2_wedo_small_svg__WEBPACK_IMPORTED_MODULE_3__,
  connectionTipIconURL: _wedo2_wedo_button_illustration_svg__WEBPACK_IMPORTED_MODULE_5__,
  connectingMessage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    defaultMessage: "Connecting",
    id: "gui.extension.wedo2.connectingMessage"
  }),
  helpLink: 'https://scratch.mit.edu/wedo'
});

/***/ }),

/***/ "./src/lib/libraries/extensions/index.jsx":
/*!************************************************!*\
  !*** ./src/lib/libraries/extensions/index.jsx ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   eduExtensionCards: () => (/* binding */ eduExtensionCards)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _edu_activity_registry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../edu/activity-registry */ "./src/edu/activity-registry.js");
/* harmony import */ var _sardu_block_load_extension_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./sardu-block-load-extension.svg */ "./src/lib/libraries/extensions/sardu-block-load-extension.svg");
/* harmony import */ var _library_cards__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./library-cards */ "./src/lib/libraries/extensions/library-cards.js");





const externalExtensionToolsManufacturer = 'Davide Costa';
const extensionData = [{
  name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.externalExtension.name",
    defaultMessage: "Load external extension"
  }),
  manufacturer: externalExtensionToolsManufacturer,
  iconURL: _sardu_block_load_extension_svg__WEBPACK_IMPORTED_MODULE_3__,
  description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, {
    id: "gui.sardu.externalExtension.description",
    defaultMessage: "Try an extension from its URL after authorizing its code."
  }),
  featured: true
}, ..._library_cards__WEBPACK_IMPORTED_MODULE_4__["default"]];
const builtInCount = extensionData.length;
const eduExtensionCards = activities => activities.slice().sort((a, b) => a.catalogOrder - b.catalogOrder || a.id.localeCompare(b.id)).map(_ref => {
  let {
    title,
    iconURL,
    description,
    id,
    manufacturer,
    collaborator
  } = _ref;
  return {
    name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, title),
    iconURL,
    description: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedMessage, description),
    extensionId: id,
    manufacturer,
    collaborator,
    featured: true
  };
});
const updateEduCards = () => extensionData.splice(builtInCount, extensionData.length - builtInCount, ...eduExtensionCards(_edu_activity_registry__WEBPACK_IMPORTED_MODULE_2__["default"]));
updateEduCards();
(0,_edu_activity_registry__WEBPACK_IMPORTED_MODULE_2__.subscribeActivities)(updateEduCards);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (extensionData);

/***/ }),

/***/ "./src/lib/microbit-update.js":
/*!************************************!*\
  !*** ./src/lib/microbit-update.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isMicroBitUpdateSupported: () => (/* binding */ isMicroBitUpdateSupported),
/* harmony export */   selectAndUpdateMicroBit: () => (/* binding */ selectAndUpdateMicroBit)
/* harmony export */ });
/* harmony import */ var _microbit_microbit_universal_hex__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @microbit/microbit-universal-hex */ "./node_modules/@microbit/microbit-universal-hex/dist/esm5/universal-hex.js");
/* harmony import */ var dapjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! dapjs */ "./node_modules/dapjs/dist/dap.esm.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! keymirror */ "./node_modules/keymirror/index.js");
/* harmony import */ var keymirror__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(keymirror__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _log_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./log.js */ "./src/lib/log.js");
/* harmony import */ var _generated_microbit_hex_url_cjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../generated/microbit-hex-url.cjs */ "./src/generated/microbit-hex-url.cjs");
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






/**
 * @typedef {import('@microbit/microbit-universal-hex').IndividualHex} IndividualHex
 */

/**
 * The version of a micro:bit.
 * @enum {string}
 */
const DeviceVersion = keymirror__WEBPACK_IMPORTED_MODULE_1___default()({
  V1: null,
  V2: null
});
const vendorId = 0x0d28;
const productId = 0x0204;

/**
 * Assumes the device is a micro:bit and determines its version.
 * @param {USBDevice} device The USB device to check.
 * @returns {DeviceVersion} The version of the device.
 * @throws {Error} If the device is not a recognized micro:bit.
 */
const getDeviceVersion = device => {
  var _device$serialNumber$, _device$serialNumber;
  const microBitBoardId = (_device$serialNumber$ = device === null || device === void 0 || (_device$serialNumber = device.serialNumber) === null || _device$serialNumber === void 0 ? void 0 : _device$serialNumber.substring(0, 4)) !== null && _device$serialNumber$ !== void 0 ? _device$serialNumber$ : '';
  switch (microBitBoardId) {
    case '9900':
    case '9901':
      return DeviceVersion.V1;
    case '9903':
    case '9904':
    case '9905':
    case '9906':
      return DeviceVersion.V2;
  }
  throw new Error('Could not identify micro:bit board version');
};

/**
 * Checks micro:bit board version targetted by the hex file.
 * @param {IndividualHex} hex The hex file to check.
 * @returns {DeviceVersion} The version of the hex file.
 * @throws {Error} If the hex file does not target a recognized micro:bit version.
 */
const getHexVersion = hex => {
  switch (hex.boardId) {
    case 0x9900:
    case 0x9901:
      return DeviceVersion.V1;
    case 0x9903:
    case 0x9904:
    case 0x9905:
    case 0x9906:
      return DeviceVersion.V2;
  }
  throw new Error('Could not identify hex version');
};

/**
 * Fetches the hex file and returns a map of micro:bit versions to hex file contents.
 * @returns {Promise<Map<DeviceVersion, Uint8Array>>} A map of micro:bit versions to hex file contents.
 * @throws {Error} If the fetch fails or cannot be interpreted as text.
 * @throws {Error} If the hex file is not in universal format.
 */
const getHexMap = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(function* () {
    const response = yield fetch(_generated_microbit_hex_url_cjs__WEBPACK_IMPORTED_MODULE_3__["default"]);
    if (!response.ok) throw new Error("HEX download failed: HTTP ".concat(response.status));
    const hex = yield response.text();
    if (!(0,_microbit_microbit_universal_hex__WEBPACK_IMPORTED_MODULE_4__.isUniversalHex)(hex)) {
      throw new Error('Hex file must be in universal format');
    }
    const hexMap = new Map();
    for (const hexObj of (0,_microbit_microbit_universal_hex__WEBPACK_IMPORTED_MODULE_4__.separateUniversalHex)(hex)) {
      const version = getHexVersion(hexObj);
      const binary = new TextEncoder().encode(hexObj.hex);
      hexMap.set(version, binary);
    }
    return hexMap;
  });
  return function getHexMap() {
    return _ref.apply(this, arguments);
  };
}();

/**
 * Copy the Scratch-specific hex file to the specified micro:bit.
 * @param {USBDevice} device The micro:bit to update.
 * @param {function(number): void} [progress] Optional function to call with progress updates in the range of [0..1].
 * @returns {Promise<void>} A Promise that resolves when the update is completed.
 * @throws {Error} If anything goes wrong while fetching the hex file or updating the micro:bit.
 */
const updateMicroBit = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(function* (device, progress) {
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info("Connecting to micro:bit");
    const transport = new dapjs__WEBPACK_IMPORTED_MODULE_0__.WebUSB(device);
    const target = new dapjs__WEBPACK_IMPORTED_MODULE_0__.DAPLink(transport);
    if (progress) {
      target.on(dapjs__WEBPACK_IMPORTED_MODULE_0__.DAPLink.EVENT_PROGRESS, progress);
    }
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info("Checking micro:bit version");
    const version = getDeviceVersion(device);
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info("Collecting hex file");
    const hexMap = yield getHexMap();
    const hexData = hexMap.get(version);
    if (!hexData) {
      throw new Error("Could not find hex file for micro:bit ".concat(version));
    }
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info("Connecting to micro:bit ".concat(version));
    yield target.connect();
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info("Sending hex file...");
    try {
      yield target.flash(hexData);
    } finally {
      _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info('Disconnecting');
      if (target.connected) {
        yield target.disconnect();
      } else {
        _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info('Already disconnected');
      }
    }
  });
  return function updateMicroBit(_x, _x2) {
    return _ref2.apply(this, arguments);
  };
}();

/**
 * Requests a micro:bit from the browser then updates it with the Scratch-specific hex file.
 * The browser is expected to prompt the user to select a micro:bit.
 * @param {function(number): void} [progress] Optional function to call with progress updates in the range of [0..1].
 * @returns {Promise<void>} A Promise that resolves when the update is completed.
 * @throws {Error} If anything goes wrong while fetching the hex file or updating the micro:bit.
 */
const selectAndUpdateMicroBit = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(function* (progress, consent) {
    if (!isMicroBitUpdateSupported()) throw new Error('WebUSB firmware updates are unavailable in this editor.');
    if (!(yield consent === null || consent === void 0 ? void 0 : consent.download())) {
      const error = new Error('Micro:bit preparation cancelled.');
      error.name = 'AbortError';
      throw error;
    }
    _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info('Selecting micro:bit');
    const device = yield navigator.usb.requestDevice({
      filters: [{
        vendorId,
        productId
      }]
    });
    if (!device) {
      _log_js__WEBPACK_IMPORTED_MODULE_2__["default"].info('No device selected');
      return;
    }
    return updateMicroBit(device, progress);
  });
  return function selectAndUpdateMicroBit(_x3, _x4) {
    return _ref3.apply(this, arguments);
  };
}();

/**
 * Checks if this web editor can offer the WebUSB firmware flow.
 * @returns {boolean} True if the browser appears to support updating a micro:bit.
 */
const isMicroBitUpdateSupported = () => {
  var _navigator$usb, _allowsFeature, _ref4;
  return window.location.protocol !== 'sardu-block:' && !window.sarduBlockDesktop && !window.sarduEduDesktop && typeof ((_navigator$usb = navigator.usb) === null || _navigator$usb === void 0 ? void 0 : _navigator$usb.requestDevice) === 'function' && ((_allowsFeature = (_ref4 = document.permissionsPolicy || document.featurePolicy) === null || _ref4 === void 0 ? void 0 : _ref4.allowsFeature('usb')) !== null && _allowsFeature !== void 0 ? _allowsFeature : true);
};


/***/ }),

/***/ "./node_modules/balance-text/balancetext.js":
/*!**************************************************!*\
  !*** ./node_modules/balance-text/balancetext.js ***!
  \**************************************************/
/***/ (function(module, exports) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*
 * Copyright (c) 2012 Adobe Systems Incorporated. All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License. *
 */
/**
 * balancetext.js
 *
 * Author: Randy Edmunds
 */

/* global define, module */

/*
 * Copyright (c) 2007-2009 unscriptable.com and John M. Hann
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the “Software”), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 *
 * Except as contained in this notice, the name(s) of the above
 * copyright holders (unscriptable.com and John M. Hann) shall not be
 * used in advertising or otherwise to promote the sale, use or other
 * dealings in this Software without prior written authorization.
 *
 * http://unscriptable.com/index.php/2009/03/20/debouncing-javascript-methods/
 *
 * Tested to work on (lowest browser):
 * - Sarari 4
 * - Chrome 16
 * - Firefox 10
 * - IE 9
 * - Edge 13
 */

(function (root, factory) {
    if (true) {
        !(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
    } else {}
}(this, () => {
    /**
     * Line breaking global vars
     */
    let breakMatches, wsnwMatches, wsnwOffset;

    /**
     * Selectors and elements to watch;
     * calling $.balanceText(elements) adds "elements" to this list.
     */
    const watching = {
        sel: [], // default class to watch
        el: [],
    };

    /**
     * Have handlers been initialized?
     */
    let handlersInitialized = false;

    /**
     * Is this a polyfill?
     */
    let polyfilled = false;


    /**
     * Do nothing
     */
    function noop() { }

    /**
     * Loop that works with array-likes
     * @param {Array-like} elements - List of elements to run a function on
     * @param {Function}   callback - The function to call on each supplied element
     */
    function forEach(elements, callback) {
        Array.prototype.forEach.call(elements, callback);
    }

    /**
     * Polyfill for $(document).ready()
     *
     * @param {Function} fn - The function to execute when the document is ready
     */
    function ready(fn) {
        if (document.readyState !== "loading") {
            fn();
        } else if (document.addEventListener) {
            document.addEventListener("DOMContentLoaded", fn);
        } else {
            document.attachEvent("onreadystatechange", () => {
                if (document.readyState !== "loading") {
                    fn();
                }
            });
        }
    }

    /**
     * Debounces a function over a threshold
     *
     * @param {Function} func      - The function to debounce
     * @param {number}   threshold - time in ms
     * @param {boolean}  execAsap  - when true, execute immediately
     * @param args
     * @return {Function} Debounced function
     */
    function debounce(func, threshold, execAsap, ...args) {
        let timeout;

        return function () {
            const obj = this;

            function delayed() {
                if (!execAsap) {
                    func.apply(obj, args);
                }
                timeout = null;
            }

            if (timeout) {
                clearTimeout(timeout);
            } else if (execAsap) {
                func.apply(obj, args);
            }
            timeout = setTimeout(delayed, threshold || 100);
        };
    }

    /**
     * Determine whether the document supports TextWrap
     * @return {boolean}
     */
    function hasTextWrap() {
        if (typeof window === "undefined") {
            return false;
        }
        const { style } = document.documentElement;
        return style.textWrap || style.WebkitTextWrap || style.MozTextWrap || style.MsTextWrap;
    }

    /**
     * Object for tracking next whitespace params
     */
    // eslint-disable-next-line camelcase
    function NextWS_params() {
        this.reset();
    }

    NextWS_params.prototype.reset = function () {
        this.index = 0;
        this.width = 0;
    };

    /**
     * Check if index is contained in previously calculated list of white-space:nowrap ranges
     *
     * @param {number} index - the index of the character to check
     * @return {boolean}
     */
    function isWhiteSpaceNoWrap(index) {
        // Is index inside 1 of the ranges?
        // start and end are breakable, but not inside range
        return wsnwMatches.some(range => (range.start < index && index < range.end));
    }

    /**
     * Recursively calculate white-space:nowrap offsets for line.
     *
     * @param {Node}    el         - the element to act on
     * @param {boolean} includeTag - include length of tag itself
     */
    function recursiveCalcNoWrapOffsetsForLine(el, includeTag) {
        if (el.nodeType === el.ELEMENT_NODE) {
            // Found an embedded tag
            const style = window.getComputedStyle(el);
            if (style.whiteSpace === "nowrap") {
                // Tag with white-space:nowrap - add match, skip children
                const len = el.outerHTML.length;
                wsnwMatches.push({ start: wsnwOffset, end: wsnwOffset + len });
                wsnwOffset += len;
            } else {
                // Tag without white-space:nowrap - recursively check children of tag
                forEach(el.childNodes, (child) => {
                    recursiveCalcNoWrapOffsetsForLine(child, true);
                });
                if (includeTag) {
                    // Length of opening tag, attributes, and closing tag
                    wsnwOffset += (el.outerHTML.length - el.innerHTML.length);
                }
            }
        } else if (el.nodeType === el.COMMENT_NODE) {
            wsnwOffset += el.length + 7; // delimiter: <!-- -->
        } else if (el.nodeType === el.PROCESSING_INSTRUCTION_NODE) {
            wsnwOffset += el.length + 2; // delimiter: < >
        } else {
            // Text node: add length
            wsnwOffset += el.length;
        }
    }

    /**
     * Calculate white-space:nowrap offsets for line.
     *
     * @param {Node}    el             - the element to act on
     * @param {string}  oldWS          - "old" whitespace setting for temporarily resetting
     * @param {number}  lineCharOffset - char offset of current line from start of text
     */
    function calcNoWrapOffsetsForLine(el, oldWS, lineCharOffset) {
        // For first line (lineCharOffset === 0), calculate start and end offsets for each
        // white-space:nowrap element in the line.
        if (lineCharOffset === 0) {
            // Reset whiteSpace setting when breakMatches is being calculated
            // so white-space:nowrap can be detected in text
            el.style.whiteSpace = oldWS;

            wsnwOffset = 0;
            wsnwMatches = [];
            recursiveCalcNoWrapOffsetsForLine(el, false);

            // Restore temporary whitespace setting to recalc width
            el.style.whiteSpace = "nowrap";
        } else {
            // For all other lines, update the offsets for current line
            // 1. Ignore matches less than offset
            // 2. Subtract offset from remaining matches
            const newMatches = [];
            wsnwMatches.forEach((match) => {
                if (match.start > lineCharOffset) {
                    newMatches.push({ start: match.start - lineCharOffset, end: match.end - lineCharOffset });
                }
            });
            wsnwMatches = newMatches;
        }
    }

    /**
     * Strip balance-text tags from an element inserted in previous run
     *
     * @param {Node} el - the element to act on
     */
    function removeTags(el) {
        // Remove soft-hyphen breaks
        let brs = el.querySelectorAll('br[data-owner="balance-text-hyphen"]');
        forEach(brs, (br) => {
            br.outerHTML = "";
        });

        // Replace other breaks with whitespace
        brs = el.querySelectorAll('br[data-owner="balance-text"]');
        forEach(brs, (br) => {
            br.outerHTML = " ";
        });

        // Restore hyphens inserted for soft-hyphens
        let spans = el.querySelectorAll('span[data-owner="balance-text-softhyphen"]');
        if (spans.length > 0) {
            forEach(spans, (span) => {
                const textNode = document.createTextNode("\u00ad");
                span.parentNode.insertBefore(textNode, span);
                span.parentNode.removeChild(span);
            });
        }

        // Remove spans inserted for justified text
        spans = el.querySelectorAll('span[data-owner="balance-text-justify"]');
        if (spans.length > 0) {
            let txt = "";
            forEach(spans, (span) => {
                txt += span.textContent;
                span.parentNode.removeChild(span);
            });
            el.innerHTML = txt;
        }
    }

    /**
     * Checks to see if we should justify the balanced text with the
     * element based on the textAlign property in the computed CSS
     *
     * @param {Node} el - element to check
     * @return {boolean}
     */
    const isJustified = function (el) {
        const style = el.currentStyle || window.getComputedStyle(el, null);
        return (style.textAlign === "justify");
    };

    /**
     * Add whitespace after words in text to justify the string to
     * the specified size.
     * @param {Node}    el       - the element to justify
     * @param {string}  txt      - text string
     * @param {number}  conWidth - container width
     * @return {string} Justified text
     */
    function justify(el, txt, conWidth) {
        txt = txt.trim();
        const words = txt.split(" ").length;
        txt = `${txt} `;

        // if we don't have at least 2 words, no need to justify.
        if (words < 2) {
            return txt;
        }

        // Find width of text in the DOM
        const tmp = document.createElement("span");
        tmp.innerHTML = txt;
        el.appendChild(tmp);
        const size = tmp.offsetWidth;
        tmp.parentNode.removeChild(tmp);

        // Figure out our word spacing and return the element
        const wordSpacing = Math.floor((conWidth - size) / (words - 1));
        tmp.style.wordSpacing = `${wordSpacing}px`;
        tmp.setAttribute("data-owner", "balance-text-justify");

        const div = document.createElement("div");
        div.appendChild(tmp);
        return div.innerHTML;
    }

    /**
     * Returns true iff char at index is a break char outside of HTML < > tags.
     * Break char can be: whitespace (except non-breaking-space: u00a0),
     * hypen, emdash (u2014), endash (u2013), or soft-hyphen (u00ad).
     *
     * @param {string} txt   - the text to check
     * @param {number} index - the index of the character to check
     * @return {boolean}
     */
    function isBreakChar(txt, index) {
        const re = /([^\S\u00a0]|-|\u2014|\u2013|\u00ad)(?![^<]*>)/g;
        let match;

        if (!breakMatches) {
            // Only calc break matches once per line
            breakMatches = [];
            match = re.exec(txt);
            while (match !== null) {
                if (!isWhiteSpaceNoWrap(match.index)) {
                    breakMatches.push(match.index);
                }
                match = re.exec(txt);
            }
        }

        return breakMatches.indexOf(index) !== -1;
    }

    /**
     * In the current implementation, an index is a break
     * opportunity in txt iff it is:
     * - 0 or txt.length
     * - index of a non-whitespace char immediately preceded by a
     *   whitespace, hyphen, soft-hyphen, em-dash, or en-dash char.
     *
     * Thus, it doesn't honour "white-space" or any other Unicode
     * line-breaking classes.)
     *
     * @precondition 0 <= index && index <= txt.length
     *
     * @param {string} txt   - the text to check
     * @param {number} index - the index to check
     * @return {boolean}
     */
    function isBreakOpportunity(txt, index) {
        return ((index === 0) || (index === txt.length) ||
                (isBreakChar(txt, index - 1) && !isBreakChar(txt, index)));
    }

    /**
     * Finds the first break opportunity (@see isBreakOpportunity)
     * in txt that's both after-or-equal-to index c in the direction dir
     * and resulting in line width equal to or past clamp(desWidth,
     * 0, conWidth) in direction dir.  Sets ret.index and ret.width
     * to the corresponding index and line width (from the start of
     * txt to ret.index).
     *
     * @param {Node}    el       - element
     * @param {string}  txt      - text string
     * @param {number}  conWidth - container width
     * @param {number}  desWidth - desired width
     * @param {number}  dir      - direction (-1 or +1)
     * @param {number}  c        - char index (0 <= c && c <= txt.length)
     * @param {Object}  ret      - return {index: {number}, width: {number}} of previous/next break
     */
    function findBreakOpportunity(el, txt, conWidth, desWidth, dir, c, ret) {
        let w;

        if (txt && typeof txt === "string") {
            for (;;) {
                while (!isBreakOpportunity(txt, c)) {
                    c += dir;
                }

                el.innerHTML = txt.substr(0, c);
                w = el.offsetWidth;

                if (dir < 0) {
                    if ((w <= desWidth) || (w <= 0) || (c === 0)) {
                        break;
                    }
                } else if ((desWidth <= w) || (conWidth <= w) || (c === txt.length)) {
                    break;
                }

                c += dir;
            }
        }
        ret.index = c;
        ret.width = w;
    }

    /**
     * Detects the width of a non-breaking space character, given the height of
     * the element with no-wrap applied.
     *
     * @param {Node}   el - element
     * @param {number} h  - height
     * @return {number}
     */
    function getSpaceWidth(el, h) {
        const container = document.createElement("div");

        container.style.display = "block";
        container.style.position = "absolute";
        container.style.bottom = 0;
        container.style.right = 0;
        container.style.width = 0;
        container.style.height = 0;
        container.style.margin = 0;
        container.style.padding = 0;
        container.style.visibility = "hidden";
        container.style.overflow = "hidden";

        const space = document.createElement("span");

        space.style.fontSize = "2000px";
        space.innerHTML = "&nbsp;";

        container.appendChild(space);

        el.appendChild(container);

        const dims = space.getBoundingClientRect();
        container.parentNode.removeChild(container);

        const spaceRatio = dims.height / dims.width;

        return (h / spaceRatio);
    }

    /**
     * Get a list of elements regardless of input
     *
     * @param {string|Node|Array-like} elements - The selector to query, one or more elements
     * @return {Array<{Node}>}
     */
    function getElementsList(elements) {
        if (!elements) {
            return [];
        }

        // is selector
        if (typeof elements === "string") {
            return document.querySelectorAll(elements);
        }

        // is single element
        if (elements.tagName && elements.querySelectorAll) {
            return [elements];
        }

        return elements;
    }

    /**
     *  When a browser has native support for the text-wrap property,
     * the text balanceText plugin will let the browser handle it natively,
     * otherwise it will apply its own text balancing code.
     *
     * @param {string|Node|Array-like} elements - the list of elements to balance
     */
    function balanceText(elements) {
        forEach(getElementsList(elements), (el) => {
            // In a lower level language, this algorithm takes time
            // comparable to normal text layout other than the fact
            // that we do two passes instead of one, so we should
            // be able to do without this limit.
            const maxTextWidth = 5000;

            // strip balance-text generated tags
            removeTags(el);

            // save settings
            const oldWS = el.style.whiteSpace;
            const oldFloat = el.style.float;
            const oldDisplay = el.style.display;
            const oldPosition = el.style.position;
            const oldLH = el.style.lineHeight;

            // remove line height before measuring container size
            el.style.lineHeight = "normal";

            const containerWidth = el.offsetWidth;
            const containerHeight = el.offsetHeight;

            // temporary settings
            el.style.whiteSpace = "nowrap";
            el.style.float = "none";
            el.style.display = "inline";
            el.style.position = "static";

            let nowrapWidth = el.offsetWidth;
            const nowrapHeight = el.offsetHeight;

            // An estimate of the average line width reduction due
            // to trimming trailing space that we expect over all
            // lines other than the last.
            const spaceWidth = ((oldWS === "pre-wrap") ? 0 : getSpaceWidth(el, nowrapHeight));

            if (containerWidth > 0 &&               // prevent divide by zero
                    nowrapWidth > containerWidth && // text is more than 1 line
                    nowrapWidth < maxTextWidth) {   // text is less than arbitrary limit (make this a param?)
                let remainingText = el.innerHTML;
                let newText = "";
                let lineText = "";
                const shouldJustify = isJustified(el);
                const totLines = Math.round(containerHeight / nowrapHeight);
                let remLines = totLines;
                let lineCharOffset = 0;

                // loop vars
                let desiredWidth, guessIndex, le, ge, splitIndex, isHyphen, isSoftHyphen;

                // Determine where to break:
                while (remLines > 1) {
                    // clear whitespace match cache for each line
                    breakMatches = null;

                    // Must calc white-space:nowrap offsets before first call to findBreakOpportunity()
                    calcNoWrapOffsetsForLine(el, oldWS, lineCharOffset);

                    desiredWidth = Math.round((nowrapWidth + spaceWidth) / remLines - spaceWidth);

                    // Guessed char index
                    guessIndex = Math.round((remainingText.length + 1) / remLines) - 1;

                    le = new NextWS_params();

                    // Find a breaking space somewhere before (or equal to) desired width,
                    // not necessarily the closest to the desired width.
                    findBreakOpportunity(el, remainingText, containerWidth, desiredWidth, -1, guessIndex, le);

                    // Find first breaking char after (or equal to) desired width.
                    ge = new NextWS_params();
                    guessIndex = le.index;
                    findBreakOpportunity(el, remainingText, containerWidth, desiredWidth, +1, guessIndex, ge);

                    // Find first breaking char before (or equal to) desired width.
                    le.reset();
                    guessIndex = ge.index;
                    findBreakOpportunity(el, remainingText, containerWidth, desiredWidth, -1, guessIndex, le);

                    // Find closest string to desired length
                    if (le.index === 0) {
                        splitIndex = ge.index;
                    } else if ((containerWidth < ge.width) || (le.index === ge.index)) {
                        splitIndex = le.index;
                    } else {
                        splitIndex = ((Math.abs(desiredWidth - le.width) < Math.abs(ge.width - desiredWidth))
                            ? le.index
                            : ge.index);
                    }

                    // Break string
                    lineText = remainingText.substr(0, splitIndex).replace(/\s$/, "");

                    isSoftHyphen = Boolean(lineText.match(/\u00ad$/));
                    if (isSoftHyphen) {
                        // Replace soft-hyphen causing break with explicit hyphen
                        lineText = lineText.replace(/\u00ad$/, '<span data-owner="balance-text-softhyphen">-</span>');
                    }

                    if (shouldJustify) {
                        newText += justify(el, lineText, containerWidth);
                    } else {
                        newText += lineText;
                        isHyphen = isSoftHyphen || Boolean(lineText.match(/(-|\u2014|\u2013)$/));
                        newText += isHyphen ? '<br data-owner="balance-text-hyphen" />'
                            : '<br data-owner="balance-text" aria-hidden="true" />';
                    }
                    remainingText = remainingText.substr(splitIndex);
                    lineCharOffset = splitIndex;

                    // update counters
                    remLines--;
                    el.innerHTML = remainingText;
                    nowrapWidth = el.offsetWidth;
                }

                if (shouldJustify) {
                    el.innerHTML = newText + justify(el, remainingText, containerWidth);
                } else {
                    el.innerHTML = newText + remainingText;
                }
            }

            // restore settings
            el.style.whiteSpace = oldWS;
            el.style.float = oldFloat;
            el.style.display = oldDisplay;
            el.style.position = oldPosition;
            el.style.lineHeight = oldLH;
        });
    }

    /**
     * Call the balanceText plugin on elements that it's watching.
     */
    function updateWatched() {
        const selectors = watching.sel.join(",");
        const selectedElements = getElementsList(selectors);
        const elements = Array.prototype.concat.apply(watching.el, selectedElements);
        balanceText(elements);
    }

    /**
     * Initialize the events for which to re-apply BalanceText.  They are:
     * - Document ready
     * - Document full load
     * - Window resize
     */
    function initHandlers() {
        if (handlersInitialized) {
            return;
        }

        // Apply on DOM ready
        ready(updateWatched);

        // Reapply on full load
        window.addEventListener("load", updateWatched);

        // Reapply on resize
        window.addEventListener("resize", debounce(updateWatched));

        handlersInitialized = true;
    }

    /**
     * Apply the BalanceText routine on the document and watch the list
     * of elements.  On window resize, re-apply BalanceText to the given elements
     *
     * @param {string|Node|Array-like} elements - the elements to watch after applying BalanceText
     */
    function balanceTextAndWatch(elements) {
        if (typeof elements === "string") {
            watching.sel.push(elements);
        } else {
            forEach(getElementsList(elements), (el) => {
                watching.el.push(el);
            });
        }

        initHandlers();
        updateWatched();
    }

    /**
     * Stop watching elements
     *
     * @param {string|Node|Array-like} elements
     */
    function unwatch(elements) {
        if (typeof elements === "string") {
            watching.sel = watching.sel.filter(el => el !== elements);
        } else {
            elements = getElementsList(elements);
            watching.el = watching.el.filter(el => elements.indexOf(el) === -1);
        }
    }

    /**
     * Treat this app as a polyfill.  Watch for changes to the .balance-text selector
     */
    function polyfill() {
        if (polyfilled) {
            return;
        }

        watching.sel.push(".balance-text");
        initHandlers();
        polyfilled = true;
    }

    /**
     * Public interface
     *
     * @param {string|Node|Array-like} elements - elements to balance
     * @param {Object}                 options  - processing options
     *  - {boolean} watch - watch elements for resize
     */
    function publicInterface(elements, options) {
        if (!elements) {
            // empty call means polyfill (watch for changes)
            polyfill();
        } else if (options && options.watch === true) {
            balanceTextAndWatch(elements);
        } else if (options && options.watch === false) {
            unwatch(elements);
        } else {
            balanceText(elements);
        }
    }

    publicInterface.updateWatched = updateWatched;

    if (hasTextWrap()) {
        noop.updateWatched = noop;
        return noop;
    }
    return publicInterface;
}));


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \**********************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_ICSS_IMPORT_0___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./connection-prompt.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/connection-prompt.css");
var ___CSS_LOADER_ICSS_IMPORT_1___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./hardware-operation-progress.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/hardware-operation-progress.css");
var ___CSS_LOADER_ICSS_IMPORT_2___ = __webpack_require__(/*! -!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!../controls/output-details.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/controls/output-details.css");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_0___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_1___, "", true);
___CSS_LOADER_EXPORT___.i(___CSS_LOADER_ICSS_IMPORT_2___, "", true);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/ /* Toolbox z-index: 40; set in scratch-blocks */ /* tooltips should go over add buttons if they overlap */ /* monitors go over add buttons */ /* \"ask\" block text input goes above monitors */ /* menu-bar should go over monitors, alerts and tutorials */ /* Block drag z-index: 1000; default 50 is overriden in blocks.css */ /* so it is draggable into other panes */ /* in most interfaces, the context menu is always on top */ .arduino-code-panel_live-guide-help_0uJYp {\r\n    -webkit-margin-start: .5em;\r\n            margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n} .arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-optimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-suboptimum-value,\r\n.arduino-code-panel_firmware-memory_QQNMD meter::-webkit-meter-even-less-good-value { background: #003366; } .arduino-code-panel_firmware-memory_QQNMD meter::-moz-meter-bar { background: #003366; } .arduino-code-panel_memory-meter_s61ho {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter,\r\n.arduino-code-panel_memory-meter_s61ho > svg {\r\n    width: 100%;\r\n} .arduino-code-panel_memory-meter_s61ho > meter { display: block; opacity: 0; } .arduino-code-panel_memory-meter_s61ho > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n} .arduino-code-panel_connection-prompt-backdrop_7f6og { } .arduino-code-panel_connection-prompt_7ftS2 { } .arduino-code-panel_arduino-connection-prompt_Exion { } .arduino-code-panel_arduino-connection-prompt-close_1CRVM { } .arduino-code-panel_connection-prompt-image_LEY\\+Q { } .arduino-code-panel_connection-prompt-content_gKBM4 { } .arduino-code-panel_connection-prompt-port_LVEwT { } .arduino-code-panel_connection-prompt-port-select_AeDr- { } .arduino-code-panel_connection-prompt-detected-version_nv6G0 { } .arduino-code-panel_connection-prompt-revision-warning_XInLA { } .arduino-code-panel_connection-prompt-actions_TrpBp { } .arduino-code-panel_connection-prompt-cancel_MFduj { } .arduino-code-panel_connection-prompt-confirm_CqiDF { } .arduino-code-panel_serial-connection-prompt_cq58D { } .arduino-code-panel_serial-connection-with-devices_swTWu { } .arduino-code-panel_usb-search-dialog_mQ4m9 { } .arduino-code-panel_usb-dialog-product-name_i2S\\+5 { } .arduino-code-panel_detected-usb-devices_IKzog { } .arduino-code-panel_detected-usb-port-choice_MALKE { } .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 42;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    border-radius: 0.5rem;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_output-details_WSQ30 {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-memory_QQNMD,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_live-status_8tquk {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    padding-inline: 0.5rem;\r\n} .arduino-code-panel_code-only_ZBwlh {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n} .arduino-code-panel_code-only_ZBwlh.arduino-code-panel_minimized_0S12P { flex: none; } .arduino-code-panel_full-column_GR7Wp {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: 510;\r\n    border-radius: 0;\r\n    resize: none;\r\n} .arduino-code-panel_minimized_0S12P {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n} .arduino-code-panel_minimized_0S12P > :not(.arduino-code-panel_header_fLHpj) {\r\n    display: none;\r\n} .arduino-code-panel_minimized_0S12P .arduino-code-panel_header_fLHpj {\r\n    cursor: pointer;\r\n} .arduino-code-panel_stage-full-screen_i0R5d:not(.arduino-code-panel_full-column_GR7Wp) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: 5000;\r\n} .arduino-code-panel_header_fLHpj {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: #003366;\r\n    cursor: -webkit-grab;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n} .arduino-code-panel_horizontal-resize-handle_vUI3f {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    -webkit-user-select: none;\r\n       -moz-user-select: none;\r\n        -ms-user-select: none;\r\n            user-select: none;\r\n    touch-action: none;\r\n} .arduino-code-panel_dragging_ExKy2 {\r\n    cursor: -webkit-grabbing;\r\n    cursor: grabbing;\r\n} .arduino-code-panel_title_e9qeo {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"board\"],\r\n.arduino-code-panel_title_e9qeo [data-sardu-block-title-separator] { flex: none; white-space: pre; } .arduino-code-panel_title_e9qeo [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] ~ .arduino-code-panel_information-button_BUgV2 {\r\n    align-self: flex-start;\r\n    -webkit-margin-before: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n            margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n} .arduino-code-panel_title_e9qeo[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n} .arduino-code-panel_header-actions_MtxLq {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n} .arduino-code-panel_product-select_5iCf8 {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: -webkit-max-content;\r\n    width: -moz-max-content;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_product-select_5iCf8 option {\r\n    background: #003366;\r\n    color: hsla(0, 100%, 100%, 1);\r\n} .arduino-code-panel_header-button_vw1Rd {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: hsla(0, 100%, 100%, 1);\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n} .arduino-code-panel_header-button_vw1Rd:hover,\r\n.arduino-code-panel_header-button_vw1Rd:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n} .arduino-code-panel_header_fLHpj > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n} .arduino-code-panel_information-button_BUgV2 {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    -webkit-margin-start: 0.5em;\r\n            margin-inline-start: 0.5em;\r\n    -webkit-margin-end: auto;\r\n            margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n} .arduino-code-panel_controls_sbbVk {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_mode-select_zXYFp,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_confirmed-port_VMBnY,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg .arduino-code-panel_control-button_o0nAy {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n} .arduino-code-panel_firmware-install-button_xZ\\+dX {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n} @media (hover: hover) {\r\n    .arduino-code-panel_firmware-install-button_xZ\\+dX:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n} .arduino-code-panel_port-controls_yqnP7 {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n} .arduino-code-panel_microbit-offline-controls_y\\+Oqp > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n} .arduino-code-panel_microbit-offline-explanation_3M1Oe {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_mode-control_\\+3fQE {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 0 0 auto; } .arduino-code-panel_connection-summary_RcIkK {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n} .arduino-code-panel_connection-row_tHvSe {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_control-hint_SG0d7 { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: -webkit-min-content;\r\n    min-width: -moz-min-content;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n} .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { min-width: 0; white-space: normal; flex: 1; } .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; } .arduino-code-panel_connection-label_mD9Dq { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; } .arduino-code-panel_connection-label_mD9Dq.arduino-code-panel_microbit-device-name_eyndl {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_firmware-verification_tt1Ok {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n} .arduino-code-panel_connection-status_-HuwR {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n} .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connected\"] { background: #238636; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"checking\"],\r\n.arduino-code-panel_connection-status_-HuwR[data-connection-state=\"connecting\"] { background: #b77900; } .arduino-code-panel_connection-status_-HuwR[data-connection-state=\"error\"] { background: #737d88; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"compatible\"] { color: #238636; } .arduino-code-panel_firmware-verification_tt1Ok[data-firmware-state=\"updateRequired\"] { color: #b77900; } .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_control-button_o0nAy {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n} .arduino-code-panel_live-controls_Za19A {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: contents;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-summary_RcIkK {\r\n    grid-column: 2;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n} .arduino-code-panel_header_fLHpj > .arduino-code-panel_arduino-header-title_DEHm9[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > .arduino-code-panel_information-button_BUgV2 {\r\n    margin-inline: 0;\r\n} .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    -webkit-margin-start: auto;\r\n            margin-inline-start: auto;\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_arduino-header-title_DEHm9 > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n} html[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] button *,\r\nhtml[data-sardublock-font-ui=\"opendyslexic\"] .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_confirmed-port_VMBnY,\r\n.arduino-code-panel_live-controls_Za19A .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_live-install-action_ZI153 { align-self: stretch; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_connection-row_tHvSe > .arduino-code-panel_connection-actions_IAnse {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n} .arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_control-hint_SG0d7,\r\n.arduino-code-panel_connection-actions_IAnse > .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy { flex: 1; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK { flex-wrap: nowrap; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-summary_RcIkK {\r\n    display: block;\r\n    align-self: center;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-status_-HuwR {\r\n    -webkit-margin-end: 0.4rem;\r\n            margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq { display: inline; } .arduino-code-panel_live-controls_Za19A .arduino-code-panel_connection-label_mD9Dq {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_firmware-control_fxpgn {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient(hsla(0, 0%, 0%, 0.15), hsla(0, 0%, 0%, 0.15));\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n} .arduino-code-panel_live-controls_Za19A .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_microbit-offline-controls_y\\+Oqp .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_microbit-usb-explanation_N2W\\+\\+ { grid-column: 1 / -1; margin: 0; } .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n} .arduino-code-panel_live-install-action_ZI153 {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n} .arduino-code-panel_live-install-action_ZI153 > .arduino-code-panel_control-button_o0nAy {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_live-controls_Za19A > .arduino-code-panel_live-actions_5hvzp > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n} .arduino-code-panel_firmware-control_fxpgn {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n} .arduino-code-panel_firmware-name_T\\+sFI {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n} [data-sardu-block-firmware-heading],\r\n.arduino-code-panel_firmware-control_fxpgn > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_firmware-control_fxpgn > .arduino-code-panel_control-button_o0nAy {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n} .arduino-code-panel_firmware-status_xDGXL {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n} .arduino-code-panel_firmware-ready_JCEL8 { background: #238636; } .arduino-code-panel_firmware-pending_o64GX { background: #8793a0; } .arduino-code-panel_firmware-unknown_PZXrk { background: #e49a12; } .arduino-code-panel_firmware-incompatible_H23IF { background: #c93838; } .arduino-code-panel_firmware-memory_QQNMD {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n} .arduino-code-panel_firmware-memory-row_ogqke {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n} .arduino-code-panel_firmware-memory-row_ogqke > .arduino-code-panel_memory-meter_s61ho {\r\n    -webkit-margin-before: auto;\r\n            margin-block-start: auto;\r\n} .arduino-code-panel_firmware-memory_QQNMD > strong,\r\n.arduino-code-panel_firmware-memory_QQNMD > small,\r\n.arduino-code-panel_firmware-memory_QQNMD > span {\r\n    grid-column: 1 / -1;\r\n} .arduino-code-panel_control-hint_SG0d7 {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n} .arduino-code-panel_standalone-actions_RGROD,\r\n.arduino-code-panel_live-actions_5hvzp {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n} .arduino-code-panel_standalone-actions_RGROD {\r\n    flex-wrap: wrap;\r\n} .arduino-code-panel_upload-options_S5sKz {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz > summary {\r\n    cursor: pointer;\r\n    width: -webkit-fit-content;\r\n    width: -moz-fit-content;\r\n    width: fit-content;\r\n} .arduino-code-panel_upload-options_S5sKz > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n} .arduino-code-panel_upload-options_S5sKz select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n} .arduino-code-panel_offline-controls_0N-4U {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    -webkit-padding-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n            padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_offline-controls_0N-4U button,\r\n.arduino-code-panel_offline-controls_0N-4U select,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; } .arduino-code-panel_offline-controls_0N-4U > .arduino-code-panel_port-controls_yqnP7 { display: contents; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { width: auto; min-width: 0; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n.arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { width: 100%; max-width: none; flex: none; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE > .arduino-code-panel_mode-select_zXYFp { flex: 1; } .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n} .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n} [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD { display: contents; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_mode-control_\\+3fQE { grid-row: 1; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_port-select_bKbfC,\r\n[data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_confirmed-port_VMBnY { grid-row: 1; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_refresh-button_FMIHH { grid-row: 2; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(1) { grid-row: 2; grid-column: 2; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(2) { grid-row: 3; grid-column: 1; } [data-sardu-block-button-rows=\"3\"] .arduino-code-panel_offline-controls_0N-4U .arduino-code-panel_standalone-actions_RGROD > button:nth-child(3) { grid-row: 3; grid-column: 2; } .arduino-code-panel_live-connection-button_OkneE {\r\n    min-width: 7rem;\r\n} .arduino-code-panel_control-hint_SG0d7 button:disabled {\r\n    pointer-events: none;\r\n} .arduino-code-panel_firmware-memory-row_ogqke meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n} .arduino-code-panel_confirmed-port_VMBnY {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_port-select_bKbfC {\r\n    max-width: 12rem;\r\n} .arduino-code-panel_mode-select_zXYFp,\r\n.arduino-code-panel_port-select_bKbfC {\r\n    text-align: center;\r\n    text-align-last: center;\r\n} .arduino-code-panel_control-button_o0nAy {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n} .arduino-code-panel_control-button_o0nAy:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n} .arduino-code-panel_live-status_8tquk {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n} .arduino-code-panel_live-guide_OB-rB {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid hsla(0, 0%, 0%, 0.15);\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n} .arduino-code-panel_live-guide_OB-rB ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n} .arduino-code-panel_live-guide_OB-rB li + li {\r\n    margin-top: 0.2rem;\r\n} .arduino-code-panel_step-complete_vLdfC {\r\n    font-weight: bold;\r\n} .arduino-code-panel_step-complete_vLdfC::marker {\r\n    color: #003366;\r\n} .arduino-code-panel_source-area_jNSYy {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n} .arduino-code-panel_private-firmware-message_DYvNe {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_code_fBsBk {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n} .arduino-code-panel_serial-monitor_bgeax {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n} .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n} .arduino-code-panel_hardware-details_sB68v {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_live-guide_OB-rB {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n} .arduino-code-panel_hardware-details_sB68v > .arduino-code-panel_controls_sbbVk {\r\n    padding-bottom: 0;\r\n} .arduino-code-panel_combined_2TWZD .arduino-code-panel_serial-monitor-open_cWTee {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n} .arduino-code-panel_live-output_WnDc9 {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n} .arduino-code-panel_live-output_WnDc9:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n} .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-monitor-open_cWTee {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n} .arduino-code-panel_serial-monitor-header_hbX1J > .arduino-code-panel_control-button_o0nAy { width: auto; flex: none; padding-inline: 0.35rem; } .arduino-code-panel_output-clear-button_ohx4O { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n} .arduino-code-panel_hardware-output-header_H9xZp { flex-wrap: wrap; } .arduino-code-panel_output-details_WSQ30 { } .arduino-code-panel_panel_umDjg .arduino-code-panel_output-clear-button_ohx4O,\r\n.arduino-code-panel_panel_umDjg [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n} .arduino-code-panel_output-toggle_Uy\\+61 {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n} .arduino-code-panel_bottom-panel-tabs_mcx63 .arduino-code-panel_bottom-panel-tab-active_w7C8e {\r\n    border-bottom-color: #003366;\r\n} .arduino-code-panel_serial-monitor-actions_SfMpk {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-baud_h3Upu select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT,\r\n.arduino-code-panel_serial-monitor-error_d-qKh {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n} .arduino-code-panel_serial-monitor-hint_x-NDT {\r\n    color: #003366;\r\n} .arduino-code-panel_serial-monitor-error_d-qKh {\r\n    color: #003366;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_serial-output_xqqW3 {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_panel_umDjg[data-sardu-block-arduino-panel] .arduino-code-panel_live-output_WnDc9 .arduino-code-panel_serial-output_xqqW3 {\r\n    max-height: none;\r\n} .arduino-code-panel_error_5aatN {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: hsla(0, 100%, 100%, 1);\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_live-status_8tquk {\r\n    -webkit-user-select: text;\r\n       -moz-user-select: text;\r\n        -ms-user-select: text;\r\n            user-select: text;\r\n} .arduino-code-panel_controls_sbbVk,\r\n.arduino-code-panel_firmware-memory_QQNMD,\r\n.arduino-code-panel_live-status_8tquk,\r\n.arduino-code-panel_serial-monitor-header_hbX1J,\r\n.arduino-code-panel_serial-output_xqqW3,\r\n.arduino-code-panel_code_fBsBk,\r\n.arduino-code-panel_error_5aatN {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/z-index.css","webpack://./src/components/arduino-code-panel/arduino-code-panel.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;;;;CAIC,EAED,+CAA+C,EAIzB,wDAAwD,EACxD,iCAAiC,EAC1B,+CAA+C,EAIpD,2DAA2D,EAKnF,oEAAoE,EAEpC,wCAAwC,EAOxE,0DAA0D,EC3B1D;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,eAAe;IACf,SAAS;IACT,cAAc;IACd,uBAAuB;IACvB,aAAa;IACb,yDAAyD;IACzD,YAAY;AAChB,EAEA;IACI,WAAW;IACX,qBAAqB;AACzB,EAEA;IACI,mBAAmB;IACnB,yBAAyB;AAC7B,EAEA;;sFAE6D,mBAAmB,EAAE,EAClF,kEAAyC,mBAAmB,EAAE,EAE9D;IACI,cAAc;IACd,kBAAkB;IAClB,YAAY;IACZ,WAAW;AACf,EAEA;;IAEI,WAAW;AACf,EAEA,iDAAwB,cAAc,EAAE,UAAU,EAAE,EACpD;IACI,kBAAkB;IAClB,QAAQ;IACR,iBAAiB;IACjB,kBAAkB;IAClB,sBAAsB;IACtB,yBAAyB;IACzB,oBAAoB;IACpB,2BAA2B;AAC/B,EAEA,uDAAmG,EACnG,8CAAiF,EACjF,sDAAiG,EACjG,4DAA6G,EAC7G,qDAA6F,EAC7F,sDAAiG,EACjG,mDAA2F,EAC3F,0DAAyG,EACzG,+DAAmH,EACnH,+DAAmH,EACnH,sDAAiG,EACjG,qDAA+F,EAC/F,sDAAiG,EACjG,qDAA+F,EAC/F,2DAA2G,EAC3G,8CAAiF,EACjF,qDAA6F,EAC7F,iDAAuF,EACvF,qDAA+F,EAE/F;IACI,uCAAuC;IACvC,6CAA6C;IAC7C,8EAA8E;IAC9E,yCAAyC;IACzC,4DAA4D;IAC5D,kBAAkB;IAClB,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,WAAkC;IAClC,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,4BAA4B;IAC5B,iCAAiC;IACjC,iBAAiB;IACjB,gBAAgB;IAChB,YAAY;IACZ,uCAAuC;IACvC,qBAAqB;IACrB,kCAAqB;IACrB,8CAA8C;AAClD,EAEA;IACI,8CAA8C;IAC9C,2EAA2E;IAC3E,yCAAyC;AAC7C,EAEA;IACI,+CAA+C;AACnD,EAEA;;IAEI,+CAA+C;AACnD,EAEA;IACI,sBAAsB;AAC1B,EAEA;IACI,kBAAkB;IAClB,OAAO;IACP,aAAa;IACb,eAAe;IACf,gBAAgB;IAChB,SAAS;IACT,YAAY;IACZ,YAAY;AAChB,EAEA,yEAAuB,UAAU,EAAE,EAEnC;IACI,0BAA0B;IAC1B,0BAA0B;IAC1B,2BAA2B;IAC3B,YAAY;IACZ,aAAa;IACb,SAAS;IACT,eAAe;IACf,YAAuB;IACvB,gBAAgB;IAChB,YAAY;AAChB,EAEA;IACI,SAAS;IACT,SAAS;IACT,YAAY;IACZ,aAAa;IACb,kBAAkB;AACtB,EAEA;IACI,aAAa;AACjB,EAEA;IACI,eAAe;AACnB,EAEA;IACI,eAAe;IACf,YAAY;IACZ,QAAQ;IACR,SAAS;IACT,aAAuC;AAC3C,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,qDAAqD;IACrD,oDAAoD;IACpD,6BAAgB;IAChB,mBAAmB;IACnB,oBAAY;IAAZ,YAAY;IACZ,kBAAkB;IAClB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,kBAAkB;IAClB,QAAQ;IACR,cAAc;IACd,UAAU;IACV,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,aAAa;IACb,cAAc;IACd,WAAW;IACX,mBAAmB;IACnB,sBAAsB;IACtB,sBAAsB;IACtB,iBAAiB;IACjB,iBAAiB;IACjB,2BAA2B;IAC3B,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;IACjB,kBAAkB;AACtB,EAEA;IACI,wBAAgB;IAAhB,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,iBAAiB;IACjB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EACA;qEAC4C,UAAU,EAAE,gBAAgB,EAAE,EAC1E;IACI,OAAO;IACP,YAAY;IACZ,gBAAgB;IAChB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;IACnB,uBAAuB;AAC3B,EAEA;IACI,cAAc;IACd,mBAAmB;IACnB,iBAAiB;IACjB,mBAAmB;AACvB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,sBAAsB;IACtB,2FAAwF;YAAxF,wFAAwF;AAC5F,EAEA;IACI,aAAa;AACjB,EAEA;IACI,aAAa;IACb,UAAU;IACV,WAAW;AACf,EAEA;IACI,eAAe;IACf,cAAc;IACd,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;IAClB,eAAe;IACf,YAAY;IACZ,eAAe;IACf,aAAa;IACb,iBAAiB;IACjB,mBAAmB;IACnB,6BAAgB;IAChB,2CAA2C;IAC3C,sBAAsB;AAC1B,EAEA;IACI,mBAAmB;IACnB,6BAAgB;AACpB,EAEA;IACI,aAAa;IACb,cAAc;IACd,UAAU;IACV,6BAAgB;IAChB,uBAAuB;IACvB,2CAA2C;IAC3C,sBAAsB;IACtB,eAAe;IACf,kBAAkB;IAClB,cAAc;AAClB,EAEA;;IAEI,qCAAqC;AACzC,EAEA;IACI,cAAc;AAClB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,uBAAuB;IACvB,UAAU;IACV,2BAA0B;YAA1B,0BAA0B;IAC1B,wBAAuB;YAAvB,uBAAuB;IACvB,kBAAkB;IAClB,oBAAoB;AACxB,EAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;IACX,eAAe;IACf,gDAAgD;IAChD,kCAAqB;IACrB,8CAA8C;IAC9C,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,gBAAgB;IAChB,sBAAsB;AAC1B,EAEA;;;;IAII,mEAAmE;IACnE,cAAc;IACd,kCAAqB;IACrB,yBAAyB;IACzB,sBAAsB;IACtB,iBAAiB;IACjB,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,YAAY;IACZ,eAAe;IACf,sBAAsB;IACtB,gBAAgB;AACpB,EAEA;;;;IAII,gEAAgE;AACpE,EAEA;IACI,iDAAiD;IACjD,yDAAyD;IACzD,qBAAqB;IACrB,cAAc;AAClB,EAEA;IACI;QACI,mBAAmB;IACvB;AACJ,EAEA;IACI,aAAa;IACb,eAAe;IACf,uBAAuB;IACvB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;AACxB,EAEA,iGAA8C,iBAAiB,EAAE,EACjE;;;IAGI,WAAW;IACX,YAAY;IACZ,eAAe;AACnB,EAEA;IACI,SAAS;IACT,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,aAAa;IACb,cAAc;IACd,WAAW;IACX,sBAAsB;IACtB,WAAW;AACf,EAEA,kFAA+B,cAAc,EAAE,EAE/C;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,eAAe;AACnB,EAEA;IACI,aAAa;IACb,oBAAoB;IACpB,WAAW;IACX,WAAW;IACX,2BAA2B;IAC3B,eAAe;IACf,mBAAmB;IACnB,cAAc;IACd,mBAAmB;AACvB,EAEA,oFAAkC,cAAc,EAAE,WAAW,EAAE,SAAS,EAAE,aAAa,EAAE,oBAAoB,EAAE,EAC/G;IACI,WAAW;IACX,WAAW;IACX,8BAAsB;IAAtB,2BAAsB;IAAtB,sBAAsB;IACtB,0BAA0B;AAC9B,EACA,sIAA2D,YAAY,EAAE,mBAAmB,EAAE,OAAO,EAAE,EACvG,0FAAwC,cAAc,EAAE,WAAW,EAAE,YAAY,EAAE,SAAS,EAAE,2BAA2B,EAAE,EAE3H,6CAAoB,cAAc,EAAE,iBAAiB,EAAE,mBAAmB,EAAE,iBAAiB,EAAE,cAAc,EAAE,mBAAmB,EAAE,EAEpI;IACI,eAAe;IACf,YAAY;IACZ,uBAAuB;AAC3B,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,iBAAiB;IACjB,cAAc;AAClB,EAEA;IACI,qBAAqB;IACrB,cAAc;IACd,eAAe;IACf,iBAAiB;IACjB,yBAAyB;IACzB,kBAAkB;IAClB,mBAAmB;AACvB,EAEA,iFAAwD,mBAAmB,EAAE,EAC7E;kFACyD,mBAAmB,EAAE,EAC9E,6EAAoD,mBAAmB,EAAE,EACzE,oFAA2D,cAAc,EAAE,EAC3E,wFAA+D,cAAc,EAAE,EAE/E;;;IAGI,WAAW;IACX,cAAc;IACd,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,gDAAgD;IAChD,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,gDAAgD;AACpD,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,mBAAmB;AACvB,EAEA;;IAEI,iDAAiD;AACrD,EAEA;IACI,uEAAuE;IACvE,4EAA4E;AAChF,EAEA;;IAEI,mDAAmD;AACvD,EAEA;IACI,OAAO;IACP,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,cAAc;IACd,YAAY;IACZ,gBAAgB;IAChB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,UAAU;IACV,0BAAyB;YAAzB,yBAAyB;AAC7B,EAEA;IACI,gEAAgE;AACpE,EAEA;;;IAGI,+CAA+C;AACnD,EAEA,oFAAkC,iBAAiB,EAAE,EAErD;;;;;IAKI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,WAAW;IACX,YAAY;IACZ,oBAAoB;IACpB,sBAAsB;AAC1B,EAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,UAAU;IACV,sBAAsB;AAC1B,EAEA,qIAA0D,mBAAmB,EAAE,EAC/E;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,kBAAkB;IAClB,oBAAoB;IACpB,YAAY;AAChB,EACA;;IAEI,aAAa;IACb,YAAY;IACZ,WAAW;IACX,SAAS;AACb,EACA,mIAAwD,OAAO,EAAE,EACjE,uFAAqC,iBAAiB,EAAE,EACxD;IACI,cAAc;IACd,kBAAkB;AACtB,EACA;IACI,0BAAyB;YAAzB,yBAAyB;IACzB,sBAAsB;AAC1B,EACA,qFAAmC,eAAe,EAAE,EACpD;IACI,YAAY;IACZ,eAAe;IACf,yDAAyD;AAC7D,EAEA;IACI,mBAAmB;IACnB,qBAAqB;IACrB,kFAAkF;IAClF,qBAAqB;IACrB;yFACqF;IACrF,QAAQ;AACZ,EAEA;uIAC0D,OAAO,EAAE,EAEnE,uDAA4B,mBAAmB,EAAE,SAAS,EAAE,EAE5D;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,iBAAiB;IACjB,YAAY;IACZ,YAAY;AAChB,EAEA;IACI,WAAW;IACX,cAAc;AAClB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,QAAQ;IACR,cAAc;IACd,sBAAsB;IACtB,YAAY;IACZ,YAAY;IACZ,gBAAgB;IAChB,2CAA2C;IAC3C,aAAa;IACb,oBAAoB;AACxB,EAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;AACf,EAEA;;IAEI,yDAAyD;AAC7D,EAEA;IACI,cAAc;IACd,sBAAsB;AAC1B,EAEA;IACI,qBAAqB;IACrB,gBAAgB;IAChB,aAAa;IACb,cAAc;IACd,kBAAkB;IAClB,yBAAyB;AAC7B,EAEA,2CAAkB,mBAAmB,EAAE,EACvC,6CAAoB,mBAAmB,EAAE,EACzC,6CAAoB,mBAAmB,EAAE,EACzC,kDAAyB,mBAAmB,EAAE,EAE9C;IACI,aAAa;IACb,gDAAgD;IAChD,oBAAoB;IACpB,aAAa;IACb,cAAc;IACd,sBAAsB;IACtB,WAAW;IACX,gBAAgB;IAChB,0BAA0B;IAC1B,gBAAgB;IAChB,cAAc;IACd,8CAA8C;IAC9C,iBAAiB;IACjB,gBAAgB;IAChB,uBAAuB;IACvB,sBAAsB;AAC1B,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;AACvB,EAEA;IACI,2BAAwB;YAAxB,wBAAwB;AAC5B,EAEA;;;IAGI,mBAAmB;AACvB,EAEA;IACI,oBAAoB;IACpB,cAAc;AAClB,EAEA;;IAEI,aAAa;IACb,cAAc;IACd,mBAAmB;IACnB,WAAW;AACf,EAEA;IACI,eAAe;AACnB,EAEA;IACI,yDAAyD;IACzD,oBAAoB;AACxB,EAEA;IACI,eAAe;IACf,0BAAkB;IAAlB,uBAAkB;IAAlB,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB,EAEA;IACI,eAAe;IACf,aAAa;AACjB,EAEA;IACI,6CAA6C;IAC7C,2CAA2C;IAC3C,wCAAwC;IACxC,aAAa;IACb,oBAAoB;IACpB,gDAAgD;IAChD,aAAa;IACb,iBAAiB;IACjB,uDAAuD;IACvD,gHAA+G;YAA/G,+GAA+G;IAC/G,gBAAgB;IAChB,iBAAiB;AACrB,EACA;;sFAEoC,yDAAyD,EAAE,gBAAgB,EAAE,EAEjH,uFAAqC,iBAAiB,EAAE,EACxD,qFAAkC,WAAW,EAAE,YAAY,EAAE,EAC7D;;sFAEoC,WAAW,EAAE,eAAe,EAAE,UAAU,EAAE,EAC9E,6HAAiD,OAAO,EAAE,EAC1D;IACI,WAAW;IACX,YAAY;IACZ,yDAAyD;IACzD,mBAAmB;IACnB,qBAAqB;AACzB,EACA;IACI,aAAa;IACb,mBAAmB;IACnB,gDAAgD;IAChD,aAAa;AACjB,EACA;IACI,8CAA8C;IAC9C,WAAW;IACX,mBAAmB;IACnB,0DAA0D;AAC9D,EAEA;IACI,yFAAyF;AAC7F,EACA,6HAA2E,iBAAiB,EAAE,EAC9F,wHAAqE,WAAW,EAAE,cAAc,EAAE,EAClG;yHACuE,WAAW,EAAE,cAAc,EAAE,EACpG,yHAAuE,WAAW,EAAE,cAAc,EAAE,EACpG,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAC9H,mJAAiG,WAAW,EAAE,cAAc,EAAE,EAE9H;IACI,eAAe;AACnB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,cAAc;IACd,WAAW;AACf,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;AACpB,EAEA;;IAEI,kBAAkB;IAClB,uBAAuB;AAC3B,EAEA;IACI,eAAe;IACf,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,eAAe;IACf,UAAU;IACV,cAAc;IACd,qBAAqB;IACrB,kEAAkE;AACtE,EAEA;IACI,sBAAsB;IACtB,cAAc;IACd,mBAAmB;IACnB,8CAA8C;IAC9C,kBAAkB;IAClB,cAAc;IACd,gBAAgB;IAChB,uBAAuB;AAC3B,EAEA;IACI,gBAAgB;IAChB,wBAAwB;IACxB,cAAc;IACd,oCAAoC;IACpC,8CAA8C;IAC9C,iBAAiB;IACjB,cAAc;IACd,gBAAgB;AACpB,EAEA;IACI,mBAAmB;IACnB,qBAAqB;AACzB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,aAAa;IACb,OAAO;IACP,sBAAsB;IACtB,aAAa;AACjB,EAEA;IACI,OAAO;IACP,SAAS;IACT,gBAAgB;AACpB,EAEA;IACI,OAAO;IACP,aAAa;IACb,WAAW;IACX,gBAAgB;IAChB,YAAY;IACZ,cAAc;IACd,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;AACrB,EAEA;IACI,aAAa;IACb,gBAAgB;IAChB,cAAc;IACd,sBAAsB;IACtB,6BAA6B;IAC7B,gBAAgB;AACpB,EAEA;IACI,gBAAgB;IAChB,kBAAkB;IAClB,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,cAAc;IACd,aAAa;IACb,gBAAgB;AACpB,EAEA;;;IAGI,cAAc;IACd,aAAa;IACb,gBAAgB;IAChB,iBAAiB;AACrB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,0BAA0B;IAC1B,eAAe;AACnB,EAEA;IACI,WAAW;IACX,YAAY;IACZ,0BAA0B;IAC1B,gBAAgB;IAChB,gBAAgB;AACpB,EAEA;IACI,cAAc;IACd,aAAa;AACjB,EAEA;IACI,WAAW;IACX,aAAa;IACb,gBAAgB;AACpB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,uBAAuB;IACvB,cAAc;IACd,gBAAgB;IAChB,cAAc;IACd,iBAAiB;AACrB,EAEA,6FAA2C,WAAW,EAAE,UAAU,EAAE,uBAAuB,EAAE,EAC7F,gDAA+F,EAE/F;;IAEI,oBAAoB;IACpB,oBAAoB;IACpB,oBAAoB;AACxB,EAEA,mDAA0B,eAAe,EAAE,EAC3C,2CAAkF,EAClF;;IAEI,yDAAyD;AAC7D,EACA;IACI,aAAa;IACb,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,eAAe;AACnB,EAEA;IACI,aAAa;IACb,UAAU;IACV,YAAY;AAChB,EAEA;IACI,uBAAuB;IACvB,mBAAmB;IACnB,UAAU;IACV,oBAAoB;IACpB,yDAAyD;IACzD,cAAc;IACd,uBAAuB;IACvB,SAAS;IACT,oCAAoC;IACpC,eAAe;IACf,iBAAiB;AACrB,EAEA;IACI,4BAA4B;AAChC,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,iBAAiB;IACjB,YAAY;IACZ,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,YAAY;IACZ,kBAAkB;AACtB,EAEA;IACI,eAAe;IACf,cAAc;IACd,gBAAgB;IAChB,yBAAyB;IACzB,sBAAsB;AAC1B,EAEA;;IAEI,yBAAyB;IACzB,kBAAkB;AACtB,EAEA;IACI,cAAc;AAClB,EAEA;IACI,cAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,WAAW;IACX,WAAW;IACX,SAAS;IACT,aAAa;IACb,6BAA6B;IAC7B,eAAe;IACf,YAAY;IACZ,gBAAgB;IAChB,gBAAgB;IAChB,cAAc;IACd,mBAAmB;IACnB,SAAS;IACT,sBAAsB;IACtB,iEAAiE;IACjE,qDAAqD;IACrD,iBAAiB;IACjB,cAAc;IACd,gBAAgB;IAChB,qBAAqB;IACrB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,SAAS;IACT,UAAU;IACV,iBAAiB;IACjB,cAAc;IACd,kCAAqB;IACrB,eAAe;IACf,gBAAgB;IAChB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;;;;;;;IAOI,+FAA+F;AACnG","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n$z-index-extension-button: 42;\n$z-index-stage-indicator: 45;\n$z-index-add-button: 46;\n$z-index-tooltip: 47; /* tooltips should go over add buttons if they overlap */\n$z-index-monitor: 48; /* monitors go over add buttons */\n$z-index-stage-question: 49; /* \"ask\" block text input goes above monitors */\n\n$z-index-card: 480;\n$z-index-alerts: 490;\n$z-index-menu-bar: 491; /* menu-bar should go over monitors, alerts and tutorials */\n$z-index-loader: 500;\n$z-index-modal: 510;\n\n$z-index-drag-layer: 1000;\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n$z-index-monitor-dragging: 1010;\n$z-index-dragging-sprite: 1020; /* so it is draggable into other panes */\n\n$z-index-stage-color-picker-background: 2000;\n$z-index-stage-with-color-picker: 2010;\n$z-index-stage-header: 5000;\n$z-index-stage-wrapper-overlay: 5000;\n\n/* in most interfaces, the context menu is always on top */\n$z-index-context-menu: 10000;\n","@import \"../../css/colors.css\";\r\n@import \"../../css/z-index.css\";\r\n\r\n.live-guide-help {\r\n    margin-inline-start: .5em;\r\n    padding: 0 .2em;\r\n    border: 0;\r\n    color: inherit;\r\n    background: transparent;\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    cursor: help;\r\n}\r\n\r\n.firmware-memory meter {\r\n    width: 100%;\r\n    accent-color: #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-bar {\r\n    background: #e5e7eb;\r\n    border: 1px solid #003366;\r\n}\r\n\r\n.firmware-memory meter::-webkit-meter-optimum-value,\r\n.firmware-memory meter::-webkit-meter-suboptimum-value,\r\n.firmware-memory meter::-webkit-meter-even-less-good-value { background: #003366; }\r\n.firmware-memory meter::-moz-meter-bar { background: #003366; }\r\n\r\n.memory-meter {\r\n    display: block;\r\n    position: relative;\r\n    min-width: 0;\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter,\r\n.memory-meter > svg {\r\n    width: 100%;\r\n}\r\n\r\n.memory-meter > meter { display: block; opacity: 0; }\r\n.memory-meter > svg {\r\n    position: absolute;\r\n    inset: 0;\r\n    height: 0.4375rem;\r\n    margin-block: auto;\r\n    box-sizing: border-box;\r\n    border: 1px solid #003366;\r\n    pointer-events: none;\r\n    shape-rendering: crispEdges;\r\n}\r\n\r\n.connection-prompt-backdrop { composes: connection-prompt-backdrop from \"./connection-prompt.css\"; }\r\n.connection-prompt { composes: connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt { composes: arduino-connection-prompt from \"./connection-prompt.css\"; }\r\n.arduino-connection-prompt-close { composes: arduino-connection-prompt-close from \"./connection-prompt.css\"; }\r\n.connection-prompt-image { composes: connection-prompt-image from \"./connection-prompt.css\"; }\r\n.connection-prompt-content { composes: connection-prompt-content from \"./connection-prompt.css\"; }\r\n.connection-prompt-port { composes: connection-prompt-port from \"./connection-prompt.css\"; }\r\n.connection-prompt-port-select { composes: connection-prompt-port-select from \"./connection-prompt.css\"; }\r\n.connection-prompt-detected-version { composes: connection-prompt-detected-version from \"./connection-prompt.css\"; }\r\n.connection-prompt-revision-warning { composes: connection-prompt-revision-warning from \"./connection-prompt.css\"; }\r\n.connection-prompt-actions { composes: connection-prompt-actions from \"./connection-prompt.css\"; }\r\n.connection-prompt-cancel { composes: connection-prompt-cancel from \"./connection-prompt.css\"; }\r\n.connection-prompt-confirm { composes: connection-prompt-confirm from \"./connection-prompt.css\"; }\r\n.serial-connection-prompt { composes: serial-connection-prompt from \"./connection-prompt.css\"; }\r\n.serial-connection-with-devices { composes: serial-connection-with-devices from \"./connection-prompt.css\"; }\r\n.usb-search-dialog { composes: usb-search-dialog from \"./connection-prompt.css\"; }\r\n.usb-dialog-product-name { composes: usb-dialog-product-name from \"./connection-prompt.css\"; }\r\n.detected-usb-devices { composes: detected-usb-devices from \"./connection-prompt.css\"; }\r\n.detected-usb-port-choice { composes: detected-usb-port-choice from \"./connection-prompt.css\"; }\r\n\r\n.panel {\r\n    --sardu-block-panel-header-inset: 0.7em;\r\n    --sardu-block-panel-title-font-size: 0.875rem;\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-panel-title-font-size);\r\n    --sardu-block-control-font-size: 0.875rem;\r\n    --sardu-block-content-inset: var(--sardu-block-layout-inset);\r\n    position: absolute;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-extension-button;\r\n    display: flex;\r\n    flex-direction: column;\r\n    width: 28rem;\r\n    height: auto;\r\n    min-width: 15rem;\r\n    max-width: calc(100% - 1rem);\r\n    max-height: calc(100vh - 2.75rem);\r\n    min-height: 14rem;\r\n    overflow: hidden;\r\n    resize: both;\r\n    border: 1px solid $ui-black-transparent;\r\n    border-radius: 0.5rem;\r\n    background: $ui-white;\r\n    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel {\r\n    --sardu-block-panel-header-font-size: 0.625rem;\r\n    --sardu-block-panel-title-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-control-font-size: 0.625rem;\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .output-details {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-memory,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .live-status {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel .firmware-install-button {\r\n    padding-inline: 0.5rem;\r\n}\r\n\r\n.code-only {\r\n    position: relative;\r\n    flex: 1;\r\n    min-height: 0;\r\n    max-width: 100%;\r\n    max-height: none;\r\n    top: auto;\r\n    bottom: auto;\r\n    resize: none;\r\n}\r\n\r\n.code-only.minimized { flex: none; }\r\n\r\n.full-column {\r\n    position: fixed !important;\r\n    max-width: none !important;\r\n    max-height: none !important;\r\n    min-width: 0;\r\n    min-height: 0;\r\n    margin: 0;\r\n    transform: none;\r\n    z-index: $z-index-modal;\r\n    border-radius: 0;\r\n    resize: none;\r\n}\r\n\r\n.minimized {\r\n    top: auto;\r\n    bottom: 0;\r\n    height: auto;\r\n    min-height: 0;\r\n    resize: horizontal;\r\n}\r\n\r\n.minimized > :not(.header) {\r\n    display: none;\r\n}\r\n\r\n.minimized .header {\r\n    cursor: pointer;\r\n}\r\n\r\n.stage-full-screen:not(.full-column) {\r\n    position: fixed;\r\n    top: 2.75rem;\r\n    right: 0;\r\n    bottom: 0;\r\n    z-index: $z-index-stage-wrapper-overlay;\r\n}\r\n\r\n.header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.75em;\r\n    padding: 0.55em var(--sardu-block-panel-header-inset);\r\n    font-size: var(--sardu-block-panel-header-font-size);\r\n    color: $ui-white;\r\n    background: #003366;\r\n    cursor: grab;\r\n    touch-action: none;\r\n    user-select: none;\r\n}\r\n\r\n.horizontal-resize-handle {\r\n    position: absolute;\r\n    top: 50%;\r\n    left: -0.75rem;\r\n    z-index: 2;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 1.5rem;\r\n    height: 2.5rem;\r\n    color: #fff;\r\n    background: #003366;\r\n    border: 1px solid #fff;\r\n    border-radius: 0.35rem;\r\n    cursor: ew-resize;\r\n    font-weight: bold;\r\n    transform: translateY(-50%);\r\n    user-select: none;\r\n    touch-action: none;\r\n}\r\n\r\n.dragging {\r\n    cursor: grabbing;\r\n}\r\n\r\n.title {\r\n    overflow: hidden;\r\n    font-weight: bold;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.title[data-sardu-block-pane-title] {\r\n    display: flex;\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n.title [data-sardu-block-title-part=\"board\"],\r\n.title [data-sardu-block-title-separator] { flex: none; white-space: pre; }\r\n.title [data-sardu-block-title-part=\"kind\"] {\r\n    flex: 1;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    white-space: nowrap;\r\n    text-overflow: ellipsis;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] {\r\n    flex-wrap: wrap;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n    align-items: flex-start;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part] {\r\n    flex: 1 0 100%;\r\n    white-space: normal;\r\n    overflow: visible;\r\n    text-overflow: clip;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-part=\"board\"] {\r\n    line-height: 1.15;\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] ~ .information-button {\r\n    align-self: flex-start;\r\n    margin-block-start: calc((var(--sardu-block-panel-title-font-size) * 1.15 - 1.75em) / 2);\r\n}\r\n\r\n.title[data-sardu-block-title-wrapped=\"true\"] > [data-sardu-block-title-separator] {\r\n    display: none;\r\n}\r\n\r\n.header-actions {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25em;\r\n}\r\n\r\n.product-select {\r\n    height: 1.875em;\r\n    flex: 0 1 auto;\r\n    width: max-content;\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    margin-right: 0;\r\n    font: inherit;\r\n    font-weight: bold;\r\n    background: #003366;\r\n    color: $ui-white;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.product-select option {\r\n    background: #003366;\r\n    color: $ui-white;\r\n}\r\n\r\n.header-button {\r\n    width: 1.75em;\r\n    height: 1.75em;\r\n    padding: 0;\r\n    color: $ui-white;\r\n    background: transparent;\r\n    border: 1px solid rgba(255, 255, 255, 0.65);\r\n    border-radius: 0.25rem;\r\n    cursor: pointer;\r\n    font-size: inherit;\r\n    line-height: 1;\r\n}\r\n\r\n.header-button:hover,\r\n.header-button:focus-visible {\r\n    background: rgba(255, 255, 255, 0.18);\r\n}\r\n\r\n.header > [data-sardu-block-pane-title] {\r\n    flex: 0 1 auto;\r\n}\r\n\r\n.information-button {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: none;\r\n    margin-inline-start: 0.5em;\r\n    margin-inline-end: auto;\r\n    border-radius: 50%;\r\n    font-family: inherit;\r\n}\r\n\r\n.controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 0.5rem;\r\n    padding: 0.5rem;\r\n    padding-inline: var(--sardu-block-content-inset);\r\n    background: $ui-white;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    align-items: flex-start;\r\n    flex: 0 0 auto;\r\n    max-height: 35vh;\r\n    overflow-y: auto;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.mode-select,\r\n.port-select,\r\n.confirmed-port,\r\n.control-button {\r\n    padding: 0.35rem var(--sardu-block-standard-button-padding, 0.6rem);\r\n    color: #003366;\r\n    background: $ui-white;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n    font-weight: bold;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    flex: 0 0 auto;\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    box-sizing: border-box;\r\n    line-height: 1.4;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel .mode-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .panel .confirmed-port,\r\n[data-sardu-block-button-rows=\"3\"] .panel .control-button {\r\n    padding-inline: var(--sardu-block-compact-button-padding, 0.2em);\r\n}\r\n\r\n.firmware-install-button {\r\n    --sardu-block-firmware-button-background: #CCCC66;\r\n    background: var(--sardu-block-firmware-button-background);\r\n    border-color: #003366;\r\n    color: #003366;\r\n}\r\n\r\n@media (hover: hover) {\r\n    .firmware-install-button:hover:not(:disabled):not([aria-disabled=\"true\"]) {\r\n        background: #B8A342;\r\n    }\r\n}\r\n\r\n.port-controls {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 0.5rem;\r\n    min-width: 0;\r\n}\r\n\r\n.microbit-offline-controls {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-items: stretch;\r\n}\r\n\r\n.microbit-offline-controls > .port-controls { display: contents; }\r\n.microbit-offline-controls .mode-control,\r\n.microbit-offline-controls .mode-select,\r\n.microbit-offline-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n}\r\n\r\n.microbit-offline-explanation {\r\n    margin: 0;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.mode-control {\r\n    display: flex;\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n    flex-direction: column;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.mode-control > .mode-select { flex: 0 0 auto; }\r\n\r\n.connection-summary {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    min-width: 9rem;\r\n}\r\n\r\n.connection-row {\r\n    display: flex;\r\n    align-items: stretch;\r\n    width: 100%;\r\n    gap: 0.5rem;\r\n    justify-content: flex-start;\r\n    flex-wrap: wrap;\r\n    grid-column: 1 / -1;\r\n    flex: 1 0 100%;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.connection-row > .control-hint { flex: 0 0 auto; width: auto; margin: 0; display: flex; align-items: stretch; }\r\n.connection-row > .live-install-action {\r\n    flex: 1 1 0;\r\n    width: 9rem;\r\n    min-width: min-content;\r\n    max-width: min(9rem, 100%);\r\n}\r\n.connection-row > .live-install-action > .control-button { min-width: 0; white-space: normal; flex: 1; }\r\n.connection-row > .connection-summary { flex: 0 0 9rem; width: 9rem; min-width: 0; margin: 0; justify-content: flex-start; }\r\n\r\n.connection-label { display: block; max-width: 7.5rem; font-size: 0.875rem; line-height: 1rem; color: #003366; white-space: normal; }\r\n\r\n.connection-label.microbit-device-name {\r\n    max-width: 100%;\r\n    min-width: 0;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.firmware-verification {\r\n    display: inline-block;\r\n    color: #526477;\r\n    font-weight: bold;\r\n    line-height: 1;\r\n}\r\n\r\n.connection-status {\r\n    display: inline-block;\r\n    width: 0.75rem;\r\n    height: 0.75rem;\r\n    flex: 0 0 0.75rem;\r\n    border: 1px solid #526477;\r\n    border-radius: 50%;\r\n    background: #737d88;\r\n}\r\n\r\n.connection-status[data-connection-state=\"connected\"] { background: #238636; }\r\n.connection-status[data-connection-state=\"checking\"],\r\n.connection-status[data-connection-state=\"connecting\"] { background: #b77900; }\r\n.connection-status[data-connection-state=\"error\"] { background: #737d88; }\r\n.firmware-verification[data-firmware-state=\"compatible\"] { color: #238636; }\r\n.firmware-verification[data-firmware-state=\"updateRequired\"] { color: #b77900; }\r\n\r\n.mode-select,\r\n.port-select,\r\n.control-button {\r\n    width: 9rem;\r\n    flex: 0 0 9rem;\r\n    min-height: 2.25rem;\r\n}\r\n\r\n.live-controls {\r\n    display: grid;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row {\r\n    display: contents;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-summary {\r\n    grid-column: 2;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .live-controls > .connection-row > .connection-actions {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel],\r\n.panel[data-sardu-block-arduino-panel] * {\r\n    font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] {\r\n    --sardu-block-control-font-size: var(--sardu-block-code-zoom-font-size);\r\n    --sardu-block-panel-header-font-size: var(--sardu-block-code-zoom-font-size);\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title],\r\n.panel[data-sardu-block-arduino-panel] [data-sardu-block-pane-header] [data-sardu-block-pane-title] > span {\r\n    font-size: var(--sardu-block-panel-title-font-size);\r\n}\r\n\r\n.header > .arduino-header-title[data-sardu-block-pane-title] {\r\n    flex: 1;\r\n    align-items: center;\r\n    gap: 0.45em;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    flex: 0 1 auto;\r\n    min-width: 0;\r\n    overflow: hidden;\r\n    text-overflow: ellipsis;\r\n    white-space: nowrap;\r\n}\r\n\r\n.arduino-header-title > .information-button {\r\n    margin-inline: 0;\r\n}\r\n\r\n.arduino-header-title > [data-sardu-block-title-part=\"kind\"] {\r\n    flex: none;\r\n    margin-inline-start: auto;\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .panel[data-sardu-block-arduino-panel] .arduino-header-title > [data-sardu-block-title-part=\"board\"] {\r\n    font-size: calc(var(--sardu-block-panel-title-font-size) * 0.95);\r\n}\r\n\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] button *,\r\n:global(html[data-sardublock-font-ui=\"opendyslexic\"]) .panel[data-sardu-block-arduino-panel] select {\r\n    font-size: var(--sardu-block-control-font-size);\r\n}\r\n\r\n.live-controls > .port-controls { display: contents; }\r\n\r\n.live-controls .mode-control,\r\n.live-controls .mode-select,\r\n.live-controls .port-select,\r\n.live-controls .confirmed-port,\r\n.live-controls .control-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row {\r\n    display: grid;\r\n    grid-template-columns: subgrid;\r\n    width: 100%;\r\n    min-width: 0;\r\n    align-items: stretch;\r\n    justify-items: stretch;\r\n}\r\n\r\n.live-controls > .connection-row > * {\r\n    width: 100%;\r\n    min-width: 0;\r\n    max-width: none;\r\n    flex: none;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.live-controls > .connection-row > .live-install-action { align-self: stretch; }\r\n.live-controls > .connection-row > .connection-actions {\r\n    display: grid;\r\n    grid-column: 2 / -1;\r\n    grid-template-columns: subgrid;\r\n    align-self: center;\r\n    align-items: stretch;\r\n    gap: inherit;\r\n}\r\n.connection-actions > .control-hint,\r\n.connection-actions > .live-install-action {\r\n    display: flex;\r\n    min-width: 0;\r\n    width: 100%;\r\n    margin: 0;\r\n}\r\n.live-controls .live-install-action > .control-button { flex: 1; }\r\n.live-controls .connection-summary { flex-wrap: nowrap; }\r\n.live-controls .connection-summary {\r\n    display: block;\r\n    align-self: center;\r\n}\r\n.live-controls .connection-status {\r\n    margin-inline-end: 0.4rem;\r\n    vertical-align: middle;\r\n}\r\n.live-controls .connection-label { display: inline; }\r\n.live-controls .connection-label {\r\n    min-width: 0;\r\n    max-width: 100%;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.live-controls > .firmware-control {\r\n    grid-column: 1 / -1;\r\n    justify-self: stretch;\r\n    border-image-source: linear-gradient($ui-black-transparent, $ui-black-transparent);\r\n    border-image-slice: 1;\r\n    border-image-outset: 0 var(--sardu-block-content-inset) 0\r\n        max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n    order: 0;\r\n}\r\n\r\n.live-controls .mode-control > .mode-select,\r\n.microbit-offline-controls .mode-control > .mode-select { flex: 1; }\r\n\r\n.microbit-usb-explanation { grid-column: 1 / -1; margin: 0; }\r\n\r\n.live-controls > .live-actions {\r\n    display: flex;\r\n    grid-column: 1 / -1;\r\n    align-items: flex-start;\r\n    flex-wrap: wrap;\r\n    margin-top: 1rem;\r\n}\r\n\r\n.live-install-action {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-self: start;\r\n    gap: 0.25rem;\r\n    min-width: 0;\r\n}\r\n\r\n.live-install-action > .control-button {\r\n    width: 100%;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.live-controls > .live-actions > .control-button {\r\n    flex: 0 0 9rem;\r\n    width: 9rem;\r\n}\r\n\r\n.firmware-control {\r\n    display: flex;\r\n    order: 1;\r\n    flex: 1 0 100%;\r\n    flex-direction: column;\r\n    min-width: 0;\r\n    gap: 0.35rem;\r\n    line-height: 1.4;\r\n    border-top: 1px solid $ui-black-transparent;\r\n    margin-top: 0;\r\n    padding-top: 0.75rem;\r\n}\r\n\r\n.firmware-name {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 0.4rem;\r\n}\r\n\r\n[data-sardu-block-firmware-heading],\r\n.firmware-control > span {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n\r\n.firmware-control > .control-button {\r\n    flex: 0 0 auto;\r\n    align-self: flex-start;\r\n}\r\n\r\n.firmware-status {\r\n    display: inline-block;\r\n    flex: 0 0 0.6rem;\r\n    width: 0.6rem;\r\n    height: 0.6rem;\r\n    border-radius: 50%;\r\n    border: 1px solid #526477;\r\n}\r\n\r\n.firmware-ready { background: #238636; }\r\n.firmware-pending { background: #8793a0; }\r\n.firmware-unknown { background: #e49a12; }\r\n.firmware-incompatible { background: #c93838; }\r\n\r\n.firmware-memory {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    align-content: start;\r\n    margin-top: 0;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    gap: 0.4rem;\r\n    max-height: 22vh;\r\n    padding: 0 0.75rem 0.55rem;\r\n    overflow-y: auto;\r\n    color: #003366;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n    box-sizing: border-box;\r\n}\r\n\r\n.firmware-memory-row {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 0.25rem 0.5rem;\r\n}\r\n\r\n.firmware-memory-row > .memory-meter {\r\n    margin-block-start: auto;\r\n}\r\n\r\n.firmware-memory > strong,\r\n.firmware-memory > small,\r\n.firmware-memory > span {\r\n    grid-column: 1 / -1;\r\n}\r\n\r\n.control-hint {\r\n    display: inline-flex;\r\n    flex: 0 0 auto;\r\n}\r\n\r\n.standalone-actions,\r\n.live-actions {\r\n    display: flex;\r\n    flex: 0 0 100%;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n}\r\n\r\n.standalone-actions {\r\n    flex-wrap: wrap;\r\n}\r\n\r\n.upload-options {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    line-height: 1.25rem;\r\n}\r\n\r\n.upload-options > summary {\r\n    cursor: pointer;\r\n    width: fit-content;\r\n}\r\n\r\n.upload-options > label {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 0.5rem;\r\n    margin-top: 0.25rem;\r\n}\r\n\r\n.upload-options select {\r\n    max-width: 100%;\r\n    font: inherit;\r\n}\r\n\r\n.offline-controls {\r\n    --sardu-block-standard-button-padding: 0.6rem;\r\n    --sardu-block-compact-button-padding: 0.2em;\r\n    --sardu-block-compact-control-columns: 2;\r\n    display: grid;\r\n    align-items: stretch;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n    padding: 0.375rem;\r\n    padding-inline: var(--sardu-block-layout-inset, 0.5rem);\r\n    padding-inline-start: calc(var(--sardu-block-layout-inset, 0.5rem) + var(--sardu-block-offline-scrollbar, 0px));\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n.offline-controls button,\r\n.offline-controls select,\r\n.offline-controls .confirmed-port { font-size: var(--sardu-block-control-font-size, 0.875rem); min-height: 2rem; }\r\n\r\n.offline-controls > .port-controls { display: contents; }\r\n.offline-controls .mode-control { width: auto; min-width: 0; }\r\n.offline-controls .mode-select,\r\n.offline-controls .port-select,\r\n.offline-controls .confirmed-port { width: 100%; max-width: none; flex: none; }\r\n.offline-controls .mode-control > .mode-select { flex: 1; }\r\n.offline-controls .refresh-button {\r\n    width: 100%;\r\n    min-width: 0;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n.offline-controls .standalone-actions {\r\n    display: grid;\r\n    grid-column: 1 / -1;\r\n    grid-template-columns: repeat(3, minmax(0, 1fr));\r\n    gap: 0.375rem;\r\n}\r\n.offline-controls .standalone-actions > button {\r\n    --sardu-block-standard-button-padding: 0.25rem;\r\n    width: 100%;\r\n    white-space: nowrap;\r\n    padding-inline: var(--sardu-block-standard-button-padding);\r\n}\r\n\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls {\r\n    grid-template-columns: repeat(var(--sardu-block-compact-control-columns), minmax(0, 1fr));\r\n}\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions { display: contents; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .mode-control { grid-row: 1; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .port-select,\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .confirmed-port { grid-row: 1; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .refresh-button { grid-row: 2; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(1) { grid-row: 2; grid-column: 2; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(2) { grid-row: 3; grid-column: 1; }\r\n[data-sardu-block-button-rows=\"3\"] .offline-controls .standalone-actions > button:nth-child(3) { grid-row: 3; grid-column: 2; }\r\n\r\n.live-connection-button {\r\n    min-width: 7rem;\r\n}\r\n\r\n.control-hint button:disabled {\r\n    pointer-events: none;\r\n}\r\n\r\n.firmware-memory-row meter {\r\n    flex: 0 0 auto;\r\n    width: 100%;\r\n}\r\n\r\n.confirmed-port {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.port-select {\r\n    max-width: 12rem;\r\n}\r\n\r\n.mode-select,\r\n.port-select {\r\n    text-align: center;\r\n    text-align-last: center;\r\n}\r\n\r\n.control-button {\r\n    cursor: pointer;\r\n    white-space: normal;\r\n    overflow-wrap: normal;\r\n}\r\n\r\n.control-button:disabled {\r\n    cursor: default;\r\n    opacity: 1;\r\n    color: #526477;\r\n    border-color: #526477;\r\n    background: var(--sardu-block-firmware-button-background, #f7f8fa);\r\n}\r\n\r\n.live-status {\r\n    padding: 0.4rem 0.6rem;\r\n    color: #003366;\r\n    background: #eef7ff;\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.75rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n    overflow-wrap: anywhere;\r\n}\r\n\r\n.live-guide {\r\n    margin-top: auto;\r\n    padding: 0.55rem 0.75rem;\r\n    color: #003366;\r\n    background: rgba(204, 204, 102, 0.2);\r\n    border-bottom: 1px solid $ui-black-transparent;\r\n    font-size: 0.8rem;\r\n    flex: 0 0 auto;\r\n    line-height: 1.4;\r\n}\r\n\r\n.live-guide ol {\r\n    margin: 0.35rem 0 0;\r\n    padding-left: 1.35rem;\r\n}\r\n\r\n.live-guide li + li {\r\n    margin-top: 0.2rem;\r\n}\r\n\r\n.step-complete {\r\n    font-weight: bold;\r\n}\r\n\r\n.step-complete::marker {\r\n    color: #003366;\r\n}\r\n\r\n.source-area {\r\n    display: flex;\r\n    flex: 1;\r\n    flex-direction: column;\r\n    min-height: 0;\r\n}\r\n\r\n.private-firmware-message {\r\n    flex: 1;\r\n    margin: 0;\r\n    padding: 0.75rem;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .code {\r\n    flex: 1;\r\n    min-height: 0;\r\n    width: 100%;\r\n    padding: 0.75rem;\r\n    resize: none;\r\n    overflow: auto;\r\n    color: #1f2933;\r\n    background: #f7f8fa;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n}\r\n\r\n.serial-monitor {\r\n    display: flex;\r\n    margin-top: auto;\r\n    flex: 0 0 auto;\r\n    flex-direction: column;\r\n    border-top: 2px solid #003366;\r\n    background: #fff;\r\n}\r\n\r\n.serial-monitor-open {\r\n    flex: 0 0 7.5rem;\r\n    min-height: 7.5rem;\r\n    max-height: none;\r\n    overflow: hidden;\r\n}\r\n\r\n.hardware-details {\r\n    display: flex;\r\n    flex-direction: column;\r\n    flex: 0 1 auto;\r\n    min-height: 0;\r\n    overflow-y: auto;\r\n}\r\n\r\n.hardware-details > .controls,\r\n.hardware-details > .firmware-memory,\r\n.hardware-details > .live-guide {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n    max-height: none;\r\n    overflow: visible;\r\n}\r\n\r\n.hardware-details > .controls {\r\n    padding-bottom: 0;\r\n}\r\n\r\n.combined .serial-monitor-open {\r\n    min-height: min(7rem, 25%);\r\n    max-height: 35%;\r\n}\r\n\r\n.live-output {\r\n    flex: 1 1 0;\r\n    height: auto;\r\n    min-height: min(9rem, 40%);\r\n    max-height: none;\r\n    margin-top: auto;\r\n}\r\n\r\n.live-output:has(> [data-sardu-block-output-expanded=\"false\"]) {\r\n    flex: 0 0 auto;\r\n    min-height: 0;\r\n}\r\n\r\n.live-output .serial-monitor-open {\r\n    flex: 1 1 0;\r\n    min-height: 0;\r\n    max-height: none;\r\n}\r\n\r\n.serial-monitor-header {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 0.5rem;\r\n    padding: 0.35rem 0.5rem;\r\n    color: #003366;\r\n    overflow-x: auto;\r\n    flex: 0 0 auto;\r\n    flex-wrap: nowrap;\r\n}\r\n\r\n.serial-monitor-header > .control-button { width: auto; flex: none; padding-inline: 0.35rem; }\r\n.output-clear-button { composes: output-clear-button from \"./hardware-operation-progress.css\"; }\r\n\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-family: inherit;\r\n    font-weight: inherit;\r\n    line-height: inherit;\r\n}\r\n\r\n.hardware-output-header { flex-wrap: wrap; }\r\n.output-details { composes: output-details from \"../controls/output-details.css\"; }\r\n.panel .output-clear-button,\r\n.panel [data-sardu-compilation-cancel] {\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n}\r\n.output-toggle {\r\n    font: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    cursor: pointer;\r\n}\r\n\r\n.bottom-panel-tabs {\r\n    display: flex;\r\n    flex: none;\r\n    gap: 0.25rem;\r\n}\r\n\r\n.bottom-panel-tabs button {\r\n    padding: 0.3rem 0.25rem;\r\n    white-space: nowrap;\r\n    flex: none;\r\n    font-family: inherit;\r\n    font-size: var(--sardu-block-control-font-size, 0.875rem);\r\n    color: #003366;\r\n    background: transparent;\r\n    border: 0;\r\n    border-bottom: 2px solid transparent;\r\n    cursor: pointer;\r\n    font-weight: bold;\r\n}\r\n\r\n.bottom-panel-tabs .bottom-panel-tab-active {\r\n    border-bottom-color: #003366;\r\n}\r\n\r\n.serial-monitor-actions {\r\n    display: flex;\r\n    align-items: center;\r\n    flex-wrap: nowrap;\r\n    gap: 0.35rem;\r\n    white-space: nowrap;\r\n}\r\n\r\n.serial-monitor-baud {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 0.25rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-baud select {\r\n    padding: 0.3rem;\r\n    color: #003366;\r\n    background: #fff;\r\n    border: 1px solid #003366;\r\n    border-radius: 0.25rem;\r\n}\r\n\r\n.serial-monitor-hint,\r\n.serial-monitor-error {\r\n    padding: 0 0.5rem 0.35rem;\r\n    font-size: 0.75rem;\r\n}\r\n\r\n.serial-monitor-hint {\r\n    color: #003366;\r\n}\r\n\r\n.serial-monitor-error {\r\n    color: $sardu-primary;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .serial-output {\r\n    flex: 1 1 0;\r\n    width: 100%;\r\n    height: 0;\r\n    min-height: 0;\r\n    max-height: calc(35vh - 3rem);\r\n    padding: 0.5rem;\r\n    resize: none;\r\n    overflow-x: auto;\r\n    overflow-y: auto;\r\n    color: #dbeafe;\r\n    background: #111827;\r\n    border: 0;\r\n    box-sizing: border-box;\r\n    font-family: var(--sardu-block-font-code, Inconsolata, monospace);\r\n    font-size: var(--sardu-block-code-font-size, 0.78rem);\r\n    line-height: 1.35;\r\n    direction: ltr;\r\n    text-align: left;\r\n    white-space: pre-wrap;\r\n    user-select: text;\r\n}\r\n\r\n.panel[data-sardu-block-arduino-panel] .live-output .serial-output {\r\n    max-height: none;\r\n}\r\n\r\n.error {\r\n    margin: 0;\r\n    flex: none;\r\n    padding: 0.375rem;\r\n    color: #9c2f00;\r\n    background: $ui-white;\r\n    font-size: 1rem;\r\n    line-height: 1.3;\r\n    user-select: text;\r\n}\r\n\r\n.live-status {\r\n    user-select: text;\r\n}\r\n\r\n.controls,\r\n.firmware-memory,\r\n.live-status,\r\n.serial-monitor-header,\r\n.serial-output,\r\n.code,\r\n.error {\r\n    padding-left: max(var(--sardu-block-content-inset), var(--sardu-block-edge-control-inset, 0px));\r\n}\r\n\r\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"live-guide-help": "arduino-code-panel_live-guide-help_0uJYp",
	"liveGuideHelp": "arduino-code-panel_live-guide-help_0uJYp",
	"firmware-memory": "arduino-code-panel_firmware-memory_QQNMD",
	"firmwareMemory": "arduino-code-panel_firmware-memory_QQNMD",
	"memory-meter": "arduino-code-panel_memory-meter_s61ho",
	"memoryMeter": "arduino-code-panel_memory-meter_s61ho",
	"connection-prompt-backdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connectionPromptBackdrop": "arduino-code-panel_connection-prompt-backdrop_7f6og " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-backdrop"] + "",
	"connection-prompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"connectionPrompt": "arduino-code-panel_connection-prompt_7ftS2 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt"] + "",
	"arduino-connection-prompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduinoConnectionPrompt": "arduino-code-panel_arduino-connection-prompt_Exion " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt"] + "",
	"arduino-connection-prompt-close": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"arduinoConnectionPromptClose": "arduino-code-panel_arduino-connection-prompt-close_1CRVM " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["arduino-connection-prompt-close"] + "",
	"connection-prompt-image": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connectionPromptImage": "arduino-code-panel_connection-prompt-image_LEY+Q " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-image"] + "",
	"connection-prompt-content": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connectionPromptContent": "arduino-code-panel_connection-prompt-content_gKBM4 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-content"] + "",
	"connection-prompt-port": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connectionPromptPort": "arduino-code-panel_connection-prompt-port_LVEwT " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port"] + "",
	"connection-prompt-port-select": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connectionPromptPortSelect": "arduino-code-panel_connection-prompt-port-select_AeDr- " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-port-select"] + "",
	"connection-prompt-detected-version": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connectionPromptDetectedVersion": "arduino-code-panel_connection-prompt-detected-version_nv6G0 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-detected-version"] + "",
	"connection-prompt-revision-warning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connectionPromptRevisionWarning": "arduino-code-panel_connection-prompt-revision-warning_XInLA " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-revision-warning"] + "",
	"connection-prompt-actions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connectionPromptActions": "arduino-code-panel_connection-prompt-actions_TrpBp " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-actions"] + "",
	"connection-prompt-cancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connectionPromptCancel": "arduino-code-panel_connection-prompt-cancel_MFduj " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-cancel"] + "",
	"connection-prompt-confirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"connectionPromptConfirm": "arduino-code-panel_connection-prompt-confirm_CqiDF " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["connection-prompt-confirm"] + "",
	"serial-connection-prompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serialConnectionPrompt": "arduino-code-panel_serial-connection-prompt_cq58D " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-prompt"] + "",
	"serial-connection-with-devices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"serialConnectionWithDevices": "arduino-code-panel_serial-connection-with-devices_swTWu " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["serial-connection-with-devices"] + "",
	"usb-search-dialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usbSearchDialog": "arduino-code-panel_usb-search-dialog_mQ4m9 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-search-dialog"] + "",
	"usb-dialog-product-name": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"usbDialogProductName": "arduino-code-panel_usb-dialog-product-name_i2S+5 " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["usb-dialog-product-name"] + "",
	"detected-usb-devices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detectedUsbDevices": "arduino-code-panel_detected-usb-devices_IKzog " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-devices"] + "",
	"detected-usb-port-choice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"detectedUsbPortChoice": "arduino-code-panel_detected-usb-port-choice_MALKE " + ___CSS_LOADER_ICSS_IMPORT_0___.locals["detected-usb-port-choice"] + "",
	"panel": "arduino-code-panel_panel_umDjg",
	"output-details": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"outputDetails": "arduino-code-panel_output-details_WSQ30 " + ___CSS_LOADER_ICSS_IMPORT_2___.locals["output-details"] + "",
	"live-status": "arduino-code-panel_live-status_8tquk",
	"liveStatus": "arduino-code-panel_live-status_8tquk",
	"firmware-install-button": "arduino-code-panel_firmware-install-button_xZ+dX",
	"firmwareInstallButton": "arduino-code-panel_firmware-install-button_xZ+dX",
	"code-only": "arduino-code-panel_code-only_ZBwlh",
	"codeOnly": "arduino-code-panel_code-only_ZBwlh",
	"minimized": "arduino-code-panel_minimized_0S12P",
	"full-column": "arduino-code-panel_full-column_GR7Wp",
	"fullColumn": "arduino-code-panel_full-column_GR7Wp",
	"header": "arduino-code-panel_header_fLHpj",
	"stage-full-screen": "arduino-code-panel_stage-full-screen_i0R5d",
	"stageFullScreen": "arduino-code-panel_stage-full-screen_i0R5d",
	"horizontal-resize-handle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"horizontalResizeHandle": "arduino-code-panel_horizontal-resize-handle_vUI3f",
	"dragging": "arduino-code-panel_dragging_ExKy2",
	"title": "arduino-code-panel_title_e9qeo",
	"information-button": "arduino-code-panel_information-button_BUgV2",
	"informationButton": "arduino-code-panel_information-button_BUgV2",
	"header-actions": "arduino-code-panel_header-actions_MtxLq",
	"headerActions": "arduino-code-panel_header-actions_MtxLq",
	"product-select": "arduino-code-panel_product-select_5iCf8",
	"productSelect": "arduino-code-panel_product-select_5iCf8",
	"header-button": "arduino-code-panel_header-button_vw1Rd",
	"headerButton": "arduino-code-panel_header-button_vw1Rd",
	"controls": "arduino-code-panel_controls_sbbVk",
	"mode-select": "arduino-code-panel_mode-select_zXYFp",
	"modeSelect": "arduino-code-panel_mode-select_zXYFp",
	"port-select": "arduino-code-panel_port-select_bKbfC",
	"portSelect": "arduino-code-panel_port-select_bKbfC",
	"confirmed-port": "arduino-code-panel_confirmed-port_VMBnY",
	"confirmedPort": "arduino-code-panel_confirmed-port_VMBnY",
	"control-button": "arduino-code-panel_control-button_o0nAy",
	"controlButton": "arduino-code-panel_control-button_o0nAy",
	"port-controls": "arduino-code-panel_port-controls_yqnP7",
	"portControls": "arduino-code-panel_port-controls_yqnP7",
	"microbit-offline-controls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"microbitOfflineControls": "arduino-code-panel_microbit-offline-controls_y+Oqp",
	"mode-control": "arduino-code-panel_mode-control_+3fQE",
	"modeControl": "arduino-code-panel_mode-control_+3fQE",
	"microbit-offline-explanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"microbitOfflineExplanation": "arduino-code-panel_microbit-offline-explanation_3M1Oe",
	"connection-summary": "arduino-code-panel_connection-summary_RcIkK",
	"connectionSummary": "arduino-code-panel_connection-summary_RcIkK",
	"connection-row": "arduino-code-panel_connection-row_tHvSe",
	"connectionRow": "arduino-code-panel_connection-row_tHvSe",
	"control-hint": "arduino-code-panel_control-hint_SG0d7",
	"controlHint": "arduino-code-panel_control-hint_SG0d7",
	"live-install-action": "arduino-code-panel_live-install-action_ZI153",
	"liveInstallAction": "arduino-code-panel_live-install-action_ZI153",
	"connection-label": "arduino-code-panel_connection-label_mD9Dq",
	"connectionLabel": "arduino-code-panel_connection-label_mD9Dq",
	"microbit-device-name": "arduino-code-panel_microbit-device-name_eyndl",
	"microbitDeviceName": "arduino-code-panel_microbit-device-name_eyndl",
	"firmware-verification": "arduino-code-panel_firmware-verification_tt1Ok",
	"firmwareVerification": "arduino-code-panel_firmware-verification_tt1Ok",
	"connection-status": "arduino-code-panel_connection-status_-HuwR",
	"connectionStatus": "arduino-code-panel_connection-status_-HuwR",
	"live-controls": "arduino-code-panel_live-controls_Za19A",
	"liveControls": "arduino-code-panel_live-controls_Za19A",
	"connection-actions": "arduino-code-panel_connection-actions_IAnse",
	"connectionActions": "arduino-code-panel_connection-actions_IAnse",
	"arduino-header-title": "arduino-code-panel_arduino-header-title_DEHm9",
	"arduinoHeaderTitle": "arduino-code-panel_arduino-header-title_DEHm9",
	"firmware-control": "arduino-code-panel_firmware-control_fxpgn",
	"firmwareControl": "arduino-code-panel_firmware-control_fxpgn",
	"microbit-usb-explanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"microbitUsbExplanation": "arduino-code-panel_microbit-usb-explanation_N2W++",
	"live-actions": "arduino-code-panel_live-actions_5hvzp",
	"liveActions": "arduino-code-panel_live-actions_5hvzp",
	"firmware-name": "arduino-code-panel_firmware-name_T+sFI",
	"firmwareName": "arduino-code-panel_firmware-name_T+sFI",
	"firmware-status": "arduino-code-panel_firmware-status_xDGXL",
	"firmwareStatus": "arduino-code-panel_firmware-status_xDGXL",
	"firmware-ready": "arduino-code-panel_firmware-ready_JCEL8",
	"firmwareReady": "arduino-code-panel_firmware-ready_JCEL8",
	"firmware-pending": "arduino-code-panel_firmware-pending_o64GX",
	"firmwarePending": "arduino-code-panel_firmware-pending_o64GX",
	"firmware-unknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmwareUnknown": "arduino-code-panel_firmware-unknown_PZXrk",
	"firmware-incompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmwareIncompatible": "arduino-code-panel_firmware-incompatible_H23IF",
	"firmware-memory-row": "arduino-code-panel_firmware-memory-row_ogqke",
	"firmwareMemoryRow": "arduino-code-panel_firmware-memory-row_ogqke",
	"standalone-actions": "arduino-code-panel_standalone-actions_RGROD",
	"standaloneActions": "arduino-code-panel_standalone-actions_RGROD",
	"upload-options": "arduino-code-panel_upload-options_S5sKz",
	"uploadOptions": "arduino-code-panel_upload-options_S5sKz",
	"offline-controls": "arduino-code-panel_offline-controls_0N-4U",
	"offlineControls": "arduino-code-panel_offline-controls_0N-4U",
	"refresh-button": "arduino-code-panel_refresh-button_FMIHH",
	"refreshButton": "arduino-code-panel_refresh-button_FMIHH",
	"live-connection-button": "arduino-code-panel_live-connection-button_OkneE",
	"liveConnectionButton": "arduino-code-panel_live-connection-button_OkneE",
	"live-guide": "arduino-code-panel_live-guide_OB-rB",
	"liveGuide": "arduino-code-panel_live-guide_OB-rB",
	"step-complete": "arduino-code-panel_step-complete_vLdfC",
	"stepComplete": "arduino-code-panel_step-complete_vLdfC",
	"source-area": "arduino-code-panel_source-area_jNSYy",
	"sourceArea": "arduino-code-panel_source-area_jNSYy",
	"private-firmware-message": "arduino-code-panel_private-firmware-message_DYvNe",
	"privateFirmwareMessage": "arduino-code-panel_private-firmware-message_DYvNe",
	"code": "arduino-code-panel_code_fBsBk",
	"serial-monitor": "arduino-code-panel_serial-monitor_bgeax",
	"serialMonitor": "arduino-code-panel_serial-monitor_bgeax",
	"serial-monitor-open": "arduino-code-panel_serial-monitor-open_cWTee",
	"serialMonitorOpen": "arduino-code-panel_serial-monitor-open_cWTee",
	"hardware-details": "arduino-code-panel_hardware-details_sB68v",
	"hardwareDetails": "arduino-code-panel_hardware-details_sB68v",
	"combined": "arduino-code-panel_combined_2TWZD",
	"live-output": "arduino-code-panel_live-output_WnDc9",
	"liveOutput": "arduino-code-panel_live-output_WnDc9",
	"serial-monitor-header": "arduino-code-panel_serial-monitor-header_hbX1J",
	"serialMonitorHeader": "arduino-code-panel_serial-monitor-header_hbX1J",
	"output-clear-button": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"outputClearButton": "arduino-code-panel_output-clear-button_ohx4O " + ___CSS_LOADER_ICSS_IMPORT_1___.locals["output-clear-button"] + "",
	"hardware-output-header": "arduino-code-panel_hardware-output-header_H9xZp",
	"hardwareOutputHeader": "arduino-code-panel_hardware-output-header_H9xZp",
	"output-toggle": "arduino-code-panel_output-toggle_Uy+61",
	"outputToggle": "arduino-code-panel_output-toggle_Uy+61",
	"bottom-panel-tabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottomPanelTabs": "arduino-code-panel_bottom-panel-tabs_mcx63",
	"bottom-panel-tab-active": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"bottomPanelTabActive": "arduino-code-panel_bottom-panel-tab-active_w7C8e",
	"serial-monitor-actions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serialMonitorActions": "arduino-code-panel_serial-monitor-actions_SfMpk",
	"serial-monitor-baud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serialMonitorBaud": "arduino-code-panel_serial-monitor-baud_h3Upu",
	"serial-monitor-hint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serialMonitorHint": "arduino-code-panel_serial-monitor-hint_x-NDT",
	"serial-monitor-error": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serialMonitorError": "arduino-code-panel_serial-monitor-error_d-qKh",
	"serial-output": "arduino-code-panel_serial-output_xqqW3",
	"serialOutput": "arduino-code-panel_serial-output_xqqW3",
	"error": "arduino-code-panel_error_5aatN"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/connection-modal/connection-modal.css":
/*!******************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/connection-modal/connection-modal.css ***!
  \******************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ /* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */ /* layout contants from `layout-constants.js` */ .connection-modal_modal-content_NnZu1 {\n    width: 480px;\n    line-height: 1.75;\n} .connection-modal_arduino-modal-content_5TiX\\+ {\n    width: min(34rem, 100%);\n    line-height: 1.4;\n} .connection-modal_arduino-modal-header_VI3\\+q {\n    cursor: default;\n    touch-action: auto;\n    -webkit-user-select: auto;\n       -moz-user-select: auto;\n        -ms-user-select: auto;\n            user-select: auto;\n} .connection-modal_header_3Xsyg {\n    background-color: hsla(163, 86%, 30%, 1);\n} .connection-modal_body_Ns-9e {\n    background: hsla(0, 100%, 100%, 1);\n} .connection-modal_label_zdruX {\n    font-weight: 500;\n    margin: 0 0 0.75rem;\n} .connection-modal_centered-row_CM1lo {\n    display: flex;\n    flex-direction: row;\n    justify-content: center;\n    align-items: center;\n} .connection-modal_peripheral-tile-pane_rnYdU {\n    overflow-y: auto;\n    width: 100%;\n    height: 100%;\n} .connection-modal_peripheral-tile_ic3hJ {\n    display: flex;\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n\n    background-color: hsla(0, 100%, 100%, 1);\n    border-radius: 0.25rem;\n    padding: 10px;\n    width: 100%;\n    height: 55px;\n    margin-bottom: 0.5rem;\n} .connection-modal_peripheral-tile-name_BVqjW {\n    display: flex;\n    align-items: center;\n} [dir=\"ltr\"] .connection-modal_peripheral-tile-image_sN7CO {\n    margin-right: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_peripheral-tile-image_sN7CO {\n    margin-left: 0.5rem;\n} .connection-modal_peripheral-tile-name-wrapper_AT36c {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: flex-start;\n} .connection-modal_peripheral-tile-name-label_sdNpD {\n    font-weight: bold;\n    font-size: 0.625rem;\n} .connection-modal_peripheral-tile-name-text_v2wIt {\n    font-size: 0.875rem;\n} .connection-modal_peripheral-tile_ic3hJ button {\n    padding: 0.6rem 0.75rem;\n    border: none;\n    border-radius: 0.25rem;\n    font-weight: 600;\n    font-size: 0.85rem;\n    background: #003366;\n    border: #003366;\n    color: white;\n    cursor: pointer;\n} .connection-modal_signal-strength-meter_aD-oS {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-end;\n    width: 22px;\n    height: 16px;\n} [dir=\"ltr\"] .connection-modal_signal-strength-meter_aD-oS {\n    margin-right: 1rem;\n} [dir=\"rtl\"] .connection-modal_signal-strength-meter_aD-oS {\n    margin-left: 1rem;\n} .connection-modal_signal-bar_V9T2h {\n    width: 4px;\n    border-radius: 4px;\n    background-color: #DBDBDB;\n} .connection-modal_signal-bar_V9T2h:nth-of-type(1) { height: 25%; } .connection-modal_signal-bar_V9T2h:nth-of-type(2) { height: 50%; } .connection-modal_signal-bar_V9T2h:nth-of-type(3) { height: 75%; } .connection-modal_signal-bar_V9T2h:nth-of-type(4) { height: 100%; } .connection-modal_green-bar_QE86R {\n    background-color: hsla(163, 85%, 40%, 1);\n} .connection-modal_radar-small_a1ez\\+ {\n    width: 40px;\n    height: 40px;\n} [dir=\"ltr\"] .connection-modal_radar-small_a1ez\\+ {\n    margin-right: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_radar-small_a1ez\\+ {\n    margin-left: 0.5rem;\n} .connection-modal_radar-big_u4fec {\n    width: 120px;\n    height: 120px;\n} .connection-modal_radar-spin_xvGpi {\n    animation: connection-modal_spin_lRr9j 4s linear infinite;\n} [dir=\"ltr\"] .connection-modal_radar_Xzvlu {\n    margin-right: .5rem;\n} [dir=\"rtl\"] .connection-modal_radar_Xzvlu {\n    margin-left: .5rem;\n} @keyframes connection-modal_spin_lRr9j {\n    100% {\n        transform: rotate(360deg);\n    }\n} .connection-modal_peripheral-activity_NX-wW {\n    position: relative;\n} .connection-modal_peripheral-activity-icon_r-24r {\n    /* width: 80px;\n    height: 80px; */\n} .connection-modal_connection-tip-icon_imPGG {\n    position: absolute;\n} .connection-modal_bluetooth-connecting-icon_6bhUz {\n    position: absolute;\n    top: -5px;\n    right: -15px;\n    left: -15px;\n    padding: 5px 5px;\n    background-color: #003366;\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 4px rgba(0, 51, 102, 0.35);\n    /* animation: pulse-blue-ring 1s infinite ease-in-out alternate; */\n    animation: connection-modal_wiggle_11NIW 0.5s infinite ease-in-out alternate;\n\n} @keyframes connection-modal_pulse-blue-ring_wmrZQ {\n    100% {\n        box-shadow: 0px 0px 0px 8px rgba(0, 51, 102, 0.15);\n    }\n} .connection-modal_bluetooth-connected-icon_dAGY- {\n    position: absolute;\n    top: -5px;\n    right: -15px;\n    left: -15px;\n    padding: 5px 5px;\n    background-color: hsla(163, 85%, 40%, 1);\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 4px hsla(163, 85%, 40%, 0.25);\n} @keyframes connection-modal_wiggle_11NIW {\n    0% {transform: rotate(3deg) scale(1.05);}\n    25% {transform: rotate(-3deg) scale(1.05);}\n    50% {transform: rotate(5deg) scale(1.05);}\n    75% {transform: rotate(-2deg) scale(1.05);}\n    100% {transform: rotate(0deg) scale(1.05);}\n} .connection-modal_bluetooth-centered-icon_FMdhA {\n    position: absolute;\n    padding: 5px 5px;\n    background-color: #003366;\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 2px rgba(0, 51, 102, 0.35);\n} .connection-modal_peripheral-tile-widgets_Ndo1d {\n    display: flex;\n    align-items: center;\n} .connection-modal_activityArea_w2tLF {\n    height: 165px;\n    background-color: rgba(0, 51, 102, 0.15);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding: .5rem;\n} .connection-modal_scratch-link-help_7d9Bh {\n    display: flex;\n    flex-direction: column;\n    justify-content: space-around;\n    height: 100%;\n    padding-top: .5rem;\n    padding-bottom: .5rem;\n} .connection-modal_scratch-link-help-step_6iqv9 {\n    display: flex;\n    flex-direction: row;\n    justify-content: flex-start;\n    align-items: center;\n} [dir=\"ltr\"] .connection-modal_scratch-link-help-step_6iqv9 {\n    margin-left: 2.5rem;\n} [dir=\"rtl\"] .connection-modal_scratch-link-help-step_6iqv9 {\n    margin-right: 2.5rem;\n} .connection-modal_scratch-link-icon_RIgvx {\n    max-width: 50px;\n} .connection-modal_help-step-image_x4lNw {\n    max-width: 40px;\n} [dir=\"ltr\"] .connection-modal_help-step-image_x4lNw {\n    margin-right: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_help-step-image_x4lNw {\n    margin-left: 0.5rem;\n} .connection-modal_help-step-number_FXqNb {\n    background: hsla(163, 86%, 30%, 1);\n    border-radius: 100%;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: hsla(0, 100%, 100%, 1);\n    font-weight: bold;\n    min-width: 2rem;\n    height: 2rem;\n} [dir=\"ltr\"] .connection-modal_help-step-number_FXqNb {\n    margin-right: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_help-step-number_FXqNb {\n    margin-left: 0.5rem;\n} .connection-modal_button-row_vt2ii {\n    font-weight: bolder;\n    text-align: center;\n    display: flex;\n} .connection-modal_abort-connecting-icon_Of43b {\n    width: 10px;\n    transform: rotate(45deg);\n} .connection-modal_connection-button_mS4XM {\n    padding: 0.6rem 0.75rem;\n    border-radius: 0.5rem;\n    background: #003366;\n    color: white;\n    font-weight: 600;\n    font-size: 0.85rem;\n    margin: 0.25rem;\n    border: none;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n} .connection-modal_connection-button_mS4XM:disabled {\n    background: rgba(0, 51, 102, 0.35);\n} .connection-modal_segmented-button_gPsJO {\n    display: flex;\n} .connection-modal_segmented-button_gPsJO .connection-modal_connection-button_mS4XM:first-of-type {\n    border-top-right-radius: 0;\n    border-bottom-right-radius: 0;\n    margin-right: 0;\n} .connection-modal_segmented-button_gPsJO .connection-modal_connection-button_mS4XM:last-of-type {\n    margin-left: 1px;\n    border-top-left-radius: 0;\n    border-bottom-left-radius: 0;\n} [dir=\"ltr\"] .connection-modal_button-icon-right_n9Dvb {\n    margin-left: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_button-icon-right_n9Dvb {\n    margin-right: 0.5rem;\n} [dir=\"ltr\"] .connection-modal_button-icon-left_QAOpj {\n    margin-right: 0.5rem;\n} [dir=\"rtl\"] .connection-modal_button-icon-left_QAOpj {\n    margin-left: 0.5rem;\n} /* reverse back arrow icon for RTL, don't reverse other connection icons */ [dir=\"rtl\"] .connection-modal_button-icon-back_YReMj {\n    transform: scaleX(-1);\n} .connection-modal_red-button_4c54n {\n    background: hsla(20, 100%, 55%, 1);\n} .connection-modal_corner-buttons_JDb8t {\n    display: flex;\n    justify-content: space-between;\n    width: 100%;\n    padding: 0 1rem;\n} .connection-modal_bottom-area_tZube {\n    background-color: hsla(0, 100%, 100%, 1);\n    text-align: center;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding-top: 1rem;\n    padding-bottom: .75rem;\n    padding-left: .75rem;\n    padding-right: .75rem;\n} .connection-modal_bottom-area_tZube .connection-modal_bottom-area-item_o7aKH+.connection-modal_bottom-area-item_o7aKH {\n    margin-top: 1rem;\n} .connection-modal_instructions_cLFLa {\n    text-align: center;\n} .connection-modal_dots-row_jF0O3 {\n    display: flex;\n    flex-direction: row;\n    justify-content: center;\n    align-items: center;\n} .connection-modal_dots-holder_6mKO5 {\n    display: flex;\n    padding: 0.25rem 0.1rem;\n    border-radius: 1rem;\n    background: rgba(0, 51, 102, 0.15);\n} .connection-modal_dots-holder-success_qqwPp {\n    background: hsla(163, 85%, 40%, 0.25);\n} .connection-modal_dots-holder-error_uemvg {\n    background: hsla(30, 100%, 55%, 0.25);\n} .connection-modal_dot_SCF4n {\n    width: 0.5rem;\n    height: 0.5rem;\n    margin: 0 0.3rem;\n    border-radius: 100%;\n} .connection-modal_inactive-step-dot_lnM7u {\n    background: rgba(0, 51, 102, 0.35);\n} .connection-modal_active-step-dot_JF4jd {\n    background: #003366;\n} .connection-modal_success-dot_NMpns {\n    background: hsla(163, 85%, 40%, 1);\n} .connection-modal_error-dot_dgc-H {\n    background: #CCCC66;\n} .connection-modal_scratch-link-error_pT2TQ {\n    align-items: center;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-around;\n    height: 100%;\n    padding-top: .5rem;\n    padding-bottom: .5rem;\n    width: 90%;\n} .connection-modal_scratch-link-error-details_qUSd9 {\n    display: flex;\n    resize: none;\n    height: 60%;\n    width: inherit;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/css/units.css","webpack://./src/components/connection-modal/connection-modal.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,ECjD1E;sDACsD,EAoBtD,+CAA+C,EClB/C;IACI,YAAY;IACZ,iBAAiB;AACrB,EAEA;IACI,uBAAuB;IACvB,gBAAgB;AACpB,EAEA;IACI,eAAe;IACf,kBAAkB;IAClB,yBAAiB;OAAjB,sBAAiB;QAAjB,qBAAiB;YAAjB,iBAAiB;AACrB,EAEA;IACI,wCAA+B;AACnC,EAEA;IACI,kCAAqB;AACzB,EAEA;IACI,gBAAgB;IAChB,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,gBAAgB;IAChB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,mBAAmB;;IAEnB,wCAA2B;IAC3B,sBAAsB;IACtB,aAAa;IACb,WAAW;IACX,YAAY;IACZ,qBAAqB;AACzB,EAEA;IACI,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,uBAAuB;IACvB,uBAAuB;AAC3B,EAEA;IACI,iBAAiB;IACjB,mBAAmB;AACvB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,uBAAuB;IACvB,YAAY;IACZ,sBAAsB;IACtB,gBAAgB;IAChB,kBAAkB;IAClB,mBAA4B;IAC5B,eAAwB;IACxB,YAAY;IACZ,eAAe;AACnB,EAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,qBAAqB;IACrB,WAAW;IACX,YAAY;AAChB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,UAAU;IACV,kBAAkB;IAClB,yBAAyB;AAC7B,EAEA,oDAA6B,WAAW,EAAE,EAC1C,oDAA6B,WAAW,EAAE,EAC1C,oDAA6B,WAAW,EAAE,EAC1C,oDAA6B,YAAY,EAAE,EAE3C;IACI,wCAA8B;AAClC,EAEA;IACI,WAAW;IACX,YAAY;AAChB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,YAAY;IACZ,aAAa;AACjB,EAEA;IACI,yDAAkC;AACtC,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI;QACI,yBAAyB;IAC7B;AACJ,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI;mBACe;AACnB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,kBAAkB;IAClB,SAAS;IACT,YAAY;IACZ,WAAW;IACX,gBAAgB;IAChB,yBAAkC;IAClC,mBAAmB;IACnB,kDAA8C;IAC9C,kEAAkE;IAClE,4EAAqD;;AAEzD,EAEA;IACI;QACI,kDAAoD;IACxD;AACJ,EAEA;IACI,kBAAkB;IAClB,SAAS;IACT,YAAY;IACZ,WAAW;IACX,gBAAgB;IAChB,wCAA8B;IAC9B,mBAAmB;IACnB,qDAA4C;AAChD,EAEA;IACI,IAAI,mCAAmC,CAAC;IACxC,KAAK,oCAAoC,CAAC;IAC1C,KAAK,mCAAmC,CAAC;IACzC,KAAK,oCAAoC,CAAC;IAC1C,MAAM,mCAAmC,CAAC;AAC9C,EAEA;IACI,kBAAkB;IAClB,gBAAgB;IAChB,yBAAkC;IAClC,mBAAmB;IACnB,kDAA8C;AAClD,EAEA;IACI,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,wCAA0C;IAC1C,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,cAAc;AAClB,EAEA;IACI,aAAa;IACb,sBAAsB;IACtB,6BAA6B;IAC7B,YAAY;IACZ,kBAAkB;IAClB,qBAAqB;AACzB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,2BAA2B;IAC3B,mBAAmB;AACvB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,eAAe;AACnB,EAEA;IACI,eAAe;AACnB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,kCAAyB;IACzB,mBAAmB;IACnB,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,6BAAgB;IAChB,iBAAiB;IACjB,eAAe;IACf,YAAY;AAChB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA;IACI,mBAAmB;IACnB,kBAAkB;IAClB,aAAa;AACjB,EAEA;IACI,WAAW;IACX,wBAAwB;AAC5B,EAEA;IACI,uBAAuB;IACvB,qBAAqB;IACrB,mBAA4B;IAC5B,YAAY;IACZ,gBAAgB;IAChB,kBAAkB;IAClB,eAAe;IACf,YAAY;IACZ,eAAe;IACf,aAAa;IACb,mBAAmB;AACvB,EAEA;IACI,kCAA8B;AAClC,EAEA;IACI,aAAa;AACjB,EAEA;IACI,0BAA0B;IAC1B,6BAA6B;IAC7B,eAAe;AACnB,EAEA;IACI,gBAAgB;IAChB,yBAAyB;IACzB,4BAA4B;AAChC,EAEA;IACI,mBAAmB;AACvB,EACA;IACI,oBAAoB;AACxB,EAEA;IACI,oBAAoB;AACxB,EAEA;IACI,mBAAmB;AACvB,EAEA,0EAA0E,EAC1E;IACI,qBAAqB;AACzB,EAEA;IACI,kCAAwB;AAC5B,EAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,WAAW;IACX,eAAe;AACnB,EAEA;IACI,wCAA2B;IAC3B,kBAAkB;IAClB,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,iBAAiB;IACjB,sBAAsB;IACtB,oBAAoB;IACpB,qBAAqB;AACzB,EAEA;IACI,gBAAgB;AACpB,EAEA;IACI,kBAAkB;AACtB,EAEA;IACI,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;AACvB,EAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,kCAAoC;AACxC,EAEA;IACI,qCAA4B;AAChC,EAEA;IACI,qCAA8B;AAClC,EAEA;IACI,aAAa;IACb,cAAc;IACd,gBAAgB;IAChB,mBAAmB;AACvB,EAEA;IACI,kCAA8B;AAClC,EAEA;IACI,mBAA4B;AAChC,EAEA;IACI,kCAAwB;AAC5B,EAEA;IACI,mBAA4B;AAChC,EAEA;IACI,mBAAmB;IACnB,aAAa;IACb,sBAAsB;IACtB,6BAA6B;IAC7B,YAAY;IACZ,kBAAkB;IAClB,qBAAqB;IACrB,UAAU;AACd,EAEA;IACI,aAAa;IACb,YAAY;IACZ,WAAW;IACX,cAAc;AAClB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","/* make sure to keep these in sync with other constants,\r\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\r\n\r\n$space: 0.5rem;\r\n\r\n$sprites-per-row: 5;\r\n\r\n$menu-bar-height: 3rem;\r\n$menu-bar-border-width: 0.1875rem;\r\n$sprite-info-height: 6rem;\r\n$stage-menu-height: 2.75rem;\r\n\r\n$library-header-height: 3.125rem;\r\n$library-filter-bar-height: 2.5rem;\r\n\r\n$stage-standard-border-width: 0.0625rem;\r\n$stage-full-screen-border-width: 0.1875rem;\r\n$stage-full-screen-stage-padding: 0.1875rem;\r\n\r\n$form-radius: calc($space / 2);\r\n\r\n/* layout contants from `layout-constants.js` */\r\n$full-size: 68.4375rem;\r\n$full-size-paint: 78.0625rem;\r\n\r\n$menu-bar-standard-font-size: 0.75rem;\r\n$menu-bar-large-font-size: 0.875rem;\r\n$menu-bar-button-size: 2rem;\r\n\r\n$menu-bar-item-max-width: 12rem;\r\n","@import \"../../css/colors.css\";\n@import \"../../css/units.css\";\n\n.modal-content {\n    width: 480px;\n    line-height: 1.75;\n}\n\n.arduino-modal-content {\n    width: min(34rem, 100%);\n    line-height: 1.4;\n}\n\n.arduino-modal-header {\n    cursor: default;\n    touch-action: auto;\n    user-select: auto;\n}\n\n.header {\n    background-color: $pen-tertiary;\n}\n\n.body {\n    background: $ui-white;\n}\n\n.label {\n    font-weight: 500;\n    margin: 0 0 0.75rem;\n}\n\n.centered-row {\n    display: flex;\n    flex-direction: row;\n    justify-content: center;\n    align-items: center;\n}\n\n.peripheral-tile-pane {\n    overflow-y: auto;\n    width: 100%;\n    height: 100%;\n}\n\n.peripheral-tile {\n    display: flex;\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n\n    background-color: $ui-white;\n    border-radius: 0.25rem;\n    padding: 10px;\n    width: 100%;\n    height: 55px;\n    margin-bottom: 0.5rem;\n}\n\n.peripheral-tile-name {\n    display: flex;\n    align-items: center;\n}\n\n[dir=\"ltr\"] .peripheral-tile-image {\n    margin-right: 0.5rem;\n}\n\n[dir=\"rtl\"] .peripheral-tile-image {\n    margin-left: 0.5rem;\n}\n\n.peripheral-tile-name-wrapper {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: flex-start;\n}\n\n.peripheral-tile-name-label {\n    font-weight: bold;\n    font-size: 0.625rem;\n}\n\n.peripheral-tile-name-text {\n    font-size: 0.875rem;\n}\n\n.peripheral-tile button {\n    padding: 0.6rem 0.75rem;\n    border: none;\n    border-radius: 0.25rem;\n    font-weight: 600;\n    font-size: 0.85rem;\n    background: $looks-secondary;\n    border: $looks-secondary;\n    color: white;\n    cursor: pointer;\n}\n\n.signal-strength-meter {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-end;\n    width: 22px;\n    height: 16px;\n}\n\n[dir=\"ltr\"] .signal-strength-meter {\n    margin-right: 1rem;\n}\n\n[dir=\"rtl\"] .signal-strength-meter {\n    margin-left: 1rem;\n}\n\n.signal-bar {\n    width: 4px;\n    border-radius: 4px;\n    background-color: #DBDBDB;\n}\n\n.signal-bar:nth-of-type(1) { height: 25%; }\n.signal-bar:nth-of-type(2) { height: 50%; }\n.signal-bar:nth-of-type(3) { height: 75%; }\n.signal-bar:nth-of-type(4) { height: 100%; }\n\n.green-bar {\n    background-color: $pen-primary;\n}\n\n.radar-small {\n    width: 40px;\n    height: 40px;\n}\n\n[dir=\"ltr\"] .radar-small {\n    margin-right: 0.5rem;\n}\n\n[dir=\"rtl\"] .radar-small {\n    margin-left: 0.5rem;\n}\n\n.radar-big {\n    width: 120px;\n    height: 120px;\n}\n\n.radar-spin {\n    animation: spin 4s linear infinite;\n}\n\n[dir=\"ltr\"] .radar {\n    margin-right: .5rem;\n}\n\n[dir=\"rtl\"] .radar {\n    margin-left: .5rem;\n}\n\n@keyframes spin {\n    100% {\n        transform: rotate(360deg);\n    }\n}\n\n.peripheral-activity {\n    position: relative;\n}\n\n.peripheral-activity-icon {\n    /* width: 80px;\n    height: 80px; */\n}\n\n.connection-tip-icon {\n    position: absolute;\n}\n\n.bluetooth-connecting-icon {\n    position: absolute;\n    top: -5px;\n    right: -15px;\n    left: -15px;\n    padding: 5px 5px;\n    background-color: $looks-secondary;\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 4px $looks-transparent;\n    /* animation: pulse-blue-ring 1s infinite ease-in-out alternate; */\n    animation: wiggle 0.5s infinite ease-in-out alternate;\n\n}\n\n@keyframes pulse-blue-ring {\n    100% {\n        box-shadow: 0px 0px 0px 8px $looks-light-transparent;\n    }\n}\n\n.bluetooth-connected-icon {\n    position: absolute;\n    top: -5px;\n    right: -15px;\n    left: -15px;\n    padding: 5px 5px;\n    background-color: $pen-primary;\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 4px $pen-transparent;\n}\n\n@keyframes wiggle {\n    0% {transform: rotate(3deg) scale(1.05);}\n    25% {transform: rotate(-3deg) scale(1.05);}\n    50% {transform: rotate(5deg) scale(1.05);}\n    75% {transform: rotate(-2deg) scale(1.05);}\n    100% {transform: rotate(0deg) scale(1.05);}\n}\n\n.bluetooth-centered-icon {\n    position: absolute;\n    padding: 5px 5px;\n    background-color: $looks-secondary;\n    border-radius: 100%;\n    box-shadow: 0px 0px 0px 2px $looks-transparent;\n}\n\n.peripheral-tile-widgets {\n    display: flex;\n    align-items: center;\n}\n\n.activityArea {\n    height: 165px;\n    background-color: $looks-light-transparent;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding: .5rem;\n}\n\n.scratch-link-help {\n    display: flex;\n    flex-direction: column;\n    justify-content: space-around;\n    height: 100%;\n    padding-top: .5rem;\n    padding-bottom: .5rem;\n}\n\n.scratch-link-help-step {\n    display: flex;\n    flex-direction: row;\n    justify-content: flex-start;\n    align-items: center;\n}\n\n[dir=\"ltr\"] .scratch-link-help-step {\n    margin-left: 2.5rem;\n}\n\n[dir=\"rtl\"] .scratch-link-help-step {\n    margin-right: 2.5rem;\n}\n\n.scratch-link-icon {\n    max-width: 50px;\n}\n\n.help-step-image {\n    max-width: 40px;\n}\n\n[dir=\"ltr\"] .help-step-image {\n    margin-right: 0.5rem;\n}\n\n[dir=\"rtl\"] .help-step-image {\n    margin-left: 0.5rem;\n}\n\n.help-step-number {\n    background: $pen-tertiary;\n    border-radius: 100%;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: $ui-white;\n    font-weight: bold;\n    min-width: 2rem;\n    height: 2rem;\n}\n\n[dir=\"ltr\"] .help-step-number {\n    margin-right: 0.5rem;\n}\n\n[dir=\"rtl\"] .help-step-number {\n    margin-left: 0.5rem;\n}\n\n.button-row {\n    font-weight: bolder;\n    text-align: center;\n    display: flex;\n}\n\n.abort-connecting-icon {\n    width: 10px;\n    transform: rotate(45deg);\n}\n\n.connection-button {\n    padding: 0.6rem 0.75rem;\n    border-radius: 0.5rem;\n    background: $looks-secondary;\n    color: white;\n    font-weight: 600;\n    font-size: 0.85rem;\n    margin: 0.25rem;\n    border: none;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n}\n\n.connection-button:disabled {\n    background: $looks-transparent;\n}\n\n.segmented-button {\n    display: flex;\n}\n\n.segmented-button .connection-button:first-of-type {\n    border-top-right-radius: 0;\n    border-bottom-right-radius: 0;\n    margin-right: 0;\n}\n\n.segmented-button .connection-button:last-of-type {\n    margin-left: 1px;\n    border-top-left-radius: 0;\n    border-bottom-left-radius: 0;\n}\n\n[dir=\"ltr\"] .button-icon-right {\n    margin-left: 0.5rem;\n}\n[dir=\"rtl\"] .button-icon-right {\n    margin-right: 0.5rem;\n}\n\n[dir=\"ltr\"] .button-icon-left {\n    margin-right: 0.5rem;\n}\n\n[dir=\"rtl\"] .button-icon-left {\n    margin-left: 0.5rem;\n}\n\n/* reverse back arrow icon for RTL, don't reverse other connection icons */\n[dir=\"rtl\"] .button-icon-back {\n    transform: scaleX(-1);\n}\n\n.red-button {\n    background: $red-primary;\n}\n\n.corner-buttons {\n    display: flex;\n    justify-content: space-between;\n    width: 100%;\n    padding: 0 1rem;\n}\n\n.bottom-area {\n    background-color: $ui-white;\n    text-align: center;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding-top: 1rem;\n    padding-bottom: .75rem;\n    padding-left: .75rem;\n    padding-right: .75rem;\n}\n\n.bottom-area .bottom-area-item+.bottom-area-item {\n    margin-top: 1rem;\n}\n\n.instructions {\n    text-align: center;\n}\n\n.dots-row {\n    display: flex;\n    flex-direction: row;\n    justify-content: center;\n    align-items: center;\n}\n\n.dots-holder {\n    display: flex;\n    padding: 0.25rem 0.1rem;\n    border-radius: 1rem;\n    background: $looks-light-transparent;\n}\n\n.dots-holder-success {\n    background: $pen-transparent;\n}\n\n.dots-holder-error {\n    background: $error-transparent;\n}\n\n.dot {\n    width: 0.5rem;\n    height: 0.5rem;\n    margin: 0 0.3rem;\n    border-radius: 100%;\n}\n\n.inactive-step-dot {\n    background: $looks-transparent;\n}\n\n.active-step-dot {\n    background: $looks-secondary;\n}\n\n.success-dot {\n    background: $pen-primary;\n}\n\n.error-dot {\n    background: $sardu-secondary;\n}\n\n.scratch-link-error {\n    align-items: center;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-around;\n    height: 100%;\n    padding-top: .5rem;\n    padding-bottom: .5rem;\n    width: 90%;\n}\n\n.scratch-link-error-details {\n    display: flex;\n    resize: none;\n    height: 60%;\n    width: inherit;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"modal-content": "connection-modal_modal-content_NnZu1",
	"modalContent": "connection-modal_modal-content_NnZu1",
	"arduino-modal-content": "connection-modal_arduino-modal-content_5TiX+",
	"arduinoModalContent": "connection-modal_arduino-modal-content_5TiX+",
	"arduino-modal-header": "connection-modal_arduino-modal-header_VI3+q",
	"arduinoModalHeader": "connection-modal_arduino-modal-header_VI3+q",
	"header": "connection-modal_header_3Xsyg",
	"body": "connection-modal_body_Ns-9e",
	"label": "connection-modal_label_zdruX",
	"centered-row": "connection-modal_centered-row_CM1lo",
	"centeredRow": "connection-modal_centered-row_CM1lo",
	"peripheral-tile-pane": "connection-modal_peripheral-tile-pane_rnYdU",
	"peripheralTilePane": "connection-modal_peripheral-tile-pane_rnYdU",
	"peripheral-tile": "connection-modal_peripheral-tile_ic3hJ",
	"peripheralTile": "connection-modal_peripheral-tile_ic3hJ",
	"peripheral-tile-name": "connection-modal_peripheral-tile-name_BVqjW",
	"peripheralTileName": "connection-modal_peripheral-tile-name_BVqjW",
	"peripheral-tile-image": "connection-modal_peripheral-tile-image_sN7CO",
	"peripheralTileImage": "connection-modal_peripheral-tile-image_sN7CO",
	"peripheral-tile-name-wrapper": "connection-modal_peripheral-tile-name-wrapper_AT36c",
	"peripheralTileNameWrapper": "connection-modal_peripheral-tile-name-wrapper_AT36c",
	"peripheral-tile-name-label": "connection-modal_peripheral-tile-name-label_sdNpD",
	"peripheralTileNameLabel": "connection-modal_peripheral-tile-name-label_sdNpD",
	"peripheral-tile-name-text": "connection-modal_peripheral-tile-name-text_v2wIt",
	"peripheralTileNameText": "connection-modal_peripheral-tile-name-text_v2wIt",
	"signal-strength-meter": "connection-modal_signal-strength-meter_aD-oS",
	"signalStrengthMeter": "connection-modal_signal-strength-meter_aD-oS",
	"signal-bar": "connection-modal_signal-bar_V9T2h",
	"signalBar": "connection-modal_signal-bar_V9T2h",
	"green-bar": "connection-modal_green-bar_QE86R",
	"greenBar": "connection-modal_green-bar_QE86R",
	"radar-small": "connection-modal_radar-small_a1ez+",
	"radarSmall": "connection-modal_radar-small_a1ez+",
	"radar-big": "connection-modal_radar-big_u4fec",
	"radarBig": "connection-modal_radar-big_u4fec",
	"radar-spin": "connection-modal_radar-spin_xvGpi",
	"radarSpin": "connection-modal_radar-spin_xvGpi",
	"spin": "connection-modal_spin_lRr9j",
	"radar": "connection-modal_radar_Xzvlu",
	"peripheral-activity": "connection-modal_peripheral-activity_NX-wW",
	"peripheralActivity": "connection-modal_peripheral-activity_NX-wW",
	"peripheral-activity-icon": "connection-modal_peripheral-activity-icon_r-24r",
	"peripheralActivityIcon": "connection-modal_peripheral-activity-icon_r-24r",
	"connection-tip-icon": "connection-modal_connection-tip-icon_imPGG",
	"connectionTipIcon": "connection-modal_connection-tip-icon_imPGG",
	"bluetooth-connecting-icon": "connection-modal_bluetooth-connecting-icon_6bhUz",
	"bluetoothConnectingIcon": "connection-modal_bluetooth-connecting-icon_6bhUz",
	"wiggle": "connection-modal_wiggle_11NIW",
	"bluetooth-connected-icon": "connection-modal_bluetooth-connected-icon_dAGY-",
	"bluetoothConnectedIcon": "connection-modal_bluetooth-connected-icon_dAGY-",
	"bluetooth-centered-icon": "connection-modal_bluetooth-centered-icon_FMdhA",
	"bluetoothCenteredIcon": "connection-modal_bluetooth-centered-icon_FMdhA",
	"peripheral-tile-widgets": "connection-modal_peripheral-tile-widgets_Ndo1d",
	"peripheralTileWidgets": "connection-modal_peripheral-tile-widgets_Ndo1d",
	"activityArea": "connection-modal_activityArea_w2tLF",
	"scratch-link-help": "connection-modal_scratch-link-help_7d9Bh",
	"scratchLinkHelp": "connection-modal_scratch-link-help_7d9Bh",
	"scratch-link-help-step": "connection-modal_scratch-link-help-step_6iqv9",
	"scratchLinkHelpStep": "connection-modal_scratch-link-help-step_6iqv9",
	"scratch-link-icon": "connection-modal_scratch-link-icon_RIgvx",
	"scratchLinkIcon": "connection-modal_scratch-link-icon_RIgvx",
	"help-step-image": "connection-modal_help-step-image_x4lNw",
	"helpStepImage": "connection-modal_help-step-image_x4lNw",
	"help-step-number": "connection-modal_help-step-number_FXqNb",
	"helpStepNumber": "connection-modal_help-step-number_FXqNb",
	"button-row": "connection-modal_button-row_vt2ii",
	"buttonRow": "connection-modal_button-row_vt2ii",
	"abort-connecting-icon": "connection-modal_abort-connecting-icon_Of43b",
	"abortConnectingIcon": "connection-modal_abort-connecting-icon_Of43b",
	"connection-button": "connection-modal_connection-button_mS4XM",
	"connectionButton": "connection-modal_connection-button_mS4XM",
	"segmented-button": "connection-modal_segmented-button_gPsJO",
	"segmentedButton": "connection-modal_segmented-button_gPsJO",
	"button-icon-right": "connection-modal_button-icon-right_n9Dvb",
	"buttonIconRight": "connection-modal_button-icon-right_n9Dvb",
	"button-icon-left": "connection-modal_button-icon-left_QAOpj",
	"buttonIconLeft": "connection-modal_button-icon-left_QAOpj",
	"button-icon-back": "connection-modal_button-icon-back_YReMj",
	"buttonIconBack": "connection-modal_button-icon-back_YReMj",
	"red-button": "connection-modal_red-button_4c54n",
	"redButton": "connection-modal_red-button_4c54n",
	"corner-buttons": "connection-modal_corner-buttons_JDb8t",
	"cornerButtons": "connection-modal_corner-buttons_JDb8t",
	"bottom-area": "connection-modal_bottom-area_tZube",
	"bottomArea": "connection-modal_bottom-area_tZube",
	"bottom-area-item": "connection-modal_bottom-area-item_o7aKH",
	"bottomAreaItem": "connection-modal_bottom-area-item_o7aKH",
	"instructions": "connection-modal_instructions_cLFLa",
	"dots-row": "connection-modal_dots-row_jF0O3",
	"dotsRow": "connection-modal_dots-row_jF0O3",
	"dots-holder": "connection-modal_dots-holder_6mKO5",
	"dotsHolder": "connection-modal_dots-holder_6mKO5",
	"dots-holder-success": "connection-modal_dots-holder-success_qqwPp",
	"dotsHolderSuccess": "connection-modal_dots-holder-success_qqwPp",
	"dots-holder-error": "connection-modal_dots-holder-error_uemvg",
	"dotsHolderError": "connection-modal_dots-holder-error_uemvg",
	"dot": "connection-modal_dot_SCF4n",
	"inactive-step-dot": "connection-modal_inactive-step-dot_lnM7u",
	"inactiveStepDot": "connection-modal_inactive-step-dot_lnM7u",
	"active-step-dot": "connection-modal_active-step-dot_JF4jd",
	"activeStepDot": "connection-modal_active-step-dot_JF4jd",
	"success-dot": "connection-modal_success-dot_NMpns",
	"successDot": "connection-modal_success-dot_NMpns",
	"error-dot": "connection-modal_error-dot_dgc-H",
	"errorDot": "connection-modal_error-dot_dgc-H",
	"scratch-link-error": "connection-modal_scratch-link-error_pT2TQ",
	"scratchLinkError": "connection-modal_scratch-link-error_pT2TQ",
	"scratch-link-error-details": "connection-modal_scratch-link-error-details_qUSd9",
	"scratchLinkErrorDetails": "connection-modal_scratch-link-error-details_qUSd9",
	"pulse-blue-ring": "connection-modal_pulse-blue-ring_wmrZQ",
	"pulseBlueRing": "connection-modal_pulse-blue-ring_wmrZQ"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/progress-ring/progress-ring.css":
/*!************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/progress-ring/progress-ring.css ***!
  \************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "./node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* #E5F0FF */ /* #E9F1FC */ /* #D9E3F2 */ /* 90% transparent version of motion-primary */ /* #FFFFFF */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 25% transparent version of ui-white */ /* 15% transparent version of black */ /* #575E75 */ /* #4C97FF */ /* #3373CC */ /* #FF661A */ /* #E64D00 */ /* #CF63CF */ /* #BD42BD */ /* #FFAB19 */ /* #FF8C1A */ /* #0FBD8C */ /* #0FBD8C */ /* #0B8E69 */ /* #FF8C1A */ /* #FFB366 */ /* #FF8C1A */ /* #0FBD8C */ /* #0B8E69 */ /* 35% transparent version of extensions-primary */ /* opaque version of extensions-transparent, on white bg */ /* lighter than motion-primary */ .progress-ring_progress-ring_ewyII {\n    margin: 0.5rem;\n} .progress-ring_progress-ring-svg_F3rIA {\n    fill: transparent;\n} .progress-ring_progress-ring_ewyII .progress-ring_progress-ring-ring_XAe3j {\n    stroke: rgba(0, 51, 102, 0.15);\n} .progress-ring_progress-ring_ewyII .progress-ring_progress-ring-value_q555v {\n    stroke: #003366;\n    stroke-linecap: round;\n}\n", "",{"version":3,"sources":["webpack://./src/css/colors.css","webpack://./src/components/progress-ring/progress-ring.css"],"names":[],"mappings":"AAAsC,YAAY,EACX,YAAY,EACb,YAAY,EAEJ,8CAA8C,EAEzD,YAAY,EACL,wCAAwC,EAChC,wCAAwC,EACjD,wCAAwC,EAEnC,qCAAqC,EAE5C,YAAY,EAGT,YAAY,EACZ,YAAY,EAShB,YAAY,EACX,YAAY,EAEX,YAAY,EACX,YAAY,EAEX,YAAY,EAEf,YAAY,EAEb,YAAY,EACL,YAAY,EAClB,YAAY,EAEX,YAAY,EACd,YAAY,EACH,YAAY,EAEd,YAAY,EACX,YAAY,EACN,kDAAkD,EAC3D,0DAA0D,EAE3D,gCAAgC,EC/C1E;IACI,cAAc;AAClB,EAEA;IACI,iBAAiB;AACrB,EAEA;IACI,8BAAgC;AACpC,EAEA;IACI,eAAwB;IACxB,qBAAqB;AACzB","sourcesContent":["$ui-primary: hsla(215, 100%, 95%, 1); /* #E5F0FF */\n$ui-secondary: hsla(215, 75%, 95%, 1); /* #E9F1FC */\n$ui-tertiary: hsla(215, 50%, 90%, 1); /* #D9E3F2 */\n\n$ui-modal-overlay: hsla(215, 100%, 65%, 0.9); /* 90% transparent version of motion-primary */\n\n$ui-white: hsla(0, 100%, 100%, 1); /* #FFFFFF */\n$ui-white-dim: hsla(0, 100%, 100%, 0.75); /* 25% transparent version of ui-white */\n$ui-white-transparent: hsla(0, 100%, 100%, 0.25); /* 25% transparent version of ui-white */\n$ui-transparent: hsla(0, 100%, 100%, 0); /* 25% transparent version of ui-white */\n\n$ui-black-transparent: hsla(0, 0%, 0%, 0.15); /* 15% transparent version of black */\n\n$text-primary: hsla(225, 15%, 40%, 1); /* #575E75 */\n$text-primary-transparent: hsla(225, 15%, 40%, 0.75);\n\n$motion-primary: hsla(215, 100%, 65%, 1); /* #4C97FF */\n$motion-tertiary: hsla(215, 60%, 50%, 1); /* #3373CC */\n\n$sardu-primary: #003366;\n$sardu-secondary: #CCCC66;\n$looks-secondary: $sardu-primary;\n$looks-transparent: rgba(0, 51, 102, 0.35);\n$looks-light-transparent: rgba(0, 51, 102, 0.15);\n$looks-secondary-dark: #00284F;\n\n$red-primary: hsla(20, 100%, 55%, 1); /* #FF661A */\n$red-tertiary: hsla(20, 100%, 45%, 1); /* #E64D00 */\n\n$sound-primary: hsla(300, 53%, 60%, 1); /* #CF63CF */\n$sound-tertiary: hsla(300, 48%, 50%, 1); /* #BD42BD */\n\n$control-primary: hsla(38, 100%, 55%, 1); /* #FFAB19 */\n\n$data-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n\n$pen-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$pen-transparent: hsla(163, 85%, 40%, 0.25); /* #0FBD8C */\n$pen-tertiary: hsla(163, 86%, 30%, 1); /* #0B8E69 */\n\n$error-primary: hsla(30, 100%, 55%, 1); /* #FF8C1A */\n$error-light: hsla(30, 100%, 70%, 1); /* #FFB366 */\n$error-transparent: hsla(30, 100%, 55%, 0.25); /* #FF8C1A */\n\n$extensions-primary: hsla(163, 85%, 40%, 1); /* #0FBD8C */\n$extensions-tertiary: hsla(163, 85%, 30%, 1); /* #0B8E69 */\n$extensions-transparent: hsla(163, 85%, 40%, 0.35); /* 35% transparent version of extensions-primary */\n$extensions-light: hsla(163, 57%, 85%, 1); /* opaque version of extensions-transparent, on white bg */\n\n$drop-highlight: hsla(215, 100%, 77%, 1); /* lighter than motion-primary */\n","@import \"../../css/colors.css\";\n\n.progress-ring {\n    margin: 0.5rem;\n}\n\n.progress-ring-svg {\n    fill: transparent;\n}\n\n.progress-ring .progress-ring-ring {\n    stroke: $looks-light-transparent;\n}\n\n.progress-ring .progress-ring-value {\n    stroke: $looks-secondary;\n    stroke-linecap: round;\n}\n"],"sourceRoot":""}]);
// Exports
___CSS_LOADER_EXPORT___.locals = {
	"progress-ring": "progress-ring_progress-ring_ewyII",
	"progressRing": "progress-ring_progress-ring_ewyII",
	"progress-ring-svg": "progress-ring_progress-ring-svg_F3rIA",
	"progressRingSvg": "progress-ring_progress-ring-svg_F3rIA",
	"progress-ring-ring": "progress-ring_progress-ring-ring_XAe3j",
	"progressRingRing": "progress-ring_progress-ring-ring_XAe3j",
	"progress-ring-value": "progress-ring_progress-ring-value_q555v",
	"progressRingValue": "progress-ring_progress-ring-value_q555v"
};
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./node_modules/dapjs/dist/dap.esm.js":
/*!********************************************!*\
  !*** ./node_modules/dapjs/dist/dap.esm.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ADI: () => (/* binding */ P),
/* harmony export */   CmsisDAP: () => (/* binding */ b),
/* harmony export */   CortexM: () => (/* binding */ T),
/* harmony export */   DAPLink: () => (/* binding */ E),
/* harmony export */   DEFAULT_CLOCK_FREQUENCY: () => (/* binding */ y),
/* harmony export */   FPBCtrlMask: () => (/* binding */ w),
/* harmony export */   HID: () => (/* binding */ L),
/* harmony export */   USB: () => (/* binding */ _),
/* harmony export */   WebUSB: () => (/* binding */ x)
/* harmony export */ });
/* provided dependency */ var Buffer = __webpack_require__(/*! buffer */ "./node_modules/buffer/index.js")["Buffer"];
/*! *****************************************************************************
Copyright (c) Microsoft Corporation. All rights reserved.
Licensed under the Apache License, Version 2.0 (the "License"); you may not use
this file except in compliance with the License. You may obtain a copy of the
License at http://www.apache.org/licenses/LICENSE-2.0

THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
MERCHANTABLITY OR NON-INFRINGEMENT.

See the Apache Version 2.0 License for specific language governing permissions
and limitations under the License.
***************************************************************************** */
var t=function(e,r){return(t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,e){t.__proto__=e}||function(t,e){for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r])})(e,r)};function e(e,r){function n(){this.constructor=e}t(e,r),e.prototype=null===r?Object.create(r):(n.prototype=r.prototype,new n)}function r(t,e,r,n){return new(r||(r=Promise))((function(i,s){function o(t){try{u(n.next(t))}catch(t){s(t)}}function c(t){try{u(n.throw(t))}catch(t){s(t)}}function u(t){var e;t.done?i(t.value):(e=t.value,e instanceof r?e:new r((function(t){t(e)}))).then(o,c)}u((n=n.apply(t,e||[])).next())}))}function n(t,e){var r,n,i,s,o={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return s={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(s[Symbol.iterator]=function(){return this}),s;function c(s){return function(c){return function(s){if(r)throw new TypeError("Generator is already executing.");for(;o;)try{if(r=1,n&&(i=2&s[0]?n.return:s[0]?n.throw||((i=n.return)&&i.call(n),0):n.next)&&!(i=i.call(n,s[1])).done)return i;switch(n=0,i&&(s=[2&s[0],i.value]),s[0]){case 0:case 1:i=s;break;case 4:return o.label++,{value:s[1],done:!1};case 5:o.label++,n=s[1],s=[0];continue;case 7:s=o.ops.pop(),o.trys.pop();continue;default:if(!(i=o.trys,(i=i.length>0&&i[i.length-1])||6!==s[0]&&2!==s[0])){o=0;continue}if(3===s[0]&&(!i||s[1]>i[0]&&s[1]<i[3])){o.label=s[1];break}if(6===s[0]&&o.label<i[1]){o.label=i[1],i=s;break}if(i&&o.label<i[2]){o.label=i[2],o.ops.push(s);break}i[2]&&o.ops.pop(),o.trys.pop();continue}s=e.call(t,o)}catch(t){s=[6,t],n=0}finally{r=i=0}if(5&s[0])throw s[1];return{value:s[0]?s[1]:void 0,done:!0}}([s,c])}}}function i(){}function s(){s.init.call(this)}function o(t){return void 0===t._maxListeners?s.defaultMaxListeners:t._maxListeners}function c(t,e,r){if(e)t.call(r);else for(var n=t.length,i=v(t,n),s=0;s<n;++s)i[s].call(r)}function u(t,e,r,n){if(e)t.call(r,n);else for(var i=t.length,s=v(t,i),o=0;o<i;++o)s[o].call(r,n)}function a(t,e,r,n,i){if(e)t.call(r,n,i);else for(var s=t.length,o=v(t,s),c=0;c<s;++c)o[c].call(r,n,i)}function h(t,e,r,n,i,s){if(e)t.call(r,n,i,s);else for(var o=t.length,c=v(t,o),u=0;u<o;++u)c[u].call(r,n,i,s)}function f(t,e,r,n){if(e)t.apply(r,n);else for(var i=t.length,s=v(t,i),o=0;o<i;++o)s[o].apply(r,n)}function l(t,e,r,n){var s,c,u,a;if("function"!=typeof r)throw new TypeError('"listener" argument must be a function');if((c=t._events)?(c.newListener&&(t.emit("newListener",e,r.listener?r.listener:r),c=t._events),u=c[e]):(c=t._events=new i,t._eventsCount=0),u){if("function"==typeof u?u=c[e]=n?[r,u]:[u,r]:n?u.unshift(r):u.push(r),!u.warned&&(s=o(t))&&s>0&&u.length>s){u.warned=!0;var h=new Error("Possible EventEmitter memory leak detected. "+u.length+" "+e+" listeners added. Use emitter.setMaxListeners() to increase limit");h.name="MaxListenersExceededWarning",h.emitter=t,h.type=e,h.count=u.length,a=h,"function"==typeof console.warn?console.warn(a):console.log(a)}}else u=c[e]=r,++t._eventsCount;return t}function d(t,e,r){var n=!1;function i(){t.removeListener(e,i),n||(n=!0,r.apply(t,arguments))}return i.listener=r,i}function p(t){var e=this._events;if(e){var r=e[t];if("function"==typeof r)return 1;if(r)return r.length}return 0}function v(t,e){for(var r=new Array(e);e--;)r[e]=t[e];return r}i.prototype=Object.create(null),s.EventEmitter=s,s.usingDomains=!1,s.prototype.domain=void 0,s.prototype._events=void 0,s.prototype._maxListeners=void 0,s.defaultMaxListeners=10,s.init=function(){this.domain=null,s.usingDomains&&undefined.active,this._events&&this._events!==Object.getPrototypeOf(this)._events||(this._events=new i,this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},s.prototype.setMaxListeners=function(t){if("number"!=typeof t||t<0||isNaN(t))throw new TypeError('"n" argument must be a positive number');return this._maxListeners=t,this},s.prototype.getMaxListeners=function(){return o(this)},s.prototype.emit=function(t){var e,r,n,i,s,o,l,d="error"===t;if(o=this._events)d=d&&null==o.error;else if(!d)return!1;if(l=this.domain,d){if(e=arguments[1],!l){if(e instanceof Error)throw e;var p=new Error('Uncaught, unspecified "error" event. ('+e+")");throw p.context=e,p}return e||(e=new Error('Uncaught, unspecified "error" event')),e.domainEmitter=this,e.domain=l,e.domainThrown=!1,l.emit("error",e),!1}if(!(r=o[t]))return!1;var v="function"==typeof r;switch(n=arguments.length){case 1:c(r,v,this);break;case 2:u(r,v,this,arguments[1]);break;case 3:a(r,v,this,arguments[1],arguments[2]);break;case 4:h(r,v,this,arguments[1],arguments[2],arguments[3]);break;default:for(i=new Array(n-1),s=1;s<n;s++)i[s-1]=arguments[s];f(r,v,this,i)}return!0},s.prototype.addListener=function(t,e){return l(this,t,e,!1)},s.prototype.on=s.prototype.addListener,s.prototype.prependListener=function(t,e){return l(this,t,e,!0)},s.prototype.once=function(t,e){if("function"!=typeof e)throw new TypeError('"listener" argument must be a function');return this.on(t,d(this,t,e)),this},s.prototype.prependOnceListener=function(t,e){if("function"!=typeof e)throw new TypeError('"listener" argument must be a function');return this.prependListener(t,d(this,t,e)),this},s.prototype.removeListener=function(t,e){var r,n,s,o,c;if("function"!=typeof e)throw new TypeError('"listener" argument must be a function');if(!(n=this._events))return this;if(!(r=n[t]))return this;if(r===e||r.listener&&r.listener===e)0==--this._eventsCount?this._events=new i:(delete n[t],n.removeListener&&this.emit("removeListener",t,r.listener||e));else if("function"!=typeof r){for(s=-1,o=r.length;o-- >0;)if(r[o]===e||r[o].listener&&r[o].listener===e){c=r[o].listener,s=o;break}if(s<0)return this;if(1===r.length){if(r[0]=void 0,0==--this._eventsCount)return this._events=new i,this;delete n[t]}else!function(t,e){for(var r=e,n=r+1,i=t.length;n<i;r+=1,n+=1)t[r]=t[n];t.pop()}(r,s);n.removeListener&&this.emit("removeListener",t,c||e)}return this},s.prototype.removeAllListeners=function(t){var e,r;if(!(r=this._events))return this;if(!r.removeListener)return 0===arguments.length?(this._events=new i,this._eventsCount=0):r[t]&&(0==--this._eventsCount?this._events=new i:delete r[t]),this;if(0===arguments.length){for(var n,s=Object.keys(r),o=0;o<s.length;++o)"removeListener"!==(n=s[o])&&this.removeAllListeners(n);return this.removeAllListeners("removeListener"),this._events=new i,this._eventsCount=0,this}if("function"==typeof(e=r[t]))this.removeListener(t,e);else if(e)do{this.removeListener(t,e[e.length-1])}while(e[0]);return this},s.prototype.listeners=function(t){var e,r=this._events;return r&&(e=r[t])?"function"==typeof e?[e.listener||e]:function(t){for(var e=new Array(t.length),r=0;r<e.length;++r)e[r]=t[r].listener||t[r];return e}(e):[]},s.listenerCount=function(t,e){return"function"==typeof t.listenerCount?t.listenerCount(e):p.call(t,e)},s.prototype.listenerCount=p,s.prototype.eventNames=function(){return this._eventsCount>0?Reflect.ownKeys(this._events):[]};var w,y=1e7,m=function(){function t(){this.locked=!1}return t.prototype.lock=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return this.locked?[4,new Promise((function(t){return setTimeout(t,1)}))]:[3,2];case 1:return t.sent(),[3,0];case 2:return this.locked=!0,[2]}}))}))},t.prototype.unlock=function(){this.locked=!1},t}(),b=function(t){function i(e,r,n){void 0===r&&(r=0),void 0===n&&(n=1e7);var i=t.call(this)||this;i.transport=e,i.mode=r,i.clockFrequency=n,i.connected=!1,i.sendMutex=new m,i.blockSize=i.transport.packetSize-4-1;var s=i.transport.packetSize-2-1;return i.operationCount=Math.floor(s/5),i}return e(i,t),i.prototype.bufferSourceToUint8Array=function(t,e){if(!e)return new Uint8Array([t]);var r=void 0!==e.buffer?e.buffer:e,n=new Uint8Array(r.byteLength+1);return n.set([t]),n.set(new Uint8Array(r),1),n},i.prototype.selectProtocol=function(t){return r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return e=2===t?59196:59294,[4,this.swjSequence(new Uint8Array([255,255,255,255,255,255,255]))];case 1:return r.sent(),[4,this.swjSequence(new Uint16Array([e]))];case 2:return r.sent(),[4,this.swjSequence(new Uint8Array([255,255,255,255,255,255,255]))];case 3:return r.sent(),[4,this.swjSequence(new Uint8Array([0]))];case 4:return r.sent(),[2]}}))}))},i.prototype.send=function(t,e){return r(this,void 0,void 0,(function(){var r,i;return n(this,(function(n){switch(n.label){case 0:return r=this.bufferSourceToUint8Array(t,e),[4,this.sendMutex.lock()];case 1:n.sent(),n.label=2;case 2:return n.trys.push([2,,5,6]),[4,this.transport.write(r)];case 3:return n.sent(),[4,this.transport.read()];case 4:if((i=n.sent()).getUint8(0)!==t)throw new Error("Bad response for "+t+" -> "+i.getUint8(0));switch(t){case 3:case 8:case 9:case 10:case 17:case 18:case 19:case 29:case 23:case 24:case 26:case 21:case 22:case 4:if(0!==i.getUint8(1))throw new Error("Bad status for "+t+" -> "+i.getUint8(1))}return[2,i];case 5:return this.sendMutex.unlock(),[7];case 6:return[2]}}))}))},i.prototype.clearAbort=function(t){return void 0===t&&(t=30),r(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.send(8,new Uint8Array([0,t]))];case 1:return e.sent(),[2]}}))}))},i.prototype.dapInfo=function(t){return r(this,void 0,void 0,(function(){var e,r,i,s;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,2,,4]),[4,this.send(0,new Uint8Array([t]))];case 1:if(e=n.sent(),0===(r=e.getUint8(1)))return[2,""];switch(t){case 240:case 254:case 255:case 253:if(1===r)return[2,e.getUint8(2)];if(2===r)return[2,e.getUint16(2)];if(4===r)return[2,e.getUint32(2)]}return i=Array.prototype.slice.call(new Uint8Array(e.buffer,2,r)),[2,String.fromCharCode.apply(null,i)];case 2:return s=n.sent(),[4,this.clearAbort()];case 3:throw n.sent(),s;case 4:return[2]}}))}))},i.prototype.swjSequence=function(t,e){return void 0===e&&(e=8*t.byteLength),r(this,void 0,void 0,(function(){var r,i;return n(this,(function(n){switch(n.label){case 0:r=this.bufferSourceToUint8Array(e,t),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(18,r)];case 2:return n.sent(),[3,5];case 3:return i=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),i;case 5:return[2]}}))}))},i.prototype.swjClock=function(t){return r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,4]),[4,this.send(17,new Uint8Array([255&t,(65280&t)>>8,(16711680&t)>>16,(4278190080&t)>>24]))];case 1:return r.sent(),[3,4];case 2:return e=r.sent(),[4,this.clearAbort()];case 3:throw r.sent(),e;case 4:return[2]}}))}))},i.prototype.swjPins=function(t,e,i){return r(this,void 0,void 0,(function(){var r;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,2,,4]),[4,this.send(16,new Uint8Array([t,e,255&i,(65280&i)>>8,(16711680&i)>>16,(4278190080&i)>>24]))];case 1:return[2,n.sent().getUint8(1)];case 2:return r=n.sent(),[4,this.clearAbort()];case 3:throw n.sent(),r;case 4:return[2]}}))}))},i.prototype.dapDelay=function(t){return r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,4]),[4,this.send(9,new Uint8Array([255&t,(65280&t)>>8]))];case 1:return r.sent(),[3,4];case 2:return e=r.sent(),[4,this.clearAbort()];case 3:throw r.sent(),e;case 4:return[2]}}))}))},i.prototype.configureTransfer=function(t,e,i){return r(this,void 0,void 0,(function(){var r,s,o;return n(this,(function(n){switch(n.label){case 0:r=new Uint8Array(5),(s=new DataView(r.buffer)).setUint8(0,t),s.setUint16(1,e,!0),s.setUint16(3,i,!0),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(4,r)];case 2:return n.sent(),[3,5];case 3:return o=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),o;case 5:return[2]}}))}))},i.prototype.connect=function(){return r(this,void 0,void 0,(function(){var t,e,r;return n(this,(function(n){switch(n.label){case 0:return!0===this.connected?[2]:[4,this.transport.open()];case 1:n.sent(),n.label=2;case 2:return n.trys.push([2,5,,8]),[4,this.send(17,new Uint32Array([this.clockFrequency]))];case 3:return n.sent(),[4,this.send(2,new Uint8Array([this.mode]))];case 4:if(0===(t=n.sent()).getUint8(1)||0!==this.mode&&t.getUint8(1)!==this.mode)throw new Error("Mode not enabled.");return[3,8];case 5:return e=n.sent(),[4,this.clearAbort()];case 6:return n.sent(),[4,this.transport.close()];case 7:throw n.sent(),e;case 8:return n.trys.push([8,11,,13]),[4,this.configureTransfer(0,100,0)];case 9:return n.sent(),[4,this.selectProtocol(1)];case 10:return n.sent(),[3,13];case 11:return r=n.sent(),[4,this.transport.close()];case 12:throw n.sent(),r;case 13:return this.connected=!0,[2]}}))}))},i.prototype.disconnect=function(){return r(this,void 0,void 0,(function(){var t;return n(this,(function(e){switch(e.label){case 0:if(!1===this.connected)return[2];e.label=1;case 1:return e.trys.push([1,3,,5]),[4,this.send(3)];case 2:return e.sent(),[3,5];case 3:return t=e.sent(),[4,this.clearAbort()];case 4:throw e.sent(),t;case 5:return[4,this.transport.close()];case 6:return e.sent(),this.connected=!1,[2]}}))}))},i.prototype.reconnect=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return[4,this.disconnect()];case 1:return t.sent(),[4,new Promise((function(t){return setTimeout(t,100)}))];case 2:return t.sent(),[4,this.connect()];case 3:return t.sent(),[2]}}))}))},i.prototype.reset=function(){return r(this,void 0,void 0,(function(){var t;return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,2,,4]),[4,this.send(10)];case 1:return[2,1===e.sent().getUint8(2)];case 2:return t=e.sent(),[4,this.clearAbort()];case 3:throw e.sent(),t;case 4:return[2]}}))}))},i.prototype.transfer=function(t,e,i,s){return void 0===e&&(e=2),void 0===i&&(i=0),void 0===s&&(s=0),r(this,void 0,void 0,(function(){var r,o,c,u,a,h,f;return n(this,(function(n){switch(n.label){case 0:r="number"==typeof t?[{port:t,mode:e,register:i,value:s}]:t,o=new Uint8Array(2+5*r.length),(c=new DataView(o.buffer)).setUint8(0,0),c.setUint8(1,r.length),r.forEach((function(t,e){var r=2+5*e;c.setUint8(r,t.port|t.mode|t.register),c.setUint32(r+1,t.value||0,!0)})),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(5,o)];case 2:if((u=n.sent()).getUint8(1)!==r.length)throw new Error("Transfer count mismatch");if(2===(a=u.getUint8(2)))throw new Error("Transfer response WAIT");if(4===a)throw new Error("Transfer response FAULT");if(8===a)throw new Error("Transfer response PROTOCOL_ERROR");if(16===a)throw new Error("Transfer response VALUE_MISMATCH");if(7===a)throw new Error("Transfer response NO_ACK");return"number"==typeof t?[2,u.getUint32(3,!0)]:(h=4*r.length,[2,new Uint32Array(u.buffer.slice(3,3+h))]);case 3:return f=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),f;case 5:return[2]}}))}))},i.prototype.transferBlock=function(t,e,i){return r(this,void 0,void 0,(function(){var r,s,o,c,u,a,h,f;return n(this,(function(n){switch(n.label){case 0:o=4,"number"==typeof i?(r=i,s=2):(r=i.length,s=0,o+=i.byteLength),c=new Uint8Array(o),(u=new DataView(c.buffer)).setUint8(0,0),u.setUint16(1,r,!0),u.setUint8(3,t|s|e),"number"!=typeof i&&i.forEach((function(t,e){var r=4+4*e;u.setUint32(r,t,!0)})),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(6,u)];case 2:if((a=n.sent()).getUint16(1,!0)!==r)throw new Error("Transfer count mismatch");if(2===(h=a.getUint8(3)))throw new Error("Transfer response WAIT");if(4===h)throw new Error("Transfer response FAULT");if(8===h)throw new Error("Transfer response PROTOCOL_ERROR");if(7===h)throw new Error("Transfer response NO_ACK");return"number"==typeof i?[2,new Uint32Array(a.buffer.slice(4,4+4*r))]:[3,5];case 3:return f=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),f;case 5:return[2,void 0]}}))}))},i}(s),g=/[\xc0-\xff][\x80-\xbf]*$/g,A=/[\xc0-\xff][\x80-\xbf]*/g,C=function(){function t(){}return t.prototype.decode=function(t){var e=Array.prototype.slice.call(new Uint8Array(t)),r=String.fromCodePoint.apply(void 0,e);this.partialChar&&(r=""+this.partialChar+r,this.partialChar=void 0);var n=r.match(g);if(n){var i=n[0].length;this.partialChar=r.slice(-i),r=r.slice(0,-i)}return r.replace(A,this.decoderReplacer)},t.prototype.decoderReplacer=function(t){var e=t.codePointAt(0)<<24,r=Math.clz32(~e),n=0,i=t.length,s="";if(r<5&&i>=r){for(e=e<<r>>>24+r,n=1;n<r;n+=1)e=e<<6|63&t.codePointAt(n);e<=65535?s+=String.fromCodePoint(e):e<=1114111?(e-=65536,s+=String.fromCodePoint(55296+(e>>10),56320+(1023&e))):n=0}for(;n<i;n+=1)s+="�";return s},t}(),U=new C,E=function(t){function i(e,s,o){void 0===s&&(s=0),void 0===o&&(o=1e7);var c=t.call(this,e,s,o)||this;return c.serialPolling=!1,c.serialListeners=!1,c.on("newListener",(function(t){return r(c,void 0,void 0,(function(){return n(this,(function(e){return t===i.EVENT_SERIAL_DATA&&0===this.listenerCount(t)&&(this.serialListeners=!0),[2]}))}))})),c.on("removeListener",(function(t){t===i.EVENT_SERIAL_DATA&&(0===c.listenerCount(t)&&(c.serialListeners=!1))})),c}return e(i,t),i.prototype.isBufferBinary=function(t){for(var e=Array.prototype.slice.call(new Uint16Array(t,0,50)),r=String.fromCharCode.apply(null,e),n=0;n<r.length;n++){var i=r.charCodeAt(n);if(65533===i||i<=8)return!0}return!1},i.prototype.writeBuffer=function(t,e,s){return void 0===s&&(s=0),r(this,void 0,void 0,(function(){var r,o,c,u;return n(this,(function(n){switch(n.label){case 0:r=Math.min(t.byteLength,s+e),o=t.slice(s,r),(c=new Uint8Array(o.byteLength+1)).set([o.byteLength]),c.set(new Uint8Array(o),1),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(140,c)];case 2:return n.sent(),[3,5];case 3:return u=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),u;case 5:return this.emit(i.EVENT_PROGRESS,s/t.byteLength),r<t.byteLength?[2,this.writeBuffer(t,e,r)]:[2]}}))}))},i.prototype.flash=function(t,e){return void 0===e&&(e=62),r(this,void 0,void 0,(function(){var r,s,o;return n(this,(function(n){switch(n.label){case 0:r=function(t){return void 0!==t.buffer}(t)?t.buffer:t,s=this.isBufferBinary(r)?0:1,n.label=1;case 1:return n.trys.push([1,6,,8]),[4,this.send(138,new Uint32Array([s]))];case 2:if(0!==n.sent().getUint8(1))throw new Error("Flash error");return[4,this.writeBuffer(r,e)];case 3:return n.sent(),this.emit(i.EVENT_PROGRESS,1),[4,this.send(139)];case 4:if(0!==n.sent().getUint8(1))throw new Error("Flash error");return[4,this.send(137)];case 5:return n.sent(),[3,8];case 6:return o=n.sent(),[4,this.clearAbort()];case 7:throw n.sent(),o;case 8:return[2]}}))}))},i.prototype.getSerialBaudrate=function(){return r(this,void 0,void 0,(function(){var t;return n(this,(function(e){switch(e.label){case 0:return e.trys.push([0,2,,4]),[4,this.send(129)];case 1:return[2,e.sent().getUint32(1,!0)];case 2:return t=e.sent(),[4,this.clearAbort()];case 3:throw e.sent(),t;case 4:return[2]}}))}))},i.prototype.setSerialBaudrate=function(t){return void 0===t&&(t=9600),r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return r.trys.push([0,2,,4]),[4,this.send(130,new Uint32Array([t]))];case 1:return r.sent(),[3,4];case 2:return e=r.sent(),[4,this.clearAbort()];case 3:throw r.sent(),e;case 4:return[2]}}))}))},i.prototype.serialWrite=function(t){return r(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){switch(n.label){case 0:(e=t.split("").map((function(t){return t.charCodeAt(0)}))).unshift(e.length),n.label=1;case 1:return n.trys.push([1,3,,5]),[4,this.send(132,new Uint8Array(e).buffer)];case 2:return n.sent(),[3,5];case 3:return r=n.sent(),[4,this.clearAbort()];case 4:throw n.sent(),r;case 5:return[2]}}))}))},i.prototype.serialRead=function(){return r(this,void 0,void 0,(function(){var t,e,r;return n(this,(function(n){switch(n.label){case 0:return n.trys.push([0,2,,4]),[4,this.send(131)];case 1:return 0===(t=n.sent()).byteLength||(131!==t.getUint8(0)||0===(e=t.getUint8(1)))?[2,void 0]:(2,[2,t.buffer.slice(2,2+e)]);case 2:return r=n.sent(),[4,this.clearAbort()];case 3:throw n.sent(),r;case 4:return[2]}}))}))},i.prototype.startSerialRead=function(t,e){return void 0===t&&(t=100),void 0===e&&(e=!0),r(this,void 0,void 0,(function(){var r,s,o;return n(this,(function(n){switch(n.label){case 0:this.serialPolling=!0,n.label=1;case 1:return this.serialPolling?this.serialListeners?(r=this.connected,!1!==this.connected||!0!==e?[3,3]:[4,this.connect()]):[3,7]:[3,9];case 2:n.sent(),n.label=3;case 3:return[4,this.serialRead()];case 4:return s=n.sent(),!1!==r||!0!==e?[3,6]:[4,this.disconnect()];case 5:n.sent(),n.label=6;case 6:void 0!==s&&(o=U.decode(s),this.emit(i.EVENT_SERIAL_DATA,o)),n.label=7;case 7:return[4,new Promise((function(e){return setTimeout(e,t)}))];case 8:return n.sent(),[3,1];case 9:return[2]}}))}))},i.prototype.stopSerialRead=function(){this.serialPolling=!1},i.EVENT_PROGRESS="progress",i.EVENT_SERIAL_DATA="serial",i}(b),P=function(){function t(t,e,r){void 0===e&&(e=0),void 0===r&&(r=1e7);this.proxy=void 0!==t.open?new b(t,e,r):t}return t.prototype.waitDelay=function(t,e,i){return void 0===e&&(e=0),void 0===i&&(i=100),r(this,void 0,void 0,(function(){var r;return n(this,(function(n){switch(n.label){case 0:r=!0,e>0&&setTimeout((function(){if(r)throw r=!1,new Error("Wait timed out")}),e),n.label=1;case 1:return r?[4,t()]:[3,5];case 2:return!0===n.sent()?(r=!1,[2]):i>0?[4,new Promise((function(t){return setTimeout(t,e)}))]:[3,4];case 3:n.sent(),n.label=4;case 4:return[3,1];case 5:return[2]}}))}))},t.prototype.concatTypedArray=function(t){if(1===t.length)return t[0];for(var e=0,r=0,n=t;r<n.length;r++){e+=n[r].length}for(var i=new Uint32Array(e),s=0,o=0;s<t.length;s++)i.set(t[s],o),o+=t[s].length;return i},t.prototype.readDPCommand=function(t){return[{mode:2,port:0,register:t}]},t.prototype.writeDPCommand=function(t,e){if(8===t){if(e===this.selectedAddress)return[];this.selectedAddress=e}return[{mode:0,port:0,register:t,value:e}]},t.prototype.readAPCommand=function(t){var e=4278190080&t|240&t;return this.writeDPCommand(8,e).concat({mode:2,port:1,register:t})},t.prototype.writeAPCommand=function(t,e){if(0===t){if(e===this.cswValue)return[];this.cswValue=e}var r=4278190080&t|240&t;return this.writeDPCommand(8,r).concat({mode:0,port:1,register:t,value:e})},t.prototype.readMem16Command=function(t){return this.writeAPCommand(0,587202641).concat(this.writeAPCommand(4,t)).concat(this.readAPCommand(12))},t.prototype.writeMem16Command=function(t,e){return this.writeAPCommand(0,587202641).concat(this.writeAPCommand(4,t)).concat(this.writeAPCommand(12,e))},t.prototype.readMem32Command=function(t){return this.writeAPCommand(0,587202642).concat(this.writeAPCommand(4,t)).concat(this.readAPCommand(12))},t.prototype.writeMem32Command=function(t,e){return this.writeAPCommand(0,587202642).concat(this.writeAPCommand(4,t)).concat(this.writeAPCommand(12,e))},t.prototype.transferSequence=function(t){return r(this,void 0,void 0,(function(){var e,r,i,s;return n(this,(function(n){switch(n.label){case 0:e=(e=[]).concat.apply(e,t),r=[],n.label=1;case 1:return e.length?(i=e.splice(0,this.proxy.operationCount),[4,this.proxy.transfer(i)]):[3,3];case 2:return s=n.sent(),r.push(s),[3,1];case 3:return[2,this.concatTypedArray(r)]}}))}))},t.prototype.connect=function(){return r(this,void 0,void 0,(function(){var t,e=this;return n(this,(function(i){switch(i.label){case 0:return t=-1610612736,[4,this.proxy.connect()];case 1:return i.sent(),[4,this.readDP(0)];case 2:return i.sent(),[4,this.transferSequence([this.writeDPCommand(0,4),this.writeDPCommand(8,0),this.writeDPCommand(4,1342177280)])];case 3:return i.sent(),[4,this.waitDelay((function(){return r(e,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.readDP(4)];case 1:return[2,(e.sent()&t)===t]}}))}))}))];case 4:return i.sent(),[2]}}))}))},t.prototype.disconnect=function(){return this.proxy.disconnect()},t.prototype.reconnect=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return[4,this.disconnect()];case 1:return t.sent(),[4,new Promise((function(t){return setTimeout(t,100)}))];case 2:return t.sent(),[4,this.connect()];case 3:return t.sent(),[2]}}))}))},t.prototype.reset=function(){return this.proxy.reset()},t.prototype.readDP=function(t){return r(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.proxy.transfer(this.readDPCommand(t))];case 1:return[2,e.sent()[0]]}}))}))},t.prototype.writeDP=function(t,e){return r(this,void 0,void 0,(function(){return n(this,(function(r){switch(r.label){case 0:return[4,this.proxy.transfer(this.writeDPCommand(t,e))];case 1:return r.sent(),[2]}}))}))},t.prototype.readAP=function(t){return r(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.proxy.transfer(this.readAPCommand(t))];case 1:return[2,e.sent()[0]]}}))}))},t.prototype.writeAP=function(t,e){return r(this,void 0,void 0,(function(){return n(this,(function(r){switch(r.label){case 0:return[4,this.proxy.transfer(this.writeAPCommand(t,e))];case 1:return r.sent(),[2]}}))}))},t.prototype.readMem16=function(t){return r(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.proxy.transfer(this.readMem16Command(t))];case 1:return[2,e.sent()[0]]}}))}))},t.prototype.writeMem16=function(t,e){return r(this,void 0,void 0,(function(){return n(this,(function(r){switch(r.label){case 0:return e<<=(2&t)<<3,[4,this.proxy.transfer(this.writeMem16Command(t,e))];case 1:return r.sent(),[2]}}))}))},t.prototype.readMem32=function(t){return r(this,void 0,void 0,(function(){return n(this,(function(e){switch(e.label){case 0:return[4,this.proxy.transfer(this.readMem32Command(t))];case 1:return[2,e.sent()[0]]}}))}))},t.prototype.writeMem32=function(t,e){return r(this,void 0,void 0,(function(){return n(this,(function(r){switch(r.label){case 0:return[4,this.proxy.transfer(this.writeMem32Command(t,e))];case 1:return r.sent(),[2]}}))}))},t.prototype.readBlock=function(t,e){return r(this,void 0,void 0,(function(){var r,i,s,o;return n(this,(function(n){switch(n.label){case 0:return[4,this.transferSequence([this.writeAPCommand(0,587202642),this.writeAPCommand(4,t)])];case 1:n.sent(),r=[],i=e,n.label=2;case 2:return i>0?(s=Math.min(i,Math.floor(this.proxy.blockSize/4)),[4,this.proxy.transferBlock(1,12,s)]):[3,4];case 3:return o=n.sent(),r.push(o),i-=s,[3,2];case 4:return[2,this.concatTypedArray(r)]}}))}))},t.prototype.writeBlock=function(t,e){return r(this,void 0,void 0,(function(){var r,i;return n(this,(function(n){switch(n.label){case 0:return[4,this.transferSequence([this.writeAPCommand(0,587202642),this.writeAPCommand(4,t)])];case 1:n.sent(),r=0,n.label=2;case 2:return r<e.length?(i=e.slice(r,r+Math.floor(this.proxy.blockSize/4)),[4,this.proxy.transferBlock(1,12,i)]):[3,4];case 3:return n.sent(),r+=Math.floor(this.proxy.blockSize/4),[3,2];case 4:return[2]}}))}))},t}(),T=function(t){function i(){return null!==t&&t.apply(this,arguments)||this}return e(i,t),i.prototype.enableDebug=function(){return this.writeMem32(3758157296,-1604386815)},i.prototype.readCoreRegisterCommand=function(t){return this.writeMem32Command(3758157300,t).concat(this.readMem32Command(3758157296)).concat(this.readMem32Command(3758157304))},i.prototype.writeCoreRegisterCommand=function(t,e){return this.writeMem32Command(3758157304,e).concat(this.writeMem32Command(3758157300,65536|t))},i.prototype.getState=function(){return r(this,void 0,void 0,(function(){var t,e,r;return n(this,(function(n){switch(n.label){case 0:return[4,this.readMem32(3758157296)];case 1:return t=n.sent(),e=524288&t?1:262144&t?2:131072&t?3:4,33554432&t?[4,this.readMem32(3758157296)]:[3,3];case 2:return 33554432&(r=n.sent())&&!(16777216&r)?[2,0]:[2,e];case 3:return[2,e];case 4:return[2]}}))}))},i.prototype.isHalted=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return[4,this.readMem32(3758157296)];case 1:return[2,!!(131072&t.sent())]}}))}))},i.prototype.halt=function(t,e){return void 0===t&&(t=!0),void 0===e&&(e=0),r(this,void 0,void 0,(function(){var r=this;return n(this,(function(n){switch(n.label){case 0:return[4,this.isHalted()];case 1:return n.sent()?[2]:[4,this.writeMem32(3758157296,-1604386813)];case 2:return n.sent(),t?[2,this.waitDelay((function(){return r.isHalted()}),e)]:[2]}}))}))},i.prototype.resume=function(t,e){return void 0===t&&(t=!0),void 0===e&&(e=0),r(this,void 0,void 0,(function(){var i=this;return n(this,(function(s){switch(s.label){case 0:return[4,this.isHalted()];case 1:return s.sent()?[4,this.writeMem32(3758157104,7)]:[2];case 2:return s.sent(),[4,this.enableDebug()];case 3:return s.sent(),t?[2,this.waitDelay((function(){return r(i,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return[4,this.isHalted()];case 1:return[2,!t.sent()]}}))}))}),e)]:[2]}}))}))},i.prototype.readCoreRegister=function(t){return r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return[4,this.transferSequence([this.writeMem32Command(3758157300,t),this.readMem32Command(3758157296)])];case 1:if(e=r.sent(),!(65536&e[0]))throw new Error("Register not ready");return[2,this.readMem32(3758157304)]}}))}))},i.prototype.readCoreRegisters=function(t){return r(this,void 0,void 0,(function(){var e,r,i,s,o;return n(this,(function(n){switch(n.label){case 0:e=[],r=0,i=t,n.label=1;case 1:return r<i.length?(s=i[r],[4,this.readCoreRegister(s)]):[3,4];case 2:o=n.sent(),e.push(o),n.label=3;case 3:return r++,[3,1];case 4:return[2,e]}}))}))},i.prototype.writeCoreRegister=function(t,e){return r(this,void 0,void 0,(function(){var r;return n(this,(function(n){switch(n.label){case 0:return[4,this.transferSequence([this.writeMem32Command(3758157304,e),this.writeMem32Command(3758157300,65536|t),this.readMem32Command(3758157296)])];case 1:if(r=n.sent(),!(65536&r[0]))throw new Error("Register not ready");return[2]}}))}))},i.prototype.execute=function(t,e,i,s,o){void 0===o&&(o=t+1);for(var c=[],u=5;u<arguments.length;u++)c[u-5]=arguments[u];return r(this,void 0,void 0,(function(){var r,u,a,h=this;return n(this,(function(n){switch(n.label){case 0:for(48682!==e[e.length-1]&&((r=new Uint32Array(e.length+1)).set(e),r.set([48682],e.length-1),e=r),u=[this.writeCoreRegisterCommand(13,i),this.writeCoreRegisterCommand(15,s),this.writeCoreRegisterCommand(14,o)],a=0;a<Math.min(c.length,12);a++)u.push(this.writeCoreRegisterCommand(a,c[a]));return u.push(this.writeCoreRegisterCommand(16,16777216)),[4,this.halt()];case 1:return n.sent(),[4,this.transferSequence(u)];case 2:return n.sent(),[4,this.writeBlock(t,e)];case 3:return n.sent(),[4,this.resume(!1)];case 4:return n.sent(),[4,this.waitDelay((function(){return h.isHalted()}),1e4)];case 5:return n.sent(),[2]}}))}))},i.prototype.softReset=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){switch(t.label){case 0:return[4,this.writeMem32(3758157308,0)];case 1:return t.sent(),[2,this.writeMem32(3758157068,100270084)]}}))}))},i.prototype.setTargetResetState=function(t){return void 0===t&&(t=!0),r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:return[4,this.writeMem32(3758157308,1)];case 1:return r.sent(),!0!==t?[3,3]:[4,this.reset()];case 2:return r.sent(),[3,6];case 3:return[4,this.readMem32(3758157068)];case 4:return e=r.sent(),[4,this.writeMem32(3758157068,100270084|e)];case 5:r.sent(),r.label=6;case 6:return[4,this.writeMem32(3758157308,0)];case 7:return r.sent(),[2]}}))}))},i}(P);!function(t){t[t.ENABLE=1]="ENABLE",t[t.KEY=2]="KEY"}(w||(w={}));var L=function(){function t(t){this.device=t,this.os="browser",this.packetSize=64}return t.prototype.open=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){return[2]}))}))},t.prototype.close=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){return this.device.close(),[2]}))}))},t.prototype.read=function(){return r(this,void 0,void 0,(function(){var t,e,r=this;return n(this,(function(n){switch(n.label){case 0:return[4,new Promise((function(t,e){r.device.read((function(r,n){if(r)return e(new Error(r));t(n)}))}))];case 1:return t=n.sent(),e=new Uint8Array(t).buffer,[2,new DataView(e)]}}))}))},t.prototype.write=function(t){return r(this,void 0,void 0,(function(){var e,r;return n(this,(function(n){for(e=function(t){return void 0!==t.buffer}(t)?t.buffer:t,r=Array.prototype.slice.call(new Uint8Array(e));r.length<this.packetSize;)r.push(0);if("win32"===this.os&&r.unshift(0),this.device.write(r)!==r.length)throw new Error("Incorrect bytecount written");return[2]}))}))},t}(),_=function(){function t(t,e,r,n){void 0===e&&(e=255),void 0===r&&(r=1),void 0===n&&(n=!1),this.device=t,this.interfaceClass=e,this.configuration=r,this.alwaysControlTransfer=n,this.packetSize=64}return t.prototype.bufferToDataView=function(t){var e=new Uint8Array(t).buffer;return new DataView(e)},t.prototype.isView=function(t){return void 0!==t.buffer},t.prototype.bufferSourceToBuffer=function(t){var e=this.isView(t)?t.buffer:t;return Buffer.from(e)},t.prototype.extendBuffer=function(t,e){var r=this.isView(t)?t.buffer:t,n=Math.min(r.byteLength,e),i=new Uint8Array(n);return i.set(new Uint8Array(r)),i},t.prototype.open=function(){return r(this,void 0,void 0,(function(){var t,e,r,i,s,o,c=this;return n(this,(function(n){switch(n.label){case 0:return this.device.open(),[4,new Promise((function(t,e){c.device.setConfiguration(c.configuration,(function(r){r?e(new Error(r)):t()}))}))];case 1:if(n.sent(),!(t=this.device.interfaces.filter((function(t){return t.descriptor.bInterfaceClass===c.interfaceClass}))).length)throw new Error("No valid interfaces found.");if((e=t.find((function(t){return t.endpoints.length>0})))||(e=t[0]),this.interfaceNumber=e.interfaceNumber,!this.alwaysControlTransfer){for(r=e.endpoints,this.endpointIn=void 0,this.endpointOut=void 0,i=0,s=r;i<s.length;i++)"in"!==(o=s[i]).direction||this.endpointIn?"out"!==o.direction||this.endpointOut||(this.endpointOut=o):this.endpointIn=o;if(this.endpointIn||this.endpointOut)try{e.claim()}catch(t){this.endpointIn=void 0,this.endpointOut=void 0}}return[2]}}))}))},t.prototype.close=function(){return r(this,void 0,void 0,(function(){return n(this,(function(t){return this.device.close(),[2]}))}))},t.prototype.read=function(){return r(this,void 0,void 0,(function(){var t,e=this;return n(this,(function(r){switch(r.label){case 0:if(void 0===this.interfaceNumber)throw new Error("No device opened");return[4,new Promise((function(t,r){e.endpointIn?e.endpointIn.transfer(e.packetSize,(function(e,n){e?r(e):t(n)})):e.device.controlTransfer(161,1,256,e.interfaceNumber,e.packetSize,(function(e,n){e?r(e):n?t(n):r(new Error("No buffer read"))}))}))];case 1:return t=r.sent(),[2,this.bufferToDataView(t)]}}))}))},t.prototype.write=function(t){return r(this,void 0,void 0,(function(){var e,r,i=this;return n(this,(function(n){switch(n.label){case 0:if(void 0===this.interfaceNumber)throw new Error("No device opened");return e=this.extendBuffer(t,this.packetSize),r=this.bufferSourceToBuffer(e),[4,new Promise((function(t,e){i.endpointOut?i.endpointOut.transfer(r,(function(r){if(r)return e(r);t()})):i.device.controlTransfer(33,9,512,i.interfaceNumber,r,(function(r){if(r)return e(r);t()}))}))];case 1:return n.sent(),[2]}}))}))},t}(),x=function(){function t(t,e,r,n){void 0===e&&(e=255),void 0===r&&(r=1),void 0===n&&(n=!1),this.device=t,this.interfaceClass=e,this.configuration=r,this.alwaysControlTransfer=n,this.packetSize=64}return t.prototype.extendBuffer=function(t,e){var r=void 0!==t.buffer?t.buffer:t,n=Math.min(r.byteLength,e),i=new Uint8Array(n);return i.set(new Uint8Array(r)),i},t.prototype.open=function(){return r(this,void 0,void 0,(function(){var t,e,r,i,s,o,c=this;return n(this,(function(n){switch(n.label){case 0:return[4,this.device.open()];case 1:return n.sent(),[4,this.device.selectConfiguration(this.configuration)];case 2:if(n.sent(),!(t=this.device.configuration.interfaces.filter((function(t){return t.alternates[0].interfaceClass===c.interfaceClass}))).length)throw new Error("No valid interfaces found.");if((e=t.find((function(t){return t.alternates[0].endpoints.length>0})))||(e=t[0]),this.interfaceNumber=e.interfaceNumber,!this.alwaysControlTransfer)for(r=e.alternates[0].endpoints,this.endpointIn=void 0,this.endpointOut=void 0,i=0,s=r;i<s.length;i++)"in"!==(o=s[i]).direction||this.endpointIn?"out"!==o.direction||this.endpointOut||(this.endpointOut=o):this.endpointIn=o;return[2,this.device.claimInterface(this.interfaceNumber)]}}))}))},t.prototype.close=function(){return this.device.close()},t.prototype.read=function(){return r(this,void 0,void 0,(function(){var t;return n(this,(function(e){switch(e.label){case 0:if(void 0===this.interfaceNumber)throw new Error("No device opened");return this.endpointIn?[4,this.device.transferIn(this.endpointIn.endpointNumber,this.packetSize)]:[3,2];case 1:return t=e.sent(),[3,4];case 2:return[4,this.device.controlTransferIn({requestType:"class",recipient:"interface",request:1,value:256,index:this.interfaceNumber},this.packetSize)];case 3:t=e.sent(),e.label=4;case 4:return[2,t.data]}}))}))},t.prototype.write=function(t){return r(this,void 0,void 0,(function(){var e;return n(this,(function(r){switch(r.label){case 0:if(void 0===this.interfaceNumber)throw new Error("No device opened");return e=this.extendBuffer(t,this.packetSize),this.endpointOut?[4,this.device.transferOut(this.endpointOut.endpointNumber,e)]:[3,2];case 1:return r.sent(),[3,4];case 2:return[4,this.device.controlTransferOut({requestType:"class",recipient:"interface",request:9,value:512,index:this.interfaceNumber},e)];case 3:r.sent(),r.label=4;case 4:return[2]}}))}))},t}();
//# sourceMappingURL=dap.esm.js.map


/***/ }),

/***/ "./node_modules/regenerator-runtime/runtime.js":
/*!*****************************************************!*\
  !*** ./node_modules/regenerator-runtime/runtime.js ***!
  \*****************************************************/
/***/ ((module) => {

/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

!(function(global) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var undefined; // More compressible than void 0.
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

  var inModule = "object" === "object";
  var runtime = global.regeneratorRuntime;
  if (runtime) {
    if (inModule) {
      // If regeneratorRuntime is defined globally and we're in a module,
      // make the exports object identical to regeneratorRuntime.
      module.exports = runtime;
    }
    // Don't bother evaluating the rest of this file if the runtime was
    // already defined globally.
    return;
  }

  // Define the runtime globally (as expected by generated code) as either
  // module.exports (if we're in a module) or a new, empty object.
  runtime = global.regeneratorRuntime = inModule ? module.exports : {};

  function wrap(innerFn, outerFn, self, tryLocsList) {
    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);

    // The ._invoke method unifies the implementations of the .next,
    // .throw, and .return methods.
    generator._invoke = makeInvokeMethod(innerFn, self, context);

    return generator;
  }
  runtime.wrap = wrap;

  // Try/catch helper to minimize deoptimizations. Returns a completion
  // record like context.tryEntries[i].completion. This interface could
  // have been (and was previously) designed to take a closure to be
  // invoked without arguments, but in all the cases we care about we
  // already have an existing method we want to call, so there's no need
  // to create a new function object. We can even get away with assuming
  // the method takes exactly one argument, since that happens to be true
  // in every case, so we don't have to touch the arguments object. The
  // only additional allocation required is the completion record, which
  // has a stable shape and so hopefully should be cheap to allocate.
  function tryCatch(fn, obj, arg) {
    try {
      return { type: "normal", arg: fn.call(obj, arg) };
    } catch (err) {
      return { type: "throw", arg: err };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";

  // Returning this object from the innerFn has the same effect as
  // breaking out of the dispatch switch statement.
  var ContinueSentinel = {};

  // Dummy constructor functions that we use as the .constructor and
  // .constructor.prototype properties for functions that return Generator
  // objects. For full spec compliance, you may wish to configure your
  // minifier not to mangle the names of these two functions.
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}

  // This is a polyfill for %IteratorPrototype% for environments that
  // don't natively support it.
  var IteratorPrototype = {};
  IteratorPrototype[iteratorSymbol] = function () {
    return this;
  };

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
  if (NativeIteratorPrototype &&
      NativeIteratorPrototype !== Op &&
      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    // This environment has a native %IteratorPrototype%; use it instead
    // of the polyfill.
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype =
    Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
  GeneratorFunctionPrototype.constructor = GeneratorFunction;
  GeneratorFunctionPrototype[toStringTagSymbol] =
    GeneratorFunction.displayName = "GeneratorFunction";

  // Helper for defining the .next, .throw, and .return methods of the
  // Iterator interface in terms of a single ._invoke method.
  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function(method) {
      prototype[method] = function(arg) {
        return this._invoke(method, arg);
      };
    });
  }

  runtime.isGeneratorFunction = function(genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor
      ? ctor === GeneratorFunction ||
        // For the native GeneratorFunction constructor, the best we can
        // do is to check its .name property.
        (ctor.displayName || ctor.name) === "GeneratorFunction"
      : false;
  };

  runtime.mark = function(genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;
      if (!(toStringTagSymbol in genFun)) {
        genFun[toStringTagSymbol] = "GeneratorFunction";
      }
    }
    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  // Within the body of any async function, `await x` is transformed to
  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
  // `hasOwn.call(value, "__await")` to determine if the yielded value is
  // meant to be awaited.
  runtime.awrap = function(arg) {
    return { __await: arg };
  };

  function AsyncIterator(generator) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);
      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;
        if (value &&
            typeof value === "object" &&
            hasOwn.call(value, "__await")) {
          return Promise.resolve(value.__await).then(function(value) {
            invoke("next", value, resolve, reject);
          }, function(err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return Promise.resolve(value).then(function(unwrapped) {
          // When a yielded Promise is resolved, its final value becomes
          // the .value of the Promise<{value,done}> result for the
          // current iteration. If the Promise is rejected, however, the
          // result for this iteration will be rejected with the same
          // reason. Note that rejections of yielded Promises are not
          // thrown back into the generator function, as is the case
          // when an awaited Promise is rejected. This difference in
          // behavior between yield and await is important, because it
          // allows the consumer to decide what to do with the yielded
          // rejection (swallow it and continue, manually .throw it back
          // into the generator, abandon iteration, whatever). With
          // await, by contrast, there is no opportunity to examine the
          // rejection reason outside the generator function, so the
          // only option is to throw it from the await expression, and
          // let the generator function handle the exception.
          result.value = unwrapped;
          resolve(result);
        }, reject);
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new Promise(function(resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise =
        // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        previousPromise ? previousPromise.then(
          callInvokeWithMethodAndArg,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          callInvokeWithMethodAndArg
        ) : callInvokeWithMethodAndArg();
    }

    // Define the unified helper method that is used to implement .next,
    // .throw, and .return (see defineIteratorMethods).
    this._invoke = enqueue;
  }

  defineIteratorMethods(AsyncIterator.prototype);
  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
    return this;
  };
  runtime.AsyncIterator = AsyncIterator;

  // Note that simple async functions are implemented on top of
  // AsyncIterator objects; they just return a Promise for the value of
  // the final result produced by the iterator.
  runtime.async = function(innerFn, outerFn, self, tryLocsList) {
    var iter = new AsyncIterator(
      wrap(innerFn, outerFn, self, tryLocsList)
    );

    return runtime.isGeneratorFunction(outerFn)
      ? iter // If outerFn is a generator, return the full iterator.
      : iter.next().then(function(result) {
          return result.done ? result.value : iter.next();
        });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;

    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        // Be forgiving, per 25.3.3.3.3 of the spec:
        // https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;
        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);
          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          // Setting context._sent for legacy support of Babel's
          // function.sent implementation.
          context.sent = context._sent = context.arg;

        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);

        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;

        var record = tryCatch(innerFn, self, context);
        if (record.type === "normal") {
          // If an exception is thrown from innerFn, we leave state ===
          // GenStateExecuting and loop back for another invocation.
          state = context.done
            ? GenStateCompleted
            : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };

        } else if (record.type === "throw") {
          state = GenStateCompleted;
          // Dispatch the exception by looping back around to the
          // context.dispatchException(context.arg) call above.
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  // Call delegate.iterator[context.method](context.arg) and handle the
  // result, either by returning a { value, done } result from the
  // delegate iterator, or by modifying context.method and context.arg,
  // setting context.delegate to null, and returning the ContinueSentinel.
  function maybeInvokeDelegate(delegate, context) {
    var method = delegate.iterator[context.method];
    if (method === undefined) {
      // A .throw or .return when the delegate iterator has no .throw
      // method always terminates the yield* loop.
      context.delegate = null;

      if (context.method === "throw") {
        if (delegate.iterator.return) {
          // If the delegate iterator has a return method, give it a
          // chance to clean up.
          context.method = "return";
          context.arg = undefined;
          maybeInvokeDelegate(delegate, context);

          if (context.method === "throw") {
            // If maybeInvokeDelegate(context) changed context.method from
            // "return" to "throw", let that override the TypeError below.
            return ContinueSentinel;
          }
        }

        context.method = "throw";
        context.arg = new TypeError(
          "The iterator does not provide a 'throw' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (! info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      // Assign the result of the finished delegate to the temporary
      // variable specified by delegate.resultName (see delegateYield).
      context[delegate.resultName] = info.value;

      // Resume execution at the desired location (see delegateYield).
      context.next = delegate.nextLoc;

      // If context.method was "throw" but the delegate handled the
      // exception, let the outer generator proceed normally. If
      // context.method was "next", forget context.arg since it has been
      // "consumed" by the delegate iterator. If context.method was
      // "return", allow the original .return call to continue in the
      // outer generator.
      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }

    } else {
      // Re-yield the result returned by the delegate method.
      return info;
    }

    // The delegate iterator is finished, so forget it and continue with
    // the outer generator.
    context.delegate = null;
    return ContinueSentinel;
  }

  // Define Generator.prototype.{next,throw,return} in terms of the
  // unified ._invoke helper method.
  defineIteratorMethods(Gp);

  Gp[toStringTagSymbol] = "Generator";

  // A Generator should always return itself as the iterator object when the
  // @@iterator function is called on it. Some browsers' implementations of the
  // iterator prototype chain incorrectly implement this, causing the Generator
  // object to not be returned from this call. This ensures that doesn't happen.
  // See https://github.com/facebook/regenerator/issues/274 for more details.
  Gp[iteratorSymbol] = function() {
    return this;
  };

  Gp.toString = function() {
    return "[object Generator]";
  };

  function pushTryEntry(locs) {
    var entry = { tryLoc: locs[0] };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    // The root entry object (effectively a try statement without a catch
    // or a finally block) gives us a place to store values thrown from
    // locations where there is no enclosing try statement.
    this.tryEntries = [{ tryLoc: "root" }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  runtime.keys = function(object) {
    var keys = [];
    for (var key in object) {
      keys.push(key);
    }
    keys.reverse();

    // Rather than returning an object with a next method, we keep
    // things simple and return the next function itself.
    return function next() {
      while (keys.length) {
        var key = keys.pop();
        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      // To avoid creating an additional object, we just hang the .value
      // and .done properties off the next function object itself. This
      // also ensures that the minifier will not anonymize the function.
      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable) {
      var iteratorMethod = iterable[iteratorSymbol];
      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1, next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;

          return next;
        };

        return next.next = next;
      }
    }

    // Return an iterator with no values.
    return { next: doneResult };
  }
  runtime.values = values;

  function doneResult() {
    return { value: undefined, done: true };
  }

  Context.prototype = {
    constructor: Context,

    reset: function(skipTempReset) {
      this.prev = 0;
      this.next = 0;
      // Resetting context._sent for legacy support of Babel's
      // function.sent implementation.
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;

      this.method = "next";
      this.arg = undefined;

      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          // Not sure about the optimal order of these conditions:
          if (name.charAt(0) === "t" &&
              hasOwn.call(this, name) &&
              !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },

    stop: function() {
      this.done = true;

      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;
      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },

    dispatchException: function(exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;
      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          // If the dispatched exception was caught by a catch block,
          // then let that catch block handle the exception normally.
          context.method = "next";
          context.arg = undefined;
        }

        return !! caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          // Exception thrown outside of any try block that could handle
          // it, so set the completion value of the entire function to
          // throw the exception.
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }

          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },

    abrupt: function(type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc <= this.prev &&
            hasOwn.call(entry, "finallyLoc") &&
            this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry &&
          (type === "break" ||
           type === "continue") &&
          finallyEntry.tryLoc <= arg &&
          arg <= finallyEntry.finallyLoc) {
        // Ignore the finally entry if control is not jumping to a
        // location outside the try/catch block.
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },

    complete: function(record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" ||
          record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },

    finish: function(finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },

    "catch": function(tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;
          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }
          return thrown;
        }
      }

      // The context.catch method must only be called with a location
      // argument that corresponds to a known catch block.
      throw new Error("illegal catch attempt");
    },

    delegateYield: function(iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        // Deliberately forget the last sent value so that we don't
        // accidentally pass it on to the delegate.
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };
})(
  // In sloppy mode, unbound `this` refers to the global object, fallback to
  // Function constructor if we're in global strict mode. That is sadly a form
  // of indirect eval which violates Content Security Policy.
  (function() { return this })() || Function("return this")()
);


/***/ }),

/***/ "./src/components/arduino-code-panel/arduino-code-panel.css":
/*!******************************************************************!*\
  !*** ./src/components/arduino-code-panel/arduino-code-panel.css ***!
  \******************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./arduino-code-panel.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/arduino-code-panel/arduino-code-panel.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_arduino_code_panel_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/connection-modal/connection-modal.css":
/*!**************************************************************!*\
  !*** ./src/components/connection-modal/connection-modal.css ***!
  \**************************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./connection-modal.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/connection-modal/connection-modal.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_connection_modal_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./src/components/progress-ring/progress-ring.css":
/*!********************************************************!*\
  !*** ./src/components/progress-ring/progress-ring.css ***!
  \********************************************************/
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!../../../node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./progress-ring.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[7].use[1]!./node_modules/postcss-loader/dist/cjs.js??ruleSet[1].rules[7].use[2]!./src/components/progress-ring/progress-ring.css");
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6__[__WEBPACK_IMPORT_KEY__]
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6___default()), options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6___default()) && (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6___default().locals) ? (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_7_use_1_node_modules_postcss_loader_dist_cjs_js_ruleSet_1_rules_7_use_2_progress_ring_css__WEBPACK_IMPORTED_MODULE_6___default().locals) : undefined);


/***/ }),

/***/ "./static/microbit/scratch-microbit-1.2.0.hex":
/*!****************************************************!*\
  !*** ./static/microbit/scratch-microbit-1.2.0.hex ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "30d09ba32a17082ef820b57d52d60b7b.hex");

/***/ }),

/***/ "../../docs/SVG/Estensioni/robot-dialogo-iort.svg":
/*!********************************************************!*\
  !*** ../../docs/SVG/Estensioni/robot-dialogo-iort.svg ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/robot-dialogo-iort.34d7ca45a2e71f04d47c.svg";

/***/ }),

/***/ "./src/components/connection-modal/icons/back.svg":
/*!********************************************************!*\
  !*** ./src/components/connection-modal/icons/back.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5iYWNrPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9ImJhY2siIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik0xMC4xNTc1OTIyLDE2Ljk5NDEwMyBDOS44NDY1MDAyMSwxNi45OTQxMDMgOS41NTYxNDc2OCwxNi44NzUxOTY3IDkuMzQwNDU3MjMsMTYuNjYwODg4OSBMNC45OTg5OTU1OSwxMi4zMTk0MjcyIEM0LjY2MzAxNjIzLDExLjk2MjcwODQgNC41NzMxNDUyMSwxMS40NjIxOTU5IDQuNzU5ODAwNDEsMTEuMDMyMTk3NyBDNC45NDUwNzI5OCwxMC42MDIxOTk0IDUuMzU0MzMxNzgsMTAuMzM2NzM0MiA1LjgyODU3NDI1LDEwLjMzNjczNDIgTDcuNDc1Mjg3ODgsMTAuMzM2NzM0MiBMOC4zMTQ1NDQ5Niw0LjI5NDYzNjMzIEM4LjQzNDgzMzg2LDMuMzY5NjU2MTMgOS4yMzk1MjUxNiwyLjY2NTg5NjkgMTAuMTg2NjI3NSwyLjY2NTg5NjkgQzEwLjI2ODIwMjcsMi42NjU4OTY5IDEwLjM1MTE2MDYsMi42NzE0Mjc0MiAxMC40MzI3MzU4LDIuNjgxMTA1ODQgQzExLjI4NzIwMTgsMi44MTUyMjEwNiAxMS45NDY3MTY4LDMuNDgxNjQ5MjQgMTIuMDUwNDE0Miw0LjMwMTU0OTQ4IEwxMi45MTE3OTM0LDEwLjMzNjczNDIgTDE0LjQ4NjYxMDIsMTAuMzM2NzM0MiBDMTQuOTY2MzgzMiwxMC4zMzY3MzQyIDE1LjM5MzYxNjIsMTAuNjE4NzkxIDE1LjU3NDc0MDgsMTEuMDU0MzE5OCBDMTUuNzU1ODY1NSwxMS40OTI2MTM4IDE1LjY1NzY5ODcsMTEuOTc3OTE3MyAxNS4zMTYxODg4LDEyLjMxOTQyNzIgTDEwLjk3NDcyNzIsMTYuNjYwODg4OSBDMTAuNzU5MDM2NywxNi44NzUxOTY3IDEwLjQ2ODY4NDIsMTYuOTk0MTAzIDEwLjE1NzU5MjIsMTYuOTk0MTAzIiBpZD0iRmlsbC0xIiBmaWxsPSIjRkZGRkZGIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMC4xNjQxMDMsIDkuODMwMDAwKSByb3RhdGUoLTI3MC4wMDAwMDApIHRyYW5zbGF0ZSgtMTAuMTY0MTAzLCAtOS44MzAwMDApICI+PC9wYXRoPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/connection-modal/icons/bluetooth-white.svg":
/*!*******************************************************************!*\
  !*** ./src/components/connection-modal/icons/bluetooth-white.svg ***!
  \*******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5ibHVldG9vdGgtd2hpdGU8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz48L2RlZnM+CiAgICA8ZyBpZD0iYmx1ZXRvb3RoLXdoaXRlIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8cGF0aCBkPSJNMTAuMDA2NzkyOSwxMi4xMDY3NTA1IEwxMi4zOTU3Mzg3LDE0LjAwMTY2MDggTDEwLjAwNjc5MjksMTUuOTE3ODk1OSBMMTAuMDA2NzkyOSwxMi4xMDY3NTA1IFogTTEwLjAwNjc5MjksNC4wODkyODQxMyBMMTIuMzg1NDM0NCw1Ljk5NDUyMzYyIEwxMC4wMDY3OTI5LDcuODc5MTA0NjkgTDEwLjAwNjc5MjksNC4wODkyODQxMyBaIE04Ljg4NDk0ODk2LDEuMDA2ODQ3ODcgQzguMzgzMzYwMDgsMS4wNzAxNTU5MyA4LjAwODQxNDkyLDEuNDk5OTg0MzYgOC4wMTI0MDM2OSwyLjAwNjc4MjA2IEw4LjAxMjQwMzY5LDcuOTYyNDA0NzcgTDYuNjQxMjYxMTMsNi44Nzk1MDM3IEM2LjQzMTg1MDI2LDYuNzA3OTA1NTMgNi4xNjE5NDI5Miw2LjYyOTI3MDI1IDUuODkzMzY1MTgsNi42NjA5MjQyOCBDNS4zNDU1NzI5NSw2LjcxODU2Nzk0IDQuOTQ4MDI0Nyw3LjIxMDAzODQzIDUuMDA1NTI5NTksNy43NTkxNTI1NyBDNS4wMzQxMTU4NCw4LjAzNDA0Mjg0IDUuMTc1MDUyNjcsOC4yODQ5NDI2OSA1LjM5NDc2Nzg4LDguNDUxODc2MDYgTDcuMzQ3NjA3Myw5Ljk5MjkyNzU5IEw1LjM5NDc2Nzg4LDExLjU0NDMwODMgQzQuOTYxNjUzMDMsMTEuODg5NTAzOSA0Ljg4OTUyMjYyLDEyLjUyMTI1MTcgNS4yMzM4ODcxNSwxMi45NTUwNzg1IEM1LjU3NzkxOTI5LDEzLjM4OTU3MTggNi4yMDgxNDYyNywxMy40NjE1NDMgNi42NDEyNjExMywxMy4xMTY2ODA3IEw4LjAxMjQwMzY5LDEyLjAyMzQ1MDQgTDguMDEyNDAzNjksMTguMDAwMDY0NyBDOC4wMTI0MDM2OSwxOC41NTIxNzc3IDguNDU4NDgyMDgsMTguOTk5OTk4OSA5LjAwOTI2NTg5LDE4Ljk5OTk5ODkgQzkuMjM1OTYxNDYsMTkuMDAwMzMyMSA5LjQ1NjAwOTA3LDE4LjkyMzAyOTcgOS42MzI4NDQ5MSwxOC43ODEwODYzIEwxNC42MTg4MTc5LDE0Ljc4MjY4MjMgQzE1LjA1MTkzMjcsMTQuNDQxODE4NCAxNS4xMjcwNTQ3LDEzLjgxMzA2OTQgMTQuNzg3MDExNCwxMy4zNzg5MDkzIEMxNC43Mzc4MTY0LDEzLjMxNjI2NzcgMTQuNjgxMzA4NywxMy4yNTk2MjM2IDE0LjYxODgxNzksMTMuMjEwMzEgTDEwLjU2NzU0ODYsMTAuMDAzMjU2OCBMMTQuNjE4ODE3OSw2Ljc4NTg3NDQxIEMxNS4wNDg5NDEyLDYuNDQxMzQ1MjYgMTUuMTE5MDc3Miw1LjgxMTkyOTg0IDE0Ljc3NTM3NzQsNS4zODA3Njg2MSBDMTQuNzI5MTc0MSw1LjMyMjc5MTc1IDE0LjY3NjY1NTIsNS4yNzAxNDYxIDE0LjYxODgxNzksNS4yMjM4MzEyNiBMOS42MzI4NDQ5MSwxLjIyNTQyNzI5IEM5LjQyMzQzNDA1LDEuMDU0MTYyMzIgOS4xNTM1MjY3MSwwLjk3NTE5MzgzOCA4Ljg4NDk0ODk2LDEuMDA2ODQ3ODcgWiIgaWQ9IkZpbGwtMSIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/connection-modal/icons/bluetooth.svg":
/*!*************************************************************!*\
  !*** ./src/components/connection-modal/icons/bluetooth.svg ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNTJweCIgaGVpZ2h0PSI1MnB4IiB2aWV3Qm94PSIwIDAgNTIgNTIiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUxLjEgKDU3NTAxKSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5CbHVldG9vdGg8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8Y2lyY2xlIGlkPSJwYXRoLTEiIGN4PSIyMiIgY3k9IjIyIiByPSIyMiI+PC9jaXJjbGU+CiAgICAgICAgPGZpbHRlciB4PSItMTMuNiUiIHk9Ii0xMy42JSIgd2lkdGg9IjEyNy4zJSIgaGVpZ2h0PSIxMjcuMyUiIGZpbHRlclVuaXRzPSJvYmplY3RCb3VuZGluZ0JveCIgaWQ9ImZpbHRlci0yIj4KICAgICAgICAgICAgPGZlTW9ycGhvbG9neSByYWRpdXM9IjIiIG9wZXJhdG9yPSJkaWxhdGUiIGluPSJTb3VyY2VBbHBoYSIgcmVzdWx0PSJzaGFkb3dTcHJlYWRPdXRlcjEiPjwvZmVNb3JwaG9sb2d5PgogICAgICAgICAgICA8ZmVPZmZzZXQgZHg9IjAiIGR5PSIwIiBpbj0ic2hhZG93U3ByZWFkT3V0ZXIxIiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZU9mZnNldD4KICAgICAgICAgICAgPGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAuMjk4MDM5MjE2ICAgMCAwIDAgMCAwLjU5MjE1Njg2MyAgIDAgMCAwIDAgMSAgMCAwIDAgMC4yNSAwIiB0eXBlPSJtYXRyaXgiIGluPSJzaGFkb3dPZmZzZXRPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICA8L2ZpbHRlcj4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJSMV9FeHRlbnNpb24iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJOby1Db21tcy13aXRoLVNjcmF0Y2gtTGluay1vci1CbHVldG9vdGgiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01MDYuMDAwMDAwLCAtMzQ1LjAwMDAwMCkiPgogICAgICAgICAgICA8ZyBpZD0iTm8tY29ubmVjdGlvbi12MiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTIuMDAwMDAwLCAwLjAwMDAwMCkiPgogICAgICAgICAgICAgICAgPGcgaWQ9Ik1vZGFsIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MDcuMDAwMDAwLCAxODcuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgPGcgaWQ9IkJsdWV0b290aCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTIuMDAwMDAwLCAxNjIuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICAgICAgICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUzLjAwMDAwMCwgMC4wMDAwMDApIj4KICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxnIGlkPSJPdmFsLTgiPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDx1c2UgZmlsbD0iYmxhY2siIGZpbGwtb3BhY2l0eT0iMSIgZmlsdGVyPSJ1cmwoI2ZpbHRlci0yKSIgeGxpbms6aHJlZj0iI3BhdGgtMSI+PC91c2U+CiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHVzZSBmaWxsPSIjNEM5N0ZGIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHhsaW5rOmhyZWY9IiNwYXRoLTEiPjwvdXNlPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTIyLjAwOTk2MjksMjUuNDE3MzUxOCBMMjUuNTEzNzUwMSwyOC4xODk4NjMgTDIyLjAwOTk2MjksMzAuOTkzNTc1MyBMMjIuMDA5OTYyOSwyNS40MTczNTE4IFogTTIyLjAwOTk2MjksMTMuNjg2NzA5MSBMMjUuNDk4NjM3MSwxNi40NzQzMzM0IEwyMi4wMDk5NjI5LDE5LjIzMTczMTUgTDIyLjAwOTk2MjksMTMuNjg2NzA5MSBaIE0yMC4zNjQ1OTE4LDkuMTc2Njg2MDMgQzE5LjYyODkyODEsOS4yNjkzMTQzMyAxOS4wNzkwMDg1LDkuODk4MjExNzIgMTkuMDg0ODU4OCwxMC42Mzk3MjU2IEwxOS4wODQ4NTg4LDE5LjM1MzYxMDkgTDE3LjA3Mzg0OTcsMTcuNzY5MTc5NSBDMTYuNzY2NzEzNywxNy41MTgxMDggMTYuMzcwODQ5NiwxNy40MDMwNTM5IDE1Ljk3NjkzNTYsMTcuNDQ5MzY4MSBDMTUuMTczNTA3LDE3LjUzMzcwODYgMTQuNTkwNDM2MiwxOC4yNTI3OTY3IDE0LjY3NDc3NjcsMTkuMDU2MjI1MyBDMTQuNzE2NzAzMiwxOS40NTg0MjcxIDE0LjkyMzQxMDYsMTkuODI1NTI3NyAxNS4yNDU2NTk2LDIwLjA2OTc3MzkgTDE4LjEwOTgyNCwyMi4zMjQ1NDE2IEwxNS4yNDU2NTk2LDI0LjU5NDQyMjUgQzE0LjYxMDQyNDQsMjUuMDk5NDkwNCAxNC41MDQ2MzMyLDI2LjAyMzgyMzQgMTUuMDA5NzAxMiwyNi42NTg1NzEgQzE1LjUxNDI4MTYsMjcuMjk0MjkzNiAxNi40Mzg2MTQ1LDI3LjM5OTU5NzMgMTcuMDczODQ5NywyNi44OTUwMTY5IEwxOS4wODQ4NTg4LDI1LjI5NTQ3MjQgTDE5LjA4NDg1ODgsMzQuMDQwMDcxMyBDMTkuMDg0ODU4OCwzNC44NDc4ODc1IDE5LjczOTEwNywzNS41MDMxMTA5IDIwLjU0NjkyMzMsMzUuNTAzMTEwOSBDMjAuODc5NDEwMSwzNS41MDM1OTg0IDIxLjIwMjE0NjYsMzUuMzkwNDk0MyAyMS40NjE1MDU5LDM1LjE4MjgxMiBMMjguNzc0MjY2MiwyOS4zMzI2MDM3IEMyOS40MDk1MDE0LDI4LjgzMzg3MzQgMjkuNTE5NjgwMywyNy45MTM5MjgyIDI5LjAyMDk1LDI3LjI3ODY5MyBDMjguOTQ4Nzk3NCwyNy4xODcwMzk4IDI4Ljg2NTkxOTUsMjcuMTA0MTYxOCAyOC43NzQyNjYyLDI3LjAzMjAwOTMgTDIyLjgzMjQwNDcsMjIuMzM5NjU0NyBMMjguNzc0MjY2MiwxNy42MzIxODcxIEMyOS40MDUxMTM3LDE3LjEyODA5NDEgMjkuNTA3OTc5OSwxNi4yMDcxNzM4IDI5LjAwMzg4NjksMTUuNTc2MzI2NCBDMjguOTM2MTIyLDE1LjQ5MTQ5ODQgMjguODU5MDk0MywxNS40MTQ0NzA2IDI4Ljc3NDI2NjIsMTUuMzQ2NzA1NyBMMjEuNDYxNTA1OSw5LjQ5NjQ5NzQyIEMyMS4xNTQzNjk5LDkuMjQ1OTEzNSAyMC43NTg1MDU4LDkuMTMwMzcxODggMjAuMzY0NTkxOCw5LjE3NjY4NjAzIFoiIGlkPSJGaWxsLTEiIGZpbGw9IiNGRkZGRkYiPjwvcGF0aD4KICAgICAgICAgICAgICAgICAgICAgICAgPC9nPgogICAgICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgICAgIDwvZz4KICAgICAgICAgICAgPC9nPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/connection-modal/icons/enter-update.svg":
/*!****************************************************************!*\
  !*** ./src/components/connection-modal/icons/enter-update.svg ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNS43ODQgNS41ODd2Ni4xNGMtLjAxNS40OS0uMzA1LjkwNy0uNzQxIDEuMDhhMS4xNDMgMS4xNDMgMCAwIDEtMS4yNDgtLjI2NWwtMS4xNjQtMS4xNjQtNC44NjYgMy42NzlhMS44ODcgMS44ODcgMCAwIDEtMi42MzktLjM1N2MtLjUxLS42OTktLjUwNC0xLjYzNi4wMDItMi4yOWwzLjY1OC00Ljg3Nkw3LjY3MyA2LjQyYy0uMzQtLjMzOS0uNDQyLS44NC0uMjYyLTEuMjc3YTEuMTQ1IDEuMTQ1IDAgMCAxIDEuMDc3LS43MTFoNi4xNGMuMzA0IDAgLjU5NC4xMjIuODEzLjM0Mi4yMi4yMi4zNDIuNTEuMzQzLjgxM3oiIGZpbGw9IiNmZmYiLz48L3N2Zz4=";

/***/ }),

/***/ "./src/components/connection-modal/icons/help.svg":
/*!********************************************************!*\
  !*** ./src/components/connection-modal/icons/help.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5oZWxwPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9ImhlbHAiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik05Ljk5OTA1NDQ5LDE4IEM1LjU4MTYwOTc0LDE4IDIsMTQuNDE3MzQ2MSAyLDEwLjAwMDk0NTMgQzIsNS41ODI2NTM5MSA1LjU4MTYwOTc0LDIgOS45OTkwNTQ0OSwyIEMxNC40MTgzOTAzLDIgMTgsNS41ODI2NTM5MSAxOCwxMC4wMDA5NDUzIEMxOCwxNC40MTczNDYxIDE0LjQxODM5MDMsMTggOS45OTkwNTQ0OSwxOCBaIE05Ljg1MzI1NjEyLDEyLjM2MTUyNjYgQzkuMjY4OTI4MDIsMTIuMzYxNTI2NiA4LjgwNTYyNTgxLDEyLjgzNjA2MjkgOC44MDU2MjU4MSwxMy40MjIxNDM0IEM4LjgwNTYyNTgxLDEzLjk5MzA5OTQgOS4yNjg5MjgwMiwxNC40Njc2MzU2IDkuODUzMjU2MTIsMTQuNDY3NjM1NiBDMTAuNDM5NDc1MiwxNC40Njc2MzU2IDEwLjkxNDEyMzYsMTMuOTkzMDk5NCAxMC45MTQxMjM2LDEzLjQyMjE0MzQgQzEwLjkxNDEyMzYsMTIuODM2MDYyOSAxMC40Mzk0NzUyLDEyLjM2MTUyNjYgOS44NTMyNTYxMiwxMi4zNjE1MjY2IFogTTkuNDYxODEzMDIsMTEuNjQzMTA1MyBMMTAuMTU5NjAyOSwxMS42NDMxMDUzIEMxMC4zNDg3MDU4LDExLjY0MzEwNTMgMTAuNTI0NTcxNiwxMS41MjM5OTg2IDEwLjU2OTk1NjMsMTEuMzQwNjEyMSBDMTAuNjU4ODM0NywxMC45NzAwNTc5IDEwLjkxNDEyMzYsMTAuNzE2NzE5OCAxMS4yNTQ1MDg5LDEwLjQ2MTQ5MTIgTDExLjcxNTkyMDEsMTAuMTIxMTg2MyBDMTIuNDQ1ODU3NSw5LjU3MjkxNzQxIDEyLjg5NzgxMzUsOC45MDU1NDE3NyAxMi44OTc4MTM1LDcuOTMwMDAxMTggQzEyLjg5NzgxMzUsNi43MTQzNTY2MSAxMS45MTA2OTYxLDUuNTMyNzQyNTMgOS45MzgzNTI0NCw1LjUzMjc0MjUzIEM4LjE2MDc4NDc4LDUuNTMyNzQyNTMgNy4xMDE4MDgzLDYuNzM3MDQzNiA3LjEwMTgwODMsOC4xNjA2NTIyNSBDNy4xMDE4MDgzLDguMTk4NDYzOSA3LjEwMzY5OTMzLDguMjM2Mjc1NTUgNy4xMDM2OTkzMyw4LjI3NTk3Nzc5IEM3LjExMzE1NDQ3LDguNDk3MTc1OTQgNy4yODkwMjAyMSw4LjY3ODY3MTg3IDcuNTEwMjcwNjUsOC42ODYyMzQyIEw4LjM4MzkyNjI1LDguNzE2NDgzNTIgQzguNjI0MDg2OTksOC43MjU5MzY0MyA4LjgxODg2MzAyLDguNTMzMDk3MDEgOC44MTg4NjMwMiw4LjI5Mjk5MzAzIEw4LjgxODg2MzAyLDguMjgzNTQwMTIgQzguODE4ODYzMDIsNy43MTI1ODQxOSA5LjIzMjk5ODQ2LDcuMTM5NzM3NjggOS45MzgzNTI0NCw3LjEzOTczNzY4IEMxMC42NzAxODA4LDcuMTM5NzM3NjggMTEuMDIxOTEyMyw3LjYwMTAzOTgyIDExLjAyMTkxMjMsOC4wNzU1NzYwNCBDMTEuMDIxOTEyMyw4LjM5MzE5MzkgMTAuOTE0MTIzNiw4LjY4NjIzNDIgMTAuNTg1MDg0NSw4LjkzMDExOTM0IEw5Ljk2NDgyNjg1LDkuMzkzMzEyMDYgQzkuMjY4OTI4MDIsOS45MTUxMTI4NCA5LjAzNjMzMTQsMTAuNTM1MjIzOSA5LjAzNjMzMTQsMTEuMTA4MDcwNCBDOS4wMzYzMzE0LDExLjE1MTU1MzggOS4wMzgyMjI0MywxMS4xOTUwMzcyIDkuMDM4MjIyNDMsMTEuMjM0NzM5NSBDOS4wNDU3ODY1NSwxMS40NjM0OTk5IDkuMjMyOTk4NDYsMTEuNjQzMTA1MyA5LjQ2MTgxMzAyLDExLjY0MzEwNTMgWiIgaWQ9ImhlbHAtaWNvbiIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/components/connection-modal/icons/refresh.svg":
/*!***********************************************************!*\
  !*** ./src/components/connection-modal/icons/refresh.svg ***!
  \***********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiB2aWV3Qm94PSIwIDAgMjAgMjAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5yZWZyZXNoPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+PC9kZWZzPgogICAgPGcgaWQ9InJlZnJlc2giIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoIGQ9Ik02Ljc0ODM4NjE3LDE0LjYyOTIzNzIgQzYuNzQ4Mzg2MTcsMTQuOTkzMzE5IDYuNDUxNzExNDUsMTUuMjg4NTIwNSA2LjA4NTgxMjY0LDE1LjI4ODUyMDUgQzUuNzE5OTEzODIsMTUuMjg4NTIwNSA1LjQxMzM0OTk0LDE0Ljk5MzMxOSA1LjQxMzM0OTk0LDE0LjYyOTIzNzIgQzUuNDEzMzQ5OTQsMTQuMjU1MzE1NCA1LjcxOTkxMzgyLDEzLjk1OTEzIDYuMDg1ODEyNjQsMTMuOTU5MTMgQzYuNDUxNzExNDUsMTMuOTU5MTMgNi43NDgzODYxNywxNC4yNTUzMTU0IDYuNzQ4Mzg2MTcsMTQuNjI5MjM3MiBaIE0xMS4zNzcxMDUxLDYuMTM3Mzc0MjUgQzEwLjA0MTA4LDUuOTExMDUzMTUgOC43MDcwMzI2Niw2LjM0NDAxNTI2IDcuNzk3MjMwMTksNy4xODA0MTkzNCBMOC45NTQyNjE1OSw4LjMzMDcyMDk1IEM5LjM5OTI3MzY3LDguNzgzMzYzMTUgOS4wODI4MjA2NCw5LjU1MTg3MDkgOC40MzkwMzY1LDkuNTUxODcwOSBMMy43MjI4OTc0LDkuNTUxODcwOSBDMy4zMjYzNDIxOSw5LjU1MTg3MDkgMyw5LjIyNzE0OTMxIDMsOC44MzI1NjMzOSBMMyw0LjEzOTg0NDUyIEMzLDMuNDk5MjU3NCAzLjc3MjM0MzE4LDMuMTg1MzU5ODcgNC4yMjcyNDQ0MiwzLjYyNzE3ODAyIEw1LjIxNjE2MDE0LDQuNjExMTgyODIgQzYuMTE2MDczNDYsMy45MTI1Mzk0MSA3LjE2MzMzNTIxLDMuNDEwNjk2OTcgOC4yNjIwMjA1OCwzLjE3NDUzNTgxIEM5LjUzNzcyMTg3LDIuODk5OTk4NDggMTAuODYxODgsMi45NDkxOTg3MiAxMi4wNzkyMzUzLDMuMzIzMTIwNTQgQzE0LjUzMDc1NzQsNC4wNjExMjQxNCAxNi40Mjk0NzU2LDYuMTA3ODU0MTEgMTYuOTczMzc5Miw4LjQ0OTc4NTUzIEMxNy4xMDI5MjcyLDkuMDEwNjY4MjYgMTYuNzQ2OTE3NSw5LjU4MTM5MTA0IDE2LjE4MjI0NjYsOS43MDkzMTE2NiBDMTUuNjU4MTIxMyw5LjgzNzIzMjI5IDE1LjE0NDg3NCw5LjU0MjAzMDg1IDE0Ljk1Njk4MDEsOS4wNTk4Njg1IEwxNC45NTY5ODAxLDkuMDUwMDI4NDUgQzE0LjM1Mzc0MTUsNy40ODQ0NzY4MiAxMi45MDAwMzUzLDYuMzYyNzExMzUgMTEuMzc3MTA1MSw2LjEzNzM3NDI1IFogTTkuNDU4MjEzMDUsMTYuMTQ0NjA0NiBDOS40NTgyMTMwNSwxNi41NTc4ODY2IDkuMTIxOTgxNywxNi44OTI0NDgzIDguNzA2NjM3MSwxNi44OTI0NDgzIEM4LjI5MTI5MjQ5LDE2Ljg5MjQ0ODMgNy45NjQ5NTAzLDE2LjU1Nzg4NjYgNy45NjQ5NTAzLDE2LjE0NDYwNDYgQzcuOTY0OTUwMywxNS43MzEzMjI2IDguMjkxMjkyNDksMTUuNDA2NjAxIDguNzA2NjM3MSwxNS40MDY2MDEgQzkuMTIxOTgxNywxNS40MDY2MDEgOS40NTgyMTMwNSwxNS43MzEzMjI2IDkuNDU4MjEzMDUsMTYuMTQ0NjA0NiBaIE0xNS4yOTMyMTE0LDE0LjcxNzYwMDkgQzE1LjI5MzIxMTQsMTUuMjA5NjAzMyAxNC44ODc3NTYsMTUuNjEzMDQ1MiAxNC4zODM0MDg5LDE1LjYxMzA0NTIgQzEzLjg3ODA3MywxNS42MTMwNDUyIDEzLjQ3MzYwNjUsMTUuMjA5NjAzMyAxMy40NzM2MDY1LDE0LjcxNzYwMDkgQzEzLjQ3MzYwNjUsMTQuMjE1NzU4NCAxMy44NzgwNzMsMTMuODEyMzE2NSAxNC4zODM0MDg5LDEzLjgxMjMxNjUgQzE0Ljg4Nzc1NiwxMy44MTIzMTY1IDE1LjI5MzIxMTQsMTQuMjE1NzU4NCAxNS4yOTMyMTE0LDE0LjcxNzYwMDkgWiBNMTYuOTU0MjkzMiwxMi4xMzk0MDk5IEMxNi45NTQyOTMyLDEyLjY5MDQ1MjYgMTYuNTA5MjgxMSwxMy4xMjM0MTQ3IDE1Ljk2NTM3NzQsMTMuMTIzNDE0NyBDMTUuNDIxNDczOCwxMy4xMjM0MTQ3IDE0Ljk3NjQ2MTcsMTIuNjkwNDUyNiAxNC45NzY0NjE3LDEyLjEzOTQwOTkgQzE0Ljk3NjQ2MTcsMTEuNTk4MjA3MyAxNS40MjE0NzM4LDExLjE1NTQwNTEgMTUuOTY1Mzc3NCwxMS4xNTU0MDUxIEMxNi41MDkyODExLDExLjE1NTQwNTEgMTYuOTU0MjkzMiwxMS41OTgyMDczIDE2Ljk1NDI5MzIsMTIuMTM5NDA5OSBaIE0xMi41NjQwMDE4LDE2LjE3MzQzNiBDMTIuNTY0MDAxOCwxNi42MjYwNzgyIDEyLjE4NzIyNDksMTcgMTEuNzMyMzIzNywxNyBDMTEuMjc3NDIyNCwxNyAxMC45MTE1MjM2LDE2LjYyNjA3ODIgMTAuOTExNTIzNiwxNi4xNzM0MzYgQzEwLjkxMTUyMzYsMTUuNzIwNzkzOCAxMS4yNzc0MjI0LDE1LjM0Njg3MTkgMTEuNzMyMzIzNywxNS4zNDY4NzE5IEMxMi4xODcyMjQ5LDE1LjM0Njg3MTkgMTIuNTY0MDAxOCwxNS43MjA3OTM4IDEyLjU2NDAwMTgsMTYuMTczNDM2IFoiIGZpbGw9IiNGRkZGRkYiPjwvcGF0aD4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/components/connection-modal/icons/scratchlink.svg":
/*!***************************************************************!*\
  !*** ./src/components/connection-modal/icons/scratchlink.svg ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDIyLjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHdpZHRoPSI1MnB4IiBoZWlnaHQ9IjUycHgiIHZpZXdCb3g9IjAgMCA1MiA1MiIgdmVyc2lvbj0iMS4xIiBpZD0iTGF5ZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiCgkgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgNTIgNTI7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4KPHN0eWxlIHR5cGU9InRleHQvY3NzIj4KCS5zdDB7ZmlsbDojMEZCRDhDO30KCS5zdDF7ZmlsbDojRkZGRkZGO30KCS5zdDJ7ZmlsbDojRjlBODNBO30KPC9zdHlsZT4KPHRpdGxlPlNjcmF0Y2ggTGluazwvdGl0bGU+CjxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgo8ZyBpZD0iX3gzNV8yeDUyLWZvci10aGUtZGlhbG9nIj4KCTxnIGlkPSJHcm91cCI+CgkJPHBhdGggaWQ9ImJnIiBjbGFzcz0ic3QwIiBkPSJNNDEuNCw1YzMuMSwwLDUuNiwyLjUsNS42LDUuNnYzMC44YzAsMy4xLTIuNSw1LjYtNS42LDUuNkgxMC42QzcuNSw0Nyw1LDQ0LjUsNSw0MS40VjEwLjYKCQkJQzUsNy41LDcuNSw1LDEwLjYsNUg0MS40eiIvPgoJCTxwYXRoIGlkPSJzY3JhdGNoLW91dGxpbmUtMiIgY2xhc3M9InN0MSIgZD0iTTI4LjgsMjguOWMwLDIuNy0xLjEsNS40LTMuMiw3LjJjLTEuNywxLjUtMy44LDIuMy01LjksMi40Yy0xLDAuOC0yLjIsMS4zLTMuNSwxLjQKCQkJYy0wLjEsMC0wLjMsMC0wLjQsMGMtMy4zLDAtNi4xLTIuNy02LjQtNi4yYzAsMCwwLTAuMSwwLTAuMmMwLDAsMCwwLDAtMC4xYy0wLjEtMS41LDAtMi43LDAtMy40YzAtMC43LDAuMS0yLDAuMS0yLjN2MAoJCQljMC0xLDAuMy0yLDAuNy0yLjljLTAuMS0xLTAuMS0yLjEsMC0zLjJsMC0wLjJjMCwwLDAsMCwwLTAuMWMwLDAsMCwwLDAtMC4xYzAuMS0xLDAuMy0yLjUsMS4xLTQuMmMxLjQtMi43LDQtNC4zLDctNC4zaDAuMQoJCQljMC45LTAuNSwyLTAuOCwzLjEtMC44aDAuMWMzLjUsMC4xLDYuMywzLjEsNi4zLDYuN2MwLDAtMC4xLDQuNC0wLjMsNS45QzI4LjQsMjUuOSwyOC43LDI3LjQsMjguOCwyOC45Ii8+CgkJPHBhdGggaWQ9InNjcmF0Y2gtb3V0bGluZS0xIiBjbGFzcz0ic3QyIiBkPSJNMjUuOCwyOWMwLDEuOC0wLjgsMy42LTIuMiw0LjhjLTEuMiwxLjEtMi44LDEuNy00LjMsMS43Yy0wLjMsMC0wLjUsMC0wLjgtMC4xCgkJCWMtMC4xLDAuMS0wLjEsMC4yLTAuMiwwLjJjLTAuNiwwLjctMS41LDEuMS0yLjQsMS4yYy0wLjEsMC0wLjEsMC0wLjIsMGMtMS44LDAtMy4zLTEuNS0zLjQtMy4zYzAsMCwwLTAuMSwwLTAuMWwwLDAKCQkJYy0wLjEtMS4zLDAtMi40LDAtMy4xYzAtMC44LDAuMS0yLjEsMC4xLTIuNGMwLTAuOSwwLjMtMS43LDAuOS0yLjRjLTAuMy0xLTAuNC0yLjEtMC4yLTMuNWwwLTAuMmMwLDAsMCwwLDAsMAoJCQljMC4xLTAuOCwwLjItMiwwLjgtMy4xYzAuOS0xLjcsMi41LTIuNyw0LjQtMi43YzAuMSwwLDAuMiwwLDAuMywwYzAuMiwwLDAuNCwwLDAuNiwwLjFjMC42LTAuNiwxLjUtMC45LDIuNC0wLjkKCQkJYzEuOSwwLDMuNCwxLjYsMy40LDMuNmMwLDAtMC4yLDUuMi0wLjIsNS43YzAsMC4zLTAuMSwwLjUtMC4yLDAuOEMyNS4zLDI2LjIsMjUuOCwyNy41LDI1LjgsMjkiLz4KCQk8cGF0aCBpZD0ic2NyYXRjaC1maWxsIiBjbGFzcz0ic3QxIiBkPSJNMTguMywyNS4zYy0wLjktMC4xLTEuNC0wLjgtMS4xLTIuN2wwLTAuMmMwLjItMS43LDAuNC0yLDEuMS0yYzAuMiwwLDAuNSwwLjIsMC43LDAuNAoJCQljMC4yLDAuMywwLjgsMC43LDEuMSwxLjRjMC4yLDAuNSwwLjMsMC45LDAuMywxLjNsMCwwLjV2MGMwLjEsMC4zLDAuMywwLjYsMC42LDAuNmMwLjQsMC4xLDAuOC0wLjIsMC45LTAuNgoJCQljMC0wLjEsMC4yLTUuMSwwLjItNS4yYzAtMC40LTAuMy0wLjgtMC44LTAuOGMtMC40LDAtMC44LDAuNC0wLjgsMC44YzAsMCwwLDAuNywwLDEuNGMtMC42LTAuNy0xLjQtMS4zLTIuMy0xLjQKCQkJYy0yLjMtMC4xLTIuNiwyLjEtMi44LDMuNGwwLDAuMmMtMC4zLDIuNSwwLjUsNC4yLDIuNCw0LjVjMi4xLDAuMywzLjUsMC44LDMuNSwyLjJjMCwwLjUtMC4zLDEuMS0wLjcsMS41Yy0wLjYsMC41LTEuMywwLjctMiwwLjYKCQkJYy0wLjIsMC0wLjQtMC4xLTAuNi0wLjJjLTAuMy0wLjItMS0wLjYtMS4zLTEuMWMtMC4zLTAuNC0wLjQtMS4xLTAuNC0xLjVjMC0wLjIsMC0wLjMsMC0wLjNjMC0wLjQtMC4zLTAuOC0wLjgtMC44CgkJCWMtMC40LDAtMC44LDAuMy0wLjgsMC44YzAsMCwwLDEuNi0wLjEsMi41Yy0wLjEsMS41LDAsMi44LDAsMi45YzAsMC40LDAuNCwwLjgsMC44LDAuOGMwLjQsMCwwLjgtMC40LDAuNy0wLjljMCwwLDAtMC42LDAtMS41CgkJCWMwLjYsMC40LDEuMywwLjcsMi4yLDAuOWMxLjIsMC4yLDIuMy0wLjEsMy4zLTFjMC44LTAuNywxLjMtMS43LDEuMy0yLjdDMjMuMSwyNiwxOS45LDI1LjUsMTguMywyNS4zIi8+CgkJPHBhdGggaWQ9InNpZ25hbCIgY2xhc3M9InN0MSIgZD0iTTM3LjcsMzYuOWMtMC4yLDAtMC40LTAuMS0wLjUtMC4yYy0wLjMtMC4zLTAuMy0wLjgsMC0xLjFjMi42LTIuNiw0LTYsNC05LjYKCQkJYzAtMy42LTEuNC03LjEtNC05LjdjLTAuMy0wLjMtMC4zLTAuOCwwLTEuMWMwLjMtMC4zLDAuOC0wLjMsMSwwYzIuOCwyLjksNC40LDYuNyw0LjQsMTAuN2MwLDQtMS42LDcuOS00LjQsMTAuNwoJCQlDMzguMSwzNi45LDM3LjksMzYuOSwzNy43LDM2Ljl6IE0zNSwzMy41Yy0wLjIsMC0wLjQtMC4xLTAuNS0wLjJjLTAuMy0wLjMtMC4zLTAuOCwwLTEuMWMxLjctMS43LDIuNi0zLjksMi42LTYuMwoJCQljMC0yLjQtMC45LTQuNi0yLjYtNi4zYy0wLjMtMC4zLTAuMy0wLjgsMC0xLjFjMC4zLTAuMywwLjgtMC4zLDEsMGMxLjksMiwzLDQuNiwzLDcuM2MwLDIuOC0xLjEsNS40LTMsNy4zCgkJCUMzNS40LDMzLjUsMzUuMiwzMy41LDM1LDMzLjV6IE0zMi4zLDMwLjFjLTAuMiwwLTAuNC0wLjEtMC41LTAuMmMtMC4zLTAuMy0wLjMtMC44LDAtMS4xYzAuOC0wLjgsMS4yLTEuOCwxLjItMi45CgkJCWMwLTEuMS0wLjQtMi4xLTEuMi0yLjljLTAuMy0wLjMtMC4zLTAuOCwwLTEuMWMwLjMtMC4zLDAuOC0wLjMsMSwwYzEsMSwxLjYsMi40LDEuNiwzLjljMCwxLjUtMC42LDIuOS0xLjYsMy45CgkJCUMzMi43LDMwLjEsMzIuNSwzMC4xLDMyLjMsMzAuMXoiLz4KCTwvZz4KPC9nPgo8L3N2Zz4K";

/***/ }),

/***/ "./src/components/connection-modal/icons/searching.png":
/*!*************************************************************!*\
  !*** ./src/components/connection-modal/icons/searching.png ***!
  \*************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/searching.48df3abff5e8eb9a597f.png";

/***/ }),

/***/ "./src/components/connection-modal/icons/send-update-white.svg":
/*!*********************************************************************!*\
  !*** ./src/components/connection-modal/icons/send-update-white.svg ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMC40MDQgNC4xMTFhMy42NiAzLjY2IDAgMCAxIC44OTcgMy4wNjljLS4xOTQgMS4zMDUtMS4xNTggMi41NTEtMi41MDUgMy4wNjhoLS4wMDhhLjkwMS45MDEgMCAwIDAtLjU2IDEuMDUxYy4xMTEuNDgzLjYwMi43ODkgMS4wODQuNjc4IDIuMDE1LS40NjYgMy43NzUtMi4wOTMgNC40MS00LjE5NmE2LjQ5NSA2LjQ5NSAwIDAgMCAuMTI4LTMuMjcyIDYuNTE3IDYuNTE3IDAgMCAwLTEuMjM2LTIuNjFsLjg0Ni0uODQ4QS42MTguNjE4IDAgMCAwIDEzLjAyIDBIOC45ODNjLS4zNCAwLS42MTkuMjgtLjYxOS42MTl2NC4wNDNjMCAuNTUxLjY2MS44MjIgMS4wNS40NGwuOTktLjk5ek0zLjU5NiA3Ljg5YTMuNjYzIDMuNjYzIDAgMCAxLS44OTgtMy4wNjljLjE5NS0xLjMwNSAxLjE2LTIuNTUyIDIuNTA2LTMuMDY4aC4wMDhBLjkwMi45MDIgMCAwIDAgNS43NzEuNy45MDguOTA4IDAgMCAwIDQuNjg4LjAyM0MyLjY3My40ODkuOTEzIDIuMTE2LjI3OCA0LjIxOWE2LjQ4MSA2LjQ4MSAwIDAgMC0uMTI3IDMuMjdjLjIwMy45NDIuNjM1IDEuODQgMS4yMzYgMi42MTFsLS44NDcuODQ4Qy4xNiAxMS4zMzguNDMgMTIgLjk4IDEyaDQuMDM4Yy4zMzggMCAuNjE3LS4yOC42MTctLjYyVjcuMzM4YS42MTcuNjE3IDAgMCAwLTEuMDQ5LS40NGwtLjk5Ljk5eiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==";

/***/ }),

/***/ "./src/components/connection-modal/icons/send-update.svg":
/*!***************************************************************!*\
  !*** ./src/components/connection-modal/icons/send-update.svg ***!
  \***************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9Ii0yIC0yIDQ4IDQ4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxjaXJjbGUgY3g9IjIyIiBjeT0iMjIiIHI9IjIzLjUiIGZpbGw9IiMwMDMzNjYiIG9wYWNpdHk9Ii4yNSIvPjxjaXJjbGUgY3g9IjIyIiBjeT0iMjIiIHI9IjE4IiBmaWxsPSIjMDAzMzY2Ii8+PHBhdGggZD0iTTI1LjQwNCAyMC4xMTFhMy42NiAzLjY2IDAgMCAxIC44OTcgMy4wNjljLS4xOTMgMS4zMDUtMS4xNTggMi41NTEtMi41MDUgMy4wNjhoLS4wMDhhLjkwMS45MDEgMCAwIDAtLjU2IDEuMDUxLjkwOS45MDkgMCAwIDAgMS4wODQuNjc4YzIuMDE1LS40NjYgMy43NzUtMi4wOTMgNC40MS00LjE5NmE2LjQ5NSA2LjQ5NSAwIDAgMCAuMTI4LTMuMjcyIDYuNTE4IDYuNTE4IDAgMCAwLTEuMjM2LTIuNjFsLjg0Ni0uODQ4QS42MTguNjE4IDAgMCAwIDI4LjAyIDE2aC00LjAzN2MtLjM0IDAtLjYxOS4yOC0uNjE5LjYxOXY0LjA0M2MwIC41NTEuNjYxLjgyMiAxLjA1LjQ0em0tNi44MDggMy43NzhhMy42NjIgMy42NjIgMCAwIDEtLjg5Ny0zLjA2OWMuMTk0LTEuMzA1IDEuMTU5LTIuNTUyIDIuNTA1LTMuMDY4aC4wMDhhLjkwMi45MDIgMCAwIDAgLjU1OS0xLjA1MS45MDguOTA4IDAgMCAwLTEuMDgzLS42NzhjLTIuMDE1LjQ2Ni0zLjc3NSAyLjA5My00LjQxIDQuMTk2YTYuNDggNi40OCAwIDAgMC0uMTI3IDMuMjcgNi41MSA2LjUxIDAgMCAwIDEuMjM2IDIuNjExbC0uODQ3Ljg0OGMtLjM4LjM5LS4xMSAxLjA1Mi40NCAxLjA1Mmg0LjAzOGMuMzM4IDAgLjYxOC0uMjguNjE4LS42MnYtNC4wNDJhLjYxNy42MTcgMCAwIDAtMS4wNS0uNDR6IiBmaWxsPSIjZmZmIi8+PC9zdmc+Cg==";

/***/ }),

/***/ "./src/components/connection-modal/icons/warning.svg":
/*!***********************************************************!*\
  !*** ./src/components/connection-modal/icons/warning.svg ***!
  \***********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsdGVyPSJ1cmwoI2ZpbHRlcjBfZF8yODI4XzI2NDM0KSI+PHJlY3QgeD0iNCIgeT0iNCIgd2lkdGg9IjM2IiBoZWlnaHQ9IjM2IiByeD0iMTgiIGZpbGw9IiNDQ0NDNjYiLz48Y2lyY2xlIGN4PSIyMiIgY3k9IjIyIiByPSIxMCIgZmlsbD0iI0NDQ0M2NiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjIgMjMuNDI0YTEuNDQgMS40NCAwIDAgMC0xLjQ1MiAxLjQzYzAgLjc5MS42NSAxLjQzMSAxLjQ1MiAxLjQzMWExLjQ0IDEuNDQgMCAwIDAgMS40NTItMS40M2MwLS43OS0uNjUtMS40My0xLjQ1Mi0xLjQzem0uODM0LTEuMzAzYy0uMzcuODE1LTEuMjk4LjgxNS0xLjY2OCAwbC0xLjE4LTIuNTg2Yy0uMzY4LS44MS4wOTQtMS44MjEuODM1LTEuODIxaDIuMzU4Yy43NCAwIDEuMjAzIDEuMDExLjgzNCAxLjgybC0xLjE4IDIuNTg3eiIgZmlsbD0iIzAwMzM2NiIvPjwvZz48ZGVmcz48ZmlsdGVyIGlkPSJmaWx0ZXIwX2RfMjgyOF8yNjQzNCIgeD0iMCIgeT0iMCIgd2lkdGg9IjQ0IiBoZWlnaHQ9IjQ0IiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVDb2xvck1hdHJpeCBpbj0iU291cmNlQWxwaGEiIHZhbHVlcz0iMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMTI3IDAiIHJlc3VsdD0iaGFyZEFscGhhIi8+PGZlTW9ycGhvbG9neSByYWRpdXM9IjQiIG9wZXJhdG9yPSJkaWxhdGUiIGluPSJTb3VyY2VBbHBoYSIgcmVzdWx0PSJlZmZlY3QxX2Ryb3BTaGFkb3dfMjgyOF8yNjQzNCIvPjxmZU9mZnNldC8+PGZlQ29tcG9zaXRlIGluMj0iaGFyZEFscGhhIiBvcGVyYXRvcj0ib3V0Ii8+PGZlQ29sb3JNYXRyaXggdmFsdWVzPSIwIDAgMCAwIDAuOCAwIDAgMCAwIDAuOCAwIDAgMCAwIDAuNCAwIDAgMCAwLjE1IDAiLz48ZmVCbGVuZCBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJlZmZlY3QxX2Ryb3BTaGFkb3dfMjgyOF8yNjQzNCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9ImVmZmVjdDFfZHJvcFNoYWRvd18yODI4XzI2NDM0IiByZXN1bHQ9InNoYXBlIi8+PC9maWx0ZXI+PC9kZWZzPjwvc3ZnPgo=";

/***/ }),

/***/ "./src/lib/libraries/extensions/boost/boost-button-illustration.svg":
/*!**************************************************************************!*\
  !*** ./src/lib/libraries/extensions/boost/boost-button-illustration.svg ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/boost-button-illustration.7bd83c9ad44bff4a20f0.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/boost/boost-illustration.svg":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/extensions/boost/boost-illustration.svg ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/boost-illustration.c3a88fa1746d8e5169db.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/boost/boost-small.svg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/extensions/boost/boost-small.svg ***!
  \************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTEgMTJoMzh2MTZIMXoiLz48cGF0aCBzdHJva2U9IiNFNkU3RTgiIGZpbGw9IiNFNkU3RTgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTE2IDEydjJoMXYtMWgydjFoMXYtMnoiLz48cGF0aCBkPSJNMTQuNSAxMkgyMiIgc3Ryb2tlPSIjN0M4N0E1IiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIi8+PHBhdGggc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjRkZGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGQ9Ik0xIDE2aDE5djZoNHY0aC00djJIMXoiLz48cGF0aCBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNFNkU3RTgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTEgMjZoMzh2Mkgxek0xIDE5aDlsMyAzaDR2NEgxeiIvPjxjaXJjbGUgZmlsbD0iI0ZGNjYxQSIgY3g9IjQuNSIgY3k9IjIyLjUiIHI9IjEuNSIvPjxjaXJjbGUgZmlsbD0iIzdDODdBNSIgY3g9IjIyIiBjeT0iMjQiIHI9IjEiLz48cGF0aCBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTI5IDIyaDEwdjRIMjl6Ii8+PGNpcmNsZSBmaWxsPSIjN0M4N0E1IiBjeD0iMzEiIGN5PSIyNCIgcj0iMSIvPjxjaXJjbGUgZmlsbD0iIzdDODdBNSIgY3g9IjM0IiBjeT0iMjQiIHI9IjEiLz48Y2lyY2xlIGZpbGw9IiM3Qzg3QTUiIGN4PSIzNyIgY3k9IjI0IiByPSIxIi8+PGcgc3Ryb2tlPSIjN0M4N0E1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0zIDE2di0uNU01IDE2di0uNU03IDE2di0uNU05IDE2di0uNU0xMSAxNnYtLjVNMTMgMTZ2LS41Ii8+PC9nPjxnIHN0cm9rZT0iIzdDODdBNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjEgMjJ2LS41TTIzIDIydi0uNSIvPjwvZz48ZyBzdHJva2U9IiM3Qzg3QTUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTMgMTJ2LS41TTUgMTJ2LS41TTcgMTJ2LS41TTkgMTJ2LS41TTExIDEydi0uNU0xMyAxMnYtLjUiLz48L2c+PGcgc3Ryb2tlPSIjN0M4N0E1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yOCAxMnYtLjVNMjYgMTJ2LS41TTI0IDEydi0uNU0zMCAxMnYtLjVNMzIgMTJ2LS41TTM0IDEydi0uNU0zNiAxMnYtLjVNMzggMTJ2LS41Ii8+PC9nPjxnIHN0cm9rZT0iIzdDODdBNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMzEgMjJ2LS41TTMzIDIydi0uNU0zNSAyMnYtLjVNMzcgMjJ2LS41Ii8+PC9nPjwvZz48L3N2Zz4=";

/***/ }),

/***/ "./src/lib/libraries/extensions/boost/boost.png":
/*!******************************************************!*\
  !*** ./src/lib/libraries/extensions/boost/boost.png ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/boost.4a2ce7f91157e3155ee7.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/ev3/ev3-hub-illustration.svg":
/*!*******************************************************************!*\
  !*** ./src/lib/libraries/extensions/ev3/ev3-hub-illustration.svg ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/ev3-hub-illustration.e6e16daaf665399c8826.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/ev3/ev3-small.svg":
/*!********************************************************!*\
  !*** ./src/lib/libraries/extensions/ev3/ev3-small.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5ldjMtYmxvY2staWNvbjwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJldjMtYmxvY2staWNvbiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9ImV2MyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNS41MDAwMDAsIDMuNTAwMDAwKSIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgPHJlY3QgaWQ9IlJlY3RhbmdsZS1wYXRoIiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgeD0iMC41IiB5PSIzLjU5IiB3aWR0aD0iMjgiIGhlaWdodD0iMjUuODEiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjRTZFN0U4IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHg9IjIuNSIgeT0iMC41IiB3aWR0aD0iMjQiIGhlaWdodD0iMzIiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjRkZGRkZGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHg9IjIuNSIgeT0iMTQuNSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjEzIj48L3JlY3Q+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNC41LDEwLjUgTDE0LjUsMTQuNSIgaWQ9IlNoYXBlIiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNFNkU3RTgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PC9wYXRoPgogICAgICAgICAgICA8cmVjdCBpZD0iUmVjdGFuZ2xlLXBhdGgiIGZpbGw9IiM0MTQ3NTciIHg9IjQuNSIgeT0iMi41IiB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgZmlsbD0iIzdDODdBNSIgb3BhY2l0eT0iMC41IiB4PSIxMy41IiB5PSIyMC4xMyIgd2lkdGg9IjIiIGhlaWdodD0iMiIgcng9IjAuNSI+PC9yZWN0PgogICAgICAgICAgICA8cGF0aCBkPSJNOS4wNiwyMC4xMyBMMTAuNTYsMjAuMTMgQzEwLjgzNjE0MjQsMjAuMTMgMTEuMDYsMjAuMzUzODU3NiAxMS4wNiwyMC42MyBMMTEuMDYsMjEuNjMgQzExLjA2LDIxLjkwNjE0MjQgMTAuODM2MTQyNCwyMi4xMyAxMC41NiwyMi4xMyBMOS4wNiwyMi4xMyBDOC41MDc3MTUyNSwyMi4xMyA4LjA2LDIxLjY4MjI4NDcgOC4wNiwyMS4xMyBDOC4wNiwyMC41Nzc3MTUzIDguNTA3NzE1MjUsMjAuMTMgOS4wNiwyMC4xMyBaIiBpZD0iU2hhcGUiIGZpbGw9IiM3Qzg3QTUiIG9wYWNpdHk9IjAuNSI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMTguOTEsMjAuMTMgTDIwLjQyLDIwLjEzIEMyMC42OTYxNDI0LDIwLjEzIDIwLjkyLDIwLjM1Mzg1NzYgMjAuOTIsMjAuNjMgTDIwLjkyLDIxLjYzIEMyMC45MiwyMS45MDYxNDI0IDIwLjY5NjE0MjQsMjIuMTMgMjAuNDIsMjIuMTMgTDE4LjkyLDIyLjEzIEMxOC4zNjc3MTUzLDIyLjEzIDE3LjkyLDIxLjY4MjI4NDcgMTcuOTIsMjEuMTMgQzE3LjkxOTk3MjYsMjAuNTgxNTk3IDE4LjM2MTYyNDUsMjAuMTM1NDg0IDE4LjkxLDIwLjEzIFoiIGlkPSJTaGFwZSIgZmlsbD0iIzdDODdBNSIgb3BhY2l0eT0iMC41IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS40MjAwMDAsIDIxLjEzMDAwMCkgcm90YXRlKC0xODAuMDAwMDAwKSB0cmFuc2xhdGUoLTE5LjQyMDAwMCwgLTIxLjEzMDAwMCkgIj48L3BhdGg+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik04LjIzLDE3LjUgTDUsMTcuNSBDNC43MjM4NTc2MywxNy41IDQuNSwxNy4yNzYxNDI0IDQuNSwxNyBMNC41LDE0LjUgTDEwLjUsMTQuNSBMOC42NSwxNy4yOCBDOC41NTQ2Njk2MSwxNy40MTc5MDgyIDguMzk3NjUwMDYsMTcuNTAwMTU2NiA4LjIzLDE3LjUgWiIgaWQ9IlNoYXBlIiBmaWxsPSIjN0M4N0E1IiBvcGFjaXR5PSIwLjUiPjwvcGF0aD4KICAgICAgICAgICAgPHBhdGggZD0iTTE4LjE1LDE4Ljg1IEwxNy42NSwxOS4zNSBDMTcuNTUyMzQxNiwxOS40NDQwNzU2IDE3LjQ5ODAzMzksMTkuNTc0NDE0MiAxNy41LDE5LjcxIEwxNy41LDIwIEMxNy41LDIwLjI3NjE0MjQgMTcuMjc2MTQyNCwyMC41IDE3LDIwLjUgTDE2LjUsMjAuNSBDMTYuMjIzODU3NiwyMC41IDE2LDIwLjI3NjE0MjQgMTYsMjAgQzE2LDE5LjcyMzg1NzYgMTUuNzc2MTQyNCwxOS41IDE1LjUsMTkuNSBMMTMuNSwxOS41IEMxMy4yMjM4NTc2LDE5LjUgMTMsMTkuNzIzODU3NiAxMywyMCBDMTMsMjAuMjc2MTQyNCAxMi43NzYxNDI0LDIwLjUgMTIuNSwyMC41IEwxMiwyMC41IEMxMS43MjM4NTc2LDIwLjUgMTEuNSwyMC4yNzYxNDI0IDExLjUsMjAgTDExLjUsMTkuNzEgQzExLjUwMTk2NjEsMTkuNTc0NDE0MiAxMS40NDc2NTg0LDE5LjQ0NDA3NTYgMTEuMzUsMTkuMzUgTDEwLjg1LDE4Ljg1IEMxMC42NTgyMTY3LDE4LjY1MjE4NjMgMTAuNjU4MjE2NywxOC4zMzc4MTM3IDEwLjg1LDE4LjE0IEwxMi4zNiwxNi42NSBDMTIuNDUwMjgwMywxNi41NTI4NjE3IDEyLjU3NzM5NjEsMTYuNDk4MzgzNSAxMi43MSwxNi41IEwxNi4yOSwxNi41IEMxNi40MjI2MDM5LDE2LjQ5ODM4MzUgMTYuNTQ5NzE5NywxNi41NTI4NjE3IDE2LjY0LDE2LjY1IEwxOC4xNSwxOC4xNCBDMTguMzQxNzgzMywxOC4zMzc4MTM3IDE4LjM0MTc4MzMsMTguNjUyMTg2MyAxOC4xNSwxOC44NSBaIiBpZD0iU2hhcGUiIGZpbGw9IiM3Qzg3QTUiIG9wYWNpdHk9IjAuNSI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMTAuODUsMjMuNDUgTDExLjM1LDIyLjk1IEMxMS40NDc2NTg0LDIyLjg1NTkyNDQgMTEuNTAxOTY2MSwyMi43MjU1ODU4IDExLjUsMjIuNTkgTDExLjUsMjIuMyBDMTEuNSwyMi4wMjM4NTc2IDExLjcyMzg1NzYsMjEuOCAxMiwyMS44IEwxMi41LDIxLjggQzEyLjc3NjE0MjQsMjEuOCAxMywyMi4wMjM4NTc2IDEzLDIyLjMgQzEzLDIyLjU3NjE0MjQgMTMuMjIzODU3NiwyMi44IDEzLjUsMjIuOCBMMTUuNSwyMi44IEMxNS43NzYxNDI0LDIyLjggMTYsMjIuNTc2MTQyNCAxNiwyMi4zIEMxNiwyMi4wMjM4NTc2IDE2LjIyMzg1NzYsMjEuOCAxNi41LDIxLjggTDE3LDIxLjggQzE3LjI3NjE0MjQsMjEuOCAxNy41LDIyLjAyMzg1NzYgMTcuNSwyMi4zIEwxNy41LDIyLjU5IEMxNy40OTgwMzM5LDIyLjcyNTU4NTggMTcuNTUyMzQxNiwyMi44NTU5MjQ0IDE3LjY1LDIyLjk1IEwxOC4xNSwyMy40NSBDMTguMzQwNTcxNCwyMy42NDQ0MjE4IDE4LjM0MDU3MTQsMjMuOTU1NTc4MiAxOC4xNSwyNC4xNSBMMTYuNjQsMjUuNjUgQzE2LjU0OTcxOTcsMjUuNzQ3MTM4MyAxNi40MjI2MDM5LDI1LjgwMTYxNjUgMTYuMjksMjUuOCBMMTIuNzEsMjUuOCBDMTIuNTc3Mzk2MSwyNS44MDE2MTY1IDEyLjQ1MDI4MDMsMjUuNzQ3MTM4MyAxMi4zNiwyNS42NSBMMTAuODUsMjQuMTUgQzEwLjY1OTQyODYsMjMuOTU1NTc4MiAxMC42NTk0Mjg2LDIzLjY0NDQyMTggMTAuODUsMjMuNDUgWiIgaWQ9IlNoYXBlIiBmaWxsPSIjN0M4N0E1IiBvcGFjaXR5PSIwLjUiPjwvcGF0aD4KICAgICAgICAgICAgPHBhdGggZD0iTTIxLjUsMjcuNSBMMjYuNSwyNy41IEwyNi41LDMxLjUgQzI2LjUsMzIuMDUyMjg0NyAyNi4wNTIyODQ3LDMyLjUgMjUuNSwzMi41IEwyMS41LDMyLjUgTDIxLjUsMjcuNSBaIiBpZD0iU2hhcGUiIHN0cm9rZT0iI0NDNEMyMyIgZmlsbD0iI0YxNUEyOSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=";

/***/ }),

/***/ "./src/lib/libraries/extensions/ev3/ev3.png":
/*!**************************************************!*\
  !*** ./src/lib/libraries/extensions/ev3/ev3.png ***!
  \**************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/ev3.418b2c6093a9ab9daa41.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/gdxfor/gdxfor-illustration.svg":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/extensions/gdxfor/gdxfor-illustration.svg ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzYiIGhlaWdodD0iMTMzIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIgMikiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PGcgZmlsbD0iIzQxNDc1NyIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2U9IiM0MTQ3NTciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQyIDB2M0gzMFYwaDQuNXYxLjVoM1Ywek0zNC41IDNoM3Y2aC0zek0zNC41IDNIMzNsLjguOC0uOC43LjguOC0uOC43aDEuNXpNMzQuNSA2SDMzbC44LjgtLjguNy44LjgtLjguN2gxLjV6Ii8+PHBhdGggZD0iTTM3LjUgMi4zSDM5bC0uOC43LjguOC0uOC43LjguOGgtMS41ek0zNy41IDUuM0gzOWwtLjguNy44LjgtLjguNy44LjgtLjguN2gtLjd6TTM0LjUgM2gzdjZoLTN6TTM0LjUgM0gzM2wuOC44LS44LjcuOC44LS44LjdoMS41ek0zNC41IDZIMzNsLjguOC0uOC43LjguOC0uOC43aDEuNXoiLz48cGF0aCBkPSJNMzcuNSAyLjNIMzlsLS44LjcuOC44LS44LjcuOC44aC0xLjV6TTM3LjUgNS4zSDM5bC0uOC43LjguOC0uOC43LjguOC0uOC43aC0uN3oiLz48L2c+PGcgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0zNiAxMjlhNy41IDcuNSAwIDAgMS03LjUtNy41YzAtLjguNy0xLjUgMS41LTEuNXMxLjUuNyAxLjUgMS41YTQuNSA0LjUgMCAwIDAgOSAwdi0uNWMwLTEuMi0uNS0yLjQtMS4zLTMuMmwtMi41LTIuNWE3LjQgNy40IDAgMCAxLTIuMi01LjN2LTMuNWMwLS44LjctMS41IDEuNS0xLjVzMS41LjcgMS41IDEuNXYzLjVjMCAxLjIuNSAyLjQgMS4zIDMuMmwyLjUgMi41YTcuNCA3LjQgMCAwIDEgMi4yIDUuM3YuNWMwIDQuMS0zLjQgNy41LTcuNSA3LjV6TTMxLjUgOTNoOXY4LjNoLTl6IiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNFNkU3RTgiLz48cGF0aCBzdHJva2U9IiMyMzFGMjAiIGZpbGw9IiMyMzFGMjAiIG9wYWNpdHk9Ii4xIiBkPSJNMzEuNSA5M2gyLjN2OC4zaC0yLjN6TTM4LjMgOTNoMi4zdjguM2gtMi4zeiIvPjxwYXRoIGQ9Ik00MiAxMDUuOHYxLjRjMCAuNS0uMy44LS44LjhIMzAuOGEuOC44IDAgMCAxLS43LS44di0xLjRjMC0uNS4zLS44LjgtLjhoMWMuNyAwIDEuMi0uNSAxLjItMS4xIDAtLjYtLjUtMS4xLTEuMS0xLjFoLS40di0xLjVoOXYxLjVoLS40Yy0uNiAwLTEuMS41LTEuMSAxIDAgLjcuNSAxLjIgMS4xIDEuMmgxLjFjLjUgMCAuOC4zLjguOHoiIHN0cm9rZT0iIzdDODdBNSIgZmlsbD0iIzg1OTJBRiIvPjxwYXRoIGQ9Ik0zMS45IDEwNWMuNiAwIDEuMS0uNSAxLjEtMS4xIDAtLjYtLjUtMS4xLTEuMS0xLjFoLS40IDktLjRjLS42IDAtMS4xLjUtMS4xIDEgMCAuNy41IDEuMiAxLjEgMS4ySDMyeiIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjN0M4N0E1Ii8+PC9nPjxwYXRoIGQ9Ik03MC41IDloLTY5Qy43IDkgMCA5LjcgMCAxMC41djg0YzAgLjguNyAxLjUgMS41IDEuNWg2OWMuOCAwIDEuNS0uNyAxLjUtMS41di04NGMwLS44LS43LTEuNS0xLjUtMS41ek0zOS45IDM5LjJhNC4yIDQuMiAwIDAgMS03LjggMGwtMi4zLTYuN2E2LjUgNi41IDAgMSAxIDEyLjQgMGwtMi4zIDYuN3oiIHN0cm9rZT0iIzdDODdBNSIgZmlsbD0iIzg1OTJBRiIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNNiAxNXY3NWg2MFYxNUg2em0zNCAyNC4yYTQuMiA0LjIgMCAwIDEtOCAwbC0yLjItNi43YTYuNSA2LjUgMCAxIDEgMTIuNCAwbC0yLjMgNi43eiIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjODU5MkFGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik05IDE4djY5aDU0VjE4SDl6bTI3IDZjNC40IDAgNy42IDQuMyA2LjIgOC41bC0yLjMgNi43YTQuMiA0LjIgMCAwIDEtNy44IDBsLTIuMy02LjdBNi41IDYuNSAwIDAgMSAzNiAyNHoiIHN0cm9rZT0iIzdDODdBNSIgZmlsbD0iIzVDQjFENiIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiM4NTkyQUYiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNNjMgODdIOVY2OWw1NC0xMnoiLz48cGF0aCBkPSJNNiAxNUwuNyA5LjdNNjYgMTVsNS4zLTUuM00uOCA5NS4zTDYgOTBNNzEuMyA5NS4zTDY2IDkwTTE1IDkxLjVWOTNNNTcgOTEuNVY5M00xNSAxMnYxLjVNNTcgMTJ2MS41TTY5IDI3aC0xLjVNNjkgODFoLTEuNU00LjUgMjdIM000LjUgODFIMyIgc3Ryb2tlPSIjN0M4N0E1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48Y2lyY2xlIGZpbGw9IiNGRkJGMDAiIGZpbGwtcnVsZT0ibm9uemVybyIgY3g9IjM2IiBjeT0iNTIuNSIgcj0iNC41Ii8+PGNpcmNsZSBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiM4NTkyQUYiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjeD0iMjUuNSIgY3k9IjUyLjUiIHI9IjEuNSIvPjxjaXJjbGUgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjODU5MkFGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY3g9IjQ2LjUiIGN5PSI1Mi41IiByPSIxLjUiLz48cGF0aCBkPSJNNDYuNSA3NWgtMjFjLS44IDAtMS41LS43LTEuNS0xLjVzLjctMS41IDEuNS0xLjVoMjFjLjggMCAxLjUuNyAxLjUgMS41cy0uNyAxLjUtMS41IDEuNXpNNTIuNSA4MWgtMzNjLS44IDAtMS41LS43LTEuNS0xLjVzLjctMS41IDEuNS0xLjVoMzNjLjggMCAxLjUuNyAxLjUgMS41cy0uNyAxLjUtMS41IDEuNXoiIGZpbGw9IiNGRkJGMDAiIGZpbGwtcnVsZT0ibm9uemVybyIvPjxwYXRoIGQ9Ik0xLjMgOTQuN0w2IDkwaDYwVjE1bDQuNy00LjdhLjguOCAwIDAgMSAxLjMuNXY4My43YzAgLjgtLjcgMS41LTEuNSAxLjVIMS44Yy0uNyAwLTEtLjgtLjUtMS4zeiIgc3Ryb2tlPSIjMjMxRjIwIiBmaWxsPSIjMjMxRjIwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIG9wYWNpdHk9Ii4xIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48L2c+PC9zdmc+";

/***/ }),

/***/ "./src/lib/libraries/extensions/gdxfor/gdxfor-small.svg":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/extensions/gdxfor/gdxfor-small.svg ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOCAuNSkiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTEyIDM5YTMgMyAwIDAgMS0zLTNjMC0uNi40LTEgMS0xIC41IDAgMSAuNCAxIDFhMSAxIDAgMSAwIDIgMHYtLjJhMSAxIDAgMCAwLS4zLS43bC0uOC0uOGEzIDMgMCAwIDEtMS0yLjFWMzBjMC0uNi41LTEgMS0xIC42IDAgMSAuNCAxIDF2Mi4ybC40LjcuOC44Yy42LjYuOSAxLjMuOSAyLjF2LjJhMyAzIDAgMCAxLTMgM3oiIHN0cm9rZS1vcGFjaXR5PSIuMSIgc3Ryb2tlPSIjMDAwIiBmaWxsPSIjRTZFN0U4Ii8+PHBhdGggZD0iTTIzLjcuM0ExIDEgMCAwIDAgMjMgMEgxYTEgMSAwIDAgMC0uNy4zQTEgMSAwIDAgMCAwIDF2MjZjMCAuMy4xLjUuMy43LjIuMi40LjMuNy4zaDIyYy4zIDAgLjUtLjEuNy0uMy4yLS4yLjMtLjQuMy0uN1YxYTEgMSAwIDAgMC0uMy0uN3pNMTIgNGMyIDAgMy4zIDIgMi42IDMuOEwxMy4zIDExYTEuNCAxLjQgMCAwIDEtMi43IDBMOS41IDcuN2wtLjItMUM5LjIgNS40IDEwLjQgNCAxMiA0eiIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjODU5MkFGIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik0yIDJ2MjRoMjBWMkgyem0xMCAyYzIgMCAzLjMgMiAyLjYgMy44TDEzLjMgMTFhMS40IDEuNCAwIDAgMS0yLjcgMEw5LjUgNy43bC0uMi0xQzkuMiA1LjQgMTAuNCA0IDEyIDR6IiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiM1Q0IxRDYiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjODU5MkFGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGQ9Ik0yMiAyNkgydi02bDIwLTR6Ii8+PHBhdGggZD0iTS4zIDI3LjdMMiAyNk0uMy4zTDIgMk0yMiAyTDIzLjcuM00yMy43IDI3LjdMMjIgMjYiIHN0cm9rZT0iIzdDODdBNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PGNpcmNsZSBmaWxsPSIjRkZCRjAwIiBjeD0iMTIiIGN5PSIxNC44IiByPSIxLjIiLz48cGF0aCBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNFNkU3RTgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTEwIDI4aDR2NGgtNHoiLz48cGF0aCBkPSJNMTUuNSAyMmgtN2EuNS41IDAgMCAxLS41LS41YzAtLjMuMi0uNS41LS41aDdjLjMgMCAuNS4yLjUuNXMtLjIuNS0uNS41ek0xNy41IDI0aC0xMWEuNS41IDAgMCAxLS41LS41YzAtLjMuMi0uNS41LS41aDExYy4zIDAgLjUuMi41LjVzLS4yLjUtLjUuNXoiIGZpbGw9IiNGRkJGMDAiLz48L2c+PC9zdmc+";

/***/ }),

/***/ "./src/lib/libraries/extensions/gdxfor/gdxfor.png":
/*!********************************************************!*\
  !*** ./src/lib/libraries/extensions/gdxfor/gdxfor.png ***!
  \********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/gdxfor.03ca595a957a7e134daf.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/makeymakey/makeymakey-small.svg":
/*!**********************************************************************!*\
  !*** ./src/lib/libraries/extensions/makeymakey/makeymakey-small.svg ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHN0eWxlPi5zdDJ7ZmlsbDpyZWR9LnN0M3tmaWxsOiNlMGUwZTB9LnN0NHtmaWxsOm5vbmU7c3Ryb2tlOiM2NjY7c3Ryb2tlLXdpZHRoOi41O3N0cm9rZS1taXRlcmxpbWl0OjEwfTwvc3R5bGU+PHBhdGggZD0iTTM1IDI4SDVhMSAxIDAgMCAxLTEtMVYxMmMwLS42LjQtMSAxLTFoMzBjLjUgMCAxIC40IDEgMXYxNWMwIC41LS41IDEtMSAxeiIgZmlsbD0iI2ZmZiIgaWQ9IkxheWVyXzYiLz48ZyBpZD0iTGF5ZXJfNCI+PHBhdGggY2xhc3M9InN0MiIgZD0iTTQgMjVoMzJ2Mi43SDR6TTEzIDI0aC0yLjJhMSAxIDAgMCAxLTEtMXYtOS43YzAtLjYuNC0xIDEtMUgxM2MuNiAwIDEgLjQgMSAxVjIzYzAgLjYtLjUgMS0xIDF6Ii8+PHBhdGggY2xhc3M9InN0MiIgZD0iTTYuMSAxOS4zdi0yLjJjMC0uNS40LTEgMS0xaDkuN2MuNSAwIDEgLjUgMSAxdjIuMmMwIC41LS41IDEtMSAxSDcuMWExIDEgMCAwIDEtMS0xeiIvPjxjaXJjbGUgY2xhc3M9InN0MiIgY3g9IjIyLjgiIGN5PSIxOC4yIiByPSIzLjQiLz48Y2lyY2xlIGNsYXNzPSJzdDIiIGN4PSIzMC42IiBjeT0iMTguMiIgcj0iMy40Ii8+PHBhdGggY2xhc3M9InN0MiIgZD0iTTQuMiAyN2gzMS45di43SDQuMnoiLz48L2c+PGcgaWQ9IkxheWVyXzUiPjxjaXJjbGUgY2xhc3M9InN0MyIgY3g9IjIyLjgiIGN5PSIxOC4yIiByPSIyLjMiLz48Y2lyY2xlIGNsYXNzPSJzdDMiIGN4PSIzMC42IiBjeT0iMTguMiIgcj0iMi4zIi8+PHBhdGggY2xhc3M9InN0MyIgZD0iTTEyLjUgMjIuOWgtMS4yYy0uMyAwLS41LS4yLS41LS41VjE0YzAtLjMuMi0uNS41LS41aDEuMmMuMyAwIC41LjIuNS41djguNGMwIC4zLS4yLjUtLjUuNXoiLz48cGF0aCBjbGFzcz0ic3QzIiBkPSJNNy4yIDE4Ljd2LTEuMmMwLS4zLjItLjUuNS0uNWg4LjRjLjMgMCAuNS4yLjUuNXYxLjJjMCAuMy0uMi41LS41LjVINy43Yy0uMyAwLS41LS4yLS41LS41ek00IDI2aDMydjJINHoiLz48L2c+PGcgaWQ9IkxheWVyXzMiPjxwYXRoIGNsYXNzPSJzdDQiIGQ9Ik0zNS4yIDI3LjlINC44YTEgMSAwIDAgMS0xLTFWMTIuMWMwLS42LjUtMSAxLTFoMzAuNWMuNSAwIDEgLjQgMSAxVjI3YTEgMSAwIDAgMS0xLjEuOXoiLz48cGF0aCBjbGFzcz0ic3Q0IiBkPSJNMzUuMiAyNy45SDQuOGExIDEgMCAwIDEtMS0xVjEyLjFjMC0uNi41LTEgMS0xaDMwLjVjLjUgMCAxIC40IDEgMVYyN2ExIDEgMCAwIDEtMS4xLjl6Ii8+PC9nPjwvc3ZnPg==";

/***/ }),

/***/ "./src/lib/libraries/extensions/makeymakey/makeymakey.png":
/*!****************************************************************!*\
  !*** ./src/lib/libraries/extensions/makeymakey/makeymakey.png ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/makeymakey.d93b3fbb26a6c63230cf.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/microbit/microbit-illustration.svg":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/extensions/microbit/microbit-illustration.svg ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/microbit-illustration.d1f14e4e1372d8f9c090.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/music/music-small.svg":
/*!************************************************************!*\
  !*** ./src/lib/libraries/extensions/music/music-small.svg ***!
  \************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PHRpdGxlPm11c2ljLWJsb2NrLWljb248L3RpdGxlPjxkZWZzPjxwYXRoIGQ9Ik0zMi4xOCAyNS44NzRDMzIuNjM2IDI4LjE1NyAzMC41MTIgMzAgMjcuNDMzIDMwYy0zLjA3IDAtNS45MjMtMS44NDMtNi4zNzItNC4xMjYtLjQ1OC0yLjI4NSAxLjY2NS00LjEzNiA0Ljc0My00LjEzNi42NDcgMCAxLjI4My4wODQgMS44OS4yMzQuMzM4LjA4Ni42MzcuMTguOTM4LjMwMi44Ny0uMDItLjEwNC0yLjI5NC0xLjgzNS0xMi4yMy0yLjEzNC0xMi4zMDIgMy4wNi0xLjg3IDguNzY4LTIuNzUyIDUuNzA4LS44ODUuMDc2IDQuODItMy42NSAzLjg0NC0zLjcyNC0uOTg3LTQuNjUtNy4xNTMuMjYzIDE0LjczOHptLTE2Ljk5OCA1Ljk5QzE1LjYzIDM0LjE0OCAxMy41MDcgMzYgMTAuNDQgMzZjLTMuMDcgMC01LjkyMi0xLjg1Mi02LjM4LTQuMTM2LS40NDgtMi4yODQgMS42NzQtNC4xMzUgNC43NS00LjEzNSAxLjAwMyAwIDEuOTc1LjE5NiAyLjg1NS41NDMuODIyLS4wNTUtLjE1LTIuMzc3LTEuODYyLTEyLjIyOC0yLjEzMy0xMi4zMDMgMy4wNi0xLjg3IDguNzY0LTIuNzUzIDUuNzA2LS44OTQuMDc2IDQuODItMy42NDggMy44MzQtMy43MjQtLjk4Ny00LjY1LTcuMTUyLjI2MiAxNC43Mzh6IiBpZD0iYSIvPjwvZGVmcz48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjx1c2UgZmlsbD0iI0ZGRiIgeGxpbms6aHJlZj0iI2EiLz48cGF0aCBzdHJva2Utb3BhY2l0eT0iLjEiIHN0cm9rZT0iIzAwMCIgZD0iTTI4LjQ1NiAyMS42NzVjLS4wMS0uMzEyLS4wODctLjgyNS0uMjU2LTEuNzAyLS4wOTYtLjQ5NS0uNjEyLTMuMDIyLS43NTMtMy43My0uMzk1LTEuOTgtLjc2LTMuOTItMS4xNDItNi4xMTMtLjczMi00LjIyMy0uNjkzLTYuMDUuMzQ0LTYuNTI3LjUtLjIzIDEuMDYtLjA4IDEuODQuMzUuNDE0LjIyNyAyLjE4MiAxLjM2NSAyLjA3IDEuMjk2IDEuOTk0IDEuMjQyIDMuNDY0IDEuNzc0IDQuOTMgMS41NDggMS41MjYtLjIzNyAyLjUwNC0uMDYgMi44NzYuNjE4LjM0OC42MzUuMDE1IDEuNDE2LS43MyAyLjE4LTEuNDcyIDEuNTE2LTMuOTc1IDIuNTE0LTUuODQ4IDIuMDIzLS44MjItLjIyLTEuMjM4LS40NjUtMi4zOC0xLjI2N2wtLjA5NS0uMDY2Yy4wNDcuNTkzLjI2NCAxLjc0LjcxNyAzLjgwMy4yOTQgMS4zMzYgMi4wOCA5LjE4NyAyLjYzNyAxMS42NzRsLjAwMi4wMTJjLjUyOCAyLjYzNy0xLjg3MyA0LjcyNC01LjIzNiA0LjcyNC0zLjI5IDAtNi4zNjMtMS45ODgtNi44NjItNC41MjgtLjUzLTIuNjQgMS44NzMtNC43MzQgNS4yMzMtNC43MzQuNjcyIDAgMS4zNDcuMDg1IDIuMDE0LjI1LjIyNy4wNTcuNDM2LjExOC42MzYuMTg3em0tMTYuOTk2IDUuOTljLS4wMS0uMzE4LS4wOS0uODM4LS4yNjYtMS43MzctLjA5LS40Ni0uNTk1LTIuOTM3LS43NTMtMy43MjctLjM5LTEuOTYtLjc1LTMuODktMS4xMy02LjA3LS43MzItNC4yMjMtLjY5Mi02LjA1LjM0NC02LjUyNi41MDItLjIzIDEuMDYtLjA4MiAxLjg0LjM1LjQxNS4yMjcgMi4xODIgMS4zNjQgMi4wNyAxLjI5NSAxLjk5MyAxLjI0MiAzLjQ2MiAxLjc3NCA0LjkyNiAxLjU0OCAxLjUyNS0uMjQgMi41MDQtLjA2NCAyLjg3Ni42MTQuMzQ4LjYzNS4wMTUgMS40MTUtLjcyOCAyLjE4LTEuNDc0IDEuNTE3LTMuOTc3IDIuNTEzLTUuODQ3IDIuMDE3LS44Mi0uMjItMS4yMzYtLjQ2NC0yLjM3OC0xLjI2N2wtLjA5NS0uMDY1Yy4wNDcuNTkzLjI2NCAxLjc0LjcxNyAzLjgwMi4yOTQgMS4zMzcgMi4wNzggOS4xOSAyLjYzNiAxMS42NzVsLjAwMy4wMTNjLjUxNyAyLjYzOC0xLjg4NCA0LjczMi01LjIzNCA0LjczMi0zLjI4NyAwLTYuMzYtMS45OTMtNi44Ny00LjU0LS41Mi0yLjY0IDEuODg0LTQuNzMgNS4yNC00LjczLjkwNSAwIDEuODAzLjE1IDIuNjUuNDM2eiIvPjwvZz48L3N2Zz4=";

/***/ }),

/***/ "./src/lib/libraries/extensions/music/music.png":
/*!******************************************************!*\
  !*** ./src/lib/libraries/extensions/music/music.png ***!
  \******************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/music.e6f72b57b0d9ac6966cf.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/pen/pen-small.svg":
/*!********************************************************!*\
  !*** ./src/lib/libraries/extensions/pen/pen-small.svg ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+cGVuLWljb248L3RpdGxlPjxnIHN0cm9rZT0iIzU3NUU3NSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik04Ljc1MyAzNC42MDJsLTQuMjUgMS43OCAxLjc4My00LjIzN2MxLjIxOC0yLjg5MiAyLjkwNy01LjQyMyA1LjAzLTcuNTM4TDMxLjA2NiA0LjkzYy44NDYtLjg0MiAyLjY1LS40MSA0LjAzMi45NjcgMS4zOCAxLjM3NSAxLjgxNiAzLjE3My45NyA0LjAxNUwxNi4zMTggMjkuNTljLTIuMTIzIDIuMTE2LTQuNjY0IDMuOC03LjU2NSA1LjAxMiIgZmlsbD0iI0ZGRiIvPjxwYXRoIGQ9Ik0yOS40MSA2LjExcy00LjQ1LTIuMzc4LTguMjAyIDUuNzcyYy0xLjczNCAzLjc2Ni00LjM1IDEuNTQ2LTQuMzUgMS41NDYiLz48cGF0aCBkPSJNMzYuNDIgOC44MjVjMCAuNDYzLS4xNC44NzMtLjQzMiAxLjE2NGwtOS4zMzUgOS4zYy4yODItLjI5LjQxLS42NjguNDEtMS4xMiAwLS44NzQtLjUwNy0xLjk2My0xLjQwNi0yLjg2OC0xLjM2Mi0xLjM1OC0zLjE0Ny0xLjgtNC4wMDItLjk5TDMwLjk5IDUuMDFjLjg0NC0uODQgMi42NS0uNDEgNC4wMzUuOTYuODk4LjkwNCAxLjM5NiAxLjk4MiAxLjM5NiAyLjg1NU0xMC41MTUgMzMuNzc0Yy0uNTczLjMwMi0xLjE1Ny41Ny0xLjc2NC44M0w0LjUgMzYuMzgybDEuNzg2LTQuMjM1Yy4yNTgtLjYwNC41My0xLjE4Ni44MzMtMS43NTcuNjkuMTgzIDEuNDQ4LjYyNSAyLjEwOCAxLjI4Mi42Ni42NTggMS4xMDIgMS40MTIgMS4yODcgMi4xMDIiIGZpbGw9IiM0Qzk3RkYiLz48cGF0aCBkPSJNMzYuNDk4IDguNzQ4YzAgLjQ2NC0uMTQuODc0LS40MzMgMS4xNjVsLTE5Ljc0MiAxOS42OGMtMi4xMyAyLjExLTQuNjczIDMuNzkzLTcuNTcyIDUuMDFMNC41IDM2LjM4bC45NzQtMi4zMTYgMS45MjUtLjgwOGMyLjg5OC0xLjIxOCA1LjQ0LTIuOSA3LjU3LTUuMDFsMTkuNzQzLTE5LjY4Yy4yOTItLjI5Mi40MzItLjcwMi40MzItMS4xNjUgMC0uNjQ2LS4yNy0xLjQtLjc4LTIuMTIyLjI1LjE3Mi41LjM3Ny43MzcuNjE0Ljg5OC45MDUgMS4zOTYgMS45ODMgMS4zOTYgMi44NTYiIGZpbGw9IiM1NzVFNzUiIG9wYWNpdHk9Ii4xNSIvPjxwYXRoIGQ9Ik0xOC40NSAxMi44M2MwIC41LS40MDQuOTA1LS45MDQuOTA1cy0uOTA1LS40MDUtLjkwNS0uOTA0YzAtLjUuNDA3LS45MDMuOTA2LS45MDMuNSAwIC45MDQuNDA0LjkwNC45MDR6IiBmaWxsPSIjNTc1RTc1Ii8+PC9nPjwvc3ZnPg==";

/***/ }),

/***/ "./src/lib/libraries/extensions/pen/pen.png":
/*!**************************************************!*\
  !*** ./src/lib/libraries/extensions/pen/pen.png ***!
  \**************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/pen.a7fa73e1f7b8e8e6acfb.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/sardu-block-load-extension.svg":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/extensions/sardu-block-load-extension.svg ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PCEtLSBDb3B5cmlnaHQgKGMpIDIwMjYgRGF2aWRlIENvc3RhIDxkYXZpZGVAc2FyZHUucHJvPi4gT3V0bGluZSBmb2xsb3dzIHRoZSBleGlzdGluZyBzdGFydHVwIGJsb2NrLiAtLT4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMjAgMTYwIj4KICA8cmVjdCB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE2MCIgZmlsbD0iI2YzZjdmYiIvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY4LjgyODcwNDgzMzk4NDM4IDM2KSI+CiAgICA8cGF0aCBkPSJtIDAsMCBjIDI1LC0yMiA3MSwtMjIgOTYsMCBIIDE3OC4zNDI1OTAzMzIwMzEyNSBhIDQsNCAwIDAsMSA0LDQgdiA0MCBhIDQsNCAwIDAsMSAtNCw0IEggNjQgYyAtMiwwIC0zLDEgLTQsMiBsIC00LDQgYyAtMSwxIC0yLDIgLTQsMiBoIC0xMiBjIC0yLDAgLTMsLTEgLTQsLTIgbCAtNCwtNCBjIC0xLC0xIC0yLC0yIC00LC0yIGggLTggYSA0LDQgMCAwLDAgLTQsNCB2IDE2IGEgNCw0IDAgMCwwIDQsNCBoIDggYyAyLDAgMywxIDQsMiBsIDQsNCBjIDEsMSAyLDIgNCwyIGggMTIgYyAyLDAgMywtMSA0LC0yIGwgNCwtNCBjIDEsLTEgMiwtMiA0LC0yIEggMTc4LjM0MjU5MDMzMjAzMTI1IGEgNCw0IDAgMCwxIDQsNCB2IDI0IGEgNCw0IDAgMCwxIC00LDQgSCA0IGEgNCw0IDAgMCwxIC00LC00IHoiIGZpbGw9IiMwMDMzNjYiIHN0cm9rZT0iIzAwMjk1MiIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICAgIDxwYXRoIGQ9Ik0yOCAyNWg2NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQ0NDQzY2IiBzdHJva2Utd2lkdGg9IjQuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CiAgICA8cGF0aCBkPSJNMTMyIDI0aDE2bS04LTh2MTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0NDQ0M2NiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KICA8L2c+Cjwvc3ZnPgo=";

/***/ }),

/***/ "./src/lib/libraries/extensions/text2speech/text2speech-small.svg":
/*!************************************************************************!*\
  !*** ./src/lib/libraries/extensions/text2speech/text2speech-small.svg ***!
  \************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1RleHQtdG8tU3BlZWNoLUJsb2NrPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGcgaWQ9IkV4dGVuc2lvbnMvU29mdHdhcmUvVGV4dC10by1TcGVlY2gtQmxvY2siIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS1vcGFjaXR5PSIwLjE1Ij4KICAgICAgICA8ZyBpZD0idGV4dDJzcGVlY2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQuMDAwMDAwLCA0LjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSIjMDAwMDAwIj4KICAgICAgICAgICAgPHBhdGggZD0iTTExLjUsMTcuNjY5MzQzNSBDMTEuNSwxNi42NTM5MjY5IDEwLjAwNjAxNDUsMTYuMDg0NDI3NCA5LjExMjU2MDI0LDE2Ljg4ODMgTDYuNDEyNTYwMjQsMTkuMDUwNzE0IEM1LjM5MzQ2NzU1LDE5Ljg2Njg5OTQgNC4wNzQ5NzM1MSwyMC4zMzE3NTc1IDIuNywyMC4zMzE3NTc1IEwyLjMsMjAuMzMxNzU3NSBDMS4yNjUxOTIzMywyMC4zMzE3NTc1IDAuNSwyMS4wMjEyMDAzIDAuNSwyMS45MDQwNzEgTDAuNSwyNi4xMzg3OTg2IEMwLjUsMjcuMDIxNjY5MyAxLjI2NTE5MjMzLDI3LjcxMTExMiAyLjMsMjcuNzExMTEyIEwyLjcsMjcuNzExMTEyIEM0LjE1NzU1NjgyLDI3LjcxMTExMiA1LjQ1MzcyMzIyLDI4LjEzMzUyNzEgNi41MTk3MjA5OCwyOC45OTggTDkuMTE4NDAyOTMsMzEuMTU5MzIxNiBDMTAuMDI2MTg1NSwzMS45MDkwNzkzIDExLjUsMzEuMzQ3MjY4OSAxMS41LDMwLjI4MzQyNTUgTDExLjUsMTcuNjY5MzQzNSBaIiBpZD0ic3BlYWtlciIgZmlsbD0iIzRENEQ0RCI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMjEuNjQzNjA2NiwxNi41IEMxOS45NzcwMDk5LDE4LjQzNzAyMzQgMTcuMTA1MDI3NSwxOS45Mjg1NzE0IDE1LjY2NjY2NjcsMTkuOTI4NTcxNCBDMTUuNTEyNjM5NywxOS45Mjg1NzE0IDE1LjMxNjYyOTIsMTkuODk1OTAzIDE1LjEwOTcyNjUsMTkuNzkyNDUxNyBDMTQuNzM3NjAzOSwxOS42MDYzOTA0IDE0LjUsMTkuMjQ5OTg0NiAxNC41LDE4Ljc2MTkwNDggQzE0LjUsMTguNjU2ODA0MSAxNC41MTcwNTU1LDE4LjU1NDUwNzYgMTQuNTQ5NDQ2NywxOC40NTQwODQ0IEMxNC42MjU3NTQ1LDE4LjIxNzUwNjMgMTUuMTczNTcyMSwxNy40Njc1MzEgMTUuMjc3MjA3MSwxNy4yODA5ODgxIEMxNS41NDYzNTI2LDE2Ljc5NjUyNjEgMTUuNzM5MDI1LDE2LjIwNjM1NjEgMTUuODQzMjg5MSwxNS40MTYwMDM0IEMxMy4xODk3MDA1LDEzLjkyNjgzNjkgMTEuNSwxMS4xMTM5NjY4IDExLjUsOCBDMTEuNSwzLjMwNTU3OTYzIDE1LjMwNTU3OTYsLTAuNSAyMCwtMC41IEwyNCwtMC41IEMyOC42OTQ0MjA0LC0wLjUgMzIuNSwzLjMwNTU3OTYzIDMyLjUsOCBDMzIuNSwxMi42OTQ0MjA0IDI4LjY5NDQyMDQsMTYuNSAyNCwxNi41IEwyMS42NDM2MDY2LDE2LjUgWiIgaWQ9InNwZWVjaCIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/lib/libraries/extensions/text2speech/text2speech.png":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/extensions/text2speech/text2speech.png ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/text2speech.0ab67d44ea028509ccae.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/translate/translate-small.png":
/*!********************************************************************!*\
  !*** ./src/lib/libraries/extensions/translate/translate-small.png ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAACXBIWXMAABYlAAAWJQFJUiTwAAAN+UlEQVR4Ae1ce2xT1xn/Tkhq4hqHJKRLDAlQGI+GUfFc14HaLmxuGd0ab93GgK6Vmm01y9BUsaU0RfyRFTakaRHq3So6jVapWEUxa9dRuU8x6IAGCoO6wa1KXiSQOE9jkjivO/2u7yWOuff6XvvekFb5SUdx7ON7v/vz9zrnO+cwnudpAokjZYK75DBBYJKYIDBJTBCYJCYITBJfOgIZYzbGWA5jLJ8xNm/z5s334a/4P1omYyzNsPt9WdIYxhiUId/j8azPz89fY7VaF6ampjqi+4TD4Qvd3d0f7t+/fx/HcTVE1M7z/EBS99VDoCikTWzWMdTgYSLqIaIQGs/zwzKyOaqrq1+aOnVqUUZGBqWnp5PFYqG0tDQaHh6mvr4+GhwcpFAoJLSenp4P9+7dW8Zx3Fme5zsTFSxVa0eovtPpnL1ly5YfzJgxw2WxWBYketNEAO25dOmSp7Ky8iBjrFbmoW12u70oOzubMjMzR32QkpJCVqtVeG2322lgYIACgcDK0tLS1+6+++4yxpiH5/krCQkGDYzXiCi3qqrKXVNTE7x48SLf0dHB9/X18WMF3Av3xL0hA2SBTNFyE9E8v9/PX758WbNUuCa+4/F4ymKvp7XF1UDGWK7H43m0sLBwZ05Ozg2/7lgApoiGe3d2dk5ZsWLFcx6Px84Y2xelOcHW1taXiOiRcDgsaJ2gljab0GDKscD1Jk2ahHd3ejwePOtenufb9TySKoEw26qqKhfIy83NFdT/ZiP6oauqqoKMsf2iObeuXr26vKKiwpOVlTXFbrfb8/LyFubk5KyBu1H68aVnGh4e3uZ2u08yxo7pCixKqgrX4XQ6l8JkoOrjDZAJskFGyBolt0UMcGhgJ19yP2rm3dDQwJ85c+akXlNWI9B++PDh38PvjFdANsgIWVUfksheUVHxfZDY3d0t+zT9/f2CP3S73feJWYZFC4FqJmxDtJ06daphRnuiluhrDqJbLcZcD7JBRiJ6Dj5Qrg9jDHfLhlm3tbUdslgsj8i5IvhI+MpNmzaVLlq0yCN+9wMiCvA8H1KSQY1AK3yHFP6ThfcTouePEaVNItrzI6LbpiR/TcgmplOyQmLE4XQ6C3fv3v0y+iEQIbggjZELKiB2+vTpxXl5ecUIRD6fr/nQoUNuxtjbPM/3yN1DLREWPsNNjUBNC9HgMFEKI2q5asglo2VTeo7sioqKP6anpwtBZObMmZSfny9LHokRG5+jn8PhoFtuucVRXFzMQdmVZPiyTyakIblGBqE3/QKZIBLDQafTmavUT/NIRA3XwkSlB4jaFD3FCPqHiJ5+Xb3PNBvRnoeN85UYyiUCmDHg9XoVn8wQDTxRR9RxjQjxLl4DgfH64Fq4pgEY6OjoONTe3q6bRPTH9zBmFsfgsjBEA4vmE/kuE30eiPzfN0B0WYyJGelEWQpx6FJXhNC0FKIcG9Fk0TUVZEWuaQBad+zYUbF79+6FjY2NC+DfpBGKGkBeY2MjBYPBC2VlZU9g1sZUAoFf3zvyGia9/u8RbRrmiSofvrG/1IeEaEn0/E+NkmQEmLVhjPmIaAMisRYSo8nbunXrBq/X6+N5PqzU35QgAt8177bI655+ovPNN/Z50xeJyIyIlswwQ4oI8PAgAWSAFJCjZM56ySMzo/DP7iJKTSEaGibi/jP6M2jfwbNEQzzRpBSin68yS4oItJCYCHlkJoEYcWSKvu9KkOjwxyOf7T9F1DsQ0b6CTGOS6niQIxEJNSVBHhnpA+Xwm28RPfOvSAL9t+NEy2cShcJEr5+P+EcQ+PT9ZkowGiBF8olIsMPhcBFmrnt7e4Voi4Chhzwym0BoYWFexAcODBGVvUbU3RshbxIjWrdobLQvGhKJXq+3xO12z1q3bt2aN9544x2O45A4Neshj8wmENjmJHr8ZaJQ/0iizcRk+fFvmn13eYgk1TLGWjiOwxQWKY1148H0oRwiMohiUYky8Oz3zL5zfIA0qSV6DdM18NWPiF4+FXnNogh84h9EW9cQ3TV7pC+ceVTVTNPooa5OGLLMYkgmE0fcqp8STCPwYhvRn94jauqKBBHJbOED4Q8xAtn1FtH8rxA9WUSUNthJiQy5Zs2aRX6/35usvBqqfrJQrAujmu/3+/3z5s3TJQgCxsEzRP9riuSAUsBYXhCJysCWVyP+EHkgiA0Hr9D9Xw3S/QuJJlvShIlSca4vASr0A5MG0Piuri68vnr69OmyjRs3aip1GqaByPNePRuZCMDwTSIuPY1oy32jTfWFDUQvniB67RzRta4rtDwvSN8tJBrnVT9ZGEIgpupf+C/RgGh90CpMEKwtJFq/XH5aCiOVb0zvpH+fipD3Baj6yUKNQIEOqLcWU4IPx9ANGue6k+iBQvX5PPi6lHD7dc0bD+RJgCxDQ0O0bNmyXU6n8wRjrFsxsKhUshznzp2r0VrSbAny/OcB7eU7VMdQBfuiV/3U8sAQohIcqxZgRHH7NO2/MlIVEitr4xVRVT+bkoiqBCKkIyp1dia8eEkRiHokVtbGK+JV/VQJhM17vd5ahPRAIICZCkMfU8r3xipVSQQaqn7qURjRB0u/ENIRleBYb0aaEQ+Btk4qfXLnqF7bn/oF3bFgjun3jjsWRh7kcrn2VVdXb25pablaW1uLXOl6xWo84LD36A1SHDl6akwk05QHgkTkQwjpsQsstSa/V65cGeUGMIbFMMwIyJFVfdpHj2zopVut6YbcQwmaZ2Ngzl6v9+zatWv/sHjx4u9UVlYKAzMUoOMB5HV1dV09cODAQ/NFOJ1OpxEPAKJ6evtueB/vnTrtM+IWqtA1nYXAwvM81GgAi3CUFi5KQKBobm4WyDt48OCm8vLy93me/xQNSmjEAxw5NqJ91vTJQpNQ/dE4I5AikwxWjuPWZGVlFWM9shLgI+vr6zHDcoHjuAdF8gwN5dd6eulUFEkrlhUKTQI+Q4AxE4lMqOasWrXqafg9uRREquiDvKamppe2bdv2kz179pwwmjyS8X3Lly4SWjSqT38s/2WDkMhkggUBJHbsCuIQndH6+/ubjxw58ju32/0eXKCeCUo9iDbfadMyr2sfzFjyi4ffOkZrnatNoi8xAoX1JjabrRhDnehZZBDn9/v3uFyuV+ItTEwWdQ3NVN9w+fpVViwdMV0QeeTYaeF1W1un0HdWgcNoEQQkYsJd27dvfxa+7dKlS9TQ0NBcV1d36OTJk5sLCwtXuVwujuf5WjPJIxnzvWf18uuvY834TZk80Sjo1kBxdPLp4sWLizBnKr4NewnqLQkmg1gCy575s+LVkOo8UWKOHAlV5cSAgGmadnG/WWCsyZPL/ZSAvmaNTHRroLho2xFdlGaMXRSDxZiQGJvf3bHgdtl+n1y4OOo70WZuFHQRCPKwaHvXrl1/sVqtK7EsYs6cOdsee+yxd8vLy3+Lir/ZJCKvi879Zhbk0fanfinb91dP7hSCCEXlhDnTjJ0M0WzCEnlYZ5eZmbly7ty5woLs2bNnYzxchPfxuaihpiE2r7tnlbJWRUdmMikn1ERgNHl2u33UIkUM5fA/3h8LEpHXRWPFskWKfWNNNva7RkDLZkNF8iTgf7yPFaDoh9VPZpnzvVEaZ7VOVjVJ5H4/fOjbRoswGnG2SIG8pSgu1dXV8UNDQ6pFGHyOfugv7mFT3C5FRHNRVBrLbbN6AdkgI2RNZK+cLvIkyJCYonB9XVW/mwHIBhkhayJVuWxEWyWzVYJkzjabbcGOHTvKUbBT6Kqr6nczANkgo9o2BzVWbEhVMGWllbzrF01JIXwPU16IMwrdTK36JQuxbHEVMiZEoNPpFKaaE62axSPd7KpfMoAskAmyQUa12STFKOz1egODg4PN9fX1Dqxb0TJ1LwG/HuYEg8Hgu5i9Ueo3Hqt+kB3k+Xy+p8QVWqrmoZbGtGOrJ3YrNjc3O6StonhAOTKx4h21D0xvYTYa6+0wOlHb5UMjBat9WMiDtShdXV1TvkjL21TPjcEpQJiB5jhOWM28ZMkSV0FBQTG2gsoBJU/MQp8/f/5tt9v9gZ5F20Yeq4LJXlhNPEjaRjELLEWz1eaYNR57AlWwYTs88iJsj5cDFgxhWz2218fbhq90ToN4zgF+obk4ykRvk7b2azn+JGabf754b9m0S3ceqPCAuTiYAQc0KAGCR53tIgklHQKh6RyCZFr0+QhNTU1x81f0OX78uMe0c2Ni0I7jknDiTzAYxNEiN3SA6VgsFmGV57lz50oDgcA7fr9f2ErQ0dFxlTH2ERE1mVUnwVwlY+z9lpaWB0tKSv4aDocXwOUo+VOkW6FQqJjjOI94gpG+FfsJmFk2TvqB6iudgCGZBzJ5aCsaRif4ztGjR19M9NfWKadl3bp1d+J+uG9bW5uiNra2tkojjpm675OgcLkSiXqGYjBvcWw5z2wC+RGf6uA4bqPP52v67LPPZImMGvPqliuhNdKxqUdvb+8UrJFRW6VAN2Epm+gmmhlj/ySiDzwez4/nz59f2tnZ6ZCOhEJqhvQFlUa1nFUJCS8ylxYcud3umpKSkl2hUGilJFRqaipNnjz5+hEjyLOwoa+7u1tKrk2t2MnIKmygYYzhBI5XqqqqHpgzZ84au93+dRwqgRQGlUaxzqMLSR/AKJ4Gme12uxeuX7/+0YyMjJWxORxGND09PTWNjY3vuFyu/UTUaFYQ0SizRcwOpIU0Q2JVUf8Pa6C/AZGZYuqSL+VkYh6H/3OQS46F7xvLNnGSeZKYOMU3SUwQmCQmCEwSEwQmiQkCkwER/R+aET3lwEIlXgAAAABJRU5ErkJggg==";

/***/ }),

/***/ "./src/lib/libraries/extensions/translate/translate.png":
/*!**************************************************************!*\
  !*** ./src/lib/libraries/extensions/translate/translate.png ***!
  \**************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/translate.d6f44dd7136e86d27730.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/videoSensing/video-sensing-small.svg":
/*!***************************************************************************!*\
  !*** ./src/lib/libraries/extensions/videoSensing/video-sensing-small.svg ***!
  \***************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUyLjIgKDY3MTQ1KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL1ZpZGVvLVNlbnNpbmctQmxvY2s8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iRXh0ZW5zaW9ucy9Tb2Z0d2FyZS9WaWRlby1TZW5zaW5nLUJsb2NrIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utb3BhY2l0eT0iMC4xNSI+CiAgICAgICAgPGcgaWQ9InZpZGVvLW1vdGlvbiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMC4wMDAwMDAsIDEwLjAwMDAwMCkiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSIjMDAwMDAwIj4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGN4PSIzMiIgY3k9IjE2IiByPSI0LjUiPjwvY2lyY2xlPgogICAgICAgICAgICA8Y2lyY2xlIGlkPSJPdmFsLUNvcHkiIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjeD0iMzIiIGN5PSIxMiIgcj0iNC41Ij48L2NpcmNsZT4KICAgICAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbC1Db3B5IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjc1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGN4PSIzMiIgY3k9IjgiIHI9IjQuNSI+PC9jaXJjbGU+CiAgICAgICAgICAgIDxjaXJjbGUgaWQ9Ik92YWwiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY3g9IjMyIiBjeT0iNCIgcj0iNC41Ij48L2NpcmNsZT4KICAgICAgICAgICAgPHBhdGggZD0iTTIyLjY3MTk0NzcsNC40MTk1NzY0OSBMMTYuNSw4LjQxOTkxMjk4IEwxNi41LDYuMSBDMTYuNSw0LjA4OTc2NDU0IDE0LjkzNzE4MDYsMi41IDEzLDIuNSBMNC4xLDIuNSBDMi4wNzYxNDIzNywyLjUgMC41LDQuMDc2MTQyMzcgMC41LDYuMSBMMC41LDE0IEMwLjUsMTUuOTI3Mzk4NyAyLjA4NDQ5ODM5LDE3LjUxMTg5NzEgNC4xLDE3LjYgTDEzLDE3LjYgQzE0LjkwMTY2MDIsMTcuNiAxNi41LDE1Ljk0NjU0NSAxNi41LDE0IEwxNi41LDExLjcxNjkwNDggTDIyLjc1NzI0NzksMTUuNDcxMjUzNSBMMjIuODUzNTUzNCwxNS41NDY0NDY2IEMyMi44NzM3ODg2LDE1LjU2NjY4MTggMjIuOTUxNTMxLDE1LjYgMjMsMTUuNiBDMjMuMjY2OTg2NSwxNS42IDIzLjUsMTUuMzgyNTIwNyAyMy41LDE1LjEgTDIzLjUsNC44IEMyMy41LDQuODM2NzY1MzggMjMuNDQzODA1OCw0LjcwNTY0NTYzIDIzLjM3MTI1MzUsNC41NTcyNDc4OCBDMjMuMjI1OTA1Niw0LjMxNTAwMTM5IDIyLjk0MTU5MzcsNC4yNTgxMzg5OSAyMi42NzE5NDc3LDQuNDE5NTc2NDkgWiIgaWQ9InZpZGVvXzM3XyIgZmlsbD0iIzRENEQ0RCI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+";

/***/ }),

/***/ "./src/lib/libraries/extensions/videoSensing/video-sensing.png":
/*!*********************************************************************!*\
  !*** ./src/lib/libraries/extensions/videoSensing/video-sensing.png ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/video-sensing.bd3bec8a8f45ebbf5e1d.png";

/***/ }),

/***/ "./src/lib/libraries/extensions/wedo2/wedo-button-illustration.svg":
/*!*************************************************************************!*\
  !*** ./src/lib/libraries/extensions/wedo2/wedo-button-illustration.svg ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/wedo-button-illustration.9c0ac6e5681567da6d6f.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/wedo2/wedo-illustration.svg":
/*!******************************************************************!*\
  !*** ./src/lib/libraries/extensions/wedo2/wedo-illustration.svg ***!
  \******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/wedo-illustration.831a9fd5f488f356a503.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/wedo2/wedo-small.svg":
/*!***********************************************************!*\
  !*** ./src/lib/libraries/extensions/wedo2/wedo-small.svg ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/wedo-small.86f568a0ecc0badac2c4.svg";

/***/ }),

/***/ "./src/lib/libraries/extensions/wedo2/wedo.png":
/*!*****************************************************!*\
  !*** ./src/lib/libraries/extensions/wedo2/wedo.png ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "static/assets/wedo.4f95145c890c2acc1f60.png";

/***/ }),

/***/ "./src/generated/microbit-hex-url.cjs":
/*!********************************************!*\
  !*** ./src/generated/microbit-hex-url.cjs ***!
  \********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// This file is generated by scripts/prepublish.mjs
// Do not edit this file directly
// This file relies on a loader to turn this `require` into a URL
module.exports = __webpack_require__(/*! ./../../static/microbit/scratch-microbit-1.2.0.hex */ "./static/microbit/scratch-microbit-1.2.0.hex");

/***/ })

}]);
//# sourceMappingURL=connection-dialog.a39cbf0ba4988c7186f6.js.map
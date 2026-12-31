"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["src_lib_sardu-block-wifi-contract_js"],{

/***/ "./src/lib/sardu-block-wifi-contract.js":
/*!**********************************************!*\
  !*** ./src/lib/sardu-block-wifi-contract.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WIFI_CONFIGURE: () => (/* binding */ WIFI_CONFIGURE),
/* harmony export */   WIFI_CONNECT_CONFIGURED: () => (/* binding */ WIFI_CONNECT_CONFIGURED),
/* harmony export */   wifiStartupCredentials: () => (/* binding */ wifiStartupCredentials)
/* harmony export */ });
/* harmony import */ var _sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sardu-block-component-startup */ "./src/lib/sardu-block-component-startup.js");
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.

const WIFI_CONFIGURE = 'sarduWifi_configureNetwork';
const WIFI_CONNECT_CONFIGURED = 'sarduWifi_connectConfigured';
const wifiStartupCredentials = (targets, consumer, startupOpcode) => (0,_sardu_block_component_startup__WEBPACK_IMPORTED_MODULE_0__.componentStartupFields)(targets, consumer, startupOpcode, WIFI_CONFIGURE, {
  SSID: ['TEXT'],
  PASSWORD: ['TEXT']
}, {
  missing: 'SARDUBLOCK_WIFI_CONFIGURE_AT_STARTUP',
  invalid: 'SARDUBLOCK_WIFI_INVALID_CONFIGURATION'
}, ['PASSWORD']);

/***/ })

}]);
//# sourceMappingURL=src_lib_sardu-block-wifi-contract_js.3ad83f9e4a8db89d950d.js.map
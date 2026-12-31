"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["scratch-svg-fonts"],{

/***/ "./src/lib/sardu-block-render-fonts.js":
/*!*********************************************!*\
  !*** ./src/lib/sardu-block-render-fonts.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   prepareScratchRenderFonts: () => (/* binding */ prepareScratchRenderFonts),
/* harmony export */   scratchRenderFontNames: () => (/* binding */ scratchRenderFontNames)
/* harmony export */ });
/* harmony import */ var scratch_render_fonts_src_NotoSans_Medium_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! scratch-render-fonts/src/NotoSans-Medium.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/NotoSans-Medium.ttf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_SourceSerifPro_Regular_otf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! scratch-render-fonts/src/SourceSerifPro-Regular.otf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/SourceSerifPro-Regular.otf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_handlee_regular_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! scratch-render-fonts/src/handlee-regular.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/handlee-regular.ttf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_Knewave_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! scratch-render-fonts/src/Knewave.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/Knewave.ttf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_Griffy_Regular_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! scratch-render-fonts/src/Griffy-Regular.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/Griffy-Regular.ttf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_Grand9K_Pixel_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! scratch-render-fonts/src/Grand9K-Pixel.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/Grand9K-Pixel.ttf?sardu-svg-font");
/* harmony import */ var scratch_render_fonts_src_Scratch_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! scratch-render-fonts/src/Scratch.ttf?sardu-svg-font */ "./node_modules/scratch-render-fonts/src/Scratch.ttf?sardu-svg-font");
/* harmony import */ var _sardu_block_render_font_styles_cjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./sardu-block-render-font-styles.cjs */ "./src/lib/sardu-block-render-font-styles.cjs");
/* harmony import */ var _sardu_block_render_font_styles_cjs__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_sardu_block_render_font_styles_cjs__WEBPACK_IMPORTED_MODULE_7__);
// Copyright (c) 2026 Davide Costa <davide@sardu.pro>.








const assets = new Map([['Sans Serif', scratch_render_fonts_src_NotoSans_Medium_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_0__], ['Serif', scratch_render_fonts_src_SourceSerifPro_Regular_otf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_1__], ['Handwriting', scratch_render_fonts_src_handlee_regular_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_2__], ['Marker', scratch_render_fonts_src_Knewave_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_3__], ['Curly', scratch_render_fonts_src_Griffy_Regular_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_4__], ['Pixel', scratch_render_fonts_src_Grand9K_Pixel_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_5__], ['Scratch', scratch_render_fonts_src_Scratch_ttf_sardu_svg_font__WEBPACK_IMPORTED_MODULE_6__]]);
const fontStyles = _sardu_block_render_font_styles_cjs__WEBPACK_IMPORTED_MODULE_7___default()();
const pending = new Map();
const scratchRenderFontNames = [...assets.keys()];
const dataUrl = blob => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});
const prepareFont = name => {
  if (fontStyles[name]) return Promise.resolve();
  if (!pending.has(name)) {
    const request = fetch(assets.get(name)).then(response => {
      if (!response.ok) throw new Error("Unable to load Scratch renderer font: ".concat(name));
      return response.blob();
    }).then(dataUrl).then(url => {
      fontStyles[name] = "@font-face { font-family: \"".concat(name, "\"; src: url(\"").concat(url, "\"); }");
      let style = document.getElementById('scratch-font-styles');
      if (!style) {
        style = document.createElement('style');
        style.id = 'scratch-font-styles';
        document.head.appendChild(style);
      }
      style.textContent += fontStyles[name];
    }).finally(() => pending.delete(name));
    pending.set(name, request);
  }
  return pending.get(name);
};
const prepareScratchRenderFonts = function prepareScratchRenderFonts() {
  let names = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : scratchRenderFontNames;
  return Promise.all(names.map(prepareFont));
};

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/Grand9K-Pixel.ttf?sardu-svg-font":
/*!********************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/Grand9K-Pixel.ttf?sardu-svg-font ***!
  \********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/Grand9K-Pixel.1157205071ed65c811db.ttf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/Griffy-Regular.ttf?sardu-svg-font":
/*!*********************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/Griffy-Regular.ttf?sardu-svg-font ***!
  \*********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/Griffy-Regular.1e9845b965f84b5719b7.ttf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/Knewave.ttf?sardu-svg-font":
/*!**************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/Knewave.ttf?sardu-svg-font ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/Knewave.1e42fb0552204ffda375.ttf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/NotoSans-Medium.ttf?sardu-svg-font":
/*!**********************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/NotoSans-Medium.ttf?sardu-svg-font ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/NotoSans-Medium.0fbf0f28b13c0f6395c2.ttf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/Scratch.ttf?sardu-svg-font":
/*!**************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/Scratch.ttf?sardu-svg-font ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/Scratch.bc97443df1d87914d757.ttf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/SourceSerifPro-Regular.otf?sardu-svg-font":
/*!*****************************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/SourceSerifPro-Regular.otf?sardu-svg-font ***!
  \*****************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/SourceSerifPro-Regular.df1cdbb7886c4a3faed0.otf";

/***/ }),

/***/ "./node_modules/scratch-render-fonts/src/handlee-regular.ttf?sardu-svg-font":
/*!**********************************************************************************!*\
  !*** ./node_modules/scratch-render-fonts/src/handlee-regular.ttf?sardu-svg-font ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "static/fonts/scratch/handlee-regular.ccb0bda27bef3666a5b4.ttf";

/***/ })

}]);
//# sourceMappingURL=scratch-svg-fonts.759da7771adae1816172.js.map
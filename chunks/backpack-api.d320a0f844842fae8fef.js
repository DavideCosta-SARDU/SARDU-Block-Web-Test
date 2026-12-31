"use strict";
(self["webpackChunkGUI"] = self["webpackChunkGUI"] || []).push([["backpack-api"],{

/***/ "./src/lib/backpack-api.js":
/*!*********************************!*\
  !*** ./src/lib/backpack-api.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   deleteBackpackObject: () => (/* binding */ deleteBackpackObject),
/* harmony export */   fetchCode: () => (/* binding */ fetchCode),
/* harmony export */   fetchSprite: () => (/* binding */ fetchSprite),
/* harmony export */   getBackpackContents: () => (/* binding */ getBackpackContents),
/* harmony export */   saveBackpackObject: () => (/* binding */ saveBackpackObject)
/* harmony export */ });
/* harmony import */ var xhr__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! xhr */ "./node_modules/xhr/index.js");
/* harmony import */ var xhr__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(xhr__WEBPACK_IMPORTED_MODULE_0__);


// Add a new property for the full thumbnail url, which includes the host.
// Also include a full body url for loading sprite zips
// TODO retreiving the images through storage would allow us to remove this.
const includeFullUrls = (item, host) => Object.assign({}, item, {
  thumbnailUrl: "".concat(host, "/").concat(item.thumbnail),
  bodyUrl: "".concat(host, "/").concat(item.body)
});
const getBackpackContents = _ref => {
  let {
    host,
    username,
    token,
    limit,
    offset
  } = _ref;
  return new Promise((resolve, reject) => {
    xhr__WEBPACK_IMPORTED_MODULE_0___default()({
      method: 'GET',
      uri: "".concat(host, "/").concat(username, "?limit=").concat(limit, "&offset=").concat(offset),
      headers: {
        'x-token': token
      },
      json: true
    }, (error, response) => {
      if (error || response.statusCode !== 200) {
        return reject(new Error(response.status));
      }
      return resolve(response.body.map(item => includeFullUrls(item, host)));
    });
  });
};
const saveBackpackObject = _ref2 => {
  let {
    host,
    username,
    token,
    type,
    // Type of object being saved to the backpack
    mime,
    // Mime-type of the object being saved
    name,
    // User-facing name of the object being saved
    body,
    // Base64-encoded body of the object being saved
    thumbnail // Base64-encoded JPEG thumbnail of the object being saved
  } = _ref2;
  return new Promise((resolve, reject) => {
    xhr__WEBPACK_IMPORTED_MODULE_0___default()({
      method: 'POST',
      uri: "".concat(host, "/").concat(username),
      headers: {
        'x-token': token
      },
      json: {
        type,
        mime,
        name,
        body,
        thumbnail
      }
    }, (error, response) => {
      if (error || response.statusCode !== 200) {
        return reject(new Error(response.status));
      }
      return resolve(includeFullUrls(response.body, host));
    });
  });
};
const deleteBackpackObject = _ref3 => {
  let {
    host,
    username,
    token,
    id
  } = _ref3;
  return new Promise((resolve, reject) => {
    xhr__WEBPACK_IMPORTED_MODULE_0___default()({
      method: 'DELETE',
      uri: "".concat(host, "/").concat(username, "/").concat(id),
      headers: {
        'x-token': token
      }
    }, (error, response) => {
      if (error || response.statusCode !== 200) {
        return reject(new Error(response.status));
      }
      return resolve(response.body);
    });
  });
};

// Two types of backpack items are not retreivable through storage
// code, as json and sprite3 as arraybuffer zips.
const fetchAs = (responseType, uri) => new Promise((resolve, reject) => {
  xhr__WEBPACK_IMPORTED_MODULE_0___default()({
    uri,
    responseType
  }, (error, response) => {
    if (error || response.statusCode !== 200) {
      return reject(new Error(response.status));
    }
    return resolve(response.body);
  });
});

// These two helpers allow easy fetching of backpack code and sprite zips
// Use the curried fetchAs here so the consumer does not worry about XHR responseTypes
const fetchCode = fetchAs.bind(null, 'json');
const fetchSprite = fetchAs.bind(null, 'arraybuffer');


/***/ })

}]);
//# sourceMappingURL=backpack-api.d320a0f844842fae8fef.js.map
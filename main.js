/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n  font-family: \"Bricolage Grotesque\";\n  --white-translucent: rgba(255, 255, 255, 0.2);\n}\n\nhtml,\nbody {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  width: 100%;\n  height: 100%;\n  justify-content: center;\n  align-items: center;\n}\n\n.pagebar {\n  font-size: 50px;\n  font-weight: bold;\n  color: white;\n}\n\nmain {\n  display: grid;\n  gap: 15px;\n  grid-template-columns: 5fr 2fr;\n  grid-template-rows: 1fr 3fr 1fr;\n  grid-template-areas: \"search scales\" \"weather weather\" \"week week\";\n  width: 1050px;\n  height: 750px;\n  border-radius: 15px;\n}\n\nmain > * {\n  width: 100%;\n  height: 100%;\n  border: 2px solid white;\n  border-radius: 15px;\n  padding: 25px;\n  background-color: var(--white-translucent);\n  font-weight: bold;\n}\n\nmain button:hover {\n  cursor: pointer;\n  opacity: 0.5;\n}\n\nmain button,\nmain input {\n  height: 100%;\n  border: 2px solid white;\n  border-radius: 15px;\n  color: white;\n  background-color: var(--white-translucent);\n  font-size: 35px;\n}\n\n.weather-form {\n  grid-area: search;\n  display: grid;\n  justify-content: center;\n  align-items: center;\n  gap: 25px;\n  grid-template-columns: 3fr 1.25fr 0.75fr;\n  grid-template-rows: 1fr;\n  grid-template-areas: \"input submit auto\";\n}\n\n.localization-input {\n  grid-area: input;\n  padding-left: 25px;\n}\n\n.localization-input::placeholder {\n  color: white;\n}\n\n.localization-input:focus {\n  outline: none;\n  border: 2px solid;\n}\n\n.search-btn {\n  grid-area: submit;\n}\n\n.auto-loc {\n  grid-area: auto;\n}\n\n.scales-btns {\n  grid-area: scales;\n  display: flex;\n  gap: 25px;\n  justify-content: center;\n  align-items: center;\n}\n\n.scales-btns > * {\n  width: 100%;\n  height: 100%;\n}\n\n.current-weather {\n  grid-area: weather;\n  display: grid;\n  gap: 25px;\n  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;\n  grid-template-rows: 1fr 0.5fr 2.5fr 1fr;\n  grid-template-areas: \"address address address address address\" \"condition condition condition condition condition\" \"icon icon icon icon icon\" \"humi feel temp wind dew\";\n}\n\n.current-weather > * {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  color: white;\n  font-weight: bold;\n  height: 100%;\n}\n\n.current-temp,\n.current-feel,\n.current-humi,\n.current-wind,\n.current-dew {\n  display: flex;\n  flex-direction: column;\n}\n\n.current-address {\n  grid-area: address;\n}\n\n.current-condition {\n  grid-area: condition;\n}\n\n.current-icon {\n  grid-area: icon;\n  font-size: 100px;\n}\n\n.current-temp {\n  grid-area: temp;\n}\n\n.current-feel {\n  grid-area: feel;\n}\n\n.current-humi {\n  grid-area: humi;\n}\n\n.current-wind {\n  grid-area: wind;\n}\n\n.week-days {\n  grid-area: week;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 25px;\n}\n\n.week-days > * {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  color: white;\n  width: 100%;\n  height: 100%;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-weatherapp/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-weatherapp/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-weatherapp/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_weatherApp_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/weatherApp.js */ \"./src/modules/weatherApp.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n\n\n\n\nconst app = new _modules_weatherApp_js__WEBPACK_IMPORTED_MODULE_0__.WeatherApp();\n\n\n//# sourceURL=webpack://odin-weatherapp/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/apiRequester.js"
/*!*************************************!*\
  !*** ./src/modules/apiRequester.js ***!
  \*************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ApiRequester: () => (/* binding */ ApiRequester)\n/* harmony export */ });\nclass ApiRequester {\n  static async requestApiPromise(localization) {\n    try {\n      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${localization}?key=QP467N2UMJL8FEAAPML2ANP9Y`;\n\n      const response = await fetch(url);\n\n      if (!response.ok) throw new Error();\n\n      const data = await response.json();\n\n      return this.#formatApiData(data);\n    } catch (err) {\n\n      throw err;\n    }\n  }\n\n  static #formatApiData(data) {\n    return {\n      resolvedAddress:\n        data.resolvedAddress.charAt(0).toUpperCase() +\n        data.resolvedAddress.slice(1),\n      description: data.description,\n      currentConditions: {\n        condition: data.currentConditions.conditions,\n        icon: data.currentConditions.icon,\n        feelslike: data.currentConditions.feelslike,\n        humidity: data.currentConditions.humidity,\n        windspeed: data.currentConditions.windspeed,\n        dew: data.currentConditions.dew,\n        temp: data.currentConditions.temp,\n      },\n      days: data.days.map((day) => {\n        return {\n          datetime: day.datetime,\n          tempmax: day.tempmax,\n          tempmin: day.tempmin,\n        };\n      }),\n    };\n  }\n}\n\n\n//# sourceURL=webpack://odin-weatherapp/./src/modules/apiRequester.js?\n}");

/***/ },

/***/ "./src/modules/weatherApp.js"
/*!***********************************!*\
  !*** ./src/modules/weatherApp.js ***!
  \***********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   WeatherApp: () => (/* binding */ WeatherApp)\n/* harmony export */ });\n/* harmony import */ var _apiRequester_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./apiRequester.js */ \"./src/modules/apiRequester.js\");\n        \n\nconst WEATHER_ICONS = {\n  \"clear-day\": \"\\u{2600}\\u{FE0F}\", // ☀️\n  \"clear-night\": \"\\u{1F319}\", // 🌙\n  \"partly-cloudy-day\": \"\\u{26C5}\", // ⛅\n  \"partly-cloudy-night\": \"\\u{2601}\\u{FE0F}\", //\n  cloudy: \"\\u{2601}\\u{FE0F}\", //\n  rain: \"\\u{1F327}\\u{FE0F}\", //\n  thunder: \"\\u{26A1}\", // ⚡\n  \"thunder-rain\": \"\\u{26C8}\\u{FE0F}\", // ⛈️\n  \"thunder-showers-day\": \"\\u{26C8}\\u{FE0F}\", // ⛈️\n  \"thunder-showers-night\": \"\\u{26C8}\\u{FE0F}\", //\n  \"showers-day\": \"\\u{1F326}\\u{FE0F}\", //\n  \"showers-night\": \"\\u{1F327}\\u{FE0F}\", //\n  snow: \"\\u{2744}\\u{FE0F}\", // ❄️\n  \"snow-showers-day\": \"\\u{1F328}\\u{FE0F}\", // 🌨️\n  \"snow-showers-night\": \"\\u{1F328}\\u{FE0F}\", // 🌨️\n  hail: \"\\u{1F9CA}\", //\n  wind: \"\\u{1F4A8}\", // 💨\n  fog: \"\\u{1F32B}\\u{FE0F}\", // 🌫️\n  default: \"\\u{1F324}\\u{FE0F}\", // 🌤️\n};\nconst WEATHER_COLORS = {\n  \"clear-day\": \"linear-gradient(160deg, #1e3c72 0%, #2a5298 45%, #56ccf2 100%)\",\n  \"clear-night\":\n    \"linear-gradient(180deg, #090d16 0%, #162238 55%, #243b55 100%)\",\n  \"partly-cloudy-day\":\n    \"linear-gradient(160deg, #3a7bd5 0%, #6bb5ff 60%, #f3d098 100%)\",\n  \"partly-cloudy-night\":\n    \"linear-gradient(170deg, #141e30 0%, #243b55 60%, #3b4d63 100%)\",\n  cloudy: \"linear-gradient(165deg, #4b5d67 0%, #6e8594 55%, #9cb0bd 100%)\",\n  rain: \"linear-gradient(175deg, #1f2d3a 0%, #334d5c 50%, #486b7a 100%)\",\n  thunder: \"linear-gradient(170deg, #14151f 0%, #2b2840 55%, #4a4563 100%)\",\n  \"thunder-rain\":\n    \"linear-gradient(170deg, #14151f 0%, #2b2840 55%, #4a4563 100%)\",\n  \"thunder-showers-day\":\n    \"linear-gradient(170deg, #1f2336 0%, #383c59 55%, #5c6282 100%)\",\n  \"thunder-showers-night\":\n    \"linear-gradient(170deg, #0d0e14 0%, #1e1c2e 55%, #34304a 100%)\",\n  \"showers-day\":\n    \"linear-gradient(165deg, #2c4c69 0%, #4b79a1 55%, #7ba4c7 100%)\",\n  \"showers-night\":\n    \"linear-gradient(175deg, #121c26 0%, #233647 55%, #375169 100%)\",\n  snow: \"linear-gradient(160deg, #7492b5 0%, #acc4de 50%, #e6f0fa 100%)\",\n  \"snow-showers-day\":\n    \"linear-gradient(160deg, #7492b5 0%, #acc4de 50%, #e6f0fa 100%)\",\n  \"snow-showers-night\":\n    \"linear-gradient(170deg, #1c2836 0%, #35495e 55%, #58728c 100%)\",\n  wind: \"linear-gradient(150deg, #2193b0 0%, #48b1bf 55%, #8de0e6 100%)\",\n  fog: \"linear-gradient(180deg, #636e72 0%, #95a5a6 55%, #cfd8dc 100%)\",\n  default: \"linear-gradient(160deg, #2980b9 0%, #6dd5fa 100%)\",\n};\n\nclass WeatherApp {\n  #currentInfo;\n  #currentScale;\n  #background;\n  #weatherForm;\n  #autoLocBtn;\n  #celsiusBtn;\n  #fahrenheitBtn;\n  #currentWeather;\n  #currentAddress;\n  #currentCondition;\n  #currentIcon;\n  #currentTemp;\n  #currentFeel;\n  #currentHumi;\n  #currentWind;\n  #currentDew;\n  #weekDays;\n  #mon;\n  #tue;\n  #wed;\n  #thu;\n  #fri;\n  #sat;\n  #sun;\n\n  constructor() {\n    this.#currentInfo = undefined;\n\n    this.#currentScale = \"F\";\n\n    this.#background = document.querySelector(\"body\");\n\n    this.#background.style.background = WEATHER_COLORS.default;\n\n    this.#weatherForm = document.querySelector(\".weather-form\");\n\n    this.#autoLocBtn = document.querySelector(\".auto-loc\");\n\n    this.#celsiusBtn = document.querySelector(\".cel\");\n\n    this.#fahrenheitBtn = document.querySelector(\".fah\");\n\n    this.#currentAddress = document.querySelector(\".current-address\");\n\n    this.#currentCondition = document.querySelector(\".current-condition\");\n\n    this.#currentIcon = document.querySelector(\".current-icon\");\n\n    this.#currentTemp = document.querySelector(\".current-temp h3\");\n\n    this.#currentFeel = document.querySelector(\".current-feel h3\");\n\n    this.#currentHumi = document.querySelector(\".current-humi h3\");\n\n    this.#currentWind = document.querySelector(\".current-wind h3\");\n\n    this.#currentDew = document.querySelector(\".current-dew h3\");\n\n    this.#currentWeather = document.querySelector(\".current-weather\");\n\n    this.#currentWeather.style.display = \"none\";\n\n    this.#weekDays = document.querySelector(\".week-days\");\n\n    this.#weekDays.style.display = \"none\";\n\n    this.#mon = document.querySelector(\".mon h3\");\n\n    this.#tue = document.querySelector(\".tue h3\");\n\n    this.#wed = document.querySelector(\".wed h3\");\n\n    this.#thu = document.querySelector(\".thu h3\");\n\n    this.#fri = document.querySelector(\".fri h3\");\n\n    this.#sat = document.querySelector(\".sat h3\");\n\n    this.#sun = document.querySelector(\".sun h3\");\n\n    this.#bindEvents();\n  }\n\n  #celsiusToFahrenheit(celsius) {\n    const fahrenheit = (celsius * 9) / 5 + 32;\n    return Number(fahrenheit.toFixed(1));\n  }\n\n  #changeCurrentInfoToFahrenheit() {\n    this.#currentInfo.currentConditions.temp = this.#celsiusToFahrenheit(\n      this.#currentInfo.currentConditions.temp,\n    );\n\n    this.#currentInfo.currentConditions.feelslike = this.#celsiusToFahrenheit(\n      this.#currentInfo.currentConditions.feelslike,\n    );\n\n    this.#currentInfo.currentConditions.dew = this.#celsiusToFahrenheit(\n      this.#currentInfo.currentConditions.dew,\n    );\n\n    this.#currentInfo.days.forEach((day) => {\n      day.tempmin = this.#celsiusToFahrenheit(day.tempmin);\n      day.tempmax = this.#celsiusToFahrenheit(day.tempmax);\n    });\n  }\n\n  #changeScaleToFahrenheit() {\n    this.#currentScale = \"F\";\n  }\n\n  #fahrenheitToCelsius(fahrenheit) {\n    const celsius = (fahrenheit - 32) * (5 / 9);\n    return Number(celsius.toFixed(1));\n  }\n\n  #changeCurrentInfoToCelsius() {\n    this.#currentInfo.currentConditions.temp = this.#fahrenheitToCelsius(\n      this.#currentInfo.currentConditions.temp,\n    );\n\n    this.#currentInfo.currentConditions.feelslike = this.#fahrenheitToCelsius(\n      this.#currentInfo.currentConditions.feelslike,\n    );\n\n    this.#currentInfo.currentConditions.dew = this.#fahrenheitToCelsius(\n      this.#currentInfo.currentConditions.dew,\n    );\n\n    this.#currentInfo.days.forEach((day) => {\n      day.tempmin = this.#fahrenheitToCelsius(day.tempmin);\n      day.tempmax = this.#fahrenheitToCelsius(day.tempmax);\n    });\n  }\n\n  #changeScaleToCelsius() {\n    this.#currentScale = \"C\";\n  }\n\n  #checkScaleForResponse() {\n    if (this.#currentScale === \"F\") return;\n\n    if (this.#currentScale === \"C\") {\n      this.#changeCurrentInfoToCelsius();\n    }\n  }\n\n  async #searchLocalization(localizationToSearch) {\n    try {\n      this.#currentInfo =\n        await _apiRequester_js__WEBPACK_IMPORTED_MODULE_0__.ApiRequester.requestApiPromise(localizationToSearch);\n\n      this.#checkScaleForResponse();\n\n      this.#displayWeather();\n    } catch (e) {\n      alert(\"Localization not found!\");\n    }\n  }\n\n  #displayWeather() {\n    this.#currentWeather.style.display = \"\";\n    this.#weekDays.style.display = \"\";\n\n    this.#background.style.background =\n      WEATHER_COLORS[this.#currentInfo.currentConditions.icon];\n\n    this.#currentAddress.textContent = this.#currentInfo.resolvedAddress;\n\n    this.#currentCondition.textContent =\n      this.#currentInfo.currentConditions.condition;\n\n    this.#currentIcon.textContent =\n      WEATHER_ICONS[this.#currentInfo.currentConditions.icon];\n\n    this.#currentTemp.textContent = this.#currentInfo.currentConditions.temp;\n\n    this.#currentFeel.textContent =\n      this.#currentInfo.currentConditions.feelslike;\n\n    this.#currentHumi.textContent =\n      this.#currentInfo.currentConditions.humidity;\n\n    this.#currentWind.textContent =\n      this.#currentInfo.currentConditions.windspeed;\n\n    this.#currentDew.textContent = this.#currentInfo.currentConditions.dew;\n\n    this.#displayWeek();\n  }\n\n  #displayWeek() {\n    this.#mon.textContent = `${this.#currentInfo.days[0].tempmin} | ${this.#currentInfo.days[0].tempmax}`;\n\n    this.#tue.textContent = `${this.#currentInfo.days[1].tempmin} | ${this.#currentInfo.days[1].tempmax}`;\n\n    this.#wed.textContent = `${this.#currentInfo.days[2].tempmin} | ${this.#currentInfo.days[2].tempmax}`;\n\n    this.#thu.textContent = `${this.#currentInfo.days[3].tempmin} | ${this.#currentInfo.days[3].tempmax}`;\n\n    this.#fri.textContent = `${this.#currentInfo.days[4].tempmin} | ${this.#currentInfo.days[4].tempmax}`;\n\n    this.#sat.textContent = `${this.#currentInfo.days[5].tempmin} | ${this.#currentInfo.days[5].tempmax}`;\n\n    this.#sun.textContent = `${this.#currentInfo.days[6].tempmin} | ${this.#currentInfo.days[6].tempmax}`;\n  }\n\n  #bindEvents() {\n    this.#weatherForm.addEventListener(\"submit\", (event) => {\n      event.preventDefault();\n\n      const formData = new FormData(event.target);\n\n      const localizationToSearch = formData.get(\"localization\");\n\n      this.#weatherForm.reset();\n\n      this.#searchLocalization(localizationToSearch);\n    });\n\n    this.#autoLocBtn.addEventListener(\"click\", () => {\n      if (!navigator.geolocation) return;\n\n      navigator.geolocation.getCurrentPosition((position) => {\n        const latitude = position.coords.latitude;\n        const longitude = position.coords.longitude;\n\n        this.#searchLocalization(`${latitude}, ${longitude}`);\n      });\n    });\n\n    this.#celsiusBtn.addEventListener(\"click\", () => {\n      if (this.#currentScale === \"C\" || this.#currentInfo === undefined) return;\n      this.#changeCurrentInfoToCelsius();\n      this.#changeScaleToCelsius();\n      this.#displayWeather();\n    });\n\n    this.#fahrenheitBtn.addEventListener(\"click\", () => {\n      if (this.#currentScale === \"F\" || this.#currentInfo === undefined) return;\n      this.#changeCurrentInfoToFahrenheit();\n      this.#changeScaleToFahrenheit();\n      this.#displayWeather();\n    });\n  }\n}\n\n\n//# sourceURL=webpack://odin-weatherapp/./src/modules/weatherApp.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;
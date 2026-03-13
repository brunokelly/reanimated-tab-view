"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Scene = void 0;
var _react = _interopRequireDefault(require("react"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const Scene = exports.Scene = /*#__PURE__*/_react.default.memo(({
  renderScene,
  ...renderSceneProps
}) => {
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, renderScene(renderSceneProps));
});
//# sourceMappingURL=Scene.js.map
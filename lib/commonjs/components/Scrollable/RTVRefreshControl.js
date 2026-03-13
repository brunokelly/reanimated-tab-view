"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RTVRefreshControl = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _useRefreshControl = require("../../hooks/scrollable/useRefreshControl");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RTVRefreshControl = exports.RTVRefreshControl = /*#__PURE__*/_react.default.memo(function RTVRefreshControl(props) {
  const {
    progressViewOffset
  } = (0, _useRefreshControl.useRefreshControl)();
  return /*#__PURE__*/_react.default.createElement(_reactNative.RefreshControl, _extends({}, props, {
    progressViewOffset: progressViewOffset
  }));
});
//# sourceMappingURL=RTVRefreshControl.js.map
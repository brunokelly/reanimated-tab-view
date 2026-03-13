"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useJumpContext = exports.JumpContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Internal = require("./Internal");
var _reactNativeReanimated = require("react-native-reanimated");
var _common = require("../constants/common");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const JumpContext = /*#__PURE__*/(0, _react.createContext)({
  isJumping: false,
  setIsJumping: _common.noop,
  jumpEndRouteIndexSV: (0, _reactNativeReanimated.makeMutable)(null),
  smoothJumpStartRouteIndex: 0,
  setSmoothJumpStartRouteIndex: _common.noop,
  smoothJumpStartRouteIndexSV: (0, _reactNativeReanimated.makeMutable)(0),
  smoothJumpStartRouteTranslationXSV: (0, _reactNativeReanimated.makeMutable)(0)
});
const JumpContextProvider = exports.JumpContextProvider = /*#__PURE__*/_react.default.memo(function JumpContextProvider({
  children
}) {
  //#region variables
  const {
    initialRouteIndex
  } = (0, _Internal.useInternalContext)();
  const jumpEndRouteIndexSV = (0, _reactNativeReanimated.useSharedValue)(null);
  const [isJumping, setIsJumping] = (0, _react.useState)(false);
  const [smoothJumpStartRouteIndex, setSmoothJumpStartRouteIndex] = (0, _react.useState)(initialRouteIndex);
  const smoothJumpStartRouteIndexSV = (0, _reactNativeReanimated.useSharedValue)(initialRouteIndex);
  const smoothJumpStartRouteTranslationXSV = (0, _reactNativeReanimated.useSharedValue)(0);
  //#endregion

  const value = (0, _react.useMemo)(() => ({
    isJumping,
    setIsJumping,
    smoothJumpStartRouteIndex,
    setSmoothJumpStartRouteIndex,
    smoothJumpStartRouteIndexSV,
    smoothJumpStartRouteTranslationXSV,
    jumpEndRouteIndexSV
  }), [isJumping, smoothJumpStartRouteIndex, smoothJumpStartRouteIndexSV, smoothJumpStartRouteTranslationXSV, jumpEndRouteIndexSV]);
  return /*#__PURE__*/_react.default.createElement(JumpContext.Provider, {
    value: value
  }, children);
});
const useJumpContext = () => (0, _react.useContext)(JumpContext);
exports.useJumpContext = useJumpContext;
//# sourceMappingURL=Jump.js.map
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useHeaderContext = exports.HeaderContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeReanimated = require("react-native-reanimated");
var _Internal = require("./Internal");
var _scrollable = require("../constants/scrollable");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const HeaderContext = /*#__PURE__*/(0, _react.createContext)({
  animatedTranslateYSV: (0, _reactNativeReanimated.makeMutable)(0),
  gestureSourceSV: (0, _reactNativeReanimated.makeMutable)(_scrollable.GestureSource.SCROLL),
  translateYBoundsUpperSV: (0, _reactNativeReanimated.makeMutable)(0)
});
const HeaderContextProvider = exports.HeaderContextProvider = /*#__PURE__*/_react.default.memo(function HeaderContextProvider({
  children
}) {
  const animatedTranslateYSV = (0, _reactNativeReanimated.useSharedValue)(0);
  const gestureSourceSV = (0, _reactNativeReanimated.useSharedValue)(_scrollable.GestureSource.SCROLL);
  const {
    tabViewHeaderLayout
  } = (0, _Internal.useInternalContext)();
  const translateYBoundsUpperSV = (0, _reactNativeReanimated.useSharedValue)(tabViewHeaderLayout.height);
  (0, _react.useEffect)(() => {
    translateYBoundsUpperSV.value = tabViewHeaderLayout.height;
  }, [tabViewHeaderLayout.height, translateYBoundsUpperSV]);
  const value = (0, _react.useMemo)(() => ({
    animatedTranslateYSV,
    translateYBoundsUpperSV,
    gestureSourceSV
  }), [animatedTranslateYSV, translateYBoundsUpperSV, gestureSourceSV]);
  return /*#__PURE__*/_react.default.createElement(HeaderContext.Provider, {
    value: value
  }, children);
});
const useHeaderContext = () => (0, _react.useContext)(HeaderContext);
exports.useHeaderContext = useHeaderContext;
//# sourceMappingURL=Header.js.map
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSceneRendererContext = exports.SceneRendererContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeReanimated = require("react-native-reanimated");
var _Internal = require("../providers/Internal");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const SceneRendererContext = /*#__PURE__*/(0, _react.createContext)({
  isRouteFocusedSV: {
    value: false
  },
  scrollYSV: {
    value: 0
  }
});
const SceneRendererContextProvider = exports.SceneRendererContextProvider = /*#__PURE__*/_react.default.memo(function SceneRendererContextProvider({
  index,
  children
}) {
  const {
    animatedRouteIndex
  } = (0, _Internal.useInternalContext)();
  const isRouteFocusedSV = (0, _reactNativeReanimated.useDerivedValue)(() => {
    return animatedRouteIndex.value === index;
  }, [index]);
  const scrollYSV = (0, _reactNativeReanimated.useSharedValue)(0);
  const value = (0, _react.useMemo)(() => ({
    isRouteFocusedSV,
    scrollYSV
  }), [isRouteFocusedSV, scrollYSV]);
  return /*#__PURE__*/_react.default.createElement(SceneRendererContext.Provider, {
    value: value
  }, children);
});
const useSceneRendererContext = () => (0, _react.useContext)(SceneRendererContext);
exports.useSceneRendererContext = useSceneRendererContext;
//# sourceMappingURL=SceneRenderer.js.map
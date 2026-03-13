"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useTabLayoutContext = exports.TabLayoutContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeReanimated = require("react-native-reanimated");
var _common = require("../constants/common");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const TabLayoutContext = /*#__PURE__*/(0, _react.createContext)({
  routeIndexToTabContentWidthMap: {},
  setRouteIndexToTabContentWidthMap: _common.noop,
  routeIndexToTabWidthMapSV: (0, _reactNativeReanimated.makeMutable)({}),
  routeIndexToTabOffsetMapSV: (0, _reactNativeReanimated.makeMutable)({}),
  routeIndexToTabContentWidthMapSV: (0, _reactNativeReanimated.makeMutable)({})
});
const TabLayoutContextProvider = exports.TabLayoutContextProvider = /*#__PURE__*/_react.default.memo(function TabLayoutContextProvider({
  children
}) {
  const [routeIndexToTabContentWidthMap, setRouteIndexToTabContentWidthMap] = (0, _react.useState)({});
  const routeIndexToTabWidthMapSV = (0, _reactNativeReanimated.useSharedValue)({});
  const routeIndexToTabOffsetMapSV = (0, _reactNativeReanimated.useSharedValue)({});
  const routeIndexToTabContentWidthMapSV = (0, _reactNativeReanimated.useSharedValue)({});
  const value = (0, _react.useMemo)(() => ({
    routeIndexToTabContentWidthMap,
    setRouteIndexToTabContentWidthMap,
    routeIndexToTabWidthMapSV,
    routeIndexToTabOffsetMapSV,
    routeIndexToTabContentWidthMapSV
  }), [routeIndexToTabContentWidthMap, setRouteIndexToTabContentWidthMap, routeIndexToTabWidthMapSV, routeIndexToTabOffsetMapSV, routeIndexToTabContentWidthMapSV]);
  return /*#__PURE__*/_react.default.createElement(TabLayoutContext.Provider, {
    value: value
  }, children);
});
const useTabLayoutContext = () => (0, _react.useContext)(TabLayoutContext);
exports.useTabLayoutContext = useTabLayoutContext;
//# sourceMappingURL=TabLayout.js.map
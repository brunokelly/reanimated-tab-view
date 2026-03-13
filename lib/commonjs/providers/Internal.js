"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useInternalContext = exports.InternalContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeReanimated = require("react-native-reanimated");
var _common = require("../constants/common");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const InternalContext = /*#__PURE__*/(0, _react.createContext)({
  tabViewCarouselRef: {
    current: null
  },
  animatedRouteIndex: (0, _reactNativeReanimated.makeMutable)(0),
  initialRouteIndex: 0,
  currentRouteIndex: 0,
  routes: [],
  noOfRoutes: 0,
  tabViewLayout: {
    width: 0,
    height: 0
  },
  tabViewHeaderLayout: {
    width: 0,
    height: 0
  },
  tabBarLayout: {
    width: 0,
    height: 0
  },
  tabViewCarouselLayout: {
    width: 0,
    height: 0
  },
  setCurrentRouteIndex: _common.noop,
  jumpTo: _common.noop,
  setTabViewLayout: _common.noop,
  setTabViewHeaderLayout: _common.noop,
  setTabBarLayout: _common.noop,
  setTabViewCarouselLayout: _common.noop
});
const InternalContextProvider = exports.InternalContextProvider = /*#__PURE__*/_react.default.memo(function InternalContextProvider({
  children,
  value
}) {
  return /*#__PURE__*/_react.default.createElement(InternalContext.Provider, {
    value: value
  }, children);
});
const useInternalContext = () => (0, _react.useContext)(InternalContext);
exports.useInternalContext = useInternalContext;
//# sourceMappingURL=Internal.js.map
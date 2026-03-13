"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.usePropsContext = exports.PropsContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _tabBar = require("../constants/tabBar");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const PropsContext = /*#__PURE__*/(0, _react.createContext)({
  navigationState: {
    index: 0,
    routes: []
  },
  renderMode: 'all',
  tabBarType: 'primary',
  tabBarPosition: 'top',
  tabBarScrollEnabled: false,
  tabBarDynamicWidthEnabled: false,
  tabBarIndicatorStyle: undefined,
  scrollableTabWidth: _tabBar.SCROLLABLE_TAB_WIDTH,
  tabBarStyle: undefined,
  tabStyle: undefined,
  tabLabelStyle: undefined,
  swipeEnabled: true,
  jumpMode: 'smooth',
  sceneContainerGap: 0,
  sceneContainerStyle: undefined,
  tabViewCarouselStyle: undefined,
  keyboardDismissMode: undefined,
  renderTabBar: undefined,
  providedAnimatedRouteIndexSV: undefined,
  renderScene: () => null,
  renderHeader: undefined,
  onSwipeEnd: undefined,
  onSwipeStart: undefined,
  onIndexChange: undefined
});
const PropsContextProvider = exports.PropsContextProvider = /*#__PURE__*/_react.default.memo(function PropsContextProvider({
  children,
  value
}) {
  return /*#__PURE__*/_react.default.createElement(PropsContext.Provider, {
    value: value
  }, children);
});
const usePropsContext = () => (0, _react.useContext)(PropsContext);
exports.usePropsContext = usePropsContext;
//# sourceMappingURL=Props.js.map
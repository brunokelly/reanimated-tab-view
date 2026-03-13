"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
var _TabLayout = require("../providers/TabLayout");
var _Internal = require("../providers/Internal");
var _Props = require("../providers/Props");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const TabIndicator = /*#__PURE__*/_react.default.memo(props => {
  const {
    style
  } = props;
  const {
    tabBarType,
    tabBarPosition,
    tabBarIndicatorStyle
  } = (0, _Props.usePropsContext)();
  const {
    animatedRouteIndex
  } = (0, _Internal.useInternalContext)();
  const {
    routeIndexToTabWidthMapSV,
    routeIndexToTabOffsetMapSV,
    routeIndexToTabContentWidthMapSV
  } = (0, _TabLayout.useTabLayoutContext)();
  const animatedTabIndicatorContainerStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    const animatedRouteIndexFloor = Math.floor(animatedRouteIndex.value);
    const animatedRouteIndexCeil = animatedRouteIndexFloor + 1;
    const translateXFloor = tabBarType === 'primary' ? (routeIndexToTabOffsetMapSV.value[animatedRouteIndexFloor] ?? 0) + (routeIndexToTabWidthMapSV.value[animatedRouteIndexFloor] ?? 0) / 2 - (routeIndexToTabContentWidthMapSV.value[animatedRouteIndexFloor] ?? 0) / 2 : routeIndexToTabOffsetMapSV.value[animatedRouteIndexFloor] ?? 0;
    const translateXCeil = tabBarType === 'primary' ? (routeIndexToTabOffsetMapSV.value[animatedRouteIndexCeil] ?? 0) + (routeIndexToTabWidthMapSV.value[animatedRouteIndexCeil] ?? 0) / 2 - (routeIndexToTabContentWidthMapSV.value[animatedRouteIndexCeil] ?? 0) / 2 : routeIndexToTabOffsetMapSV.value[animatedRouteIndexCeil] ?? 0;
    const translateX = translateXFloor * (1 - (animatedRouteIndex.value - animatedRouteIndexFloor)) + translateXCeil * (1 - (animatedRouteIndexCeil - animatedRouteIndex.value));
    const widthFloor = tabBarType === 'primary' ? routeIndexToTabContentWidthMapSV.value[animatedRouteIndexFloor] ?? 0 : routeIndexToTabWidthMapSV.value[animatedRouteIndexFloor] ?? 0;
    const widthCeil = tabBarType === 'primary' ? routeIndexToTabContentWidthMapSV.value[animatedRouteIndexCeil] ?? 0 : routeIndexToTabWidthMapSV.value[animatedRouteIndexCeil] ?? 0;
    const width = widthFloor * (1 - (animatedRouteIndex.value - animatedRouteIndexFloor)) + widthCeil * (1 - (animatedRouteIndexCeil - animatedRouteIndex.value));
    return {
      transform: [{
        translateX
      }],
      width
    };
  }, [tabBarType]);
  return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    style: [styles.tabIndicatorContainer, animatedTabIndicatorContainerStyle]
  }, /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    style: [styles.tabIndicator, tabBarType === 'primary' && styles.primaryTabIndicator, tabBarPosition === 'top' && styles.topTabIndicator, tabBarPosition === 'bottom' && styles.bottomTabIndicator, tabBarIndicatorStyle, style]
  }));
});
var _default = exports.default = TabIndicator;
const styles = _reactNative.StyleSheet.create({
  tabIndicatorContainer: {
    position: 'absolute',
    height: '100%',
    justifyContent: 'center'
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    width: '100%',
    backgroundColor: 'yellow'
  },
  topTabIndicator: {
    bottom: 0
  },
  bottomTabIndicator: {
    top: 0
  },
  primaryTabIndicator: {
    borderTopRightRadius: 2,
    borderTopLeftRadius: 2
  }
});
//# sourceMappingURL=TabIndicator.js.map
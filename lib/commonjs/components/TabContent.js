"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TabContent = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const DEFAULT_ACTIVE_COLOR = 'rgba(255, 255, 255, 1)';
const DEFAULT_INACTIVE_COLOR = 'rgba(255, 255, 255, 0.7)';
const TabContent = exports.TabContent = /*#__PURE__*/_react.default.memo(props => {
  const {
    activePercentage,
    activeColor,
    inactiveColor,
    label,
    labelStyle
  } = props;
  const animatedActiveLabelStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    return {
      opacity: Math.max(0, 1 - activePercentage.value / 100)
    };
  }, [activePercentage]);
  const animatedInactiveLabelStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    return {
      opacity: activePercentage.value / 100
    };
  }, [activePercentage]);
  const activeLabel = (0, _react.useMemo)(() => {
    const activeColorStyle = activeColor ? {
      color: activeColor
    } : {};
    return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.Text, {
      style: [styles.activeLabel, animatedActiveLabelStyle, activeColorStyle, labelStyle]
    }, label);
  }, [activeColor, animatedActiveLabelStyle, label, labelStyle]);
  const inactiveLabel = (0, _react.useMemo)(() => {
    const inactiveColorStyle = inactiveColor ? {
      color: inactiveColor
    } : {};
    return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.Text, {
      style: [styles.inactiveLabel, animatedInactiveLabelStyle, inactiveColorStyle, labelStyle]
    }, label);
  }, [inactiveColor, animatedInactiveLabelStyle, label, labelStyle]);
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, activeLabel, inactiveLabel);
});
const styles = _reactNative.StyleSheet.create({
  activeLabel: {
    color: DEFAULT_ACTIVE_COLOR
  },
  inactiveLabel: {
    position: 'absolute',
    color: DEFAULT_INACTIVE_COLOR
  }
});
//# sourceMappingURL=TabContent.js.map
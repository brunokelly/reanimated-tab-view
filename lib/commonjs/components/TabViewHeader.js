"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TabViewHeader = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
var _Internal = require("../providers/Internal");
var _Header = require("../providers/Header");
var _Props = require("../providers/Props");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const TabViewHeader = exports.TabViewHeader = /*#__PURE__*/_react.default.memo(({
  style
}) => {
  const {
    setTabViewHeaderLayout
  } = (0, _Internal.useInternalContext)();
  const {
    renderHeader
  } = (0, _Props.usePropsContext)();
  const {
    animatedTranslateYSV,
    translateYBoundsUpperSV
  } = (0, _Header.useHeaderContext)();
  const onTabViewHeaderLayout = (0, _react.useCallback)(({
    nativeEvent
  }) => {
    const {
      width,
      height
    } = nativeEvent.layout;
    setTabViewHeaderLayout(prevLayout => ({
      ...prevLayout,
      width,
      height
    }));
  }, [setTabViewHeaderLayout]);
  const collapsedPercentageSV = (0, _reactNativeReanimated.useDerivedValue)(() => {
    const translateYBoundsUpper = translateYBoundsUpperSV.value;
    if (translateYBoundsUpper === 0) {
      return 0;
    }
    return animatedTranslateYSV.value / translateYBoundsUpper * 100;
  });
  return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    onLayout: onTabViewHeaderLayout,
    style: style
  }, renderHeader === null || renderHeader === void 0 ? void 0 : renderHeader({
    collapsedPercentage: collapsedPercentageSV,
    collapsedHeaderHeight: animatedTranslateYSV
  }));
});
//# sourceMappingURL=TabViewHeader.js.map
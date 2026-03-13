"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeReanimated = _interopRequireDefault(require("react-native-reanimated"));
var _useTabLayout = require("../hooks/useTabLayout");
var _Internal = require("../providers/Internal");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const AnimatedPressable = _reactNativeReanimated.default.createAnimatedComponent(_reactNative.Pressable);
const Tab = /*#__PURE__*/_react.default.memo(({
  index,
  route,
  style,
  children,
  onTabPress,
  onTabLongPress
}) => {
  const {
    jumpTo
  } = (0, _Internal.useInternalContext)();
  const {
    handleTabLayout
  } = (0, _useTabLayout.useHandleTabLayout)(index);
  const handlePressTabItem = (0, _react.useCallback)(() => {
    const scene = {
      route
    };
    onTabPress === null || onTabPress === void 0 || onTabPress(scene);
    jumpTo(route.key);
  }, [jumpTo, onTabPress, route]);
  const handleLongPressTabItem = (0, _react.useCallback)(() => {
    const scene = {
      route
    };
    onTabLongPress === null || onTabLongPress === void 0 || onTabLongPress(scene);
    jumpTo(route.key);
  }, [jumpTo, onTabLongPress, route]);
  return /*#__PURE__*/_react.default.createElement(AnimatedPressable, {
    onLayout: handleTabLayout,
    onPress: handlePressTabItem,
    onLongPress: handleLongPressTabItem,
    style: style
  }, children);
});
var _default = exports.default = Tab;
//# sourceMappingURL=Tab.js.map
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactNative = require("react-native");
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
var _Props = require("../providers/Props");
var _Jump = require("../providers/Jump");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const SceneWrapper = /*#__PURE__*/_react.default.memo(({
  routeIndex,
  children
}) => {
  const {
    jumpMode
  } = (0, _Props.usePropsContext)();
  const {
    smoothJumpStartRouteIndexSV,
    jumpEndRouteIndexSV,
    smoothJumpStartRouteTranslationXSV
  } = (0, _Jump.useJumpContext)();
  const sceneWrapperAnimatedStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    if (jumpMode !== 'smooth') {
      return {
        transform: [{
          translateX: 0
        }],
        opacity: 1
      };
    }
    const isPrevRoute = routeIndex === smoothJumpStartRouteIndexSV.value;
    const isInBetweenPrevAndJumpRoute = jumpEndRouteIndexSV.value == null ? false : routeIndex > Math.min(smoothJumpStartRouteIndexSV.value, jumpEndRouteIndexSV.value) && routeIndex < Math.max(smoothJumpStartRouteIndexSV.value, jumpEndRouteIndexSV.value);
    return {
      transform: [{
        translateX: isPrevRoute ? smoothJumpStartRouteTranslationXSV.value : 0
      }],
      opacity: !isInBetweenPrevAndJumpRoute ? 1 : 0
    };
  }, [routeIndex, jumpMode, smoothJumpStartRouteTranslationXSV]);
  return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    style: [styles.prevRouteSceneWrapper, sceneWrapperAnimatedStyle]
  }, children);
});
const styles = _reactNative.StyleSheet.create({
  prevRouteSceneWrapper: {
    width: '100%',
    height: '100%'
  }
});
var _default = exports.default = SceneWrapper;
//# sourceMappingURL=SceneWrapper.js.map
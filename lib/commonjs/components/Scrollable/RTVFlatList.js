"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RTVFlatList = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeGestureHandler = require("react-native-gesture-handler");
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
var _useScrollHandlers = require("../../hooks/scrollable/useScrollHandlers");
var _Header = require("../../providers/Header");
var _Internal = require("../../providers/Internal");
var _useSyncScrollWithPanTranslation = require("../../hooks/scrollable/useSyncScrollWithPanTranslation");
var _scrollable = require("../../constants/scrollable");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _RTVFlatList(props, ref) {
  const {
    onScroll,
    onScrollEndDrag,
    onScrollBeginDrag,
    onMomentumScrollEnd,
    onMomentumScrollBegin,
    contentContainerStyle,
    ...restProps
  } = props;
  const flatListRef = (0, _reactNativeReanimated.useAnimatedRef)();
  const handleScroll = (0, _useScrollHandlers.useScrollHandlers)({
    onScroll,
    onScrollEndDrag,
    onScrollBeginDrag,
    onMomentumScrollEnd,
    onMomentumScrollBegin
  });
  const {
    animatedTranslateYSV
  } = (0, _Header.useHeaderContext)();
  const {
    tabViewHeaderLayout,
    tabBarLayout,
    tabViewCarouselLayout
  } = (0, _Internal.useInternalContext)();
  const scrollGesture = (0, _react.useMemo)(() => _reactNativeGestureHandler.Gesture.Native().shouldCancelWhenOutside(false).disallowInterruption(true), []);
  const animatedContentContainerStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    return {
      transform: [{
        translateY: animatedTranslateYSV.value
      }]
    };
  }, [animatedTranslateYSV]);
  const resolvedContentContainerStyle = (0, _react.useMemo)(() => {
    if (_scrollable.SHOULD_RENDER_ABSOLUTE_HEADER) {
      return [contentContainerStyle, {
        paddingTop: tabBarLayout.height + tabViewHeaderLayout.height,
        minHeight: tabViewCarouselLayout.height + tabViewHeaderLayout.height
      }];
    }
    return [contentContainerStyle, animatedContentContainerStyle, {
      paddingBottom: tabViewHeaderLayout.height,
      minHeight: tabViewCarouselLayout.height + tabViewHeaderLayout.height
    }];
  }, [contentContainerStyle, animatedContentContainerStyle, tabBarLayout.height, tabViewHeaderLayout.height, tabViewCarouselLayout.height]);
  (0, _react.useImperativeHandle)(ref, () => flatListRef.current);
  (0, _useSyncScrollWithPanTranslation.useSyncScrollWithPanTranslation)(flatListRef);

  // Cast needed: Reanimated 4's AnimatedFlatList types are stricter than needed
  // for valid prop combinations (animated onScroll + animated ref + animated contentContainerStyle)
  const FlatListComponent = _reactNativeReanimated.default.FlatList;
  return /*#__PURE__*/_react.default.createElement(_reactNativeGestureHandler.GestureDetector, {
    gesture: scrollGesture
  }, /*#__PURE__*/_react.default.createElement(FlatListComponent, _extends({
    ref: flatListRef
  }, restProps, {
    contentContainerStyle: resolvedContentContainerStyle,
    onScroll: handleScroll,
    scrollEventThrottle: 16
  })));
}
const RTVFlatList = exports.RTVFlatList = /*#__PURE__*/_react.default.memo(/*#__PURE__*/(0, _react.forwardRef)(_RTVFlatList));
//# sourceMappingURL=RTVFlatList.js.map
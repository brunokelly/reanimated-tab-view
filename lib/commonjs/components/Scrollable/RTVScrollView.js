"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.RTVScrollViewWithoutScrollHandler = exports.RTVScrollView = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNativeGestureHandler = require("react-native-gesture-handler");
var _reactNativeReanimated = _interopRequireWildcard(require("react-native-reanimated"));
var _Header = require("../../providers/Header");
var _Internal = require("../../providers/Internal");
var _useScrollHandlers = require("../../hooks/scrollable/useScrollHandlers");
var _useSyncScrollWithPanTranslation = require("../../hooks/scrollable/useSyncScrollWithPanTranslation");
var _scrollable = require("../../constants/scrollable");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RTVScrollViewWithoutScrollHandler = exports.RTVScrollViewWithoutScrollHandler = /*#__PURE__*/_react.default.memo(/*#__PURE__*/(0, _react.forwardRef)((props, ref) => {
  //#region props
  const {
    children,
    ...rest
  } = props;
  //#endregion

  //#region context
  const {
    animatedTranslateYSV
  } = (0, _Header.useHeaderContext)();
  const {
    tabViewHeaderLayout,
    tabBarLayout,
    tabViewCarouselLayout
  } = (0, _Internal.useInternalContext)();

  //#endregion

  //#region variables
  const scrollRef = (0, _reactNativeReanimated.useAnimatedRef)();
  const scrollGesture = (0, _react.useMemo)(() => _reactNativeGestureHandler.Gesture.Native().shouldCancelWhenOutside(false).disallowInterruption(true), []);
  //#endregion

  //#region styles
  const animatedContentContainerStyle = (0, _reactNativeReanimated.useAnimatedStyle)(() => {
    return {
      transform: [{
        translateY: animatedTranslateYSV.value
      }]
    };
  }, [animatedTranslateYSV]);
  const translatingContentContainerStyle = (0, _react.useMemo)(() => {
    return [animatedContentContainerStyle, {
      paddingBottom: tabViewHeaderLayout.height,
      minHeight: tabViewCarouselLayout.height + tabViewHeaderLayout.height
    }];
  }, [animatedContentContainerStyle, tabViewCarouselLayout.height, tabViewHeaderLayout.height]);
  const nonTranslatingContentContainerStyle = (0, _react.useMemo)(() => {
    return {
      paddingTop: tabBarLayout.height + tabViewHeaderLayout.height,
      minHeight: tabViewCarouselLayout.height + tabViewHeaderLayout.height
    };
  }, [tabBarLayout.height, tabViewCarouselLayout.height, tabViewHeaderLayout.height]);
  //#endregion

  //#region hooks
  (0, _react.useImperativeHandle)(ref, () => scrollRef.current);
  (0, _useSyncScrollWithPanTranslation.useSyncScrollWithPanTranslation)(scrollRef);
  //#endregion

  //#region render
  return /*#__PURE__*/_react.default.createElement(_reactNativeGestureHandler.GestureDetector, {
    gesture: scrollGesture
  }, /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.ScrollView, _extends({
    ref: scrollRef
  }, rest, {
    scrollEventThrottle: 16
  }), _scrollable.SHOULD_RENDER_ABSOLUTE_HEADER ? /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    style: [nonTranslatingContentContainerStyle]
  }, children) : /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
    style: [translatingContentContainerStyle]
  }, children)));
  //#endregion
}));
const RTVScrollView = exports.RTVScrollView = /*#__PURE__*/_react.default.memo(/*#__PURE__*/(0, _react.forwardRef)((props, ref) => {
  //#region props
  const {
    onScroll,
    onScrollEndDrag,
    onScrollBeginDrag,
    onMomentumScrollEnd,
    onMomentumScrollBegin,
    ...rest
  } = props;
  //#endregion

  //#region variables
  const scrollRef = (0, _reactNativeReanimated.useAnimatedRef)();
  const handleScroll = (0, _useScrollHandlers.useScrollHandlers)({
    onScroll,
    onScrollEndDrag,
    onScrollBeginDrag,
    onMomentumScrollEnd,
    onMomentumScrollBegin
  });
  //#endregion

  //#region hooks
  (0, _react.useImperativeHandle)(ref, () => scrollRef.current);
  //#endregion

  //#region render
  return /*#__PURE__*/_react.default.createElement(RTVScrollViewWithoutScrollHandler, _extends({}, rest, {
    onScroll: handleScroll,
    ref: scrollRef
  }));
  //#endregion
}));
//# sourceMappingURL=RTVScrollView.js.map
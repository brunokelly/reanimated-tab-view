"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactNative = require("react-native");
var _reactNativeGestureHandler = require("react-native-gesture-handler");
var _reactNativeReanimated = _interopRequireDefault(require("react-native-reanimated"));
var _useCarouselSwipe = require("../hooks/useCarouselSwipe");
var _useCarouselLazyLoading = require("../hooks/useCarouselLazyLoading");
var _LazyLoader = _interopRequireDefault(require("./LazyLoader"));
var _SceneWrapper = _interopRequireDefault(require("./SceneWrapper"));
var _Props = require("../providers/Props");
var _Internal = require("../providers/Internal");
var _Jump = require("../providers/Jump");
var _Carousel = require("../providers/Carousel");
var _Scene = require("./Scene");
var _SceneRenderer = require("../providers/SceneRenderer");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TabViewCarouselWithoutProviders = /*#__PURE__*/_react.default.memo(/*#__PURE__*/(0, _react.forwardRef)((_, ref) => {
  //#region context
  const {
    keyboardDismissMode,
    navigationState,
    sceneContainerStyle,
    tabViewCarouselStyle,
    renderScene,
    onSwipeStart,
    onSwipeEnd
  } = (0, _Props.usePropsContext)();
  const {
    initialRouteIndex,
    currentRouteIndex,
    setCurrentRouteIndex,
    setTabViewCarouselLayout
  } = (0, _Internal.useInternalContext)();
  const {
    translationPerSceneContainer
  } = (0, _Carousel.useCarouselContext)();
  //#endregion

  //#region callbacks
  const dismissKeyboard = _reactNative.Keyboard.dismiss;
  const handleSwipeStart = (0, _react.useCallback)(() => {
    onSwipeStart === null || onSwipeStart === void 0 || onSwipeStart();
    if (keyboardDismissMode === 'on-drag') {
      dismissKeyboard();
    }
  }, [dismissKeyboard, keyboardDismissMode, onSwipeStart]);
  const handleSwipeEnd = (0, _react.useCallback)(() => {
    onSwipeEnd === null || onSwipeEnd === void 0 || onSwipeEnd();
  }, [onSwipeEnd]);
  const updateCurrentRouteIndex = (0, _react.useCallback)(updatedIndex => {
    const prevCurrentRouteIndex = currentRouteIndex;
    setCurrentRouteIndex(updatedIndex);
    if (updatedIndex !== prevCurrentRouteIndex) {
      if (keyboardDismissMode === 'auto') {
        _reactNative.Keyboard.dismiss();
      }
    }
  }, [currentRouteIndex, setCurrentRouteIndex, keyboardDismissMode]);
  const onTabViewCarouselLayout = (0, _react.useCallback)(({
    nativeEvent
  }) => {
    const {
      width,
      height
    } = nativeEvent.layout;
    setTabViewCarouselLayout(prevLayout => ({
      ...prevLayout,
      width,
      height
    }));
  }, [setTabViewCarouselLayout]);
  //#endregion

  //#region hooks
  const {
    isLazyLoadingEnabled,
    handleSceneMount,
    computeShouldRenderRoute
  } = (0, _useCarouselLazyLoading.useCarouselLazyLoading)();
  const jumpToRoute = (0, _useCarouselSwipe.useCarouselJumpToIndex)(updateCurrentRouteIndex);
  const swipePanGesture = (0, _useCarouselSwipe.useCarouselSwipePanGesture)(updateCurrentRouteIndex, handleSwipeStart, handleSwipeEnd);
  const swipeTranslationAnimatedStyle = (0, _useCarouselSwipe.useCarouselSwipeTranslationAnimatedStyle)();
  (0, _react.useImperativeHandle)(ref, () => ({
    jumpToRoute
  }), [jumpToRoute]);
  //#endregion

  //#region render
  return /*#__PURE__*/_react.default.createElement(_reactNativeGestureHandler.GestureDetector, {
    gesture: swipePanGesture
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: [styles.container, tabViewCarouselStyle],
    onLayout: onTabViewCarouselLayout
  }, navigationState.routes.map((route, index) => {
    const shouldRender = computeShouldRenderRoute(index);
    const renderOffset = index * translationPerSceneContainer;
    return /*#__PURE__*/_react.default.createElement(_reactNativeReanimated.default.View, {
      key: route.key,
      style: [styles.sceneContainer, {
        left: renderOffset
      }, sceneContainerStyle, swipeTranslationAnimatedStyle]
    }, /*#__PURE__*/_react.default.createElement(_SceneWrapper.default, {
      routeIndex: index
    }, shouldRender && /*#__PURE__*/_react.default.createElement(_LazyLoader.default, {
      shouldLazyLoad: index !== initialRouteIndex && isLazyLoadingEnabled,
      onMount: () => handleSceneMount(index)
    }, /*#__PURE__*/_react.default.createElement(_SceneRenderer.SceneRendererContextProvider, {
      index: index
    }, /*#__PURE__*/_react.default.createElement(_Scene.Scene, {
      renderScene: renderScene,
      route: route
    })))));
  })));
})
//#endregion
);
const TabViewCarousel = /*#__PURE__*/_react.default.memo(/*#__PURE__*/(0, _react.forwardRef)((props, ref) => {
  return /*#__PURE__*/_react.default.createElement(_Carousel.CarouselContextProvider, null, /*#__PURE__*/_react.default.createElement(_Jump.JumpContextProvider, null, /*#__PURE__*/_react.default.createElement(TabViewCarouselWithoutProviders, _extends({}, props, {
    ref: ref
  }))));
}));
var _default = exports.default = TabViewCarousel;
const styles = _reactNative.StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    overflow: 'hidden'
  },
  sceneContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 0
  },
  prevRouteSceneWrapper: {
    width: '100%',
    height: '100%'
  }
});
//# sourceMappingURL=TabViewCarousel.js.map
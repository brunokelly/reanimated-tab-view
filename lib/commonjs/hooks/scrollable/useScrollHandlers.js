"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useScrollHandlers = void 0;
var _reactNativeReanimated = require("react-native-reanimated");
var _scrollable = require("../../constants/scrollable");
var _Header = require("../../providers/Header");
var _SceneRenderer = require("../../providers/SceneRenderer");
const useScrollHandlers = ({
  onScroll: _onScroll,
  onScrollEndDrag: _onScrollEndDrag,
  onScrollBeginDrag: _onScrollBeginDrag,
  onMomentumScrollEnd: _onMomentumScrollEnd,
  onMomentumScrollBegin: _onMomentumScrollBegin
}) => {
  const {
    animatedTranslateYSV,
    translateYBoundsUpperSV,
    gestureSourceSV
  } = (0, _Header.useHeaderContext)();
  const {
    isRouteFocusedSV,
    scrollYSV
  } = (0, _SceneRenderer.useSceneRendererContext)();
  const handleScroll = (0, _reactNativeReanimated.useAnimatedScrollHandler)({
    onScroll: event => {
      scrollYSV.value = event.contentOffset.y;
      if (isRouteFocusedSV.value) {
        if (gestureSourceSV.value === _scrollable.GestureSource.SCROLL) {
          animatedTranslateYSV.value = Math.min(Math.max(event.contentOffset.y, 0), translateYBoundsUpperSV.value);
        }
      }
      if (_onScroll) {
        (0, _reactNativeReanimated.runOnJS)(_onScroll)({
          nativeEvent: event
        });
      }
    },
    onBeginDrag: event => {
      if (isRouteFocusedSV.value) {
        (0, _reactNativeReanimated.cancelAnimation)(animatedTranslateYSV);
        gestureSourceSV.value = _scrollable.GestureSource.SCROLL;
      }
      if (_onScrollBeginDrag) {
        (0, _reactNativeReanimated.runOnJS)(_onScrollBeginDrag)({
          nativeEvent: event
        });
      }
    },
    onEndDrag: event => {
      if (_onScrollEndDrag) {
        (0, _reactNativeReanimated.runOnJS)(_onScrollEndDrag)({
          nativeEvent: event
        });
      }
    },
    onMomentumEnd: event => {
      if (_onMomentumScrollEnd) {
        (0, _reactNativeReanimated.runOnJS)(_onMomentumScrollEnd)({
          nativeEvent: event
        });
      }
    },
    onMomentumBegin: event => {
      if (_onMomentumScrollBegin) {
        (0, _reactNativeReanimated.runOnJS)(_onMomentumScrollBegin)({
          nativeEvent: event
        });
      }
    }
  });
  return handleScroll;
};
exports.useScrollHandlers = useScrollHandlers;
//# sourceMappingURL=useScrollHandlers.js.map
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSyncScrollWithPanTranslation = void 0;
var _reactNativeReanimated = require("react-native-reanimated");
var _Header = require("../../providers/Header");
var _SceneRenderer = require("../../providers/SceneRenderer");
var _scrollable = require("../../constants/scrollable");
const useSyncScrollWithPanTranslation = scrollRef => {
  const {
    animatedTranslateYSV,
    gestureSourceSV,
    translateYBoundsUpperSV
  } = (0, _Header.useHeaderContext)();
  const {
    isRouteFocusedSV,
    scrollYSV
  } = (0, _SceneRenderer.useSceneRendererContext)();
  (0, _reactNativeReanimated.useAnimatedReaction)(() => animatedTranslateYSV.value, animatedTranslateY => {
    const scrollToY = animatedTranslateY;
    const translateYBoundsUpper = translateYBoundsUpperSV.value;
    if (!isRouteFocusedSV.value && (scrollToY < translateYBoundsUpper || scrollToY === translateYBoundsUpper && scrollYSV.value <= translateYBoundsUpper)) {
      (0, _reactNativeReanimated.scrollTo)(scrollRef, 0, scrollToY, false);
    } else {
      if (gestureSourceSV.value === _scrollable.GestureSource.PAN) {
        (0, _reactNativeReanimated.scrollTo)(scrollRef, 0, scrollToY, false);
      }
    }
  }, [animatedTranslateYSV, gestureSourceSV, isRouteFocusedSV, scrollRef, scrollYSV, translateYBoundsUpperSV]);
};
exports.useSyncScrollWithPanTranslation = useSyncScrollWithPanTranslation;
//# sourceMappingURL=useSyncScrollWithPanTranslation.js.map
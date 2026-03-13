import { cancelAnimation, runOnJS, useAnimatedScrollHandler } from 'react-native-reanimated';
import { GestureSource } from '../../constants/scrollable';
import { useHeaderContext } from '../../providers/Header';
import { useSceneRendererContext } from '../../providers/SceneRenderer';
export const useScrollHandlers = ({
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
  } = useHeaderContext();
  const {
    isRouteFocusedSV,
    scrollYSV
  } = useSceneRendererContext();
  const handleScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollYSV.value = event.contentOffset.y;
      if (isRouteFocusedSV.value) {
        if (gestureSourceSV.value === GestureSource.SCROLL) {
          animatedTranslateYSV.value = Math.min(Math.max(event.contentOffset.y, 0), translateYBoundsUpperSV.value);
        }
      }
      if (_onScroll) {
        runOnJS(_onScroll)({
          nativeEvent: event
        });
      }
    },
    onBeginDrag: event => {
      if (isRouteFocusedSV.value) {
        cancelAnimation(animatedTranslateYSV);
        gestureSourceSV.value = GestureSource.SCROLL;
      }
      if (_onScrollBeginDrag) {
        runOnJS(_onScrollBeginDrag)({
          nativeEvent: event
        });
      }
    },
    onEndDrag: event => {
      if (_onScrollEndDrag) {
        runOnJS(_onScrollEndDrag)({
          nativeEvent: event
        });
      }
    },
    onMomentumEnd: event => {
      if (_onMomentumScrollEnd) {
        runOnJS(_onMomentumScrollEnd)({
          nativeEvent: event
        });
      }
    },
    onMomentumBegin: event => {
      if (_onMomentumScrollBegin) {
        runOnJS(_onMomentumScrollBegin)({
          nativeEvent: event
        });
      }
    }
  });
  return handleScroll;
};
//# sourceMappingURL=useScrollHandlers.js.map
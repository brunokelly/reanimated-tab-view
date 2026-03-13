function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React, { forwardRef, useImperativeHandle, useMemo } from 'react';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedRef, useAnimatedStyle } from 'react-native-reanimated';
import { useScrollHandlers } from '../../hooks/scrollable/useScrollHandlers';
import { useHeaderContext } from '../../providers/Header';
import { useInternalContext } from '../../providers/Internal';
import { useSyncScrollWithPanTranslation } from '../../hooks/scrollable/useSyncScrollWithPanTranslation';
import { SHOULD_RENDER_ABSOLUTE_HEADER } from '../../constants/scrollable';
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
  const flatListRef = useAnimatedRef();
  const handleScroll = useScrollHandlers({
    onScroll,
    onScrollEndDrag,
    onScrollBeginDrag,
    onMomentumScrollEnd,
    onMomentumScrollBegin
  });
  const {
    animatedTranslateYSV
  } = useHeaderContext();
  const {
    tabViewHeaderLayout,
    tabBarLayout,
    tabViewCarouselLayout
  } = useInternalContext();
  const scrollGesture = useMemo(() => Gesture.Native().shouldCancelWhenOutside(false).disallowInterruption(true), []);
  const animatedContentContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [{
        translateY: animatedTranslateYSV.value
      }]
    };
  }, [animatedTranslateYSV]);
  const resolvedContentContainerStyle = useMemo(() => {
    if (SHOULD_RENDER_ABSOLUTE_HEADER) {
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
  useImperativeHandle(ref, () => flatListRef.current);
  useSyncScrollWithPanTranslation(flatListRef);

  // Cast needed: Reanimated 4's AnimatedFlatList types are stricter than needed
  // for valid prop combinations (animated onScroll + animated ref + animated contentContainerStyle)
  const FlatListComponent = Animated.FlatList;
  return /*#__PURE__*/React.createElement(GestureDetector, {
    gesture: scrollGesture
  }, /*#__PURE__*/React.createElement(FlatListComponent, _extends({
    ref: flatListRef
  }, restProps, {
    contentContainerStyle: resolvedContentContainerStyle,
    onScroll: handleScroll,
    scrollEventThrottle: 16
  })));
}
export const RTVFlatList = /*#__PURE__*/React.memo(/*#__PURE__*/forwardRef(_RTVFlatList));
//# sourceMappingURL=RTVFlatList.js.map
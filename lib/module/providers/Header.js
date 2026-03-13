import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { makeMutable, useSharedValue } from 'react-native-reanimated';
import { useInternalContext } from './Internal';
import { GestureSource } from '../constants/scrollable';
const HeaderContext = /*#__PURE__*/createContext({
  animatedTranslateYSV: makeMutable(0),
  gestureSourceSV: makeMutable(GestureSource.SCROLL),
  translateYBoundsUpperSV: makeMutable(0)
});
export const HeaderContextProvider = /*#__PURE__*/React.memo(function HeaderContextProvider({
  children
}) {
  const animatedTranslateYSV = useSharedValue(0);
  const gestureSourceSV = useSharedValue(GestureSource.SCROLL);
  const {
    tabViewHeaderLayout
  } = useInternalContext();
  const translateYBoundsUpperSV = useSharedValue(tabViewHeaderLayout.height);
  useEffect(() => {
    translateYBoundsUpperSV.value = tabViewHeaderLayout.height;
  }, [tabViewHeaderLayout.height, translateYBoundsUpperSV]);
  const value = useMemo(() => ({
    animatedTranslateYSV,
    translateYBoundsUpperSV,
    gestureSourceSV
  }), [animatedTranslateYSV, translateYBoundsUpperSV, gestureSourceSV]);
  return /*#__PURE__*/React.createElement(HeaderContext.Provider, {
    value: value
  }, children);
});
export const useHeaderContext = () => useContext(HeaderContext);
//# sourceMappingURL=Header.js.map
import React, { createContext, useContext, useMemo } from 'react';
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';
import { useInternalContext } from '../providers/Internal';
const SceneRendererContext = /*#__PURE__*/createContext({
  isRouteFocusedSV: {
    value: false
  },
  scrollYSV: {
    value: 0
  }
});
export const SceneRendererContextProvider = /*#__PURE__*/React.memo(function SceneRendererContextProvider({
  index,
  children
}) {
  const {
    animatedRouteIndex
  } = useInternalContext();
  const isRouteFocusedSV = useDerivedValue(() => {
    return animatedRouteIndex.value === index;
  }, [index]);
  const scrollYSV = useSharedValue(0);
  const value = useMemo(() => ({
    isRouteFocusedSV,
    scrollYSV
  }), [isRouteFocusedSV, scrollYSV]);
  return /*#__PURE__*/React.createElement(SceneRendererContext.Provider, {
    value: value
  }, children);
});
export const useSceneRendererContext = () => useContext(SceneRendererContext);
//# sourceMappingURL=SceneRenderer.js.map
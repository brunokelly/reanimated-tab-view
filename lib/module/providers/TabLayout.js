import React, { createContext, useContext, useMemo, useState } from 'react';
import { makeMutable, useSharedValue } from 'react-native-reanimated';
import { noop } from '../constants/common';
const TabLayoutContext = /*#__PURE__*/createContext({
  routeIndexToTabContentWidthMap: {},
  setRouteIndexToTabContentWidthMap: noop,
  routeIndexToTabWidthMapSV: makeMutable({}),
  routeIndexToTabOffsetMapSV: makeMutable({}),
  routeIndexToTabContentWidthMapSV: makeMutable({})
});
export const TabLayoutContextProvider = /*#__PURE__*/React.memo(function TabLayoutContextProvider({
  children
}) {
  const [routeIndexToTabContentWidthMap, setRouteIndexToTabContentWidthMap] = useState({});
  const routeIndexToTabWidthMapSV = useSharedValue({});
  const routeIndexToTabOffsetMapSV = useSharedValue({});
  const routeIndexToTabContentWidthMapSV = useSharedValue({});
  const value = useMemo(() => ({
    routeIndexToTabContentWidthMap,
    setRouteIndexToTabContentWidthMap,
    routeIndexToTabWidthMapSV,
    routeIndexToTabOffsetMapSV,
    routeIndexToTabContentWidthMapSV
  }), [routeIndexToTabContentWidthMap, setRouteIndexToTabContentWidthMap, routeIndexToTabWidthMapSV, routeIndexToTabOffsetMapSV, routeIndexToTabContentWidthMapSV]);
  return /*#__PURE__*/React.createElement(TabLayoutContext.Provider, {
    value: value
  }, children);
});
export const useTabLayoutContext = () => useContext(TabLayoutContext);
//# sourceMappingURL=TabLayout.js.map
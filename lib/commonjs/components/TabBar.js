"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TabBar = void 0;
var _reactNative = require("react-native");
var _react = _interopRequireWildcard(require("react"));
var _reactNativeGestureHandler = require("react-native-gesture-handler");
var _TabContent = require("./TabContent");
var _useTabBarAutoScroll = require("../hooks/useTabBarAutoScroll");
var _TabIndicator = _interopRequireDefault(require("./TabIndicator"));
var _tabBar = require("../constants/tabBar");
var _Tab = _interopRequireDefault(require("./Tab"));
var _Props = require("../providers/Props");
var _Internal = require("../providers/Internal");
var _TabContentContainer = _interopRequireDefault(require("./TabContentContainer"));
var _TabLayout = require("../providers/TabLayout");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TabBar = exports.TabBar = /*#__PURE__*/_react.default.memo(props => {
  //#region props
  const {
    activeColor,
    inactiveColor,
    tabContentStyle: tabContentContainerStyle,
    tabStyle,
    labelStyle,
    indicatorStyle,
    style: tabBarContainerStyle,
    getLabelText,
    renderTabContent,
    onTabPress,
    onTabLongPress,
    ...restProps
  } = props;
  //#endregion

  //#region context
  const {
    navigationState,
    tabBarScrollEnabled,
    tabBarDynamicWidthEnabled,
    scrollableTabWidth
  } = (0, _Props.usePropsContext)();
  const {
    currentRouteIndex,
    routes,
    tabBarLayout,
    setTabBarLayout,
    noOfRoutes
  } = (0, _Internal.useInternalContext)();
  const {
    routeIndexToTabContentWidthMap
  } = (0, _TabLayout.useTabLayoutContext)();
  //#endregion

  //#region variables
  const flatListRef = (0, _react.useRef)(null);
  const data = routes;
  //#endregion

  //#region callbacks
  const onTabBarLayout = (0, _react.useCallback)(({
    nativeEvent
  }) => {
    const {
      width,
      height
    } = nativeEvent.layout;
    setTabBarLayout(prevLayout => ({
      ...prevLayout,
      width,
      height
    }));
  }, [setTabBarLayout]);
  //#endregion

  //#region hooks
  const {
    autoScrollToRouteIndex,
    handleScrollToIndexFailed
  } = (0, _useTabBarAutoScroll.useTabBarAutoScroll)(flatListRef, currentRouteIndex, tabBarLayout);
  //#endregion

  //#region render memos
  const renderItem = (0, _react.useCallback)(({
    item,
    index: routeIndex
  }) => {
    const route = item;
    const scene = {
      route
    };
    const handlePressTab = () => {
      onTabPress === null || onTabPress === void 0 || onTabPress(scene);
      autoScrollToRouteIndex(routeIndex);
    };
    const totalTabContentWidth = new Array(noOfRoutes).fill(0).reduce((acc, _, index) => {
      return acc + (routeIndexToTabContentWidthMap[index] ?? 0);
    }, 0);
    const extraPaddingHorizontalPerTab = Math.max(0, (tabBarLayout.width - totalTabContentWidth) / noOfRoutes / 2);
    const fixedWidth = tabBarScrollEnabled ? scrollableTabWidth : tabBarLayout.width / navigationState.routes.length;
    const fixedTabWidthStyle = {
      width: fixedWidth
    };
    const extraPaddingHorizontalPerTabStyle = {
      paddingHorizontal: extraPaddingHorizontalPerTab
    };
    return /*#__PURE__*/_react.default.createElement(_Tab.default, {
      index: routeIndex,
      route: route,
      style: [styles.tab, tabStyle, !tabBarDynamicWidthEnabled && fixedTabWidthStyle, tabBarDynamicWidthEnabled && !tabBarScrollEnabled && extraPaddingHorizontalPerTabStyle],
      onTabPress: handlePressTab,
      onTabLongPress: onTabLongPress
    }, /*#__PURE__*/_react.default.createElement(_TabContentContainer.default, {
      index: routeIndex,
      style: tabContentContainerStyle
    }, activePercentage => renderTabContent ? renderTabContent({
      activePercentage,
      route
    }) : /*#__PURE__*/_react.default.createElement(_TabContent.TabContent, {
      activePercentage: activePercentage,
      activeColor: activeColor,
      inactiveColor: inactiveColor,
      label: getLabelText === null || getLabelText === void 0 ? void 0 : getLabelText({
        route
      }),
      style: tabContentContainerStyle,
      labelStyle: labelStyle
    })));
  }, [routeIndexToTabContentWidthMap, noOfRoutes, tabBarLayout.width, tabBarScrollEnabled, scrollableTabWidth, navigationState.routes.length, tabBarDynamicWidthEnabled, onTabLongPress, tabContentContainerStyle, onTabPress, autoScrollToRouteIndex, renderTabContent, activeColor, inactiveColor, getLabelText, labelStyle, tabStyle]);
  const tabIndicatorComponent = (0, _react.useMemo)(() => {
    return /*#__PURE__*/_react.default.createElement(_TabIndicator.default, {
      style: indicatorStyle
    });
  }, [indicatorStyle]);
  //#endregion

  //#region render
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: [styles.tabBarContainer, tabBarContainerStyle],
    onLayout: onTabBarLayout
  }, tabBarScrollEnabled ? /*#__PURE__*/_react.default.createElement(_reactNativeGestureHandler.FlatList, _extends({
    ref: flatListRef
  }, restProps, {
    horizontal: true,
    data: data,
    renderItem: renderItem,
    removeClippedSubviews: false,
    scrollEnabled: tabBarScrollEnabled,
    showsHorizontalScrollIndicator: false,
    onScrollToIndexFailed: handleScrollToIndexFailed,
    ListHeaderComponent: tabIndicatorComponent,
    style: styles.tabBar
  })) : /*#__PURE__*/_react.default.createElement(_reactNative.View, _extends({}, restProps, {
    style: [styles.tabBar, styles.nonScrollableTabBar]
  }), routes.map((route, index) => /*#__PURE__*/_react.default.createElement(_react.default.Fragment, {
    key: route.key
  }, renderItem({
    item: route,
    index
  }))), /*#__PURE__*/_react.default.createElement(_TabIndicator.default, {
    style: indicatorStyle
  })));
  //#endregion
});
const styles = _reactNative.StyleSheet.create({
  tabBarContainer: {
    backgroundColor: '#25A0F6',
    height: _tabBar.TAB_BAR_HEIGHT
  },
  tabBar: {
    height: '100%'
  },
  nonScrollableTabBar: {
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10
  }
});
//# sourceMappingURL=TabBar.js.map
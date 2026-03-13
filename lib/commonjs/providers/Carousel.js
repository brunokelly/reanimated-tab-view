"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useCarouselContext = exports.CarouselContextProvider = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Internal = require("./Internal");
var _reactNativeReanimated = require("react-native-reanimated");
var _Props = require("./Props");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const CarouselContext = /*#__PURE__*/(0, _react.createContext)({
  translationPerSceneContainer: 0,
  swipeTranslationXSV: (0, _reactNativeReanimated.makeMutable)(0),
  currentRouteIndexSV: (0, _reactNativeReanimated.makeMutable)(0)
});
const CarouselContextProvider = exports.CarouselContextProvider = /*#__PURE__*/_react.default.memo(function CarouselContextProvider({
  children
}) {
  //#region context
  const {
    navigationState,
    sceneContainerGap
  } = (0, _Props.usePropsContext)();
  const {
    tabViewLayout,
    initialRouteIndex
  } = (0, _Internal.useInternalContext)();
  //#endregion

  //#region variables
  const translationPerSceneContainer = (0, _react.useMemo)(() => tabViewLayout.width + sceneContainerGap, [tabViewLayout.width, sceneContainerGap]);
  const swipeTranslationXSV = (0, _reactNativeReanimated.useSharedValue)(-navigationState.index * translationPerSceneContainer);
  const currentRouteIndexSV = (0, _reactNativeReanimated.useSharedValue)(initialRouteIndex);
  //endregion

  const value = (0, _react.useMemo)(() => ({
    translationPerSceneContainer,
    swipeTranslationXSV,
    currentRouteIndexSV
  }), [translationPerSceneContainer, swipeTranslationXSV, currentRouteIndexSV]);
  return /*#__PURE__*/_react.default.createElement(CarouselContext.Provider, {
    value: value
  }, children);
});
const useCarouselContext = () => (0, _react.useContext)(CarouselContext);
exports.useCarouselContext = useCarouselContext;
//# sourceMappingURL=Carousel.js.map
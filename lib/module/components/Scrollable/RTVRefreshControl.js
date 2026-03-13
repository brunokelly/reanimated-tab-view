function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import React from 'react';
import { RefreshControl } from 'react-native';
import { useRefreshControl } from '../../hooks/scrollable/useRefreshControl';
export const RTVRefreshControl = /*#__PURE__*/React.memo(function RTVRefreshControl(props) {
  const {
    progressViewOffset
  } = useRefreshControl();
  return /*#__PURE__*/React.createElement(RefreshControl, _extends({}, props, {
    progressViewOffset: progressViewOffset
  }));
});
//# sourceMappingURL=RTVRefreshControl.js.map
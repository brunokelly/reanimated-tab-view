import React from 'react';
import { type TabViewMethods } from '../types/TabView';
import type { Layout } from '../types/common';
export declare const TabViewWithoutProviders: React.MemoExoticComponent<() => React.JSX.Element>;
export declare const TabView: React.NamedExoticComponent<Omit<import("react-native").ViewProps, "children"> & {
    onIndexChange: (index: number) => void;
    navigationState: import("../types/common").NavigationState;
    renderScene: (props: import("../types/common").SceneRendererProps) => React.ReactNode;
    animatedRouteIndex?: import("react-native-reanimated").SharedValue<number>;
    tabBarConfig?: import("../types/TabView").TabBarConfig;
    jumpMode?: import("../types/TabView").JumpMode;
    initialLayout?: {
        tabView?: Partial<Layout>;
        tabViewHeader?: Partial<Layout>;
        tabBar?: Partial<Layout>;
    };
    sceneContainerStyle?: import("react-native").StyleProp<import("react-native").ViewStyle>;
    tabViewCarouselStyle?: import("react-native").StyleProp<import("react-native").ViewStyle>;
    sceneContainerGap?: number;
    style?: import("react-native").StyleProp<import("react-native").ViewStyle>;
    keyboardDismissMode?: import("../types/TabView").KeyboardDismissMode;
    swipeEnabled?: boolean;
    renderMode?: import("../types/TabView").RenderMode;
    renderHeader?: (props: import("../types/common").HeaderRendererProps) => React.ReactNode;
    onSwipeStart?: () => void;
    onSwipeEnd?: () => void;
} & React.RefAttributes<TabViewMethods>>;
//# sourceMappingURL=TabView.d.ts.map
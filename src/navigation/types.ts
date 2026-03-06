import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
    Home: undefined;
    Search: undefined;
    Cart: undefined;
    Favorites: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    MainTabs: NavigatorScreenParams<MainTabParamList>;
    ProductDetail: undefined; // To replace the standalone one
    Checkout: undefined;
    OrderHistory: undefined;
    Settings: undefined;
};

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Colors } from '../constants/colors';
import { useStore } from '../store/useStore';

// Screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CartScreen from '../screens/CartScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    const cartLength = useStore((state) => state.cart.length);

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size, focused }) => {
                    let iconName = '🏠';
                    if (route.name === 'Search') iconName = '🔍';
                    else if (route.name === 'Cart') iconName = '🛒';
                    else if (route.name === 'Favorites') iconName = '❤️';
                    else if (route.name === 'Profile') iconName = '👤';

                    return (
                        <View>
                            <Text style={{ fontSize: size > 20 ? size : 20, color, opacity: focused ? 1 : 0.6 }}>{iconName}</Text>
                            {route.name === 'Cart' && cartLength > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{cartLength > 9 ? '9+' : cartLength}</Text>
                                </View>
                            )}
                        </View>
                    );
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Search" component={SearchScreen} />
            <Tab.Screen name="Cart" component={CartScreen} />
            <Tab.Screen name="Favorites" component={FavoritesScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    badge: {
        position: 'absolute',
        right: -10,
        top: -5,
        backgroundColor: Colors.error,
        borderRadius: 8,
        width: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    }
});

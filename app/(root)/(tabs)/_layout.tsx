import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Tabs, useSegments } from "expo-router";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ProfileIcon from "@/assets/icons/Home/ProfileIcon";
import ShoppingCartIcon from "@/assets/icons/Home/ShoppingCart";
import ExcursionsIcon from "@/assets/icons/Home/ExcursionsIcon";
import TripsIcon from "@/assets/icons/Home/TripsIcon";
import HomeIcon from "@/assets/icons/Home/HomeIcon";
import HomeIconActive from "@/assets/icons/Home/HomeIconActive";
import ExcursionsIconActive from "@/assets/icons/Home/ExcursionsIconActive";
import TripsIconActive from "@/assets/icons/Home/TripsIconActive";

export default function Layout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  console.log(segments[2]);

  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        tabBarBackground: () => (
          <BlurView
            intensity={23.1}
            tint="light"
            style={[StyleSheet.absoluteFill, styles.blurBackground]}
          />
        ),
        tabBarStyle: { 
          ...styles.tabBarContainer,
          marginBottom: insets.bottom + 16,
          display: segments[2] === "profile" || segments[2] === "cart" ? "none" : "flex",
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconWrapper, { width: focused ? 90 : 120 }]}>
              {focused ? (
                <View style={styles.activeIconContainer}>
                  <HomeIconActive />
                  <Text style={styles.activeLabelText}>Home</Text>
                </View>
              ) : (
                <HomeIcon />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          headerShown: false,
          tabBarIcon: () => (
            <View style={styles.iconWrapper}>
              <ShoppingCartIcon />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="excursions"
        options={{
          title: "Excursions",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconWrapper, { width: focused ? 120 : 120 }]}>
              {focused ? (
                <View
                  style={[styles.activeIconContainer, { marginHorizontal: 10 }]}
                >
                  <ExcursionsIconActive />
                  <Text style={styles.activeLabelText}>Excursions</Text>
                </View>
              ) : (
                <ExcursionsIcon />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="trips"
        options={{
          title: "My Trips",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <View style={[styles.iconWrapper, { width: focused ? 104 : 120 }]}>
              {focused ? (
                <View style={styles.activeIconContainer}>
                  <TripsIconActive />
                  <Text style={styles.activeLabelText}>My Trips</Text>
                </View>
              ) : (
                <TripsIcon />
              )}
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: () => (
            <View style={styles.iconWrapper}>
              <ProfileIcon />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  blurBackground: {
    borderRadius: 100,
    overflow: "hidden",
  },
  tabBarContainer: {
    // display:"none",
    backgroundColor: "transparent",
    height: 64,
    borderRadius: 200,
    marginHorizontal: 24,
    paddingTop: 5.5,
    paddingHorizontal: 20,
    position: "absolute",
    borderTopWidth: 0,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  activeIconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    height: 40,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#D8D8D8",
    borderRadius: 100,
    backgroundColor: "transparent",
  },
  activeLabelText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#2f51a1",
  },
});

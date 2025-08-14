import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { router } from "expo-router";
import { ToLeftArrowIcon } from "@/assets/icons/Excursions/ToLeftArrowIcon";
import Ring from "@/assets/icons/Home/Ring";

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  showNotificationButton?: boolean;
  backRoute?: "/" | "/home" | "/(auth)/signin" | "/(auth)/changePassword";
  notificationRoute?:
    | "/"
    | "/home"
    | "/(auth)/signin"
    | "/(auth)/changePassword";
  onBackPress?: () => void;
  onNotificationPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = true,
  showNotificationButton = true,
  backRoute,
  notificationRoute = "/(auth)/signin",
  onBackPress,
  onNotificationPress,
}) => {
  return (
    <View style={styles.headerContent}>
      <View>
        {showBackButton && (
          <TouchableOpacity
            onPress={
              onBackPress ||
              (() => (backRoute ? router.push(backRoute) : router.back()))
            }
            activeOpacity={0.8}
            style={styles.backButton}
          >
            <BlurView
              intensity={23.1}
              tint="light"
              style={StyleSheet.absoluteFill}
            />
            <ToLeftArrowIcon />
          </TouchableOpacity>
        )}
      </View>
      <View>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <View>
        {showNotificationButton && (
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={
              onNotificationPress || (() => router.replace(notificationRoute))
            }
            activeOpacity={0.8}
          >
            <BlurView
              intensity={23.1}
              tint="light"
              style={StyleSheet.absoluteFill}
            />
            <Ring />
            <View style={styles.notificationBadge}></View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerBackground: {
    flex: 1,
  },
  headerContent: {
    marginTop: 53,
    marginBottom: 29,
    marginHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 48,
    height: 48,
    overflow: "hidden",
    borderRadius: 500,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  notificationButton: {
    width: 48,
    height: 48,
    padding: 6,
    borderRadius: 200,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  notificationBadge: {
    width: 9,
    height: 9,
    borderRadius: 200,
    backgroundColor: "#F68924",
    position: "absolute",
    borderWidth: 1,
    borderColor: "white",
    top: 14,
    right: 12,
  },
});

export default Header;

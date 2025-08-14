import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { StyleSheet, View } from "react-native";
import React from "react";

export const ExcirsionByIdSkeleton = () => {
  const opacity = useSharedValue(0.5);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 1000 }),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[styles.vibeItem, animatedStyle]}
    >
      <View style={[styles.vibeImage, styles.skeletonImage]} />
      <View style={[styles.feelings]}>
        <View
          style={[
            { width: 91, height: 91, borderRadius: 10, marginTop: 16 },
            styles.skeletonImage,
          ]}
        />
        <View
          style={[
            { width: 91, height: 91, borderRadius: 10, marginTop: 16 },
            styles.skeletonImage,
          ]}
        />
        <View
          style={[
            { width: 91, height: 91, borderRadius: 10, marginTop: 16 },
            styles.skeletonImage,
          ]}
        />
      </View>
      <View style={{ marginTop: 30, gap: 5 }}>
        <View
          style={[
            { width: 346, height: 15, borderRadius: 5 },
            styles.skeletonImage,
          ]}
        />
        <View
          style={[
            { width: 346, height: 15, borderRadius: 5 },
            styles.skeletonImage,
          ]}
        />
        <View
          style={[
            { width: 346, height: 15, borderRadius: 5 },
            styles.skeletonImage,
          ]}
        />
        <View
          style={[
            { width: 346, height: 15, borderRadius: 5 },
            styles.skeletonImage,
          ]}
        />
      </View>
      <View style={{ marginTop: 30, gap: 5 }}>
        <View
          style={[
            { width: 146, height: 15, borderRadius: 5, alignSelf: "flex-start" },
            styles.skeletonImage,
          ]}
        />
        <View style={{ marginTop: 30, gap: 10, flexDirection: "row" }}>
          <View
            style={[
              { width: 80, height: 80, borderRadius: 5 },
              styles.skeletonImage,
            ]}
          />
          <View
            style={[
              { width: 80, height: 80, borderRadius: 5 },
              styles.skeletonImage,
            ]}
          />
          <View
            style={[
              { width: 80, height: 80, borderRadius: 5 },
              styles.skeletonImage,
            ]}
          />
          <View
            style={[
              { width: 80, height: 80, borderRadius: 5 },
              styles.skeletonImage,
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  vibeImage: {
    width: "100%",
    height: 383,
    borderRadius: 20,
  },
  feelings: {
    flexDirection: "row",
    gap: 16,
  },
  skeletonImage: {
    backgroundColor: "#E1E1E1",
  },
  vibeItem: {
    alignItems: "center",
    flex: 1,
  },
});
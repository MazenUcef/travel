import React from "react";
import {
  FlatList,
  Image,
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { Feeling } from "@/types";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useTranslation } from "react-i18next";

const VibeSection = () => {
  const { t } = useTranslation();
  const { data, status } = useSelector((state: RootState) => state.vibes);

  const SkeletonVibeItem = () => {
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
      </Animated.View>
    );
  };

  const renderVibeItem = ({ item }: { item: Feeling }) => (
    <TouchableOpacity style={styles.vibeItem}>
      {item.icon ? (
        <Image
          source={{ uri: String(item.icon) || "" }}
          style={styles.vibeImage}
          resizeMode="contain"
        />
      ) : (
        <View style={{ marginRight: 10 }}>
          <SkeletonVibeItem />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.headerText}>{t('Home.vibeQuestion')}</Text>
      </View>
      <View style={styles.listContainer}>
        {status === "loading" ? (
          <FlatList
            data={[1, 2, 3, 4, 5]}
            renderItem={() => <SkeletonVibeItem />}
            keyExtractor={(item) => item.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <FlatList
            data={data}
            renderItem={renderVibeItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 16,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "700",
  },
  listContainer: {
    marginBottom: 24,
  },
  listContent: {
    paddingRight: 24,
  },
  vibeItem: {
    alignItems: "center",
    width: 100,
    marginRight: 8,
  },
  vibeImage: {
    width: 100,
    height: 100,
    borderRadius: 20,
  },
  skeletonImage: {
    backgroundColor: "#E1E1E1",
  },
  skeletonText: {
    width: 60,
    height: 12,
    backgroundColor: "#E1E1E1",
    marginTop: 8,
    borderRadius: 4,
  },
});

export default VibeSection;
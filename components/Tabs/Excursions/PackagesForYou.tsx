import React, { useCallback, useEffect } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Images } from "@/constants";
import { ArrowRightBlue } from "@/assets/icons/Home/ArrowRightBlue";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { clearPackages, getPackages } from "@/redux/slices/PackagesSlice";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { Package } from "@/types";

const PackagesForYou = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    data: packages,
    status: packagesStatus,
    page,
    hasMore,
  } = useSelector((state: RootState) => state.packages);

  const loadInitialPackages = useCallback(async () => {
    await dispatch(clearPackages());
    const params = {
      page: 1,
    };
    await dispatch(getPackages(params));
  }, []);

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

  const loadMorePackages = useCallback(() => {
    if (hasMore && packagesStatus !== "loading") {
      dispatch(getPackages({ page }));
    }
  }, [hasMore, packagesStatus, page, dispatch]);

  useEffect(() => {
    loadInitialPackages();
  }, []);

  const renderFooter = () => {
    if (packagesStatus === "loading" && packages.length > 0) {
      return <SkeletonVibeItem />;
    }
    return null;
  };

  const renderPackagesForYouItem = ({ item }: { item: Package }) => (
    <View style={styles.itemContainer}>
      <View style={styles.imageStackContainer}>
        <Image
          source={item.images?.[2] ? { uri: String(item.images[2]) } : Images.SeaGirl}
          style={styles.secondaryImageLeft}
        />

        <Image
          source={
            item.coverImage ? { uri: String(item.coverImage) } : Images.ParashutingBoy
          }
          style={styles.mainImageBackground}
        />

        <Image
          source={item.images?.[1] ? { uri: String(item.images[1]) } : Images.Safari}
          style={styles.secondaryImageRight}
        />
      </View>
      <View>
        <Text style={{ fontWeight: 700, fontSize: 14 }}>
          {item?.name?.english}
        </Text>
      </View>
    </View>
  );

  return (
    <View>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Packages for you</Text>
        <View style={styles.seeAllContainer}>
          <Text style={styles.seeAllText}>See All</Text>
          <ArrowRightBlue />
        </View>
      </View>
      <View style={styles.listContainer}>
        {packagesStatus === "loading" && packages.length === 0 ? (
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
            data={packages}
            renderItem={renderPackagesForYouItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            onEndReached={loadMorePackages}
            onEndReachedThreshold={0.1}
            ListFooterComponent={renderFooter}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    width: 163,
    height: 198,
    marginRight: 16,
    backgroundColor: "white",
    borderRadius: 24,
    padding: 10,
    overflow: "hidden",
  },
  imageStackContainer: {
    width: "100%",
    height: 120,
    position: "relative",
    marginBottom: 10,
  },
  mainImageBackground: {
    width: 90,
    height: 110,
    position: "absolute",
    left: "50%",
    marginLeft: -45,
    top: 0,
    borderRadius: 16,
    zIndex: 2,
  },
  secondaryImageLeft: {
    width: 70,
    height: 100,
    position: "absolute",
    left: 0,
    top: 5,
    borderRadius: 16,
    zIndex: 1,
  },
  secondaryImageRight: {
    width: 70,
    height: 100,
    position: "absolute",
    right: 0,
    top: 5,
    borderRadius: 16,
    zIndex: 1,
  },
  headerContainer: {
    marginBottom: 16,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 24,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "700",
  },
  seeAllContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "400",
    color: "#2F51A1",
  },
  listContent: {
    paddingRight: 24,
  },
  listContainer: {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  contentContainer: {
    alignSelf: "center",
    width: "90%",
  },
  locationRatingContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  locationContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 3.18,
  },
  locationText: {
    fontSize: 11.12,
    fontWeight: "500",
    color: "white",
  },
  ratingContainer: {
    width: 42.12,
    height: 19.12,
    overflow: "hidden",
    borderRadius: 46.86,
    display: "flex",
    gap: 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "400",
    textDecorationLine: "underline",
    color: "white",
  },
  titleContainer: {
    marginBottom: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
  },
  bottomRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tagButton: {
    width: 63,
    height: 21,
    marginTop: 2,
    borderWidth: 1,
    borderColor: "#32ADE6",
    borderRadius: 500,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  tagText: {
    fontSize: 8,
    fontWeight: "400",
    color: "#32ADE6",
  },
  priceText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#F68924",
  },
  vibeItem: {
    alignItems: "center",
    marginRight: 8,
  },
  vibeImage: {
    width: 163,
    height: 198,
    borderRadius: 20,
  },
  skeletonImage: {
    backgroundColor: "#E1E1E1",
  },
});

export default PackagesForYou;

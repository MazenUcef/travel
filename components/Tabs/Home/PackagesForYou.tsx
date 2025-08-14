import React, { useCallback } from "react";
import {
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Images } from "@/constants";
import { ArrowRightBlue } from "@/assets/icons/Home/ArrowRightBlue";
import { LocationExcursionsIcon } from "@/assets/icons/Home/LocationExcursionsIcon";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getPackages } from "@/redux/slices/PackagesSlice";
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

  const loadMorePackages = useCallback(() => {
    if (hasMore && packagesStatus !== "loading") {
      dispatch(getPackages({ page }));
    }
  }, [hasMore, packagesStatus, page, dispatch]);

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

  const renderPackagesForYouItem = ({ item }: { item: Package }) => (
    <View style={styles.itemContainer}>
      <View>
        <Image
          source={item.images?.[1] ? { uri: String(item.images[1]) } : Images.Safari}
          style={styles.secondaryImageRight}
        />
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
        <View
          style={{
            width: 239,
            height: 294,
            justifyContent: "flex-end",
            paddingBottom: 30,
            paddingHorizontal: 10,
          }}
        >
          <View style={styles.contentContainer}>
            <View style={styles.locationRatingContainer}>
              <View style={styles.locationContainer}>
                <LocationExcursionsIcon />
                <Text style={styles.locationText}>
                  {item.To_City?.name || "N/A"} -{" "}
                  {item.From_City?.name || "N/A"}
                </Text>
              </View>
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.titleText}>
                {item.SubTypeDetails?.name || "Package"}
              </Text>
            </View>
            <View style={styles.bottomRow}>
              <View>
                <TouchableOpacity style={styles.tagButton}>
                  <Text style={styles.tagText}>
                    {item?.Feelings?.[2]?.name || "Tag"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderFooter = () => {
    if (packagesStatus === "loading" && packages.length > 0) {
      return <SkeletonVibeItem />;
    }
    return null;
  };

  if (packagesStatus === "failed") {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Packages for You</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load packages</Text>
          <Button
            title="Try Again"
            onPress={() => dispatch(getPackages({ page: 1 }))}
            color="#2F51A1"
          />
        </View>
      </View>
    );
  }

  if (packagesStatus === "loading" && packages.length === 0) {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Packages for You</Text>
        </View>
        <FlatList
          data={[1, 2, 3]}
          renderItem={() => <SkeletonVibeItem />}
          keyExtractor={(item) => item.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    );
  }

  if (packages.length === 0 && packagesStatus === "succeeded") {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Packages for You</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No packages available</Text>
          <Button
            title="Refresh"
            onPress={() => dispatch(getPackages({ page: 1 }))}
            color="#2F51A1"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Packages for you</Text>
        <View style={styles.seeAllContainer}>
          <Text style={styles.seeAllText}>See All</Text>
          <ArrowRightBlue />
        </View>
      </View>
      <View style={styles.listContainer}>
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
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  mainContainer: {
    marginBottom: 132,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
    errorContainer: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFF5F5",
    borderRadius: 12,
    marginHorizontal: 24,
  },
  errorText: {
    color: "#D32F2F",
    marginBottom: 12,
    textAlign: "center",
  },
  emptyContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
    height: 200,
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
  itemContainer: {
    width: 274,
    height: 294.65,
    marginRight: 16,
    marginLeft: 25,
  },
  secondaryImageRight: {
    width: 239.06,
    height: 253.35,
    position: "absolute",
    borderRadius: 25.41,
    left: 24,
    top: 20,
  },
  secondaryImageLeft: {
    width: 239.06,
    height: 253.35,
    position: "absolute",
    borderRadius: 25.41,
    left: -24,
    top: 20,
  },
  mainImageBackground: {
    width: 239.06,
    height: 294.65,
    position: "absolute",
    borderRadius: 25.41,
    paddingHorizontal: 10.65,
    paddingVertical: 12.65,
  },
  heartButtonContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 140.17,
  },
  heartButton: {
    width: 38.12,
    height: 38.12,
    overflow: "hidden",
    borderRadius: 63.54,
    borderWidth: 1,
    borderColor: "white",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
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
    width: 272,
    height: 294,
    borderRadius: 20,
  },
  skeletonImage: {
    backgroundColor: "#E1E1E1",
  },
});

export default PackagesForYou;

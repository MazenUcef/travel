import React, { useCallback } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Button,
} from "react-native";
import { Images } from "@/constants";
import { ArrowRightBlue } from "@/assets/icons/Home/ArrowRightBlue";
import { RatingStar } from "@/assets/icons/Home/RatingStar";
import { LocationExcursionsIcon } from "@/assets/icons/Home/LocationExcursionsIcon";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { Excursion } from "@/types";
import { router } from "expo-router";
import {
  getFeaturedExcursions,
} from "@/redux/slices/FeaturedExcursionsSlice";
import WishlistButton from "@/components/global/WishlistButton";

const FeaturedExcursions = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const {
    data: featuredExcursions,
    status: featuredExcursionsStatus,
    page,
    hasMore
  } = useSelector((state: RootState) => state.featuredExcursions);

  const tourOperatorCode =
    user?.Family?.FamilyMembers?.find(
      (member) => member.mus_number.toString() === user?.mus_number
    )?.TourOperator || "CAPP";

  const loadMoreExcursions = useCallback(() => {
    if (!hasMore || featuredExcursionsStatus === "loading") return;
    dispatch(
      getFeaturedExcursions({ page, TourOperatorCode: tourOperatorCode })
    );
  }, [hasMore, featuredExcursionsStatus, page, dispatch, tourOperatorCode]);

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

  const renderFeaturedExcursionsItem = ({ item }: { item: Excursion }) => (
    <TouchableOpacity
      onPress={() => router.push(`/excursions/${item.id}`)}
      style={styles.itemContainer}
      activeOpacity={0.8}
    >
      <Image
        source={item.coverImage ? { uri: String(item.coverImage) } : Images.HorseTrip}
        resizeMode="cover"
        style={styles.imageBackground}
      />
      <View style={styles.loveButtonContainer}>
        <WishlistButton excursionId={item.id} />
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.titlePriceContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {item.name?.english || "Excursion"}
          </Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>
              {item.prices[0]?.Price || "50"}$
            </Text>
          </View>
        </View>
        <View style={styles.locationRatingContainer}>
          <View style={styles.locationContainer}>
            <LocationExcursionsIcon />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.region_name || "Unknown location"}
            </Text>
          </View>
          <View style={styles.ratingContainer}>
            <RatingStar />
            <Text style={styles.ratingText}>
              {item.ratings?.toFixed(1) || "4.5"}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (
      featuredExcursionsStatus === "loading" &&
      featuredExcursions.length > 0
    ) {
      return <SkeletonVibeItem />;
    }
    return null;
  };

  if (featuredExcursionsStatus === "failed") {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Featured Excursions</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Failed to load featured excursions
          </Text>
          <Button
            title="Refresh"
            onPress={() =>
              dispatch(
                getFeaturedExcursions({
                  page: 1,
                  TourOperatorCode: tourOperatorCode,
                })
              )
            }
            color="#2F51A1"
          />
        </View>
      </View>
    );
  }

  if (
    featuredExcursionsStatus === "loading" &&
    featuredExcursions.length === 0
  ) {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Featured Excursions</Text>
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

  if (
    featuredExcursions.length === 0 &&
    featuredExcursionsStatus === "succeeded"
  ) {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Featured Excursions</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No featured excursions available</Text>
          <Button
            title="Refresh"
            onPress={() =>
              dispatch(
                getFeaturedExcursions({
                  page: 1,
                  TourOperatorCode: tourOperatorCode,
                })
              )
            }
            color="#2F51A1"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Featured Excursions</Text>
        <TouchableOpacity
          style={styles.seeAllContainer}
          onPress={() => router.push("/excursions")}
        >
          <Text style={styles.seeAllText}>See All</Text>
          <ArrowRightBlue />
        </TouchableOpacity>
      </View>
      <View style={styles.listContainer}>
        <FlatList
          data={featuredExcursions}
          renderItem={renderFeaturedExcursionsItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          onEndReached={loadMoreExcursions}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          contentContainerStyle={styles.listContent}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
        />
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  mainContainer: {
    marginBottom: 44,
  },
  headerContainer: {
    marginBottom: 16,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 24,
  },
  listContent: {
    paddingRight: 24,
  },
  headerTitle: {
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
  listContainer: {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  itemContainer: {
    width: 272,
    height: 231,
    borderRadius: 20,
    backgroundColor: "white",
    marginRight: 16,
    padding: 2,
  },
  imageBackground: {
    width: "100%",
    height: 168,
    borderRadius: 20,
  },
  loveButtonContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    position: "absolute",
    right: 15,
    top: 15,
  },
  contentContainer: {
    alignSelf: "center",
    width: "90%",
  },
  titlePriceContainer: {
    marginBottom: 5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleText: {
    fontSize: 14,
    fontWeight: "600",
    width: 200,
  },
  priceContainer: {
    width: 44,
    height: 26,
    borderRadius: 200,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  priceText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#F68924",
  },
  locationRatingContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  locationContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  locationText: {
    fontSize: 10,
    fontWeight: "500",
  },
  ratingContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "400",
  },
  vibeItem: {
    alignItems: "center",
    marginRight: 8,
  },
  vibeImage: {
    width: 272,
    height: 231,
    borderRadius: 20,
  },
  skeletonImage: {
    backgroundColor: "#E1E1E1",
  },
  footerLoader: {
    width: 272,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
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
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    marginHorizontal: 24,
  },
  emptyText: {
    color: "#666",
    marginBottom: 12,
    textAlign: "center",
  },
});

export default FeaturedExcursions;

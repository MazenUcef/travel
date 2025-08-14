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
import { RatingStar } from "@/assets/icons/Home/RatingStar";
import { router } from "expo-router";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { Excursion } from "@/types";
import { getExcursions } from "@/redux/slices/ExcursionsSlice";
import WishlistButton from "@/components/global/WishlistButton";

const TopExcursions = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const {
    data: excursionsData,
    status: excursionsStatus,
    page,
    hasMore
  } = useSelector((state: RootState) => state.excursions);
  // console.log("data", excursionsData);

  const tourOperatorCode =
    user?.Family?.FamilyMembers?.find(
      (member) => member.mus_number.toString() === user?.mus_number
    )?.TourOperator || "CAPP";

  const loadMoreExcursions = useCallback(() => {
    if (!hasMore || excursionsStatus === "loading") return;
    dispatch(getExcursions({ page, TourOperatorCode: tourOperatorCode }));
  }, [hasMore, excursionsStatus, page, dispatch, tourOperatorCode]);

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

  const renderExcursionsItem = ({ item }: { item: Excursion }) => (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/excursions/[id]",
          params: { id: item.id.toString() },
        })
      }
      style={styles.itemContainer}
      activeOpacity={0.8}
    >
      <Image
        source={item.coverImage ? { uri: String(item.coverImage) } : Images.Parashuting}
        resizeMode="cover"
        style={styles.imageBackground}
      />
      <View style={styles.loveButtonContainer}>
        <WishlistButton excursionId={item.id} />
      </View>
      <View style={styles.priceBadge}>
        <Text style={styles.priceBadgeText}>
          {item.prices[0]?.Price || "50"}$
        </Text>
      </View>
      <View style={styles.contentContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {item.name?.polish}
          </Text>
        </View>
        <View style={styles.ratingReviewsContainer}>
          <View style={styles.ratingContainer}>
            <RatingStar />
            <Text style={styles.ratingText}>
              {item.ratings?.toFixed(1) || "4.5"}
            </Text>
          </View>
          <View>
            <Text style={styles.reviewsText}>
              {item.Reviews?.length || 0} Reviews
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (excursionsStatus === "loading" && excursionsData.length > 0) {
      return <SkeletonVibeItem />;
    }
    return null;
  };

  if (excursionsStatus === "failed") {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Top Rated Excursions</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load excursions</Text>
          <Button
            title="Refresh"
            onPress={() =>
              dispatch(
                getExcursions({ page: 1, TourOperatorCode: tourOperatorCode })
              )
            }
            color="#2F51A1"
          />
        </View>
      </View>
    );
  }

  if (excursionsStatus === "loading" && excursionsData.length === 0) {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Top Rated Excursions</Text>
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

  if (excursionsData.length === 0 && excursionsStatus === "succeeded") {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>Top Rated Excursions</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No excursions available</Text>
          <Button
            title="Refresh"
            onPress={() =>
              dispatch(
                getExcursions({ page: 1, TourOperatorCode: tourOperatorCode })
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
        <Text style={styles.headerTitle}>Top Rated Excursions</Text>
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
          data={excursionsData}
          renderItem={renderExcursionsItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          onEndReached={loadMoreExcursions}
          onEndReachedThreshold={0.1}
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
  footerLoader: {
    width: 188,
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
  headerContainer: {
    marginBottom: 16,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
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
    width: 188,
    height: 246,
    borderRadius: 20,
    backgroundColor: "white",
    marginRight: 16,
    padding: 2,
  },
  imageBackground: {
    width: "100%",
    height: 171,
    marginHorizontal: "auto",
    marginBottom: 20,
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
  priceBadge: {
    position: "absolute",
    bottom: 62,
    left: 30,
    width: 44,
    height: 26,
    backgroundColor: "#F68924",
    borderRadius: 200,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  priceBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },
  contentContainer: {
    alignSelf: "center",
    width: "90%",
  },
  titleContainer: {
    marginBottom: 7,
    alignSelf: "center",
  },
  titleText: {
    fontSize: 14,
    fontWeight: "600",
    color:"black"
  },
  ratingReviewsContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  reviewsText: {
    fontSize: 12,
    fontWeight: "400",
    textDecorationLine: "underline",
  },
  vibeItem: {
    alignItems: "center",
    width: 188,
    height: 246,
    marginRight: 10,
  },
  vibeImage: {
    width: 188,
    height: 246,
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
  listContent: {
    paddingRight: 24,
  },
  footer: {
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default TopExcursions;

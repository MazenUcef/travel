import { LocationExcursionsIcon } from "@/assets/icons/Home/LocationExcursionsIcon";
import { AdultIcon } from "@/assets/icons/Trips/AdultIcon";
import { CalendarIcon } from "@/assets/icons/Trips/Calendar";
import { ClockIcon } from "@/assets/icons/Trips/ClockIcon";
import { Images } from "@/constants";
import { getCartHistory } from "@/redux/slices/MyTripsSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { CartItem } from "@/types";
import { formatGuests } from "@/utils/Operations";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import React, { useCallback } from "react";
import {
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function HistoryTrips() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    history: historyTrips,
    status,
    page,
    hasMore,
    error,
  } = useSelector((state: RootState) => state.cartHistory);

  const loadMoreTrips = useCallback(() => {
    if (!hasMore || status === "loading") return;
    dispatch(getCartHistory({ page }));
  }, [hasMore, status, page, getCartHistory]);

  const SkeletonTripItem = () => {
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
        style={{
          width: 345,
          height: 300,
          marginHorizontal: "auto",
          marginBottom: 24,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: "#E0E5F1",
          paddingBottom: 16,
          overflow: "hidden",
          backgroundColor: "#f5f5f5",
          ...animatedStyle,
        }}
      />
    );
  };

  const renderTripItem = ({ item }: { item: CartItem }) => (
    <View
      style={{
        width: 345,
        marginHorizontal: "auto",
        marginBottom: 24,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "#E0E5F1",
        padding: 16,
        overflow: "hidden",
      }}
    >
      <Image
        source={
          item.Excursion.coverImage
            ? { uri: String(item.Excursion.coverImage) }
            : Images.tripsImage
        }
        style={{
          width: "100%",
          height: 160,
          borderRadius: 16,
          marginBottom: 20,
        }}
        resizeMode="cover"
      />
      <View>
        <View>
          <Text style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>
            {item.Excursion.name?.english || item.Excursion.details.Name}
          </Text>
        </View>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: "row", gap: 5 }}>
            <LocationExcursionsIcon />
            <Text style={{ fontWeight: 500, fontSize: 14, color: "#515B6F" }}>
              {item.Excursion.region_name}
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 5 }}>
            <AdultIcon />
            <Text style={{ fontWeight: 500, fontSize: 14, color: "#515B6F" }}>
              {formatGuests(item.Guests)}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", gap: 5 }}>
              <CalendarIcon />
              <Text
                style={{
                  fontWeight: 500,
                  fontSize: 14,
                  color: "#515B6F",
                }}
              >
                {new Date(item.reservationDate).toLocaleDateString("en-US", {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </Text>
            </View>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <ClockIcon color="#F68924" height={16} width={16} />
              <Text
                style={{
                  fontWeight: 500,
                  fontSize: 14,
                  color: "#515B6F",
                }}
              >
                {item.pickupTime}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 16,
          }}
        >
          <TouchableOpacity
            style={{
              width: 152,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#F1F5F9",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontWeight: 500, fontSize: 14, color: "#2F51A1" }}>
              Leave a Review
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: 152,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#2F51A1",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontWeight: 500, fontSize: 14, color: "white" }}>
              Book Again
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (status === "failed") {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Failed to load history trips</Text>
        <Button
          title="Refresh"
          onPress={() => dispatch(getCartHistory({ page: 1 }))}
          color="#2F51A1"
        />
      </View>
    );
  }

  const renderFooter = () => {
    if (status === "loading" && historyTrips.length > 0) {
      return <SkeletonTripItem />;
    }
    return null;
  };

  if (status === "loading" && historyTrips.length === 0) {
    return (
      <View style={styles.container}>
        <FlatList
          data={[1, 2, 3]}
          renderItem={() => <SkeletonTripItem />}
          keyExtractor={(item) => item.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 24 }}
        />
      </View>
    );
  }

  if (historyTrips.length === 0 && status === "succeeded") {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No history trips found</Text>
        <Button
          title="Refresh"
          onPress={() => dispatch(getCartHistory({ page: 1 }))}
          color="#2F51A1"
        />
      </View>
    );
  }

  return (
    <View style={{ marginBottom: 40 }}>
      <FlatList
        data={historyTrips}
        renderItem={renderTripItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMoreTrips}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        contentContainerStyle={{ padding: 24, paddingBottom: 80 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  clockButton: {
    width: 48,
    height: 48,
    overflow: "hidden",
    borderRadius: 500,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  timelineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 5,
    paddingBottom: 20,
  },
  timelineTitle: {
    fontWeight: "600",
    fontSize: 16,
    lineHeight: 24,
    color: "#000",
  },
  timelineDescription: {
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 24,
    color: "#666",
  },
  timelineTime: {
    fontWeight: "600",
    fontSize: 16,
    lineHeight: 24,
    color: "#000",
    textAlign: "right",
  },
  durationContainer: {
    width: 138,
    height: 32,
    backgroundColor: "#EAEEF6",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  durationText: {
    fontSize: 12,
    fontWeight: "400",
    color: "#000",
  },
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginVertical: 20,
  },
  emptyText: {
    color: "#666",
    textAlign: "center",
    marginVertical: 20,
  },
});

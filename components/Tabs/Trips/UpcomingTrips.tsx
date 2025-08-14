import React, { useCallback } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Button,
  FlatList,
} from "react-native";
import { Images } from "@/constants";
import { ClockIcon } from "@/assets/icons/Trips/ClockIcon";
import { BlurView } from "expo-blur";
import { EditIcon } from "@/assets/icons/Trips/EditIcon";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import { getCartHistory } from "@/redux/slices/MyTripsSlice";
import { CartItem } from "@/types";
import HotelIcon from "@/assets/icons/Excursions/HotelIcon";

const UpcomingTrips = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    upcoming: upcomingTrips,
    status,
    page,
    hasMore,
    error,
  } = useSelector((state: RootState) => state.cartHistory);

  const loadMoreTrips = useCallback(() => {
    if (!hasMore || status === "loading") return;
    dispatch(
      getCartHistory({ page })
    );
  }, [hasMore, status, page, getCartHistory]);

  const renderTripItem = ({ item }: { item: CartItem }) => (
    <View
      style={{
        width: 345,
        marginHorizontal: "auto",
        marginBottom: 24,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "#E0E5F1",
        paddingBottom: 16,
        overflow: "hidden",
      }}
    >
      <ImageBackground
        source={
          item.Excursion.coverImage
            ? { uri: String(item.Excursion.coverImage) }
            : Images.tripsImage
        }
        style={{
          width: "100%",
          height: 160,
          borderRadius: 24,
          marginBottom: 20,
        }}
        resizeMode="cover"
      >
        <View
          style={{
            height: "100%",
            width: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            padding: 16,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <View>
              <Text style={{ fontWeight: "600", fontSize: 24, color: "white" }}>
                {item.Excursion.name?.english}
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontWeight: "600",
                  fontSize: 24,
                  color: "#F68924",
                }}
              >
                ${item.totalPrice}
              </Text>
              <Text style={{ fontWeight: "400", fontSize: 12, color: "white" }}>
                Per Person
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={{ flexDirection: "row", gap: 10 }}>
              <View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.clockButton}
                >
                  <BlurView
                    intensity={23.1}
                    tint="light"
                    style={StyleSheet.absoluteFill}
                  />
                  <ClockIcon />
                </TouchableOpacity>
              </View>
              <View>
                <Text
                  style={{ fontWeight: "400", fontSize: 12, color: "white" }}
                >
                  Starts
                </Text>
                <Text
                  style={{ fontWeight: "600", fontSize: 14, color: "white" }}
                >
                  {item.pickupTime}
                </Text>
                <Text
                  style={{ fontWeight: "400", fontSize: 10, color: "white" }}
                >
                  {new Date(item.reservationDate).toLocaleDateString("en-US", {
                    weekday: "short",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.clockButton}
                >
                  <BlurView
                    intensity={23.1}
                    tint="light"
                    style={StyleSheet.absoluteFill}
                  />
                  <HotelIcon strokeColor={"white"} />
                </TouchableOpacity>
              </View>
              <View>
                <Text
                  style={{ fontWeight: "600", fontSize: 14, color: "white" }}
                >
                  Hotel
                </Text>
                <Text
                  style={{
                    fontWeight: "400",
                    fontSize: 12,
                    color: "white",
                    width: 100,
                  }}
                >
                  {item.Hotel.name}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
      <View style={{ marginHorizontal: 16 }}>
        <View style={styles.timelineItem}>
          <View style={{ flex: 1 }}>
            <Text style={styles.timelineTitle}>{item.Hotel?.name}</Text>
          </View>
          <View>
            <Text style={styles.timelineTime}>{item.pickupTime}</Text>
            <Text style={styles.timelineDescription}>Start Trip</Text>
          </View>
        </View>
        <TouchableOpacity
          style={{
            width: 85,
            height: 32,
            borderWidth: 1,
            borderColor: "#E0EAFC",
            borderRadius: 12,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 6,
          }}
        >
          <EditIcon />
          <Text
            style={{
              fontWeight: "500",
              fontSize: 14,
              textDecorationLine: "underline",
              color: "#2F51A1",
            }}
          >
            Edit
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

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

  if (status === "failed") {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Failed to load upcoming trips</Text>
        <Button
          title="Refresh"
          onPress={() => dispatch(getCartHistory({ page: 1 }))}
          color="#2F51A1"
        />
      </View>
    );
  }

  if (status === "loading" && upcomingTrips.length === 0) {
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

  if (upcomingTrips.length === 0 && status === "succeeded") {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No upcoming trips found</Text>
        <Button title="Refresh" onPress={() => dispatch(getCartHistory({ page: 1 }))} color="#2F51A1" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={upcomingTrips}
        renderItem={renderTripItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMoreTrips}
        onEndReachedThreshold={0.1}
        ListFooterComponent={
          status === "loading" && upcomingTrips.length > 0 ? (
            <ActivityIndicator size="small" color="#2F51A1" />
          ) : null
        }
        contentContainerStyle={{ padding: 24, paddingBottom: 80 }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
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
  clockButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  timelineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timelineTitle: {
    fontWeight: "600",
    fontSize: 16,
    color: "#1D2939",
    marginBottom: 4,
  },
  timelineDescription: {
    fontWeight: "400",
    fontSize: 12,
    color: "#667085",
    marginBottom: 8,
  },
  durationContainer: {
    backgroundColor: "#F2F4F7",
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  durationText: {
    fontWeight: "500",
    fontSize: 12,
    color: "#344054",
  },
  timelineTime: {
    fontWeight: "600",
    fontSize: 14,
    color: "#1D2939",
    textAlign: "right",
    marginBottom: 4,
  },
});

export default UpcomingTrips;

import {
    Image,
    ImageBackground,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { clearWishlists, getWishlists, incrementPage, addToWishlist, removeWishlist } from "@/redux/slices/WishlistSlice";
import { Images } from "@/constants";
import Header from "@/components/Tabs/Header/Header";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import WishlistItem from "@/components/Tabs/Profile/wishlist/WishlistItem";
import SkeletonCircle from "@/components/global/SkeletonCircle";

const SkeletonWishlist = () => {
    const opacity = useSharedValue(0.3);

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
        <View style={{ alignSelf: "center" }}>
            {[...Array(3)].map((_, index) => (
                <View
                    key={index}
                    style={{
                        width: 344,
                        height: 125,
                        padding: 8,
                        borderRadius: 20,
                        backgroundColor: "#FFFFFF",
                        marginBottom: 16,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 8,
                        elevation: 6,
                        marginHorizontal: "auto",
                    }}
                >
                    <View style={{ flexDirection: "row", gap: 16 }}>
                        <Animated.View
                            style={[{
                                width: 103,
                                height: 109,
                                borderRadius: 20,
                                backgroundColor: "#E0E0E0",
                            }, animatedStyle]}
                        />
                        <View style={{ width: 209, gap: 5 }}>
                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <Animated.View
                                    style={[{
                                        width: 150,
                                        height: 16,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                                <SkeletonCircle
                                    width={24}
                                    height={24}
                                    radius="round"
                                />
                            </View>
                            <View style={{ flexDirection: "row", gap: 8 }}>
                                <Animated.View
                                    style={[{
                                        width: 60,
                                        height: 12,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                                <Animated.View
                                    style={[{
                                        width: 80,
                                        height: 12,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                            </View>
                            <View style={{ flexDirection: "row", gap: 8 }}>
                                <SkeletonCircle
                                    width={16}
                                    height={16}
                                    radius="round"
                                />
                                <Animated.View
                                    style={[{
                                        width: 100,
                                        height: 12,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                            </View>
                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <Animated.View
                                    style={[{
                                        width: 50,
                                        height: 18,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                                <Animated.View
                                    style={[{
                                        width: 87,
                                        height: 31,
                                        borderRadius: 8,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default function Wishlist() {
    const dispatch = useDispatch<AppDispatch>();
    const {
        data: wishlistData,
        status: wishlistStatus,
        error: wishlistError,
        hasMore,
        page,
    } = useSelector((state: RootState) => state.wishlists);
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        dispatch(clearWishlists());
        if (user?.id) {
            dispatch(getWishlists({ userId: user.id }));
        }
        return () => {
            dispatch(clearWishlists());
        };
    }, [dispatch, user?.id]);

    const handleLoadMore = () => {
        if (hasMore && wishlistStatus !== "loading" && user?.id) {
            dispatch(incrementPage());
            dispatch(getWishlists({ userId: user.id }));
        }
    };

    const handleBook = (excursionId: number) => {
        console.log(`Book excursion with ID: ${excursionId}`);
        // Implement booking logic (e.g., navigate to booking screen)
    };

    const handleToggleWishlist = async (excursionId: number, isWishlisted: boolean, wishlistId?: number) => {
        if (user?.id) {
            if (!isWishlisted) {
                await dispatch(addToWishlist({ userId: user.id, excursionId })).unwrap();
                dispatch(getWishlists({ userId: user.id })); // Refresh to get full Excursion data
            } else if (wishlistId) {
                await dispatch(removeWishlist(wishlistId)).unwrap();
                dispatch(getWishlists({ userId: user.id }));
            }
        }
    };

    const renderFooter = () => {
        if (wishlistStatus === "loading" && page > 1) {
            return (
                <View style={{ paddingVertical: 20 }}>
                    <SkeletonWishlist />
                </View>
            );
        }
        return null;
    };

    return (
        <View style={styles.container}>
            <ImageBackground
                source={Images.mainbg}
                resizeMode="cover"
                style={styles.headerBackground}
            >
                <View style={styles.scrollContainer}>
                    <View style={{ marginBottom: 29 }}>
                        <Header title="My Wishlist" />
                    </View>
                    <FlatList
                        style={{
                            backgroundColor: "white",
                            borderTopRightRadius: 32,
                            borderTopLeftRadius: 32,
                            flex: 1,
                            paddingHorizontal: 25,
                            paddingTop: 19,
                            paddingBottom: 25,
                        }}
                        contentContainerStyle={{ paddingBottom: 20 }}
                        data={wishlistData?.WishLists || []}
                        renderItem={({ item }) => (
                            <WishlistItem
                                wishlist={item}
                                onBook={handleBook}
                                onToggleWishlist={handleToggleWishlist}
                                isWishlisted={true}
                            />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        ListEmptyComponent={
                            !user?.id ? (
                                <Text style={styles.statusText}>Please log in to view your wishlists.</Text>
                            ) : wishlistStatus === "loading" && page === 1 ? (
                                <SkeletonWishlist />
                            ) : wishlistStatus === "failed" ? (
                                <Text style={styles.statusText}>Error: {wishlistError}</Text>
                            ) : wishlistStatus === "succeeded" && (!wishlistData || wishlistData.WishLists.length === 0) ? (
                                <Text style={styles.statusText}>No wishlists found.</Text>
                            ) : null
                        }
                    />
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerBackground: {
        flex: 1,
    },
    scrollContainer: {
        flex: 1,
    },
    statusText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginVertical: 20,
    },
});
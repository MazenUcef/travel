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
import { clearReviews, getReviews, incrementPage, deleteReview } from "@/redux/slices/ReviewsSlice";
import { Images } from "@/constants";
import Header from "@/components/Tabs/Header/Header";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from "react-native-reanimated";
import ReviewItem from "@/components/Tabs/Profile/review/ReviewItem";
import SkeletonCircle from "@/components/global/SkeletonCircle";


const SkeletonReviews = () => {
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
                        width: 347,
                        height: 199,
                        paddingVertical: 16,
                        paddingHorizontal: 16,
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
                    <View style={{ gap: 12, marginBottom: 12, height: "100%" }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                            <SkeletonCircle
                                width={48}
                                height={48}
                                radius="round"
                            />
                            <View style={{ flex: 1, gap: 8 }}>
                                <Animated.View
                                    style={[{
                                        width: 200,
                                        height: 16,
                                        borderRadius: 4,
                                        backgroundColor: "#E0E0E0",
                                    }, animatedStyle]}
                                />
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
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
                            </View>
                        </View>
                        <Animated.View
                            style={[{
                                width: "100%",
                                height: 60,
                                borderRadius: 4,
                                backgroundColor: "#E0E0E0",
                            }, animatedStyle]}
                        />
                        <View style={{ flexDirection: "row", gap: 5, justifyContent: "center", marginTop: "auto" }}>
                            <Animated.View
                                style={[{
                                    width: 157,
                                    height: 40,
                                    borderRadius: 12,
                                    backgroundColor: "#E0E0E0",
                                }, animatedStyle]}
                            />
                            <Animated.View
                                style={[{
                                    width: 157,
                                    height: 40,
                                    borderRadius: 12,
                                    backgroundColor: "#E0E0E0",
                                }, animatedStyle]}
                            />
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default function Reviews() {
    const dispatch = useDispatch<AppDispatch>();
    const {
        data: reviewsData,
        status: reviewsStatus,
        error: reviewsError,
        hasMore,
        page,
    } = useSelector((state: RootState) => state.reviews);
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        dispatch(clearReviews());
        if (user?.id) {
            dispatch(getReviews({ userId: user.id }));
        }
        return () => {
            dispatch(clearReviews());
        };
    }, [dispatch, user?.id]);

    const handleLoadMore = () => {
        if (hasMore && reviewsStatus !== "loading" && user?.id) {
            dispatch(incrementPage());
            dispatch(getReviews({ userId: user.id }));
        }
    };

    const handleDeleteReview = (reviewId: number) => {
        if (user?.id) {
            dispatch(deleteReview(reviewId));
        }
    };

    const handleEditReview = (reviewId: number) => {
        console.log(`Edit review with ID: ${reviewId}`);
        // Implement edit logic (e.g., navigate to edit screen)
    };

    const renderFooter = () => {
        if (reviewsStatus === "loading" && page > 1) {
            return (
                <View style={{ paddingVertical: 20 }}>
                    <SkeletonReviews />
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
                        <Header title="My Reviews" />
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
                        data={reviewsData?.Reviews || []}
                        renderItem={({ item }) => (
                            <ReviewItem
                                review={item}
                                onDelete={handleDeleteReview}
                                onEdit={handleEditReview}
                            />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        ListEmptyComponent={
                            !user?.id ? (
                                <Text style={styles.statusText}>Please log in to view your reviews.</Text>
                            ) : reviewsStatus === "loading" && page === 1 ? (
                                <SkeletonReviews />
                            ) : reviewsStatus === "failed" ? (
                                <Text style={styles.statusText}>Error: {reviewsError}</Text>
                            ) : reviewsStatus === "succeeded" && (!reviewsData || reviewsData.Reviews.length === 0) ? (
                                <Text style={styles.statusText}>No reviews found.</Text>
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
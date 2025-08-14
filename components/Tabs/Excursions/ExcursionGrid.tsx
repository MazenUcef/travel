import React from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowRightBlue } from '@/assets/icons/Home/ArrowRightBlue';
import { RatingStar } from '@/assets/icons/Home/RatingStar';
import { router } from 'expo-router';
import { Excursions } from '@/constants';

interface ExcursionGridProps {
    title: string;
    showSeeAll?: boolean;
}

const ExcursionGrid = ({ title, showSeeAll = true }: ExcursionGridProps) => {
    const renderExcursionsItem = ({ item }: { item: typeof Excursions[0] }) => (
        <TouchableOpacity
            onPress={() => router.push({ pathname: '/excursions/[id]', params: { id: item.id.toString() } })}
            style={styles.itemContainer}
        >
            <ImageBackground
                source={item.image}
                resizeMode="contain"
                style={styles.imageBackground}
            >
                <View style={styles.priceBadge}>
                    <Text style={styles.priceBadgeText}>{item.price}</Text>
                </View>
            </ImageBackground>
            <View style={styles.contentContainer}>
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>{item.title}</Text>
                </View>
                <View style={styles.ratingReviewsContainer}>
                    <View style={styles.ratingContainer}>
                        <RatingStar />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    <View>
                        <Text style={styles.reviewsText}>{item.reviews} Reviews</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.mainContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>{title}</Text>
                {showSeeAll && (
                    <View style={styles.seeAllContainer}>
                        <Text style={styles.seeAllText}>See All</Text>
                        <ArrowRightBlue />
                    </View>
                )}
            </View>
            <View style={styles.listContainer}>
                <FlatList
                    data={Excursions}
                    renderItem={renderExcursionsItem}
                    keyExtractor={(item) => item.id.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        marginBottom: 44
    },
    headerContainer: {
        marginBottom: 16,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 24
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700"
    },
    seeAllContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: "400",
        color: "#2F51A1"
    },
    listContainer: {
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    itemContainer: {
        width: 164,
        height: 178,
        padding: 4,
        borderRadius: 16,
        backgroundColor: "white",
        marginRight: 16
    },
    imageBackground: {
        width: "100%",
        height: 107,
    },
    loveButtonContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end"
    },
    priceBadge: {
        position: "absolute",
        bottom: -13,
        right: 15,
        width: 44,
        height: 26,
        backgroundColor: "#F68924",
        borderRadius: 200,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "white"
    },
    priceBadgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "white"
    },
    contentContainer: {
        marginTop: 18
    },
    titleContainer: {
        marginBottom: 3,
    },
    titleText: {
        fontSize: 14,
        fontWeight: 500
    },
    ratingReviewsContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    ratingContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 3
    },
    ratingText: {
        fontSize: 10,
        fontWeight: "400"
    },
    reviewsText: {
        fontSize: 10,
        fontWeight: "400",
        textDecorationLine: "underline"
    }
});

export default ExcursionGrid;
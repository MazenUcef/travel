import React from 'react';
import { FlatList, Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { recommendedAvatars } from '@/constants';
import { ArrowRightBlue } from '@/assets/icons/Home/ArrowRightBlue';
import { RatingStar } from '@/assets/icons/Home/RatingStar';

const RecommendedAvatars = () => {
    const renderRecommendedItem = ({ item }: { item: typeof recommendedAvatars[0] }) => (
        <View style={styles.itemContainer}>
            <ImageBackground
                source={item.image}
                resizeMode="cover"
                style={styles.imageBackground}
            >
                <View style={styles.imageHeader}>
                    <View style={styles.priceBadge}>
                        <Text style={styles.priceText}>{item.price}</Text>
                    </View>
                    <View>
                        <Image
                            source={item.avatar}
                            resizeMode="cover"
                            style={styles.avatarImage}
                        />
                    </View>
                </View>
            </ImageBackground>
            <View style={styles.contentContainer}>
                <View style={styles.titleContainer}>
                    <Text style={styles.titleText}>{item.title}</Text>
                </View>
                <View style={styles.footerContainer}>
                    <View style={styles.ratingContainer}>
                        <RatingStar />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                    <View>
                        <Text style={styles.reviewsText}>{item.reviews} Reviews</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.mainContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Avatar recommended</Text>
                <View style={styles.seeAllContainer}>
                    <Text style={styles.seeAllLink}>See All</Text>
                    <ArrowRightBlue />
                </View>
            </View>
            <View style={styles.listContainer}>
                <FlatList
                    data={recommendedAvatars}
                    renderItem={renderRecommendedItem}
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
    seeAllLink: {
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
        width: 230,
        height: 156,
        borderRadius: 20,
        backgroundColor: "white",
        marginRight: 16
    },
    imageBackground: {
        width: 222,
        height: 95,
        marginHorizontal: "auto",
        marginTop: 2,
        paddingHorizontal: 8,
        paddingTop: 6.5,
        marginBottom: 9
    },
    imageHeader: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    priceBadge: {
        width: 44,
        height: 26,
        backgroundColor: "#F68924",
        borderRadius: 200,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    priceText: {
        fontSize: 12,
        fontWeight: "600",
        color: "white"
    },
    avatarImage: {
        width: 28,
        height: 28
    },
    contentContainer: {
        alignSelf: "center",
        width: '90%'
    },
    titleContainer: {
        marginBottom: 5
    },
    titleText: {
        fontSize: 14,
        fontWeight: "600"
    },
    footerContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    ratingContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 3
    },
    ratingText: {
        fontSize: 12,
        fontWeight: "400"
    },
    reviewsText: {
        fontSize: 12,
        fontWeight: "400",
        textDecorationLine: "underline"
    }
});

export default RecommendedAvatars;
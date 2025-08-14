import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LocationTimeLineIcon } from '@/assets/icons/Excursions/LocationTimeLineIcon';
import { RatingStar } from '@/assets/icons/Home/RatingStar';
import { ArrowRightBlue } from '@/assets/icons/Home/ArrowRightBlue';
import { Images } from '@/constants';

interface PackagesForYouTabsProps {
    title: string;
    showSeeAll?: boolean;
}

const PackagesForYouTabs = ({ title, showSeeAll = true }: PackagesForYouTabsProps) => {
    const renderPackagesForYouItem = ({ item }: any) => (
        <View style={styles.itemContainer}>
            <View style={styles.imageContainer}>
                <Image
                    source={String(item.image) ? { uri: String(item.image) } : Images.SeaView}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
            <View>
                <Text style={styles.titleText}>{item.title}</Text>
                <View style={styles.infoContainer}>
                    <View style={styles.locationContainer}>
                        <LocationTimeLineIcon color='#F68924' />
                        <Text style={styles.locationText}>{item.location}</Text>
                    </View>
                    <View style={styles.ratingContainer}>
                        <RatingStar color='#f8d675' />
                        <Text style={styles.ratingText}>{item.rating}</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.mainContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>{title}</Text>
                {showSeeAll && (
                    <TouchableOpacity style={styles.seeAllContainer}>
                        <Text style={styles.seeAllText}>See All</Text>
                        <ArrowRightBlue />
                    </TouchableOpacity>
                )}
            </View>
            <View style={styles.listContainer}>
                <FlatList
                    data={[]}
                    renderItem={renderPackagesForYouItem}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.flatListContent}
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
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 24
    },
    headerText: {
        fontSize: 18,
        fontWeight: "700"
    },
    seeAllContainer: {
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
    flatListContent: {
        paddingRight: 24
    },
    itemContainer: {
        width: 163,
        height: 198,
        borderRadius: 24,
        marginRight: 16,
        paddingVertical: 4,
        paddingHorizontal: 9,
        backgroundColor: "white"
    },
    imageContainer: {
        alignSelf: "center",
        marginBottom: 8,
        overflow: 'hidden',
        borderRadius: 16
    },
    image: {
        width: 145,
        height: 120,
        borderRadius: 16
    },
    titleText: {
        fontSize: 14,
        fontWeight: "700",
        marginBottom: 4
    },
    infoContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    locationContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    locationText: {
        fontSize: 10,
        fontWeight: "600",
        color: "#828282"
    },
    ratingContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    ratingText: {
        fontSize: 10,
        fontWeight: "600",
        color: "#828282"
    }
});

export default PackagesForYouTabs;
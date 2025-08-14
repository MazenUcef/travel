import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Images, NearestPlacesData } from '@/constants';
import { LocationTimeLineIcon } from '@/assets/icons/Excursions/LocationTimeLineIcon';
import { RatingStar } from '@/assets/icons/Home/RatingStar';
import { ArrowRightBlue } from '@/assets/icons/Home/ArrowRightBlue';

interface NearestPlacesProps {
    title: string;
    showSeeAll?: boolean;
}

const NearestPlaces = ({ title, showSeeAll = true }: NearestPlacesProps) => {
    const renderPackagesForYouItem = ({ item }: { item: typeof NearestPlacesData[0] }) => (
        <View style={styles.itemContainer}>
            <View style={styles.imageContainer}>
                <Image
                    source={String(item.image) ? { uri: String(item.image) } : Images.SeaView}
                    style={styles.image}
                    resizeMode="contain"
                />
                <View>
                    <Text style={styles.titleText}>{item.title}</Text>
                    <View style={styles.locationContainer}>
                        <LocationTimeLineIcon color='#F68924' />
                        <Text style={styles.locationText}>{item.location}</Text>
                    </View>
                    <View>
                        <Text style={styles.price}>{item.price}</Text>
                    </View>
                </View>
            </View>
            <View>
                <View style={styles.infoContainer}>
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
                    data={NearestPlacesData}
                    renderItem={renderPackagesForYouItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.flatListContent}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        marginBottom: 120,
        marginLeft: 10
    },
    headerContainer: {
        marginBottom: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 24,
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
        width: 345,
        height: 80,
        borderRadius: 16,
        marginRight: 16,
        padding: 8,
        borderWidth: 1,
        borderColor: "#E0EAFC",
        backgroundColor: "white",
        marginBottom: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: "auto"
    },
    imageContainer: {
        flexDirection: "row",
        gap: 16
    },
    image: {
        width: 101,
        height: 64,
        borderRadius: 8
    },
    titleText: {
        fontSize: 12,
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
        gap: 4,
        marginBottom: 14
    },
    locationText: {
        fontSize: 12,
        fontWeight: "400",
        color: "#828282",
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
    },
    price: {
        fontWeight: 700,
        fontSize: 12,
        color: "#F68924"
    }
});

export default NearestPlaces;
import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Reviews } from '@/constants';

const ReviewsComponent = () => {
    const renderReviewsItems = ({ item }: { item: typeof Reviews[0] }) => (
        <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
                <Image source={item.image} style={styles.reviewerImage} />
                <View style={styles.reviewerInfo}>
                    <Text style={styles.reviewerName}>{item.name}</Text>
                    <Text style={styles.reviewDate}>{item.date}</Text>
                </View>
            </View>
            <View style={styles.reviewContent}>
                <Text style={styles.reviewTitle}>{item.descriptionTitle}</Text>
                <Text style={styles.reviewText}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.mainContainer}>
            <View style={styles.listContainer}>
                <FlatList
                    data={Reviews}
                    renderItem={renderReviewsItems}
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
        marginBottom: 20,
    },
    headerContainer: {
        marginBottom: 16,
        display: "flex",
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
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    seeAllText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#2F51A1"
    },
    listContainer: {
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    reviewCard: {
        width: 201,
        height: 190,
        padding: 16,
        marginRight: 16,
        borderRadius: 24,
        backgroundColor: "white",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    reviewHeader: {
        display: "flex",
        flexDirection: "row",
        gap: 12,
        marginBottom: 12
    },
    reviewerImage: {
        width: 30,
        height: 30
    },
    reviewerInfo: {
        justifyContent: "center",
        alignItems: "center"
    },
    reviewerName: {
        fontWeight: "600",
        fontSize: 14
    },
    reviewDate: {
        fontWeight: "400",
        fontSize: 10,
        color: "#737373"
    },
    reviewContent: {},
    reviewTitle: {
        fontWeight: "700",
        fontSize: 14,
        marginBottom: 8
    },
    reviewText: {
        fontWeight: "400",
        fontSize: 12,
        color: "#737373"
    }
});

export default ReviewsComponent;
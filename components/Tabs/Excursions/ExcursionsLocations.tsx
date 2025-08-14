import { FlatList, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { LocationExcursionsIcon } from '@/assets/icons/Home/LocationExcursionsIcon'
import { ExcursionsLocation } from '@/constants'



const ExcursionsLocations = () => {
    return (
        <View style={{ marginBottom: 24, paddingLeft: 23 }}>
            <FlatList
                data={ExcursionsLocation}
                renderItem={({ item }) => (
                    <View style={styles.locationCard}>
                        <ImageBackground
                            source={item.image}
                            style={styles.locationImageBackground}
                        >
                            <View style={styles.locationLabelContainer}>
                                <LocationExcursionsIcon />
                                <Text style={styles.locationText}>{item.name}</Text>
                            </View>
                        </ImageBackground>
                    </View>
                )}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.flatListContent}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    flatListContent: {
        paddingRight: 23,
    },
    locationCard: {
        width: 98,
        height: 111,
        borderColor: "#F68924",
        borderWidth: 1.5,
        borderRadius: 16,
        paddingVertical: 6,
        paddingHorizontal: 5,
        marginRight: 12,
    },
    locationImageBackground: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-end",
        paddingBottom: 8
    },
    locationLabelContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4
    },
    locationText: {
        fontWeight: 500,
        fontSize: 8,
        color: "white"
    }
})

export default ExcursionsLocations
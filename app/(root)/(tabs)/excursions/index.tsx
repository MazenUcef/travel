import {  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import TabsHeader from '@/components/Tabs/TabsHeader'
import ExcursionsLocations from '@/components/Tabs/Excursions/ExcursionsLocations'
import { SearchIcon } from '@/assets/icons/Home/SearchIcon'
import { SettingsIcon } from '@/assets/icons/Home/Settings'
import ExcursionGrid from '@/components/Tabs/Excursions/ExcursionGrid'
import PackagesForYouTabs from '@/components/Tabs/Excursions/PackagesForYouTabs'
import { SigninStyles } from '@/constants/Styles'
import NearestPlaces from '@/components/Tabs/Excursions/NearestPlaces'

export default function Excursions() {
    return (
        <TabsHeader>
            <View style={{ flex: 1, backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 15 }}>
                <ScrollView contentContainerStyle={SigninStyles.scrollArea}>
                    <View>
                        {/* vibes section */}
                        <ExcursionsLocations />
                        <View>
                            <Text style={styles.happinessText}>Find your Happiness with Us!</Text>
                            <View style={styles.searchContainer}>
                                <View style={styles.searchInputContainer}>
                                    <TouchableOpacity>
                                        <SearchIcon color='#757575' />
                                    </TouchableOpacity>

                                    <TextInput
                                        placeholder='Search for Excursions'
                                        placeholderTextColor={"#757575"}
                                        style={styles.searchInput}
                                        keyboardType='default'
                                        autoCapitalize="none"
                                    />

                                    <TouchableOpacity style={styles.iconContainer}>
                                        <SettingsIcon color='#f68924' />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                        <View style={{ marginLeft: 23 }}>
                            <ExcursionGrid
                                title="Excursions"
                                showSeeAll={true}
                            />
                            <PackagesForYouTabs
                                title="Packages for you"
                                showSeeAll={true}
                            />
                            <NearestPlaces
                                title="Nearest Places"
                                showSeeAll={true}
                            />
                        </View>
                    </View>
                </ScrollView>
            </View >
        </TabsHeader>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        flex: 1,
        backgroundColor: "white",
        borderTopRightRadius: 32,
        borderTopLeftRadius: 32,
        paddingVertical: 30,
    },
    happinessText: {
        fontWeight: '600',
        fontSize: 18,
        marginBottom: 12,
        paddingLeft: 23
    },
    searchContainer: {
        marginBottom: 32,
        marginHorizontal: "auto"
    },
    searchInputContainer: {
        width: 370,
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        padding: 16,
        backgroundColor: "#f4f6fa",
    },
    searchInput: {
        flex: 1,
        color: 'black',
        paddingHorizontal: 12,
        fontSize: 16,
    },
    iconContainer: {
        padding: 8,
        width: 36,
        height: 36,
        backgroundColor: "white",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center"
    },
})
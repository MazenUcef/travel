import { ImageBackground, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Images } from '@/constants'
import { router, usePathname } from 'expo-router'
import { BlurView } from 'expo-blur'
import Ring from '@/assets/icons/Home/Ring'
import { LocationIcon } from '@/assets/icons/Home/LocationIcon'
import { SettingsIcon } from '@/assets/icons/Home/Settings'
import { SearchIcon } from '@/assets/icons/Home/SearchIcon'




export default function TabsHeader({ children }: { children: React.ReactNode }) {
    const pathName = usePathname()
    return (
        <View
            style={styles.container}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
                style={{ flex: 1, backgroundColor: "white" }}
            >
                <ImageBackground
                    source={Images.mainbg}
                    style={styles.background}
                >
                    <View style={{ flex: 1 }}>
                        <View style={{ marginHorizontal: 23, marginBottom: pathName === "/home" ? 20 : 0 }}>
                            <View style={{ marginTop: 71, display: "flex", flexDirection: "row", alignContent: "center", justifyContent: "space-between", marginBottom: 16 }}>
                                <View>
                                    <Text style={{ fontSize: 12, fontWeight: 500, marginBottom: 3, color: "white" }}>Location</Text>
                                    <View style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 3 }}>
                                        <LocationIcon />
                                        <Text style={{ fontSize: 16, fontWeight: 700, marginBottom: 3, color: "white" }}>Cairo, Egypt</Text>
                                    </View>
                                </View>
                                <View>
                                    <TouchableOpacity
                                        style={{
                                            width: 48,
                                            height: 48,
                                            padding: 6,
                                            borderRadius: 200,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            overflow: 'hidden',
                                        }}
                                        onPress={() => router.replace("/(auth)/signin")}
                                        activeOpacity={0.8}
                                    >
                                        <BlurView
                                            intensity={23.1}
                                            tint="light"
                                            style={StyleSheet.absoluteFill}
                                        />
                                        <Ring />
                                        <View style={{ width: 9, height: 9, borderRadius: 200, backgroundColor: "#F68924", position: "absolute", borderWidth: 1, borderColor: "white", top: 14, right: 12 }}></View>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            {
                                pathName === "/home" && (
                                    <View style={styles.searchContainer}>
                                        <BlurView
                                            intensity={23}
                                            tint="light"
                                            style={styles.blurView}
                                        >
                                            <View style={styles.searchInputContainer}>
                                                <TouchableOpacity style={styles.iconContainer}>
                                                    <SearchIcon />
                                                </TouchableOpacity>

                                                <TextInput
                                                    placeholder='Explore Destinations'
                                                    placeholderTextColor={"#cfd6e9"}
                                                    style={styles.searchInput}
                                                    keyboardType='default'
                                                    autoCapitalize="none"
                                                />

                                                <TouchableOpacity style={styles.iconContainer}>
                                                    <SettingsIcon />
                                                </TouchableOpacity>
                                            </View>
                                        </BlurView>
                                    </View>
                                )
                            }
                        </View>
                        {/* <CustomButton
                            text='logout'
                            onPress={() => dispatch(logout())}
                        /> */}
                        <View style={{ flex: 1 }}>
                            {children}
                        </View>
                    </View>
                </ImageBackground>
            </KeyboardAvoidingView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white"
    },
    keyView: {
        flex: 1,
        backgroundColor: "white"
    },
    background: {
        flex: 1
    },
    searchContainer: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
    },
    blurView: {
        flex: 1,
    },
    searchInputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 28,
        padding: 16
    },
    searchInput: {
        flex: 1,
        height: '100%',
        color: 'white',
        paddingHorizontal: 12,
        fontSize: 16,
    },
    iconContainer: {
        padding: 8,
    },
})


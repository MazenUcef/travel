import { AvatarMagic } from '@/assets/icons/Home/AvatarMagic';
import { Images } from '@/constants';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const AvatarCreation = () => {

    return (
        <View style={styles.mainContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Create your avatar, then let the magic begin!</Text>
            </View>
            <View style={styles.listContainer}>
                <ImageBackground
                    source={Images.AvatarBackground}
                    resizeMode="contain"
                    style={styles.imageBackground}
                >
                    <TouchableOpacity
                    onPress={()=>router.push("/(root)/avatar")}
                        activeOpacity={0.8}
                        style={{ width: 269, height: 56, borderRadius: 8, borderWidth: 1, borderColor: "white" }}
                    >
                        <BlurView
                            intensity={23.1}
                            tint="light"
                            style={[StyleSheet.absoluteFill, { borderRadius: 8, overflow: "hidden" }]}
                        />
                        <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 12 }}>
                            <AvatarMagic />
                            <Text style={{ fontWeight: 700, fontSize: 18, color: "white" }}>
                                Create Your Avatar
                            </Text>
                        </View>
                    </TouchableOpacity>
                </ImageBackground>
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
    listContainer: {
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    imageBackground: {
        width: "100%",
        height: 191,
        marginHorizontal: "auto",
        paddingRight: 16,
        borderRadius: 200,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingVertical: 10
    }
});


export default AvatarCreation;
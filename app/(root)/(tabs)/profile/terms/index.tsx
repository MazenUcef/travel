import { ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Images } from '@/constants';
import Header from '@/components/Tabs/Header/Header';


export default function Terms() {
    return (
        <View style={styles.container}>
            <ImageBackground
                source={Images.mainbg}
                resizeMode="cover"
                style={styles.headerBackground}
            >
                <View style={styles.scrollContainer}>
                    <View style={{ marginBottom: 29 }}>
                        <Header title="Terms & Conditions" />
                    </View>
                    <ScrollView
                        style={{
                            backgroundColor: "white",
                            borderTopRightRadius: 32,
                            borderTopLeftRadius: 32,
                            flex: 1,
                            paddingHorizontal: 25,
                            paddingTop: 19,
                            paddingBottom: 25,
                        }} 
                    >
                        <View>
                            <View>
                                {/* Title */}
                                <View style={{ width: 345, height: 54, borderRadius: 12, borderWidth: 1, borderColor: "#E0EAFC", margin: "auto", paddingHorizontal: 16, justifyContent: "center", marginBottom: 24 }}>
                                    <Text style={{ fontWeight: 600, fontSize: 20, lineHeight: 22, color: "#2F51A1" }}>Terms & Conditions</Text>
                                </View>

                                <View>
                                    <View style={{ width: 345, height: "auto", borderRadius: 8, margin: "auto", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#f9fbfe" }}>
                                        <Text style={{ fontWeight: 400, fontSize: 14, color: "#515B6F" }}>
                                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </ImageBackground>
        </View>
    )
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
});
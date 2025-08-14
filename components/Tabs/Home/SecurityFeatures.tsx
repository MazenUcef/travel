import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LockIcon } from '@/assets/icons/Home/LockIcon';
import { CommentIcon } from '@/assets/icons/Home/CommentIcon';
import { Policy } from '@/assets/icons/Home/Policy';

const SecurityFeatures = () => {
    return (
        <View style={styles.container}>
            <View style={styles.featureItem}>
                <LockIcon />
                <View>
                    <Text style={styles.featureText}>Secured</Text>
                    <Text style={styles.featureText}>Payment</Text>
                </View>
            </View>
            <View style={styles.featureItem}>
                <CommentIcon />
                <View>
                    <Text style={styles.featureText}>Customer</Text>
                    <Text style={styles.featureText}>Support</Text>
                </View>
            </View>
            <View style={styles.featureItem}>
                <Policy />
                <View>
                    <Text style={styles.featureText}>Insured</Text>
                    <Text style={styles.featureText}>Excursions</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 30,
        height: 52,
        width: 347,
        marginHorizontal: "auto",
        borderWidth: 1,
        borderColor: "#D0D0D0CC",
        borderRadius: 16,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 10,
        padding: 8
    },
    featureItem: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    featureText: {
        fontSize: 10,
        fontWeight: 400
    }
})

export default SecurityFeatures;
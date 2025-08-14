import { CommentIcon } from '@/assets/icons/Home/CommentIcon';
import { LockIcon } from '@/assets/icons/Home/LockIcon';
import { Policy } from '@/assets/icons/Home/Policy';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PolicySection = () => {
    return (
        <View style={styles.container}>
            <View style={styles.policyItem}>
                <LockIcon />
                <View>
                    <Text style={styles.policyText}>Secured</Text>
                    <Text style={styles.policyText}>Payment</Text>
                </View>
            </View>

            <View style={styles.policyItem}>
                <CommentIcon />
                <View>
                    <Text style={styles.policyText}>Customer</Text>
                    <Text style={styles.policyText}>Support</Text>
                </View>
            </View>

            <View style={styles.policyItem}>
                <Policy />
                <View>
                    <Text style={styles.policyText}>Insured</Text>
                    <Text style={styles.policyText}>Excursions</Text>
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
        marginHorizontal: 'auto',
        borderWidth: 1,
        borderColor: '#D0D0D0CC',
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        padding: 8,
    },
    policyItem: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    policyText: {
        fontSize: 10,
        fontWeight: '400',
    },
});

export default PolicySection;
import React from 'react'
import {
    I18nManager,
    Text,
    TouchableOpacity,
    View,
    StyleSheet,
    ViewStyle,
    TextStyle
} from 'react-native'

type Props = {
    label: string
    value: boolean
    onChange: (val: boolean) => void
}

const isRTL = I18nManager.isRTL

export default function CheckboxField({ label, value, onChange }: Props) {

    
    return (
        <TouchableOpacity
            onPress={() => onChange(!value)}
            activeOpacity={0.8}
            style={[styles.container, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
        >
            <View
                style={[
                    styles.checkboxBox,
                    isRTL ? { marginLeft: 8 } : { marginRight: 8 },
                ]}
            >
                {value && <View style={styles.checkmark} />}
            </View>
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    } as ViewStyle,
    checkboxBox: {
        width: 16,
        height: 16,
        borderWidth: 1,
        borderColor: '#A7A7A7',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    } as ViewStyle,
    checkmark: {
        width: 10,
        height: 10,
        backgroundColor: '#2f51a1',
        borderRadius: 2,
    } as ViewStyle,
    label: {
        fontSize: 14,
        fontWeight: '400',
        color: '#747474',
    } as TextStyle,
})

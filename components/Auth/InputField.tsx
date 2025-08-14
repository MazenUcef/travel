import EyeIcon from '@/assets/icons/Auth/Eye'
import EyeIconCross from '@/assets/icons/Auth/EyeCross'
import React, { useState } from 'react'
import {
    I18nManager,
    TextInputProps,
    ViewStyle,
    TouchableOpacity,
    StyleSheet,
    View,
    TextInput
} from 'react-native'


interface InputFieldProps extends TextInputProps {
    icon?: React.ReactNode
    iconPosition?: 'left' | 'right'
    containerStyle?: ViewStyle
    showPasswordToggle?: boolean
}

const isRTL = I18nManager.isRTL

export default function InputField({
    icon,
    iconPosition = 'left',
    containerStyle,
    showPasswordToggle = false,
    secureTextEntry,
    ...textInputProps
}: InputFieldProps) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)

    const toggleVisibility = () => setIsPasswordVisible(prev => !prev)

    const isPasswordField = showPasswordToggle && secureTextEntry

    return (
        <View style={[styles.inputWrapper, containerStyle]}>
            {icon && iconPosition === 'left' && (
                <View style={[
                    styles.iconWrapper,
                    iconPosition === 'left' ? styles.leftIcon : styles.rightIcon
                ]}>
                    {icon}
                </View>
            )}

            <TextInput
                {...textInputProps}
                style={styles.input}
                secureTextEntry={isPasswordField && !isPasswordVisible}
                textAlign={isRTL ? 'right' : 'left'}
                placeholderTextColor="#aaa"
            />

            {isPasswordField && (
                <TouchableOpacity onPress={toggleVisibility}>
                    <View style={styles.iconWrapper}>
                        {isPasswordVisible ? <EyeIconCross /> : <EyeIcon />}
                    </View>
                </TouchableOpacity>
            )}

            {icon && iconPosition === 'right' && !isPasswordField && (
                <View style={[
                    styles.iconWrapper,
                    iconPosition === 'right' ? styles.rightIcon : styles.leftIcon
                ]}>
                    {icon}
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#cfd6e9',
        borderRadius: 12,
        padding: 12,
        width: '100%',
        backgroundColor: 'white',
        alignSelf: 'center'
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        width: '100%',
        writingDirection: isRTL ? 'rtl' : 'ltr'
    },
    iconWrapper: {
        marginHorizontal: 10
    },
    leftIcon: {
        marginLeft: 0,
        marginRight: 10
    },
    rightIcon: {
        marginLeft: 10,
        marginRight: 0
    }
})
import React from 'react';
import { TouchableOpacity, Text, View, StyleProp, ViewStyle, TextStyle, GestureResponderEvent } from 'react-native';

interface CustomButtonProps {
    text: string;
    onPress: (event: GestureResponderEvent) => void;
    loadingText?: string;
    isLoading?: boolean;
    disabled?: boolean;
    buttonStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    containerStyle?: StyleProp<ViewStyle>;
}

const CustomButton: React.FC<CustomButtonProps> = ({
    text,
    onPress,
    loadingText,
    isLoading = false,
    disabled = false,
    buttonStyle,
    textStyle,
    containerStyle,
}) => {
    return (
        <View style={containerStyle}>
            <TouchableOpacity
                style={[
                    buttonStyle,
                    isLoading && { opacity: 0.6 }
                ]}
                onPress={onPress}
                disabled={disabled || isLoading}
            >
                <Text style={textStyle}>
                    {isLoading ? (loadingText || text) : text}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default CustomButton;
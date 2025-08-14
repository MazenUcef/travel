import React from 'react';
import { Switch as RNSwitch, SwitchProps, ViewStyle, TextStyle, Platform, Text, View } from 'react-native';

interface CustomSwitchProps extends SwitchProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  containerStyle?: ViewStyle;
  thumbColorOn?: string;
  thumbColorOff?: string;
  trackColorOn?: string;
  trackColorOff?: string;
  disabled?: boolean;
  label?: string;
  labelStyle?: TextStyle;
  labelPosition?: 'left' | 'right';
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value = false,
  onValueChange,
  containerStyle,
  thumbColorOn,
  thumbColorOff,
  trackColorOn = Platform.select({ ios: '#34C759', android: '#4CD964' }),
  trackColorOff = Platform.select({ ios: '#E5E5EA', android: '#9E9E9E' }),
  disabled = false,
  label,
  labelStyle,
  labelPosition = 'right',
  ...restProps
}) => {
  const trackColor = {
    false: trackColorOff,
    true: trackColorOn,
  };
  
  const thumbColor = value ? thumbColorOn : thumbColorOff;
  
  const switchComponent = (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      trackColor={trackColor}
      thumbColor={thumbColor}
      disabled={disabled}
      ios_backgroundColor={trackColorOff}
      {...restProps}
    />
  );
  
  if (label) {
    const labelElement = (
      <Text style={[{ marginHorizontal: 8 }, labelStyle]}>
        {label}
      </Text>
    );
    
    return (
      <View style={[{ flexDirection: 'row', alignItems: 'center' }, containerStyle]}>
        {labelPosition === 'left' && labelElement}
        {switchComponent}
        {labelPosition === 'right' && labelElement}
      </View>
    );
  }
  
  return <View style={containerStyle}>{switchComponent}</View>;
};

export default CustomSwitch;
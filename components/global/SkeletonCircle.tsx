import React from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';

interface SkeletonCircleProps {
    width: number;
    height: number;
    radius?: number | 'round';
    backgroundColor?: string;
    duration?: number;
}

const SkeletonCircle: React.FC<SkeletonCircleProps> = ({
    width,
    height,
    radius = 'round',
    backgroundColor = '#E0E0E0',
    duration = 1000,
}) => {
    const opacity = useSharedValue(0.3);

    React.useEffect(() => {
        opacity.value = withRepeat(
            withTiming(1, { duration }),
            -1,
            true
        );
    }, [opacity, duration]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const borderRadius = radius === 'round' ? width / 2 : radius;

    return (
        <Animated.View
            style={[{
                width,
                height,
                borderRadius,
                backgroundColor,
            }, animatedStyle]}
        />
    );
};

export default SkeletonCircle;
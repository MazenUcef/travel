
import ArrowRightIcon from '@/assets/icons/Auth/Arrow-Right-Icon';
import DragToRight from '@/assets/icons/Auth/Drag-To-Right-Icon';
import ToRightArrowIcon from '@/assets/icons/Auth/To-Right-Arrow-Icon';
import { BlurView } from 'expo-blur';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
    withDelay
} from 'react-native-reanimated';


type SwipeToActionButtonProps = {
    onSuccess: () => void;
    width?: number;
    height?: number;
    thumbColor?: string;
    trackColor?: string;
    text?: string;
    textColor?: string;
    icon?: React.ReactNode;
    completeThreshold?: number;
    autoResetDelay?: number;
};

const SwipeToActionButton = ({
    onSuccess,
    height = 80,
    text = 'Join Now',
    textColor = 'white',
    icon = <DragToRight />,
    completeThreshold = 0.8,
    autoResetDelay = 1000
}: SwipeToActionButtonProps) => {
    const SWIPEABLE_WIDTH = height;
    const MAX_SWIPE = 276 - SWIPEABLE_WIDTH;
    const translateX = useSharedValue(0);

    const resetPosition = () => {
        translateX.value = withDelay(autoResetDelay, withSpring(0, {
            damping: 20,
            stiffness: 300
        }));
    };

    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            if (event.translationX > 0) {
                translateX.value = Math.min(event.translationX, MAX_SWIPE);
            }
        })
        .onEnd((event) => {
            const shouldComplete = translateX.value > MAX_SWIPE * completeThreshold;
            if (shouldComplete) {
                translateX.value = withSpring(MAX_SWIPE);
                runOnJS(onSuccess)();
                runOnJS(resetPosition)();
            } else {
                translateX.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    return (
        <View style={[styles.container, { width: 276, height }]}>
            <BlurView
                intensity={23.1}
                tint="light"
                style={StyleSheet.absoluteFill}
            />
            <View style={styles.track}>
                <Text style={[styles.trackText, { color: textColor }]}>{text}</Text>
                <View style={{ display: "flex", flexDirection: "row", marginLeft: 20 }}>
                    <ArrowRightIcon />
                    <ToRightArrowIcon />
                </View>
            </View>

            <GestureDetector gesture={panGesture}>
                <Animated.View style={[styles.thumb, animatedStyle, { width: SWIPEABLE_WIDTH, height }]}>
                    <View style={[styles.thumbInner, { width: height - 10, height: height - 10 }]}>
                        {icon}
                    </View>
                </Animated.View>
            </GestureDetector>
        </View>
    );
};

export default SwipeToActionButton;

const styles = StyleSheet.create({
    container: {
        borderRadius: 200,
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
    },
    track: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        display: "flex",
        flexDirection: "row"
    },
    trackText: {
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 22,
        marginLeft: 60
    },
    thumb: {
        borderRadius: 30,
        position: 'absolute',
        left: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    thumbInner: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrow: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'green',
    },
});


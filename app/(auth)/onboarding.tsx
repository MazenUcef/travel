import { StyleSheet, Text, TouchableOpacity, View, Dimensions, ImageBackground } from 'react-native';
import React, { useState } from 'react';
import { router } from 'expo-router';
import { Images } from '@/constants';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BlurView } from 'expo-blur';
import { OnboardIngStyles } from '@/constants/Styles';
import ToRightArrowIcon from '@/assets/icons/Auth/To-Right-Arrow-Icon';
import SwipeToActionButton from '@/components/Auth/SwipeToActionButton';


const { width } = Dimensions.get('window');

export default function Onboarding() {
    const [activeIndex, setActiveIndex] = useState(0);
    const translateX = useSharedValue(0);

    const handleNext = () => {
        if (activeIndex < onboarding.length - 1) {
            const newIndex = activeIndex + 1;
            translateX.value = withSpring(-width * newIndex, {
                damping: 20,
                stiffness: 90,
            }, (finished) => {
                if (finished) {
                    runOnJS(setActiveIndex)(newIndex);
                }
            });
        }
    };

    const onboarding = [
        {
            id: 1,
            title: "Your Smart Travel Buddy",
            description: "Meet Maya—your smart travel buddy! This fun in-app guide learns what you love and helps you discover the perfect experiences across Egypt.",
            image: Images.splash1,
            skipButton:
                (
                    <TouchableOpacity
                        style={OnboardIngStyles.skipButton}
                        onPress={() => router.replace("/(auth)/signin")}
                        activeOpacity={0.8}
                    >
                        <BlurView
                            intensity={23.1}
                            tint="light"
                            style={StyleSheet.absoluteFill}
                        />
                        <Text style={[OnboardIngStyles.skipText, { color: "white" }]}>Skip</Text>
                    </TouchableOpacity>
                )
            ,
            button:
                (
                    <TouchableOpacity
                        onPress={handleNext}
                        style={OnboardIngStyles.button}
                        activeOpacity={0.8}
                    >
                        <BlurView
                            intensity={23.1}
                            tint="light"
                            style={StyleSheet.absoluteFill}
                        />
                        <View style={OnboardIngStyles.content}>
                            <Text style={OnboardIngStyles.buttonText}>
                                Next
                            </Text>
                            <ToRightArrowIcon />
                        </View>
                    </TouchableOpacity>
                )
        },
        {
            id: 2,
            title: "A Guide Who Speaks Your Language!",
            description: "Travel easily with guides who speak 15+ languages, making your Egypt trip smooth and enjoyable.",
            image: Images.splash2,
            skipButton:
                (
                    <TouchableOpacity
                        style={OnboardIngStyles.skipButton}
                        onPress={() => router.replace("/(auth)/signin")}
                        activeOpacity={0.8}
                    >
                        <BlurView
                            intensity={23.1}
                            tint="light"
                            style={StyleSheet.absoluteFill}
                        />
                        <Text style={[OnboardIngStyles.skipText, { color: "black" }]}>Skip</Text>
                    </TouchableOpacity>
                )
            ,
            button:
                (
                    <TouchableOpacity
                        onPress={handleNext}
                        style={OnboardIngStyles.button}
                        activeOpacity={0.8}
                    >
                        <BlurView
                            intensity={23.1}
                            tint="light"
                            style={StyleSheet.absoluteFill}
                        />
                        <View style={OnboardIngStyles.content}>
                            <Text style={OnboardIngStyles.buttonText}>
                                Next
                            </Text>
                            <ToRightArrowIcon />
                        </View>
                    </TouchableOpacity>
                )

        },
        {
            id: 3,
            title: "Tap, Book, Go",
            description: "Explore, book, and enjoy unforgettable excursions across Egypt with ease. Your perfect adventure starts here!",
            image: Images.splash3,
            button:
                (
                    <View style={{ marginBottom: 150 }}>
                        <SwipeToActionButton
                            onSuccess={() => router.replace("/(auth)/signin")}
                            text='Join Now'
                        />
                    </View>
                )
        },
    ]


    const animatedStyles = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: translateX.value }],
        };
    });
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={OnboardIngStyles.container}>

                <View style={OnboardIngStyles.sliderContainer}>
                    <Animated.View style={[OnboardIngStyles.slider, animatedStyles]}>
                        {onboarding.map((item) => (
                            <View key={item.id} style={OnboardIngStyles.slide}>
                                <ImageBackground source={item.image} style={OnboardIngStyles.imageContainer} resizeMode="cover">
                                    {item.skipButton}
                                    <View style={OnboardIngStyles.textContainer}>
                                        <Text style={OnboardIngStyles.title}>{item.title}</Text>
                                        <Text style={OnboardIngStyles.description}>{item.description}</Text>
                                    </View>
                                    {item.button}
                                </ImageBackground>
                            </View>
                        ))}
                    </Animated.View>
                </View>
            </View >
        </GestureHandlerRootView >
    );
}
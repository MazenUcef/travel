import { ImageBackground, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Images } from '@/constants';
import Header from '@/components/Tabs/Header/Header';
import ArrowToUp from '@/assets/icons/Profile/ArrowToUp';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { clearFAQs, getFAQs, incrementPage } from '@/redux/slices/FaqSlice';

const SkeletonFAQ = () => {
    const opacity = useSharedValue(0.3);

    React.useEffect(() => {
        opacity.value = withRepeat(
            withTiming(1, { duration: 1000 }),
            -1,
            true
        );
    }, [opacity]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <View style={{ marginBottom: 16, alignSelf: "center" }}>
            <Animated.View
                style={[{
                    width: 345,
                    height: 54,
                    borderRadius: 12,
                    backgroundColor: '#E0E0E0',
                }, animatedStyle]}
            />
            {[...Array(4)].map((_, index) => (
                <View key={index} style={{ marginBottom: 16, gap: 20 }}>
                    <View style={{ marginBottom: 2 }}>
                        <Animated.View
                            style={[{
                                width: 345,
                                height: 50,
                                borderRadius: 8,
                                backgroundColor: '#E0E0E0',
                            }, animatedStyle]}
                        />
                    </View>
                    <Animated.View
                        style={[{
                            width: 345,
                            height: 100,
                            borderRadius: 8,
                            backgroundColor: '#E0E0E0',
                        }, animatedStyle]}
                    />
                </View>
            ))}
        </View>
    );
};

export default function Faq() {
    const dispatch = useDispatch<AppDispatch>();
    const { 
        data: faqGroups, 
        status, 
        error,
        hasMore,
        page
    } = useSelector((state: RootState) => state.faq);
    const [expandedQuestions, setExpandedQuestions] = useState<{ [key: number]: boolean }>({});

    useEffect(() => {
        // Load first page when component mounts
        dispatch(clearFAQs());
        dispatch(getFAQs());
    }, [dispatch]);

    const handleLoadMore = () => {
        if (hasMore && status !== "loading") {
            dispatch(incrementPage());
            dispatch(getFAQs());
        }
    };

    const toggleQuestion = (faqId: number) => {
        setExpandedQuestions((prev) => ({
            ...prev,
            [faqId]: !prev[faqId],
        }));
    };

    const renderFAQGroup = ({ item: group, index }: { item: any; index: number }) => (
        <View key={group.id}>
            <View
                style={{
                    width: 345,
                    height: 54,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: '#E0EAFC',
                    marginHorizontal: 'auto',
                    paddingHorizontal: 16,
                    justifyContent: 'center',
                    marginBottom: 24,
                }}
            >
                <Text
                    style={{
                        fontWeight: '600',
                        fontSize: 20,
                        lineHeight: 22,
                        color: '#2F51A1',
                    }}
                >
                    {index + 1}- {group.name}
                </Text>
            </View>
            {group.FAQ.map((faq: any, faqIndex: number) => (
                <View key={faq.id} style={{ marginBottom: 16 }}>
                    <TouchableOpacity
                        style={{
                            width: 345,
                            marginBottom: 12,
                            height: 50,
                            borderRadius: 8,
                            gap: 10,
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginHorizontal: 'auto',
                            paddingHorizontal: 16,
                            paddingVertical: 12,
                            backgroundColor: '#f9fbfe',
                        }}
                        onPress={() => toggleQuestion(faq.id)}
                    >
                        <Text style={{ fontWeight: '600', fontSize: 16 }}>
                            Q{faqIndex + 1} :
                        </Text>
                        <Text style={{ fontWeight: '600', fontSize: 16, flex: 1 }}>
                            {faq.question}
                        </Text>
                        <ArrowToUp
                            style={{
                                transform: [
                                    { rotate: expandedQuestions[faq.id] ? '0deg' : '180deg' },
                                ],
                            }}
                        />
                    </TouchableOpacity>
                    {expandedQuestions[faq.id] && (
                        <View
                            style={{
                                width: 345,
                                height: 'auto',
                                borderRadius: 8,
                                marginHorizontal: 'auto',
                                paddingHorizontal: 16,
                                paddingVertical: 12,
                                backgroundColor: '#f9fbfe',
                            }}
                        >
                            <Text
                                style={{
                                    fontWeight: '400',
                                    fontSize: 14,
                                    color: '#515B6F',
                                }}
                            >
                                {faq.answer}
                            </Text>
                        </View>
                    )}
                </View>
            ))}
        </View>
    );

    const renderFooter = () => {
        if (status === "loading" && page > 1) {
            return (
                <View style={{ paddingVertical: 20 }}>
                    <SkeletonFAQ />
                </View>
            );
        }
        return null;
    };

    return (
        <View style={styles.container}>
            <ImageBackground
                source={Images.mainbg}
                resizeMode="cover"
                style={styles.headerBackground}
            >
                <View style={styles.scrollContainer}>
                    <View style={{ marginBottom: 29 }}>
                        <Header title="FAQ" />
                    </View>
                    <FlatList
                        style={{
                            backgroundColor: 'white',
                            borderTopRightRadius: 32,
                            borderTopLeftRadius: 32,
                            flex: 1,
                            paddingHorizontal: 25,
                            paddingTop: 19,
                            paddingBottom: 25,
                        }}
                        data={Array.isArray(faqGroups) ? faqGroups.filter((group) => group.active) : []}
                        renderItem={renderFAQGroup}
                        keyExtractor={(item) => item.id.toString()}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        ListEmptyComponent={
                            status === 'loading' && page === 1 ? (
                                <SkeletonFAQ />
                            ) : status === 'failed' ? (
                                <Text style={{ fontSize: 16, color: '#BE1833', textAlign: 'center' }}>
                                    {error || 'Failed to load FAQs. Please try again.'}
                                </Text>
                            ) : !Array.isArray(faqGroups) || faqGroups.length === 0 ? (
                                <Text style={{ fontSize: 16, color: '#515B6F', textAlign: 'center' }}>
                                    No FAQs available.
                                </Text>
                            ) : null
                        }
                    />
                </View>
            </ImageBackground>
        </View>
    );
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
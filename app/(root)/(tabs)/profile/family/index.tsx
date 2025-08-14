import React, { useEffect } from 'react';
import {
    Image,
    ImageBackground,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Images } from '@/constants';
import Header from '@/components/Tabs/Header/Header';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import { AppDispatch, RootState } from '@/redux/store';
import { clearFamilies, getFamilies, incrementPage } from '@/redux/slices/FamiliesSlice';
import { FamilyItem } from '@/components/Tabs/Profile/family/FamilyItems';

const SkeletonFamilies = () => {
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
        <View style={{ alignSelf: 'center' }}>
            {[...Array(7)].map((_, index) => (
                <View
                    key={index}
                    style={{
                        width: 347,
                        paddingVertical: 16,
                        paddingHorizontal: 16,
                        borderRadius: 20,
                        backgroundColor: '#FFFFFF',
                        marginBottom: 16,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 8,
                        elevation: 6,
                        marginHorizontal: 'auto',
                        borderBottomWidth: 1,
                        borderBottomColor: '#E0EAFC',
                    }}
                >
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
                            <Animated.View
                                style={[{
                                    width: 44,
                                    height: 44,
                                    borderRadius: 22,
                                    backgroundColor: '#E0E0E0',
                                }, animatedStyle]}
                            />
                            <View>
                                <Animated.View
                                    style={[{
                                        width: 140,
                                        height: 16,
                                        borderRadius: 4,
                                        backgroundColor: '#E0E0E0',
                                    }, animatedStyle]}
                                />
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            <Animated.View
                                style={[{
                                    width: 108,
                                    height: 32,
                                    borderRadius: 200,
                                    backgroundColor: '#E0E0E0',
                                }, animatedStyle]}
                            />
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
};

export default function Family() {
    const dispatch = useDispatch<AppDispatch>();
    const { data, status, error, hasMore, page } = useSelector((state: RootState) => state.family);
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        dispatch(clearFamilies());
        if (user?.id) {
            dispatch(getFamilies({ userId: user.id }));
        }
        return () => {
            dispatch(clearFamilies());
        };
    }, [dispatch, user?.id]);

    const handleLoadMore = () => {
        if (hasMore && status !== 'loading' && user?.id) {
            dispatch(incrementPage());
            dispatch(getFamilies({ userId: user.id }));
        }
    };

    const handleEditFamily = (familyId: number) => {
        console.log(`Edit family with ID: ${familyId}`);
        // Implement edit logic (e.g., navigate to edit screen)
    };

    const renderFooter = () => {
        if (status === 'loading' && page > 1) {
            return (
                <View style={{ paddingVertical: 20 }}>
                    <SkeletonFamilies />
                </View>
            );
        }
        return null;
    };

    const familyMembers = data?.Families?.flatMap((family) => family.FamilyMembers) || [];
    console.log("family", data);

    return (
        <View style={styles.container}>
            <ImageBackground source={Images.mainbg} resizeMode="cover" style={styles.headerBackground}>
                <View style={styles.scrollContainer}>
                    <View style={{ marginBottom: 29 }}>
                        <Header title="My Family" />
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
                        contentContainerStyle={{ paddingBottom: 20 }}
                        data={familyMembers}
                        renderItem={({ item }) => (
                            <FamilyItem
                                member={item}
                                onEdit={handleEditFamily}
                            />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter}
                        ListEmptyComponent={
                            !user?.id ? (
                                <Text style={styles.statusText}>Please log in to view your family.</Text>
                            ) : status === 'loading' && page === 1 ? (
                                <SkeletonFamilies />
                            ) : status === 'failed' ? (
                                <Text style={styles.statusText}>Error: {error}</Text>
                            ) : status === 'succeeded' && (!data || familyMembers.length === 0) ? (
                                <Text style={styles.statusText}>No family members found.</Text>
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
    statusText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginVertical: 20,
    },
});
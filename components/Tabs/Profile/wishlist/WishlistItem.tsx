import {
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React from "react";
import { Images } from "@/constants";
import { RatingStar } from "@/assets/icons/Home/RatingStar";
import { LocationIcon } from "@/assets/icons/Home/LocationIcon";
import { Wishlist } from "@/types";
import WishlistButton from "@/components/global/WishlistButton";
import { ArrowToRightIcon } from "@/assets/icons/Profile/ArrowToRightIcon";

interface WishlistItemProps {
    wishlist: Wishlist;
    onBook: (excursionId: number) => void;
    onToggleWishlist: (excursionId: number, isWishlisted: boolean, wishlistId?: number) => void;
    isWishlisted: boolean;
}

const WishlistItem: React.FC<WishlistItemProps> = ({ wishlist, onBook }) => {
    return (
        <View
            style={{
                height: 125,
                padding: 8,
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                marginBottom: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 6,
            }}
        >
            <View style={{ flexDirection: "row", gap: 16 }}>
                <View>
                    <Image
                        source={
                            wishlist?.Excursion?.coverImage
                                ? { uri: String(wishlist.Excursion.coverImage) }
                                : Images.HurghadaImage
                        }
                        resizeMode="cover"
                        style={{ width: 103, height: 109, borderRadius: 20 }}
                    />
                </View>
                <View style={{ width: 209, gap: 5 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <View>
                            <Text style={{ fontWeight: "600", fontSize: 14 }}>
                                {wishlist?.Excursion?.details?.Name ?? 'Unknown'}
                            </Text>
                        </View>
                        <View>
                            <TouchableOpacity >
                                <WishlistButton excursionId={wishlist.Excursion_id} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", gap: 8 }}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                            <RatingStar />
                            <Text>{wishlist?.Excursion?.ratings ?? ''}</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", gap: 8 }}>
                        <View>
                            <LocationIcon width={16} height={16} />
                        </View>
                        <View>
                            <Text>{wishlist?.Excursion?.region_name ?? ''}</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end" }}>
                        <TouchableOpacity
                            style={{
                                width: 87,
                                height: 31,
                                borderRadius: 8,
                                backgroundColor: "#2F51A1",
                                gap: 6,
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                            onPress={() => onBook(wishlist.Excursion_id)}
                        >
                            <Text style={{ fontWeight: "500", fontSize: 12, color: "white" }}>
                                Book
                            </Text>
                            <ArrowToRightIcon color="white" width={16} height={16} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default WishlistItem;
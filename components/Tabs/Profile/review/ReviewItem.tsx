import { RatingStar } from "@/assets/icons/Home/RatingStar";
import DeleteRedIcon from "@/assets/icons/Profile/DeleteRedIcon";
import EditReviewIcon from "@/assets/icons/Profile/EditReviewIcon";
import { Images } from "@/constants";
import { Review } from "@/types";
import { formatTimeDifference } from "@/utils/Operations";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ReviewItemProps {
    review: Review;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ review, onDelete, onEdit }) => {
    return (
        <View
            style={{
                height: 199,
                paddingVertical: 16,
                paddingHorizontal: 16,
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
            <View style={{ gap: 12, marginBottom: 12, height: "100%" }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <Image
                        source={
                            review.userDetails.userDetails.profilePicture
                                ? { uri:String( review.userDetails.userDetails.profilePicture) }
                                : Images.profilePicture
                        }
                        resizeMode="cover"
                        style={{ width: 48, height: 48, borderRadius: 24 }}
                    />
                    <View>
                        <View>
                            <Text
                                style={{
                                    fontWeight: "600",
                                    fontSize: 12,
                                    color: "#0C0507",
                                    lineHeight: 26,
                                }}
                            >
                                {review.ExcursionDetails.details.Name}
                            </Text>
                        </View>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                                <RatingStar />
                                <Text
                                    style={{ fontWeight: "400", fontSize: 10, color: "#828282" }}
                                >
                                    {review.stars}
                                </Text>
                            </View>
                            <Text
                                style={{ fontWeight: "400", fontSize: 12, color: "#61646BAB" }}
                            >
                                {formatTimeDifference(review.createdAt)}
                            </Text>
                        </View>
                    </View>
                </View>
                <View>
                    <Text
                        numberOfLines={3}
                        style={{ fontWeight: "400", fontSize: 14, lineHeight: 20 }}
                    >
                        {review.comment}
                    </Text>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        gap: 5,
                        justifyContent: "center",
                        marginTop: "auto",
                    }}
                >
                    <TouchableOpacity
                        style={{
                            width: 157,
                            height: 40,
                            gap: 6,
                            borderRadius: 12,
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "#F1F5F9",
                        }}
                        onPress={() => onDelete(review.id)}
                    >
                        <DeleteRedIcon />
                        <Text style={{ fontWeight: "500", fontSize: 14, color: "#2F51A1" }}>
                            Delete
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={{
                            width: 157,
                            height: 40,
                            gap: 6,
                            borderRadius: 12,
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "#2F51A1",
                        }}
                        onPress={() => onEdit(review.id)}
                    >
                        <EditReviewIcon />
                        <Text style={{ fontWeight: "500", fontSize: 14, color: "white" }}>
                            Edit
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default ReviewItem;
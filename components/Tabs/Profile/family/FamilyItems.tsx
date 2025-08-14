import { Images } from "@/constants";
import { FamilyMember } from "@/types";
import { Image, Text, View } from "react-native";

export const FamilyItem = ({
    member,
    onEdit,
}: {
    member: FamilyMember;
    onEdit: (familyId: number) => void;
}) => (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',borderBottomWidth:1,borderBottomColor: "#E0EAFC",padding:16}}>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
                <Image
                    source={
                        member.familyMember?.userDetails?.profilePicture
                            ? { uri: String(member.familyMember.userDetails.profilePicture) }
                            : Images.Avatar
                    }
                    style={{ width: 44, height: 44, borderRadius: 100 }}
                />
                <View>
                    <Text style={{ fontWeight: '500', fontSize: 16 }}>{member.name}</Text>
                </View>
            </View>
        </View>
);
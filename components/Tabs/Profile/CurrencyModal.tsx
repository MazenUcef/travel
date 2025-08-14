import { Modal, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Controller } from "react-hook-form";
import CloseIcon from "@/assets/icons/Profile/CloseIcon";
import CurrencyIcon from "@/assets/icons/Profile/CurrencyIcon";

type CurrencyModalProps = {
    visible: boolean;
    onClose: () => void;
    control: any;
    handleSubmit: any;
    onSubmit: (data: any) => void;
};

export const CurrencyModal = ({
    visible,
    onClose,
    control,
    handleSubmit,
    onSubmit,
}: CurrencyModalProps) => {
    const { t } = useTranslation();

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable
                style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    justifyContent: "center",
                    alignItems: "center",

                }}
                onPress={onClose}
            >
                <Pressable
                    style={{
                        backgroundColor: "white",
                        borderRadius: 12,
                        padding: 24,
                        width: 345,
                        height: 488
                    }}
                    onPress={(e) => e.stopPropagation()}
                >
                    <Pressable style={{ position:"absolute",left:299 ,top:10}} onPress={onClose}>
                        <CloseIcon />
                    </Pressable>
                    <View style={{ marginBottom: 24, alignSelf: "center" }}>
                        <View style={{ alignSelf: "center" }}>
                            <CurrencyIcon />
                        </View>
                        <Text style={{ fontWeight: 600, fontSize: 18, lineHeight: 24, marginTop: 12,width:235,textAlign:"center" }}>Choose your preferred Currency </Text>
                    </View>

                    <View style={{ gap: 15 }}>
                        <Controller
                            control={control}
                            name="currency"
                            render={({ field: { onChange, value } }) => (
                                <>
                                    <Pressable
                                        style={{ flexDirection: "row", alignItems: "center", width: 291, height: 44, borderWidth: 1, borderColor: "#E0EAFC", borderRadius: 4, justifyContent: "space-between", paddingLeft: 12 }}
                                        onPress={() => onChange("us")}
                                    >
                                        <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>US Dollar (USD)</Text>
                                        <View
                                            style={{
                                                width: 20,
                                                height: 20,
                                                borderRadius: 10,
                                                borderWidth: 2,
                                                borderColor: "#2F51A1",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                marginRight: 10,
                                            }}
                                        >
                                            {value === "us" && (
                                                <View
                                                    style={{
                                                        width: 12,
                                                        height: 12,
                                                        borderRadius: 6,
                                                        backgroundColor: "#2F51A1",
                                                    }}
                                                />
                                            )}
                                        </View>
                                    </Pressable>

                                    <Pressable
                                        style={{ flexDirection: "row", alignItems: "center", width: 291, height: 44, borderWidth: 1, borderColor: "#E0EAFC", borderRadius: 4, justifyContent: "space-between", paddingLeft: 12 }}
                                        onPress={() => onChange("cs")}
                                    >
                                        <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>Czech Koruna (CZK)</Text>
                                        <View
                                            style={{
                                                width: 20,
                                                height: 20,
                                                borderRadius: 10,
                                                borderWidth: 2,
                                                borderColor: "#2F51A1",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                marginRight: 10,
                                            }}
                                        >
                                            {value === "cs" && (
                                                <View
                                                    style={{
                                                        width: 12,
                                                        height: 12,
                                                        borderRadius: 6,
                                                        backgroundColor: "#2F51A1",
                                                    }}
                                                />
                                            )}
                                        </View>
                                    </Pressable>

                                    <Pressable
                                        style={{ flexDirection: "row", alignItems: "center", width: 291, height: 44, borderWidth: 1, borderColor: "#E0EAFC", borderRadius: 4, justifyContent: "space-between", paddingLeft: 12 }}
                                        onPress={() => onChange("pl")}
                                    >
                                        <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>Polish Złoty (PLN)</Text>
                                        <View
                                            style={{
                                                width: 20,
                                                height: 20,
                                                borderRadius: 10,
                                                borderWidth: 2,
                                                borderColor: "#2F51A1",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                marginRight: 10,
                                            }}
                                        >
                                            {value === "pl" && (
                                                <View
                                                    style={{
                                                        width: 12,
                                                        height: 12,
                                                        borderRadius: 6,
                                                        backgroundColor: "#2F51A1",
                                                    }}
                                                />
                                            )}
                                        </View>
                                    </Pressable>
                                </>
                            )}
                        />
                    </View>

                    <View
                        style={{
                            marginTop: 24
                        }}
                    >
                        <Pressable
                            style={{
                                width: 291,
                                height: 48,
                                margin: "auto",
                                paddingHorizontal: 24,
                                paddingVertical: 16,
                                borderRadius: 80,
                                backgroundColor: "#2F51A1",
                            }}
                            onPress={handleSubmit(onSubmit)}
                        >
                            <Text style={{ color: "white", fontWeight: 500, fontSize: 14, textAlign: "center" }}>{t("save")}</Text>
                        </Pressable>
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    );
};
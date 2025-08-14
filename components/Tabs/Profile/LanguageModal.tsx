import { Modal, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Controller } from "react-hook-form";
import CloseIcon from "@/assets/icons/Profile/CloseIcon";
import GlobeIcon from "@/assets/icons/Profile/GlobeIcon";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { updateUserProfile } from "@/redux/slices/UserProfileSlice";
import { useEffect } from "react";

type LanguageModalProps = {
  visible: boolean;
  onClose: () => void;
  control: any;
  handleSubmit: any;
  onSubmit: (data: any) => void;
};

export const LanguageModal = ({
  visible,
  onClose,
  control,
  handleSubmit,
  onSubmit,
}: LanguageModalProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile, status: profileStatus } = useSelector((state: RootState) => state.userProfile)

  const handleLanguageSubmit = async (data: any) => {
    try {

      if (onSubmit) {
        await onSubmit(data);
      }


      const languageMap: Record<string, string> = {
        en: "english",
        cz: "czech",
        pl: "polish"
      };

      const languageName = languageMap[data.language] || "english";

      if (user?.id) {
        await dispatch(
          updateUserProfile({
            userId: user.id,
            profileData: { AppLanguage: languageName }
          })
        ).unwrap();
      }
    } catch (error) {
      console.error("Error updating language:", error);
    }
  };

  useEffect(() => {
    if (profileStatus === "succeeded") {
      onClose();
    }
  }, [profileStatus])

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
          <Pressable style={{ alignSelf: "flex-end" }} onPress={onClose}>
            <CloseIcon />
          </Pressable>
          <View style={{ marginBottom: 24, alignSelf: "center" }}>
            <View style={{ alignSelf: "center" }}>
              <GlobeIcon />
            </View>
            <Text style={{ fontWeight: 600, fontSize: 18, lineHeight: 24, marginTop: 12 }}>Choose your preferred language </Text>
          </View>

          <View style={{ gap: 15 }}>
            <Controller
              control={control}
              name="language"
              render={({ field: { onChange, value } }) => (
                <>
                  <Pressable
                    style={{ flexDirection: "row", alignItems: "center", width: 291, height: 44, borderWidth: 1, borderColor: "#E0EAFC", borderRadius: 4, justifyContent: "space-between", paddingLeft: 12 }}
                    onPress={() => onChange("en")}
                  >
                    <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>English</Text>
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
                      {value === "en" && (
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
                    onPress={() => onChange("cz")}
                  >
                    <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>Czech</Text>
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
                      {value === "cz" && (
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
                    <Text style={{ fontWeight: 500, fontSize: 16, color: "#2F2F2F" }}>Polish</Text>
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
              disabled={profileStatus === "loading"}
              onPress={handleSubmit(handleLanguageSubmit)}
            >
              <Text style={{ color: "white", fontWeight: 500, fontSize: 14, textAlign: "center" }}>{t("Save")}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};
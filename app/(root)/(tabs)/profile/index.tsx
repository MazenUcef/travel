import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useCallback, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Images } from "@/constants";
import Header from "@/components/Tabs/Header/Header";
import { BlurView } from "expo-blur";
import { WishlistIcon } from "@/assets/icons/Profile/WishlistIcon";
import { ReviewsIcon } from "@/assets/icons/Profile/ReviewsIcon";
import { FamilyIcon } from "@/assets/icons/Profile/FamilyIcon";
import { BillIcon } from "@/assets/icons/Profile/BillIcon";
import CustomSwitch from "@/components/Tabs/Profile/SwitchInput";
import { ArrowToRightIcon } from "@/assets/icons/Profile/ArrowToRightIcon";
import { PaymentIcon } from "@/assets/icons/Profile/PaymentIcon";
import { LanguageIcon } from "@/assets/icons/Profile/LaguageIcon";
import { CurrencyIcon } from "@/assets/icons/Profile/CurrecyIcon";
import { FaqIcon } from "@/assets/icons/Profile/FaqIcon";
import { TermsIcon } from "@/assets/icons/Profile/TermsIcon";
import { AboutIcon } from "@/assets/icons/Profile/AboutUsIcon";
import { ContactUsIcon } from "@/assets/icons/Profile/ContactUsIcon";
import { LogoutIcon } from "@/assets/icons/Profile/LogoutIcon";
import { logout } from "@/redux/slices/AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { router, useFocusEffect } from "expo-router";
import { AppDispatch, RootState } from "@/redux/store";
import { useTranslation } from "react-i18next";
import { LanguageModal } from "@/components/Tabs/Profile/LanguageModal";
import { CurrencyModal } from "@/components/Tabs/Profile/CurrencyModal";
import { fetchUserProfile } from "@/redux/slices/UserProfileSlice";


type ProfileRoute =
  | "/(root)/(tabs)/profile/wishlist"
  | "/(root)/(tabs)/profile/reviews"
  | "/(root)/(tabs)/profile/family";

interface ProfileIcon {
  title: string;
  link: ProfileRoute;
  icon: React.JSX.Element;
}

const ProfileIcons: ProfileIcon[] = [
  {
    title: "My Wishlist",
    link: "/(root)/(tabs)/profile/wishlist",
    icon: <WishlistIcon />,
  },
  {
    title: "My Reviews",
    link: "/(root)/(tabs)/profile/reviews",
    icon: <ReviewsIcon />,
  },
  {
    title: "My Family",
    link: "/(root)/(tabs)/profile/family",
    icon: <FamilyIcon />,
  },
];

const SettingsItems = [
  {
    title: "Notification",
    icon: <BillIcon />,
    hasSwitch: true,
  },
  {
    title: "Payment",
    icon: <PaymentIcon />,
    hasSwitch: false,
  },
  {
    title: "Language",
    icon: <LanguageIcon />,
    hasSwitch: false,
  },
  {
    title: "Currency",
    icon: <CurrencyIcon />,
    hasSwitch: false,
  },
  {
    title: "FAQ",
    icon: <FaqIcon />,
    hasSwitch: false,
  },
  {
    title: "Terms & conditions",
    icon: <TermsIcon />,
    hasSwitch: false,
  },
  {
    title: "About Us",
    icon: <AboutIcon />,
    hasSwitch: false,
  },
  {
    title: "Contact us",
    icon: <ContactUsIcon />,
    hasSwitch: false,
  },
];

type FormData = {
  notifications: boolean;
};

export default function Profile() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile, status: profileStatus } = useSelector((state: RootState) => state.userProfile)
  const [isLoading, setIsLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const fetchProfile = async () => {
        if (user?.id) {
          setIsLoading(true);
          try {
            await dispatch(fetchUserProfile(user.id)).unwrap();
          } catch (error) {
            console.error("Failed to fetch profile:", error);
          } finally {
            setIsLoading(false);
          }
        }
      };

      fetchProfile();
    }, [user?.id, dispatch])
  );



  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [currencyModalVisible, setCurrencyModalVisible] = useState(false);
  const { i18n } = useTranslation();
  console.log("current lNG", i18n.language);


  const handleLanguageSave = (data: { language: string }) => {
    i18n.changeLanguage(data.language);
    setLanguageModalVisible(false);
  };
  const handleCurrencySave = (data: { currency: string }) => {
    setCurrencyModalVisible(false);
  };

  const { control: settingsControl, handleSubmit: handleSettingsSubmit } =
    useForm<FormData>({
      defaultValues: {
        notifications: false,
      },
    });

  const { control: languageControl, handleSubmit: handleLanguageSubmit } =
    useForm({
      defaultValues: {
        language: i18n.language,
      },
    });
  const { control: currencyControl, handleSubmit: handleCurrencySubmit } =
    useForm({
      defaultValues: {
        currency: "",
      },
    });

  const handlePress = (title: string) => {
    console.log(`Pressed ${title}`);

    switch (title) {
      case "Payment":
        // Navigate to Payment screen
        break;
      case "Language":
        setLanguageModalVisible(true);
        break;
      case "Currency":
        setCurrencyModalVisible(true);
        break;
      case "FAQ":
        router.push("/(root)/(tabs)/profile/faq")
        break;
      case "Terms & conditions":
        router.push("/(root)/(tabs)/profile/terms")
        break;
      case "About Us":
        router.push("/(root)/(tabs)/profile/about")
        break;
      case "Contact us":
        // Navigate to Contact screen
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/(auth)/signin");
  };

  return (
    <View style={styles.container}>
      <Modal
        transparent={true}
        visible={isLoading || profileStatus === 'loading'}
        animationType="fade"
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2F51A1" />
        </View>
      </Modal>
      <ImageBackground
        source={Images.mainbg}
        resizeMode="cover"
        style={styles.headerBackground}
      >
        <View style={styles.scrollContainer}>
          <View>
            <Header title="My Profile" />
          </View>
          <View
            style={{
              width: 345,
              height: 74,
              paddingVertical: 10,
              paddingHorizontal: 16,
              borderRadius: 12,
              overflow: "hidden",
              alignSelf: "center",
              marginBottom: 16,
            }}
          >
            <BlurView
              intensity={23.1}
              tint="light"
              style={StyleSheet.absoluteFill}
            />
            <View
              style={{ flexDirection: "row", gap: 32, alignItems: "center" }}
            >
              {isLoading ? (
                <View style={{
                  width: 54,
                  height: 54,
                  borderRadius: 27,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: 'rgba(255,255,255,0.2)'
                }}>
                  <ActivityIndicator color="#F68924" size="small" />
                </View>
              ) : (
                <Image
                  source={profile?.profilePicture ? { uri: String(profile.profilePicture) } : Images.profilePicture}
                  style={{ width: 54, height: 54, borderRadius: 27 }}
                />
              )}
              <View>
                <Text
                  style={{
                    fontWeight: "600",
                    fontSize: 20,
                    lineHeight: 22,
                    color: "white",
                  }}
                >
                  {user?.userDetails.firstName &&
                    user?.userDetails.lastName &&
                    `${user.userDetails.firstName} ${user.userDetails.lastName}`}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    router.push("/(root)/(tabs)/profile/profile-page")
                  }
                >
                  <Text
                    style={{
                      fontWeight: "400",
                      fontSize: 12,
                      lineHeight: 22,
                      color: "#F68924",
                      textDecorationLine: "underline",
                    }}
                  >
                    Complete profile
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View
            style={{
              alignSelf: "center",
              flexDirection: "row",
              gap: 24,
              alignItems: "center",
              marginBottom: 25,
            }}
          >
            {ProfileIcons.map((card) => (
              <TouchableOpacity
                key={card.title}
                style={{
                  width: 98,
                  height: 98,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 12,
                  overflow: "hidden",
                }}
                onPress={() => router.push(card.link)}
              >
                <BlurView
                  intensity={23.1}
                  tint="light"
                  style={StyleSheet.absoluteFill}
                />
                <View
                  style={{ justifyContent: "center", alignItems: "center" }}
                >
                  <View>{card.icon}</View>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: "600",
                      lineHeight: 22,
                      color: "white",
                    }}
                  >
                    {card.title}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <ScrollView
            style={{
              backgroundColor: "white",
              borderTopRightRadius: 32,
              borderTopLeftRadius: 32,
              flex: 1,
              paddingHorizontal: 25,
              paddingTop: 18,
              paddingBottom: 25,
            }}
          >
            <View style={{ gap: 24, alignItems: "center" }}>
              {SettingsItems.map((item) => (
                <TouchableOpacity
                  key={item.title}
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                  onPress={() => handlePress(item.title)}
                  disabled={item.hasSwitch}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 13,
                    }}
                  >
                    {item.icon}
                    <Text
                      style={{
                        fontWeight: "400",
                        fontSize: 17,
                        lineHeight: 22,
                      }}
                    >
                      {item.title}
                    </Text>
                  </View>
                  <View>
                    {item.hasSwitch ? (
                      <Controller
                        control={settingsControl}
                        name="notifications"
                        render={({ field: { onChange, value } }) => (
                          <CustomSwitch
                            value={value}
                            onValueChange={(val) => {
                              onChange(val);
                              console.log("Notifications:", val);
                            }}
                          />
                        )}
                      />
                    ) : (
                      <ArrowToRightIcon />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={{
                  width: "100%",
                  height: 54,
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 24,
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  backgroundColor: "#F1F5F9",
                  margin: "auto",
                  marginBottom: 30,
                  justifyContent: "center",
                }}
                onPress={handleLogout}
              >
                <LogoutIcon />
                <Text
                  style={{ fontWeight: "500", fontSize: 18, color: "#2F51A1" }}
                >
                  Logout
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
      <LanguageModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        control={languageControl}
        handleSubmit={handleLanguageSubmit}
        onSubmit={handleLanguageSave}
      />
      <CurrencyModal
        visible={currencyModalVisible}
        onClose={() => setCurrencyModalVisible(false)}
        control={currencyControl}
        handleSubmit={handleCurrencySubmit}
        onSubmit={handleCurrencySave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerBackground: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)'
  },
});

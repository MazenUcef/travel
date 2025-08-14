import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  ActivityIndicator,
} from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import React, { useEffect, useState } from "react";
import { days, Images, months, years } from "@/constants";
import Header from "@/components/Tabs/Header/Header";
import { BlurView } from "expo-blur";
import { EditIcon } from "@/assets/icons/Trips/EditIcon";
import { Controller, useForm } from "react-hook-form";
import NationalityDropDown from "@/components/Tabs/Profile/NationalityDropDown";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import * as ImagePicker from "expo-image-picker";
import CustomDropdown from "@/components/Tabs/Profile/CustomeDropDown";
import { fetchUserProfile, updateUserProfile } from "@/redux/slices/UserProfileSlice";
import { uploadImageToS3 } from "@/utils/Operations";
import SkeletonCircle from "@/components/global/SkeletonCircle";

interface FormData {
  firstName: string;
  lastName: string;
  nationalityID: number;
  email: string;
  day: string;
  month: string;
  year: string;
}

export default function ProfilePage() {
  const { status: nationalitiesStatus, data: nationalities } = useSelector(
    (state: RootState) => state.nationalities
  );
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile, status: profileStatus } = useSelector(
    (state: RootState) => state.userProfile
  );

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(Images.profilePicture);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const { handleSubmit, control, setValue } = useForm<FormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalityID: 0,
      email: "",
      day: "",
      month: "",
      year: "",
    },
  });

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserProfile(user?.id));
    }
  }, [user?.id, dispatch]);

  useEffect(() => {
    if (profile && profileStatus === "succeeded") {
      setValue("firstName", profile.firstName);
      setValue("lastName", profile.lastName);
      setValue("email", profile.userDetails.email);
      setValue(
        "nationalityID",
        profile.NationalID ? parseInt(profile.NationalID) : 1
      );

      if (profile.dob) {
        const dobDate = new Date(profile.dob);
        setValue("day", dobDate.getDate().toString());
        setValue("month", months[dobDate.getMonth()].value);
        setValue("year", dobDate.getFullYear().toString());
      }

      if (profile.profilePicture) {
        setProfileImage({ uri: profile.profilePicture });
      }
    }
  }, [profile, profileStatus]);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert('Permission to access camera roll is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      try {
        setIsLoading(true);
        const s3Url = await uploadImageToS3(
          result.assets[0].uri,
          `profile_${user?.id || 'unknown'}.jpg`
        );

        setProfileImage({ uri: s3Url });

        if (user?.id) {
          await dispatch(
            updateUserProfile({
              userId: user.id,
              profileData: { profilePicture: s3Url }
            })
          ).unwrap();
        }
      } catch (error) {
        console.error('Error uploading image:', error);
        alert('Failed to upload image');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const SkeletonInput = ({
    width,
    height = 52,
  }: {
    width: number | string;
    height?: number;
  }) => {
    const skeletonWidth =
      typeof width === "string"
        ? width === "100%"
          ? Dimensions.get("window").width - 50
          : parseFloat(width) || 100
        : width;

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
      <Animated.View
        style={[{
          width: skeletonWidth,
          height: height,
          borderRadius: 12,
          backgroundColor: '#E0E0E0',
        }, animatedStyle]}
      />
    );
  };

  const onSubmit = async (data: FormData) => {
    const { day, month, year, ...rest } = data;
    const dob = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;

    const profileData = {
      ...rest,
      dob,
      profilePicture: profileImage.uri || profile?.profilePicture,
    };

    if (user?.id) {
      try {
        await dispatch(updateUserProfile({ userId: user.id, profileData })).unwrap();
        setShowSuccessModal(true);
        setIsEditing(false);
      } catch (error) {
        console.error(error);
      }
    }
  };
  return (
    <View style={styles.container}>
      <ImageBackground
        source={Images.mainbg}
        resizeMode="cover"
        style={styles.headerBackground}
      >
        <View style={styles.scrollContainer}>
          <View style={{ marginBottom: 43 }}>
            <Header title="My Profile" />
          </View>
          <View
            style={{
              position: "absolute",
              top: 115,
              zIndex: 1000,
              alignSelf: "center",
            }}
          >
            {profileStatus === "loading" || isLoading ? (
              <View style={{ position: 'relative' }}>
                <SkeletonCircle
                  width={115}
                  height={115}
                  radius="round"
                  backgroundColor="#D3D3D3"
                  duration={1000}
                />
              </View>
            ) : (
              <Image
                source={profile?.profilePicture ? { uri: String(profile.profilePicture) } : profileImage}
                style={{
                  width: 115,
                  height: 115,
                  borderRadius: 57.5,
                  borderWidth: 1,
                  borderColor: "white",
                }}
              />
            )}
            {isEditing && !isLoading && (
              <TouchableOpacity
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 80,
                  width: 32,
                  height: 32,
                  padding: 8,
                  borderRadius: 500,
                  overflow: "hidden",
                  borderWidth: 1,
                  borderColor: "#C2C2C2",
                }}
                onPress={pickImage}
                disabled={isLoading}
              >
                <BlurView
                  intensity={23.1}
                  tint="light"
                  style={StyleSheet.absoluteFill}
                />
                <View
                  style={{ justifyContent: "center", alignItems: "center" }}
                >
                  <EditIcon width={16} height={16} color="black" />
                </View>
              </TouchableOpacity>
            )}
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
            <View>
              <View
                style={{ alignSelf: "center", marginTop: 50, marginBottom: 12 }}
              >
                {profileStatus === "loading" ? (
                  <SkeletonCircle
                    width={150}
                    height={22}
                    radius={4}
                    backgroundColor="#D3D3D3"
                    duration={1000}
                  />
                ) : (
                  <Text
                    style={{ fontWeight: 600, fontSize: 20, lineHeight: 22 }}
                  >
                    {profile?.firstName} {profile?.lastName}
                  </Text>
                )}
              </View>
              {!isEditing && (
                <TouchableOpacity
                  style={{
                    width: 119,
                    height: 34,
                    borderRadius: 200,
                    backgroundColor: "#EAEEF6",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    alignSelf: "center",
                    marginBottom: 32,
                  }}
                  onPress={() => setIsEditing(true)}
                >
                  <EditIcon width={16} height={16} color="black" />
                  <Text
                    style={{ fontWeight: 500, fontSize: 12, color: "black" }}
                  >
                    Edit Profile
                  </Text>
                </TouchableOpacity>
              )}
              <View style={{ gap: 10, marginBottom: 89 }}>
                {profileStatus === "loading" ? (
                  <>
                    <View
                      style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <SkeletonInput width={163} />
                      <SkeletonInput width={163} />
                    </View>
                    <SkeletonInput width="100%" />
                    <SkeletonInput width="100%" />
                    <View
                      style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <SkeletonInput width={90} />
                      <SkeletonInput width={133} />
                      <SkeletonInput width={90} />
                    </View>
                    <SkeletonInput width="100%" />
                    {isEditing && <SkeletonInput width={100} height={20} />}
                  </>
                ) : (
                  <>
                    <View
                      style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Controller
                        name="firstName"
                        rules={{
                          required: "First Name is required",
                          validate: (value) => {
                            if (!value?.trim()) return "First Name is required";
                            if (!/^[a-zA-Z\s-]+$/.test(value))
                              return "Only letters Allowed";
                            return true;
                          },
                        }}
                        control={control}
                        render={({
                          field: { onChange, value, onBlur },
                          fieldState: { error },
                        }) => (
                          <View>
                            <TextInput
                              placeholder="First name"
                              placeholderTextColor={"#cfd6e9"}
                              value={value}
                              onChangeText={onChange}
                              onBlur={onBlur}
                              keyboardType="default"
                              autoCapitalize="words"
                              editable={isEditing}
                              style={{
                                width: 163,
                                height: 52,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: "#BFC9E2",
                                paddingHorizontal: 20,
                                backgroundColor: isEditing
                                  ? "white"
                                  : "#f5f5f5",
                              }}
                            />
                            {error && isEditing && (
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: "#BE1833",
                                  marginTop: 4,
                                }}
                              >
                                {error.message}
                              </Text>
                            )}
                          </View>
                        )}
                      />
                      <Controller
                        name="lastName"
                        rules={{
                          required: "Last Name is required",
                          validate: (value) => {
                            if (!value?.trim()) return "Last Name is required";
                            if (!/^[a-zA-Z\s-]+$/.test(value))
                              return "Only letters Allowed";
                            return true;
                          },
                        }}
                        control={control}
                        render={({
                          field: { onChange, value, onBlur },
                          fieldState: { error },
                        }) => (
                          <View>
                            <TextInput
                              placeholder="Last name"
                              placeholderTextColor={"#cfd6e9"}
                              value={value}
                              onChangeText={onChange}
                              onBlur={onBlur}
                              keyboardType="default"
                              autoCapitalize="words"
                              editable={isEditing}
                              style={{
                                width: 163,
                                height: 52,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: "#BFC9E2",
                                paddingHorizontal: 20,
                                backgroundColor: isEditing
                                  ? "white"
                                  : "#f5f5f5",
                              }}
                            />
                            {error && isEditing && (
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: "#BE1833",
                                  marginTop: 4,
                                }}
                              >
                                {error.message}
                              </Text>
                            )}
                          </View>
                        )}
                      />
                    </View>
                    <View>
                      <Controller
                        name="email"
                        rules={{
                          required: "Email is required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                          },
                        }}
                        control={control}
                        render={({
                          field: { onChange, value, onBlur },
                          fieldState: { error },
                        }) => (
                          <>
                            <TextInput
                              style={{
                                width: "100%",
                                height: 52,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: "#BFC9E2",
                                paddingHorizontal: 20,
                                backgroundColor: isEditing
                                  ? "white"
                                  : "#f5f5f5",
                              }}
                              placeholder="Email"
                              placeholderTextColor={"#cfd6e9"}
                              value={value}
                              onChangeText={onChange}
                              onBlur={onBlur}
                              keyboardType="email-address"
                              autoCapitalize="none"
                              editable={isEditing}
                            />
                            {error && isEditing && (
                              <Text
                                style={{
                                  fontSize: 12,
                                  color: "#BE1833",
                                  marginTop: 4,
                                }}
                              >
                                {error.message}
                              </Text>
                            )}
                          </>
                        )}
                      />
                    </View>
                    <View>
                      <Controller
                        name="nationalityID"
                        rules={{ required: "Nationality is required" }}
                        control={control}
                        render={({
                          field: { onChange, value },
                          fieldState: { error },
                        }) => (
                          <NationalityDropDown
                            options={nationalities}
                            selectedId={value}
                            onChange={(id) => {
                              onChange(id);
                              setValue("nationalityID", id);
                            }}
                            placeholder="Select Nationality"
                            error={error?.message}
                            disabled={!isEditing}
                          />
                        )}
                      />
                    </View>
                    <View
                      style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Controller
                        name="day"
                        rules={{ required: "Day is required" }}
                        control={control}
                        render={({
                          field: { onChange, value },
                          fieldState: { error },
                        }) => (
                          <View style={{ width: 90 }}>
                            <CustomDropdown
                              options={days}
                              selectedValue={value}
                              onSelect={(val: string) => {
                                onChange(val);
                                setValue("day", val);
                              }}
                              placeholder="Day"
                              disabled={!isEditing}
                              error={error?.message}
                            />
                          </View>
                        )}
                      />
                      <Controller
                        name="month"
                        rules={{ required: "Month is required" }}
                        control={control}
                        render={({
                          field: { onChange, value },
                          fieldState: { error },
                        }) => (
                          <View style={{ width: 133 }}>
                            <CustomDropdown
                              options={months}
                              selectedValue={value}
                              onSelect={(val: string) => {
                                onChange(val);
                                setValue("month", val);
                              }}
                              placeholder="Month"
                              disabled={!isEditing}
                              error={error?.message}
                            />
                          </View>
                        )}
                      />
                      <Controller
                        control={control}
                        name="year"
                        rules={{ required: "Year is required" }}
                        render={({
                          field: { onChange, value },
                          fieldState: { error },
                        }) => (
                          <View style={{ width: 90 }}>
                            <CustomDropdown
                              options={years}
                              selectedValue={value}
                              onSelect={(val: string) => {
                                onChange(val);
                                setValue("year", val);
                              }}
                              placeholder="Year"
                              disabled={!isEditing}
                              error={error?.message}
                            />
                          </View>
                        )}
                      />
                    </View>
                    {isEditing && (
                      <TouchableOpacity>
                        <Text
                          style={{
                            fontWeight: 400,
                            fontSize: 16,
                            color: "#D73232",
                            textDecorationLine: "underline",
                          }}
                        >
                          Delete Account
                        </Text>
                      </TouchableOpacity>
                    )}
                  </>
                )}
              </View>
              {isEditing && (
                <TouchableOpacity
                  disabled={profileStatus === "loading" || isLoading}
                  style={{
                    width: "100%",
                    height: 50,
                    borderRadius: 12,
                    backgroundColor: "#2F51A1",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    opacity: profileStatus === "loading" ? 0.5 : 1,
                  }}
                  onPress={profileStatus === "loading" ? () => { } : handleSubmit(onSubmit)}
                >
                  {profileStatus === "loading" ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <Text
                      style={{ fontSize: 18, fontWeight: 500, color: "white" }}
                    >
                      Save Changes
                    </Text>
                  )}
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
      <Modal
        visible={showSuccessModal}
        transparent={true}
        animationType="fade"
      >
        <View style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}>
          <View style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 10,
            alignItems: "center",
          }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>
              Changes saved successfully
            </Text>
            <TouchableOpacity
              onPress={() => setShowSuccessModal(false)}
              style={{
                backgroundColor: "#2F51A1",
                padding: 10,
                borderRadius: 5,
              }}
            >
              <Text style={{ color: "white", fontWeight: "500" }}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
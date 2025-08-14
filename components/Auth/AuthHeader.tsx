import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { Images } from "@/constants";
import {
  ForgotPasswordStyles,
  SigninStyles,
  SignupStyles,
} from "@/constants/Styles";
import { router, useSegments } from "expo-router";
import { BlurView } from "expo-blur";
import ToRightArrowIcon from "@/assets/icons/Auth/To-Right-Arrow-Icon";
import ArrowLeftIcon from "@/assets/icons/Auth/Arrow-Left-Icon";

export default function AuthHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const segments = useSegments();

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        style={{ flex: 1, backgroundColor: "white" }}
      >
        <ImageBackground
          source={Images.headerBackground}
          style={styles.background}
        >
          <View style={{ flex: 1 }}>
            <View style={SignupStyles.contentContainer}>
              {segments[1] === "signin" && (
                <View style={SigninStyles.buttonContainer}>
                  <TouchableOpacity
                    onPress={() => router.push("/(root)/(tabs)/home")}
                    activeOpacity={0.8}
                    style={SigninStyles.button}
                  >
                    <BlurView
                      intensity={23.1}
                      tint="light"
                      style={StyleSheet.absoluteFill}
                    />
                    <View style={SigninStyles.buttonContent}>
                      <Text style={SigninStyles.buttonText}>
                        Continue as a Guest
                      </Text>
                      <ToRightArrowIcon height={16} width={16} />
                    </View>
                  </TouchableOpacity>
                </View>
              )}
              {(segments[1] === "changePassword" ||
                segments[1] === "forgetPassword" ||
                segments[1] === "verificationCode") && (
                <View style={ForgotPasswordStyles.BackButton}>
                  <TouchableOpacity onPress={() => router.back()}>
                    <View>
                      <ArrowLeftIcon />
                    </View>
                  </TouchableOpacity>
                </View>
              )}
              <View
                style={[
                  SignupStyles.logoContainer,
                  { marginTop: segments[1] === "signup" ? 60 : 0 },
                ]}
              >
                <Image
                  source={Images.logo}
                  style={SignupStyles.logoImage}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={{ flex: 1 }}>{children}</View>
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  keyView: {
    flex: 1,
    backgroundColor: "white",
  },
  background: {
    flex: 1,
  },
});

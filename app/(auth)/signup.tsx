import AuthHeader from "@/components/Auth/AuthHeader";
import SignupForm from "@/components/Auth/SignupForm";
import { SignupStyles } from "@/constants/Styles";
import {
  clearError,
  loginBySurName,
  selectFamilyMember,
  signupUser,
} from "@/redux/slices/AuthSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { FamilyMember, SignUpFormData } from "@/types";
import { formatDateForAPI } from "@/utils/Operations";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Alert, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function Signup() {
  const [isNavigating, setIsNavigating] = useState(false);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [formData, setFormData] = useState<SignUpFormData | null>(null);
  const {
    familyMembers,
    status: authStatus,
    error: authError,
  } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (authError) {
      Alert.alert("Error", authError, [
        {
          text: "OK",
          onPress: () => dispatch(clearError()),
        },
      ]);
    }
  }, [authError, dispatch]);

  const handleNavigate = useCallback(() => {
    if (!isNavigating) {
      setIsNavigating(true);
      router.push("/(auth)/signin");
    }
  }, [isNavigating]);

  const handleFamilyMemberSelect = async (member: FamilyMember) => {
    if (formData) {
      try {
        if (formData.nationalityID === null) {
          Alert.alert("Error", "Nationality is required", [{ text: "OK" }]);
          return;
        }

        const registrationData = {
          ...formData,
          mus_number: member.mus_number.toString(),
          sur_name: formData.sur_name || member.sur_name,
          voucher_id: formData.voucher_id || member.voucher_id,
          dob: formatDateForAPI(formData.dob),
          nationalityID: formData.nationalityID,
          confirmPassword: undefined,
        };

        const result = await dispatch(signupUser(registrationData)).unwrap();

        if (result?.accessToken) {
          router.replace("/(root)/(tabs)/home");
        }
      } catch (error: any) {
        console.error("Signup error:", error);
      }
    }
    setShowFamilyModal(false);
    dispatch(selectFamilyMember(member));
  };

  const onSubmit = async (data: SignUpFormData) => {
    if (data.sur_name === "" && data.voucher_id === "") {
      try {
        const result = await dispatch(
          signupUser({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            nationalityID: data.nationalityID || 0,
            mobileNumber: data.mobileNumber,
            gender: data.gender,
            dob: formatDateForAPI(data.dob),
            password: data.password,
            languages: data.languages,
          })
        ).unwrap();

        if (result?.accessToken) {
          router.replace("/(root)/(tabs)/home");
        }
      } catch (error: any) {
        console.error("Signup error:", error);
      }
    } else {
      setFormData(data);
      try {
        await dispatch(
          loginBySurName({
            SurName: data.sur_name,
            Voucher: data.voucher_id,
          })
        ).unwrap();
        setShowFamilyModal(true);
      } catch (error: any) {
        console.error("login by surname error:", error);
      }
    }
  };

  return (
    <AuthHeader>
      <View style={SignupStyles.childrenWrapper}>
        <SignupForm
          onSubmit={onSubmit}
          authStatus={authStatus}
          onNavigateToLogin={handleNavigate}
          isNavigating={isNavigating}
          showFamilyModal={showFamilyModal}
          familyMembers={familyMembers}
          handleFamilyMemberSelect={handleFamilyMemberSelect}
          setShowFamilyModal={setShowFamilyModal}
        />
      </View>
    </AuthHeader>
  );
}

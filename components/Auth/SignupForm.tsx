import EyeIcon from "@/assets/icons/Auth/Eye";
import EyeIconCross from "@/assets/icons/Auth/EyeCross";
import { genderOptions } from "@/constants";
import { SignupStyles } from "@/constants/Styles";
import { getNationalities } from "@/redux/slices/NationalitiesSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { FamilyMember, SignUpFormData } from "@/types";
import { formatVoucherID } from "@/utils/Operations";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    I18nManager,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import {
    ICountry,
    isValidPhoneNumber,
} from "react-native-international-phone-number";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "./CustomeButton";
import DatePickerField from "./DatePickerField";
import CustomDropdown from "./Dropdown";
import FamilyMemberSelectionModal from "./FamilyMemberSelectionModal";
import PhoneNumberInput from "./PhonerNumberInput";
import SearchableDropDown from "./SearchableDropDown";

interface SignupFormProps {
  onSubmit: (data: SignUpFormData) => Promise<void>;
  authStatus: "idle" | "loading" | "succeeded" | "failed";
  onNavigateToLogin: () => void;
  isNavigating: boolean;
  showFamilyModal: boolean;
  familyMembers: FamilyMember[];
  handleFamilyMemberSelect: (member: FamilyMember) => void;
  setShowFamilyModal: (show: boolean) => void;
}

const isRTL = I18nManager.isRTL;

const SignupForm = ({
  onSubmit,
  authStatus,
  onNavigateToLogin,
  isNavigating,
  showFamilyModal,
  familyMembers,
  handleFamilyMemberSelect,
  setShowFamilyModal,
}: SignupFormProps) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignUpFormData>({
    defaultValues: {
      sur_name: "",
      voucher_id: "",
      firstName: "",
      lastName: "",
      nationalityID: null,
      email: "",
      gender: "",
      dob: new Date(),
      password: "",
      mobileNumber: "",
      confirmPassword: "",
      languages: [38],
    },
  });
  const { status, data: nationalities } = useSelector(
    (state: RootState) => state.nationalities
  );
const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    dispatch(getNationalities())
  }, []);
  const password = watch("password");

  const sur_name = watch("sur_name");
  const voucher_id = watch("voucher_id");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);

  const togglePasswordVisibility = () => setIsPasswordVisible((prev) => !prev);
  const toggleConfirmPasswordVisibility = () =>
    setIsConfirmPasswordVisible((prev) => !prev);

  const validatePhoneNumber = (value: string) => {
    if (!value) return "Phone number is required";
    if (!selectedCountry) return "Please select a country";
    return isValidPhoneNumber(value, selectedCountry) || "Invalid phone number";
  };

  return (
    <ScrollView contentContainerStyle={SignupStyles.scrollArea}>
      <View style={SignupStyles.ContentcontainerStyle}>
        <Text style={SignupStyles.HeaderText}>Sign Up</Text>

        {/* Surname and Voucher ID */}
        <View style={SignupStyles.ParentChildContainerFirst}>
          <View>
            <Text style={SignupStyles.Lable}>Surname</Text>
            <Controller
              name="sur_name"
              rules={{
                validate: (value) => {
                  if (
                    (value?.trim() && !voucher_id?.trim()) ||
                    (!value?.trim() && voucher_id?.trim())
                  ) {
                    return "Both surname and voucher ID are required";
                  }
                  return true;
                },
              }}
              control={control}
              render={({ field: { onChange, value, onBlur } }) => (
                <TextInput
                  placeholder="Enter Your surname"
                  placeholderTextColor={"#cfd6e9"}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  keyboardType="default"
                  autoCapitalize="words"
                  style={SignupStyles.Input}
                />
              )}
            />
          </View>
          <View>
            <Text style={SignupStyles.Lable}>Voucher ID</Text>
            <Controller
              name="voucher_id"
              rules={{
                validate: (value) => {
                  if ((value && !sur_name) || (!value && sur_name)) {
                    return "Both surname and voucher ID are required";
                  }
                  return true;
                },
              }}
              control={control}
              render={({ field: { onChange, value, onBlur } }) => (
                <TextInput
                  placeholder="Enter Your Voucher ID"
                  placeholderTextColor="#cfd6e9"
                  value={value}
                  onChangeText={(text) => {
                    const formattedText = formatVoucherID(text);
                    onChange(text);
                  }}
                  onBlur={onBlur}
                  keyboardType="numeric"
                  autoCapitalize="none"
                  style={[SignupStyles.Input]}
                  maxLength={11}
                />
              )}
            />
          </View>
        </View>
        {errors && (
          <Text style={[SignupStyles.errorMessage, { marginBottom: 16 }]}>
            {errors.sur_name?.message || errors.voucher_id?.message}{" "}
          </Text>
        )}

        {/* First Name and Last Name */}
        <View style={SignupStyles.ParentChildContainer}>
          <View>
            <Text style={SignupStyles.Lable}>First Name</Text>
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
                <>
                  <TextInput
                    placeholder="Enter Your first name"
                    placeholderTextColor={"#cfd6e9"}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="default"
                    autoCapitalize="words"
                    style={SignupStyles.Input}
                  />
                  {error && (
                    <Text style={SignupStyles.errorMessage}>
                      {error.message}
                    </Text>
                  )}
                </>
              )}
            />
          </View>
          <View>
            <Text style={SignupStyles.Lable}>Last Name</Text>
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
                <>
                  <TextInput
                    placeholder="Enter Your last name"
                    placeholderTextColor={"#cfd6e9"}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="default"
                    autoCapitalize="words"
                    style={SignupStyles.Input}
                  />
                  {error && (
                    <Text style={SignupStyles.errorMessage}>
                      {error.message}
                    </Text>
                  )}
                </>
              )}
            />
          </View>
        </View>

        {/* Nationality */}
        <View style={SignupStyles.InputContainer}>
          <Controller
            name="nationalityID"
            rules={{ required: "Nationality is required" }}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <SearchableDropDown
                name="Nationality"
                options={nationalities}
                selectedId={value}
                onChange={(id) => {
                  onChange(id);
                  setValue("nationalityID", id);
                }}
                placeholder="Select Nationality"
                error={error?.message}
              />
            )}
          />
        </View>

        {/* Gender */}
        <View style={SignupStyles.InputContainer}>
          <Controller
            name="gender"
            rules={{ required: "Gender is required" }}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <CustomDropdown
                name="Gender"
                options={genderOptions}
                selectedId={
                  genderOptions.find((opt) => opt.name === value)?.id || null
                }
                onChange={(id) => {
                  onChange(
                    genderOptions.find((opt) => opt.id === id)?.name || ""
                  );
                  const selectedGender =
                    genderOptions.find((opt) => opt.id === id)?.name || "";
                  setValue("gender", selectedGender);
                }}
                placeholder="Select Gender"
                error={error?.message}
              />
            )}
          />
        </View>

        {/* Date of Birth */}
        <View style={SignupStyles.InputContainer}>
          <Controller
            name="dob"
            rules={{
              required: "Date of Birth is required",
              validate: (value) => {
                const today = new Date();
                const minAgeDate = new Date(
                  today.getFullYear() - 13,
                  today.getMonth(),
                  today.getDate()
                );
                const inputDate = new Date(value);
                return (
                  inputDate <= minAgeDate || "You must be at least 13 years old"
                );
              },
            }}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <DatePickerField
                value={value ? new Date(value) : new Date()}
                onChange={(date: Date) => onChange(date.toISOString())}
                label="Date of Birth"
                error={error?.message}
              />
            )}
          />
        </View>

        {/* Email */}
        <View style={SignupStyles.InputContainer}>
          <Text style={SignupStyles.Lable}>E-Mail</Text>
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
                <View style={SignupStyles.InputWrapper}>
                  <TextInput
                    style={SignupStyles.StyledInput}
                    placeholder="Enter Your Email"
                    placeholderTextColor={"#cfd6e9"}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    textAlign={isRTL ? "right" : "left"}
                  />
                </View>
                {error && (
                  <Text style={SignupStyles.errorMessage}>{error.message}</Text>
                )}
              </>
            )}
          />
        </View>

        {/* Mobile Number */}
        <View style={SignupStyles.InputContainer}>
          <Text style={SignupStyles.Lable}>Mobile Number</Text>
          <Controller
            name="mobileNumber"
            rules={{
              required: "Mobile number is required",
              validate: {
                validPhone: validatePhoneNumber,
              },
            }}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <>
                <PhoneNumberInput
                  value={value}
                  onChange={onChange}
                  onCountryChange={(country) => {
                    setSelectedCountry(country);
                  }}
                />
                {error && (
                  <Text style={SignupStyles.errorMessage}>{error.message}</Text>
                )}
              </>
            )}
          />
        </View>

        {/* Password */}
        <View style={SignupStyles.InputContainer}>
          <Text style={SignupStyles.Lable}>Password</Text>
          <Controller
            name="password"
            control={control}
            rules={{
              required: "Password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/,
                message:
                  "Password must be at least 8 characters, include uppercase, lowercase, number, and special character",
              },
            }}
            render={({
              field: { onChange, value, onBlur },
              fieldState: { error },
            }) => (
              <>
                <View style={SignupStyles.InputWrapper}>
                  <TextInput
                    style={SignupStyles.StyledInput}
                    placeholder="Enter Your Password"
                    placeholderTextColor="#cfd6e9"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    secureTextEntry={!isPasswordVisible}
                    textAlign={isRTL ? "right" : "left"}
                  />
                  <View
                    style={{
                      marginLeft: isRTL ? 0 : 10,
                      marginRight: isRTL ? 10 : 0,
                    }}
                  >
                    <TouchableOpacity onPress={togglePasswordVisibility}>
                      {!isPasswordVisible ? <EyeIcon /> : <EyeIconCross />}
                    </TouchableOpacity>
                  </View>
                </View>
                {error && (
                  <Text style={SignupStyles.errorMessage}>{error.message}</Text>
                )}
              </>
            )}
          />
        </View>

        {/* Confirm Password */}
        <View style={SignupStyles.InputContainer}>
          <Text style={SignupStyles.Lable}>Confirm Password</Text>
          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: "Please confirm your password",
              validate: (value) =>
                value === password || "Your passwords don't match. Try again.",
            }}
            render={({
              field: { onChange, value, onBlur },
              fieldState: { error },
            }) => (
              <>
                <View style={SignupStyles.InputWrapper}>
                  <TextInput
                    style={SignupStyles.StyledInput}
                    placeholder="Confirm Your Password"
                    placeholderTextColor="#cfd6e9"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    secureTextEntry={!isConfirmPasswordVisible}
                    textAlign={isRTL ? "right" : "left"}
                  />
                  <View
                    style={{
                      marginLeft: isRTL ? 0 : 10,
                      marginRight: isRTL ? 10 : 0,
                    }}
                  >
                    <TouchableOpacity onPress={toggleConfirmPasswordVisibility}>
                      {!isConfirmPasswordVisible ? (
                        <EyeIcon />
                      ) : (
                        <EyeIconCross />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
                {error && (
                  <Text style={SignupStyles.errorMessage}>{error.message}</Text>
                )}
              </>
            )}
          />
        </View>

        {/* Submit Button */}
        <CustomButton
          text="Create Account"
          loadingText="Creating..."
          isLoading={authStatus === "loading"}
          onPress={handleSubmit(onSubmit)}
          buttonStyle={SignupStyles.LoginButton}
          textStyle={SignupStyles.LoginButtonText}
        />

        {/* Login Link */}
        <View style={SignupStyles.Actions}>
          <Text style={SignupStyles.DontHaveAcc}>Have an account? </Text>
          <TouchableOpacity disabled={isNavigating} onPress={onNavigateToLogin}>
            <Text style={SignupStyles.CreateAccount}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Family Member Modal */}
      <FamilyMemberSelectionModal
        visible={showFamilyModal}
        familyMembers={familyMembers}
        onSelect={handleFamilyMemberSelect}
        onClose={() => setShowFamilyModal(false)}
      />
    </ScrollView>
  );
};

export default SignupForm;
